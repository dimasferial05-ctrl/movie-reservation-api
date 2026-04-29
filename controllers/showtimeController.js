const db = require("../config/db");

// 1. Melihat jadwal tayang berdasarkan ID film (Bisa diakses siapa saja)
exports.getShowtimesByMovie = async (req, res) => {
  const movieId = req.params.movieId;

  try {
    const [showtimes] = await db.execute(
      "SELECT * FROM showtimes WHERE movie_id = ? ORDER BY start_time ASC",
      [movieId],
    );
    res.json(showtimes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil jadwal tayang." });
  }
};

// 2. Menambahkan jadwal tayang (KHUSUS ADMIN)
exports.addShowtime = async (req, res) => {
  const { movie_id, start_time, ticket_price, studio_name } = req.body;

  try {
    // Cek dulu apakah filmnya ada
    const [movie] = await db.execute("SELECT id FROM movies WHERE id = ?", [
      movie_id,
    ]);
    if (movie.length === 0) {
      return res.status(404).json({ message: "Film tidak ditemukan." });
    }

    // Masukkan jadwal ke database
    const [result] = await db.execute(
      "INSERT INTO showtimes (movie_id, start_time, ticket_price, studio_name) VALUES (?, ?, ?, ?)",
      [movie_id, start_time, ticket_price, studio_name],
    );

    res
      .status(201)
      .json({
        message: "Jadwal tayang berhasil ditambahkan!",
        showtimeId: result.insertId,
      });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menambahkan jadwal tayang." });
  }
};
