const populateLoggedInUser = (req, res, next) => {
  res.locals.loggedInUser = req.user;
  next();
};

module.exports = populateLoggedInUser;
