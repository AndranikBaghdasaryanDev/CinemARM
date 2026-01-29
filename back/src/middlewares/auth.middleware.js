const jwt = require("jsonwebtoken");
const env = require("../config/env");
const { login } = require("../services/auth.service");

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) res.status(401).json({ message: "Invalid Token" });

  try {
    const decoded = jwt.verify(token, env.jwt.accessSecret);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Token Faild" });
  }
};

const adminOnly = async (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin access only" });
  }
};

module.exports = {
    protect,
    adminOnly
}
