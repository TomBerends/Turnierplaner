import Features from '../../lib/features.js';

const replaceFeaturesAction = (req, res, _next) => {
  const features = req.body;
  Object.keys(Features).forEach((feature) => {
    if (features[feature]) {
      Features[feature].enable();
    } else {
      Features[feature].disable();
    }
  });
  req.flash('info', 'Änderungen für die Laufzeit der Anwendung gespeichert');
  res.redirect('/admin/features');
};

export default replaceFeaturesAction;
