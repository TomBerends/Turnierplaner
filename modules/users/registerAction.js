const User = require('../../models/User');
const Features = require('../../lib/Features');
const HttpError = require('../../lib/HttpError');

const registerAction = async (req, res, next) => {
  if (Features.registration.isDisabled) {
    return next(
      new HttpError({
        status: 403,
        title: 'Deaktiviert',
        message: 'Die Registrierung ist aktuell deaktiviert',
      }),
    );
  }
  const formData = req.body;
  const newUser = new User({
    userName: formData.userName,
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    roles: (await User.count()) > 0 ? ['USER'] : ['ADMIN', 'USER'],
  });
  newUser.setPassword(formData.password);
  try {
    await newUser.save();
    req.flash(
      'success',
      'Vielen Dank, deine Registrierung war erfolgreich. Du kannst dich jetzt einloggen.',
    );
    return res.redirect('/');
  } catch (err) {
    return next(err);
  }
};

module.exports = registerAction;
