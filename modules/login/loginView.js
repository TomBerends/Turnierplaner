const loginView = (_req, res) =>
  res.render('login/loginView', {
    title: 'Anmeldung',
  });

module.exports = loginView;
