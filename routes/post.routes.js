
const express = require("express");
const router = express.Router();
const {
  getPosts,
  createPost,
  likePost,
} = require("../controllers/post.controller");
const {
  addComment,
  getComments,
} = require("../controllers/comment.controller");
const authMiddleware = require("../middleware/authMiddleware");


router.get("/", getPosts); 
router.post("/:postId/like",authMiddleware, likePost); 
router.post("/:postId/comment",authMiddleware, addComment);
router.get("/:postId/comments", getComments);

module.exports = router;
