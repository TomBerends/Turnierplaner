const passport = require('passport');

const authenticate = passport.authenticate('local', {
  failureRedirect: '/login',
  failureFlash: true,
});

const authenticateSuccessAction = (req, res) => {
  req.flash('info', `Du bist nun eingeloggt als "${req.user.userName}".`);
  return res.redirect('/');
};

const loginAction = [authenticate, authenticateSuccessAction];

module.exports = loginAction;
