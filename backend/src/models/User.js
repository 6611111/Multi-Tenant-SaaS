const mongoose = require("mongoose");

module.exports = mongoose.model("User", new mongoose.Schema({
  email: { type: String, unique: true },
  password: String,
  role: String, // super_admin, tenant_admin, user
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant" }
}));
