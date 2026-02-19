const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema({
  image: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category",
  },
});

module.exports = mongoose.model("Image", imageSchema);
