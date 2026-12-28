const mongoose = require('mongoose');
const notificationSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  message: { type: String, required: true, trim: true, maxlength: 500 },
  type: { type: String, enum: ['system', 'project', 'task', 'security'], default: 'system' },
  readAt: { type: Date, default: null, index: true }
}, { timestamps: true });
notificationSchema.index({ owner: 1, createdAt: -1 });
module.exports = mongoose.model('Notification', notificationSchema);