const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/reservationController");

// Import isAdmin juga untuk laporan
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");

// URL: GET http://localhost:5000/api/reservations/report (KHUSUS ADMIN)
router.get(
  "/report",
  verifyToken,
  isAdmin,
  reservationController.getAllReservationsReport,
);

// URL: POST http://localhost:5000/api/reservations (User Biasa)
router.post("/", verifyToken, reservationController.reserveSeats);

module.exports = router;
