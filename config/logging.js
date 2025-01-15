import colors from 'colors';
import logger from '../lib/logger.js';
import dateFormat from './date-format.js';

const logRequest = (req, _res, next) => {
  logger.log(
    'http',
    `📄 ${colors.gray(dateFormat.format(new Date()))} ${colors.bold.green(
      req.method,
    )} ${colors.brightYellow(req.originalUrl)}`,
  );
  next();
};

export default async (app) => {
  app.log = logger.log;
  app.use(logRequest);
};
