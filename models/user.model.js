const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
  firstName: { type: String, required:true },
  lastName: { type: String, required: true },
  dob: { type: Date, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  favoriteClub: { type: String },
  favoritePlayer: { type: String },
  role: { type: String, enum: ["user", "admin"], default: "user" },
});

const UserModel = mongoose.model("User", UserSchema);

module.exports = UserModel;
