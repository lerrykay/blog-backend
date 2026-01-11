const Post = require("../models/post.model");
const User = require("../models/user.model");


const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Comment text required" });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = {
      user: req.user._id,
      text,
      createdAt: new Date(),
    };

    post.comments.push(comment);
    await post.save();

    
    const populatedPost = await Post.findById(post._id).populate(
      "comments.user",
      "firstName lastName"
    );

    res.status(201).json({ message: "Comment added", post: populatedPost });
  } catch (err) {
    console.error("ADD COMMENT ERROR:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const getComments = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId).populate(
      "comments.user",
      "firstName lastName"
    );
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json(post.comments);
  } catch (err) {
    console.error("GET COMMENTS ERROR:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { addComment, getComments };