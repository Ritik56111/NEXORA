const router = require('express').Router();
const mongoose = require('mongoose');
const Task = require('../models/Task');
const Project = require('../models/Project');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.projectId) {
      if (!mongoose.isValidObjectId(req.query.projectId)) return res.status(400).json({ message: 'Invalid project ID.' });
      filter.project = req.query.projectId;
    }
    if (req.query.status && ['todo','in-progress','done'].includes(req.query.status)) filter.status = req.query.status;
    const tasks = await Task.find(filter).populate('project', 'name').sort({ dueDate: 1, createdAt: -1 }).limit(200);
    res.json({ tasks });
  } catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try {
    const { projectId, title, description = '', priority = 'medium', dueDate = null } = req.body;
    if (!mongoose.isValidObjectId(projectId)) return res.status(400).json({ message: 'Choose a valid project.' });
    if (typeof title !== 'string' || !title.trim()) return res.status(400).json({ message: 'Task title is required.' });
    const project = await Project.findOne({ _id: projectId, owner: req.user._id });
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (!['low','medium','high'].includes(priority)) return res.status(400).json({ message: 'Invalid priority.' });
    const task = await Task.create({ owner: req.user._id, project: project._id, title: title.trim(), description, priority, dueDate: dueDate || null });
    await Notification.create({ owner: req.user._id, title: 'Task created', message: title.trim(), type: 'task' });
    res.status(201).json({ task });
  } catch (e) { next(e); }
});
router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const allowed = {};
    for (const key of ['title','description','status','priority','dueDate']) if (req.body[key] !== undefined) allowed[key] = req.body[key];
    if (allowed.title !== undefined && (typeof allowed.title !== 'string' || !allowed.title.trim())) return res.status(400).json({ message: 'Task title is required.' });
    if (allowed.status !== undefined && !['todo','in-progress','done'].includes(allowed.status)) return res.status(400).json({ message: 'Invalid task status.' });
    if (allowed.priority !== undefined && !['low','medium','high'].includes(allowed.priority)) return res.status(400).json({ message: 'Invalid task priority.' });
    const task = await Task.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, allowed, { new: true, runValidators: true }).populate('project', 'name');
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    if (allowed.status === 'done') await Notification.create({ owner: req.user._id, title: 'Task completed', message: task.title, type: 'task' });
    res.json({ task });
  } catch (e) { next(e); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ success: true });
  } catch (e) { next(e); }
});
module.exports = router;