const router = require("express").Router();
const auth = require("../middleware/auth");
const Task = require("../models/Task");
const Project = require("../models/Project");

router.get("/:projectId", auth, async (req, res) => {
  try {
    const { projectId } = req.params;
    // verify project belongs to user's tenant (unless super_admin)
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (req.user.role !== 'super_admin' && String(project.tenantId) !== String(req.user.tenantId)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const tasks = await Task.find({ projectId });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { title, status, projectId } = req.body;
    if (!title || !projectId) return res.status(400).json({ message: 'title and projectId required' });

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (req.user.role !== 'super_admin' && String(project.tenantId) !== String(req.user.tenantId)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const task = await Task.create({ title, status: status || 'todo', projectId });
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
