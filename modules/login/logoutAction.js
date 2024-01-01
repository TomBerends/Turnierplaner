const logoutAction = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash('info', 'Du bist nun ausgeloggt.');
    return res.redirect('/');
  });
};

module.exports = logoutAction;
