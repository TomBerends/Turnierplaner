const colors = require('colors');
const Logger = require('../lib/Logger');
const dateFormat = require('./date-format');

const logRequest = (req, _res, next) => {
  Logger.log(
    'http',
    `📄 ${colors.gray(dateFormat.format(new Date()))} ${colors.bold.green(
      req.method,
    )} ${colors.brightYellow(req.originalUrl)}`,
  );
  next();
};

module.exports = async (app) => {
  app.log = Logger.log;
  app.use(logRequest);
};
