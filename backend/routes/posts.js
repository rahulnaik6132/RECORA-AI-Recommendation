const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

/* CREATE POST */
router.post("/", async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: "Failed to create post" });
  }
});

/* GET ALL POSTS */
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    const formatted = posts.map((p) => ({
      ...p._doc,
      id: p._id,
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});

// UPDATE post (EDIT)
// LIKE / UNLIKE POST
/* LIKE / UNLIKE POST (TOGGLE) */
router.put("/:id/like", async (req, res) => {
  try {
    const { userName } = req.body; // sent from frontend
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const alreadyLiked = post.likedBy.includes(userName);

    if (alreadyLiked) {
      // 🔽 UNLIKE
      post.likedBy = post.likedBy.filter((u) => u !== userName);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      // 🔼 LIKE
      post.likedBy.push(userName);
      post.likes += 1;
    }

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Like failed" });
  }
});



// LIKE / UNLIKE POST
router.put("/:id/like", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const { liked } = req.body;

    if (typeof post.likes !== "number") {
      post.likes = 0;
    }

    post.likes = liked ? post.likes - 1 : post.likes + 1;

    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Failed to update like" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { userName, userRole } = req.body; 
    // userRole = "admin" | "user"

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // 🔐 AUTHORIZATION CHECK
    if (post.author !== userName && userRole !== "admin") {
      return res.status(403).json({
        message: "You are not allowed to delete this post",
      });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});


module.exports = router;
