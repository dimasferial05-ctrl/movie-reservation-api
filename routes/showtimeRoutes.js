const express = require("express");
const router = express.Router();
const showtimeController = require("../controllers/showtimeController");
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");

// URL: GET http://localhost:5000/api/showtimes/movie/1 (Tanpa satpam)
router.get("/movie/:movieId", showtimeController.getShowtimesByMovie);

// URL: POST http://localhost:5000/api/showtimes (Dijaga 2 satpam: Harus Login & Harus Admin)
router.post("/", verifyToken, isAdmin, showtimeController.addShowtime);

module.exports = router;
