# Civilizations Frontier — Tahap 5 (Kontrol Produksi & Antrean Perintah)

Buka **index.html** di Edge atau Chrome dengan WebGL 2 aktif, lalu pilih **Main → Mulai pertandingan**. Semua aset dan mesin 3D tersedia lokal.

Tahap 5 melengkapi kontrol produksi dan perintah bergaya RTS: antrean per bangunan, batch unit, pembatalan antrean, seleksi banyak bangunan, dan antrean perintah unit. Aturan desain ada di [ATURAN-GAME.md](ATURAN-GAME.md), cakupan Tahap 5 di [TAHAP-5.md](TAHAP-5.md), histori Tahap 4 di [TAHAP-4.md](TAHAP-4.md), serta atribusi pengerjaan di [JEJAK-PENGERJAAN.md](JEJAK-PENGERJAAN.md).

## Yang baru di Tahap 5

- **Antrean per bangunan**: Altar, Elder's House, Fight Pit, Warehouse, dan Stonecutter memproses antreannya masing-masing secara paralel. Reserved populasi dihitung dari semua antrean.
- **Batch produksi**: klik kiri = 1 unit, Shift + klik kiri atau klik kanan = 5 unit, Ctrl + klik kanan = 25 unit. Batch berhenti aman bila pangan/populasi tidak cukup.
- **Pembatalan antrean**: klik kiri ikon antrean membatalkan 1 unit terakhir dari jenis itu; klik kanan atau Ctrl + klik kiri membatalkan seluruh antrean jenis itu tanpa membatalkan unit yang sedang dilatih. Biaya dikembalikan penuh.
- **Seleksi banyak bangunan**: Ctrl + klik atau klik ganda memilih semua bangunan sejenis yang terlihat. Produksi Shift/klik kanan dibagi rata ke seluruh bangunan terpilih.
- **Antrean perintah unit**: Shift + klik kanan mengantre move, gather, attack, build, dan deliver. Setelah target hancur/habis, unit lanjut ke perintah berikutnya. Klik kanan biasa menghapus antrean lama.
- **Target musuh**: unit dan bangunan musuh yang terlihat kini bisa diklik kanan untuk diserang atau diantrekan serangannya.

## Yang baru di Tahap 4

- **Transisi Zaman Perunggu**: Temple selesai menampilkan riset **Europe** atau **Asia** (500 kayu, 90 detik). Riset bisa dibatalkan dengan pengembalian penuh 500 kayu.
- **Evolusi otomatis**: Temple menjadi **Elder's House**, Altar hancur, Worker menjadi Zaman Perunggu, dan pusat pertahanan berpindah ke Elder's House. Diameter Temple/Elder's House 3,2× diameter Hut.
- **Ekonomi batu dan besi**: batu baru bisa ditambang di Zaman Perunggu; deposit besi (10.000 Metal) tersebar simetris. Laju kayu naik dari 0,8/detik (Zaman Batu) menjadi 1,2/detik (Zaman Perunggu), hingga 1,6/detik setelah riset gudang.
- **Panel Elder's House**: produksi Worker, tombol Iron Age, Mapping, Storage/Gathering Upgrade, serta drop-off dan pengaruh territory. Iron Age dan Mapping masih ditandai belum tersedia sesuai cakupan tahap ini.
- **AI**: AI membangun Temple dan menjalankan transisi Zaman Perunggu dengan aturan serta biaya yang sama.

## Yang baru di Tahap 3

- **Ekonomi nyata**: pohon/semak beri punya stok terbatas dan bisa habis; batu dan besi mengikuti aturan era di [ATURAN-GAME.md](ATURAN-GAME.md). Worker mengumpulkan ke kapasitas 10, membawa ke Altar/Warehouse terdekat, lalu kembali ke sumber yang sama.
- **Bangunan**: Hut, Warehouse, Fight Pit, Stonecutter, dan Temple dibangun oleh Worker dengan biaya kayu/pangan dan waktu. Biaya dipotong saat fondasi diletakkan.
- **Riset**: Fur Shoes (Altar), Berry Comb & Firewood Ropes (Warehouse), Mace & Leather Shoes & Leather Sling (Fight Pit), Bone Armor & Strength Training & Wicker Sling (Stonecutter). Efek aktif setelah selesai.
- **Militer**: Warrior, Slinger (perlu Stonecutter), dan Maceman (perlu riset Mace) dari Fight Pit. Pilih unit lalu **klik kanan** unit/bangunan musuh untuk menyerang. Altar hancur = kalah/menang.
- **AI adil**: memakai biaya, waktu, populasi, penglihatan, dan prasyarat yang sama dengan pemain; tidak ada bonus resource/unit gratis.

## Kontrol utama

| Kontrol | Fungsi |
| --- | --- |
| WASD, tombol arah, seret mouse kanan/tengah | Geser kamera |
| Gulir mouse atau tombol + dan - | Zoom |
| Spasi atau tombol rumah | Kembali ke Altar/Elder's House |
| Klik kiri unit/bangunan | Pilih dan tampilkan panel aksi |
| Klik kiri area kosong | Batalkan pilihan |
| Klik dua kali unit/bangunan | Pilih semua unit/bangunan sejenis yang tampil di layar |
| Ctrl + klik kiri unit/bangunan | Pilih semua unit/bangunan sejenis yang tampil di layar |
| Seret klik kiri | Pilih semua unit (diutamakan) atau bangunan sendiri di dalam kotak seleksi |
| Klik kiri semak beri/pohon/batu | Pilih satu sumber daya dan lihat sisa stoknya |
| Klik kanan sumber daya | Semua Worker terpilih mengumpulkan sumber daya itu |
| Shift + klik kanan tanah/sumber daya/bangunan | Antre perintah move, gather, build, deliver, atau attack untuk unit terpilih |
| Klik kanan biasa | Hapus antrean perintah lama lalu jalankan perintah baru |
| Klik kanan saat Altar/Fight Pit terpilih | Atur rally point ke tanah atau sumber daya |
| Klik kanan bangunan saat Worker membawa resource | Setor resource ke bangunan itu |
| Klik ikon unit di panel bangunan | +1 unit; Shift + klik = +5; klik kanan = +5; Ctrl + klik kanan = +25 |
| Klik kiri ikon antrean | Batalkan 1 unit terakhir dari jenis itu |
| Klik kanan / Ctrl + klik kiri ikon antrean | Batalkan semua antrean jenis itu kecuali unit aktif |
| Shift + klik saat menempatkan bangunan | Antre beberapa bangunan untuk dibangun berurutan |
| Q lalu klik kiri | Serang-gerak unit terpilih; Esc atau klik kanan membatalkan |
| Klik kanan tanah / unit / bangunan | Perintah pindah atau serang |
| F / E / R | Pilih pusat (Altar/Elder's House) / Worker / Scout (tekan berulang untuk berpindah) |
| H dengan Worker | Tempatkan Hut; tombol lain di panel untuk bangunan Tahap 3 |
| 1, 2, 3 | Pilih aksi berdasarkan urutan di panel kanan bawah |
| Esc | Batalkan penempatan atau jeda |

Panel aksi mengikuti objek terpilih: Altar (Worker/Scout/Fur Shoes), Temple (riset Europe/Asia), Elder's House (Worker, Storage/Gathering Upgrade, tombol Iron Age/Mapping), Worker (semua bangunan; kumpul lewat klik kanan), Warehouse/Fight Pit/Stonecutter (produksi & riset), unit militer (gerak/serang via klik kanan). Panel antrean menampilkan antrean bangunan yang dipilih (gabungan bila banyak bangunan sejenis dipilih). Beberapa Worker terpilih yang ditugaskan ke fondasi yang sama membangun lebih cepat. Rally point Altar/Fight Pit membuat unit baru langsung menuju titik itu.

Sumber daya alam bersifat terbatas. Semak beri dan bongkahan batu langsung lenyap saat stok habis. Pohon roboh saat stoknya habis, lalu menghilang beberapa detik kemudian sehingga lahan bisa dibangun. Di Zaman Batu batu dan besi belum bisa ditambang; keduanya terbuka setelah masuk Zaman Perunggu.

## Nilai keseimbangan ringkas

Pemain dan AI mulai dengan 1 Altar, 1 Bulwark, 10 Worker, 1 Scout, 0 riset, 140 pangan, 80 kayu, 0 besi. Dua Worker awal dipesan (70 pangan), jadi tampilan awal 70 pangan/80 kayu. Populasi 11 aktif + 2 pesanan dari kapasitas 13; Hut +3 kapasitas. Worker menghasilkan 1 pangan dan 0,8 kayu per detik di Zaman Batu, naik menjadi 1,2 kayu per detik di Zaman Perunggu (hingga 1,6 setelah riset gudang). Tidak ada bonus negara.

| Aksi | Pangan | Kayu | Waktu |
| --- | ---: | ---: | ---: |
| Worker / Scout | 35 / 40 | 0 | 12 / 15 dtk |
| Fur Shoes | 0 | 60 | 18 dtk |
| Hut | 0 | 40 | 8 dtk |
| Warehouse | 0 | 120 | 20 dtk |
| Fight Pit | 0 | 150 | 22 dtk |
| Stonecutter | 0 | 200 | 22 dtk |
| Temple | 0 | 500 | 35 dtk |
| Warrior / Slinger / Maceman | 45 / 50 / 50 | 0 / 0 / 30 | 16 / 18 / 20 dtk |
| Mace | 0 | 100 | 25 dtk |
| Storage / Gathering Upgrade | 0 | 80 + 40 besi | 25 dtk |

Riset lain (Warehouse/Stonecutter/Fight Pit) mengikuti biaya di `src/game.ts` (`researchDefs`). AI memakai tabel yang sama.

## Pengembangan

Node.js 22.13+ dan npm. Dari akar proyek:

- `npm ci` — pasang dependensi.
- `npm run build` — cek TypeScript + bundle Vite.
- `npm run dev` — kompilasi ulang saat kode berubah.
- `npm test` — 33 tes simulasi (fondasi Tahap 2.5 + penerimaan Tahap 3, 4, dan 5).
- `npm run test:browser` — uji Edge (Playwright) dengan tangkapan layar di `test-results/`.

Kode: simulasi `src/game.ts`, medan/navigasi `src/land.ts` & `src/terrain.ts`, model low-poly prosedural `src/models.ts`, render/picking `src/world.ts`, input/HUD `src/main.ts`, lobi `game.js`. Peta tetap dengan tiga penyeberangan dangkal. Lisensi Three.js ada di `dist/.vite/license.md`.

Dokumen terkait: [cakupan Tahap 2.5](TAHAP-2.5.md), [aturan desain](ATURAN-GAME.md), [Tahap 3](TAHAP-3.md), [Tahap 4](TAHAP-4.md), [Tahap 5](TAHAP-5.md), [jejak pengerjaan](JEJAK-PENGERJAAN.md).
