const db = require("../config/db");

// 1. Menampilkan semua film (Bisa diakses siapa saja)
exports.getAllMovies = async (req, res) => {
  try {
    const [movies] = await db.execute(
      "SELECT * FROM movies ORDER BY created_at DESC",
    );
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data film." });
  }
};

// 2. Menambahkan film baru (KHUSUS ADMIN)
exports.addMovie = async (req, res) => {
  const { title, description, genre, poster_url } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO movies (title, description, genre, poster_url) VALUES (?, ?, ?, ?)",
      [title, description, genre, poster_url],
    );
    res
      .status(201)
      .json({
        message: "Film berhasil ditambahkan!",
        movieId: result.insertId,
      });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menambahkan film." });
  }
};

// 3. Menghapus film (KHUSUS ADMIN)
exports.deleteMovie = async (req, res) => {
  const movieId = req.params.id; // Mengambil ID dari URL

  try {
    const [result] = await db.execute("DELETE FROM movies WHERE id = ?", [
      movieId,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Film tidak ditemukan." });
    }

    res.json({ message: "Film berhasil dihapus!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menghapus film." });
  }
};
