# Civilizations Frontier — Tahap 3 (Zaman Batu lengkap)

Buka **index.html** di Edge atau Chrome dengan WebGL 2 aktif, lalu pilih **Main → Mulai pertandingan**. Semua aset dan mesin 3D tersedia lokal.

Tahap 3 melanjutkan fondasi Tahap 2.5 menjadi loop Zaman Batu yang bisa dimainkan hingga Altar lawan hancur. Aturan desain ada di [ATURAN-GAME.md](ATURAN-GAME.md), cakupan dan kriteria di [TAHAP-3.md](TAHAP-3.md), serta atribusi pengerjaan di [JEJAK-PENGERJAAN.md](JEJAK-PENGERJAAN.md). Tahap 0–2.5 dikerjakan ChatGPT; Tahap 3 dikerjakan OpenCode (Big Pickle), non-ChatGPT.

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
| Spasi atau tombol rumah | Kembali ke Altar |
| Klik kiri unit/bangunan | Pilih dan tampilkan panel aksi |
| Klik kiri area kosong | Batalkan pilihan |
| Klik dua kali unit/bangunan | Pilih semua unit/bangunan sejenis yang tampil di layar |
| Seret klik kiri | Pilih semua unit (diutamakan) atau bangunan sendiri di dalam kotak seleksi |
| Klik kiri semak beri/pohon/batu | Pilih satu sumber daya dan lihat sisa stoknya |
| Klik kanan sumber daya | Semua Worker terpilih mengumpulkan sumber daya itu |
| Shift + klik kanan tanah | Antre beberapa titik tujuan untuk unit terpilih |
| Klik kanan saat Altar/Fight Pit terpilih | Atur rally point ke tanah atau sumber daya |
| Klik kanan bangunan saat Worker membawa resource | Setor resource ke bangunan itu |
| Shift + klik saat menempatkan bangunan | Antre beberapa bangunan untuk dibangun berurutan |
| Q lalu klik kiri | Serang-gerak unit terpilih; Esc atau klik kanan membatalkan |
| Klik kanan tanah / unit / bangunan | Perintah pindah atau serang |
| F / E / R | Pilih Altar / Worker / Scout (tekan berulang untuk berpindah) |
| H dengan Worker | Tempatkan Hut; tombol lain di panel untuk bangunan Tahap 3 |
| 1, 2, 3 | Pilih aksi berdasarkan urutan di panel kanan bawah |
| Esc | Batalkan penempatan atau jeda |

Panel aksi mengikuti objek terpilih: Altar (Worker/Scout/Fur Shoes), Worker (semua bangunan; kumpul lewat klik kanan), Warehouse/Fight Pit/Stonecutter (produksi & riset), unit militer (gerak/serang via klik kanan). Beberapa Worker terpilih yang ditugaskan ke fondasi yang sama membangun lebih cepat. Rally point Altar/Fight Pit membuat unit baru langsung menuju titik itu; Worker baru akan langsung mengambil sumber daya bila rally diarahkan ke resource.

Sumber daya alam bersifat terbatas. Semak beri dan bongkahan batu langsung lenyap saat stok habis. Pohon roboh saat stoknya habis, lalu menghilang beberapa detik kemudian sehingga lahan bisa dibangun. Di Zaman Batu batu belum bisa ditambang; baru tersedia di zaman berikutnya.

## Nilai keseimbangan ringkas

Pemain dan AI mulai dengan 1 Altar, 1 Bulwark, 10 Worker, 1 Scout, 0 riset, 140 pangan, 80 kayu. Dua Worker awal dipesan (70 pangan), jadi tampilan awal 70 pangan/80 kayu. Populasi 11 aktif + 2 pesanan dari kapasitas 13; Hut +3 kapasitas. Worker menghasilkan 1 pangan atau 0,8 kayu per detik saat benar-benar memanen; Berry Comb/Firewood Ropes +18%. Tidak ada bonus negara.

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

Riset lain (Warehouse/Stonecutter/Fight Pit) mengikuti biaya di `src/game.ts` (`researchDefs`). AI memakai tabel yang sama.

## Pengembangan

Node.js 22.13+ dan npm. Dari akar proyek:

- `npm ci` — pasang dependensi.
- `npm run build` — cek TypeScript + bundle Vite.
- `npm run dev` — kompilasi ulang saat kode berubah.
- `npm test` — 15 tes simulasi (fondasi Tahap 2.5 + penerimaan Tahap 3).
- `npm run test:browser` — uji Edge (Playwright) dengan tangkapan layar di `test-results/`.

Kode: simulasi `src/game.ts`, medan/navigasi `src/land.ts` & `src/terrain.ts`, model low-poly prosedural `src/models.ts`, render/picking `src/world.ts`, input/HUD `src/main.ts`, lobi `game.js`. Peta tetap dengan tiga penyeberangan dangkal. Lisensi Three.js ada di `dist/.vite/license.md`.

Dokumen terkait: [cakupan Tahap 2.5](TAHAP-2.5.md), [aturan desain](ATURAN-GAME.md), [Tahap 3](TAHAP-3.md), [rencana Tahap 4](TAHAP-4.md), [jejak pengerjaan](JEJAK-PENGERJAAN.md).
