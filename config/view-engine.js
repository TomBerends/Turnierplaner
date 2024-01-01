const path = require('path');

module.exports = async (app) => {
  const modulesDir = path.join(__dirname, '..', 'modules');
  const viewsDir = path.join(__dirname, '..', 'templates');
  app.set('views', modulesDir);
  app.set('view engine', 'pug');
  app.locals.basedir = viewsDir;
};
