import Session from '../../models/Session.js';

const deleteSessionAction = async (req, res) => {
  try {
    if (req.params.id === req.sessionID) {
      return res.status(400).json({
        error: 'Die aktuelle Session kann nicht gelöscht werden',
      });
    }
    await Session.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Fehler beim Löschen der Session:', error);
    res.status(500).json({ error: 'Fehler beim Löschen der Session' });
  }
};

export default deleteSessionAction;
