const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const {
  addMovie,
  getMovies,
  deleteMovie,
  getTrailer,
} = require("../controllers/movies.controller");
const upload = require("../middlewares/upload.middleware");
const { protect } = require("../middlewares/auth.middleware");
const { admin } = require("../middlewares/role.middleware");
const Movie = require("../models/Movie");

router.get("/", getMovies);

router.get("/:id/trailer", getTrailer);

router.delete("/:id", protect, admin, deleteMovie);

router.get("/uploads-list", (req, res) => {
  const uploadsPath = path.join(__dirname, "../../public/uploads/not");

  fs.readdir(uploadsPath, (err, files) => {
    if (err) {
      return res.status(500).json({ message: "Չհաջողվեց կարդալ թղթապանակը" });
    }

    const images = files.filter((file) =>
      /\.(jpg|jpeg|png|gif|webp)$/i.test(file),
    );

    res.json(images);
  });
});

router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  }
});

router.get("/search/:title", async (req, res) => {
  try {
    const { title } = req.params;

    const movies = await Movie.find({
      title: { $regex: title, $options: "i" },
    }).limit(5); 

    res.json(movies);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error searching movies", error: err.message });
  }
});

router.post(
  "/add-movie",
  protect,
  admin,
  upload.fields([
    { name: "posterUrl", maxCount: 1 },
    { name: "imageUrl", maxCount: 1 },
    { name: "videoUrl", maxCount: 1 },
  ]),
  addMovie,
);

module.exports = router;
