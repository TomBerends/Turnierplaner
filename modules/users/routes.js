const express = require('express');
const { allowOnlyAuthenticatedUsers } = require('../../lib/checkAuthorization');
const usersData = require('./usersData');
const usersView = require('./usersView');
const registerAction = require('./registerAction');
const registerView = require('./registerView');
const profileView = require('./profileView');
const updateAction = require('./updateAction');
const deleteAction = require('./deleteAction');
const editView = require('./editView');
const imageView = require('./imageView');

const usersDataOrUsersView = (req, res, next) => {
  // HTTP Content Negotiation
  const isJsonPreferredOverHtml = req.accepts(['json', 'html']) === 'json';
  if (isJsonPreferredOverHtml) {
    return usersData(req, res, next);
  }
  return usersView(req, res, next);
};

const router = express.Router();
router.get('/', allowOnlyAuthenticatedUsers, usersDataOrUsersView);
router.get('/new', registerView);
router.post('/', registerAction);
router.get('/:userName', allowOnlyAuthenticatedUsers, profileView);
router.patch('/:userName', allowOnlyAuthenticatedUsers, updateAction);
router.delete('/:userName', allowOnlyAuthenticatedUsers, deleteAction);
router.get('/:userName/edit', allowOnlyAuthenticatedUsers, editView);
router.get('/:userName/image', allowOnlyAuthenticatedUsers, imageView);

module.exports = async (app, module) => {
  app.use(module.route, router);
};
