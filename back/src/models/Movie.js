const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
    },
    posterUrl: {
      type: String, 
      required: true,
    },
    imageUrl: {
      type: String, 
      required: true,
    },
    genre: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 10
    },
    releaseDate: {
      type: Date,
    },
    videoUrl: {
      type: String, 
    }
  },
  { timestamps: true },
);

module.exports = mongoose.model("Movie", movieSchema);