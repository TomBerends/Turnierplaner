const Features = require('../../lib/Features');

const featuresView = (req, res, _next) => {
  res.render('admin/featuresView', { features: { ...Features } });
};

module.exports = featuresView;
