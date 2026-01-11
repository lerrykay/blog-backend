const express = require("express");
const router = express.Router();
const { createTransfer, getTransfers } = require("../controllers/transfer.controller");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/checkAdmin");

router.get("/", getTransfers);
router.post("/", auth, admin, createTransfer);

module.exports = router;
