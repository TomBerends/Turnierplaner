import express from 'express';
import { populateLoggedInUser } from '../../lib/check-authorization.js';
import loginView from './loginView.js';
import loginAction from './loginAction.js';
import logoutAction from './logoutAction.js';

const router = express.Router();
router.use(populateLoggedInUser);
router.get('/login', loginView);
router.post('/login', loginAction);
router.get('/logout', logoutAction);

export default async function (app, module) {
  app.use(module.route, router);
}
