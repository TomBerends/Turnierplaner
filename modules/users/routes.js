import express from 'express';
import { allowOnlyAuthenticatedUsers } from '../../lib/check-authorization.js';
import usersData from './usersData.js';
import usersView from './usersView.js';
import registerAction from './registerAction.js';
import registerView from './registerView.js';
import profileView from './profileView.js';
import updateAction from './updateAction.js';
import deleteAction from './deleteAction.js';
import editView from './editView.js';
import imageView from './imageView.js';

const usersDataOrUsersView = (req, res, next) => {
  // HTTP Content Negotiation
  const isJsonPreferredOverHtml = req.accepts(['json', 'html']) === 'json';
  const isHtmxSwapRequest = !!req.headers['hx-target'];
  if (isJsonPreferredOverHtml && !isHtmxSwapRequest) {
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

export default async function (app, module) {
  app.use(module.route, router);
}
