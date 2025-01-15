import { format as formatFn } from 'date-fns';
import { TZDate } from '@date-fns/tz';

const localized = (date, dateFormat) =>
  formatFn(new TZDate(date, 'Europe/Berlin'), dateFormat);

export default {
  format(date) {
    return localized(date, 'dd.MM.yy HH:mm:ss');
  },
  formatDate(date) {
    // e.g. date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })
    // e.g. new Date('2024-03-25').toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })
    return localized(date, 'dd.MM.yy');
  },
  formatTime(date) {
    return localized(date, 'HH:mm:ss');
  },
};
