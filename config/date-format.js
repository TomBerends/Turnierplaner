const de = require('date-fns/locale/de');
const { format } = require('date-fns');
const { utcToZonedTime } = require('date-fns-tz');

const localized = (date, dateFormat) =>
  format(utcToZonedTime(date, 'Europe/Berlin'), dateFormat, { locale: de });

module.exports = {
  format(date) {
    return localized(date, 'dd.MM.yy HH:mm:ss');
  },
  formatDate(date) {
    return localized(date, 'dd.MM.yy');
  },
  formatTime(date) {
    return localized(date, 'HH:mm:ss');
  },
};
