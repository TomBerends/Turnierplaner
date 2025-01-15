import path from 'node:path';

export default async (app) => {
  const modulesDir = path.join(import.meta.dirname, '..', 'modules');
  const templatesDir = path.join(import.meta.dirname, '..', 'templates');
  app.set('views', modulesDir);
  app.set('view engine', 'pug');
  app.locals.basedir = templatesDir;
};
