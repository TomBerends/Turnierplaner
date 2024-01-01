/* eslint-disable global-require */
/* eslint-disable import/no-dynamic-require */
const fs = require('fs');
const path = require('path');
const isFileReadable = require('../lib/isFileReadable');

const modulesPath = path.join(__dirname, '..', 'modules');

const prependedModules = ['login', 'home'];
const appendedModules = ['errors'];
const predefinedModules = [...prependedModules, ...appendedModules];

const isCustomModule = (moduleName) => !predefinedModules.includes(moduleName);
const customModules = fs.readdirSync(modulesPath).filter(isCustomModule);

const initializeModule = (moduleName) => {
  const modulePath = path.join(modulesPath, moduleName);
  const moduleStatics = path.join(modulePath, 'statics');
  return {
    name: moduleName,
    path: modulePath,
    route: isCustomModule(moduleName) ? `/${moduleName}` : '/',
    statics: isFileReadable(moduleStatics) ? moduleStatics : null,
  };
};

const modules = [...prependedModules, ...customModules, ...appendedModules].map(
  (moduleName) => initializeModule(moduleName),
);

module.exports = async (app) => {
  app.modules = modules;
};
