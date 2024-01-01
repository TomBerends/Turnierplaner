const createUsersView = (_req, res, _next) =>
  res.render('admin/createUsersView', {
    title: 'Administrationsbereich',
  });

module.exports = createUsersView;
