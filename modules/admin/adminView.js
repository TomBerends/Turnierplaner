const adminView = (req, res, _next) => {
  res.render('admin/adminView', { title: 'Admin' });
};

export default adminView;
