# Aturan desain — Awal pertandingan dan jalur peradaban

Acuan pengembangan Civilizations Frontier dari arahan pengguna. Berlaku untuk semua pemain, termasuk AI. Dokumen ini menetapkan target desain. Tahap 2.5 menerapkan pembukaan Zaman Batu. Lihat [cakupan tahap](TAHAP-2.5.md) untuk batas implementasi.

## Detik nol — Zaman Batu

Semua pemain memulai dengan modal, kemampuan, teknologi dan komposisi yang sama. Tidak ada negara pilihan, bonus faksi, atau riset yang aktif maupun selesai.

- 1 Altar sebagai pusat sementara. Jika hancur, pemiliknya langsung kalah. Aksinya terbatas pada melatih Worker dan Scout serta meneliti Fur Shoes.
- 1 Bulwark sebagai menara pertahanan kayu dasar untuk melindungi markas dari hewan buas dan pengintai lawan.
- 10 Worker aktif. Sejak awal, 5 otomatis menebang pohon untuk bahan bangunan dan 5 memetik beri untuk pangan.
- 1 Scout yang dapat langsung diperintah untuk menjelajah. Tidak ada prajurit awal.
- Biasanya 2 Worker tambahan sudah mengantre di Altar. Keduanya belum menjadi unit aktif.
- Stok awal kecil dan cukup untuk mengantrekan pekerja pertama. Pohon dan semak beri tersedia dekat setiap Altar.
- Kapasitas awal sekitar 12–13. Hut menambah 3 tempat populasi.

Nilai uji Tahap 2.5 menggunakan 13 tempat dengan reservasi sejak pesanan dibuat. Stok awal 140 pangan dan 80 kayu menghasilkan saldo 70 pangan dan 80 kayu setelah pemesanan dua Worker. [Parameter keseimbangan](README.md) masih bisa disesuaikan.

## Teknologi Zaman Batu

Riset dimulai dari nol dan mensyaratkan bangunan terkait.

| Bangunan | Riset dan manfaat |
| --- | --- |
| Altar | Fur Shoes meningkatkan kecepatan jalan Worker |
| Warehouse | Berry Comb mempercepat panen beri. Firewood Ropes mempercepat pengumpulan kayu |
| Fight Pit | Mace membuka pasukan gada. Leather Shoes mempercepat Warrior. Leather Sling meningkatkan akurasi Slinger |
| Stonecutter | Bone Armor, Strength Training dan Wicker Sling meningkatkan kemampuan tempur dan pertahanan |

Efek numerik riset Zaman Batu yang dipakai dalam implementasi:

- Fur Shoes: kecepatan jalan Worker +20%.
- Berry Comb: kecepatan panen pangan +18%.
- Firewood Ropes: kecepatan kumpul kayu +18%.
- Mace: membuka pelatihan Maceman.
- Leather Shoes: kecepatan Warrior +12%.
- Leather Sling: jeda serang Slinger turun dari 1,2 menjadi 1,0 detik (merepresentasikan akurasi yang lebih baik).
- Bone Armor: Warrior, Slinger, dan Maceman menerima damage 15% lebih kecil.
- Strength Training: damage Warrior dan Maceman +15%.
- Wicker Sling: damage Slinger +15%.

### Pelatihan di Fight Pit — Zaman Batu

Fight Pit yang selesai dibangun hanya dapat melatih tiga jenis unit berikut. Biaya dan populasi dihitung per unit.

| Unit | Peran | Pangan | Kayu (Building Materials) | Populasi | Syarat tambahan |
| --- | --- | ---: | ---: | ---: | --- |
| Warrior | Petarung jarak dekat dasar | 45 | 0 | 1 | Tidak ada |
| Slinger | Pelempar batu jarak jauh | 50 | 0 | 1 | Stonecutter selesai dibangun |
| Maceman | Petarung berat dengan daya serang dan pertahanan lebih tinggi dari Warrior | 50 | 30 | 1 | Riset Mace selesai di Fight Pit |

Riset Mace membutuhkan 100 kayu. Biaya riset terpisah dari biaya pelatihan setiap Maceman.

## Pilihan dalam pertandingan

1. Zaman Batu dimulai tanpa pemilihan faksi di lobi.
2. Menjelang Zaman Perunggu, riset budaya Eropa atau Asia di Temple.
3. Akhir Zaman Besi menuju Abad Pertengahan Awal, pilih wilayah Barat atau Timur dari benua yang telah dipilih.
4. Akhir Abad Pertengahan Akhir menuju Revolusi Industri, pilih negara yang telah terbuka melalui jalur tersebut, misalnya Turki, China atau Rusia, atau pilih Abstract Country.

Pengaturan akun hanya boleh menyimpan urutan preferensi riset atau pilihan otomatis. Keputusan baru berlaku saat era terkait tercapai di dalam pertandingan.

## Transisi Zaman Batu ke Zaman Perunggu melalui Temple

Target desain untuk era setelah Zaman Batu. Aturan ini berlaku untuk semua pemain, termasuk AI.

### 1. Riset peradaban Europe atau Asia

- Temple harus selesai dibangun di Zaman Batu.
- Pemain mengklik Temple tersebut. Panel Temple menampilkan dua riset peradaban: **Europe** dan **Asia**.
- Masing-masing riset membutuhkan **500 Kayu (Building Materials)** dan waktu **90 detik**.
- Selama riset berjalan, pemain tetap berada di Zaman Batu dan masih dapat melatih Worker di Altar, melatih pasukan di Fight Pit, serta mengumpulkan sumber daya.
- Riset Europe/Asia dapat dibatalkan selama belum selesai. Pembatalan mengembalikan **100% Kayu (500)**. Setelah riset selesai, transisi tidak dapat dibatalkan.
- Setelah riset selesai, evolusi terjadi otomatis:
  - Temple berubah wujud menjadi **Elder's House** (Europe atau Asia) di titik yang sama dan menjadi bangunan pusat baru.
  - Altar awal hancur otomatis.
  - Semua Worker Zaman Batu berubah menjadi Worker Zaman Perunggu. Worker Zaman Perunggu dapat mulai menambang Besi dan membangun ladang serta peternakan.

### 2. Deposit Besi (Iron / Metal Deposit)

- Satu gundukan deposit besi berisi **10.000 Metal**.
- Batas ideal **15 Worker per Warehouse** untuk satu gundukan besi bersifat lunak, bukan penguncian perintah. Batas ini muncul secara alami lewat mekanika tabrakan/antrean di sekitar deposit: 15 Worker menambang aktif, sedangkan kelebihannya tetap ditugaskan tetapi menunggu/mengantre sehingga efisiensi per Worker turun.
- Setelah isinya habis, bekas lubang tambang kosong dapat langsung dipasangi bangunan **Mine** saat memasuki era Revolusi Industri. Mine menghasilkan **20 besi setiap 5 detik** secara otomatis tanpa Worker.
- Laju tambang besi awal sekitar **0,7 Metal/detik** per Worker dengan kapasitas angkut 10.
- Deposit besi tidak pernah muncul tepat di sebelah Altar awal. Deposit berada di luar lingkaran markas awal, pada jarak menengah hingga tengah peta, dengan tiga zona:
  1. **Dekat area ekspansi pertama**: setiap pemain dijamin memiliki 1–2 gundukan aman dalam jarak berjalan kaki sekitar 10–20 detik dari Altar. Gundukan dapat tersembunyi di balik hutan, di kaki bukit/tebing, atau dekat sumber air tawar. Scout dianjurkan dikirim sejak Zaman Batu agar Temple dapat ditempatkan dekat gundukan besi pertama.
  2. **Area netral/wilayah liar**: sering dijaga predator seperti Tiger, Bear, atau Boar. Predator harus disingkirkan sebelum Worker dapat membangun Warehouse dan menambang dengan aman.
  3. **Tengah peta/pulau netral (contested zone)**: pada peta simetris 1v1 atau 2v2 terdapat gundukan besi tambahan di garis tengah peta atau di pulau kecil tengah danau/laut sebagai titik perebutan wilayah.

### 3. Ukuran dan penempatan Temple

- Penempatan bangunan memakai sistem bebas berbasis radius/lingkaran; tidak ada ukuran grid resmi.
- Temple adalah bangunan terbesar di Zaman Batu: lebih besar daripada Altar awal dan jauh lebih lebar dibanding Hut maupun Warehouse.
- Tapak lingkaran Temple persis sama dengan Elder's House (Europe maupun Asia), sehingga transformasi terjadi di titik yang sama tanpa memerlukan lahan tambahan.
- Temple membutuhkan lahan terbuka dan rata. Bangunan ini tidak dapat diselipkan di celah sempit antarhutan atau bebatuan; pemain biasanya menempatkannya di area lapang dekat deposit besi atau hutan kayu baru sebagai markas utama kedua.
- Diameter Temple dan Elder's House ditetapkan pada **3,2 kali diameter Hut** (rentang 3–3,5×). Jika diameter Hut 32 piksel, diameter Temple/Elder's House sekitar 96–112 piksel (target sekitar 102 piksel). Keduanya harus memakai ukuran yang sama persis sehingga transformasi berlangsung di tempat.

### 4. Panel Elder's House setelah transisi

Setelah Temple menjadi Elder's House, panel bawah memiliki empat kelompok utama:

- **Produksi Unit**: tombol melatih Worker (Europe/Asia).
- **Riset Naik Zaman**: tombol naik ke Iron Age, dengan syarat bangunan Forge/Barracks serta biaya kayu dan besi.
- **Riset Ekonomi & Peta**: tombol **Mapping** (membuka penglihatan penuh wilayah teritori) dan **Storage/Gathering Upgrade** (mempercepat panen atau menambah kapasitas angkut). Storage/Gathering Upgrade berbiaya 80 kayu + 40 besi, waktu 25 detik, dan menaikkan laju kayu Zaman Perunggu menjadi 1,6/detik.
- **Status & Titik Setor**: Elder's House otomatis berfungsi sebagai drop-off makanan, kayu, dan besi, serta memancarkan lingkaran batas wilayah (territory).

### 5. Laju ekonomi kayu berdasarkan era

- **Zaman Batu**: 0,8 Building Materials/detik per Worker.
- **Zaman Perunggu**: otomatis naik menjadi 1,2 Building Materials/detik per Worker setelah evolusi.
- Setelah riset gudang/peningkatan pengumpulan yang relevan (Firewood Ropes atau Storage/Gathering Upgrade): hingga **1,6 Building Materials/detik** per Worker.

## Penambangan Batu berdasarkan Era

- **Zaman Batu**: Worker hanya dapat mengumpulkan pangan (beri, hewan buruan, ikan tepi pantai) dan Kayu (pohon). Worker Zaman Batu tidak dapat menambang batu, tembaga, maupun besi.
- **Zaman Perunggu**: Worker Europe dan Asia mulai dapat menambang **Stone Deposit (bongkahan batu)**.
- Hasil tambang batu adalah **Building Materials**, sumber daya yang sama dengan Kayu. Satu deposit batu berisi sekitar **10.000 Building Materials**.
- Laju menambang batu sekitar **1,0–1,2 per detik**, lebih lambat daripada menebang pohon pada **1,2–1,6 per detik**. Karena itu pemain umumnya tetap mengutamakan pohon dan baru menambang batu saat hutan di sekitar markas sudah habis.
- Pada Zaman Batu, Stonecutter tetap berfungsi untuk riset penguat senjata dan membuka Slinger, bukan sebagai tempat menyimpan hasil tambang batu.

## Pintasan Shift, Ctrl, dan Klik Kanan untuk Produksi dan Bangunan

Target desain untuk pintasan antrean produksi, mengikuti perilaku War Selection.

### Antrean produksi unit

- Setiap bangunan produksi/riset memiliki antrean sendiri dan dapat memprosesnya secara paralel; reserved populasi dihitung dari seluruh antrean unit.
- **Klik kiri biasa** pada ikon unit di menu bangunan: memasukkan **1 unit** ke antrean.
- **Shift + klik kiri**, atau **klik kanan biasa**: memasukkan **5 unit** sekaligus ke antrean.
- **Ctrl + klik kanan**: memasukkan **25 unit** sekaligus (5 × 5). Catatan komunitas: pintasan 25 unit sempat dibatasi pada beberapa pembaruan.
- Batch berhenti otomatis bila pangan atau kapasitas populasi tidak cukup; sumber daya tidak boleh menjadi negatif.
- **Klik kiri pada ikon unit di antrean**: membatalkan 1 unit terakhir dari antrean jenis tersebut.
- **Klik kanan atau Ctrl + klik kiri pada antrean**: membatalkan seluruh antrean jenis unit tersebut sekaligus, kecuali unit yang sedang diproses pelatihannya.
- Unit yang sedang dilatih tidak dapat dibatalkan lewat antrean; riset yang sedang berjalan tetap dapat dibatalkan lewat ikon antreannya.

### Antrean bangunan dan seleksi bangunan

- **Shift + klik kiri** saat mode bangun: menempatkan beberapa kerangka bangunan (blueprint/fondasi) berturut-turut tanpa perlu mengklik ulang ikon bangunan, misalnya untuk membangun banyak Hut sekaligus.
- **Ctrl + klik kiri atau klik ganda** pada bangunan: memilih semua bangunan sejenis yang terlihat di layar. Perintah antrean Shift + klik kiri atau klik kanan otomatis terbagi ke seluruh bangunan terpilih.

## Antrean Perintah Unit (Command Queue / Waypoint Queue)

Target desain untuk antrean perintah berurutan dengan Shift:

1. Pilih unit atau Worker, lalu berikan perintah pertama dengan **klik kanan biasa**.
2. Tahan **Shift** dan berikan perintah berikutnya dengan klik kanan pada tujuan kedua, ketiga, dan seterusnya.
3. Lepas Shift. Unit menyelesaikan perintah pertama sampai tuntas, lalu otomatis melanjutkan perintah berikutnya sesuai urutan.

Contoh penggunaan:

- **Worker**: menahan Shift saat menempatkan beberapa kerangka bangunan agar Worker membangunnya berurutan; membangun Warehouse lalu Shift + klik kanan pohon di dekatnya agar langsung menebang setelah bangunan selesai; Shift + klik kanan beberapa hewan buruan agar berpindah target setelah sumber pertama habis.
- Unit dan bangunan musuh yang terlihat dapat diklik kanan untuk diserang atau diantrekan serangannya.
- **Scout dan pasukan**: Shift + klik kanan beberapa titik untuk rute patroli atau eksplorasi; Shift + klik kanan beberapa bangunan musuh untuk menyerang target satu per satu.

Membatalkan antrean: lakukan klik kanan biasa tanpa Shift di titik mana saja; seluruh antrean perintah sebelumnya dihapus dan unit menjalankan perintah baru.

## Batas Wilayah (Territory), Menara, dan Garrison

Target desain untuk sistem wilayah dan menara:

- Setiap bangunan milik pemain, terutama bangunan pusat (Altar, Elder's House, Town Hall), menara pertahanan, dan gudang, memancarkan lingkaran pengaruh yang membentuk garis batas wilayah.
- Tahan tombol **Alt** untuk menampilkan garis batas dan warna wilayah milik sendiri maupun musuh.
- Riset **Mapping** di Elder's House (Zaman Perunggu) membuat seluruh area di dalam batas wilayah terbuka terang secara permanen tanpa tertutup Fog of War. Pemain musuh yang sudah meneliti Mapping juga dapat melihat garis batas wilayahmu, sehingga posisi markas bisa terbaca.
- Membangun menara atau gudang baru di tepi teritori mendorong garis batas maju. Jika wilayah kedua pemain berdempetan, garis perbatasan saling menekan sesuai kekuatan pengaruh bangunan masing-masing.
- Menara memiliki kursi garrison untuk Worker atau infanteri (1 kursi per unit) sebagai perlindungan dan tambahan daya tembak. Unit hanya bisa masuk bila HP menara masih 100% penuh. Jika HP menara sudah berkurang, klik kanan Worker pada menara akan memerintahkan perbaikan (repair) di luar menara.
- Menara memiliki jarak pandang jauh dan memperluas wilayah, sehingga cocok ditempatkan di pos terdepan atau dekat tambang besi.
- Evolusi menara:
  - **Zaman Batu**: Bulwark, menara kayu dasar.
  - **Zaman Logam dan Abad Pertengahan**: Guardian Tower; pada Abad Pertengahan dapat di-upgrade menjadi Cannon Tower.
  - **Revolusi Industri**: Machine Gun Tower, Artillery Tower (khusus Turki), Sea Fort (khusus Inggris), serta variasi pengintaian seperti Aerostat/Radar Station dengan jarak pandang udara sangat luas.

## Tim, Free-For-All, dan Diplomasi (F1)

Target desain untuk sistem tim dan diplomasi:

- Tekan **F1** saat bermain untuk membuka panel diplomasi yang berisi informasi pemain dan peta besar.
- **Team Match**:
  - Aliansi permanen dan terkunci sejak awal (mendukung squad/mabar hingga 4 orang dalam pertandingan besar hingga 15v15).
  - Berbagi penglihatan peta (shared vision) penuh sejak detik pertama.
  - **Tribute** sumber daya (Makanan, Kayu, Besi) ke rekan setim dapat dilakukan kapan saja melalui panel F1.
  - Menang dengan menghancurkan semua bangunan pusat tim lawan, atau bertahan selama 25 menit setelah salah satu anggota tim menyelesaikan Wonder.
- **Free-For-All (FFA)**:
  - Semua pemain berstatus musuh; tidak ada aliansi resmi dan kabut perang (Fog of War) tetap tertutup.
  - Pada FFA publik, pengiriman sumber daya dan aliansi resmi dinonaktifkan.
  - Menang dengan menjadi pemain terakhir yang bertahan, atau bertahan 25 menit setelah membangun Wonder sendiri.
- Obrolan tim menyediakan **Allies Chat** (hanya rekan setim) dan **All Chat** (semua pemain di lobi).
- Pada Custom Lobby, pembuat lobi dapat mengaktifkan **Diplomasi Dinamis** agar pemain FFA dapat mengajukan perdamaian (peace), bersekutu (ally), atau menyatakan perang di tengah permainan.

## Armor, Tipe Damage, Friendly Fire, dan Stance

Target desain untuk pertempuran lanjutan:

### Armor dan tipe damage

- Unit dan bangunan memiliki Armor yang berbeda terhadap tipe serangan: **Melee**, **Piercing**, **Bullet**, serta **Explosion/Siege**.
- Unit lapis baja dan tank memiliki armor tinggi terhadap peluru biasa; misalnya tembakan Soldier atau Machine Gunner hanya mengurangi sekitar 1 damage per peluru pada tank.
- Untuk menghancurkan tank atau bangunan tebal diperlukan senjata anti-armor seperti Grenade Launcher, Anti-Tank Rifle, Howitzer, Tank Destroyer, atau bom bunuh diri Chinese Soldier.

### Friendly Fire

- Senjata ledakan area seperti Catapult, Trebuchet, Mortar, Howitzer, Death's Scythe (Rusia), serta Rocket Launcher/Katyusha berisiko melukai atau membunuh pasukan sendiri.
- Unit dengan splash damage tinggi umumnya menghindari menembak otomatis ke target yang terlalu dekat dengan pasukan kawan; pemain dapat mengarahkan target secara manual dengan Attack Ground atau klik kanan musuh di barisan belakang.

### Stance pasukan

- **Aggressive (default)**: otomatis menembak dan mengejar musuh yang masuk jarak pandang sampai musuh mati atau lari terlalu jauh.
- **Defensive / Guard**: menyerang musuh yang mendekat, mengejar dalam jarak pendek, lalu kembali ke posisi penjagaan awal.
- **Hold Position / Stand Ground**: tidak bergerak dari titik berdiri dan hanya menembak musuh yang masuk jarak tembak.
- **Passive / Hold Fire**: tidak menembak atau mengejar musuh meskipun diserang, kecuali mendapat perintah serang manual.

## Satwa, perburuan, dan peternakan

Target desain berdasarkan arahan pengguna. Pada Zaman Batu, laju pengumpulan daging per Worker adalah **1,45 kali** laju pemetikan beri. Pengali ini berlaku pada kecepatan pengumpulan, bukan jumlah pangan yang tersedia.

### Hewan penghasil pangan

| Hewan | Pangan | Perilaku |
| --- | ---: | --- |
| Unggas ternak | 750 per kelompok | Mendukung perkembangbiakan otomatis dan tetap dekat peternakan. |
| Sapi | 800 per ekor | Menjauh ketika diserang. |
| Rusa | 400 per ekor | Berlari cepat ketika didekati, dapat digiring ke arah pekerja atau Altar, dan tumbang dalam satu pukulan. |
| Babi hutan | 400 per ekor | Menyerang unit yang masuk jangkauan agresi (Scout/Pathfinder dikecualikan). |
| Mammoth | 1.600 per ekor | Menyerang unit yang masuk jangkauan agresi (Scout/Pathfinder dikecualikan), dengan daya tahan dan pelindung tinggi. Semua yang masih hidup mati otomatis ketika waktu pertandingan mencapai **12:00**, terlepas dari waktu kemunculan. |
| Buaya | 150 per ekor | Agresif di rawa dan tepian dangkal. Menyerang pekerja di tepi air serta perahu nelayan yang mendekat. Risiko tinggi dibanding hasil pangan. |

Perkiraan untuk uji keseimbangan Zaman Batu adalah setidaknya 3 Worker untuk sapi, sekitar 4 untuk babi hutan dengan rotasi pekerja yang terluka, dan sekitar 13 untuk Mammoth atau bantuan Bulwark. Angka ini merupakan panduan strategi, bukan syarat jumlah unit untuk memulai perburuan.

### Predator tanpa hasil pangan dan satwa dekoratif

- Harimau dan beruang memberi 0 pangan. Keduanya menjaga wilayah seperti jalur ekspansi, tambang besi, dan sumber batu.
- Burung terbang sebagai dekorasi. Burung tidak dapat dibunuh atau dipanen.

### Pemicu dan batas pengejaran

- Harimau, beruang, buaya, babi hutan, dan mammoth menyerang otomatis jika unit yang sesuai memasuki jangkauan agresi. Target darat mencakup Worker dan unit tempur; **Scout/Pathfinder Zaman Batu dikecualikan** dan tidak diserang predator liar (lihat Bagian 27). Predator tidak memulai serbuan acak ke markas dari jauh.
- Babi hutan dan Mammoth tidak lagi netral saat unit masuk jangkauan; melintas di luar jangkauan agresi tetap aman. Keduanya juga dapat dipancing dengan mekanik leash yang sama.
- Hewan yang mengejar terikat pada wilayah asal. Ketika target lolos melewati batas pengejaran, hewan berhenti mengejar dan kembali ke titik asal. Dalam batas ini pemain dapat memancing hewan menuju Bulwark atau kelompok pekerja.
- Unit dan bangunan dengan serangan area yang dapat mengenai kawan hanya menyerang satwa liar atas perintah manual.

Aturan terperinci mengenai pos jaga, target terdekat, pengecualian Scout, body blocking, dan status implementasi ada di **Bagian 27**.

## Perairan dan penyeberangan

Target desain dari arahan pengguna. Tidak ada bangunan jembatan yang bisa dibuat atau dihancurkan. Tahap 2.5 mengganti tiga jembatan kayu dari Tahap 2 dengan lintasan air dangkal pada peta, minimap dan sistem navigasi.

- Tanah genting dapat menghubungkan daratan secara alami. Worker dan pasukan darat dapat berjalan langsung melalui air dangkal yang ditandai warna lebih terang.
- Air dalam menghalangi pergerakan darat biasa. Penyeberangan memerlukan kapal pengangkut dari dermaga seperti Transport Boat, Galleon, atau Steam Boat.
- Pengecualian mengikuti negara dan era, misalnya unit amfibi Steam Debarquer milik Turki serta pesawat dan penerjun payung pada era industri.

### Titik sumber daya ikan

Klasifikasi berdasarkan ukuran deposit, bukan spesies. Stok dihitung per titik.

| Deposit | Habitat | Stok pangan | Pemanen |
| --- | --- | --- | --- |
| Fish – Small | Tepi pantai atau air dangkal | 500 | Worker dari tepian sejak Zaman Batu tanpa dermaga, atau kapal nelayan |
| Fish – Large | Air lebih dalam di danau atau laut | Lebih dari deposit kecil, angka pasti belum ditentukan | Hanya kapal nelayan dari dermaga, seperti Fishing Boat, Fisher, atau Trawler |

## Pertahanan berdasarkan era

- Zaman Batu — Wall dan Palisade masih terkunci. Bulwark tersedia sejak awal. Hut dapat disusun sebagai penghalang sementara.
- Zaman Perunggu dan Besi — Jalur Eropa dan Asia membuka Palisade kayu murah sejak memasuki Perunggu. Pagar dapat menutup jalur sempit. Setelah deretan pagar selesai, pilih satu segmen dan tingkatkan menjadi Gate yang dibuka atau ditutup manual. Perubahan ini gratis untuk Asia. Biaya Eropa belum ditentukan. Dalam simulasi, serangan jarak jauh dapat melintasi pagar kayu dan Ram dari Zaman Besi cepat merusaknya.
- Abad Pertengahan Awal — Stone Wall dapat dibangun langsung atau ditingkatkan dari Palisade yang ada. Tampilan dan ketahanan mengikuti Eropa Barat, Eropa Timur, Asia Barat, atau Asia Timur. Eropa Barat memiliki tembok dan menara terkuat.
- Revolusi Industri I dan II — Pertahanan mencakup Bunker atau Pillbox, Artillery Tower khusus Turki, dan Sea Fort khusus Inggris.

Hut dapat menutup jalur di Tahap 2.5. Ketika gerbang tersedia pada era selanjutnya, perbarui navigasi setiap kali statusnya berubah.

---

## Referensi Mekanik War Selection (Catatan Riset)

> Bagian ini adalah catatan referensi mekanik War Selection yang dikumpulkan sebagai acuan. Aturan desain proyek Civilizations Frontier tetap mengikuti bagian atas dokumen ini bila ada perbedaan.

## 1. Memproduksi Unit

Untuk memproduksi unit di [War Selection](https://www.google.com/search?kgmid=%2Fg%2F11fkd4hcp_&q=bagaimana+cara+memproduksi+unit%3F+war+selection), klik bangunan produksinya (seperti Altar atau Fight Pit), lalu klik ikon unit yang ingin dibuat untuk memasukkannya ke dalam antrean pelatihan. [[1](https://war-selection.fandom.com/wiki/A_Beginner%27s_Guide_to_Playing_War_Selection)]

Berikut langkah-langkah lengkap dan pintasan cepatnya:
1. Pilih bangunan produksi dengan melakukan klik kiri pada bangunan tersebut (misalnya Altar untuk pekerja atau Fight Pit untuk pasukan tempur). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2231985968), [2](https://war-selection.fandom.com/wiki/A_Beginner%27s_Guide_to_Playing_War_Selection)]
2. Atur titik kumpul (Rally Point) dengan melakukan klik kanan pada lokasi tujuan di peta (seperti pohon, semak beri, atau titik berkumpul pasukan) agar unit yang baru jadi langsung berjalan ke sana. [[1](https://war-selection.fandom.com/wiki/A_Beginner%27s_Guide_to_Playing_War_Selection)]
3. Masukkan unit ke antrean produksi dengan klik kiri pada ikon unit di panel bawah untuk melatih 1 unit. Shift + klik kiri atau klik kanan biasa mengantrekan 5 unit sekaligus, sedangkan Ctrl + klik kanan mengantrekan 25 unit (5 × 5). Catatan komunitas menyebut pintasan 25 unit sempat dibatasi pada beberapa pembaruan. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2231985968), [2](https://war-selection.fandom.com/wiki/A_Beginner%27s_Guide_to_Playing_War_Selection), [3](https://www.reddit.com/r/WarSelection/comments/fdenrl/if_youre_intrested_in_how_to_have_a_great_start_i/)]
4. Pastikan sumber daya dan populasi mencukupi karena produksi unit akan otomatis tertahan jika stok makanan/kayu habis atau kapasitas populasi dari rumah (Hut) sudah penuh. [[1](https://war-selection.fandom.com/wiki/Beginner_lvl-up_Guide_(Stone_Age\))]
5. Kelola banyak bangunan sekaligus dengan melakukan double-click (klik ganda) atau Ctrl + klik kiri pada satu bangunan untuk menyeleksi seluruh bangunan sejenis di layar, sehingga antrean produksi terbagi rata dan lebih cepat selesai.
6. Klik kiri pada ikon unit yang sedang berada di antrean membatalkan 1 unit terakhir. Klik kanan atau Ctrl + klik kiri pada antrean membatalkan seluruh antrean jenis unit tersebut, kecuali unit yang sedang dilatih.

## 2. Memilih Unit

Di game War Selection, kamu bisa memilih unit dengan mengklik langsung unit tersebut, menyeret kotak seleksi (drag-box), atau memakai pintasan keyboard maupun klik ganda untuk memilih banyak unit sekaligus.

Berikut cara lengkap memilih unit di War Selection:
1. Pilih satu unit: Klik kiri tepat pada unit yang ingin kamu kendalikan.
2. Pilih banyak unit sekaligus (Box Selection): Tahan klik kiri di area kosong pada peta, seret mouse hingga membentuk kotak yang melingkupi pasukanmu, lalu lepas. (Catatan: Jika di dalam kotak terdapat pekerja dan pasukan tempur sekaligus, game akan memprioritaskan pasukan tempur).
3. Pilih semua unit sejenis di layar: Lakukan klik ganda (double-click) pada satu unit (atau tekan Ctrl + klik kiri) untuk otomatis memilih seluruh unit bertipe sama yang terlihat di kamera.
4. Tambah atau kurangi unit dari pilihan: Tahan tombol Shift, lalu klik unit tambahan untuk memasukkannya ke dalam grup pilihanmu, atau klik unit yang sudah terpilih untuk mengeluarkannya.
5. Gunakan pintasan pekerja menganggur (Idle Worker): Tekan tombol titik (.) atau koma (,) (bisa juga klik ikon pekerja menganggur di sudut layar) untuk langsung memilih dan mengarahkan kamera ke pekerja yang sedang diam.
6. Simpan ke grup nomor (Control Groups): Setelah memilih sekumpulan unit, tekan Ctrl + Angka (1–9) untuk menyimpannya, lalu tekan Angka (1–9) kapan saja untuk langsung memilih kembali pasukan tersebut.

## 3. Cara Mendapatkan Makanan (Food) di Awal Permainan (Stone Age)

Di awal permainan (Zaman Batu / Stone Age), kamu belum bisa membuat ladang (Farm) atau peternakan, jadi semua makanan (Food) dikumpulkan dari sumber daya alam memakai Worker (pekerja) dengan menyetorkannya ke Altar atau Warehouse (Gudang). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909), [2](https://war-selection.fandom.com/wiki/Worker_(Stone_Age\)), [3](https://www.youtube.com/shorts/e7bmJmUyJVk)]

Berikut adalah 3 sumber makanan di awal permainan beserta kecepatan panen pekerja Zaman Batu (diurutkan dari yang paling lambat ke paling cepat): [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2418569014), [2](https://war-selection.fandom.com/wiki/Worker_(Stone_Age\))]

1. **Semak Beri (Berry Bushes) — Sumber Paling Dasar**
- Kecepatan panen: 1,1 makanan/detik (naik menjadi 1,3 jika meriset Berry Comb di Warehouse).
- Cara kerja: Di detik pertama game dimulai, 5 pekerja awalmu sudah otomatis memetik semak beri di sebelah Altar. Ini sumber paling aman karena berada tepat di sebelah markas. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2418569014), [2](https://war-selection.fandom.com/wiki/Worker_(Stone_Age\)), [3](https://www.youtube.com/watch?v=8Kd731loWzs&vl=en&t=942)]

2. **Berburu Hewan (Hunting Meat) — Jauh Lebih Cepat**
- Kecepatan panen: 1,5 makanan/detik (45% lebih cepat dibanding memetik beri).
- Cara kerja: Pilih 3–5 pekerja lalu klik kanan pada [Sapi](https://www.google.com/search?kgmid=%2Fg%2F1q6jfqkv7&q=bagaimana+cara+memproduksi+food+dari+awal+permainan%3F+sapi) (800 daging), Rusa (400 daging), atau Babi Hutan (400 daging) di sekitar peta. Setelah hewan mati, pekerja akan memotong daging dan mengantarkannya ke Altar atau Warehouse. [[1](https://war-selection.fandom.com/wiki/Worker_(Stone_Age\))]

3. **Memancing Ikan di Tepi Pantai (Small Fish Deposits) — Paling Cepat**
- Kecepatan panen: 1,8 makanan/detik (sumber makanan darat tercepat di Zaman Batu).
- Cara kerja: Jika markasmu dekat dengan air, arahkan pekerja untuk klik kanan pada titik kumpulan Ikan Kecil (Fish - Small) yang menempel di tepi pantai/air dangkal (berisi 500 makanan). (Hindari area rawa karena biasanya dijaga Buaya). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2418569014), [2](https://war-selection.fandom.com/wiki/Worker_(Stone_Age\)), [3](https://war-selection.fandom.com/wiki/Beginner_lvl-up_Guide_(Stone_Age\))]

## 4. Jenis Sumber Daya Utama

Di game War Selection, hanya ada 3 jenis sumber daya (resources) utama dari awal sampai akhir permainan:

1. **Makanan (Food)**
- Kegunaan: Dipakai untuk melatih hampir semua unit manusia (pekerja, infanteri, kavaleri) dan melakukan beberapa riset.
- Cara mendapatkan:
  - Zaman Batu: Memetik semak beri, berburu hewan darat, dan memancing ikan di tepi air dangkal.
  - Zaman Logam & Abad Pertengahan: Membangun ladang gandum (Farm untuk Eropa; detail di Bagian 28), peternakan unggas (Poultry Yard untuk Asia; detail di Bagian 30), dan memakai kapal nelayan di laut.
  - Era Industri: Memakai traktor dan kapal pukat (Trawler), atau membangun sawah padi (Rice Farm khusus China).

2. **Bahan Bangunan / Kayu (Building Materials)**
- Kegunaan: Dipakai untuk mendirikan hampir semua bangunan, membuat tembok/menara, membangun kapal, serta melatih pasukan berbahan kayu (seperti pemanah dan senjata pengepung).
- Cara mendapatkan: Ditebang oleh pekerja dari pohon di seluruh peta sejak detik pertama permainan dimulai, dan bisa dipercepat lewat bangunan penggergajian kayu (Sawmill) di era yang lebih maju.

3. **Logam / Besi (Metal / Iron)**
- Kegunaan: Sumber daya paling langka dan krusial untuk melatih pasukan elit, kavaleri lapis baja, meriam artileri, kendaraan tempur, tank, dan pesawat.
- Cara mendapatkan: Baru bisa ditambang setelah naik ke Bronze Age menggunakan pekerja pada titik deposit logam (Metal Deposits) di peta atau dengan membangun tambang khusus (Iron Mine / Mine), lalu disetorkan ke gudang atau bangunan pusat. (Catatan: Negara China di era industri tidak memiliki tambang besi dan menggantinya dengan sistem ekonomi berbeda).

## 5. Tambang Batu (Stone Deposit)

1. **Tambang Batu (Stone Deposit) = Sumber Bahan Bangunan**
- Menghasilkan Building Materials: Saat pekerja menambang bongkahan batu besar (Stone Deposit) di peta, hasil yang masuk ke stokmu adalah Building Materials (ikon kayu/papan)—sumber daya yang persis sama dengan hasil menebang pohon.
- Kandungan sangat besar: Satu bongkahan batu di peta menyimpan sekitar 10.000 Building Materials, jauh lebih banyak daripada satu pohon biasa sehingga pekerja tidak perlu sering berpindah tempat.
- Kebutuhan Stonecutter: Di Zaman Batu (Stone Age), kamu tetap bisa mendirikan bangunan bernama Stonecutter (Pemotong Batu), tetapi bangunan ini murni berfungsi untuk riset penguat senjata dan membuka pasukan Slinger—bukan untuk menyimpan sumber daya batu tersendiri. [[1](https://war-selection.fandom.com/wiki/Category:Stone_Age), [2](https://war-selection.fandom.com/wiki/Stone)]

## 6. Bangunan Zaman Batu dan Jalur Upgrade

Dari 7 bangunan yang ada di Zaman Batu (Stone Age) di War Selection, hanya 4 bangunan yang bisa di-upgrade (berevolusi) saat masuk ke Bronze Age, sementara 3 bangunan sisanya tidak bisa di-upgrade atau hancur otomatis. [[1](https://war-selection.fandom.com/wiki/Category:Stone_Age), [2](https://war-selection.fandom.com/wiki/Altar)]

### 6.1 Bangunan Zaman Batu yang Bisa Di-upgrade (Ke Bronze Age)
- **Temple -> Elder's House (Europe atau Asia)**: Ini adalah proses naik zaman. Setelah selesai, Elder's House menjadi bangunan pusat utamamu untuk melatih pekerja zaman perunggu dan melakukan riset era selanjutnya.
- **Fight Pit -> Barracks (Europe atau Asia)**: Bangunan barak batu ini berevolusi menjadi barak modern era logam untuk melatih pasukan tombak, pedang, maupun pemanah sesuai jalur benuamu.
- **Stonecutter -> Forge / Smithy (Europe atau Asia)**: Tempat riset senjata batu ini ditingkatkan menjadi bengkel pandai besi untuk membuka riset senjata dan armor logam.
- **Warehouse -> Warehouse (Bronze Age)**: Gudang penyimpanan awal ini dapat ditingkatkan untuk menambah ketahanan bangunan (HP) dan membuka riset ekonomi pengumpulan sumber daya yang lebih cepat. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2418569014), [2](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909), [3](https://war-selection.fandom.com/wiki/Category:Stone_Age), [4](https://war-selection.fandom.com/wiki/Altar)]

### 6.2 Bangunan Zaman Batu yang Tidak Di-upgrade
- **Altar**: Bangunan awal ini hancur secara otomatis begitu proses upgrade Temple menjadi Elder's House selesai.
- **Hut**: Tidak berevolusi menjadi rumah era baru; kamu harus membangun tipe rumah baru (House / Dwelling) di Bronze Age untuk kapasitas populasi yang lebih besar.
- **Bulwark**: Tetap menjadi menara batu dasar tanpa jalur upgrade langsung ke menara era berikutnya. [[1](https://war-selection.fandom.com/wiki/Altar)]

### 6.3 Evolusi Bangunan Lanjutan (Bronze Age -> IR2)

Setelah masuk ke Bronze Age, sebagian besar bangunan tersebut bisa terus di-upgrade saat kamu naik ke Abad Pertengahan (Early & Late Middle Ages) hingga Revolusi Industri (Industrial Revolution).

#### 1) Jalur Bangunan Pusat (Temple -> ...)
- Zaman Logam (Bronze & Iron Age): Berubah menjadi Elder's House (Europe atau Asia).
- Abad Pertengahan (Early & Late Middle Ages): Berevolusi menjadi Town Center / Palace sesuai sub-wilayah (Western Europe, Eastern Europe, Western Asia, atau Eastern Asia) untuk membuka riset dan unit abad pertengahan.
- Revolusi Industri (IR1 & IR2): Berevolusi lagi menjadi Town Hall / Capitol milik negara pilihanmu (seperti Turki, China, Rusia, atau Abstract) sebagai pusat ekonomi modern. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2232006669), [2](https://war-selection.fandom.com/wiki/Eastern_Asia)]

#### 2) Jalur Gudang (Warehouse -> ...)
- Zaman Logam (Bronze & Iron Age): Menjadi Warehouse versi Europe atau Asia dengan riset pengumpul kayu dan besi (Metal Axe & Metal Chisel).
- Abad Pertengahan (Middle Ages): Di-upgrade menjadi Warehouse Abad Pertengahan untuk menaikkan efisiensi setoran sumber daya (130% hingga 140% lewat riset Warehouse Shelving). (Catatan: Jalur Asia Barat punya Elephant Storage sebagai alternatif).
- Revolusi Industri: Berubah menjadi Depot (Industrial) dengan ketahanan tinggi dan bonus penyimpanan modern. [[1](https://war-selection.fandom.com/wiki/Warehouse_Shelving), [2](https://war-selection.fandom.com/wiki/Category:Buildings), [3](https://war-selection.fandom.com/wiki/Category:Europe), [4](https://war-selection.fandom.com/wiki/Warehouse_(Europe\))]

#### 3) Jalur Barak (Fight Pit -> ...)
- Zaman Logam (Bronze & Iron Age): Berubah menjadi Barracks (Europe atau Asia).
- Abad Pertengahan (Middle Ages): Berevolusi menjadi Barracks wilayah (Western/Eastern Europe atau Western/Eastern Asia). Khusus jalur Western Europe, bangunan ini terintegrasi dengan Fort yang bisa di-upgrade lagi menjadi Royal Barracks agar produksi pasukan jauh lebih cepat.
- Revolusi Industri: Berubah menjadi Barracks (Industrial) untuk melatih pasukan bersenjata api modern (Soldier, Machine Gunner, Sniper, dll.). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2232006669), [2](https://war-selection.fandom.com/wiki/Category:Asia), [3](https://war-selection.fandom.com/wiki/Category:Buildings), [4](https://war-selection.fandom.com/wiki/Category:Europe)]

#### 4) Jalur Bengkel Senjata (Stonecutter -> ...)
- Zaman Logam (Bronze & Iron Age): Berubah menjadi Forge (di Eropa) atau bangunan riset militer dasar di Asia.
- Abad Pertengahan (Middle Ages): Berevolusi menjadi Forge / Guildhall (di Eropa) atau Armory / Workshop untuk riset zirah baja serta membuka senjata pengepung.
- Revolusi Industri: Di era modern, fungsi riset senjata dan produksi kendaraan berat berpindah menjadi Arsenal (untuk riset blueprint tank dan artileri) serta Factory (pabrik kendaraan). [[1](https://war-selection.fandom.com/wiki/Category:Buildings), [2](https://war-selection.fandom.com/wiki/Category:Europe)]

#### Bangunan Lain yang Juga Punya Jalur Upgrade di Era Lanjutan
Selain 4 bangunan di atas, ada beberapa bangunan baru dari Bronze Age ke atas yang juga ikut berevolusi saat naik zaman:
- **House (Rumah)**: Mulai dari Bronze Age -> Middle Ages -> Industrial House (menambah kapasitas populasi lebih besar di tiap zaman).
- **Palisade (Pagar Kayu)**: Bisa di-upgrade menjadi Gate (gerbang) di Bronze Age, lalu ditingkatkan menjadi Stone Wall (tembok batu) saat masuk Middle Ages.
- **Guardian Tower (Menara Penjaga)**: Di era Middle Ages bisa di-upgrade menjadi Cannon Tower (menara meriam), dan di era Industrial Revolution bisa diubah menjadi Aerostat (balon pengintai udara).
- **Pier (Dermaga)**: Berevolusi menjadi Harbor di Middle Ages, lalu menjadi Dock di era Industrial Revolution. [[1](https://store.steampowered.com/news/app/1022450/view/1604899184803728984), [2](https://war-selection.fandom.com/wiki/Category:Buildings)]

## 7. Jalur Negara dan Unit (Stone Age -> IR2, Contoh Abstract Country)

Untuk bermain dari Zaman Batu (Stone Age) sampai Revolusi Industri 2 (IR2), Abstract Country baru mulai dipilih saat kamu naik ke era Revolusi Industri (IR1).
Sebelum masuk ke IR1, tidak ada negara "Abstract"—kamu tetap harus melewati Zaman Logam (Europe atau Asia) dan Abad Pertengahan (Western/Eastern Europe atau Western/Eastern Asia) terlebih dahulu.

Berikut adalah urutan lengkap semua unit yang kamu gunakan dari Zaman Batu hingga IR2 jika akhirnya memilih Abstract Country:

### 1) Zaman Batu (Stone Age — Sama untuk Semua Pemain)
- **Altar**: Worker (pekerja), Scout (pengintai).
- **Fight Pit**: Warrior (petarung jarak dekat), Slinger (pelempar batu), Maceman (pemukul gada).

### 2) Zaman Logam (Bronze Age & Iron Age — Pilih Eropa atau Asia)
Unitmu pada fase ini bergantung pada jalur benua yang kamu ambil: [[1](https://war-selection.fandom.com/wiki/Category:Asia), [2](https://war-selection.fandom.com/wiki/Category:Europe)]
- **Jika memilih jalur Eropa**: Worker, Spearman, Archer, Horseman, Heavy Spearman, Swordsman, Legionary, Axeman, Ram (pelantak bangunan), dan kapal (Fishing Boat / Galley).
- **Jika memilih jalur Asia**: Worker, Spearman, Hand Ram, Heavy Spearman, Archer, Heavy Archer, Horse Archer, Horseman, kapal nelayan (Fisher), dan kapal pemanah (Sampan). [[1](https://war-selection.fandom.com/wiki/Category:Asia), [2](https://war-selection.fandom.com/wiki/Category:Europe)]

### 3) Abad Pertengahan (Early & Late Middle Ages — Pilih Sub-Wilayah)
Setelah Iron Age, unitmu mengikuti sub-wilayah yang kamu pilih (misalnya Western Europe, Eastern Europe, Western Asia, atau Eastern Asia) dengan variasi pasukan seperti Crossbowman, Longbowman, Pikeman, Cuirassier, Catapult, Trebuchet, Galleon, Samurai, Cho-Ko-Nu, hingga Elephant sebelum naik ke era modern. [[1](https://war-selection.fandom.com/wiki/Category:Units), [2](https://war-selection.fandom.com/wiki/Eastern_Asia)]

### 4) Revolusi Industri 1 & 2 (Abstract Country — IR1 & IR2)
Begitu masuk ke Abstract Country, seluruh unit abad pertengahan tidak lagi diproduksi dan digantikan oleh unit standar modern berikut: [[1](https://war-selection.fandom.com/wiki/Abstract_Country)]
- **Town Hall (Pusat Kota)**:
  - Worker (pekerja era industri).
- **Barracks (Infanteri & Motor)**:
  - IR1: Soldier (senapan standar), Ranger (anti-pesawat), Machine Gunner (senapan mesin), Trench Mortar (mortir parit).
  - IR2: Submachine Gunner (senapan mesin ringan), Grenade Launcher (pelontar granat anti-tank), Motorcycle (motor tempur cepat).
- **Factory (Kendaraan, Artileri, & Tank)**:
  - IR1: Tractor (mempercepat panen ladang), Armored Car (mobil lapis baja), Howitzer (meriam artileri), Light Tank (tank ringan).
  - IR2: Anti-Aircraft Car (mobil anti-udara), APC (pengangkut pasukan), Squadron Cannon (meriam beroda), Heavy Tank (tank berat). [[1](https://war-selection.fandom.com/wiki/Abstract_Country)]
- **Stable (Kavaleri)**:
  - IR1 & IR2: Cavalryman (pasukan berkuda modern).
- **Dock (Angkatan Laut)**:
  - IR1: Trawler (kapal ikan), Machine-gun Trawler (kapal patroli), Steam Boat (kapal angkut), Torpedo Boat (kapal torpedo), Battleship (kapal perang besar).
  - IR2: Submarine (kapal selam). [[1](https://war-selection.fandom.com/wiki/Abstract_Country)]
- **Airfield & Aerostat (Angkatan Udara)**:
  - IR1: Military Balloon (balon pengintai), Light Fighter (pesawat pemburu), Light Bomber (pesawat pengebom ringan).
  - IR2: Military Aerostat (balon pertahanan besar), Bomber (pesawat pengebom berat).

## 8. Paket Negara (Unlock)

### 8.1 China

Membeli atau membuka kunci negara [China](https://www.google.com/search?kgmid=%2Fm%2F0d05w3) (seharga 10.000 Tech Points atau lewat toko dalam game) memberikan akses ke opsi evolusi negara China pada era Revolusi Industri (IR1 & IR2) saat kamu bermain lewat jalur Eastern Asia. [[1](https://war-selection.fandom.com/wiki/China)]

Paket negara China mencakup daftar lengkap bangunan, unit, serta mekanik eksklusif berikut:

#### 1) Bangunan Khusus (Unique Buildings)
- **Foreign Supply Center (Pengganti Factory)**: Bangunan pusat perdagangan luar negeri tempat kamu membeli lisensi untuk memproduksi versi murah (dan sedikit lebih lemah) dari tank serta artileri negara lain (Prancis, Jerman, Rusia, dan Inggris). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2498275671), [2](https://war-selection.fandom.com/wiki/China)]
- **Rice Farm (Sawah Padi)**: Bangunan pertanian khusus yang diletakkan di air dangkal / tepi pantai. Sekali tanam memunculkan ladang padi senilai 5.000 makanan (dengan modal 250 makanan) dan sekaligus berfungsi sebagai titik setor ikan untuk kapal nelayan. [[1](https://www.youtube.com/watch?v=8MfIvcf-aYI), [2](https://war-selection.fandom.com/wiki/China)]
- **House (Rumah Khusus China)**: Selain menambah batas populasi, rumah ini berfungsi seperti barak mini untuk melatih pasukan milisi. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2498275671), [2](https://war-selection.fandom.com/wiki/China)]

#### 2) Unit / Pasukan Khusus (Unique Units)
- **Militiaman (dari House)**: Pasukan infanteri jarak dekat (machete) yang sangat murah (hanya 5 makanan) dan cepat dilatih untuk melakukan serangan gelombang massal (human wave). [[1](https://www.youtube.com/watch?v=sTXLUO0DJUk), [2](https://war-selection.fandom.com/wiki/China)]
- **Chinese Soldier (dari Barracks)**: Infanteri senapan standar yang dibekali kemampuan khusus bom bunuh diri—bisa meledakkan diri sendiri untuk menghasilkan 450 damage guna menghancurkan tank berat atau bangunan musuh dalam sekejap. [[1](https://www.youtube.com/watch?v=sTXLUO0DJUk), [2](https://war-selection.fandom.com/wiki/Chinese_Soldiers)]
- **Mounted Guardsman (dari Stable)**: Pasukan kavaleri berkuda bersenjata senapan yang berlari kencang dan bisa menembak sambil terus bergerak, sangat efektif untuk mengacaukan pekerja dan menghancurkan artileri musuh. [[1](https://www.youtube.com/watch?v=8MfIvcf-aYI), [2](https://war-selection.fandom.com/wiki/China)]
- **Chinese Fishing Boat (dari Dock)**: Kapal nelayan pencari ikan yang juga punya kemampuan menabrakkan dan meledakkan diri ke kapal perang musuh. [[1](https://war-selection.fandom.com/wiki/China)]
- **Kendaraan Impor (dari Foreign Supply Center)**:
  - IR1: Tiruan tank ringan FT-17 & Howitzer (dari Prancis), serta Armored Car & Light Tank (dari Jerman).
  - IR2: Tiruan tank T-34 & Squadron Cannon (dari Rusia/USSR), serta tank berat Rhombus (Type R) & Marlboro (Type M) (dari Inggris). [[1](https://www.youtube.com/watch?v=8MfIvcf-aYI), [2](https://steamcommunity.com/sharedfiles/filedetails/?id=2498275671), [3](https://www.youtube.com/watch?v=sTXLUO0DJUk)]
- **Chinese Worker (dari City Hall)**: Pekerja yang diproduksi sangat cepat (9 detik), punya serangan jarak dekat untuk membela diri, dan memanen padi di Rice Farm jauh lebih cepat dibanding gandum biasa. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2498275671), [2](https://www.youtube.com/watch?v=8MfIvcf-aYI)]

#### 3) Mekanik & Kelebihan Eksklusif Lainnya
- **Batas Populasi Tertinggi (330 Populasi)**: Pada era IR2, China memiliki riset khusus (Tradition of Large Families) yang menaikkan batas maksimal populasi menjadi 330 (lebih tinggi dibanding negara lain yang umumnya mentok di 250–300). [[1](https://www.youtube.com/watch?v=sTXLUO0DJUk), [2](https://steamcommunity.com/sharedfiles/filedetails/?id=2498275671)]
- **Sistem Cadangan (Reserve)**: Seluruh kendaraan impor dari Foreign Supply Center tetap mendukung sistem stok cadangan Asia sehingga bisa dikeluarkan secara instan. [[1](https://war-selection.fandom.com/wiki/China)]
- **Kompensasi / Kekurangan Bawaan**: Sebagai penyeimbang pasukan murahnya, China tidak bisa membangun tambang besi (Mine), universitas (University), traktor, kapal pengangkut (IR1), maupun lapangan terbang (Airfield / pesawat). [[1](https://www.youtube.com/watch?v=8MfIvcf-aYI), [2](https://steamcommunity.com/sharedfiles/filedetails/?id=2498275671)]

Rincian statistik lengkap tiap unit dan bangunan China ini bisa dicek di halaman [China War Selection Wiki](https://war-selection.fandom.com/wiki/China). [[1](https://war-selection.fandom.com/wiki/China)]

### 8.2 Inggris / Great Britain

Membeli atau membuka kunci negara [Inggris / Great Britain](https://www.google.com/search?kgmid=%2Fm%2F034cm) (seharga 10.000 Tech Points atau lewat toko dalam game) memberikan akses ke evolusi negara Inggris pada era Revolusi Industri (IR1 & IR2) saat kamu bermain melalui jalur Eropa Barat (Western Europe). [[1](https://war-selection.fandom.com/wiki/Category:Industrial_Revolution), [2](https://war-selection.fandom.com/wiki/Great_Britain)]

Paket negara Inggris mencakup daftar bangunan, unit, serta mekanik eksklusif berikut:

#### 1) Bangunan Khusus (Unique Buildings)
- **Sea Fort (Benteng Laut)**: Bangunan pertahanan meriam raksasa yang didirikan langsung di atas perairan oleh kapal nelayan (Trawler) sejak IR1. Sangat efektif untuk menguasai selat, mengepung pantai musuh, atau melindungi garis pantai markasmu.
- **Anti-Air Seafort**: Varian pertahanan udara terapung di atas laut untuk merontokkan pesawat pengebom musuh yang melintasi perairan.
- **Radar Station**: Menara senapan mesin Inggris dapat di-upgrade bertahap menjadi balon pengintai (Balloon), Aerostat, lalu menjadi Radar Station di IR2 untuk membuka jarak pandang peta sangat luas. [[1](https://www.youtube.com/watch?v=Nf1vJBNvn58), [2](https://war-selection.fandom.com/wiki/Great_Britain)]

#### 2) Unit / Pasukan Khusus (Unique Units)
- **Dreadnought (dari Dock — IR1)**: Kapal perang tempur raksasa dengan daya hancur sangat masif sejak awal era industri untuk mendominasi lautan.
- **Tank Rhombus (dari Factory — IR1)**: Tank awal ikonik berbadan panjang yang mampu melintasi parit dan rintangan dengan lapisan baja tebal.
- **Tank Destroyer (dari Factory — IR2)**: Kendaraan penghancur tank spesialis yang punya mekanik unik berjalan mundur secara default saat diperintahkan menjauh, sehingga meriam depannya tetap bisa terus menembaki tank musuh sambil menjaga jarak aman.
- **Marlboro Tank (dari Factory — IR2)**: Tank berat andalan Inggris berpopulasi 12 dengan meriam berdaya hancur tinggi untuk pertempuran darat garis depan.
- **Holyfox (dari Airfield — IR2)**: Pesawat tempur/pengebom unggulan Inggris yang sangat mematikan untuk menghancurkan barisan kendaraan darat maupun bangunan musuh.
- **Infanteri Anti-Tank & Senapan Mesin**: Akses ke pasukan penembak senapan anti-tank (Anti-Tank Rifle) dan senapan mesin ringan untuk merontokkan kendaraan lapis baja ringan dan infanteri musuh. [[1](https://www.youtube.com/watch?v=Nf1vJBNvn58), [2](https://war-selection.fandom.com/wiki/Great_Britain)]

#### 3) Mekanik & Kelebihan Eksklusif Lainnya
- **Riset Perikanan Lanjutan (System Fish Catching)**: Pada era IR2, Inggris punya riset khusus di Dock yang melipatgandakan kecepatan tangkap ikan dari 10 menjadi 20 dan memperbesar kapasitas muatan kapal Trawler dari 250 menjadi 500.
- **Adaptif di Semua Medan (Laut, Udara, & Darat)**: Tidak seperti China yang tidak punya pesawat atau tambang besi, Inggris memiliki akses lengkap ke seluruh lini produksi (Factory, Dock, Airfield, University, dan Mines).
- **Kompensasi / Kekurangan Bawaan**: Inggris tidak memiliki bangunan Stable (kavaleri) di era industri serta tidak punya unit mobil lapis baja (Armored Car) maupun tank ringan (Light Tank) standar yang murah, serta pasukan dan kapal perangnya sangat boros sumber daya Besi (Iron). [[1](https://www.youtube.com/watch?v=Nf1vJBNvn58), [2](https://war-selection.fandom.com/wiki/Great_Britain)]

Rincian lengkap biaya komponen tiap unit Inggris bisa kamu lihat di [Great Britain War Selection Wiki](https://war-selection.fandom.com/wiki/Great_Britain).

### 8.3 Turki / Turkey

Membeli atau membuka kunci negara Turki / Turkey (seharga 10.000 Tech Points atau lewat toko dalam game) memberikan akses ke evolusi negara Turki pada era Revolusi Industri (IR1 & IR2) saat kamu bermain melalui jalur Asia Barat (Western Asia).

Paket negara Turki mencakup daftar lengkap bangunan, unit, serta mekanik eksklusif berikut:

#### 1) Bangunan Khusus (Unique Buildings)
- **Artillery Tower (Menara Meriam)**: Menara pertahanan khusus pengganti menara senapan mesin standar. Menembakkan peluru meriam jarak jauh yang sangat sakit untuk menghancurkan kelompok infanteri, kendaraan lapis baja ringan, maupun kapal musuh yang mendekati garis pantai.
- **Pillbox / Bunker Pertahanan**: Bangunan pertahanan berlapis baja tebal untuk menahan gempuran garis depan.

#### 2) Unit / Pasukan Khusus (Unique Units)
- **Sniper (dari Barracks — IR1)**: Pasukan penembak jitu dengan kemampuan aktif On Position (Menggali Posisi). Saat diaktifkan, Sniper tidak bisa bergerak tetapi mendapatkan tambahan armor tebal, jarak tembak sangat jauh, dan daya hancur tinggi untuk menghabisi infanteri serta operator meriam musuh sebelum mereka mendekat.
- **Zamburak (dari Stable — IR1)**: Pasukan kavaleri unta cepat bersenjata meriam ringan di atas pelana. Sangat lincah untuk menyergap pekerja, menghancurkan artileri jarak jauh musuh, dan kabur sebelum tertangkap.
- **Light Cannon & Mortar (dari Factory — IR1)**: Meriam ringan beroda yang jauh lebih gesit daripada Howitzer standar, serta mortir lapangan yang sangat efektif menghujani pasukan musuh di balik tembok.
- **Steam Debarquer (dari Dock — IR1)**: Kapal pendarat uap khusus yang berfungsi seperti barak terapung—bisa berlabuh di pantai musuh dan langsung melatih pasukan darat di wilayah lawan tanpa perlu membangun markas baru.
- **Tank & Pesawat Standar Lengkap**: Tetap memiliki akses ke lini tank, pesawat tempur, serta pesawat pengebom di era IR1 dan IR2.

#### 3) Mekanik & Kelebihan Eksklusif Lainnya
- **Sistem Cadangan Asia (Reserve System)**: Karena berada di jalur Asia, bangunan militer Turki menyimpan stok pasukan cadangan yang bisa langsung dikeluarkan dalam sekejap untuk menambal garis depan yang jebol.
- **Kombinasi Pertahanan Terbaik**: Sinergi antara Artillery Tower, Sniper yang menggali parit, dan Mortar menjadikan Turki salah satu negara paling sulit ditembus dalam pertempuran frontline.
- **Kompensasi / Kekurangan Bawaan**: Sebagian besar pasukan unik Turki membutuhkan pengelolaan mikro (micromanagement) yang cukup aktif—seperti memindahkan dan memasang mode On Position pada Sniper serta mengarahkan tembakan artileri secara manual agar tidak terkena friendly fire.

Rincian lengkap biaya komponen tiap unit Turki bisa kamu cek di [Turkey War Selection Wiki](https://war-selection.fandom.com/wiki/Turkey).

### 8.4 Rusia / USSR

Membeli atau membuka kunci negara Rusia / USSR (seharga 10.000 Tech Points atau lewat toko dalam game) memberikan akses ke evolusi negara Rusia pada era Revolusi Industri (IR1 & IR2) saat kamu bermain melalui jalur Eropa Timur (Eastern Europe).

Paket negara Rusia mencakup daftar bangunan, unit, serta mekanik eksklusif berikut:

#### 1) Bangunan Khusus (Unique Buildings)
- **House (Rumah Khusus Rusia)**: Selain menambah kapasitas populasi, rumah penduduk Rusia dapat melatih pasukan gerilya murah tanpa perlu membangun barak tambahan.
- **Bunker & Menara Pertahanan Timur**: Bangunan pertahanan darat berlapis baja untuk menahan serbuan tank dan infanteri musuh di garis depan.

#### 2) Unit / Pasukan Khusus (Unique Units)
- **Partisan (dari House — IR1)**: Pasukan gerilya murah (hanya memakai makanan, tanpa besi) yang bisa dilatih langsung dari rumah penduduk dalam jumlah banyak.
- **Soviet Soldier & Granat Anti-Tank (dari Barracks — IR1 & IR2)**: Infanteri senapan murah (tanpa biaya besi) yang pada era IR2 mendapatkan kemampuan melempar granat penghancur tank dan bangunan.
- **Death's Scythe (dari Factory — IR1)**: Meriam penebar peluru (shrapnel) yang mampu menyapu bersih puluhan infanteri dan awak artileri musuh hanya dalam satu kali tembakan.
- **Rocket Launcher / Katyusha (dari Factory — IR2)**: Truk peluncur roket jarak jauh yang menembakkan rentetan roket berdaya ledak tinggi untuk meluluhlantakkan barisan tank maupun markas musuh.
- **Tank T-34, IS-2, & Flamethrower Tank (dari Factory — IR1 & IR2)**:
  - T-34: Tank menengah yang lincah, murah, dan tangguh.
  - IS-2: Tank super berat dengan meriam besar untuk mendobrak pertahanan paling keras.
  - Flamethrower Tank: Tank penyembur api khusus pembakar infanteri dan bangunan.
- **Anti-Air Tachanka (dari Stable — IR1)**: Kereta kuda bersenjata senapan mesin anti-udara yang murah (tanpa biaya besi) dan bisa menembaki pesawat sambil berlari kencang.
- **Pesawat Tempur & Pengebom USSR (dari Airfield)**: Akses lengkap ke angkatan udara IR1 & IR2 untuk mendukung serangan darat.

#### 3) Mekanik & Kelebihan Eksklusif Lainnya
- **Efisiensi Besi (Low-Metal Infantry & AA)**: Rusia bisa memproduksi infanteri bersenjata api, granat anti-tank, Partisan, dan Tachanka anti-udara hanya dengan Makanan dan Kayu (0 Besi), sehingga seluruh stok besimu bisa dialokasikan penuh untuk membuat puluhan tank T-34 dan peluncur roket.
- **Dominasi Perang Darat (Frontline Brawler)**: Kombinasi gelombang infanteri murah, Death's Scythe, T-34, dan roket Katyusha membuat Rusia menjadi salah satu negara terkuat dalam pertempuran darat berhadap-hadapan.
- **Kompensasi / Kekurangan Bawaan**: Angkatan laut Rusia tergolong standar (tidak sekuat Inggris di lautan), dan unit peluncur roket maupun Death's Scythe memiliki friendly fire sehingga rawan mengenai pasukanmu sendiri jika tidak diatur posisinya.

Rincian lengkap statistik unit Rusia/USSR bisa kamu lihat di [Russia / USSR War Selection Wiki](https://war-selection.fandom.com/wiki/Russia).

## 9. Semak Beri (Berry Bush)

Di game [War Selection](https://www.google.com/search?kgmid=%2Fg%2F11fkd4hcp_&q=ada+berapa+berry+di+zaman+batu%3F+war+selection), setiap satu semak beri (Berry Bush) menyimpan 250 makanan (Food), dan setiap pemain mendapat satu gerombolan (cluster) semak beri tepat di sebelah titik awal (spawn) markasnya. [[1](https://war-selection.fandom.com/wiki/Berry_Bush), [2](https://war-selection.fandom.com/wiki/A_Beginner%27s_Guide_to_Playing_War_Selection)]

Berikut rincian lengkap mekanik semak beri di Zaman Batu:
- Kandungan per semak: 250 makanan per buah semak beri, dan akan lenyap dari peta begitu stoknya habis dipetik.
- Jumlah gerombolan di peta: Semak beri hanya muncul di titik spawn setiap pemain (tidak tersebar acak di hutan atau tengah peta). Jika pengintaimu menemukan semak beri di luar markas sendiri, artinya kamu sudah berada sangat dekat dengan markas awal musuh.
- Batas pekerja ideal per semak: Maksimal 3 pekerja yang dapat memetik satu semak beri secara efisien tanpa saling menghalangi jalan.
- Kecepatan panen: Pekerja Zaman Batu memetik beri dengan kecepatan 1,1 makanan/detik (dan meningkat menjadi 1,3 makanan/detik setelah meriset Berry Comb di Warehouse). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909), [2](https://war-selection.fandom.com/wiki/Berry_Bush), [3](https://war-selection.fandom.com/wiki/A_Beginner%27s_Guide_to_Playing_War_Selection), [4](https://war-selection.fandom.com/wiki/Berry_comb)]

Dalam satu gerombolan awal di sebelah Altar, umumnya terdapat 6 hingga 8 batang semak beri (Berry Bushes) dengan total cadangan sekitar 1.500 – 2.000 makanan (250 makanan per semak). [[1](https://war-selection.fandom.com/wiki/Berry_Bush)]

Jumlah persis batangnya bisa sedikit bervariasi dalam rentang tersebut karena generator peta meletakkannya secara acak di sekitar titik spawn pemain (dan bisa berkurang beberapa batang jika posisi spawn berada sangat dekat dengan tebing atau air). Karena batas maksimal pekerja per semak adalah 3 orang, satu gerombolan awal ini ideal untuk menampung sekitar 8 hingga 11 pekerja di Zaman Batu tanpa saling bertabrakan. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909)]

## 10. Ukuran Peta

Di game [War Selection](https://www.google.com/search?kgmid=%2Fg%2F11fkd4jq6v&q=berapa+sih+ukuran+peta+terkecil+dan+terbesarnya+di+game+WS%3F+war+selection), ukuran petanya dibedakan menjadi dua bagian:

### 1) Ukuran Kustom di Map Editor
- Terkecil: Mulai dari ukuran 100 pada sisinya (dan bentuk petanya tidak harus persegi; panjang serta lebarnya bisa diatur berbeda, misalnya 100 × 1000).
- Terbesar: Maksimal mencapai 1000 × 1000. Ukuran raksasa ini biasa dipakai komunitas untuk membuat peta dunia (World Map) yang sanggup menampung hingga 55 pemain sekaligus. [[1](https://www.youtube.com/watch?v=1y5tHRvWb34), [2](https://www.youtube.com/watch?v=gwkhUiN6iuo)]

### 2) Ukuran Bawaan (Preset Pertandingan Biasa)
- Rentang Preset: Pilihan ukuran standar yang tersedia mulai dari Tiny hingga Giant.
- Batas Atas Preset: Ukuran bawaan terbesar (Giant) luasnya masih kurang dari setengah batas maksimal Map Editor (sekitar 485 × 485 atau di bawah angka 500 pada tiap sisinya). [[1](https://www.youtube.com/watch?v=1y5tHRvWb34)]

### 3) Rekomendasi untuk 1v1
Untuk pertandingan 1v1 (1 lawan 1) di [War Selection](https://www.google.com/search?kgmid=%2Fg%2F11fkd4hcp_&q=untuk+pemain+1x1%2C+kira-kira+ukuran+petanya+berapa%3F+war+selection), game ini memakai peta berukuran Tiny atau Small—yang jika diukur dengan skala angka Map Editor (100 sampai 1.000), luasnya berada di kisaran 150 × 150 hingga 250 × 250.

Ciri khas peta 1v1 di War Selection:
- Selalu simetris: Bentuk daratan, posisi hutan, hewan buruan, dan tambang besi kedua pemain selalu dibuat cerminan (simetris) agar adil.
- Jarak markas cukup dekat: Pengintai (Scout) biasanya hanya butuh waktu sekitar 30 sampai 60 detik berjalan kaki dari markasmu untuk menemukan markas musuh.
- Sumber daya pas untuk dua orang: Hanya tersedia 1–2 titik tambang besi per pemain di dekat markas, dan 1 titik tambang tambahan di area tengah peta sebagai bahan rebutan.

Patokan skala Tiny yang lebih rinci serta konversi ukuran kanvas untuk game web ada di **Bagian 22**.

### 4) Arti "Simetris"
Simetris berarti bentuk daratan dan pembagian sumber daya kedua sisi peta dibuat seimbang seperti bayangan cermin (mirror) supaya tidak ada pemain yang diuntungkan atau dirugikan oleh keberuntungan generator peta.

Contoh nyatanya di lapangan:
- Jarak & jumlah sumber daya sama: Jika di sebelah kiri markasmu ada 1 tambang besi dan 3 ekor sapi pada jarak 20 langkah, maka di sisi markas musuh juga pasti ada 1 tambang besi dan 3 ekor sapi pada jarak yang persis sama.
- Bentuk medan adil: Jika markasmu dilindungi oleh tebing sempit atau sungai, sisi musuh juga mendapat perlindungan medan yang serupa.

## 11. Besi (Iron / Metal)

Besi (Metal / Iron) mulai bisa ditambang saat kamu memasuki Zaman Perunggu (Bronze Age). Di Zaman Batu (Stone Age), pekerja tidak bisa menambang deposit logam yang ada di peta. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909), [2](https://war-selection.fandom.com/wiki/Beginner_lvl-up_Guide_(Bronze_Age_-_EU\))]

Berikut urutan perkembangan cara mendapatkan besi dari awal sampai akhir game:

1. **Zaman Perunggu (Bronze Age) — Mulai Menambang Manual**
- Langsung terbuka: Begitu riset Bronze Age (Europe atau Asia) selesai, semua pekerja (Worker) langsung bisa disuruh menambang bongkahan deposit logam (Metal/Iron Deposit) di peta lalu menyetorkannya ke Warehouse atau Elder's House.
- Wajib untuk naik ke Iron Age: Kamu membutuhkan 400 hingga 500 besi (tergantung jalur Asia atau Eropa) untuk meriset kenaikan ke Zaman Besi (Iron Age), sehingga pemain biasanya langsung mengirim 10–15 pekerja menambang besi begitu masuk Bronze Age. [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909), [2](https://war-selection.fandom.com/wiki/Beginner_lvl-up_Guide_(Bronze_Age_-_EU\)), [3](https://war-selection.fandom.com/wiki/Iron_Age_of_Europe)]

2. **Zaman Besi & Abad Pertengahan (Iron Age – Middle Ages) — Riset Percepatan**
- Upgrade di Warehouse: Kamu bisa meriset teknologi pertambangan di gudang untuk mempercepat proses penambangan dan memperbesar kapasitas angkut besi pekerja. [[1](https://store.steampowered.com/news/app/1022450/view/1700607019306310194), [2](https://steamcommunity.com/sharedfiles/filedetails/?id=1916898909)]

3. **Revolusi Industri (IR1 & IR2) — Tambang Otomatis (Mine)**
- Bangunan Mine: Setelah deposit besi di peta habis dikeruk oleh pekerja, kamu bisa mendirikan bangunan Mine tepat di atas bekas deposit yang kosong tersebut.
- Produksi tanpa pekerja: Bangunan Mine akan menghasilkan 20 besi setiap 5 detik secara otomatis tanpa membutuhkan pekerja lagi (kecuali negara China yang tidak bisa membangun Mine). [[1](https://store.steampowered.com/news/app/1022450/view/1700607019306310194), [2](https://war-selection.fandom.com/wiki/Mine)]

## 12. Biaya Upgrade Bangunan (Contoh)

Di game [War Selection](https://www.google.com/search?kgmid=%2Fg%2F11fkd4hcp_&q=berapa+biaya+untuk+upgrade+setiap+bangunan%3F+war+selection), tidak ada satu angka harga tetap untuk semua bangunan karena biaya upgrade setiap bangunan berbeda-beda tergantung era dan cabang wilayah yang kamu pilih (Eropa atau Asia). [[1](https://war-selection.fandom.com/wiki/Category:Asia), [2](https://war-selection.fandom.com/wiki/Barracks_(Europe\)), [3](https://war-selection.fandom.com/wiki/Barracks_(Asia\))]

Beberapa contoh biaya upgrade bangunan utama di dalam game meliputi:

### 1) Upgrade Bangunan Zaman Batu ke Bronze Age
- **Temple -> Elder's House**: Membutuhkan 500 Kayu (Building Materials) dengan waktu riset 90 detik. (Biaya mendirikan Temple di awal adalah 500 Kayu).
- **Fight Pit -> Barracks**: Mendirikan Fight Pit berharga 150 Kayu, lalu saat masuk Bronze Age bisa langsung di-upgrade menjadi Barracks (Europe atau Asia) dengan membayar selisih komponen bangunan baraknya (lebih hemat dibanding membangun barak baru dari nol seharga 200–300 kayu).
- **Stonecutter -> Forge / Smithy**: Mendirikan Stonecutter berharga 200 Kayu, dan untuk jalur Eropa meng-upgrade bangunan ini menghemat biaya besi dibandingkan membuat bengkel baru. [[1](https://war-selection.fandom.com/wiki/Category:Asia), [2](https://war-selection.fandom.com/wiki/Temple), [3](https://war-selection.fandom.com/wiki/Barracks_(Europe\)), [4](https://war-selection.fandom.com/wiki/Beginner_lvl-up_Guide_(Stone_Age\)), [5](https://war-selection.fandom.com/wiki/Category:Stone_Age)]

### 2) Contoh Biaya Upgrade Bangunan di Era Lanjutan
- **Elder's House -> Iron Age (Asia)**: Membutuhkan 2.000 Kayu (Building Materials) + 800 Besi (Metal). [[1](https://war-selection.fandom.com/wiki/Category:Asia)]
- **Barracks (Bronze/Iron Age) -> Abad Pertengahan**:
  - Asia -> Western Asia: 190 Kayu + 100 Besi (20 detik).
  - Asia -> Eastern Asia: 90 Kayu + 150 Besi (20 detik).
  - Europe -> Fort (Western Europe) atau Barracks (Eastern Europe): 300 Kayu + 150 Besi (20 detik). [[1](https://war-selection.fandom.com/wiki/Barracks_(Europe\)), [2](https://war-selection.fandom.com/wiki/Barracks_(Asia\))]
- **House (Rumah Penduduk)**: Biaya upgrade-nya berjenjang mengikuti era (misalnya dari rumah Abad Pertengahan Eropa Timur ke Abstract Country membutuhkan 400 Kayu per rumah). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2446010552)]
- **Palisade (Pagar Kayu) -> Stone Wall (Tembok Batu)**: Meng-upgrade pagar kayu menjadi tembok batu membutuhkan sekitar 90% dari harga penuh tembok batu. [[1](https://war-selection.fandom.com/wiki/Eastern_Asian_Strategy_Guide)]

## 13. Perbedaan Barak Asia vs Eropa

Perbedaan paling mendasar antara barak Asia dan barak Eropa di War Selection terletak pada sistem antrean pasukan (stok cadangan vs antrean normal), tempat riset peningkatan, dan pemisahan bangunan untuk pemanah.

### Perbandingan Barak Asia vs Eropa

| Kriteria | Barak Asia (Barracks - Asia) | Barak Eropa (Barracks - Europe) |
|---|---|---|
| Sistem Produksi | Sistem Cadangan (Reserve System): Bangunan secara pasif menyiapkan dan menyimpan stok hingga 3 unit per jenis pasukan (bisa di-upgrade jadi 5 unit lewat riset Armory). Saat diklik, puluhan pasukan langsung keluar dalam hitungan detik. | Antrean Klasik: Tidak menyimpan stok cadangan. Pasukan baru mulai dilatih satu per satu setelah kamu mengklik dan membayar biayanya. |
| Pasukan Pemanah | Dipisah: Pemanah tidak dilatih di barak, melainkan di bangunan terpisah bernama Shooting Range. | Digabung: Di Bronze & Iron Age, pasukan tombak, pedang, maupun pemanah dilatih di dalam satu Barracks yang sama. |
| Tempat Riset Senjata | Langsung di dalam Barak: Riset penguat pasukan (seperti Metallic Tip & Metal Patches) dilakukan langsung di dalam barak tanpa perlu bangunan pandai besi. | Butuh Forge / Smithy: Sebagian besar peningkatan zirah dan senjata memerlukan bangunan khusus bernama Forge atau Smithy. |
| Unit Penghancur Bangunan | Sudah bisa membuat Hand Ram (pelantak kayu) langsung dari barak sejak Bronze Age. | Senjata pengepung baru terbuka di Iron Age atau melalui bengkel khusus (Workshop). |
| Evolusi di Abad Pertengahan | Berubah menjadi Barracks (Western Asia) (melatih Azap & Janissary) atau Barracks (Eastern Asia) (melatih Ashigaru & Samurai). | Berubah menjadi Fort di Western Europe atau Barracks (Eastern Europe). |

### Dampak di Lapangan
- **Asia unggul untuk serangan kejutan (Burst)**: Karena setiap barak menyimpan stok pasukan secara diam-diam, pemain Asia bisa memunculkan gelombang besar pasukan secara instan untuk menyerang balik musuh yang datang.
- **Eropa unggul dalam variasi dalam satu gedung**: Pemain Eropa cukup membangun satu jenis barak untuk menghasilkan kombinasi penombak, pendekar pedang (Swordsman / Legionary), dan pemanah sekaligus. [[1](https://war-selection.fandom.com/wiki/Eastern_Asian_Strategy_Guide)]

## 14. Biaya Negara (Riset, Bangunan, Unit)

### 14.1 China

Berikut adalah rincian lengkap biaya bangunan dan unit unik negara [China](https://www.google.com/search?kgmid=%2Fm%2F0d05w3) di War Selection (untuk era Revolusi Industri IR1 & IR2):

#### 1) Biaya Riset Masuk ke Negara China
- Ke IR1 (dari Late Middle Ages): 8.000 Makanan + 6.000 Kayu + 4.000 Besi.
- Ke IR2: 12.000 Makanan + 8.000 Kayu + 5.000 Besi. [[1](https://war-selection.fandom.com/wiki/China)]

#### 2) Biaya Bangunan Unik China
- Foreign Supply Center (Pengganti Factory): 3.000 Kayu + 1.500 Besi.
- Rice Farm (Sawah Padi di Air Dangkal): 800 Makanan + 1.000 Kayu (ditambah 250 makanan tiap kali menanam petak padi senilai 5.000 makanan).
- House (Rumah Khusus Melatih Milisi): 350 Kayu. [[1](https://war-selection.fandom.com/wiki/China)]

#### 3) Biaya Unit Unik China (Infanteri, Sipil, & Kavaleri)
- Chinese Worker (dari City Hall): 100 Makanan (1 populasi, waktu latih 9 detik).
- Militiaman (dari House): 5 Makanan (1 populasi, serangan jarak dekat super murah).
- Chinese Soldier (dari Barracks): 80 Makanan + 50 Kayu + 10 Besi (1 populasi, punya kemampuan Suicide Bomb 450 damage).
- Mounted Guardsman (dari Stable): 330 Makanan + 50 Kayu + 20 Besi (2 populasi, kavaleri penembak sambil lari). [[1](https://war-selection.fandom.com/wiki/Chinese_Soldiers), [2](https://war-selection.fandom.com/wiki/China), [3](https://www.youtube.com/watch?v=8MfIvcf-aYI)]

#### 4) Biaya Kendaraan Impor (Foreign Supply Center)
(Catatan: Semua kendaraan di bawah membutuhkan riset lisensi negara asalnya di dalam Foreign Supply Center terlebih dahulu): [[1](https://war-selection.fandom.com/wiki/China)]

| Nama Unit | Asal Lisensi & Era | Biaya Sumber Daya | Populasi |
|---|---|---|---:|
| Type FT (Tank ringan FT-17) | Prancis (IR1) | 300 Makanan + 75 Kayu + 175 Besi | 5 |
| Howitzer (Meriam artileri) | Prancis (IR1) | 400 Makanan + 100 Kayu + 100 Besi | 4 |
| Armored Car (Mobil lapis baja) | Jerman (IR1) | 200 Makanan + 250 Kayu + 100 Besi | 4 |
| Light Tank (Tank ringan) | Jerman (IR1) | 300 Makanan + 150 Kayu + 160 Besi | 5 |
| Type T (Tiruan tank T-34) | Rusia/USSR (IR2) | 500 Makanan + 250 Kayu + 200 Besi | 6 |
| Squadron Cannon (Meriam beroda) | Rusia/USSR (IR2) | 500 Makanan + 200 Kayu + 100 Besi | 6 |
| Type R (Tank berat Rhombus) | Inggris (IR2) | 300 Makanan + 200 Kayu + 200 Besi | 6 |
| Type M (Tank super berat Marlboro) | Inggris (IR2) | 500 Makanan + 500 Kayu + 320 Besi | 9 |

### 14.2 Rusia / USSR

Berikut rincian biaya riset era, bangunan, dan unit utama negara Rusia di [Russia War Selection Wiki](https://war-selection.fandom.com/wiki/Russia): [[1](https://war-selection.fandom.com/wiki/Russia)]

#### 1) Biaya Riset Masuk ke Negara Rusia
- Ke IR1 (dari Late Middle Ages): 8.000 Makanan + 6.000 Kayu + 4.000 Besi.
- Ke IR2 (USSR): 12.000 Makanan + 8.000 Kayu + 5.000 Besi. [[1](https://war-selection.fandom.com/wiki/Russia)]

#### 2) Biaya Bangunan Rusia
- House (Rumah Khusus Melatih Partisan): 500 Kayu (menambah +8 populasi per rumah; upgrade dari rumah abad pertengahan seharga 300 kayu).
- Depot (Gudang): 600 Kayu.
- Farm (Ladang): 500 Makanan + 1.000 Kayu.
- Barracks: 1.000 Kayu + 300 Besi.
- Factory: 1.500 Kayu + 700 Besi.
- Stable: 300 Kayu + 800 Besi.
- Arsenal: 1.500 Kayu + 800 Besi (syarat punya Barracks).
- University: 1.000 Kayu + 1.000 Besi.
- Mines (Tambang Besi Otomatis): 1.000 Kayu + 2.600 Besi.
- Dock: 1.000 Kayu.
- Airfield: 300 Kayu + 800 Besi (syarat punya Arsenal & University).
- Pertahanan: Antitank Hedgehog (80 Kayu + 30 Besi), Machine Gun Tower (300 Kayu + 800 Besi), dan Anti-Aircraft Gun (1.000 Kayu + 400 Besi). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2446010552), [2](https://war-selection.fandom.com/wiki/Russia)]

#### 3) Unit Unik & Andalan Rusia (IR1 & IR2)
(Catatan: Halaman Wiki resmi Rusia mencantumkan deskripsi unit darat uniknya tanpa tabel angka biaya rinci untuk beberapa unit darat, sedangkan unit laut/sipil tercantum lengkap): [[1](https://war-selection.fandom.com/wiki/Russia)]

- Partisan (dari House — IR1): Pasukan gerilya murah tanpa biaya besi yang bisa dilatih langsung dari rumah penduduk untuk menyerbu dalam jumlah massal.
- Russian / Soviet Soldier (dari Barracks — IR1 & IR2): Infanteri senapan murah (0 besi) dengan sistem rekrutmen cepat. Di IR2 mendapat upgrade Granat yang sangat mematikan untuk menghancurkan tank dan bangunan.
- Red Devil (dari Stable — IR1): Kavaleri berkuda murah dan lincah yang efektif untuk membunuh pekerja musuh serta merusak bangunan ringan.
- Anti-Air Tachanka (dari Stable — IR1): Kereta kuda bersenjata senapan mesin anti-pesawat yang murah dan bisa menembak sambil terus berlari.
- Death's Scythe (dari Factory — IR1): Meriam artileri penebar peluru (shrapnel) jarak jauh yang mampu menyapu 10–20 infanteri musuh dalam satu kali tembakan (namun lemah melawan tank dan bangunan).
- Tank T-34 (dari Factory — IR2): Tank menengah yang cepat, ekonomis, punya armor kuat, dan bisa menembak sambil melaju untuk mengitari unit lambat.
- Tank IS-2 (dari Factory — IR2): Tank super berat dengan HP, armor, dan daya hancur sangat tinggi untuk menerobos garis depan.
- Flamethrower Tank (dari Factory — IR2): Tank ringan penyembur api jarak dekat yang sangat efektif membakar kerumunan infanteri (seperti spam Militiaman China).
- Multiple Rocket Launcher / Katyusha (dari Factory — IR2): Truk peluncur roket berdaya ledak area luas untuk menghancurkan kelompok unit dan markas dari jauh.
- Unit Sipil & Laut: Worker (250 Makanan), Engineer (200 Makanan + 200 Kayu), Trawler (200 Makanan + 300 Kayu), Steam Boat (1.000 Makanan + 1.500 Kayu + 400 Besi), Torpedo Boat (300 Makanan + 600 Kayu + 400 Besi), Battleship (500 Makanan + 1.800 Kayu + 800 Besi), dan Submarine (400 Makanan + 800 Kayu + 500 Besi). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2446010552), [2](https://war-selection.fandom.com/wiki/Russia), [3](https://war-selection.fandom.com/wiki/T34)]

### 14.3 Turki / Turkey

Rincian lengkap biaya riset era, bangunan, dan unit utama negara Turki berdasarkan [Turkey War Selection Wiki](https://war-selection.fandom.com/wiki/Turkey) meliputi: [[1](https://war-selection.fandom.com/wiki/Turkey)]

#### 1) Biaya Riset Masuk ke Negara Turki
- Ke IR1 (dari Late Middle Ages): 8.000 Makanan + 6.000 Kayu + 4.000 Besi.
- Ke IR2: 12.000 Makanan + 8.000 Kayu + 5.000 Besi. [[1](https://war-selection.fandom.com/wiki/Turkey)]

#### 2) Biaya Bangunan Turki
- Artillery Tower (Menara Meriam Unik): 400 Makanan + 1.200 Kayu + 1.000 Besi (syarat punya Arsenal).
- Machine Gun Tower: 300 Kayu + 800 Besi (syarat punya Arsenal).
- Anti-Aircraft Gun: 1.000 Kayu + 400 Besi (bisa di-upgrade jadi Anti-Aircraft Heavy Gun di IR2).
- Antitank Hedgehog (Rintangan Anti-Tank): 80 Kayu + 30 Besi.
- House: 400 Kayu (menambah +8 populasi per rumah).
- Depot (Gudang): 600 Kayu.
- Farm (Ladang): 500 Makanan + 1.000 Kayu.
- Barracks: 1.000 Kayu + 300 Besi.
- Factory: 1.500 Kayu + 700 Besi.
- Stable: 300 Kayu + 800 Besi.
- Arsenal: 1.500 Kayu + 800 Besi (syarat punya Barracks).
- University: 1.000 Kayu + 1.000 Besi.
- Mines (Tambang Besi): 1.000 Kayu + 2.600 Besi (bisa di-upgrade menjadi Improved Mine di IR2 untuk suplai besi ekstra).
- Dock: 1.000 Kayu.
- Airfield: 300 Kayu + 800 Besi (syarat punya Arsenal & University). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2446010552), [2](https://war-selection.fandom.com/wiki/Turkey)]

#### 3) Biaya Unit Unik & Utama Turki (IR1 & IR2)
- **Barracks (Infanteri)**:
  - Sniper (Unik — IR1): 100 Makanan + 100 Kayu + 80 Besi (1 populasi). Punya kemampuan aktif On Position untuk menggali tanah, menambah jarak tembak dan armor tebal, tetapi tidak bisa bergerak maupun menembak pesawat.
  - Soldier: 100 Makanan + 60 Kayu + 20 Besi (1 populasi).
  - Machine Gunner: 250 Makanan + 400 Kayu + 100 Besi (3 populasi).
  - Trench Mortar: 350 Makanan + 250 Kayu + 50 Besi (2 populasi, butuh riset di Arsenal).
  - Submachine Gunner (IR2): 180 Makanan + 180 Kayu (1 populasi).
  - Grenade Launcher (IR2): 150 Makanan + 400 Kayu + 50 Besi (2 populasi, butuh Arsenal). [[1](https://war-selection.fandom.com/wiki/Turkey)]
- **Stable & Factory (Kavaleri, Artileri, & Tank)**:
  - Zamburak (Unik — Stable): Kavaleri unta cepat bersenjata meriam ringan.
  - Light Cannon & Mortar (Unik — Factory): Meriam ringan beroda serta mortir lapangan jarak jauh (Mortar butuh riset Mortar Research seharga 400 Kayu + 800 Besi di Arsenal), didampingi unit tank standar hingga Heavy Tank di IR2. [[1](https://war-selection.fandom.com/wiki/Turkey)]
- **Dock (Angkatan Laut)**:
  - Steam Debarquer (Unik — IR1): 1.000 Makanan + 1.500 Kayu + 400 Besi (6 populasi, kapasitas 50 kursi, bisa berlabuh di pantai dan langsung melatih infanteri di laut/pantai musuh).
  - Unit Laut Standar: Trawler (200 Makanan + 300 Kayu), Machine-gun Trawler (300 Makanan + 500 Kayu), Torpedo Boat (300 Makanan + 600 Kayu + 400 Besi), Battleship (500 Makanan + 1.800 Kayu + 800 Besi), dan Submarine (400 Makanan + 800 Kayu + 500 Besi di IR2). [[1](https://war-selection.fandom.com/wiki/Turkey), [2](https://war-selection.fandom.com/wiki/Steam_debarquer)]
- **Airfield & Sipil**:
  - Worker (250 Makanan), Engineer (200 Makanan + 200 Kayu), Light Fighter (300 Makanan + 250 Kayu + 100 Besi), Light Bomber (150 Makanan + 400 Kayu + 150 Besi), dan Bomber IR2 (350 Makanan + 1.000 Kayu + 500 Besi). [[1](https://war-selection.fandom.com/wiki/Turkey)]

### 14.4 Inggris / Great Britain

Berikut rincian lengkap biaya riset era, bangunan, dan unit utama negara Inggris berdasarkan [Great Britain War Selection Wiki](https://war-selection.fandom.com/wiki/Great_Britain):

#### 1) Biaya Riset Masuk ke Negara Inggris
- Ke IR1 (dari Late Middle Ages): 8.000 Makanan + 6.000 Kayu + 4.000 Besi.
- Ke IR2: 12.000 Makanan + 8.000 Kayu + 5.000 Besi. [[1](https://war-selection.fandom.com/wiki/Great_Britain)]

#### 2) Biaya Bangunan Inggris
- Sea Fort (Benteng Laut Unik): 1.200 Kayu + 400 Besi (syarat punya Arsenal, dibangun di atas air oleh kapal Trawler).
- Machine Gun Tower -> Radar Station: 300 Kayu + 800 Besi (syarat Arsenal; dapat di-upgrade bertahap menjadi Balloon, Aerostat, lalu menjadi Radar Station di IR2 untuk penglihatan peta luas).
- Anti-Aircraft Machinegun: 1.000 Kayu + 400 Besi (bisa di-upgrade ke versi Heavy di IR2).
- Antitank Hedgehog: 80 Kayu + 30 Besi.
- House: 600 Kayu (menambah +10 populasi per rumah; lebih mahal dibanding negara lain namun kapasitasnya lebih besar).
- Depot (Gudang): 600 Kayu.
- Farm (Ladang): 500 Makanan + 1.000 Kayu.
- Barracks: 1.000 Kayu + 300 Besi.
- Factory: 1.500 Kayu + 700 Besi.
- Arsenal: 1.500 Kayu + 800 Besi (syarat punya Barracks).
- University: 1.000 Kayu + 1.000 Besi.
- Mines (Tambang Besi): 1.000 Kayu + 2.600 Besi.
- Dock: 1.000 Kayu.
- Airfield: 300 Kayu + 800 Besi (syarat punya Arsenal & University). [[1](https://steamcommunity.com/sharedfiles/filedetails/?id=2446010552), [2](https://war-selection.fandom.com/wiki/Great_Britain)]

#### 3) Biaya Unit Unik & Utama Inggris (IR1 & IR2)
- **Barracks (Infanteri)**:
  - Light Machine Gun (Unik — IR1): 180 Makanan + 180 Kayu + 50 Besi (1 populasi).
  - Anti-Tank Rifle (Unik — IR2): 200 Makanan + 400 Kayu + 100 Besi (2 populasi).
  - Unit Standar: Soldier (100 Makanan + 60 Kayu + 20 Besi), Trench Mortar (350 Makanan + 250 Kayu + 50 Besi), dan Submachine Gunner (180 Makanan + 180 Kayu di IR2). [[1](https://war-selection.fandom.com/wiki/Great_Britain)]
- **Factory (Tank & Kendaraan — Tanpa Stable)**:
  - Tank Rhombus (Unik — IR1): 300 Makanan + 400 Kayu + 800 Besi (8 populasi, butuh riset Light Tank Blueprints seharga 1.200 Kayu + 1.200 Besi di Arsenal).
  - Tank Destroyer (Unik — IR2): 500 Makanan + 800 Kayu + 1.200 Besi (8 populasi, bergerak mundur secara default saat menjauh, butuh Heavy Tank Blueprints 2.500 Kayu + 2.500 Besi).
  - Marlboro Tank (Unik — IR2): 400 Makanan + 1.000 Kayu + 1.300 Besi (12 populasi, butuh Heavy Tank Blueprints).
  - Unit Standar: Tractor (400 Makanan + 800 Kayu + 400 Besi), Howitzer (400 Makanan + 200 Kayu + 400 Besi), dan APC (300 Makanan + 800 Kayu + 600 Besi di IR2). [[1](https://war-selection.fandom.com/wiki/Great_Britain)]
- **Dock (Angkatan Laut)**:
  - Dreadnought (Unik — IR1): 700 Makanan + 2.000 Kayu + 1.000 Besi (14 populasi, kapal tempur raksasa pengganti Battleship).
  - Unit Laut Standar: Trawler (200 Makanan + 300 Kayu), Machine-gun Trawler (300 Makanan + 500 Kayu), Steam Boat (1.000 Makanan + 1.500 Kayu + 400 Besi), Torpedo Boat (300 Makanan + 600 Kayu + 400 Besi), dan Submarine (400 Makanan + 800 Kayu + 500 Besi di IR2). [[1](https://war-selection.fandom.com/wiki/Great_Britain)]
- **Airfield & Sipil**:
  - Holyfox (Unik — IR2): 1.000 Makanan + 2.600 Kayu + 1.200 Besi (15 populasi, pesawat tempur/pengebom unggulan Inggris, butuh Arsenal).
  - Unit Standar: Worker (250 Makanan), Engineer (200 Makanan + 200 Kayu), Light Fighter (300 Makanan + 250 Kayu + 100 Besi), Light Bomber (150 Makanan + 400 Kayu + 150 Besi), Military Balloon (600 Makanan + 200 Kayu + 50 Besi), dan Military Aerostat (200 Makanan + 700 Kayu + 100 Besi). [[1](https://war-selection.fandom.com/wiki/Great_Britain)]

## 15. Kapasitas Angkut Pekerja (Worker Carry Capacity)

Setiap pekerja (Worker) memiliki batas kapasitas angkut maksimal sebelum harus berjalan menyetorkannya ke gudang (Warehouse) atau bangunan pusat (Altar / Town Hall).

Besarnya kapasitas angkut ini meningkat seiring kenaikan zaman dan riset gudang, dengan rincian sebagai berikut:

### 1) Kapasitas Angkut Berdasarkan Era
- **Zaman Batu & Zaman Logam (Stone, Bronze, & Iron Age)**: Kapasitas dasar pekerja adalah 10 unit sumber daya (baik itu kayu, beri, daging, ikan, maupun besi). Begitu tasnya penuh berisi 10, pekerja otomatis berhenti memanen dan berjalan menuju tempat setor terdekat. [[1](https://war-selection.fandom.com/wiki/Worker_(Asia\))]
- **Era Revolusi Industri (Industrial Worker)**: Kapasitas pekerja meningkat menjadi:
  - 20 unit (bisa di-upgrade menjadi 30 unit) untuk Kayu dan Daging.
  - 10 unit (bisa di-upgrade menjadi 20 unit) untuk Gandum (Wheat), Batu, dan Besi. [[1](https://war-selection.fandom.com/wiki/Worker_(Industrial\))]

### 2) Bonus Kapasitas & Efisiensi Gudang (Storage Efficiency)
Selain kapasitas tas pekerja itu sendiri, game ini memiliki mekanik Storage Efficiency pada bangunan tempat setor (Warehouse dan Town Center): [[1](https://war-selection.fandom.com/wiki/Storage_Efficiency)]
- Gudang Zaman Batu (100%): Pekerja menyetor 10 kayu -> stokmu bertambah 10 kayu.
- Gudang Zaman Besi (130%): Pekerja menyetor 10 kayu -> stokmu otomatis bertambah 13 kayu (ada bonus tambahan sumber daya saat disetorkan).
- Pekerja Industri (150%): Efisiensi pengumpulan dan setorannya meningkat lebih tinggi lagi di era modern.

## 16. Tech Points, Monetisasi, dan Distribusi (Referensi & Arah Produk)

**Status**: referensi War Selection dan arah produk untuk game web ini; **belum menjadi mekanik yang diimplementasikan** pada build Tahap 5. Angka dan harga dapat berubah mengikuti versi game aslinya.

### 16.1 Tech Points (War Selection)

- **Tech Points** adalah mata uang progresi **akun di luar pertandingan**, bukan sumber daya yang dikumpulkan Worker di peta. Poin tersimpan permanen di profil setelah pertandingan selesai.
- **Fungsi utama**: membuka negara khusus era Revolusi Industri (China, Turki, Rusia, Inggris, Jerman, Jepang, dll.) dengan harga **10.000 Tech Points per negara**. Negara yang sama juga bisa dibeli langsung di toko dalam game.
- **Cara menghitung poin**: pengembang tidak merilis rumus resmi; berdasarkan panduan komunitas, poin akhir pertandingan dihitung dari tiga pilar performa aktif:
  1. **Ekonomi**: melatih banyak Worker secara konsisten, membangun gudang dekat sumber daya, dan mengumpulkan banyak sumber daya.
  2. **Militer**: memproduksi pasukan tempur dan aktif bertempur membunuh unit atau menghancurkan bangunan musuh. Bermain pasif atau hanya bersembunyi menghasilkan poin sangat kecil.
  3. **Teritori & Era**: memperluas batas wilayah dengan menara, meriset penglihatan, mencapai era lebih tinggi (Revolusi Industri), hingga membangun Wonder.
- **Cara cepat mengumpulkan**:
  - **Daily Double Bonus**: pertandingan pertama atau kemenangan pertama pada masing-masing mode (1v1, Team, FFA, Armageddon) memberi bonus **2×**, sekitar 200–400 Tech Points dibanding rata-rata normal 100–200 poin.
  - **FFA 8 pemain**: mengeliminasi musuh secara bertahap di Bronze/Iron Age lalu memfokuskan ekonomi hingga akhir pertandingan dinilai efektif untuk memanen poin tanpa tekanan Ranked 1v1.
  - **Jangan surrender terlalu cepat**: bertahan lebih lama dan tetap aktif menggerakkan ekonomi serta pasukan menghasilkan poin jauh lebih besar.

**Sumber**: [Steam News — Tech Points](https://store.steampowered.com/news/app/1022450/view/2120573391710427030), [panduan Reddit r/WarSelection](https://www.reddit.com/r/WarSelection/comments/pve9ee/how_do_i_get_tech_points/), [diskusi Steam Community](https://steamcommunity.com/app/1022450/discussions/0/3771238415387806137/), [video penjelasan Tech Points](https://www.youtube.com/watch?v=Zpeig9lKg7k&t=123).

### 16.2 Model Monetisasi War Selection (Referensi)

- **Free-to-Play**: inti permainan gratis untuk semua pemain, termasuk PvP 1v1/Team/FFA, seluruh era Zaman Batu hingga Modern, dan negara dasar **Abstract Country**.
- **Jalur gratis**: negara khusus era Revolusi Industri dapat dibuka tanpa uang asli dengan mengumpulkan 10.000 Tech Points per negara.
- **Item yang dijual di toko dalam game** (pay-per-item, bukan DLC terpisah di Steam):
  - Pembuka negara spesifik (12+ negara, misalnya China, Inggris, Turki, Rusia, Jerman, Prancis, Jepang).
  - Mode permainan khusus (misalnya Survival melawan gerombolan musuh, Co-op/Custom Sandbox lanjutan).
  - Kosmetik/skin bangunan atau unit yang **tidak memengaruhi statistik tempur**.
  - Kupon/hadiah yang dapat dibeli atau ditukarkan untuk pemain lain.
- **Kelebihan**: pemain tidak perlu membayar untuk bersaing di era awal hingga Abad Pertengahan karena unit setara.
- **Kritik pemain**: tidak ada paket bundle diskon untuk membuka semua negara sekaligus; harga satuan setiap negara dan mode tambahan terasa mahal jika ingin mengoleksi semuanya.

**Sumber**: [Steam Store — War Selection](https://store.steampowered.com/app/1022450/War_Selection/), [Markan Games](https://markan.games/games/1022450-war-selection/), [ulasan negatif Steam](https://steamcommunity.com/app/1022450/negativereviews/?browsefilter=toprated).

### 16.3 Arah Monetisasi Game Web RTS Ini (Target)

- **Model freemium**: faksi dasar (Abstract) dan seluruh era gratis; jual faksi/negara unik atau komandan spesial dengan gaya main berbeda. Faksi bisa dibuka gratis lewat grinding poin permainan atau dibeli instan.
- **Kosmetik non-pay-to-win**: skin bangunan pusat, variasi bentuk prajurit, warna bendera, efek ledakan unik.
- **Season Pass / Battle Pass**: misi harian/mingguan (misalnya "Menangkan 3 pertandingan" atau "Kumpulkan 10.000 Besi"). Pemain gratis tetap mendapat hadiah poin biasa; pembeli Pass mendapat skin eksklusif dan bonus progresi.
- **Rewarded Ads opsional**: tidak ada pop-up iklan saat bermain. Tombol sukarela di menu utama, misalnya "Tonton iklan untuk menggandakan Tech Points pertandingan ini" atau roda hadiah harian.
- **Distribusi**: rilis di portal game web global (Poki, CrazyGames, Itch.io) selain situs sendiri agar mendapat trafik dan sistem bagi hasil iklan/pembelian.
- **Retensi sebelum monetisasi**: pastikan 3 menit pertama di Zaman Batu cepat, seru, dan mudah dipahami; bangun mode multiplayer dan papan peringkat agar pemain punya alasan kembali dan membeli kosmetik/faksi.

### 16.4 Pembayaran, Toko, dan Promosi Pasar Indonesia (Target)

- **Pembayaran lokal**: QRIS, GoPay, OVO, DANA, ShopeePay, dan pulsa melalui payment gateway seperti Midtrans, Xendit, atau Duitku. Untuk tahap awal solo developer dapat memakai Tripay atau webhook top-up/donasi seperti Saweria/Trakteer.
- **Pembayaran global**: PayPal, Stripe, atau Xsolla dalam mata uang USD.
- **Hard currency**: jual paket Gems/Coins, misalnya mulai Rp5.000–Rp10.000, lalu tukarkan di toko untuk membuka negara atau skin. Harga receh di bawah Rp15.000 dinilai paling laku.
- **Starter Pack**: Rp10.000–Rp15.000 sekali beli, berisi 1 negara/faksi spesialis + 1 skin bangunan pusat + bonus Tech Points.
- **Faksi lokal/Nusantara**: pertimbangkan Majapahit/Sriwijaya (Abad Pertengahan) atau Indonesia (era modern) sebagai daya tarik emosional.
- **Referral & mabar**: bonus +20% Tech Points saat bermain satu tim dengan teman yang diundang; jual skin bendera/emblem klan.
- **Iklan berhadiah**: tombol opsional "Tonton Iklan untuk +100 Tech Points" untuk pemain yang belum berbayar.
- **Promosi**: video pendek TikTok/YouTube Shorts 30–60 detik dengan tautan langsung; gandeng streamer/kreator strategi lokal dengan creator code/kupon.

## 17. Aturan Teknis Inti untuk Multiplayer Online (Target)

**Status**: target arsitektur dan mekanik untuk tahap multiplayer; build saat ini masih simulasi lokal di browser.

### 17.1 Anti-Cheat & Server-Authoritative

- Jangan memercayai perhitungan sisi klien. Semua pengurangan sumber daya (pangan, kayu, besi), waktu selesai riset, dan penambahan Tech Points setelah pertandingan harus dihitung atau diverifikasi server.
- **Fog of War aman**: server hanya mengirim koordinat unit/bangunan musuh yang sudah masuk radius pandang pemain; jangan pernah mengirim data musuh di area gelap ke browser.

### 17.2 Pathfinding & Tabrakan Unit

- **Hard collision** untuk bangunan, rintangan alam (pohon, batu, air dalam), dan batas peta.
- **Soft collision** antarunit pasukan/pekerja: saling mendorong pelan agar tidak tersangkut di jembatan sempit atau saling mengunci di depan gudang.
- **Formasi & arah hadap**: saat sekelompok pasukan diperintahkan ke satu titik, unit jarak dekat berdiri di baris depan; pemanah/artileri di baris belakang.

### 17.3 Reconnect, AFK, dan Desync

- **Jendela reconnect 60–120 detik**: pemain yang terputus tidak langsung dinyatakan kalah; beri waktu refresh halaman dan masuk kembali ke pertandingan yang sama.
- **Disconnect permanen dalam tim (2v2/3v3)**: tentukan aturan pembagian sumber daya dan pasukan ke rekan tersisa, serta aturan surrender/kompensasi tim.

### 17.4 Proyektil, Jarak Tembak, dan Dataran Tinggi

- **Hitscan vs proyektil fisik**: peluru senapan langsung mengenai target; panah, meriam, dan batu ketapel melengkung di udara dan bisa meleset jika target bergerak cepat.
- **High ground advantage**: unit di dataran tinggi mendapat jarak pandang lebih luas dan peluang meleset lebih kecil saat menembak ke bawah.

### 17.5 Matchmaking, Lobby, dan Skirmish AI

- **Mode lawan Bot/AI wajib tersedia** dengan pilihan Easy/Medium/Hard agar pemain baru tetap bisa bermain saat lobi online sepi.
- **Rating ELO/MMR** untuk pertandingan online.
- **Bot filler**: pembuat lobi FFA/tim besar dapat mengisi slot kosong dengan Bot AI agar pertandingan cepat dimulai.

## 18. Membangun dengan Banyak Worker (Target)

- **Menu bangunan tetap muncul** selama seluruh unit yang dipilih bertipe Worker (misalnya 3–5 Worker lewat drag-box). Semua Worker terpilih berjalan ke blueprint dan bekerja bersamaan.
- **Build speed scaling**: Worker pertama memberi kecepatan penuh (100%); Worker kedua, ketiga, dan seterusnya tetap mempercepat tetapi dengan **diminishing returns** agar pembangunan tidak terlalu instan. Ini penting untuk Temple/Wonder.
- **Pengecualian campuran**: jika pilihan tercampur Worker dan pasukan militer (Warrior/Scout), prioritas diberikan ke unit militer sehingga ikon bangunan tidak muncul sampai pilihan hanya berisi Worker.
- **Catatan implementasi Tahap 5**: menu bangunan di panel baru tampil untuk satu Worker; beberapa Worker sudah bisa mempercepat pembangunan, tetapi panel untuk multi-seleksi Worker dan diminishing returns belum diterapkan.

## 19. Seleksi Banyak Bangunan Sejenis (Target)

- **Ctrl + klik kiri atau klik ganda** pada bangunan memilih semua bangunan sejenis yang terlihat di layar. Menu produksi tetap tampil seperti satu bangunan.
- **Pembagian antrean otomatis**: setiap unit yang diminta dibagi merata ke bangunan yang **antreannya paling kosong (load balancing)**. Contoh: 4 barak dipilih lalu Shift + klik kiri menambah 5 pasukan → barak pertama mendapat 2, tiga barak lain masing-masing 1.
- **Rally point serentak**: klik kanan titik di peta saat beberapa barak sejenis terpilih mengubah rally point semua barak itu sekaligus.
- **Control Group**: setelah menyeleksi beberapa barak, Ctrl + angka menyimpannya agar bisa dipanggil tanpa menggeser kamera.
- **Bangunan berbeda jenis**: antrean tidak digabung; gunakan Tab untuk berpindah tab antarjenis bangunan yang terpilih.
- **Catatan implementasi Tahap 5**: Ctrl + klik/klik ganda dan pembagian antrean sudah ada dengan pembagian round-robin; load balancing berbasis antrean terpendek, rally point serentak, Control Group, dan Tab antarjenis belum diterapkan.

## 20. Control Groups & Pintasan Grup Global (Target)

- **Ctrl + angka 1–9/0**: menyimpan unit/bangunan terpilih ke grup.
- **Tekan angka 1–9/0**: memilih kembali grup tanpa menggeser kamera; tekan dua kali cepat untuk memindahkan kamera ke grup.
- **Pintasan global bawaan**: F2 seluruh pasukan darat, F3 seluruh armada kapal, F4 seluruh pesawat/balon, F5 seluruh Scout/Pathfinder, `~` satu Worker menganggur, Ctrl + `~` seluruh Worker menganggur.
- **Catatan implementasi Tahap 5**: Control Group belum diterapkan. Saat ini angka 1–3 dipakai sebagai pintasan tombol aksi panel; penerapan Control Group memerlukan pemetaan ulang pintasan tersebut.

## 21. Ping Peta / Map Ping (Target)

- **Ping perhatian**: Ctrl + klik kiri atau tombol ikon ping → lingkaran berdenyut kuning/hijau untuk memberi tahu rekan "lihat ke sini", "ada tambang besi kosong", atau "kirim bantuan".
- **Ping serang/bahaya**: Ctrl + klik kanan atau Alt + klik → tanda merah/ikon pedang untuk "serang markas musuh" atau "markas diserang".
- **Efek ke rekan tim**: animasi ripple/panah di peta utama 3–5 detik, kilatan ripple di minimap, efek suara, dan Spacebar dapat melompatkan kamera ke ping terbaru.
- **Anti-spam**: batasi 3–5 ping per 10 detik; setelah itu tombol ping terkunci sementara (cooldown). Sediakan opsi mute ping per rekan tim lewat panel pemain (F1).
- **Catatan implementasi Tahap 5**: ping peta dan sistem audio multiplayer belum diterapkan.

## 22. Skala Peta Tiny dan Konversi Ukuran Game Web (Referensi & Target)

**Status**: referensi War Selection dan target skala untuk game web; peta build Tahap 5 masih berupa peta kompak.

### 22.1 Perbandingan Skala War Selection

- Lebar peta **Tiny** setara sekitar **35–45 kali lebar Temple** yang berjejer.
- Di Map Editor, peta Tiny berada di kisaran **150 × 150 hingga 200 × 200 satuan**, sedangkan diameter tapak Temple sekitar **4–5 satuan** (sekitar **3× lebih lebar dari Hut**).
- Berjalan lurus dari satu ujung peta Tiny ke ujung seberangnya membutuhkan sekitar **45–60 detik** untuk Worker/Scout.
- Jarak markas kedua pemain dalam mode **1v1** biasanya sekitar **15–20 lebar Temple**.

### 22.2 Patokan Praktis Kanvas HTML5 (Target 1v1 Tiny)

- **Worker**: 16 px
- **Hut**: 48 px
- **Temple / Elder's House**: 144 px (3× Hut)
- **Ukuran peta Tiny (1v1)**: 5.000 × 5.000 px hingga 6.000 × 6.000 px (sekitar 35–42× lebar Temple).

### 22.3 Catatan Implementasi

- Peta default 1v1/Tiny saat ini berukuran **N = 128 satuan** dengan diameter Temple sekitar **12,03 satuan**, sehingga lebar peta sekitar **10,6× lebar Temple** (naik dari 9,3× pada 112). Opsi peta lain: 160, 192, dan 224.
- Dengan skala baru, jarak markas lewat jalur aktual sekitar **68 satuan (5,6× lebar Temple)**: Worker sekitar 28,3 detik, Scout 15,6 detik. Lintas peta lurus: Worker 53,3 detik, Scout 29,4 detik.
- Rasio Temple/Hut di build saat ini sudah **3,2× diameter Hut** (selaras dengan patokan sekitar 3×), tetapi skala peta masih di bawah target 35–45× lebar Temple dan jarak markas masih di bawah 15–20×.
- Peta 128 memakai layout klasik yang diskalakan (basis, ford, jalan, bukit, dan danau ikan); peta 160+ masih memakai layout generik. Perbesaran lebih lanjut memerlukan penyesuaian kecepatan unit, kamera, ford/jalan, dan kepadatan resource; jangan mengecilkan Temple untuk mengejar rasio peta.

## 23. Perbaikan Bangunan / Repair (Target)

**Status**: belum diterapkan; bangunan saat ini tidak memiliki mekanik repair.

- **Perintah manual**: pilih satu atau beberapa Worker (atau Engineer di era industri), lalu **klik kanan** bangunan yang HP-nya berkurang.
- **Gratis**: perbaikan tidak memotong stok pangan, kayu, maupun besi.
- **Lebih lambat dari membangun**: kecepatan pemulihan HP per detik saat repair jauh lebih lambat dibanding kecepatan mendirikan bangunan baru.
- **Tidak pulih sendiri**: bangunan yang rusak/terbakar tidak akan kembali penuh tanpa disentuh Worker.
- **Bisa keroyokan**: beberapa Worker yang ditugaskan ke bangunan yang sama mempercepat pemulihan HP, dengan aturan **diminishing returns** seperti saat membangun.
- **Bangunan sekutu**: dalam mode tim, Worker pemain dapat memperbaiki bangunan pusat, menara, atau tembok milik rekan satu tim.
- **Engineer (era Revolusi Industri)**: unit Engineer memiliki kecepatan membangun dan memperbaiki bangunan/kendaraan jauh lebih cepat daripada Worker biasa.
- **Catatan implementasi**: klik kanan bangunan belum memiliki logika repair; belum ada unit Engineer.

## 24. Garrison Menara dan Interaksi dengan Bulwark (Target)

**Status Tahap 7** — Bulwark otomatis tanpa garrison, Guardian Tower tersedia mulai Perunggu. Lihat [panduan Tahap 7](TAHAP-7.md).

- **Indikator jangkauan**: saat Bulwark atau Guardian Tower dipilih, tampilkan lingkaran jangkauan di tanah—Bulwark radius **8**, Guardian Tower radius **11**.
- **Bulwark Zaman Batu tidak bisa diisi** oleh Worker maupun pasukan tempur. Bulwark bekerja otomatis dengan menembakkan batu ke musuh.
- Jika Worker diklik kanan ke Bulwark Zaman Batu:
  - Bila HP Bulwark berkurang, Worker berjalan mendekat untuk **memperbaiki** (setelah mekanik repair tersedia).
  - Bila HP penuh, Worker hanya berdiri di sampingnya dan **tidak masuk**.
- **Garrison menara baru terbuka di era berikutnya**: Guardian Tower (Zaman Logam/Abad Pertengahan) atau bangunan pertahanan seperti Bunker/Pillbox.
- **Syarat masuk menara garrison**:
  - Hanya bisa memasukkan unit jika HP menara **100% penuh**.
  - Jika HP menara sudah tergores sedikit saja, klik kanan Worker justru membuat Worker berdiri di luar untuk memperbaiki menara—rawan ditembaki musuh.
  - Setiap unit yang masuk menempati satu kursi; kapasitas mengikuti spesifikasi menara.
- **Catatan implementasi**: belum ada sistem garrison, kapasitas kursi, atau Guardian Tower; mekanik repair juga belum ada.

## 25. Pola Peta Darat dan Laut (Referensi & Target)

### 25.1 Empat Pola Utama War Selection

1. **Dominan Daratan (Pangaea / Land Maps)** — sekitar **80–100% daratan**.
   - Semua pemain berada di satu daratan raksasa yang saling terhubung.
   - Air hanya berupa danau kecil atau sungai dangkal yang bisa diseberangi pasukan darat; dipakai untuk menangkap ikan.
2. **Benua dengan Sungai / Selat (Continents / Lakes)** — sekitar **60–70% daratan**.
   - Beberapa daratan besar atau pulau luas dipisahkan selat atau dihubungkan tanah genting sempit.
   - Pertempuran berfokus di darat, tetapi penguasa laut dapat menembaki pesisir dan memotong jalur pasokan ikan.
3. **Kepulauan (Islands / Archipelago)** — sekitar **30–40% daratan**.
   - Setiap pemain/tim mulai di pulau terpisah yang dikelilingi laut dalam; kapal pengangkut dan armada laut wajib dibuat untuk menyerang.
   - Negara maritim seperti Inggris (Dreadnought & Sea Fort) dan Turki (Steam Debarquer) lebih kuat di peta ini.
4. **Peta Dunia Nyata (World Map / Custom Lobby / Battle Royale)** — sekitar **30% daratan dan 70% lautan**.
   - Meniru proporsi geografis bumi, dengan jalur laut antarbenua; dapat menampung hingga **55 pemain**.

### 25.2 Patokan Generator Peta Web (Target)

- Untuk generator peta standar yang seimbang, gunakan **65–75% daratan** dan **25–35% perairan**.
- Perairan sebaiknya berupa danau ikan di pinggir serta lautan pemisah di sisi tertentu—cukup luas untuk pertempuran darat, tetapi tetap strategis untuk perikanan dan serangan kapal.
- **Catatan implementasi**: peta saat ini adalah peta darat kompak dengan satu sungai dan tiga penyeberangan; belum ada kapal, perikanan, atau generator pola darat/laut.

## 26. Temple dan Bangunan Pusat (Referensi & Target)

### 26.1 Aturan Zaman Batu (War Selection)

- **Syarat membangun Temple**: pemain wajib memiliki minimal **4 Hut** terlebih dahulu sebelum ikon Temple (harga **500 kayu**) terbuka.
- **Batas Zaman Batu**: pemain hanya diarahkan membangun **1 Temple** sebagai titik transisi ke Zaman Perunggu (Europe/Asia). Setelah riset selesai, Temple langsung berevolusi menjadi **Elder's House** dan Altar awal hancur otomatis.
- **Bug versi lama**: pada early access 2019 pernah ada celah pemain mendirikan dua Temple sekaligus dan meriset Europe serta Asia bersamaan; pengembang sudah memperbaikinya.

### 26.2 Bangunan Pusat Kedua / Ekspansi

- **Baru terbuka di Zaman Perunggu ke atas**: setelah Temple pertama menjadi Elder's House, pemain dapat membangun **Elder's House** tambahan (atau Town Center di Abad Pertengahan) di lokasi baru, misalnya di dekat tambang besi yang jauh, untuk mempercepat produksi Worker dan menjadi titik setor sumber daya.
- Temple kedua setelah naik zaman berfungsi sebagai cabang bangunan pusat/ekspansi era baru, bukan Temple transisi kedua.
- **Syarat kalah**: pemain belum tereliminasi selama masih memiliki minimal satu bangunan pusat (Elder's House / Town Center / Town Hall) meskipun pusat pertamanya dihancurkan.

### 26.3 Catatan Implementasi Tahap 5

- Syarat **4 Hut** sebelum Temple dan batas **satu Temple** di Zaman Batu belum diterapkan; saat ini Temple dapat dibangun selama kayu cukup.
- Baru ada satu bangunan pusat aktif; belum ada Elder's House/Town Center tambahan, Town Hall, atau aturan kalah berdasarkan sisa salah satu pusat.
- Setelah transisi, pusat kalah/menang saat ini adalah Elder's House tunggal. Aturan multi-pusat dan syarat 4 Hut menjadi target tahap lanjut.
- **Preview dan konstruksi Temple** memakai tapak radius yang sama dengan Temple jadi (6,0 satuan); selama konstruksi hanya tinggi model yang tumbuh, sehingga medan yang terlihat saat menempatkan sama dengan medan yang dipakai saat membangun.

## 27. Perilaku Predator: Territorial Leash dan Aturan Target (Referensi & Target)

**Status**: aturan desain; implementasi prototipe sudah memiliki radius agresi dan leash, tetapi beberapa aturan baru—pengecualian Scout, pemilihan target terdekat, body blocking, dan pengecualian serangan area—belum sepenuhnya diterapkan.

### 27.1 Diam & Deteksi (Idle & Aggro)

- **Stationary Guard**: predator seperti Harimau, Beruang, dan Buaya tidak berkeliaran bebas ke seluruh peta. Mereka berdiam di pos jaga tertentu—biasanya area tambang besi/batu, hutan luar, atau tepi rawa.
- **Menyerang saat didekati**: begitu unit pemain (Worker, pasukan, atau kapal nelayan untuk Buaya) masuk ke **aggro range** predator, predator mengejar dan menggigit target terdekat.
- **Pengecualian Scout**: **Scout/Pathfinder Zaman Batu tidak diserang** oleh predator liar—termasuk Harimau, Beruang, Buaya, Babi Hutan, dan Mammoth—meskipun berjalan tepat di sampingnya.
- Predator tidak memulai serbuan acak ke markas dari jauh; mereka hanya bereaksi terhadap target yang masuk wilayah jaga.

### 27.2 Batas Jarak Kejar (Limited Pursuit / Leash)

- Semua predator memiliki **leash range** pendek. Jika target berhasil keluar dari wilayah jaga, predator berhenti mengejar, berbalik arah, dan kembali ke titik awalnya.
- **Baiting**: pemain dapat memancing Harimau atau Babi Hutan ke arah Bulwark atau kerumunan Worker/pasukan di markas agar predator dibunuh bersama-sama.

### 27.3 Perilaku Khusus Tiap Predator

- **Harimau & Beruang**: sangat agresif jika didekati, gigitan sakit, dan menghasilkan **0 daging** saat mati—murni rintangan peta.
- **Buaya (Alligator)**: hanya berpatroli di perairan dangkal/rawa. Menyerang Worker yang memancing di tepi air maupun **Fishing Boat** yang melintas terlalu dekat. Hasil hanya **150 daging**, terlalu sedikit dibanding risikonya.
- **Babi Hutan & Mammoth**: menyerang unit yang masuk jangkauan agresi, sama seperti Harimau; Scout/Pathfinder tetap dikecualikan. Seluruh Mammoth di peta mati otomatis pada menit ke-12.

### 27.4 Interaksi dengan Pasukan Pemain

- **Tidak ditembaki otomatis oleh senjata area**: bangunan atau pasukan dengan serangan area (splash damage) yang berisiko melukai kawan tidak menembaki predator liar secara otomatis; serangan harus diperintahkan manual.
- **Body blocking**: unit lain dapat digerakkan untuk menghalangi badan predator yang sedang mengejar Worker sekarat, memberi waktu Worker keluar dari leash.

### 27.5 Status Implementasi Saat Ini

- **Sudah ada**: pos jaga dengan pergerakan kecil di sekitar `home`, aggro range, leash, kembali ke `home` saat target lolos, hasil 0 daging untuk Harimau/Beruang, 150 daging untuk Buaya, Boar/Mammoth menyerang saat unit masuk jangkauan, Mammoth mati otomatis di menit 12, mekanik baiting, pemilihan target terdekat, dan pengecualian Scout/Pathfinder.
- **Nilai prototipe saat ini** (dapat disetel): Harimau range 5/leash 10; Beruang 5/9; Buaya 6/8; Babi Hutan 3/9; Mammoth 4/10.
- **Belum sesuai aturan baru**:
  - Belum ada sistem splash damage/friendly fire; menara saat ini menembaki hewan yang mengancam secara otomatis (single-target). Saat splash ditambahkan, predator liar harus dikecualikan dari auto-target.
  - Body blocking baru berupa soft collision antarunit, belum mekanik eksplisit.
  - Pos jaga khusus batu/hutan/rawa belum dipetakan; Harimau/Beruang ditempatkan di dekat tambang besi yang dijaga, Buaya di sungai.

## 28. Farm Eropa dan Gandum (Referensi & Target)

**Status**: referensi/target; implementasi prototipe masih memakai parameter lama dan belum memiliki Sickle, Tractor, batas 5 Worker per petak, drop-off Farm, atau ladang cincin.

### 28.1 Cara Kerja & Biaya

- Farm (Eropa) terbuka di **Zaman Perunggu** dan memunculkan petak gandum di sekeliling bangunan dengan biaya kayu; Worker memanen gandum lalu menyetorkannya.
- **Biaya mendirikan Farm**: **450 Building Materials/Kayu**.
- **Menanam Gandum (Sow Wheat)**: klik Farm lalu klik tombol tanam seharga **250 Kayu** untuk memunculkan lingkaran petak gandum di sekitar Farm.
- **Otomatisasi Tanam Ulang (Auto-Sowing)**: tombol otomatis di menu Farm dapat diaktifkan agar Farm memakai 250 kayu untuk menanam petak baru begitu ladang mulai habis, tanpa klik manual terus-menerus.
- **Titik setor**: Farm sekaligus berfungsi sebagai drop-off pangan, sehingga Worker tidak perlu berjalan ke Warehouse/Elder's House.

### 28.2 Syarat Pekerja & Batas Panen

- **Wajib Worker era Logam ke atas**: Worker sisa Zaman Batu tidak dapat memanen gandum; hanya Worker yang sudah berevolusi ke Zaman Perunggu (Europe/Asia) ke atas yang bisa memanen.
- **Batas per petak**: maksimal **5 populasi Worker (5 Worker)** dapat memanen satu petak gandum yang sama secara bersamaan.
- **Sickle (Zaman Besi)**: riset di dalam Farm seharga **300 Kayu + 100 Besi** untuk meningkatkan kecepatan panen gandum Worker.
- **Tractor (Revolusi Industri)**: diproduksi di Factory, memanen gandum dengan kecepatan **10/detik**, jauh lebih cepat dibanding Worker biasa yang maksimal **2,0/detik**.

### 28.3 Ciri Visual

- **Zaman Perunggu & Besi**: lumbung/podok bundar berdinding kayu dengan atap jerami mengerucut dan spanduk tim di depan.
- **Era Industri (Industrial Farm)**: berubah menjadi gudang kayu beratap pelana modern.
- **Wheat Ring**: cincin petak gandum kuning keemasan yang tumbuh melingkari lumbung, bukan petak kotak.
- **Saat dipanen**: rumpun gandum menyusut dan menghilang satu per satu sampai cincin habis dan siap ditanam ulang.

### 28.4 Status Implementasi Saat Ini

- Farm hanya dapat dibangun oleh Europe di Zaman Perunggu; setelah transisi semua Worker menjadi Zaman Perunggu, sehingga Worker Zaman Batu tidak dapat memanen gandum. Belum ada pemeriksaan eksplisit per unit untuk usia Worker.
- Parameter prototipe saat ini: biaya Farm **160 kayu**, biaya tanam **40 kayu**, hasil **1.000 gandum**, waktu tumbuh **32 detik**, laju panen **1,35/detik**. Auto-sowing sudah ada dan aktif secara default; biaya tanam ulang 40 kayu.
- Belum diterapkan: biaya 450/250, laju 2,0/detik, batas 5 Worker per petak, Sickle, Tractor, Farm sebagai drop-off, dan model lingkaran gandum.
- Model saat ini masih berupa rangka/petak persegi dengan baris gandum; belum ada Industrial Farm.
- Angka di Bagian 28 mengikuti brief terbaru. Tabel harga negara di Bagian 14 adalah referensi lama War Selection dan dapat berbeda.

## 29. Prioritas Target, Stance, dan Interaksi Militer dengan Hewan (Referensi & Target)

**Status**: sistem stance sudah diterapkan; prioritas target terperinci dan auto-retaliasi militer terhadap predator belum sepenuhnya diterapkan.

### 29.1 Prioritas Target Otomatis terhadap Musuh

Saat pasukan berada dalam mode **Aggressive**, unit menyerang musuh yang masuk jarak pandang dengan urutan prioritas:

1. **Pasukan tempur musuh yang sedang menyerang balik.**
2. **Worker musuh yang berada dalam jangkauan.**
3. **Bangunan pertahanan (menara) dan bangunan biasa** seperti rumah atau gudang.

### 29.2 Pengaruh Stance

- **Aggressive (default)**: otomatis menembak dan mengejar musuh yang kabur sampai musuh mati atau keluar jauh dari jangkauan.
- **Defensive / Guard**: hanya mengejar musuh dalam jarak pendek di sekitar titik berdiri, lalu kembali ke posisi semula.
- **Hold Position / Stand Ground**: diam di tempat; hanya menembak musuh yang melintas masuk jarak tembak tanpa mengejar (penting untuk pemanah dan Sniper).
- **Passive / Hold Fire**: tidak menyerang musuh sama sekali meskipun ditembaki, kecuali mendapat perintah serang manual.

### 29.3 Perilaku Militer terhadap Hewan Predator

- **Tidak ditembaki otomatis oleh senjata area**: pasukan atau menara dengan serangan ledakan area yang berisiko *friendly fire* (Catapult, Mortar, Howitzer, Rocket Launcher) tidak menembaki predator liar secara otomatis; pemain harus mengklik kanan hewan tersebut secara manual.
- **Unit serangan tunggal** (Warrior, Archer, Soldier, dsb.) dalam mode Aggressive otomatis menyerang balik jika predator menggigit mereka atau jika mereka melewati jarak agresi predator (Harimau/Beruang, serta predator agresif lain).
- **Prioritas lebih rendah dari pasukan musuh**: jika ada predator liar dan pasukan musuh sekaligus, unit militer mengabaikan hewan liar dan memfokuskan tembakan ke pasukan musuh terlebih dahulu.
- **Tidak memanen daging**: pasukan militer yang membunuh Babi Hutan, Sapi, atau Buaya tidak dapat memotong/mengambil dagingnya. Bangkai tetap di tanah menunggu Worker datang memanen.

### 29.4 Status Implementasi Saat Ini

- **Sudah ada**: keempat stance (Aggressive default, Guard, Hold, Passive) beserta tombol UI dan pengujian perilakunya; unit militer hanya menyerang hewan liar lewat perintah manual; unit militer dapat membunuh hewan tetapi tidak memanen daging—hanya Worker yang dapat memotong bangkai; menara menyerang hewan yang mengancam secara otomatis (single-target).
- **Belum sesuai aturan baru**:
  - Auto-target musuh saat ini memilih target terdekat di antara unit musuh, lalu bangunan; belum membedakan “pasukan yang menyerang balik”, Worker, dan menara/bangunan sesuai urutan prioritas.
  - Unit militer belum otomatis menyerang balik predator yang menggigit atau masuk aggro range; saat ini hanya lewat klik kanan/perintah manual.
  - Sistem splash damage/friendly fire dan unit artileri belum ada di build; aturan “tidak auto-target predator” baru dicatat untuk tahap senjata area.
  - Karena hewan liar belum menjadi target otomatis militer, prioritas “pasukan musuh lebih dulu daripada hewan” belum teruji di build saat ini.

## 30. Poultry Yard Asia dan Unggas (Referensi & Target)

**Status**: referensi/target; implementasi prototipe masih memakai parameter lama dan belum memiliki spawn batch 5 unggas di rally point maupun drop-off kandang.

### 30.1 Biaya & Cara Kerja Dasar

- Poultry Yard adalah sumber makanan utama jalur **Asia**, pengganti Farm gandum milik Eropa, dan terbuka mulai **Zaman Perunggu**.
- **Biaya membangun**: **300 Kayu (Building Materials)**—lebih hemat lahan dan lebih murah dibanding Farm Eropa yang membutuhkan lahan luas.
- **Produksi sekali klik**: setiap pemesanan di Poultry Yard mengeluarkan **5 ekor unggas ternak (Domestic Fowl)** sekaligus ke titik kumpul (rally point) yang ditentukan pemain.
- **Total makanan per batch**: satu kelompok 5 unggas menghasilkan **750 makanan** (**150 daging per ekor**).
- **Otomatisasi (Auto-Breeding)**: tombol ternak otomatis di menu Poultry Yard membuat unggas baru terus diproduksi secara berkala tanpa klik manual. Unggas tidak lagi berkeliaran jauh dari kandang.
- **Titik setor makanan**: Poultry Yard sekaligus berfungsi sebagai gudang penyimpanan; Worker yang memotong daging langsung menyetorkannya ke kandang tanpa berjalan jauh.

### 30.2 Status Implementasi Saat Ini

- Poultry Yard hanya dapat dibangun oleh Asia di Zaman Perunggu; sudah ada tombol otomatis dan tombol “Biakkan” di panelnya.
- Parameter prototipe saat ini: biaya bangunan **150 kayu**, biaya siklus **30 kayu**, hasil **750 makanan**, waktu tumbuh **26 detik**, laju panen **1,45/detik**. Auto-breeding aktif secara default.
- Model saat ini menampilkan enam unggas kecil yang mengelilingi kandang; belum ada spawn 5 unggas di rally point, belum ada populasi unggas hidup yang bisa dibunuh/dipotong satu per satu, dan Poultry Yard belum menjadi drop-off.
- Belum diterapkan: biaya 300 kayu, batch 5 ekor × 150 daging, auto-breeding berbasis batch, dan drop-off kandang.
