# Tahap 5 — Kontrol Produksi, Antrean Perintah, dan Seleksi Bangunan

**Status** — Selesai.

**Tujuan** — Menyelesaikan kontrol bergaya RTS sesuai aturan `ATURAN-GAME.md`: antrean produksi per bangunan, batch Shift/Ctrl/klik kanan, pembatalan antrean, seleksi banyak bangunan, dan antrean perintah unit untuk bergerak, menambang, menyerang, membangun, serta menyetor.

**Acuan** — `ATURAN-GAME.md` bagian “Pintasan Shift, Ctrl, dan Klik Kanan untuk Produksi dan Bangunan” serta “Antrean Perintah Unit”, dan roadmap `TAHAP-4.md`.

**Bukan cakupan Tahap 5** — satwa dan predator, perikanan, ladang/peternakan, territory/Mapping, garrison menara, diplomasi/Team/FFA, armor dan tipe damage, friendly fire, stance, serta konten era Iron Age dan setelahnya.

## 1. Antrean per bangunan

- Ganti antrean global `Settlement.queue` menjadi antrean milik masing-masing bangunan produksi/riset.
- Setiap bangunan memproses antreannya sendiri; beberapa bangunan dapat melatih atau meneliti secara paralel.
- Slot populasi yang dipesan (reserved) dihitung dari seluruh unit yang belum selesai di semua antrean.
- Panel antrean menampilkan antrean bangunan yang sedang dipilih, bukan antrean Altar secara global.
- AI memakai mekanisme antrean per bangunan yang sama tanpa bisa memproduksi paralel secara curang.
- Pertahankan perilaku riset yang sudah ada: riset terikat ke bangunan dan biaya/waktunya sama.

## 2. Batch produksi unit

Saat ikon unit di panel bangunan produksi diklik:

| Input | Aksi |
| --- | --- |
| Klik kiri | Masukkan 1 unit ke antrean |
| Shift + klik kiri | Masukkan 5 unit |
| Klik kanan biasa | Masukkan 5 unit |
| Ctrl + klik kanan | Masukkan 25 unit (5 × 5) |

- Tambahkan handler `contextmenu` pada tombol produksi agar klik kanan tidak membuka menu browser.
- Setiap unit diperiksa biaya dan kapasitas populasinya. Jika sumber daya atau populasi habis di tengah batch, tambahkan sebanyak yang memungkinkan lalu hentikan dengan alasan yang jelas.
- Jangan pernah membuat stok sumber daya menjadi negatif.
- Batas antrean tidak dikunci; pemain tetap dapat menambah batch berikutnya.

## 3. Pembatalan antrean

- **Klik kiri** ikon unit di daftar antrean: batalkan 1 unit terakhir dari jenis tersebut.
- **Klik kanan atau Ctrl + klik kiri** ikon di daftar antrean: batalkan seluruh antrean jenis unit tersebut.
- Unit yang sedang dilatih (item aktif) tidak dibatalkan oleh aksi pembatalan antrean.
- Riset yang sedang berjalan tetap dapat dibatalkan lewat ikon antreannya; pengecualian unit aktif hanya berlaku untuk pelatihan unit.
- Biaya unit yang dibatalkan dikembalikan penuh.
- Pesan dan tooltip menjelaskan hasil pembatalan tanpa menambah teks besar di HUD.

## 4. Seleksi bangunan dan antrean banyak bangunan

- **Ctrl + klik kiri atau klik ganda** pada bangunan memilih semua bangunan sejenis yang terlihat di layar.
- Saat beberapa bangunan produksi sejenis dipilih:
  - Ikon produksi unit tetap tersedia.
  - Unit yang diminta dibagi ke antrean seluruh bangunan terpilih secara merata/bergiliran.
  - Riset tidak diduplikasi ke semua bangunan; riset mengikuti bangunan yang memenuhi syarat.
- Shift + klik kiri saat mode bangun tetap menempatkan beberapa blueprint/fondasi sekaligus.
- Worker yang menerima antrean bangunan mengerjakannya berurutan sampai selesai.

## 5. Antrean perintah unit

- Perluas antrean perintah unit agar mendukung target selain titik tanah:
  - Bergerak ke titik.
  - Mengumpulkan sumber daya.
  - Menyerang unit/bangunan musuh.
  - Membangun fondasi.
  - Menyetor resource ke bangunan.
- **Shift + klik kanan** menambahkan perintah ke belakang antrean. Unit menyelesaikan perintah aktif, lalu melanjutkan perintah berikutnya.
- Saat target serangan hancur atau sumber daya habis, unit otomatis melanjutkan ke antrean berikutnya.
- **Klik kanan biasa tanpa Shift** menghapus seluruh antrean lama dan langsung menjalankan perintah baru.
- Perilaku Shift + klik kanan pada beberapa titik yang sudah ada dipertahankan.
- Target unit/bangunan musuh yang terlihat dapat diklik kanan untuk diserang atau diantrekan serangannya.

## 6. Arsitektur dan migrasi

- Pindahkan penyimpanan antrean dari `Settlement` ke `Building` (atau struktur ekuivalen) untuk semua bangunan produksi/riset.
- Sesuaikan proses training/research, perhitungan reserved, pembatalan, panel antrean, dan AI.
- Perbarui tes lama yang masih membaca antrean global, termasuk status awal dua Worker yang mengantre di Altar.
- Jangan mengubah aturan ekonomi, combat, atau era yang sudah selesai di Tahap 3–4.

## 7. Urutan implementasi

1. **Antrean per bangunan** — model data, proses paralel, reserved, AI, dan migrasi tes.
2. **Batch produksi** — klik kiri, Shift, dan Ctrl + klik kanan pada ikon unit.
3. **Pembatalan antrean** — batalkan 1 unit dan batalkan seluruh jenis unit dengan refund.
4. **Seleksi bangunan** — Ctrl + klik/double-click dan pembagian antrean ke banyak bangunan.
5. **Antrean perintah unit** — perluasan order gather/attack/deliver/build.
6. **UI dan tes browser** — panel antrean, tooltips, tangkapan layar, dan skenario interaksi.

## 8. Kriteria selesai

- [x] Setiap bangunan produksi/riset memiliki antrean sendiri dan dapat berjalan paralel.
- [x] Slot populasi yang dipesan dihitung benar dari semua antrean.
- [x] Klik kiri menambah 1 unit, Shift + klik kiri/klik kanan menambah 5, Ctrl + klik kanan menambah 25.
- [x] Klik kiri pada antrean membatalkan 1 unit terakhir; klik kanan/Ctrl + klik kiri membatalkan seluruh jenis kecuali unit aktif.
- [x] Pembatalan mengembalikan biaya penuh.
- [x] Ctrl + klik kiri atau klik ganda memilih semua bangunan sejenis di layar.
- [x] Produksi pada beberapa bangunan terpilih terbagi ke bangunan-bangunan tersebut.
- [x] Shift + klik kanan mengantre move, gather, attack, build, dan deliver; klik kanan biasa menghapus antrean lama.
- [x] Shift + klik kiri saat mode bangun tetap membuat blueprint berurutan.
- [x] AI menggunakan antrean per bangunan dan aturan biaya/waktu yang sama.
- [x] `npm run build`, `npm test`, dan `npm run test:browser` lulus.
- [x] `README.md`, `ATURAN-GAME.md`, dan `JEJAK-PENGERJAAN.md` diperbarui.

## 9. Verifikasi

- Tes simulasi: antrean paralel, reserved, batch resources/population, pembatalan + refund, distribusi antrean, antrean gather/attack/deliver, dan AI.
- Tes browser: Shift/Ctrl/klik kanan pada ikon unit, pembatalan antrean, Ctrl + klik bangunan, panel antrean per bangunan, dan Shift + klik kanan resource/serang.
- Manual: satu pertandingan Zaman Batu/Perunggu dengan produksi beberapa bangunan sekaligus dan antrean perintah Worker serta pasukan.

## 10. Urutan tahap setelah Tahap 5

Usulan urutan, dapat disesuaikan:

- **Tahap 6** — satwa, perburuan, perikanan, predator, ladang/peternakan, dan penjaga deposit besi di area netral.
- **Tahap 7** — territory, implementasi penuh Mapping, garrison menara, dan evolusi menara.
- **Tahap 8** — diplomasi/Team/FFA, armor dan tipe damage, friendly fire, stance, serta era Iron Age dan setelahnya.
