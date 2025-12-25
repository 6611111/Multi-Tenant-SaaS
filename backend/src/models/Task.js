const mongoose = require("mongoose");

module.exports = mongoose.model("Task", new mongoose.Schema({
  title: String,
  status: String,
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" }
}));
