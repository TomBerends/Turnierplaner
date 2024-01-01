module.exports = {
  populateLoggedInUser(req, res, next) {
    res.locals.loggedInUser = req.user;
    return next();
  },
  allowOnlyAuthenticatedUsers(req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    }
    req.flash(
      'warning',
      'Du bist nicht befugt, die angeforderte Seite zu betreten. Deshalb wurdest du auf die Startseite weitergeleitet.',
    );
    return res.redirect('/');
  },
  allowOnlyAdmins(req, res, next) {
    if (req.isAuthenticated() && req.user.isAdmin()) {
      return next();
    }
    req.flash(
      'warning',
      'Du bist nicht befugt, die angeforderte Seite zu betreten. Deshalb wurdest du auf die Startseite weitergeleitet.',
    );
    return res.redirect('/');
  },
};
