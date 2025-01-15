import express from 'express';
import { allowOnlyAdmins } from '../../lib/check-authorization.js';
import adminView from './adminView.js';
import featuresView from './featuresView.js';
import replaceFeaturesAction from './replaceFeaturesAction.js';
import createUsersView from './createUsersView.js';
import createUsersAction from './createUsersAction.js';
import envView from './envView.js';
import sessionsView from './sessionsView.js';
import deleteSessionAction from './deleteSessionAction.js';

const router = express.Router();
router.use(allowOnlyAdmins);
router.get('/', adminView);
router.get('/features', featuresView);
router.put('/features', replaceFeaturesAction);
router.get('/users', createUsersView);
router.post('/users', createUsersAction);
router.get('/env', envView);
router.get('/sessions', sessionsView);
router.delete('/sessions/:id', deleteSessionAction);

export default async function (app, module) {
  app.use(module.route, router);
}
