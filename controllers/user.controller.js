const UserModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

const signup = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      dob,
      email,
      password,
      favoriteClub,
      favoritePlayer,
    } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await UserModel.create({
      firstName,
      lastName,
      dob,
      email,
      password: hashedPassword,
      favoriteClub,
      favoritePlayer,
    });

    await sendEmail({
  to: newUser.email,
  subject: "Welcome to Lerrykay House of Football ⚽",
  html: `
    <h2>Welcome ${newUser.firstName} 👋</h2>
    <p>Thanks for joining our football community.</p>
    <p>Stay updated with latest news and discussions.</p>
  `,
});

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role || "user" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res
      .status(201)
      .json({ message: "User registered successfully", user: newUser, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, role: user.role || "user" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .status(200)
      .json({ message: "User logged in successfully", user, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { signup, login, getUsers };
