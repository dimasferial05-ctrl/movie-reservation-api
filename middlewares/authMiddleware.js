const jwt = require("jsonwebtoken");

// 1. Satpam Pintu Depan: Cek apakah user sudah login (punya token)
exports.verifyToken = (req, res, next) => {
  // Mengambil token dari header request
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res
      .status(401)
      .json({ message: "Akses ditolak! Anda belum login." });
  }

  try {
    // Format token biasanya "Bearer [token_panjang_disini]"
    const token = authHeader.split(" ")[1];
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    // Simpan data user (id & role) ke dalam objek request agar bisa dibaca nanti
    req.user = verified;
    next(); // Persilakan masuk ke proses selanjutnya
  } catch (error) {
    res
      .status(400)
      .json({ message: "Token tidak valid atau sudah kedaluwarsa!" });
  }
};

// 2. Satpam Pintu VIP: Cek apakah user tersebut adalah Admin
exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res
      .status(403)
      .json({ message: "Akses ditolak! Fitur ini khusus Admin." });
  }
  next(); // Persilakan masuk
};
