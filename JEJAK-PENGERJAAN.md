# Jejak Pengerjaan

Dokumen ini mencatat siapa yang mengerjakan bagian proyek agar mudah ditelusuri.

## Ringkasan

| Tahap/Area | Pengerja | Status | Catatan |
|---|---|---|---|
| Tahap 0–2.5 (eksisting di repo) | ChatGPT (berdasarkan catatan serah-terima pengguna) | Selesai/tersedia di repo | Fondasi game, menu/lobi, dunia 3D, pembukaan Zaman Batu (Altar/Bulwark/Hut/Worker/Scout), ekonomi dasar, kabut, minimap, tes awal. |
| Tahap 3 | OpenCode (Big Pickle, non-ChatGPT) | Selesai | Loop Zaman Batu end-to-end: ekonomi nyata, bangunan/riset Stone Age, militer dasar, kemenangan Altar hancur, AI dasar. |
| Tahap 4 | OpenCode (Big Pickle, lanjutan) | Selesai | Zaman Perunggu: transisi Temple → Elder's House, budaya Europe/Asia, ekonomi batu dan besi, AI transisi. Lihat `TAHAP-4.md`. |
| Tahap 5 | OpenCode (Big Pickle, lanjutan) | Selesai | Kontrol produksi dan perintah: antrean per bangunan, batch Shift/Ctrl, pembatalan antrean, seleksi banyak bangunan, antrean resource/serang. Lihat `TAHAP-5.md`. |

## Konvensi Penandaan

- Dokumen tahap baru menyebut pengerja: `OpenCode (Big Pickle), bukan ChatGPT`.
- File kode baru untuk Tahap 3 diberi header komentar singkat penanda Tahap 3.
- Perubahan pada file lama (yang berasal dari Tahap 0–2.5/ChatGPT) dicatat di tabel log di bawah ini; jangan menghapus atribusi Tahap 2.5.
- Bila git commit digunakan, pesan commit Tahap 3 diawali prefiks `[tahap-3][opencode-big-pickle]`.

## Log Tahap 3 (OpenCode / Big Pickle)

| Tanggal | Pengerja | Perubahan | File |
|---|---|---|---|
| 2026-12-16 | OpenCode (Big Pickle) | Membuat dokumen jejak pengerjaan dan rencana Tahap 3. | `JEJAK-PENGERJAAN.md`, `TAHAP-3.md`, `README.md` |
| 2026-12-16 | OpenCode (Big Pickle) | Implementasi kode Tahap 3 (ekonomi/bangunan/riset/militer/AI/HUD/tes). | `src/`, `tests/`, `README.md` |
| 2026-12-17 | OpenCode (Big Pickle) | Menyelesaikan riset Fight Pit/Stonecutter yang belum punya tombol atau efek (Leather Shoes, Leather Sling, Bone Armor), AI memakai seluruh riset, umpan balik target hancur, serta memperbarui status/checklist Tahap 3. | `src/game.ts`, `src/main.ts`, `tests/`, `TAHAP-3.md`, `JEJAK-PENGERJAAN.md` |
| 2026-12-17 | OpenCode (Big Pickle, lanjutan) | Implementasi Tahap 4: transisi Temple → Elder's House, riset Europe/Asia + pembatalan, laju kayu per era, batu dan besi, HUD besi, panel Elder's House, dan AI transisi. | `src/`, `tests/`, `README.md`, `TAHAP-4.md`, `JEJAK-PENGERJAAN.md` |
| 2026-12-17 | OpenCode (Big Pickle, lanjutan) | Implementasi Tahap 5: antrean per bangunan, batch produksi Shift/Ctrl, pembatalan antrean, seleksi banyak bangunan, antrean perintah gather/attack/deliver, serta perbaikan target musuh yang terlihat. | `src/`, `tests/`, `README.md`, `ATURAN-GAME.md`, `TAHAP-5.md`, `JEJAK-PENGERJAAN.md` |
| 2026-12-17 | OpenCode (Big Pickle, lanjutan) | Menambahkan referensi Tech Points, monetisasi/distribusi, anti-cheat server-authoritative, pathfinding, reconnect, proyektil, matchmaking, multi-worker build, seleksi banyak bangunan, Control Groups, dan map ping ke aturan game. | `ATURAN-GAME.md`, `JEJAK-PENGERJAAN.md` |

## Catatan Batas Atribusi

- Repo ini belum memiliki riwayat git internal saat penandaan ini dibuat; atribusi Tahap 0–2.5 ke ChatGPT mengikuti pernyataan pengguna.
- Jika ditemukan bukti pengerja lain pada bagian tertentu, perbarui tabel ini dengan referensi yang jelas.
