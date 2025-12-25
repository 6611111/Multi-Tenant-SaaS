const mongoose = require("mongoose");

module.exports = mongoose.model("Project", new mongoose.Schema({
  name: String,
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant" }
}));
