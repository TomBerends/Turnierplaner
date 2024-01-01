const crypto = require('crypto');
const isDev = require('../lib/isDev');
const dateFormat = require('./date-format');

module.exports = async (app) => {
  app.locals.h = {
    formatDate(date) {
      return dateFormat.formatDate(date);
    },
    formatTime(date) {
      return dateFormat.formatTime(date);
    },
    stringify(obj) {
      return JSON.stringify(obj, null, 2);
    },
    isDev() {
      return isDev;
    },
    generateId() {
      return crypto.randomBytes(16).toString('hex');
    },
  };
};
