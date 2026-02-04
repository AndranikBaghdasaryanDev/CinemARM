const movieService = require("../services/movie.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const apiResponse = require("../utils/apiResponse");
const path = require("path");
const fs = require("fs");
const Movie = require("../models/Movie");

const addMovie = asyncHandler(async (req, res) => {
  const posterUrl = req.files["posterUrl"]
    ? `/uploads/${req.files["posterUrl"][0].filename}`
    : null;
  const imageUrl = req.files["imageUrl"]
    ? `/uploads/${req.files["imageUrl"][0].filename}`
    : null;

  const videoUrl = req.files["videoUrl"]
    ? `videos/${req.files["videoUrl"][0].filename}`
    : null;

  if (!posterUrl || !imageUrl) {
    return res
      .status(400)
      .json({ success: false, message: "Both images are required" });
  }

  const movie = await movieService.createMovie({
    ...req.body,
    posterUrl,
    imageUrl,
    videoUrl, 
  });

  res.status(201).json({ success: true, data: movie });
});

const getTrailer = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findById(id).select("videoUrl");

  if (!movie) {
    throw new ApiError(404, "Ֆիլմը չի գտնվել");
  }

  if (!movie.videoUrl) {
    throw new ApiError(404, "Այս ֆիլմը թրեյլեր չունի");
  }

  return res
    .status(200)
    .json(
      new apiResponse(200, { videoUrl: movie.videoUrl }, "Թրեյլերը հասանելի է"),
    );
});

const getMovies = asyncHandler(async (req, res) => {
  const movies = await movieService.getAllMovies();
  res.status(200).json({ success: true, data: movies });
});

const deleteMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findByIdAndDelete(req.params.id);
  if (!movie) {
    return res.status(404).json({ success: false, message: "Movie not found" });
  }
  res.status(200).json({ success: true, message: "Movie deleted" });
});

const getUploadsList = asyncHandler(async (req, res) => {
  const uploadsPath = path.join(process.cwd(), "public", "uploads");

  if (!fs.existsSync(uploadsPath)) {
    return res
      .status(404)
      .json({ success: false, message: "Folder not found" });
  }

  fs.readdir(uploadsPath, (err, files) => {
    if (err) {
      return res
        .status(500)
        .json({ success: false, message: "Error reading folder" });
    }

    const imageFiles = files.filter((file) =>
      /\.(jpg|jpeg|png|gif|webp)$/i.test(file),
    );

    res.status(200).json(imageFiles);
  });
});

module.exports = {
  addMovie,
  getMovies,
  deleteMovie,
  getUploadsList,
  getTrailer,
};
