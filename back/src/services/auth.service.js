const User = require("../models/User");
const { hashPassword, comparePassword } = require("./hash.service");
const { sendWelcomeEmail } = require("./mail.service");
const jwt = require("jsonwebtoken");
const env = require("../config/env");

const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { id: user._id, role: user.role, username: user.name },
    env.jwt.accessSecret,
    { expiresIn: env.jwt.accessExpiration },
  );
  return { accessToken };
};

const register = async (name, email, password) => {
  const candidate = await User.findOne({ email });
  if (candidate) throw new Error("User with this email already exists");

  const hashed = await hashPassword(password);
  const user = await User.create({ name, email, password: hashed });

  sendWelcomeEmail(user.email, user.name).catch((err) =>
    console.error("Mail Error:", err),
  );

  return generateTokens(user);
};

const login = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new Error("Invalid email or password");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid email or password");

  return generateTokens(user);
};

const getUserById = async (id) => {
  const user = await User.findById(id).select("-password"); 
  if (!user) throw new Error("User not found");
  return user;
};

module.exports = { register, login, getUserById };