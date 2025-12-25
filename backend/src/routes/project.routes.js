const router = require("express").Router();
const auth = require("../middleware/auth");
const Project = require("../models/Project");

router.get("/", auth, async (req, res) => {
  try {
    // super_admin can pass tenantId as query param
    const tenantId = req.user.role === 'super_admin' ? req.query.tenantId || null : req.user.tenantId;
    const filter = {};
    if (tenantId) filter.tenantId = tenantId;
    else if (req.user.role !== 'super_admin') filter.tenantId = req.user.tenantId;

    const projects = await Project.find(filter);
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { name, tenantId: bodyTenant } = req.body;
    if (!name) return res.status(400).json({ message: 'Project name required' });

    let tenantId;
    if (req.user.role === 'super_admin') {
      tenantId = bodyTenant; // allow super_admin to create for any tenant
      if (!tenantId) return res.status(400).json({ message: 'tenantId required for super_admin' });
    } else {
      tenantId = req.user.tenantId;
    }

    const project = await Project.create({ name, tenantId });
    res.status(201).json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
