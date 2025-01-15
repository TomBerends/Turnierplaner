import fs from 'node:fs';
import path from 'node:path';
import { isFolderVisible, isFileReadable } from '../lib/fs-utils.js';

const modulesPath = path.join(import.meta.dirname, '..', 'modules');

const prependedModules = ['login', 'home'];
const appendedModules = ['errors'];
const predefinedModules = [...prependedModules, ...appendedModules];

const isCustomModule = (moduleName) => !predefinedModules.includes(moduleName);
const customModules = fs
  .readdirSync(modulesPath)
  .filter(isFolderVisible)
  .filter(isCustomModule);

const initializeModule = (moduleName) => {
  const modulePath = path.join(modulesPath, moduleName);
  const moduleAssets = path.join(modulePath, 'assets');
  return {
    name: moduleName,
    path: modulePath,
    route: isCustomModule(moduleName) ? `/${moduleName}` : '/',
    assets: isFileReadable(moduleAssets) ? moduleAssets : null,
  };
};

const modules = [...prependedModules, ...customModules, ...appendedModules].map(
  (moduleName) => initializeModule(moduleName),
);

export default async (app) => {
  app.modules = modules;
};
