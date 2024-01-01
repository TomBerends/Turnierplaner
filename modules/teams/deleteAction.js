const Team = require('../../models/Team');

const deleteAction = async (req, res, next) => {
  const { teamId: id } = req.params;
  try {
    const team = await Team.findOne({ id });
    if (!req.user.isAdmin() && !req.user.isSameAs(team.createdBy)) {
      return res.status(403).send('Unauthorized');
    }
    await team.deleteOne();
    req.flash('success', `Das Team "${team.name}" wurde gelöscht.`);
    return res.redirect('/teams');
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteAction;
