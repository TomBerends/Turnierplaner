const User = require('../../models/User');
const Features = require('../../lib/Features');
const HttpError = require('../../lib/HttpError');

const registerView = async (req, res, next) => {
  if (Features.registration.isDisabled) {
    return next(
      new HttpError({
        status: 403,
        title: 'Deaktiviert',
        message: 'Die Registrierung ist aktuell deaktiviert',
      }),
    );
  }
  const todayMidnight = new Date(new Date().setHours(0, 0, 0, 0));
  const registrationsToday = await User.newSince(todayMidnight);
  return res.render('users/registerView', {
    title: 'Registrierung',
    registrationsToday,
  });
};

module.exports = registerView;
