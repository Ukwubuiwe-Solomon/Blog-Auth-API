const { string } = require("joi");
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      default: "Guest",
    },

    comment: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

articleSchema.index({ title: "text", content: "text" });

module.exports = mongoose.model("Article", articleSchema);
