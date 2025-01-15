import express from 'express';
import homeView from './homeView.js';

const router = express.Router();
router.get('/', homeView);

export default async function (app, module) {
  app.use(module.route, router);
}
