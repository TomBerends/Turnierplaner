const express = require('express');
const {
  allowOnlyAdmins,
  allowOnlyAuthenticatedUsers,
} = require('../../lib/checkAuthorization');
const teamsView = require('./teamsView');
const createAction = require('./createAction');
const createView = require('./createView');
const addMemberAction = require('./addMemberAction');
const deleteAction = require('./deleteAction');

const router = express.Router();
router.get('/', allowOnlyAuthenticatedUsers, teamsView);
router.post('/', allowOnlyAdmins, createAction);
router.get('/new', allowOnlyAdmins, createView);
// router.get('/:teamId', profileView);
router.post('/:teamId/members', allowOnlyAdmins, addMemberAction);
// router.get('/:teamId/edit', allowOnlyAdmins, editView);
router.delete('/:teamId', allowOnlyAuthenticatedUsers, deleteAction);

module.exports = async (app, module) => {
  app.use(module.route, router);
};
