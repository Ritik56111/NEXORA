const mongoose = require('mongoose');
const projectSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, default: '', maxlength: 1000 },
  status: { type: String, enum: ['active', 'completed', 'on-hold'], default: 'active' },
  dueDate: { type: Date, default: null },
}, { timestamps: true });
module.exports = mongoose.model('Project', projectSchema);
