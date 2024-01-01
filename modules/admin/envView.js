const indexView = (_req, res, _next) => {
  const env = Object.keys(process.env)
    .sort()
    .reduce(
      (object, key) => Object.assign(object, { [key]: process.env[key] }),
      {},
    );
  return res.render('admin/envView', {
    title: 'Environment',
    env,
  });
};

module.exports = indexView;
