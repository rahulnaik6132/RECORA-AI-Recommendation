const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    mediaUrl: String,
    mediaType: String,

    author: String,
    authorInitial: String,

    likes: { type: Number, default: 0 },

    // 🔥 REQUIRED FOR TOGGLE LIKE
    likedBy: {
      type: [String], // store usernames
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
