const router = require('express').Router();
const Project = require('../models/Project');
const Task = require('../models/Task');
const Contact = require('../models/Contact');
const auth = require('../middleware/auth');
router.use(auth);
router.get('/overview', async (req, res, next) => {
  try {
    const owner = req.user._id;
    const [projectCounts, taskCounts, recentProjects, recentTasks, contacts] = await Promise.all([
      Project.aggregate([{ $match: { owner } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
      Task.aggregate([{ $match: { owner } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
      Project.find({ owner }).sort({ updatedAt: -1 }).limit(5).select('name status updatedAt'),
      Task.find({ owner }).sort({ updatedAt: -1 }).limit(8).populate('project', 'name').select('title status priority dueDate updatedAt project'),
      Contact.countDocuments({ email: req.user.email })
    ]);
    const countMap = rows => Object.fromEntries(rows.map(row => [row._id, row.count]));
    const projects = countMap(projectCounts), tasks = countMap(taskCounts);
    const totalProjects = Object.values(projects).reduce((a,b)=>a+b,0);
    const totalTasks = Object.values(tasks).reduce((a,b)=>a+b,0);
    res.json({
      projects: { total: totalProjects, active: projects.active || 0, completed: projects.completed || 0, onHold: projects['on-hold'] || 0 },
      tasks: { total: totalTasks, todo: tasks.todo || 0, inProgress: tasks['in-progress'] || 0, done: tasks.done || 0, completionRate: totalTasks ? Math.round(((tasks.done || 0) / totalTasks) * 100) : 0 },
      recentProjects, recentTasks, contactSubmissions: contacts
    });
  } catch (e) { next(e); }
});
module.exports = router;