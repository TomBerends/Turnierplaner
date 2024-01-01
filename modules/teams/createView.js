const createView = async (req, res, _next) => {
  res.render('teams/createView', {
    title: 'Neues Team anlegen',
  });
};

module.exports = createView;
