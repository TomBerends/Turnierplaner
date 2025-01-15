import Features from '../../lib/features.js';

const featuresView = (req, res, _next) => {
  res.render('admin/featuresView', { features: { ...Features } });
};

export default featuresView;
