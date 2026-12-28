const router = require('express').Router();
const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');
router.use(auth);
router.get('/', async (req, res, next) => {
  try {
    const [notifications, unread] = await Promise.all([
      Notification.find({ owner: req.user._id }).sort({ createdAt: -1 }).limit(100),
      Notification.countDocuments({ owner: req.user._id, readAt: null })
    ]);
    res.json({ notifications, unread });
  } catch (e) { next(e); }
});
router.patch('/:id/read', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid notification ID.' });
    const notification = await Notification.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, { readAt: new Date() }, { new: true });
    if (!notification) return res.status(404).json({ message: 'Notification not found.' });
    res.json({ notification });
  } catch (e) { next(e); }
});
router.post('/read-all', async (req, res, next) => {
  try {
    const result = await Notification.updateMany({ owner: req.user._id, readAt: null }, { readAt: new Date() });
    res.json({ success: true, modified: result.modifiedCount });
  } catch (e) { next(e); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid notification ID.' });
    const result = await Notification.deleteOne({ _id: req.params.id, owner: req.user._id });
    if (!result.deletedCount) return res.status(404).json({ message: 'Notification not found.' });
    res.json({ success: true });
  } catch (e) { next(e); }
});
module.exports = router;