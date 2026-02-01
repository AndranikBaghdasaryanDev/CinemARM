const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middlewares/auth.middleware");
const Movie = require("../models/Movie");

router.use(protect);
router.use(adminOnly);

router.get("/dashboard", (req, res) => {
  res.json({ message: "Welcome to Admin Dashboard" });
});

router.post("/add-movie", async (req, res) => {
  try {
    const {} = req.body;
    const result = await authService.login(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
  res.status(201).json({ message: "Movie added to database" });
});

router.delete("/user/:id", (req, res) => {
  res.json({ message: `User ${req.params.id} deleted` });
});

router.delete("/movie/:id", async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);

    if (!deletedMovie) {
      return res.status(404).json({ message: "Movie not found..." });
    }

    res.status(200).json({ message: "Movie deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
