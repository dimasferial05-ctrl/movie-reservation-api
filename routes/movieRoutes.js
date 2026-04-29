const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");

// Import Middleware Satpam kita
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");

// URL: GET http://localhost:5000/api/movies (Tanpa satpam, siapa saja bisa lihat)
router.get("/", movieController.getAllMovies);

// URL: POST http://localhost:5000/api/movies (Dijaga 2 satpam: Harus Login & Harus Admin)
router.post("/", verifyToken, isAdmin, movieController.addMovie);

// URL: DELETE http://localhost:5000/api/movies/:id (Dijaga 2 satpam)
router.delete("/:id", verifyToken, isAdmin, movieController.deleteMovie);

module.exports = router;
