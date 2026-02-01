const express = require("express");
const cors = require("cors");
const path = require("path");

// Ներմուծում ենք ռոութերը
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const movieRoutes = require("./routes/movies.routes");
const corsOptions = require("./config/cors");
const { protect } = require("./middlewares/auth.middleware");

const app = express();

app.use(cors(corsOptions));

app.use(express.json());

app.use("/uploads", express.static(path.join(process.cwd(), "public", "uploads")));

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/movie", movieRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ success: false, message: "Something went wrong!" });
});

module.exports = app;