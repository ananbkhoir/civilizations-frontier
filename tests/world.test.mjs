import test from 'node:test'
import assert from 'node:assert/strict'
import {Game,jobs,V,treeLinger,radius,templeRadius} from '../src/game.ts'
import {blue,red,fords,shallows,deep,river,route,dist,terrain,index,features,camps,local,resourceOf,templePlots} from '../src/land.ts'

function step(g,seconds){
  for(let i=0;i<Math.round(seconds*30);i++)g.tick(1/30)
}
const clearQueues=(side)=>side.buildings.forEach(b=>{b.queue=[]})
function opening(side){
  return {
    resources:[side.food,side.wood],
    population:[side.active,side.reserved,side.limit,side.available],
    structures:side.buildings.map(b=>[b.kind,b.hp,b.progress]),
    queue:(side.altar.queue??[]).map(q=>[q.job,q.elapsed]),
    shoes:side.shoes,
    scouts:side.units.filter(u=>u.kind==='scout').length,
    wood:side.workers.filter(w=>resourceOf(w.resource)==='wood').length,
    food:side.workers.filter(w=>resourceOf(w.resource)==='food').length
  }
}
const expected={
  resources:[70,80],population:[11,2,13,0],
  structures:[['altar',900,1],['bulwark',480,1]],
  queue:[['worker',0],['worker',0]],shoes:false,scouts:1,wood:5,food:5
}
test('00:00 sama untuk pemain dan AI di semua kesulitan',()=>{
  assert(!features.some(f=>['hut','grain'].includes(f.kind)))
  for(const difficulty of [0,1,2]){
    const g=new Game(difficulty)
    assert.equal(g.t,0)
    for(const s of g.sides){
      assert.deepEqual(opening(s),expected)
      assert(s.workers.every(u=>u.path.length&&features.includes(u.resource)))
      assert.equal(s.workers.length,10)
      assert(!s.enqueue('worker'))
      assert(!s.enqueue('scout'))
    }
    assert.equal(g.selected,g.player.scout)
    step(g,5)
    assert.deepEqual(opening(g.ai),opening(g.player))
  }
})

test('produksi berasal dari aktivitas di lokasi, pemindahan tugas menghentikan penghasilan lama',()=>{
  const g=new Game(),s=g.player
  assert.deepEqual(s.production,{food:0,wood:0,iron:0})
  step(g,3)
  assert.deepEqual(s.production,{food:5,wood:4,iron:0})
  const u=s.workers[5]
  assert(u.working&&u.walk>0)
  g.select(u)
  assert(g.order({x:35,z:66}))
  assert.deepEqual(s.production,{food:4,wood:4,iron:0})
  // Tahap 3: produksi kini lewat carry -> setor, jadi stok tidak langsung bertambah tiap detik.
  const start=[s.food,s.wood]
  step(g,1)
  assert.deepEqual(s.production,{food:4,wood:4,iron:0})
  assert(s.food-start[0]<=4)
  assert(s.wood-start[1]<=4)
  assert(g.gather(u,camps[0].wood[0]))
  step(g,8)
  assert(u.working||u.carry>0)
  assert.deepEqual(s.production,{food:4,wood:4.8,iron:0})
  assert(!g.gather(s.scout,camps[0].food[1]))
})

test('antrean Altar mencadangkan satu slot per unit, pembatalan mengembalikan biaya',()=>{
  const g=new Game(),s=g.player
  const total=()=>[s.active,s.reserved,s.available]
  step(g,11)
  assert.deepEqual(total(),[11,2,0])
  const before=s.food
  assert.equal(s.cancelLast(s.altar,'worker'),1)
  assert.equal(s.food,before+jobs.worker.food)
  assert.deepEqual(total(),[11,1,1])
  step(g,1)
  assert.deepEqual(total(),[12,0,1])
  assert(s.enqueue('scout'))
  assert(!s.enqueue('worker'))
  step(g,14)
  assert.deepEqual(total(),[12,1,0])
  step(g,1)
  assert.deepEqual(total(),[13,0,0])
  assert.equal(s.units.filter(u=>u.kind==='scout').length,2)
  assert.equal(s.altar.queue.length,0)
})

test('Fur Shoes hanya dari antrean Altar, berlaku setelah selesai, tanpa slot dan tanpa bonus Scout',()=>{
  const g=new Game(),s=g.player
  const w=s.workers[0],before=s.speed(w),scoutSpeed=s.speed(s.scout)
  assert(s.enqueue('shoes'))
  assert.equal(s.wood,20)
  assert(!s.enqueue('shoes'))
  assert.equal(s.reserved,2)
  step(g,41)
  assert(!s.shoes)
  assert.equal(s.speed(w),before)
  step(g,1)
  assert(s.shoes)
  assert.equal(s.speed(w),before*1.2)
  assert.equal(s.speed(s.scout),scoutSpeed)
  assert(!s.enqueue('shoes'))
  assert.equal(s.reserved,0)
})

test('Hut perlu pekerja, lokasi sah dan waktu. Fondasi mengubah rute. Kapasitas hanya naik sekali',()=>{
  const g=new Game(),s=g.player,u=s.workers[0]
  step(g,3)
  const initial=s.wood,p={x:40,z:69}
  for(const bad of [blue,red,{x:river(56),z:56},camps[0].wood[0],s.scout,{x:-4,z:4}]){
    assert(!g.build(u,bad))
    assert.equal(s.wood,initial)
  }
  assert(!g.build(s.scout,p))
  assert(g.move(s.scout,p))
  assert(g.build(u,p))
  const hut=s.buildings.at(-1)
  assert.equal(s.wood,initial-jobs.hut.wood)
  assert(g.grid[index(p.x,p.z)])
  assert(!s.scout.path.some(v=>g.grid[index(v.x,v.z)]))
  assert(!g.build(s.workers[1],p))
  assert.equal(s.limit,13)
  step(g,9)
  assert(hut.progress>0&&hut.progress<1)
  const progress=hut.progress
  g.stop(u)
  step(g,6)
  assert.equal(hut.progress,progress)
  assert(g.resume(s.workers[3],hut))
  step(g,18)
  assert.equal(hut.progress,1)
  assert.equal(s.limit,16)
  assert(!g.resume(u,hut))
  assert.equal(s.active,13)
  assert(s.enqueue('worker'))
  assert.equal(s.available,2)
})

test('setiap penyeberangan alami bisa dilewati, jalur unit menghindari air dalam',()=>{
  for(const z of fords){
    const x=river(z)
    const path=route(terrain,{x:x-7,z},{x:x+7,z})
    assert(path.some(p=>shallows(p.x,p.z)&&Math.abs(p.z-z)<2.45))
    assert(!path.some(p=>deep(p.x,p.z)))
  }
  const g=new Game()
  assert(!g.order({x:river(45),z:45}))
  for(const u of [g.player.scout,g.player.workers[1]]){
    assert(g.move(u,{x:61,z:56}))
    let wading=false
    for(let i=0;i<600;i++){
      g.tick(1/30)
      assert(!deep(u.x,u.z))
      wading||=shallows(u.x,u.z)
    }
    assert(wading)
    assert(dist(u,{x:61,z:56})<1)
  }
})

test('kabut menyimpan medan lama dan menyembunyikan lawan setelah Scout pergi',()=>{
  const g=new Game(),u=g.player.scout
  const explored=()=>g.sight[2*red.z*V+2*red.x]
  assert.equal(explored(),0)
  assert(!g.visible(red))
  Object.assign(u,local(red,-5,0))
  g.reveal()
  assert(g.visible(red))
  Object.assign(u,local(blue,5,1))
  g.reveal()
  assert(!g.visible(red))
  assert(explored()>0&&explored()<128)
})
test('Bulwark kedua sisi aktif dengan dampak yang sama, tanpa bonus kesulitan',()=>{
  for(const level of [0,1,2]){
    const g=new Game(level)
    Object.assign(g.player.scout,local(red,5,-1))
    Object.assign(g.ai.scout,local(blue,5,-1))
    step(g,1)
    for(const s of g.sides)assert(Math.abs(s.scout.hp-91)<1e-6)
    assert(g.stones.length>0,'Bulwark harus melempar batu ke unit dalam areanya')
    step(g,11)
    for(const s of g.sides){
      assert.equal(s.scout,undefined)
      assert.equal(s.available,1)
    }
    assert.equal(g.selected,g.player.altar)
  }
})
test('AI menggunakan biaya dan waktu produksi, tidak ada gelombang atau unit gratis',()=>{
  const g=new Game(2),ai=g.ai
  let trained=0,built=0
  const trainJobs=new Set(['worker','scout','warrior','slinger','maceman'])
  for(let i=0;i<30*180;i++){
    const before=ai.active,count=ai.buildings.length
    const wood=ai.wood,food=ai.food,issued=new Set(ai.queued)
    const ready=ai.queued.filter(q=>trainJobs.has(q.job)&&q.elapsed+1/30>=jobs[q.job].time-1e-6)
    g.tick(1/30)
    const spawned=ai.active-before
    if(spawned>0){
      assert(ready.length>=spawned,'Unit AI muncul sebelum waktunya')
      trained+=spawned
    }
    if(ai.buildings.length>count){
      assert(wood-ai.wood>39)
      built++
    }
    if(ai.queued.some(q=>q.job==='worker'&&!issued.has(q)))assert(food-ai.food>34)
    assert(ai.available>=0)
    assert(ai.units.every(u=>u.kind==='worker'||u.kind==='scout'))
  }
  assert(trained>2&&built>=1&&ai.shoes)
})
test('kehancuran Altar mengakhiri simulasi kedua sisi dan mulai ulang bersih',()=>{
  for(const enemy of [false,true]){
    const g=new Game()
    step(g,35)
    const side=enemy?g.ai:g.player
    side.altar.hp=0
    g.tick(.03)
    assert.equal(g.result,enemy?'Altar lawan telah jatuh.':'Altar desamu telah jatuh.')
    const end=g.t
    g.tick(1)
    assert.equal(g.t,end)
    for(const fresh of new Game().sides)assert.deepEqual(opening(fresh),expected)
  }
})


// Tahap 3 — OpenCode (Big Pickle), bukan ChatGPT.
function findSpot(g,u,kind){
  const s=u.red?g.ai:g.player
  for(let r=5;r<=14;r++)for(const [dx,dz] of [[r,0],[0,r],[-r,0],[0,-r],[r,r],[r,-r],[-r,r],[-r,-r]]){
    const p={x:s.altar.x+dx,z:s.altar.z+dz}
    if(!g.placement(p,u,kind)) return p
  }
  return undefined
}
function finish(g,u,b,seconds=40){
  const p={x:b.x,z:b.z}
  if(!g.move(u,p,2.6)) return false
  for(let i=0;i<seconds*30 && b.progress<1;i++) g.tick(1/30)
  return b.progress>=1
}

test('T3: simpanan sumber daya terbatas dan habis saat dipanen',()=>{
  const g=new Game(),s=g.player
  const f=camps[0].wood[0]
  const start=f.max
  const u=s.workers[0]
  g.stop(u)
  u.x=f.x; u.z=f.z+1; u.goal={x:u.x,z:u.z}; u.path=[]
  g.gather(u,f)
  for(let i=0;i<6000 && f.stock>0;i++) g.tick(1/30)
  assert.equal(f.stock,0)
  assert(start>0)
})

test('T3: carry-cap dan setor ke drop-off menambah stok tanpa kehilangan',()=>{
  const g=new Game(),s=g.player
  const u=s.workers[0], f=camps[0].food[0]
  g.stop(u)
  u.x=f.x; u.z=f.z+0.5; u.goal={x:u.x,z:u.z}; u.path=[]
  assert(g.gather(u,f))
  const before=s.food
  let sawCarry=false
  for(let i=0;i<900 && s.food<=before;i++){
    g.tick(1/30)
    if(u.carry>0) sawCarry=true
  }
  assert(sawCarry)
  assert(s.food>before)
  assert(u.carry<s.carryCap(u))
})

test('T3: bangunan butuh biaya, waktu, dan Worker di lokasi',()=>{
  const g=new Game(),s=g.player
  const u=s.workers[0]
  const wood0=s.wood
  const spot=findSpot(g,u,'hut')
  assert(spot)
  assert(g.build(u,spot,'hut'))
  assert.equal(s.wood,wood0-jobs.hut.wood)
  const hut=s.buildings.find(b=>b.kind==='hut')
  assert(hut && hut.progress<1)
  const done=finish(g,u,hut)
  if(!done){
    const helper=s.workers.find(w=>w!==u)
    if(helper) g.resume(helper,hut)
    for(let i=0;i<1200 && hut.progress<1;i++) g.tick(1/30)
  }
  assert.equal(hut.progress,1)
})

test('T3: riset terikat bangunan, prasyarat unit, dan efek setelah selesai',()=>{
  const g=new Game(),s=g.player
  assert(s.reason('mace').startsWith('Perlu'))
  assert(s.reason('slinger').startsWith('Perlu'))
  assert(!s.enqueue('slinger'))
  s.wood=10000; s.food=10000
  assert(!s.enqueue('mace'))
  // Fokus tes: aturan riset. Bangunan selesai disuntik agar tidak bergantung lokasi peta.
  const pit={kind:'fightpit',x:s.altar.x+7,z:s.altar.z+7,hp:520,max:520,red:false,progress:1}
  s.buildings.push(pit)
  assert(s.hasBuilding('fightpit'))
  clearQueues(s)
  assert(s.enqueue('mace'))
  for(let i=0;i<1200 && !s.mace;i++) g.tick(1/30)
  assert.equal(s.mace,true)
  // Pastikan ada kapasitas agar satu-satunya penghalang maceman bukan lagi prasyarat riset.
  clearQueues(s)
  s.buildings.push({kind:'hut',x:s.altar.x-7,z:s.altar.z+7,hp:180,max:180,red:false,progress:1})
  assert(!s.reason('maceman').includes('Mace'))
  assert.equal(s.reason('maceman'),'')
  assert(s.enqueue('maceman'))
})

test('T3: militer menyerang dan Altar hancur menentukan menang/kalah',()=>{
  const g=new Game()
  const attacker=g.spawn(g.player,'warrior',{x:g.ai.altar.x-3,z:g.ai.altar.z})
  const hp0=g.ai.altar.hp
  assert(g.attack(attacker,g.ai.altar))
  for(let i=0;i<300;i++) g.tick(1/30)
  assert(g.ai.altar.hp<hp0)
  g.ai.altar.hp=1
  for(let i=0;i<60 && !g.result;i++) g.tick(1/30)
  assert(g.result.includes('lawan'))
})

test('Pemilihan: sumber daya bisa dipilih dan kotak seleksi menampung unit serta bangunan',()=>{
  const g=new Game(),s=g.player
  const f=camps[0].food[0]
  g.select(f)
  assert.equal(g.selected,f)
  assert.equal(g.selectedUnits.length,0)
  assert.equal(g.selectedBuildings.length,0)
  const [u1,u2]=s.workers
  assert(g.selectUnits([u1,u2]))
  assert.deepEqual(g.selectedUnits,[u1,u2])
  assert.equal(g.selectedBuildings.length,0)
  assert.equal(g.selected,u1)
  assert(g.selectGroup([u1,u2],[s.altar]))
  assert.deepEqual(g.selectedUnits,[u1,u2])
  assert.deepEqual(g.selectedBuildings,[s.altar])
  assert.equal(g.selected,u1)
  assert.match(g.msg,/unit.*bangunan dipilih/)
  assert(g.selectGroup([],[s.altar]))
  assert.equal(g.selected,s.altar)
  assert.equal(g.selectedUnits.length,0)
  assert.equal(g.msg,'1 bangunan dipilih')
  assert.equal(g.selectGroup([g.ai.scout],[g.ai.altar]),false)
  assert.equal(g.selected,s.altar)
})

test('Sumber daya habis: semak/batu hilang seketika, pohon tumbang lalu hilang dan lahannya bebas',()=>{
  const g=new Game(),s=g.player
  const berry=camps[0].food[0]
  berry.stock=0
  g.tick(1/30)
  assert.equal(berry.gone,true)
  assert.equal(g.grid[index(berry.x,berry.z)],0)
  const stone=features.find(f=>f.kind==='stone'&&dist(f,blue)<20)
  assert.equal(resourceOf(stone),undefined)
  assert.equal(g.gather(s.workers[0],stone),false)
  stone.stock=0
  g.tick(1/30)
  assert.equal(stone.gone,true)
  const tree=camps[0].wood[0]
  const u=s.workers[0]
  g.stop(u)
  u.x=tree.x; u.z=tree.z+1; u.goal={x:u.x,z:u.z}; u.path=[]
  tree.stock=2
  assert(g.gather(u,tree))
  for(let i=0;i<300&&tree.stock===2;i++)g.tick(1/30)
  assert(tree.stock>0)
  assert.notEqual(tree.felled,true)
  for(let i=0;i<600&&tree.stock>0;i++)g.tick(1/30)
  assert.equal(tree.stock,0)
  assert.equal(tree.felled,true)
  assert.equal(tree.gone,false)
  assert.equal(g.grid[index(tree.x,tree.z)],1)
  for(let i=0;i<Math.ceil((treeLinger+.3)*30);i++)g.tick(1/30)
  assert.equal(tree.gone,true)
  assert.equal(g.grid[index(tree.x,tree.z)],0)
})

test('Rally point: Worker baru langsung ke resource dan pasukan baru berkumpul di titik',()=>{
  const g=new Game(),s=g.player
  const used=new Set(s.workers.map(w=>w.resource).filter(Boolean))
  const target=features.filter(f=>['oak','pine','cherry'].includes(f.kind)&&f.stock>0&&!f.gone&&!used.has(f)&&g.visible(f))
    .sort((a,b)=>dist(a,s.altar)-dist(b,s.altar))[0]
  assert(target,'Tidak ada pohon target rally')
  assert(g.setRally(s.altar,target,target))
  assert.equal(s.altar.rally.resource,target)
  s.altar.queue=[{job:'worker',elapsed:12}]
  const before=s.units.length
  g.train(s,0)
  assert.equal(s.units.length,before+1)
  const worker=s.units[s.units.length-1]
  assert.equal(worker.kind,'worker')
  assert.equal(worker.resource,target)
  const pit={kind:'fightpit',x:s.altar.x+8,z:s.altar.z+8,hp:520,max:520,red:false,progress:1}
  pit.queue=[]
  s.buildings.push(pit)
  const ground={x:s.altar.x+6,z:s.altar.z}
  assert(g.setRally(pit,ground))
  pit.queue=[{job:'warrior',elapsed:16}]
  g.train(s,0)
  const warrior=s.units[s.units.length-1]
  assert.equal(warrior.kind,'warrior')
  assert(warrior.path.length>0||dist(warrior,ground)<2)
})

test('Unit tidak bertumpuk saat berada di titik yang sama',()=>{
  const g=new Game(),s=g.player
  const spot={x:s.altar.x+8,z:s.altar.z}
  const a=g.spawn(s,'worker',spot)
  const b=g.spawn(s,'worker',spot)
  for(let i=0;i<60;i++)g.tick(1/30)
  assert(dist(a,b)>.6,'Dua unit masih bertumpuk: jarak '+dist(a,b))
})

test('Q serang-gerak menyerang musuh di jalur lalu melanjutkan tujuan',()=>{
  const g=new Game(),s=g.player
  const a=g.spawn(s,'warrior',{x:s.altar.x+8,z:s.altar.z+6})
  const b=g.spawn(g.ai,'worker',{x:s.altar.x+11,z:s.altar.z+6})
  Object.assign(a,{x:s.altar.x+8,z:s.altar.z+6,path:[],goal:{x:s.altar.x+8,z:s.altar.z+6}})
  Object.assign(b,{x:s.altar.x+11,z:s.altar.z+6,path:[],goal:{x:s.altar.x+11,z:s.altar.z+6}})
  const dest={x:s.altar.x+14,z:s.altar.z+6}
  assert(g.attackMoveOrder(a,dest))
  assert(a.attackMove)
  g.tick(1/30)
  assert.equal(a.target,b)
  assert(a.attackMove)
})

test('Antrean Shift: unit menjalankan beberapa titik secara berurutan',()=>{
  const g=new Game(),s=g.player,u=s.workers[0]
  g.stop(u)
  let p1,p2
  for(const [dx,dz] of [[4,0],[0,4],[-4,0],[0,-4],[6,3],[3,6],[-6,3],[3,-6]]){
    const p={x:u.x+dx,z:u.z+dz}
    if(!p1&&g.move(u,p)){p1={...p};g.stop(u)}
    else if(p1&&!p2&&g.move(u,p)){p2={...p};g.stop(u);break}
    else g.stop(u)
  }
  assert(p1&&p2,'Titik antrean tidak ditemukan')
  u.orders=[{type:'move',to:p1},{type:'move',to:p2}]
  let passedP1=false
  for(let i=0;i<1200&&u.orders.length;i++){
    g.tick(1/30)
    if(!u.orders.length)passedP1=dist(u,p1)<2.5
  }
  assert(passedP1,'Unit tidak melewati titik pertama sebelum titik kedua')
  for(let i=0;i<1200&&dist(u,p2)>2;i++)g.tick(1/30)
  assert(dist(u,p2)<2,'Unit tidak sampai ke titik kedua')
})

test('Beberapa Worker mempercepat pembangunan',()=>{
  const g=new Game(),s=g.player
  const b={kind:'hut',x:s.altar.x+8,z:s.altar.z+4,hp:180,max:180,red:false,progress:0}
  s.buildings.push(b)
  const workers=s.workers.slice(0,2)
  for(const u of workers){
    g.stop(u); u.x=b.x; u.z=b.z+2; u.goal={x:u.x,z:u.z}; u.path=[]; u.site=b
  }
  const before=b.progress
  g.tick(1/30)
  assert(Math.abs(b.progress-before-2*(1/30)/jobs.hut.time)<1e-9)
})

test('Worker menyetor resource ke bangunan yang diklik kanan',()=>{
  const g=new Game(),s=g.player,u=s.workers[0]
  const warehouse={kind:'warehouse',x:s.altar.x+10,z:s.altar.z+2,hp:420,max:420,red:false,progress:1}
  s.buildings.push(warehouse)
  g.stop(u); u.carry=5; u.carryType='wood'
  const before=s.wood
  assert(g.deliver(u,warehouse))
  for(let i=0;i<900&&u.carry>0;i++)g.tick(1/30)
  assert.equal(u.carry,0)
  assert(s.wood>=before+5)
  assert(dist(u,warehouse)<6)
})

test('T3: semua riset Zaman Batu memberi efek setelah selesai',()=>{
  const g=new Game(),s=g.player
  const worker=g.spawn(s,'worker',{x:s.altar.x+8,z:s.altar.z+8})
  const warrior=g.spawn(s,'warrior',{x:s.altar.x+8,z:s.altar.z+8})
  const slinger=g.spawn(s,'slinger',{x:s.altar.x+8,z:s.altar.z+8})
  const maceman=g.spawn(s,'maceman',{x:s.altar.x+8,z:s.altar.z+8})
  const workerSpeed=s.speed(worker),warriorSpeed=s.speed(warrior)
  s.shoes=true; s.leatherShoes=true
  assert(Math.abs(s.speed(worker)-workerSpeed*1.2)<1e-9)
  assert(Math.abs(s.speed(warrior)-warriorSpeed*1.12)<1e-9)
  assert.equal(s.gatherRate('food'),1)
  assert.equal(s.gatherRate('wood'),.8)
  s.berry=true; s.firewood=true
  assert(Math.abs(s.gatherRate('food')-1.18)<1e-9)
  assert(Math.abs(s.gatherRate('wood')-.8*1.18)<1e-9)
  assert.equal(s.attackDelay(slinger),1.2)
  s.leatherSling=true
  assert.equal(s.attackDelay(slinger),1)
  assert.equal(s.attackDamage(warrior),10)
  assert.equal(s.attackDamage(slinger),7)
  assert.equal(s.attackDamage(maceman),14)
  s.strength=true; s.wickerSling=true
  assert(Math.abs(s.attackDamage(warrior)-11.5)<1e-9)
  assert(Math.abs(s.attackDamage(maceman)-16.1)<1e-9)
  assert(Math.abs(s.attackDamage(slinger)-8.05)<1e-9)
  const before=warrior.hp
  g.damageUnit(warrior,10)
  assert.equal(before-warrior.hp,10)
  s.boneArmor=true
  const armored=warrior.hp
  g.damageUnit(warrior,10)
  assert(Math.abs(armored-warrior.hp-8.5)<1e-9)
})

test('T4: Temple menjadi Elder\'s House, riset bisa dibatalkan, produksi tetap berjalan',()=>{
  const g=new Game(),s=g.player,u=s.workers[0]
  s.wood=2000; s.food=2000
  const plot=templePlots[0],oldAltar=s.altar
  assert.equal(g.placement(plot,u,'temple'),'')
  assert(g.build(u,plot,'temple'))
  const temple=s.buildings.find(b=>b.kind==='temple')
  assert(temple)
  temple.progress=1
  assert.equal(radius.temple,templeRadius)
  assert.equal(radius.eldersHouse,radius.temple)
  assert(Math.abs(templeRadius-1.88*3.2)<1e-9)
  g.select(oldAltar)
  assert(s.startEra('europe',temple))
  assert.equal(s.wood,1000)
  assert(s.transition)
  assert(s.cancelEra())
  assert.equal(s.wood,1500)
  assert(!s.transition)
  s.altar.queue=[{job:'worker',elapsed:12}]
  const units=s.units.length
  assert(s.startEra('europe',temple))
  g.tick(1/30)
  assert(s.units.length>units)
  assert(s.transition)
  for(let i=0;i<92*30;i++)g.tick(1/30)
  assert.equal(s.era,'bronze')
  assert.equal(s.culture,'europe')
  assert.equal(temple.kind,'eldersHouse')
  assert.equal(temple.culture,'europe')
  assert.equal(s.altar,temple)
  assert.equal(oldAltar.hp,0)
  assert(!s.buildings.includes(oldAltar))
  assert.equal(g.selected,temple)
  assert.equal(s.cancelEra(),false)
  temple.hp=0
  g.tick(1/30)
  assert(g.result.includes("Elder's House"))
})

test('T4: laju kayu per era, batu terbuka di Perunggu, dan deposit besi 10.000',()=>{
  const g=new Game(),s=g.player
  assert.equal(s.gatherRate('wood'),.8)
  s.era='bronze'
  assert.equal(s.gatherRate('wood'),1.2)
  s.firewood=true
  assert.equal(s.gatherRate('wood'),1.6)
  s.firewood=false; s.storage=true
  assert.equal(s.gatherRate('wood'),1.6)
  const stone=features.find(f=>f.kind==='stone')
  const iron=features.find(f=>f.kind==='iron')
  assert(iron)
  assert.equal(iron.max,10000)
  assert.equal(features.filter(f=>f.kind==='iron').length,6)
  assert.equal(resourceOf(stone,'stone'),undefined)
  assert.equal(resourceOf(stone,'bronze'),'wood')
  assert.equal(resourceOf(iron,'stone'),undefined)
  assert.equal(resourceOf(iron,'bronze'),'iron')
  assert.equal(s.gatherNodeRate(stone),1.2)
  s.storage=false
  assert.equal(s.gatherNodeRate(stone),1)
  assert.equal(s.gatherNodeRate(iron),.7)
})

test('T4: Worker Zaman Perunggu dapat menambang besi dan menyetornya',()=>{
  const g=new Game(),s=g.player
  s.era='bronze'
  const iron=features.filter(f=>f.kind==='iron').sort((a,b)=>dist(a,s.altar)-dist(b,s.altar))[0]
  let ok=false
  for(const w of s.workers.slice(0,5)){
    g.stop(w)
    if(g.gather(w,iron)){ok=true;break}
  }
  assert(ok,'Worker tidak bisa menambang besi')
  for(let i=0;i<3000&&s.iron<=0;i++)g.tick(1/30)
  assert(s.iron>0)
  assert(iron.stock<iron.max)
})

test('T4: AI menjalankan transisi Zaman Perunggu dengan aturan yang sama',()=>{
  const g=new Game(1),s=g.ai
  s.wood=2000; s.food=2000
  const plot=templePlots[1]
  assert(g.build(s.workers[0],plot,'temple'))
  const temple=s.buildings.find(b=>b.kind==='temple')
  temple.progress=1
  g.nextDecision=0
  g.tick(1/30)
  assert(s.transition)
  assert.equal(s.era,'stone')
  assert(s.transition.culture==='europe'||s.transition.culture==='asia')
  s.transition.elapsed=89.99
  for(let i=0;i<3;i++)g.tick(1/30)
  assert.equal(s.era,'bronze')
  assert.equal(s.altar.kind,'eldersHouse')
  assert.equal(s.altar,temple)
})

test('T4: Storage/Gathering Upgrade di Elder\'s House memakai besi dan menaikkan laju kayu',()=>{
  const g=new Game(),s=g.player
  clearQueues(s)
  s.era='bronze'
  const elder={kind:'eldersHouse',x:s.altar.x,z:s.altar.z,hp:700,max:700,red:false,progress:1}
  s.buildings.push(elder)
  s.iron=40; s.wood=200
  assert(s.enqueue('storage'))
  assert.equal(s.iron,0)
  assert.equal(s.wood,120)
  for(let i=0;i<26*30&&!s.storage;i++)g.tick(1/30)
  assert.equal(s.storage,true)
  assert.equal(s.gatherRate('wood'),1.6)
})

test('T5: antrean per bangunan berjalan paralel, reserved gabungan, dan pembatalan per jenis',()=>{
  const g=new Game(),s=g.player
  clearQueues(s)
  s.food=5000; s.wood=5000
  const pit1={kind:'fightpit',x:s.altar.x+8,z:s.altar.z+8,hp:520,max:520,red:false,progress:1,queue:[]}
  const pit2={kind:'fightpit',x:s.altar.x-8,z:s.altar.z+8,hp:520,max:520,red:false,progress:1,queue:[]}
  const hut1={kind:'hut',x:s.altar.x+8,z:s.altar.z-8,hp:180,max:180,red:false,progress:1,queue:[]}
  const hut2={kind:'hut',x:s.altar.x-8,z:s.altar.z-8,hp:180,max:180,red:false,progress:1,queue:[]}
  s.buildings.push(pit1,pit2,hut1,hut2)
  const result=s.enqueueMany('warrior',5,[pit1,pit2])
  assert.equal(result.added,5)
  assert.deepEqual(pit1.queue.map(q=>q.job),['warrior','warrior','warrior'])
  assert.deepEqual(pit2.queue.map(q=>q.job),['warrior','warrior'])
  assert.equal(s.reserved,5)
  const food=s.food
  assert.equal(s.cancelLast(pit1,'warrior'),1)
  assert.equal(s.food,food+jobs.warrior.food)
  assert.equal(pit1.queue.length,2)
  assert.equal(s.cancelAll(pit1,'warrior'),1)
  assert.equal(pit1.queue.length,1)
  assert.equal(s.cancelAll(pit2,'warrior'),1)
  assert.equal(pit2.queue.length,1)
  assert.equal(s.reserved,2)
  assert.equal(s.cancel(pit1,0),false)
  assert.equal(s.cancelLast(pit1,'warrior'),0)
  pit1.queue[0].elapsed=15.99
  pit2.queue[0].elapsed=15.99
  const before=s.units.length
  g.train(s,0.02)
  assert.equal(s.units.length,before+2)
  assert.equal(pit1.queue.length,0)
  assert.equal(pit2.queue.length,0)
  assert.equal(s.reserved,0)
})

test('T5: batch berhenti saat pangan tidak cukup tanpa membuat stok negatif',()=>{
  const g=new Game(),s=g.player
  clearQueues(s)
  const pit={kind:'fightpit',x:s.altar.x+8,z:s.altar.z+8,hp:520,max:520,red:false,progress:1,queue:[]}
  const hut1={kind:'hut',x:s.altar.x+8,z:s.altar.z-8,hp:180,max:180,red:false,progress:1,queue:[]}
  const hut2={kind:'hut',x:s.altar.x-8,z:s.altar.z-8,hp:180,max:180,red:false,progress:1,queue:[]}
  s.buildings.push(pit,hut1,hut2)
  s.food=120
  const result=s.enqueueMany('warrior',5,[pit])
  assert.equal(result.added,2)
  assert.equal(result.reason,'Kurang pangan')
  assert.equal(pit.queue.length,2)
  assert.equal(s.food,30)
  assert(s.food>=0)
})

test('T5: antrean perintah gather, attack, deliver, dan pembersihan oleh klik kanan biasa',()=>{
  const g=new Game(),s=g.player
  clearQueues(s)
  const used=new Set(s.workers.map(w=>w.resource))
  const targets=features.filter(f=>f.kind!=='stone'&&f.kind!=='iron'&&f.stock>0&&!f.gone&&g.visible(f)&&!used.has(f))
    .sort((a,b)=>dist(a,s.altar)-dist(b,s.altar)).slice(0,2)
  assert.equal(targets.length,2)
  const [first,second]=targets
  first.stock=1; second.stock=100
  const worker=s.workers[0]
  g.stop(worker); worker.orders=[{type:'gather',resource:first},{type:'gather',resource:second}]
  g.nextOrder(worker)
  assert.equal(worker.resource,first)
  for(let i=0;i<30*60&&worker.resource!==second;i++)g.tick(1/30)
  assert.equal(worker.resource,second)
  // Antrean serang berpindah target setelah target pertama hancur.
  const foe1=g.spawn(g.ai,'worker',{x:s.altar.x+15,z:s.altar.z})
  const foe2=g.spawn(g.ai,'worker',{x:s.altar.x+17,z:s.altar.z})
  foe1.hp=5; foe2.hp=5
  const soldier=g.spawn(g.player,'warrior',{x:s.altar.x+11,z:s.altar.z})
  soldier.orders=[{type:'attack',target:foe1},{type:'attack',target:foe2}]
  g.nextOrder(soldier)
  assert.equal(soldier.target,foe1)
  for(let i=0;i<30*20&&soldier.target!==foe2;i++)g.tick(1/30)
  assert.equal(soldier.target,foe2)
  // Antrean deliver: Worker membawa pangan lalu menyetor ke Altar.
  const carrier=s.workers[1]
  g.stop(carrier); carrier.carry=5; carrier.carryType='food'
  carrier.orders=[{type:'deliver',building:s.altar}]
  g.nextOrder(carrier)
  assert.equal(carrier.depositTarget,s.altar)
  for(let i=0;i<30*20&&(carrier.orders.length||carrier.carry>0);i++)g.tick(1/30)
  assert.equal(carrier.carry,0)
  assert.equal(carrier.orders.length,0)
  // Klik kanan biasa menghapus antrean sebelum menjalankan perintah baru.
  soldier.orders=[{type:'move',to:{x:s.altar.x+30,z:s.altar.z}}]
  assert(g.orderFrom(soldier,{x:s.altar.x+1,z:s.altar.z+5}))
  assert.equal(soldier.orders,undefined)
})

test('T5: riset yang sedang berjalan tetap dapat dibatalkan dari antrean bangunan',()=>{
  const g=new Game(),s=g.player
  clearQueues(s)
  assert(s.enqueue('shoes'))
  assert.equal(s.wood,20)
  assert.equal(s.cancelLast(s.altar,'shoes'),1)
  assert.equal(s.wood,80)
  assert.equal(s.altar.queue.length,0)
})
