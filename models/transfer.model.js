const mongoose = require("mongoose");

const transferSchema = new mongoose.Schema(
  { 
    playerName: { type: String, required: true },
    fromClub: { type: String, required: true },
    toClub: { type: String, required: true },
    fee: { type: String, required: true },
    status: {
      type: String,
      enum: ["Rumour", "Confirmed", "Here We Go"],
      default: "Rumour",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transfer", transferSchema);