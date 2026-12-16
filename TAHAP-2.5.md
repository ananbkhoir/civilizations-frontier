# Tahap 2.5 — Fondasi pertandingan Zaman Batu

**Status** — Fondasi diterapkan dan diuji. Bagian 5 mencatat pekerjaan tahap berikutnya. [Aturan desain](ATURAN-GAME.md) menjadi acuan mekanik dan biaya.

**Tujuan** — Pemain dan AI memulai duel dari kondisi setara. Keputusan pertama pemain adalah mengarahkan Scout, mengatur pekerja, dan menambah kapasitas permukiman. Pertahankan kamera 3D, minimap, kabut eksplorasi, serta pencahayaan Tahap 2.

## 1. Lobi dan identitas pemain

- Hapus pilihan negara, stok berdasarkan negara, dan bonus faksi dari lobi serta simulasi. Profil lama tidak boleh mengaktifkan bonus saat memulai pertandingan.
- Jadikan Pohon Peradaban sebagai ensiklopedia. Preferensi akun hanya mengatur urutan pilihan otomatis saat syarat era terpenuhi.
- Tampilkan Zaman Batu dan identitas pemain tanpa bendera negara. Warna tim membedakan pemilik unit.
- Simpan model balai, rumah bergenteng, dan ladang lama untuk era yang sesuai. Hapus dari permukiman awal, termasuk objek dekoratif yang menghalangi jalan.

## 2. Kondisi pada 00:00

Gunakan satu prosedur inisialisasi untuk semua pemain, termasuk AI pada setiap tingkat kesulitan.

| Elemen per pemain | Kondisi awal |
| --- | --- |
| Altar | 1 sudah berdiri. Pusat sementara. Kehilangannya sebelum transisi berarti kalah. |
| Bulwark | 1 sudah berdiri dan menjaga area awal |
| Worker | 10 aktif, 5 menuju pohon dan 5 menuju semak beri |
| Scout | 1 aktif, siap menerima perintah dan membuka kabut |
| Prajurit | 0 |
| Antrean Altar | 2 Worker dalam antrean, terpisah dari 10 Worker aktif |
| Riset | 0 selesai dan 0 berjalan |
| Stok | Sama untuk semua pihak, cukup untuk memulai produksi Worker |
| Lingkungan | Akses sebanding ke kayu, beri dan lahan untuk Hut |

**Nilai uji awal** — Kapasitas 13. Saat Worker selesai, satu reservasi berubah menjadi satu penghuni. Hut yang selesai menambah 3 kapasitas. Lihat [biaya dan durasi](README.md) untuk rincian.

## 3. Aktivitas awal yang harus berfungsi

- Buat model 3D prasejarah untuk Altar, Bulwark, Hut, Worker dan Scout. Bedakan Scout dari Worker agar mudah dipilih.
- Hubungkan pekerja ke pohon atau semak nyata. Pekerja hanya menghasilkan bahan sesuai tugas saat bekerja. Memindahkan pekerja menghentikan hasil tugas sebelumnya. Hapus pendapatan ganda pasif per Worker.
- Klik Scout untuk menjelajah. Perbarui minimap dan kabut mengikuti posisi unit. Lokasi musuh tidak ditampilkan di luar jangkauan pandang.
- Sediakan antrean dasar Altar untuk Worker dan Scout. Satu-satunya riset Altar adalah Fur Shoes, terkunci sampai pemain menelitinya. Hindari produksi instan.
- Izinkan penempatan Hut sebagai penghalang sementara. Perbarui navigasi dan kapasitas setelah konstruksi selesai. Wall dan Palisade belum tersedia.
- Hilangkan gelombang pasukan gratis, bonus tempur berdasarkan tingkat kesulitan, dan penghitung gelombang. AI menjalankan pembagian kerja dan antrean awal dengan aturan yang sama. Strategi AI lengkap menyusul.
- Nonaktifkan jalan pintas prototipe untuk membeli prajurit, naik zaman, atau mendirikan monumen langsung dari HUD. Uji kekalahan melalui penghancuran Altar dalam simulasi hingga produksi militer tersedia.

## 4. Peta dan antarmuka

- Ganti tiga jembatan kayu dengan air dangkal berwarna terang atau tanah genting. Sesuaikan geometri, rute unit, minimap, panduan dan tes. Tidak ada aksi membangun atau menghancurkan jembatan.
- Worker dan unit darat biasa dapat melintasi air dangkal. Air dalam memblokir mereka. Pastikan markas pada peta uji tetap terhubung lewat lintasan alami.
- HUD atas menampilkan zaman, waktu, pangan, bahan bangunan dan populasi. Panel bawah menampilkan objek terpilih, tugas, antrean, progres dan aksi yang sesuai. Berikan alasan ketika aksi terkunci.

## 5. Aturan untuk tahap berikutnya

Bagian ini menentukan batas desain agar sistem lanjutan tidak bertentangan dengan pembukaan Zaman Batu. Implementasi lengkapnya berada di luar syarat kelulusan Tahap 2.5.

| Sistem | Ketentuan |
| --- | --- |
| Ekonomi dan satwa | Stok terbatas, pengangkutan, penyimpanan, perburuan dan peternakan. Worker Batu mengumpulkan daging 1,45 kali laju beri. Ikuti tabel satwa, agresi, batas pengejaran dan kematian Mammoth pada 12:00. |
| Perikanan dan transportasi | Ikan kecil berisi 500 pangan, dipanen Worker dari tepi atau kapal nelayan. Ikan besar hanya oleh kapal nelayan. Tambahkan dermaga, angkutan laut dan pengecualian unit khusus sesuai era. |
| Bangunan dan riset | Warehouse, Fight Pit, Stonecutter dan Temple dibangun setelah pertandingan dimulai. Semua riset memerlukan bangunan terkait. Terapkan biaya, waktu dan prasyarat sebelum efek aktif. |
| Fight Pit | Hanya Warrior (45 pangan), Slinger (50 pangan setelah Stonecutter), dan Maceman (50 pangan + 30 kayu setelah riset Mace seharga 100 kayu). Masing-masing memakai 1 populasi. |
| Era | Batu → Perunggu → Besi → Pertengahan Awal → Pertengahan Akhir → Industri I → Industri II. Pilih Eropa atau Asia di Temple menuju Perunggu, subwilayah di akhir Besi, lalu negara terbuka atau Abstract Country di akhir Pertengahan Akhir. |
| Pertahanan | Palisade dan Gate mulai Perunggu, Stone Wall mulai Pertengahan Awal, pertahanan modern sesuai negara pada Industri. |
| AI | Bangun ekonomi mandiri, riset, produksi dan pilihan budaya dengan biaya serta syarat yang sama dengan pemain. |

## 6. Kriteria selesai

- [x] Pada 00:00, bandingkan status kedua pihak pada semua tingkat kesulitan dan profil lama. Hanya identitas, warna dan posisi yang berbeda.
- [x] Pastikan tepat 10 Worker aktif, 2 pesanan, 1 Scout dan 0 prajurit. Tidak ada bonus, teknologi aktif, atau unit gratis dari timer lama.
- [x] Alihkan satu pemetik beri. Produksi pangan berkurang tanpa mengurangi produksi kayu.
- [x] Selesaikan dua pesanan awal. Pastikan populasi tidak dihitung dua kali. Bangun satu Hut dan verifikasi kenaikan kapasitas tepat 3.
- [x] Kirim Scout melewati lintasan dangkal dan uji jalur air dalam. Periksa kabut, minimap, serta ketiadaan model dan perintah jembatan.
- [x] Uji kehilangan Altar pada masing-masing pihak dan mulai ulang pertandingan. Tidak ada status yang terbawa.
- [x] Jalankan tes simulasi, build, dan tes browser untuk lobi, HUD, kamera, seleksi, antrean, konstruksi, jeda dan mulai ulang.

## 7. Verifikasi

Sepuluh skenario pada `tests/world.test.mjs` mencakup kedua pihak, tiga tingkat kesulitan, ekonomi, bangunan, kabut, lintasan, AI dan kondisi akhir. Uji Edge pada `tests/browser.mjs` memakai profil lama, memeriksa kontrol permainan, dan memulai ulang sesi. Kerusakan Altar disimulasikan dalam tes karena tahap ini belum memiliki perintah serangan militer. Tiga sasaran desa merupakan panduan eksplorasi dan tidak mengakhiri simulasi.
