const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String },
  nameHindi: { type: String },
  slug: { type: String, unique: true, index: true },
  icon: { type: String },
  isActive: { type: Boolean, default: true },
  created_at: { type: Date },
  updated_at: { type: Date, default: Date.now },
});

const category = mongoose.model("category", categorySchema);

module.exports = { category };
