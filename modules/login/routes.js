const express = require('express');
const populateLoggedInUser = require('./populateLoggedInUser');
const loginView = require('./loginView');
const loginAction = require('./loginAction');
const logoutAction = require('./logoutAction');

const router = express.Router();
router.use(populateLoggedInUser);
router.get('/login', loginView);
router.post('/login', loginAction);
router.get('/logout', logoutAction);

module.exports = async (app, module) => {
  app.use(module.route, router);
};
