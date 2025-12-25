const bcrypt = require("bcrypt");
const Tenant = require("./models/Tenant");
const User = require("./models/User");
const Project = require("./models/Project");
const Task = require("./models/Task");

module.exports = async () => {
  const exists = await User.findOne();
  if (exists) return;

  // Create a tenant and users
  const tenant = await Tenant.create({ name: "Tenant One" });

  const superAdmin = await User.create({
    email: "super@admin.com",
    password: await bcrypt.hash("admin123", 10),
    role: "super_admin"
  });

  const tenantAdmin = await User.create({
    email: "tenant@admin.com",
    password: await bcrypt.hash("admin123", 10),
    role: "tenant_admin",
    tenantId: tenant._id
  });

  const regularUser = await User.create({
    email: "user@tenant.com",
    password: await bcrypt.hash("user123", 10),
    role: "user",
    tenantId: tenant._id
  });

  // Create a sample project and task for the tenant
  const project = await Project.create({ name: 'Project One', tenantId: tenant._id });
  await Task.create({ title: 'Initial task', status: 'todo', projectId: project._id });

  return { superAdmin, tenantAdmin, regularUser };
};
