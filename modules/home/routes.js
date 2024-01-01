const express = require('express');
const homeView = require('./homeView');

const router = express.Router();
router.get('/', homeView);

module.exports = async (app, module) => {
  app.use(module.route, router);
};
