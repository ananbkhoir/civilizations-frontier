const $=s=>document.querySelector(s),home=$('#home'),battle=$('#battle'),panel=$('#panel'),overlay=$('#overlay')
onresize=()=>document.documentElement.style.setProperty('--s',Math.min(innerWidth/1672,innerHeight/941))
onresize()
const save={name:'Kim',wins:0,games:0,speed:1,...JSON.parse(localStorage.frontier||'{}')}
// A legacy lobby selection must never change opening resources or stats.
delete save.civ
let difficulty=1
function persist(){
 localStorage.frontier=JSON.stringify(save)
 $('#user').innerHTML='<span class="avatar"></span><span></span>'
 $('#user span:last-child').textContent=save.name+' · Lv. '+(1+save.wins)
 $('#news').innerHTML='<small>ENSIKLOPEDIA</small><br>Dari batu ke industri<br><small>Telusuri tujuh zaman　›</small>'
}
persist()
function show(title,body){
 panel.hidden=false
 panel.innerHTML='<button class="close" onclick="panel.hidden=true">×</button><h1>'+title+'</h1>'+body
}
function setup(){
 show('Pertandingan cepat',`<div class="hero"><h2>Lembah Sungai</h2><p>Mulai dari Zaman Batu. Perluas desa, buka jalur penyeberangan, dan temukan permukiman lain.</p></div>
 <label>Simulasi 1 vs 1<select aria-label="Kesulitan AI" onchange="difficulty=+this.value">${['Mudah','Normal','Sulit'].map((d,i)=>'<option value="'+i+'" '+(i===difficulty?'selected':'')+'>AI · '+d+'</option>').join('')}</select></label>
 <label>Permukiman awal<span>1 Altar　·　1 Bulwark　·　10 Worker　·　1 Scout</span></label>
 <label>Stok setelah 2 pesanan Worker<span>70 pangan　·　80 kayu</span></label>
 <p class="note">Tahap 2.5 mencakup pembangunan desa dan eksplorasi. Era lanjutan serta perekrutan prajurit belum tersedia.</p>
 <button class="wide gold" onclick="start(save,difficulty,persist)">Mulai pertandingan　›</button>`)
}
function tree(n=0){
 const entries=[
  ['Zaman Batu','Semua pemain memulai dengan kondisi yang sama. Gunakan Scout untuk membuka peta, kumpulkan bahan dan bangun Hut.'],
  ['Zaman Perunggu','Riset di Temple menentukan budaya Eropa atau Asia. Kedua jalur membuka Palisade dan Gate.'],
  ['Zaman Besi','Kembangkan teknologi untuk mempersiapkan pilihan wilayah di akhir zaman.'],
  ['Abad Pertengahan Awal','Budaya Eropa dan Asia masing-masing bercabang ke wilayah Barat dan Timur. Stone Wall mulai tersedia.'],
  ['Abad Pertengahan Akhir','Persiapkan peralihan ke industri. Pilihan negara akan mengikuti cabang wilayahmu.'],
  ['Revolusi Industri I','Pilih negara yang terbuka, seperti Britania, Rusia, Turki, atau China. Abstract Country menjadi alternatif umum.'],
  ['Revolusi Industri II','Industri mencapai tahap lanjutan. Arsitektur, teknologi, dan unit mengikuti jalur yang telah ditempuh.']
 ]
 show('Pohon Peradaban',`<p>Ensiklopedia • Pilihan budaya dan negara berlangsung di dalam pertandingan saat zamannya tercapai.</p>
 <div class="epochs">${entries.map(([name],i)=>`<button class="${i===n?'active':''}" onclick="tree(${i})"><small>${['I','II','III','IV','V','VI','VII'][i]}</small>${name}</button>`).join('')}</div>
 <div class="entry"><small>${n===0?'TERSEDIA':'RENCANA PENGEMBANGAN'}</small><h2>${entries[n][0]}</h2><p>${entries[n][1]}</p></div>`)
}
function guide(){
 show('Panduan desa',`<h3>01　Perluas permukiman</h3><p>Lima Worker menuju pohon, lima lainnya menuju semak beri. Dua tempat terakhir sudah dipesan di Altar. Tekan E untuk memilih Worker, lalu H dan klik lahan hijau. Setiap Hut yang selesai menambah tiga tempat.</p>
 <h3>02　Atur produksi</h3><p>Klik Worker lalu pohon atau beri untuk mengganti tugas. Klik Altar untuk memesan Worker, Scout atau riset Fur Shoes. Klik pesanan untuk membatalkan dan mendapatkan kembali biayanya.</p>
 <h3>03　Jelajahi lembah</h3><p>Tekan Q untuk memilih Scout. Klik tanah atau klik kanan minimap untuk bergerak. Air toska dapat dilalui. Geser kamera dengan WASD atau seret mouse, gulir untuk zoom, dan tekan Spasi untuk kembali ke Altar.</p>
 <button class="gold wide" onclick="setup()">Siapkan pertandingan</button>`)
}
function profile(){
 show('Profil',`<label>Nama komandan<input maxlength="14"></label><p>${save.games} pertandingan selesai · ${save.wins} kemenangan</p><button class="gold" onclick="save.name=$('input').value.trim()||'Kim';persist();panel.hidden=true">Simpan</button>`)
 $('input').value=save.name
}
function settings(){
 show('Pengaturan','<label>Kecepatan simulasi<select onchange="save.speed=+this.value;persist()"><option>0.5</option><option>1</option><option>1.5</option><option>2</option></select></label><p>Pengaturan dan profil tersimpan di browser ini.</p>')
 $('select').value=save.speed
}
