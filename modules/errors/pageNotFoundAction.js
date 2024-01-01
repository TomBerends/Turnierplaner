const HttpError = require('../../lib/HttpError');

const pageNotFoundAction = (req, _res, next) => {
  const err = new HttpError({
    status: 404,
    title: 'Nicht gefunden',
    message: `Die Seite '${req.url}' existiert nicht`,
  });
  return next(err);
};

module.exports = pageNotFoundAction;
