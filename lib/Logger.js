const winston = require('winston');

const Logger = winston.createLogger({
  level: 'debug',
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.simple(),
  ),
  transports: [new winston.transports.Console()],
});

const logLevels = Object.keys(winston.config.npm.levels);

const log = (...args) => {
  if (logLevels.includes(args[0])) {
    Logger.log.apply(Logger, [...args]);
  } else {
    Logger.log.apply(Logger, ['info', ...args]);
  }
};

module.exports = { log, instance: Logger };
