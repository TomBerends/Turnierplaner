const express = require('express');
const { allowOnlyAdmins } = require('../../lib/checkAuthorization');
const indexView = require('./indexView');
const featuresView = require('./featuresView');
const createUsersView = require('./createUsersView');
const envView = require('./envView');
const createUsersAction = require('./createUsersAction');
const replaceFeaturesAction = require('./replaceFeaturesAction');

const router = express.Router();
router.use(allowOnlyAdmins);
router.get('/', indexView);
router.get('/features', featuresView);
router.put('/features', replaceFeaturesAction);
router.get('/users', createUsersView);
router.post('/users', createUsersAction);
router.get('/env', envView);

module.exports = async (app, module) => {
  app.use(module.route, router);
};
