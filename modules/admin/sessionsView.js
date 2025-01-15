import Session from '../../models/Session.js';
import logger from '../../lib/logger.js';

const sessionsView = async (req, res) => {
  try {
    const sessions = await Session.find().sort('-expires').exec();
    const activeSessions = sessions.map((session) => {
      const sessionData = JSON.parse(session.session);
      return {
        id: session._id,
        user: sessionData.user,
        expires: session.expires,
        isCurrentSession: session._id === req.sessionID,
      };
    });
    res.render('admin/sessionsView', {
      title: 'Sessions',
      sessions: activeSessions,
    });
  } catch (error) {
    logger.log('error', 'Fehler beim Laden der Sessions:', error);
    res.status(500).send('Fehler beim Laden der Sessions');
  }
};

export default sessionsView;
