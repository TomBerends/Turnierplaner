const homeView = (_req, res, _next) => {
  const title = 'IBS Starter';
  return res.render('home/homeView', {
    title,
  });
};

module.exports = homeView;
