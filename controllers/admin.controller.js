const Post = require("../models/post.model"); 


const createPost = async (req, res) => {
  try {
    console.log(" ");
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);
    console.log("req.user:", req.user);
    console.log(" ");

    const { title, content, imageUrl } = req.body; 

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content required" });
    }

    
    const image = req.file ? req.file.path : imageUrl || null;

    const post = new Post({
      title,
      content,
      image,
      author: req.user._id,
    });

    await post.save();

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.error("CREATE POST ERROR:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    await post.remove();
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { title, content } = req.body;
    const image = req.file ? req.file.path : undefined;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.title = title || post.title;
    post.content = content || post.content;
    if (image) post.image = image;

    await post.save();
    res.json({ message: "Post updated successfully", post });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  createPost,
  deletePost,
  updatePost,
};