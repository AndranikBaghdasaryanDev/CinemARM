const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middlewares/auth.middleware");

const {
  getUsers,
  addMovie,
  updateUser,
  deleteUser,
  deleteMovie,
} = require("../controllers/admin.controller");

router.use(protect);
router.use(adminOnly);

router.get("/get-users", getUsers);
router.put("/user/:id", updateUser);
router.delete("/user/:id", deleteUser);
router.post("/add-movie", addMovie);
router.delete("/movie/:id", deleteMovie);

module.exports = router;
