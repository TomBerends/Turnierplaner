import isDev from '../../lib/is-dev.js';

const catchErrorView = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  const status = err.status || 500;
  return res.status(status).render('errors/errorView', {
    ...{
      status,
      title: `Fehler ${status}`,
      message: err.message,
      backUrl: req.headers.referer,
      stack: isDev ? err.stack : {},
      request: req,
    },
    ...err,
  });
};

export default catchErrorView;
