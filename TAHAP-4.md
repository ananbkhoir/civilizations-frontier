# Tahap 4 — Zaman Perunggu dan Ekonomi Logam

**Status** — Rencana, belum dikerjakan.

**Tujuan** — Pemain dan AI dapat menyelesaikan transisi Zaman Batu ke Zaman Perunggu melalui Temple, memilih jalur Europe atau Asia, lalu memakai Elder's House sebagai pusat baru serta menambang batu dan besi dengan aturan yang sama.

**Acuan** — `ATURAN-GAME.md`, khususnya bagian transisi Temple, deposit besi, penambangan batu berdasarkan era, serta aturan produksi dan kontrol. Melanjutkan `TAHAP-3.md`.

**Bukan cakupan Tahap 4** — satwa dan predator, perikanan, ladang/peternakan, territory mapping, garrison menara, diplomasi/FFA, armor dan tipe damage, stance, serta era setelah Perunggu.

## 1. Model era dan transisi

- Tambahkan state per pihak: era (`stone` atau `bronze`), pilihan budaya (`europe` atau `asia`), dan status riset transisi.
- Reset seluruh state era saat pertandingan baru dimulai.
- Riset transisi hanya tersedia setelah **Temple selesai dibangun**.
- Panel Temple menampilkan dua pilihan: **Europe** dan **Asia**, masing-masing membutuhkan **500 Kayu** dan waktu **90 detik**.
- Riset transisi berjalan pada timer terpisah dari antrean produksi unit agar Altar/Fight Pit tetap bisa melatih unit selama riset.
- Setelah riset selesai, evolusi terjadi otomatis:
  - Temple berubah menjadi **Elder's House** sesuai budaya yang dipilih, di titik dan tapak yang sama.
  - Altar awal dihancurkan otomatis.
  - Semua Worker Zaman Batu naik menjadi Worker Zaman Perunggu dan mendapat kemampuan menambang batu serta besi.
  - Bangunan pusat untuk kondisi menang/kalah berganti dari Altar ke Elder's House.
  - Jika Altar atau Temple sedang dipilih, pilihan dipindahkan ke Elder's House.

## 2. Elder's House dan fungsi pusat

- Elder's House menggantikan Altar sebagai bangunan pusat, drop-off, dan tempat melatih Worker/Scout.
- Tombol produksi/riset di panel Elder's House disesuaikan: fungsi Altar yang sudah tidak relevan dihapus, sedangkan pelatihan Worker/Scout tetap tersedia.
- Model low-poly Elder's House dibuat untuk dua varian budaya, Europe dan Asia.
- Tapak collision Elder's House sama dengan Temple agar transformasi tidak membutuhkan lahan baru.
- Altar tidak lagi menjadi syarat kalah setelah transisi; yang menentukan adalah kehancuran Elder's House.

## 3. Ekonomi Zaman Perunggu

### Batu

- Stone Deposit tetap bersifat terbatas, stok 10.000 Building Materials.
- Sebelum Zaman Perunggu, Worker tidak dapat menambang batu.
- Setelah masuk Zaman Perunggu, Worker dapat diperintah menambang batu dan menyetorkan hasilnya sebagai **Building Materials** (sama dengan Kayu).
- Laju tambang batu mengikuti target aturan: sekitar 1,0–1,2 per detik, lebih lambat daripada kayu.
- Tambahkan status tugas, hover, right-click, dan umpan balik habis untuk batu.

### Besi

- Tambahkan resource baru **Besi/Metal** per pihak, mulai dari 0, dan tampilkan di HUD.
- Tambahkan fitur baru Iron Deposit dengan stok **10.000 Metal**.
- Worker Zaman Perunggu dapat menambang besi dan menyetorkannya ke Warehouse atau Elder's House.
- Batas efisiensi maksimal 15 Worker per Warehouse pada satu deposit diperlakukan sebagai batas lunak: peringatan UI, bukan pemblokiran perintah.
- Setelah deposit besi habis, lokasinya dicatat sebagai bekas lubang tambang dan tidak bisa ditambang lagi. Lokasi ini disiapkan untuk bangunan Mine pada tahap Revolusi Industri.

### Persebaran deposit

- Deposit besi ditempatkan secara deterministik dan simetris untuk semua pihak.
- Setiap pemain mendapat 1–2 deposit dekat area ekspansi, dengan jarak tempuh sekitar 10–20 detik dari Altar dan tidak berada tepat di sebelah Altar.
- Tambahkan deposit contested di area tengah peta. Karena peta saat ini berupa daratan dengan sungai dan tiga ford tanpa pulau, area contested ditempatkan di sekitar jalur tengah/ford.
- Penjagaan predator untuk deposit area netral masuk tahap satwa, bukan Tahap 4.
- Pastikan deposit baru terhubung dengan pathfinding, tidak menutup akses, dan tampil di minimap.

### Kalibrasi ekonomi

- Aturan menyebut kayu 1,2–1,6/detik dan batu 1,0–1,2/detik, sedangkan laju kayu saat ini 0,8/detik.
- Sebelum implementasi batu, putuskan apakah laju dasar seluruh ekonomi dinaikkan ke target aturan atau menggunakan skala internal yang menjaga urutan “batu lebih lambat dari kayu”. Perubahan ini harus disertai penyesuaian biaya, tes, dan keseimbangan.

## 4. HUD dan UX

- Tambahkan indikator Besi di HUD atas.
- Tampilkan nama era saat ini: Zaman Batu atau Zaman Perunggu.
- Panel Temple menampilkan pilihan Europe/Asia, biaya, waktu, alasan terkunci, dan progres riset.
- Progres riset transisi harus terlihat tanpa memblokir panel produksi Altar/Fight Pit.
- Panel Elder's House, label bangunan, task Worker, dan ikon resource harus mengikuti era dan budaya.
- Semua teks baru dibuat singkat; tidak menampilkan daftar kemampuan yang tidak perlu.

## 5. AI (aturan sama)

- AI membangun Temple dan memulai riset transisi menggunakan biaya, waktu, prasyarat, dan aturan yang sama dengan pemain.
- AI tetap bisa memproduksi unit selama riset transisi.
- AI memilih budaya Europe atau Asia secara deterministik; pilihan tidak memberi bonus curang.
- Setelah transisi, AI memakai Elder's House sebagai pusat/drop-off, menambang batu dan besi, dan menyesuaikan target serangan ke bangunan pusat lawan.
- Uji ketiga tingkat kesulitan: AI tidak boleh mendapat resource, kecepatan, atau hasil tambang tambahan.

## 6. Urutan implementasi

1. **Inti era** — state era/budaya, validasi Temple, timer riset terpisah, evolusi otomatis, pergantian pusat dan kondisi kalah.
2. **Model dan UI Temple/Elder's House** — varian Europe/Asia, tapak yang sama, panel riset, label HUD.
3. **Batu dan besi** — resource Besi, aturan era untuk batu, Iron Deposit, penempatan simetris, tugas Worker, drop-off, dan status habis.
4. **AI** — pembangunan Temple, riset transisi, pilihan budaya, penambangan batu/besi.
5. **Keseimbangan dan verifikasi** — laju ekonomi, jarak deposit, model, tes simulasi, tes browser, dan dokumentasi.

## 7. Kriteria selesai

- [ ] Temple selesai dapat menampilkan pilihan Europe/Asia dengan biaya 500 Kayu dan waktu 90 detik.
- [ ] Riset transisi berjalan tanpa menghentikan pelatihan unit di Altar/Fight Pit.
- [ ] Setelah 90 detik, Temple otomatis menjadi Elder's House, Altar hilang, dan Worker menjadi Zaman Perunggu.
- [ ] Kondisi menang/kalah memakai Elder's House sebagai pusat setelah transisi.
- [ ] Worker Zaman Batu tidak dapat menambang batu; Worker Zaman Perunggu dapat menambang batu dan besi.
- [ ] Deposit besi berisi 10.000, penempatannya simetris, dan bisa ditambang/disetor.
- [ ] Batas 15 Worker per Warehouse/deposit memberi peringatan tanpa memblokir permainan.
- [ ] AI dapat melakukan transisi dan menambang batu/besi tanpa bonus.
- [ ] `npm run build`, `npm test`, dan `npm run test:browser` lulus.
- [ ] `README.md`, `ATURAN-GAME.md`, dan `JEJAK-PENGERJAAN.md` diperbarui.

## 8. Verifikasi

- Tes simulasi: biaya/waktu transisi, timer riset terpisah dari produksi, evolusi otomatis, penghapusan Altar, pergantian pusat, unlock batu, besi 10.000, deposit, limit Worker, dan AI transisi.
- Tes browser: panel Temple, pilihan budaya, progres riset, transformasi Elder's House, HUD Besi, right-click menambang batu/besi.
- Manual: satu pertandingan penuh dari Zaman Batu sampai Zaman Perunggu dengan AI, termasuk menambang batu dan besi.

## 9. Keputusan yang perlu dikonfirmasi

- Apakah laju ekonomi lama (kayu 0,8/detik) dipertahankan dengan skala internal, atau seluruh laju dinaikkan ke angka `ATURAN-GAME.md`.
- Radius akhir Temple dan Elder's House: target aturan menyebut Temple jauh lebih lebar dari Hut dan tapaknya sama dengan Elder's House, sedangkan radius Temple saat ini 2,7.
- Apakah riset transisi dapat dibatalkan setelah dimulai.
- Apakah batas 15 Worker tetap lunak atau dijadikan keras.
- Isi panel Elder's House: cukup Worker/Scout atau sudah termasuk riset era berikutnya.

## 10. Urutan tahap setelah Tahap 4

Usulan urutan, dapat disesuaikan:

- **Tahap 5** — kontrol produksi dan perintah: antrean Shift/Ctrl, pembatalan antrean per jenis, antrean per bangunan, Ctrl+klik bangunan, antrean resource/serang.
- **Tahap 6** — satwa, perburuan, perikanan, predator, ladang/peternakan, termasuk penjaga deposit besi di area netral.
- **Tahap 7** — territory, Mapping, garrison menara, dan evolusi menara.
- **Tahap 8** — diplomasi/Team/FFA, armor dan tipe damage, friendly fire, stance, serta era setelah Perunggu.
