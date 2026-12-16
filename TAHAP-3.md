# Tahap 3 — Loop Zaman Batu Lengkap

**Status** — Selesai.

**Pengerja** — OpenCode (Big Pickle), non-ChatGPT. (Tahap 0–2.5: ChatGPT, lihat `JEJAK-PENGERJAAN.md`.)

**Tujuan** — Zaman Batu bisa dimainkan end-to-end: ekonomi nyata (kumpul-setor-stok habis), bangunan dan riset Stone Age, produksi militer, serta kemenangan/kekalahan nyata saat Altar hancur. Semua pemain (termasuk AI) mengikuti aturan yang sama.

**Acuan** — `ATURAN-GAME.md` (aturan desain). Bagian "Referensi Mekanik War Selection" dipakai sebagai referensi, bukan aturan mutlak proyek. Melanjutkan fondasi `TAHAP-2.5.md`.

## 1. Ekonomi nyata

- Sumber daya alam memiliki stok terbatas dan dapat habis (pohon/semak beri; batu dan besi mengikuti aturan era di `ATURAN-GAME.md`).
- Worker memiliki kapasitas angkut (carry) dan siklus: memanen -> membawa -> menyetor ke drop-off (Altar/Warehouse) -> kembali.
- Worker hanya menghasilkan saat benar-benar bekerja memanen; berjalan, membangun, menunggu, atau menganggur tidak menghasilkan.
- Warehouse dapat dibangun, berfungsi sebagai drop-off dan tempat riset ekonomi.
- Riset Warehouse: `Berry Comb` (panen beri lebih cepat), `Firewood Ropes` (kumpul kayu lebih cepat). Efek berlaku setelah riset selesai.

## 2. Bangunan Zaman Batu

Bangunan yang dapat dibangun/dipakai pada Tahap 3 (model low-poly 3D prosedural, gaya konsisten Tahap 2.5):

| Bangunan | Fungsi utama |
|---|---|
| Altar | Pusat awal/drop-off, latih Worker/Scout, riset Fur Shoes. Kehancuran = kalah. |
| Bulwark | Pertahanan area awal (sudah ada). |
| Hut | +3 kapasitas populasi (sudah ada). |
| Warehouse | Drop-off + riset ekonomi (Berry Comb, Firewood Ropes). |
| Fight Pit | Latih unit militer Stone Age + riset Mace/Leather Shoes/Leather Sling. |
| Stonecutter | Prasyarat Slinger + riset Bone Armor/Strength Training/Wicker Sling. |
| Temple | Bangunan transisi (fondasi menuju Bronze Age); di Tahap 3 fokus pada pembangunan/keberadaannya, pilihan era penuh bisa dibatasi. |

- Semua bangunan butuh biaya dan waktu bangun; Worker harus berada di lokasi untuk membangun.
- Semua riset butuh bangunan terkait, biaya, waktu, dan prasyarat; efek aktif setelah selesai.

## 3. Militer & pertempuran dasar

Unit Fight Pit (masing-masing 1 populasi, biaya per unit):

| Unit | Pangan | Kayu | Prasyarat |
|---|---:|---:|---|
| Warrior | 45 | 0 | Fight Pit |
| Slinger | 50 | 0 | Fight Pit + Stonecutter |
| Maceman | 50 | 30 | Fight Pit + riset Mace (100 kayu) |

- Riset Mace biaya 100 kayu (terpisah dari biaya unit).
- Unit militer dapat diperintah bergerak/menyerang target musuh (unit/bangunan).
- Unit/bangunan dapat menerima damage dan hancur/mati.
- **Kemenangan/kekalahan:** Altar pemain hancur = kalah; Altar musuh hancur = menang (in-game).

## 4. AI (aturan sama)

- AI tidak mendapat bonus resource, damage, HP, kecepatan produksi, atau gelombang gratis.
- AI menggunakan biaya, populasi, prasyarat, jarak pandang/kabut, dan waktu yang sama.
- Perilaku minimal: kumpulkan resource, bangun Hut/Warehouse/Fight Pit/Stonecutter, antre riset/worker, latih pasukan, menyerang Altar musuh.

## 5. HUD/UX

- Panel bangun/riset/produksi sesuai bangunan terpilih.
- Tampilkan progress, antrean, biaya, dan alasan aksi terkunci (kurang resource/populasi/prasyarat/bangunan).
- Umpan balik saat resource habis / node hilang / target hancur.

## 6. Di luar cakupan Tahap 3 (Tahap 4+)

- Satwa lengkap (perburuan, agresi/leash, Mammoth timer, predator, dekorasi burung).
- Perikanan (Fish small/large), dermaga, kapal, transport air dalam.
- Transisi era penuh (Bronze/Europe-Asia/Iron/Middle/IR) dan pilihan budaya aktif penuh.
- Palisade/Gate/Stone Wall dan pertahanan era lanjut.
- Strategi AI lanjutan/formasi lanjutan.

## 7. Kriteria selesai

- [x] Sumber daya bisa habis; worker setor ke drop-off; Warehouse berfungsi; riset ekonomi berefek.
- [x] Bangunan Stone Age bisa dibangun dengan biaya/waktu/prasyarat.
- [x] Riset Stone Age terkunci ke bangunan yang benar dan berefek setelah selesai.
- [x] Warrior/Slinger/Maceman bisa diproduksi sesuai prasyarat.
- [x] Perintah serang bekerja; Altar yang hancur menentukan menang/kalah.
- [x] AI dapat melakukan loop dasar ekonomi+militer tanpa curang.
- [x] `npm run build`, `npm test`, dan `npm run test:browser` lulus.
- [x] Jejak pengerjaan diperbarui (`JEJAK-PENGERJAAN.md`).

## 8. Verifikasi

- Tes simulasi: depletion, deposit/setor carry-cap, antrian, prasyarat riset/unit, combat, kemenangan via Altar.
- Tes browser: build dimuat, kontrol dasar, bangun/train/serang, kondisi akhir.
- Manual: mainkan 1 match penuh Stone Age (bangun -> riset -> latih -> hancurkan Altar musuh).
