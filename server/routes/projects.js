const router = require('express').Router();
const Project = require('../models/Project');
const auth = require('../middleware/auth');
router.use(auth);
router.get('/', async (req, res, next) => { try { res.json({ projects: await Project.find({ owner: req.user._id }).sort({ createdAt: -1 }) }); } catch(e) { next(e); } });
router.post('/', async (req, res, next) => { try { const { name, description = '' } = req.body; if (!name || !String(name).trim()) return res.status(400).json({ message: 'Project name is required.' }); const project = await Project.create({ owner: req.user._id, name: String(name).trim(), description }); res.status(201).json({ project }); } catch(e) { next(e); } });
router.patch('/:id', async (req, res, next) => { try { const allowed = {}; for (const key of ['name','description','status','dueDate']) if (req.body[key] !== undefined) allowed[key] = req.body[key]; const project = await Project.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, allowed, { new: true, runValidators: true }); if (!project) return res.status(404).json({ message: 'Project not found.' }); res.json({ project }); } catch(e) { next(e); } });
router.delete('/:id', async (req, res, next) => { try { const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user._id }); if (!project) return res.status(404).json({ message: 'Project not found.' }); res.json({ success: true }); } catch(e) { next(e); } });
module.exports = router;
