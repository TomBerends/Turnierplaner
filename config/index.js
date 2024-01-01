const modules = require('./modules');
const logging = require('./logging');
const processHooks = require('./process-hooks');
const database = require('./database');
const security = require('./security');
const viewEngine = require('./view-engine');
const viewHelper = require('./view-helper');
const forms = require('./forms');
const sessions = require('./sessions');
const authentication = require('./authentication');
const staticResources = require('./static-resources');
const routes = require('./routes');
const browserReload = require('./browser-reload');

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

module.exports = async (app) => {
  Promise.all(configs.map((config) => config(app)));
};
