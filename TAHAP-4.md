# Tahap 4 — Zaman Perunggu dan Ekonomi Logam

**Status** — Rencana; keputusan desain utama sudah ditetapkan.

**Tujuan** — Pemain dan AI dapat menyelesaikan transisi Zaman Batu ke Zaman Perunggu melalui Temple, memilih jalur Europe atau Asia, lalu memakai Elder's House sebagai pusat baru serta menambang batu dan besi dengan aturan yang sama.

**Acuan** — `ATURAN-GAME.md`, khususnya bagian transisi Temple, deposit besi, penambangan batu berdasarkan era, panel Elder's House, laju ekonomi kayu, serta aturan produksi dan kontrol. Melanjutkan `TAHAP-3.md`.

**Bukan cakupan penuh Tahap 4** — satwa dan predator, perikanan, ladang/peternakan, diplomasi/FFA, armada, armor dan tipe damage, stance, implementasi penuh territory/Mapping, serta transisi era setelah Perunggu.

## 1. Model era dan transisi

- Tambahkan state per pihak: era (`stone` atau `bronze`), pilihan budaya (`europe` atau `asia`), dan status riset transisi.
- Reset seluruh state era saat pertandingan baru dimulai.
- Riset transisi hanya tersedia setelah **Temple selesai dibangun**.
- Panel Temple menampilkan dua pilihan: **Europe** dan **Asia**, masing-masing membutuhkan **500 Kayu** dan waktu **90 detik**.
- Riset Europe/Asia dapat dibatalkan selama belum selesai. Pembatalan mengembalikan **500 Kayu penuh (100%)**.
- Setelah riset selesai, transisi tidak dapat dibatalkan.
- Riset transisi berjalan pada timer terpisah dari antrean produksi unit agar Altar/Fight Pit tetap bisa melatih unit selama riset.
- Setelah riset selesai, evolusi terjadi otomatis:
  - Temple berubah menjadi **Elder's House** sesuai budaya yang dipilih, di titik dan tapak yang sama.
  - Altar awal dihancurkan otomatis.
  - Semua Worker Zaman Batu naik menjadi Worker Zaman Perunggu dan mendapat kemampuan menambang batu serta besi.
  - Bangunan pusat untuk kondisi menang/kalah berganti dari Altar ke Elder's House.
  - Jika Altar atau Temple sedang dipilih, pilihan dipindahkan ke Elder's House.

## 2. Elder's House dan fungsi pusat

- Elder's House menggantikan Altar sebagai bangunan pusat dan tempat melatih Worker.
- Elder's House otomatis berfungsi sebagai drop-off makanan, kayu, dan besi.
- Elder's House memancarkan lingkaran pengaruh batas wilayah (territory).
- Model low-poly Elder's House dibuat untuk dua varian budaya, Europe dan Asia.
- Diameter Temple dan Elder's House ditetapkan **3,2 kali diameter Hut** (rentang 3–3,5×) dan keduanya harus sama persis.
- Dengan radius Hut saat ini 1,88 (diameter 3,76), target radius Temple/Elder's House sekitar **6,0**.
- Altar tidak lagi menjadi syarat kalah setelah transisi; yang menentukan adalah kehancuran Elder's House.

### Panel Elder's House

Panel bawah setelah transisi memiliki empat kelompok utama:

1. **Produksi Unit**
   - Tombol melatih Worker (Europe/Asia).
2. **Riset Naik Zaman**
   - Tombol naik ke Iron Age.
   - Syarat: bangunan Forge/Barracks serta biaya kayu dan besi.
   - Tahap 4 memasang tombol dan validasi prasyarat; transisi penuh ke Iron Age mengikuti tahap era berikutnya.
3. **Riset Ekonomi & Peta**
   - **Mapping**: membuka penglihatan penuh wilayah teritori. Tombol dipasang di Tahap 4; efek penuhnya mengikuti tahap territory/Mapping.
   - **Storage / Gathering Upgrade**: mempercepat panen/kapasitas angkut. Pada Tahap 4 efek yang diaktifkan adalah kenaikan laju kumpul kayu Zaman Perunggu hingga 1,6/detik.
4. **Status & Titik Setor**
   - Drop-off makanan, kayu, dan besi.
   - Lingkaran pengaruh territory.

## 3. Ekonomi Zaman Perunggu

### Laju kayu berdasarkan era

- **Zaman Batu**: 0,8 Building Materials/detik per Worker.
- **Zaman Perunggu**: otomatis naik menjadi **1,2/detik** setelah Worker berevolusi.
- Setelah **Storage / Gathering Upgrade**: hingga **1,6/detik**.
- Tes keseimbangan Tahap 3 yang memakai laju lama perlu disesuaikan dengan kenaikan era ini.

### Batu

- Stone Deposit tetap bersifat terbatas, stok 10.000 Building Materials.
- Sebelum Zaman Perunggu, Worker tidak dapat menambang batu.
- Setelah masuk Zaman Perunggu, Worker dapat diperintah menambang batu dan menyetorkan hasilnya sebagai **Building Materials** (sama dengan Kayu).
- Laju tambang batu sekitar **1,0–1,2 per detik**, lebih lambat daripada laju kayu.
- Tambahkan status tugas, hover, right-click, dan umpan balik habis untuk batu.

### Besi

- Tambahkan resource baru **Besi/Metal** per pihak, mulai dari 0, dan tampilkan di HUD.
- Tambahkan fitur baru Iron Deposit dengan stok **10.000 Metal**.
- Worker Zaman Perunggu dapat menambang besi dan menyetorkannya ke Warehouse atau Elder's House.
- Batas **15 Worker per Warehouse pada satu deposit** bersifat lunak melalui mekanisme tabrakan/antrean alami di sekitar deposit:
  - 15 Worker menambang aktif.
  - Worker kelebihan tetap ditugaskan tetapi menunggu/mengantre.
  - Efisiensi per Worker turun; tidak ada pemblokiran perintah atau pesan error.
- Setelah deposit besi habis, lokasinya dicatat sebagai bekas lubang tambang dan tidak bisa ditambang lagi. Lokasi ini disiapkan untuk bangunan Mine pada tahap Revolusi Industri.

### Persebaran deposit

- Deposit besi ditempatkan secara deterministik dan simetris untuk semua pihak.
- Setiap pemain mendapat 1–2 deposit dekat area ekspansi, dengan jarak tempuh sekitar 10–20 detik dari Altar dan tidak berada tepat di sebelah Altar.
- Tambahkan deposit contested di area tengah peta. Karena peta saat ini berupa daratan dengan sungai dan tiga ford tanpa pulau, area contested ditempatkan di sekitar jalur tengah/ford.
- Penjagaan predator untuk deposit area netral masuk tahap satwa, bukan Tahap 4.
- Pastikan deposit baru terhubung dengan pathfinding, tidak menutup akses, dan tampil di minimap.

## 4. HUD dan UX

- Tambahkan indikator Besi di HUD atas.
- Tampilkan nama era saat ini: Zaman Batu atau Zaman Perunggu.
- Panel Temple menampilkan pilihan Europe/Asia, biaya, waktu, alasan terkunci, progres riset, dan tombol pembatalan riset selama riset berjalan.
- Progres riset transisi terlihat tanpa memblokir panel produksi Altar/Fight Pit.
- Panel Elder's House memuat empat kelompok tombol di atas.
- Label Temple/Elder's House mengikuti budaya, dan task Worker mengikuti era.
- Semua teks baru dibuat singkat; tidak menampilkan daftar kemampuan yang tidak perlu.

## 5. AI (aturan sama)

- AI membangun Temple dan memulai riset transisi menggunakan biaya, waktu, prasyarat, dan aturan yang sama dengan pemain.
- AI tetap bisa memproduksi unit selama riset transisi.
- AI memilih budaya Europe atau Asia secara deterministik; pilihan tidak memberi bonus curang.
- Setelah transisi, AI memakai Elder's House sebagai pusat/drop-off, menambang batu dan besi, dan menyesuaikan target serangan ke bangunan pusat lawan.
- Uji ketiga tingkat kesulitan: AI tidak boleh mendapat resource, kecepatan, atau hasil tambang tambahan.

## 6. Urutan implementasi

1. **Inti era** — state era/budaya, validasi Temple, timer riset terpisah, pembatalan dengan refund, evolusi otomatis, pergantian pusat dan kondisi kalah.
2. **Model dan UI Temple/Elder's House** — varian Europe/Asia, ukuran 3,2× diameter Hut, panel Temple, panel Elder's House, label HUD.
3. **Batu, besi, dan laju ekonomi** — resource Besi, laju kayu per era dan upgrade, aturan era batu, Iron Deposit, penempatan simetris, tugas Worker, drop-off, antrean lunak 15 Worker, dan status habis.
4. **AI** — pembangunan Temple, riset transisi, pilihan budaya, penambangan batu/besi.
5. **Keseimbangan dan verifikasi** — laju ekonomi, jarak deposit, model, tes simulasi, tes browser, dan dokumentasi.

## 7. Kriteria selesai

- [ ] Temple selesai menampilkan pilihan Europe/Asia dengan biaya 500 Kayu dan waktu 90 detik.
- [ ] Riset transisi dapat dibatalkan selama berjalan dengan pengembalian 500 Kayu.
- [ ] Riset transisi berjalan tanpa menghentikan pelatihan unit di Altar/Fight Pit.
- [ ] Setelah 90 detik, Temple otomatis menjadi Elder's House, Altar hilang, dan Worker menjadi Zaman Perunggu.
- [ ] Temple dan Elder's House memakai diameter 3,2× diameter Hut.
- [ ] Laju kayu Zaman Batu 0,8/detik, Zaman Perunggu 1,2/detik, dan hingga 1,6/detik setelah upgrade.
- [ ] Kondisi menang/kalah memakai Elder's House sebagai pusat setelah transisi.
- [ ] Worker Zaman Batu tidak dapat menambang batu; Worker Zaman Perunggu dapat menambang batu dan besi.
- [ ] Deposit besi berisi 10.000, penempatannya simetris, dan bisa ditambang/disetor.
- [ ] Worker kelebihan pada satu deposit besi menunggu secara alami tanpa pemblokiran perintah.
- [ ] Panel Elder's House memiliki empat kelompok tombol yang ditetapkan.
- [ ] AI dapat melakukan transisi dan menambang batu/besi tanpa bonus.
- [ ] `npm run build`, `npm test`, dan `npm run test:browser` lulus.
- [ ] `README.md`, `ATURAN-GAME.md`, dan `JEJAK-PENGERJAAN.md` diperbarui.

## 8. Verifikasi

- Tes simulasi: biaya/waktu transisi, timer riset terpisah dari produksi, pembatalan dan refund, evolusi otomatis, penghapusan Altar, pergantian pusat, kenaikan laju kayu per era, unlock batu, besi 10.000, deposit, antrean lunak Worker, dan AI transisi.
- Tes browser: panel Temple, pilihan budaya, progres dan pembatalan riset, transformasi Elder's House, panel empat kelompok, HUD Besi, right-click menambang batu/besi.
- Manual: satu pertandingan penuh dari Zaman Batu sampai Zaman Perunggu dengan AI, termasuk menambang batu dan besi.

## 9. Keputusan yang sudah ditetapkan

1. Laju kayu: Stone Age 0,8/detik; Bronze Age otomatis 1,2/detik; hingga 1,6/detik setelah riset/upgrade gudang.
2. Ukuran Temple/Elder's House: diameter 3,2× diameter Hut; keduanya identik.
3. Riset transisi: dapat dibatalkan sebelum selesai dengan refund 100%; tidak dapat dibatalkan setelah selesai.
4. Batas 15 Worker per deposit besi: soft cap alami lewat antrean/tabrakan, bukan penguncian perintah.
5. Panel Elder's House: empat kelompok tombol — produksi Worker, riset Iron Age, riset Mapping dan Storage/Gathering Upgrade, serta status drop-off dan territory.

## 10. Urutan tahap setelah Tahap 4

Usulan urutan, dapat disesuaikan:

- **Tahap 5** — kontrol produksi dan perintah: antrean Shift/Ctrl, pembatalan antrean per jenis, antrean per bangunan, Ctrl+klik bangunan, antrean resource/serang.
- **Tahap 6** — satwa, perburuan, perikanan, predator, ladang/peternakan, termasuk penjaga deposit besi di area netral.
- **Tahap 7** — territory, implementasi penuh Mapping, garrison menara, dan evolusi menara.
- **Tahap 8** — diplomasi/Team/FFA, armor dan tipe damage, friendly fire, stance, serta era setelah Perunggu (Iron Age, Forge/Barracks, dan seterusnya).
