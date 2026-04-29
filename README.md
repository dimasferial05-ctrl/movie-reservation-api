# Movie Reservation System API

Sistem backend komplit untuk layanan reservasi tiket bioskop. Proyek ini mendemonstrasikan implementasi logika bisnis yang kompleks, manajemen database relasional, dan arsitektur _Role-Based Access Control_ (RBAC). Dibangun untuk menyelesaikan tantangan dari [roadmap.sh](https://roadmap.sh/projects/movie-reservation-system).

## ✨ Fitur Utama

- **Autentikasi & Otorisasi:** Sistem Login & Register menggunakan JSON Web Token (JWT) dengan pembagian peran (`admin` dan `user`).
- **Movie & Showtime Management:** Akses khusus Admin untuk mengelola data film dan jadwal tayang (CRUD).
- **Anti-Overbooking System:** Menggunakan _Database Transactions_ (`BEGIN`, `COMMIT`, `ROLLBACK`) dan _Unique Constraints_ MySQL untuk mencegah bentrok pesanan kursi di saat yang bersamaan.
- **Complex Reporting:** Menyajikan data laporan reservasi gabungan menggunakan SQL `JOIN` dari berbagai tabel entitas.

## 🗄️ Struktur Database (Relasional)

Terdapat 5 entitas utama yang saling berelasi:

1. `users` (Menyimpan data pengguna & kredensial)
2. `movies` (Katalog film)
3. `showtimes` (Jadwal penayangan)
4. `reservations` (Transaksi utama)
5. `reserved_seats` (Detail kursi dengan pengaman _Unique Key_)

## 🛠️ Teknologi yang Digunakan

- **Node.js & Express.js**
- **MySQL** (Database Relasional dengan driver `mysql2/promise`)
- **JWT (JSON Web Token)**
- **Bcrypt.js** (Untuk hashing password)

## 💻 Cara Menjalankan Secara Lokal

1. Clone repositori ini:
   ```bash
   git clone [https://github.com/dimasferial05-ctrl/movie-reservation-api.git](https://github.com/dimasferial05-ctrl/movie-reservation-api.git)
   cd movie-reservation-api
   ```
2. Install dependensi:

   ```bash
   npm install
   ```

3. Siapkan Database MySQL:
   - Buat database bernama movie_reservation.
   - Eksekusi schema tabel yang ada pada rancangan SQL.
4. Buat file .env di root direktori dan atur konfigurasi database serta rahasia JWT Anda.
5. Jalankan server:

   ```bash
   npm run dev

   ```

   👨‍💻 Penulis
   Dimas Ferial Hidayat

- GitHub: @dimasferial05-ctrl
