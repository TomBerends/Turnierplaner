import Team from '../../models/Team.js';

const deleteAction = async (req, res, _next) => {
  const { teamId: id } = req.params;
  const team = await Team.findOne({ id });
  if (!req.user.isAdmin() && !req.user.isSameAs(team.createdBy)) {
    return res.status(403).send('Unauthorized');
  }
  await team.deleteOne();
  req.flash('success', `Das Team "${team.name}" wurde gelöscht.`);
  return res.redirect('/teams');
};

export default deleteAction;
