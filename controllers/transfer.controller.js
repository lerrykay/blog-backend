const Transfer = require("../models/transfer.model");

exports.createTransfer = async (req, res) => {
  try {
    const transfer = await Transfer.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Transfer posted successfully",
      transfer,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getTransfers = async (req, res) => {
  try {
    const transfers = await Transfer.find()
      .populate("createdBy", "firstName lastName")
      .sort({ createdAt: -1 });

    res.json(transfers);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};