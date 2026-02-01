const authService = require("../services/auth.service");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const result = await authService.register(name, email, password);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

const user = async (req, res) => {
  try {
    const userId = req.user.id; 
    const currentUser = await authService.getUserById(userId);
    res.json(currentUser);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

module.exports = { register, login, user };