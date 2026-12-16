import {Vector2} from 'three'
import {Game,jobs,isUnit,isFeature,isTrainJob,titles} from './game.ts'
import type {Job,Unit,UnitOrder,Selectable,Entity,Building} from './game.ts'
import {blue,N,river,resourceOf,deep,dist,floorY,height,features,templePlots} from './land.ts'
import type {Point} from './land.ts'
import {World} from './world.ts'

type Profile={name:string,speed:number,games:number,wins:number}
const $=(s:string)=>document.querySelector<HTMLElement>(s)!
const home=$('#home'),battle=$('#battle'),panel=$('#panel'),overlay=$('#overlay'),canvas=$('#world'),mini=$('#mini')
let workerIndex=0,scoutIndex=0,explored=false
let previousActions='',previousOrders='',lastMessage='',messageUntil=0
let pickingMove=false
let attackMove=false
let buildKind=''
const buildingKeys=['hut','warehouse','fightpit','stonecutter','temple']
const queueKinds=new Set(['altar','eldersHouse','fightpit','warehouse','stonecutter'])
const queueBuildings=()=>g.selectedBuildings.filter(b=>b.hp>0&&queueKinds.has(b.kind))
const keys=new Set<string>()
let g:Game,world:World,profile:Profile,persist:()=>void
let last=0,uiTime=0
let drag:{start:Vector2,previous:Vector2,button:number,moved:boolean,mode:'pan'|'select'}|undefined
let selectBox:{a:Vector2,b:Vector2}|undefined
type LastClick={time:number,x:number,y:number,kind:string,unit:boolean}
let lastClick:LastClick|undefined
const playing=()=>!battle.hidden&&overlay.hidden
const write=(s:string,v:string|number)=>{
  const el=$(s)
  if(el.textContent!==String(v))el.textContent=String(v)
}
const descriptions:Record<string,string>={
  worker:'Latih Worker untuk pertumbuhan desa',
  scout:'Latih Scout untuk menjelajah',
  shoes:'Tambahkan 20% kecepatan jalan semua Worker',
  hut:'Bangun Hut untuk menambah 3 tempat',
  storage:'Kayu Zaman Perunggu hingga 1,6/dtk'
}
const buildingTask:Record<string,string>={
  hut:'Kapasitas +3',
  warehouse:'Penyimpanan',
  fightpit:'Latihan pasukan',
  stonecutter:'Bengkel batu',
  temple:'Temple'
}
function action(id:string,label:string,icon:string,sub:string,reason='',help=''){
  const image=icon.startsWith('--')?'style="background-image:var('+icon+')"':''
  return `<button data-action="${id}" class="${((id===g.placing)||(id==='move'&&pickingMove)?'active':'')}" title="${reason||help||label}" aria-disabled="${!!reason}"><span class="glyph" ${image}>${image?'':icon}</span>${label}<small>${reason||sub}</small></button>`
}
function lockedAction(id:string,label:string,icon:string,reason:string,help=''){
  return `<button data-action="${id}" disabled title="${help||reason||label}" aria-disabled="true"><span class="glyph">${icon}</span>${label}<small>${reason}</small></button>`
}
function actions(){
  const item=g.selected,s=g.player
  let html=''
  if(!item){
    if(previousActions!==''){
      $('#actions').innerHTML=''
      previousActions=''
    }
    return
  }
  const sameKindBuildings=g.selectedBuildings.length>1&&g.selectedUnits.length===0&&g.selectedBuildings.every(b=>b.kind===g.selectedBuildings[0].kind)
  if(g.selectedUnits.length+g.selectedBuildings.length>1&&!sameKindBuildings){
    html=action('focus','Lihat lokasi','⌖','Pusatkan kamera ke pilihan')
    if(previousActions!==html){
      $('#actions').innerHTML=html
      previousActions=html
    }
    return
  }
  const move=action('move','Bergerak','→',pickingMove?'Klik tujuan':'Pilih lokasi')
  const bJob=(id:string,label:string,icon:string,help='')=>{
    const job=id as Job
    const target=g.selectedBuildings.find(b=>s.supports(job,b))
    const reason=s.reason(job,target)
    const j=(jobs as any)[id]
    const price=[j.food?j.food+' pangan':'',j.wood?j.wood+' kayu':'',j.iron?j.iron+' besi':''].filter(Boolean).join(' + ')||'-'
    const shortcuts=isTrainJob(id)?' · Klik: 1 · Shift/kanan: 5 · Ctrl+kanan: 25':''
    return action(id,label,icon,price+' · '+j.time+' dtk',reason,(help||descriptions[id]||label)+shortcuts)
  }
  const bBuild=(id:string,label:string,icon:string)=>{
    const j=(jobs as any)[id]; const reason=s.reasonBuild(id as any)
    const price=((j.food?j.food+' pangan + ':'')+j.wood+' kayu').replace(/^\+ /,'')
    return action(id,label,icon,price+' · '+j.time+' dtk',reason,descriptions[id]||label)
  }
  if(!isUnit(item) && item.kind==='altar'){
    html+=bJob('worker','Worker','--worker')
    html+=bJob('scout','Scout','--scout')
    html+=bJob('shoes','Fur Shoes','⚡')
  }else if(isUnit(item) && item.kind==='worker'){
    html=bBuild('hut','Hut','--hut')+
      bBuild('warehouse','Warehouse','▣')+
      bBuild('fightpit','Fight Pit','⚔')+
      bBuild('stonecutter','Stonecutter','⛰')+
      bBuild('temple','Temple','🏛')
  }else if(isUnit(item) && item.kind==='scout'){
    html=move+action('explore','Jelajahi','◎','Buka area gelap')+action('stop','Berhenti','■','Tetap di sini')
  }else if(!isUnit(item) && item.kind==='temple' && item.progress>=1){
    if(s.transition){
      const culture=s.transition.culture==='europe'?'Europe':'Asia'
      const left=Math.max(0,Math.ceil(90-s.transition.elapsed))
      html=action('cancelEra','Batalkan '+culture,'↩','Sisa '+left+' dtk · 500 kayu kembali')
    }else if(s.era==='stone'){
      const reason=s.wood<500?'Kurang kayu':''
      html=action('europe','Europe','🌍','500 kayu · 90 dtk',reason,'Riset peradaban Europe')
      html+=action('asia','Asia','🌏','500 kayu · 90 dtk',reason,'Riset peradaban Asia')
    }else html=action('focus','Lihat lokasi','⌖','Pusatkan kamera')
  }else if(!isUnit(item) && item.kind==='eldersHouse'){
    const culture=s.culture==='asia'?'Asia':'Europe'
    html+=bJob('worker','Worker '+culture,'--worker')
    html+=lockedAction('ironAge','Iron Age','⚒','Perlu Barracks/Forge')
    html+=lockedAction('mapping','Mapping','🗺','Belum tersedia')
    html+=bJob('storage','Storage Upgrade','📦')
  }else if(!isUnit(item) && item.kind==='fightpit' && item.progress>=1){
    html+=bJob('warrior','Warrior','⚔')
    html+=bJob('slinger','Slinger','◌')
    html+=bJob('maceman','Maceman','✶')
    html+=bJob('mace','Riset Mace','🔨')
    html+=bJob('leatherShoes','Leather Shoes','🥾')
    html+=bJob('leatherSling','Leather Sling','🎯')
  }else if(!isUnit(item) && item.kind==='warehouse' && item.progress>=1){
    html+=bJob('berry','Berry Comb','🍒')
    html+=bJob('firewood','Firewood Ropes','🪵')
  }else if(!isUnit(item) && item.kind==='stonecutter' && item.progress>=1){
    html+=bJob('boneArmor','Bone Armor','🛡')
    html+=bJob('strength','Strength Training','💪')
    html+=bJob('wickerSling','Wicker Sling','◎')
  }else if(!isUnit(item) && (item as any).progress<1){
    html=action('assist','Bantu bangun','--worker','Panggil Worker')
  }else if(isUnit(item) && ['warrior','slinger','maceman'].includes(item.kind)){
    html=move+action('stop','Berhenti','■','Tetap di sini')
  }else{
    html=action('focus','Lihat lokasi','⌖','Pusatkan kamera')
  }
  if(previousActions!==html){
    $('#actions').innerHTML=html
    previousActions=html
  }
}
function orders(){
  const selected=queueBuildings()
  const rows=selected.flatMap((b,bi)=>(b.queue??[]).map((q,qi)=>({b,bi,q,qi,job:q.job})))
  const signature=rows.length?rows.map(r=>r.bi+':'+r.qi+':'+r.job).join('/'):'none'
  if(signature!==previousOrders||!$('#queue').childElementCount){
    $('#queue').innerHTML=rows.map(({bi,qi,job})=>{
      const title='Klik kiri: batalkan 1 '+jobs[job].name+' · klik kanan/Ctrl+klik: batalkan semua'
      return `<button data-building="${bi}" data-job="${job}" data-active="${qi===0?1:0}" class="${qi===0?'active':''}" title="${title}" aria-label="${title}" style="background-image:var(--${job}, none)">${job==='shoes'?'➟':''}</button>`
    }).join('')||'<small>Antrean kosong</small>'
    previousOrders=signature
  }
  const primary=selected.find(b=>(b.queue?.length??0)>0)||selected[0]
  const head=primary?.queue?.[0]
  const job=head&&jobs[head.job]
  const many=selected.length>1
  const name=primary?(primary.kind==='eldersHouse'?"Elder's House":(titles[primary.kind]||primary.kind)):'Antrean'
  if(head&&job)write('#next',(many?selected.length+' bangunan':name)+' · '+job.name+' · '+Math.ceil(job.time-head.elapsed)+' dtk')
  else write('#next',selected.length?(many?selected.length+' bangunan · siap':name+' · siap'):'Antrean kosong')
  ;($('#progress') as HTMLProgressElement).value=head&&job?Math.min(1,head.elapsed/job.time):0
}
function update(){
  const side=g.player,rate=side.production,item=g.selected
  const units=g.selectedUnits,buildings=g.selectedBuildings
  const total=units.length+buildings.length
  const multiple=total>1
  $('footer').hidden=!item
  const queues=queueBuildings()
  $('#orders').hidden=!(queues.length&&g.selectedUnits.length===0&&queues.length===g.selectedBuildings.length)
  if(side.units.some(u=>u.kind==='scout'&&u.x>river(u.z)+3.5))explored=true
  write('#nation',profile.name)
  const era=side.era==='bronze'?'Zaman Perunggu':'Zaman Batu'
  write('#age',side.transition?era+' · '+(side.transition.culture==='europe'?'Europe':'Asia')+' '+Math.min(100,Math.floor(side.transition.elapsed/90*100))+'%':era)
  write('#focusAltarLabel',side.altar.kind==='eldersHouse'?"Elder's House":'Altar')
  write('#food',Math.floor(side.food))
  write('#wood',Math.floor(side.wood))
  write('#iron',Math.floor(side.iron))
  write('#foodRate','+'+rate.food.toFixed(1)+'/dtk')
  write('#woodRate','+'+rate.wood.toFixed(1)+'/dtk')
  write('#ironRate','+'+rate.iron.toFixed(1)+'/dtk')
  write('#pop',side.active+' / '+side.limit)
  write('#reserved',side.reserved+' dipesan · '+side.available+' bebas')
  write('time',[Math.floor(g.t/60),Math.floor(g.t%60)].map(x=>String(x).padStart(2,'0')).join(':'))
  const idle=side.workers.filter(u=>!u.resource&&!u.site&&!u.target&&!u.path.length&&u.carry<=0).length
  $('#idle').hidden=idle===0
  write('#idle','Worker idle: '+idle)
  write('#entity',!item?'Tidak ada pilihan':multiple
    ?(units.length&&buildings.length?units.length+' Unit · '+buildings.length+' Bangunan Dipilih':units.length?units.length+' Unit Dipilih':buildings.length+' Bangunan Dipilih')
    :(titles[item.kind]||item.kind))
  const feature=item&&isFeature(item)?item:undefined
  $('#health').hidden=!item||(!!feature&&!resourceOf(feature,side.era))
  if(!item){
    $('#portrait').style.backgroundImage='none'
    $('#portrait').textContent=''
  }else if(feature){
    $('#portrait').style.backgroundImage='none'
    $('#portrait').textContent=feature.kind==='berry'?'🫐':feature.kind==='stone'?'🪨':feature.kind==='iron'?'⛏':'🌳'
  }else{
    $('#portrait').textContent=''
    $('#portrait').style.backgroundImage='var(--'+item.kind+')'
  }
  let bar=0,barMax=1
  if(!item){
    bar=0;barMax=1
  }else if(multiple){
    for(const u of units){bar+=u.hp;barMax+=u.max}
    for(const b of buildings){bar+=b.hp;barMax+=b.max}
  }else if(isFeature(item)){bar=item.stock;barMax=item.max}
  else{bar=item.hp;barMax=item.max}
  $('#health div').style.width=Math.max(0,Math.min(100,bar/barMax*100))+'%'
  write('#health span',!item?'':feature&&!multiple?Math.floor(bar)+' / '+barMax+' tersisa':Math.ceil(bar)+' / '+barMax)
  let task='',detail=''
  if(!item){
    task=''
    detail=''
  }else if(multiple){
    const groups:Record<string,number>={}
    for(const u of units)groups[u.kind]=(groups[u.kind]||0)+1
    for(const b of buildings)groups[b.kind]=(groups[b.kind]||0)+1
    task=Object.entries(groups).map(([kind,n])=>n+' '+(titles[kind]||kind)).join(' · ')
    detail=''
  }else if(isUnit(item)){
    const resource=item.resource&&resourceOf(item.resource,side.era)
    const resourceKind=item.resource?.kind
    task=item.site?('Membangun '+titles[item.site.kind]):resource==='food'?'Memetik beri':resource==='wood'?(resourceKind==='stone'?'Menambang batu':'Mengumpulkan kayu'):resource==='iron'?'Menambang besi':item.path.length?'Bergerak':'Siap'
    if(item.path.length&&item.site)task='Menuju '+titles[item.site.kind]
    if(item.path.length&&resource)task=resource==='food'?'Menuju semak beri':resource==='wood'?(resourceKind==='stone'?'Menuju batu':'Menuju pohon'):'Menuju besi'
    const carry = item.kind==='worker' ? ('Muatan: '+Math.floor(item.carry)+'/'+side.carryCap(item)+(item.carryType?(' '+(item.carryType==='food'?'pangan':item.carryType==='iron'?'besi':'kayu')):'')) : ''
    detail=carry||(item.site?Math.floor(item.site.progress*100)+'% selesai':'')
  }else if(item.kind==='altar'){
    task=side.workers.length+' Worker · '+(side.active-side.workers.length)+' Scout'
    detail=side.shoes?'Fur Shoes aktif':''
  }else if(item.kind==='eldersHouse'){
    task=side.culture==='asia'?'Asia':'Europe'
    detail=''
  }else if(isFeature(item)){
    const type=resourceOf(item,side.era)
    if(!type){
      task='Tidak bisa ditambang'
      detail=''
    }else{
      task=item.kind==='berry'?'Pangan':item.kind==='stone'?'Batu':item.kind==='iron'?'Besi':'Kayu'
      detail=item.stock>0?'Sisa '+Math.floor(item.stock)+' / '+item.max:'Habis'
    }
  }else if(item.kind==='bulwark'){
    task='Pertahanan'
    detail=''
  }else{
    if(item.progress<1){
      task='Dibangun · '+Math.floor(100*item.progress)+'%'
      detail=side.workers.some(u=>u.site===item)?'Dikerjakan':'Menunggu Worker'
    }else{
      task=buildingTask[item.kind]||''
      detail=''
    }
  }
  write('#task',task)
  write('#detail',detail)
  for(const [id,label,done] of [
    ['#taskHut','Bangun satu Hut',side.huts>0],
    ['#taskScout','Seberangi sungai dengan Scout',explored],
    ['#taskResearch','Teliti Fur Shoes di Altar',side.shoes]
  ] as const){
    write(id,label)
    $(id).classList.toggle('done',done)
  }
  write('#objective strong',side.huts&&explored&&side.shoes?'Permukiman berkembang':'Permukiman pertama')
  if(g.msg!==lastMessage){
    lastMessage=g.msg
    messageUntil=g.t+3.5
  }
  const message=g.msg&&g.t<messageUntil?g.msg:pickingMove?'Klik tanah untuk bergerak':attackMove?'Klik kiri tujuan · Esc/klik kanan batal':''
  $('#message').hidden=!message
  write('#message',message)
  for(const button of document.querySelectorAll<HTMLElement>('[data-focus]')){
    button.classList.toggle('active',!!item&&button.dataset.focus===item.kind)
  }
  orders()
  actions()
  $('footer').classList.toggle('dense',$('#actions').children.length>=5)
  uiTime=g.t
}
function start(save:Profile,difficulty:number,store:()=>void){
  profile=save
  persist=store
  panel.hidden=home.hidden=overlay.hidden=true
  battle.hidden=false
  g=new Game(difficulty)
  workerIndex=scoutIndex=0
  previousActions=previousOrders=lastMessage=''
  explored=pickingMove=attackMove=false
  keys.clear()
  canvas.classList.remove('drag')
  update()
  try{
    world??=new World()
    world.reset()
    world.render(g)
    last=performance.now()
  }catch(error){
    console.error(error)
    overlay.hidden=false
    $('article').innerHTML='<h1>Dunia 3D belum bisa dibuka</h1><p>Gunakan browser dengan WebGL 2 dan aktifkan akselerasi grafis.</p><button id="back">Menu utama</button>'
    $('#back').onclick=leave
  }
}
Object.assign(window,{start})
Object.assign(window,{__frontier:{get game(){return g},get world(){return world},height,features,templePlots}})
function leave(){
  home.hidden=false
  overlay.hidden=battle.hidden=true
  keys.clear()
}
function dialog(title:string,text:string){
  keys.clear()
  drag=undefined
  overlay.hidden=false
  $('article').innerHTML=`<h1>${title}</h1><p>${text}</p><div class="row"><button id="back">Menu utama</button><button class="gold" id="resume">${g.result?'Main lagi':'Lanjutkan'}</button></div>`
  $('#back').onclick=leave
  $('#resume').onclick=()=>{
    if(g.result)start(profile,g.difficulty,persist)
    else overlay.hidden=true
  }
}
function pause(){
  dialog('Jeda','Perluas desa, teliti Fur Shoes dan jelajahi seberang sungai. Kembali ke menu akan mengakhiri simulasi ini.')
}
$('#help').onclick=()=>dialog('Kontrol dunia 3D',`
  <strong>Kamera</strong><br>WASD, tombol arah, atau seret dengan klik kanan/tengah untuk menggeser kamera. Gulir untuk zoom. Klik atau seret minimap untuk berpindah. Klik kanan minimap untuk mengirim unit. Spasi kembali ke desa.<br><br>
  <strong>Unit</strong><br>Klik kiri untuk memilih; klik area kosong untuk membatalkan. Klik dua kali untuk memilih semua jenis yang sama di layar. Seret klik kiri untuk seleksi banyak (unit diutamakan di atas bangunan). Klik kanan untuk bergerak, mengumpulkan, menyerang, atau menyetor resource ke bangunan. Tahan Shift saat klik kanan untuk antrean titik. Tekan Q lalu klik kiri untuk serang-gerak; Esc atau klik kanan membatalkan. R memilih Scout, E memilih Worker.<br><br>
  <strong>Desa</strong><br>F memilih Altar. Bangun dari panel Worker; pilih beberapa Worker agar pembangunan lebih cepat. Tahan Shift saat menempatkan bangunan untuk antrean beberapa bangunan. Pilih Altar atau Fight Pit lalu klik kanan untuk rally point. Batu tidak bisa ditambang di Zaman Batu.`)
$('#pause').onclick=pause
$('#plus').onclick=()=>world.zoom(.8)
$('#minus').onclick=()=>world.zoom(1.25)
$('#return').onclick=()=>world.center(blue)
function focus(kind:string){
  const s=g.player
  const group=s.units.filter(u=>u.kind===kind)
  const target=kind==='altar'?s.altar:group[(kind==='worker'?workerIndex++:scoutIndex++)%group.length]
  pickingMove=false
  attackMove=false
  if(target){
    g.select(target)
    const p=world.screen(target,0)
    if(p.x<220||p.x>1440||p.z<170||p.z>730)world.center(target)
  }else g.msg='Unit belum tersedia'
  update()
}
$('#shortcuts').onclick=e=>{
  const kind=(e.target as HTMLElement).closest('button')?.dataset.focus
  if(kind)focus(kind)
}
function queueTarget(btn:HTMLElement){
  const building=queueBuildings()[Number(btn.dataset.building||0)]
  const job=btn.dataset.job as Job|undefined
  return building&&job?{building,job}:undefined
}
$('#queue').onclick=e=>{
  const btn=(e.target as HTMLElement).closest('button')
  if(!btn)return
  const target=queueTarget(btn)
  if(!target)return
  const {building,job}=target
  const removed=e.ctrlKey?g.player.cancelAll(building,job):g.player.cancelLast(building,job)
  if(removed)g.msg=removed+' '+jobs[job].name+' dibatalkan'
  else if(btn.dataset.active==='1')g.msg=isTrainJob(job)?'Sedang dilatih':'Sedang diteliti'
  else g.msg='Antrean kosong'
  update()
}
$('#queue').oncontextmenu=e=>{
  const btn=(e.target as HTMLElement).closest('button')
  if(!btn)return
  e.preventDefault()
  const target=queueTarget(btn)
  if(!target)return
  const {building,job}=target
  const removed=g.player.cancelAll(building,job)
  g.msg=removed?removed+' '+jobs[job].name+' dibatalkan':(btn.dataset.active==='1'?(isTrainJob(job)?'Sedang dilatih':'Sedang diteliti'):'Antrean kosong')
  update()
}
function explore(u:Unit){
  for(const r of [18,28,42,58,80,105]){
    for(let i=0;i<32;i++){
      const a=Math.PI*i/16
      const p={x:u.x+r*Math.cos(a),z:u.z+r*Math.sin(a)}
      if(Math.min(p.x,p.z,N-p.x,N-p.z)<3||deep(p.x,p.z))continue
      if(!g.sight[Math.floor(p.z*2)*N*2+Math.floor(p.x*2)]&&g.move(u,p)){
        world.mark(p,g.t)
        return
      }
    }
  }
  g.msg='Tidak ada tujuan baru dalam jangkauan'
}
function command(id:string,count=1){
  const u=g.selected,s=g.player
  g.msg=''
  pickingMove=false
  attackMove=false
  if(!u){update();return}
  if(id==='focus')world.center(u)
  if(id==='europe'||id==='asia'){
    if(isUnit(u)||u.kind!=='temple'||u.progress<1){g.msg='Pilih Temple';update();return}
    if(s.era!=='stone'){g.msg='Sudah Zaman Perunggu';update();return}
    if(s.transition){g.msg='Riset sedang berjalan';update();return}
    if(s.wood<500){g.msg='Kurang kayu';update();return}
    s.startEra(id,u)
    g.msg='Riset '+(id==='europe'?'Europe':'Asia')+' dimulai'
    update();return
  }
  if(id==='cancelEra'){
    if(s.cancelEra())g.msg='Riset dibatalkan · 500 kayu kembali'
    update();return
  }
  const buildIds=['hut','warehouse','fightpit','stonecutter','temple']
  const allJobs=['worker','scout','warrior','slinger','maceman','shoes','berry','firewood','mace','leatherShoes','leatherSling','boneArmor','strength','wickerSling','storage']
  if((u.kind==='altar'||u.kind==='fightpit'||u.kind==='warehouse'||u.kind==='stonecutter'||u.kind==='eldersHouse') && allJobs.includes(id)){
    const job=id as Job
    const targets=g.selectedBuildings.filter(b=>s.supports(job,b))
    if(!targets.length) g.msg=s.reason(job)||'Tidak tersedia di bangunan ini'
    else{
      const {added,reason}=s.enqueueMany(job,count,targets)
      const friendly=reason==='Perlu Hut'?'Kapasitas penuh — pilih Worker lalu bangun Hut':reason
      if(added<count)g.msg=(added?added+' '+jobs[job].name+' ditambahkan · ':'')+friendly
      else if(count>1)g.msg=added+' '+jobs[job].name+' ditambahkan'
    }
  }else if(buildIds.includes(id) && u.kind==='worker'){
    if(g.placing===id) cancelBuild()
    else { const r=s.reasonBuild(id as any); if(r) g.msg=r; else g.placing=id as any }
  }else{
    g.placing=''
    if(isUnit(u) && u.kind==='scout'){
      if(id==='move') pickingMove=true
      if(id==='explore') explore(u)
      if(id==='stop') g.stop(u)
    }
    if(id==='assist' && !isUnit(u) && (u as any).progress<1){
      const b=u as any
      const candidates=s.workers.filter(w=>!w.site).sort((a,c)=>dist(b,a)-dist(b,c))
      if(!candidates.some(w=>g.resume(w,b))) g.msg='Tidak ada Worker yang dapat membantu'
    }
  }
  update()
}
function cancelBuild(){g.placing='';g.msg='Pembangunan dibatalkan'}
function queueOrder(unit:Unit,order:UnitOrder){
  ;(unit.orders??=[]).push(order)
}
function queueMove(unit:Unit,to:Point){
  if(!(unit.orders&&unit.orders.length)&&!unit.path.length)g.stop(unit)
  queueOrder(unit,{type:'move',to:{x:to.x,z:to.z}})
}
$('#actions').onclick=e=>{
  const button=(e.target as HTMLElement).closest('button')
  if(!button||button.hasAttribute('disabled'))return
  const id=button.dataset.action
  if(!id)return
  if(isTrainJob(id))command(id,e.shiftKey?5:1)
  else command(id)
}
$('#actions').oncontextmenu=e=>{
  const button=(e.target as HTMLElement).closest('button')
  if(!button)return
  e.preventDefault()
  const id=button.dataset.action
  if(id&&isTrainJob(id)&&!button.hasAttribute('disabled'))command(id,e.ctrlKey?25:5)
}
const ndc=(e:MouseEvent,el=canvas)=>{
  const r=el.getBoundingClientRect()
  return new Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)
}
function locate(e:PointerEvent){
  const v=ndc(e,mini)
  world.center({x:(1+v.x)*N/2,z:(1-v.y)*N/2})
}
mini.oncontextmenu=e=>e.preventDefault()
mini.onpointerdown=e=>{
  if(e.button===2){
    if(g.placing)cancelBuild()
    else{
      const v=ndc(e,mini)
      const p={x:(1+v.x)*N/2,z:(1-v.y)*N/2}
      pickingMove=false
      if(g.order(p))world.mark(p,g.t)
    }
    update()
    return
  }
  mini.setPointerCapture(e.pointerId)
  locate(e)
}
mini.onpointermove=e=>{if(mini.hasPointerCapture(e.pointerId))locate(e)}
canvas.onwheel=e=>{
  e.preventDefault()
  if(playing())world.zoom(Math.exp(Math.sign(e.deltaY)*.125),ndc(e))
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
  if(!playing())return
  const v=ndc(e)
  const mode = e.button===0 ? 'select' : 'pan'
  drag={start:v,previous:v,button:e.button,moved:false,mode}
  canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
  if(!playing())return
  const p=ndc(e)
  world.pointer=p
  if(g.placing)g.msg=''
  if(!drag)return
  if(p.distanceTo(drag.start)>.009)drag.moved=true
  if(drag.moved){
    if(drag.mode==='pan'){
      canvas.classList.add('drag')
      world.pan((drag.previous.x-p.x)*world.width/2,(p.y-drag.previous.y)*world.width*941/3344)
      drag.previous=p
    }else{
      selectBox={a:drag.start.clone(),b:p.clone()}
    }
  }
}
canvas.onpointerleave=()=>{if(world)world.pointer=undefined; selectBox=undefined}
canvas.onpointercancel=()=>{drag=undefined;selectBox=undefined;canvas.classList.remove('drag')}
canvas.onpointerup=e=>{
  const click=drag
  const box=selectBox
  drag=undefined
  selectBox=undefined
  canvas.classList.remove('drag')
  if(!click||!playing()||click.button===1)return
  const p=ndc(e)
  world.pointer=p
  const to=world.ground(p)
  const target=world.pick(g,p)
  const resource = world.resource(g,p)
  const u=g.selected

  // Left-drag selection box
  if(click.button===0 && click.mode==='select' && click.moved && box){
    const minX=Math.min(box.a.x,box.b.x), maxX=Math.max(box.a.x,box.b.x)
    const minY=Math.min(box.a.y,box.b.y), maxY=Math.max(box.a.y,box.b.y)
    const inBox=(s:{x:number,z:number})=>{
      const nx=s.x/836-1, ny=1-s.z/470.5
      return nx>=minX&&nx<=maxX&&ny>=minY&&ny<=maxY
    }
    const pickedUnits=g.player.units.filter((unit:any)=>{
      if(unit.dead) return false
      const s=world.screen(unit, floorY(unit.x,unit.z)+.92)
      return inBox(s)
    })
    const pickedBuildings=g.player.buildings.filter((b:any)=>b.hp>0&&inBox(world.screen(b,1)))
    if(pickedUnits.length)g.selectGroup(pickedUnits as any,[])
    else if(pickedBuildings.length)g.selectGroup([],pickedBuildings as any)
    else g.clearSelection()
    lastClick=undefined
    pickingMove=false
    attackMove=false
    update()
    return
  }

  if(click.moved) { lastClick=undefined; update(); return }

  if(attackMove&&click.button===0&&!g.placing){
    attackMove=false
    lastClick=undefined
    if(to){
      const pickedUnits=g.selectedUnits.length?g.selectedUnits:(u&&isUnit(u)?[u as Unit]:[])
      let any=false
      for(const unit of pickedUnits){
        unit.orders=undefined
        if(g.attackMoveOrder(unit as any,to))any=true
      }
      if(any)world.mark(to,g.t)
    }
    pickingMove=false
    update()
    return
  }

  if(g.placing){
    // Placement: left click confirms, right click cancels.
    lastClick=undefined
    if(click.button===2)cancelBuild()
    else if(click.button===0&&to){
      const workers=(g.selectedUnits.length?g.selectedUnits:(u&&isUnit(u)?[u as Unit]:[])).filter(unit=>unit.kind==='worker')
      if(!workers.length)g.msg='Pilih Worker'
      else if(e.shiftKey){
        const kind=g.placing
        const b=g.placeBuild(workers[0] as any,to,kind as any)
        if(b){
          for(const worker of workers){
            if(!(worker.orders&&worker.orders.length)&&!(worker.site&&worker.site.progress<1))g.stop(worker)
            ;(worker.orders??=[]).push({type:'build',building:b})
          }
          g.placing=kind
          world.mark(to,g.t)
        }
      }else{
        for(const worker of workers)worker.orders=undefined
        if(g.build(workers[0] as any,to,g.placing as any)){
          const building=g.player.buildings.at(-1)
          if(building)for(const worker of workers.slice(1))g.resume(worker as any,building)
        }
      }
    }else if(click.button===0) g.msg='Di luar wilayah'
  }else if(click.button===0){
    // Left click selects unit/building/resource.
    if(target){
      const unit=isUnit(target)
      const now=performance.now()
      const double=lastClick&&lastClick.kind===target.kind&&lastClick.unit===unit&&now-lastClick.time<400&&Math.hypot(e.clientX-lastClick.x,e.clientY-lastClick.y)<16
      const ctrlGroup=e.ctrlKey&&!(target as any).red
      if(double||ctrlGroup){
        if(!(target as any).red){
          if(unit){
            const group=g.player.units.filter(v=>!v.dead&&v.kind===target.kind&&world.onScreen(v,floorY(v.x,v.z)+.92))
            g.selectGroup(group as any,[])
          }else{
            const group=g.player.buildings.filter(b=>b.hp>0&&b.kind===target.kind&&world.onScreen(b,height(b.x,b.z)+1))
            g.selectGroup([],group as any)
          }
        }
        lastClick=undefined
      }else{
        g.select(target as any)
        lastClick={time:now,x:e.clientX,y:e.clientY,kind:target.kind,unit}
      }
    }else if(resource){
      g.select(resource as any)
      lastClick=undefined
    }else{
      g.clearSelection()
      lastClick=undefined
    }
  }else if(click.button===2){
    lastClick=undefined
    if(attackMove){ attackMove=false; g.msg=''; pickingMove=false; update(); return }
    const selectedUnits=g.selectedUnits.length?g.selectedUnits:(u&&isUnit(u)?[u as Unit]:[])
    const workers=selectedUnits.filter(unit=>unit.kind==='worker')
    const targetEntity=target&&!('stock' in target)?target as Entity:undefined
    const ownBuilding=targetEntity&&!targetEntity.red&&'progress' in targetEntity?targetEntity as Building:undefined
    const shift=e.shiftKey
    const rallyBuilding=g.selectedBuildings.length===1?g.selectedBuildings[0]:undefined
    if(rallyBuilding&&!rallyBuilding.red&&(rallyBuilding.kind==='altar'||rallyBuilding.kind==='fightpit')&&(resource||to)){
      const point=resource||to!
      if(g.setRally(rallyBuilding,point,resource))world.mark(point,g.t)
    }else if(targetEntity&&targetEntity.red){
      const attackers=selectedUnits.filter(unit=>g.canFight(unit))
      if(attackers.length){
        if(shift){
          for(const unit of attackers)queueOrder(unit,{type:'attack',target:targetEntity})
          world.mark(targetEntity,g.t)
        }else{
          let any=false
          for(const unit of attackers){ unit.orders=undefined; if(g.attack(unit,targetEntity))any=true }
          if(any)world.mark(targetEntity,g.t)
        }
      }
    }else if(ownBuilding&&ownBuilding.progress<1&&workers.length){
      if(shift){
        for(const worker of workers)queueOrder(worker,{type:'build',building:ownBuilding})
      }else{
        let any=false
        for(const worker of workers){ worker.orders=undefined; if(g.resume(worker,ownBuilding))any=true }
        g.msg=any?'Konstruksi dilanjutkan':'Lokasi tidak terjangkau'
      }
    }else if(ownBuilding&&ownBuilding.progress>=1&&workers.some(unit=>unit.carry>0)){
      const carriers=workers.filter(unit=>unit.carry>0)
      if(shift){
        for(const worker of carriers)queueOrder(worker,{type:'deliver',building:ownBuilding})
        world.mark(ownBuilding,g.t)
      }else{
        let any=false
        for(const worker of carriers){ worker.orders=undefined; if(g.deliver(worker,ownBuilding))any=true }
        if(any)world.mark(ownBuilding,g.t)
        else g.msg='Tidak terjangkau'
      }
    }else if(to&&selectedUnits.length){
      if(resource){
        const type=resourceOf(resource,g.player.era)
        if(type&&workers.length){
          if(shift){
            for(const worker of workers)queueOrder(worker,{type:'gather',resource})
            world.mark(resource,g.t)
          }else{
            let any=false
            for(const worker of workers){ worker.orders=undefined; if(g.gather(worker,resource))any=true }
            g.msg=any?'':'Sumber daya tidak terjangkau'
          }
        }else if(!type&&workers.length){
          g.msg='Tidak bisa ditambang'
        }else{
          let moved=false
          for(const unit of selectedUnits){
            if(shift)queueMove(unit,to)
            else{ unit.orders=undefined; if(g.orderFrom(unit,to))moved=true }
          }
          if(moved)world.mark(to,g.t)
        }
      }else{
        let moved=false
        for(const unit of selectedUnits){
          if(shift)queueMove(unit,to)
          else{ unit.orders=undefined; if(g.orderFrom(unit,to))moved=true }
        }
        if(moved) world.mark(to,g.t)
      }
    }
  }
  pickingMove=false
  update()
}
window.addEventListener('resize',()=>world?.resize())
window.addEventListener('blur',()=>keys.clear())
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing()&&world)pause()})
window.addEventListener('keydown',e=>{
  if(e.code==='Escape'&&!e.repeat){
    if(battle.hidden)panel.hidden=true
    else if(!g.result&&world){
      if(!overlay.hidden)overlay.hidden=true
      else if(g.placing){cancelBuild();update()}
      else if(pickingMove){pickingMove=false;update()}
      else if(attackMove){attackMove=false;g.msg='';update()}
      else pause()
    }
    return
  }
  if(!playing())return
  keys.add(e.code)
  if(e.code==='Space'){e.preventDefault();world.center(blue)}
  if(e.repeat)return
  if(e.code==='KeyQ'){
    if(g.selectedUnits.length){ attackMove=true; pickingMove=false; g.placing=''; g.msg=''; update() }
  }
  if(e.code==='KeyE')focus('worker')
  if(e.code==='KeyF')focus('altar')
  if(e.code==='KeyR')focus('scout')
  if(e.code==='KeyH'&&g.selected?.kind==='worker')command('hut')
  if(/^Digit[1-3]$/.test(e.code)){
    const button=$('#actions').children[Number(e.code.at(-1))-1] as HTMLElement|undefined
    button?.click()
  }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
const down=(key:string,arrow:string)=>Number(keys.has('Key'+key)||keys.has('Arrow'+arrow))
function frame(now:number){
  requestAnimationFrame(frame)
  const elapsed=Math.max(0,Math.min(.25,(now-last)/1000))
  last=now
  if(!playing()||!world)return
  const step=elapsed*world.width*.54
  const dx=down('D','Right')-down('A','Left'),dy=down('S','Down')-down('W','Up')
  if(dx||dy)world.pan(dx*step,dy*step)
  let dt=elapsed*profile.speed
  while(dt>0){
    const slice=Math.min(dt,1/30)
    g.tick(slice)
    dt-=slice
  }
  world.render(g,selectBox)
  if(g.t-uiTime>.12)update()
  if(g.result){
    profile.games++
    const win=g.player.altar.hp>0
    if(win)profile.wins++
    persist()
    dialog(win?'Kemenangan':'Kekalahan',g.result)
  }
}
requestAnimationFrame(frame)
