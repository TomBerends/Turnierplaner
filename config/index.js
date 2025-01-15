import modules from './modules.js';
import logging from './logging.js';
import processHooks from './process-hooks.js';
import database from './database.js';
import security from './security.js';
import viewEngine from './view-engine.js';
import viewHelper from './view-helper.js';
import forms from './forms.js';
import sessions from './sessions.js';
import authentication from './authentication.js';
import staticResources from './static-resources.js';
import routes from './routes.js';
import browserReload from './browser-reload.js';

const configs = [
  modules,
  logging,
  processHooks,
  database,
  security,
  viewEngine,
  viewHelper,
  staticResources,
  browserReload,
  forms,
  sessions,
  authentication,
  routes,
];

export default async (app) => {
  await Promise.all(configs.map((config) => config(app)));
};
