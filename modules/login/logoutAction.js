const logoutAction = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.user = null;
    req.flash('info', 'Du bist nun ausgeloggt.');
    return res.redirect('/');
  });
};

export default logoutAction;
