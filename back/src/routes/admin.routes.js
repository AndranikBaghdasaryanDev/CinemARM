const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middlewares/auth.middleware');

router.use(protect);
router.use(adminOnly);

router.get('/dashboard', (req, res) => {
  res.json({ message: "Welcome to Admin Dashboard" });
});

router.post('/add-movie', (req, res) => {
  res.status(201).json({ message: "Movie added to database" });
});

router.delete('/user/:id', (req, res) => {
  res.json({ message: `User ${req.params.id} deleted` });
});

module.exports = router;