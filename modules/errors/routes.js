const errorView = require('./errorView');
const pageNotFoundAction = require('./pageNotFoundAction');

module.exports = async (app, _module) => {
  app.use(pageNotFoundAction);
  app.use(errorView);
};
