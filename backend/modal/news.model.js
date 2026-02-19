const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    title: { type: String },
    sequenceNumber: { type: Number, required: true },
    content: { type: String },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "category",
    },

    image: { type: String },
    isActive: { type: Boolean, default: true },
  },

  {
    timestamps: true,
  },
);

const news = mongoose.model("news", newsSchema);

module.exports = { news };
