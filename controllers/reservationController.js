const db = require("../config/db");

exports.reserveSeats = async (req, res) => {
  const { showtime_id, seats } = req.body; // seats adalah array, misal: ["A1", "A2"]
  const user_id = req.user.id; // Didapat dari middleware verifyToken

  // Validasi input
  if (!seats || !Array.isArray(seats) || seats.length === 0) {
    return res.status(400).json({ message: "Pilih minimal satu kursi!" });
  }

  // Ambil koneksi khusus untuk memulai Transaksi Database
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction(); // MULAI TRANSAKSI

    // 1. Cek harga tiket jadwal tayang tersebut
    const [showtimes] = await connection.execute(
      "SELECT ticket_price FROM showtimes WHERE id = ?",
      [showtime_id],
    );
    if (showtimes.length === 0) {
      throw new Error("Jadwal tayang tidak ditemukan");
    }

    const ticket_price = showtimes[0].ticket_price;
    const total_price = ticket_price * seats.length; // Hitung total harga

    // 2. Buat data struk/reservasi utama
    const [reservationResult] = await connection.execute(
      "INSERT INTO reservations (user_id, showtime_id, total_price) VALUES (?, ?, ?)",
      [user_id, showtime_id, total_price],
    );
    const reservation_id = reservationResult.insertId;

    // 3. Masukkan kursi satu per satu ke tabel reserved_seats
    for (let seat of seats) {
      await connection.execute(
        "INSERT INTO reserved_seats (reservation_id, showtime_id, seat_number) VALUES (?, ?, ?)",
        [reservation_id, showtime_id, seat],
      );
    }

    await connection.commit(); // SIMPAN PERMANEN JIKA SEMUA BERHASIL
    res.status(201).json({
      message: "Reservasi berhasil!",
      reservation_id,
      total_price,
      seats,
    });
  } catch (error) {
    await connection.rollback(); // BATALKAN SEMUA JIKA ADA YANG GAGAL

    // Menangkap error jika kursi sudah ada di database (UNIQUE CONSTRAINT)
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        message:
          "Maaf, salah satu kursi yang Anda pilih sudah dipesan orang lain!",
      });
    }

    console.error(error);
    res
      .status(500)
      .json({ message: error.message || "Gagal melakukan reservasi." });
  } finally {
    connection.release(); // Kembalikan koneksi ke pool
  }
};

// Menampilkan Laporan Semua Reservasi (KHUSUS ADMIN)
exports.getAllReservationsReport = async (req, res) => {
  try {
    // Complex Query menggunakan JOIN untuk menggabungkan 4 tabel sekaligus
    const query = `
            SELECT 
                r.id AS reservation_id,
                u.name AS customer_name,
                m.title AS movie_title,
                s.start_time,
                s.studio_name,
                r.total_price,
                r.created_at AS booking_time
            FROM reservations r
            JOIN users u ON r.user_id = u.id
            JOIN showtimes s ON r.showtime_id = s.id
            JOIN movies m ON s.movie_id = m.id
            ORDER BY r.created_at DESC
        `;

    const [reports] = await db.execute(query);
    res.json(reports);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil laporan reservasi." });
  }
};
