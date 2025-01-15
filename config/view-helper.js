import isDev from '../lib/is-dev.js';
import dateFormat from './date-format.js';
import crypto from 'node:crypto';

export default async (app) => {
  app.locals.h = {
    formatDate(date) {
      return dateFormat.formatDate(date);
    },
    formatTime(date) {
      return dateFormat.formatTime(date);
    },
    formatDateTime(date) {
      return dateFormat.format(date);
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
