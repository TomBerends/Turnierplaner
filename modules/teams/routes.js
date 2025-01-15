import express from 'express';
import {
  allowOnlyAdmins,
  allowOnlyAuthenticatedUsers,
} from '../../lib/check-authorization.js';

import teamsView from './teamsView.js';
import createAction from './createAction.js';
import createView from './createView.js';
import addMemberAction from './addMemberAction.js';
import deleteAction from './deleteAction.js';

const router = express.Router();
router.get('/', allowOnlyAuthenticatedUsers, teamsView);
router.post('/', allowOnlyAdmins, createAction);
router.get('/new', allowOnlyAdmins, createView);
// router.get('/:teamId', profileView);
router.post('/:teamId/members', allowOnlyAdmins, addMemberAction);
// router.get('/:teamId/edit', allowOnlyAdmins, editView);
router.delete('/:teamId', allowOnlyAuthenticatedUsers, deleteAction);

export default async function (app, module) {
  app.use(module.route, router);
}
