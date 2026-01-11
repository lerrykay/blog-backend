const express = require("express");
const router = express.Router();
const {
  createPost,
  deletePost,
  updatePost,
} = require("../controllers/admin.controller");
const authMiddleware = require("../middleware/authMiddleware");
const checkAdmin = require("../middleware/checkAdmin");
const upload = require("../middleware/multer");


router.post(
  "/posts",
  authMiddleware,
  checkAdmin,
  upload.single("image"),
  createPost
);


router.delete("/posts/:postId", authMiddleware, checkAdmin, deletePost);


router.put(
  "/posts/:postId",
  authMiddleware,
  checkAdmin,
  upload.single("image"), 
  updatePost
);

module.exports = router;