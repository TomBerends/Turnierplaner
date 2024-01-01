/* eslint-disable global-require */
/* eslint-disable import/no-dynamic-require */
const path = require('path');
const Logger = require('../lib/Logger');
const isFileReadable = require('../lib/isFileReadable');

module.exports = async (app) => {
  const { modules } = app;
  if (!modules) {
    throw new Error('Modules must be initialized first');
  }
  modules.forEach((module) => {
    const { name: moduleName, path: modulePath } = module;
    const routesPath = path.join(modulePath, 'routes.js');
    const hasReadableRoutes = isFileReadable(routesPath);
    if (!hasReadableRoutes) {
      Logger.log(
        'warn',
        `No readable 'routes.js' exists in module '${moduleName}'.`,
      );
      return;
    }
    const registerRoutes = require(routesPath);
    if (typeof registerRoutes !== 'function') {
      Logger.log(
        'error',
        `File 'routes.js' does not export a function in module '${moduleName}'.`,
      );
      return;
    }
    registerRoutes(app, module);
  });
};
