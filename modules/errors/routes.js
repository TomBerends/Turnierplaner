import errorView from './errorView.js';
import pageNotFoundAction from './pageNotFoundAction.js';

export default async function (app, _module) {
  app.use(pageNotFoundAction);
  app.use(errorView);
}
