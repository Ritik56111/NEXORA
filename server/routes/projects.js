const router = require('express').Router();
const mongoose = require('mongoose');
const Project = require('../models/Project');
const Task = require('../models/Task');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');
router.use(auth);

router.get('/', async (req, res, next) => {
  try { res.json({ projects: await Project.find({ owner: req.user._id }).sort({ createdAt: -1 }) }); }
  catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try {
    const { name, description = '', dueDate = null } = req.body;
    if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ message: 'Project name is required.' });
    const project = await Project.create({ owner: req.user._id, name: name.trim(), description, dueDate: dueDate || null });
    await Notification.create({ owner: req.user._id, title: 'Project created', message: project.name, type: 'project' });
    res.status(201).json({ project });
  } catch (e) { next(e); }
});
router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid project ID.' });
    const allowed = {};
    for (const key of ['name', 'description', 'status', 'dueDate']) if (req.body[key] !== undefined) allowed[key] = req.body[key];
    const project = await Project.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, allowed, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    res.json({ project });
  } catch (e) { next(e); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid project ID.' });
    const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    await Task.deleteMany({ project: project._id, owner: req.user._id });
    await Notification.create({ owner: req.user._id, title: 'Project deleted', message: project.name, type: 'project' });
    res.json({ success: true });
  } catch (e) { next(e); }
});
module.exports = router;
