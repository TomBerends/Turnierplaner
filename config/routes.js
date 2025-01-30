import path from 'node:path';
import logger from '../lib/logger.js';
import { isFileReadable } from '../lib/fs-utils.js';
import * as url from 'node:url';

export default async (app) => {
  const { modules } = app;
  if (!modules) {
    throw new Error('Modules must be initialized first');
  }
  for (const module of modules) {
    const { name: moduleName, path: modulePath } = module;
    const routesPath = path.join(modulePath, 'routes.js');
    const hasReadableRoutes = isFileReadable(routesPath);
    if (!hasReadableRoutes) {
      logger.log(
        'warn',
        `No readable 'routes.js' exists in module '${moduleName}'.`,
      );
      continue;
    }
    const moduleRoutes = await import(url.pathToFileURL(routesPath).href);
    const { default: registerRoutesFn } = moduleRoutes;
    if (typeof registerRoutesFn !== 'function') {
      logger.log(
        'error',
        `File 'routes.js' does not export a function in module '${moduleName}'.`,
      );
      continue;
    }
    registerRoutesFn(app, module);
  }
};
