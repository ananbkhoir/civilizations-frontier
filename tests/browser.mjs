import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
const page=await browser.newPage({viewport:{width:1338,height:753}})
page.setDefaultTimeout(48000)
const errors=[]
page.on('pageerror',err=>{console.log('ERROR',err.message);errors.push(err)})
page.on('console',msg=>{if(msg.type()==='error'){console.error(msg.text());errors.push(msg.text())}})
const shot=async name=>page.screenshot({path:'test-results/'+name+'.png',timeout:30000})
try{
  await page.goto(new URL(process.env.FRONTIER_HTML||'../index.html',import.meta.url).href)
  await page.evaluate(()=>localStorage.frontier=JSON.stringify({name:'Raka',wins:4,games:6,civ:0,speed:1}))
  await page.reload()
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.frontier).civ),undefined)
  await page.locator('nav button').nth(1).click()
  await page.locator('.epochs button').last().click()
  assert.equal(await page.locator('.entry h2').innerText(),'Revolusi Industri II')
  await shot('ensiklopedia')
  await page.locator('nav button').first().click()
  assert.equal(await page.locator('#panel select').count(),1)
  assert.match(await page.locator('#panel').innerText(),/70 pangan/)
  await shot('lobi')
  await page.getByText('Mulai pertandingan').click()
  const read=id=>page.locator('#'+id).innerText()
  const expectText=async(id,value)=>{console.log(id,value);await page.locator('#'+id).filter({hasText:value}).waitFor({timeout:id==='detail'?60000:id==='pop'?50000:14000})}
  const action=key=>page.locator('[data-action="'+key+'"]').click()
  const emptyPoints=async n=>page.evaluate(n=>{
    const {game,world}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const out=[]
    for(let y=r.top+r.height*.26;y<r.top+r.height*.72&&out.length<n;y+=18){
      for(let x=r.left+r.width*.18;x<r.left+r.width*.82&&out.length<n;x+=18){
        const ndc={x:(x-r.left)/r.width*2-1,y:1-(y-r.top)/r.height*2}
        if(world.pick(game,ndc)||world.resource(game,ndc))continue
        const to=world.ground(ndc)
        if(!to||!game.visible(to))continue
        if(game.player.buildings.some(b=>Math.hypot(b.x-to.x,b.z-to.z)<5))continue
        if(out.some(p=>Math.hypot(p.x-x,p.y-y)<60))continue
        out.push({x,y})
      }
    }
    return out
  },n)
  const buildSpots=()=>page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const u=game.selectedUnits.find(u=>u.kind==='worker')
    if(!u)return []
    const found=[]
    for(let a=0;a<Math.PI*2;a+=.3){
      for(let d=7;d<20;d+=2){
        const p={x:game.player.altar.x+Math.cos(a)*d,z:game.player.altar.z+Math.sin(a)*d}
        if(game.placement(p,u,'hut')!=='')continue
        if(game.player.units.some(unit=>!unit.dead&&Math.hypot(unit.x-p.x,unit.z-p.z)<6))continue
        if(found.some(q=>Math.hypot(q.p.x-p.x,q.p.z-p.z)<6))continue
        const s=world.screen(p,height(p.x,p.z))
        const x=r.left+s.x/1672*r.width,y=r.top+s.z/941*r.height
        if(x<290||x>r.right-220||y<180||y>r.bottom-210)continue
        const top=document.elementFromPoint(x,y)
        if(top&&top.id!=='world'&&top.id!=='labels')continue
        found.push({p,x,y})
        if(found.length===2)return found
      }
    }
    return found
  })
  assert.equal(await read('entity'),'Scout')
  assert.equal(await read('nation'),'Raka')
  assert.equal(await read('age'),'Zaman Batu')
  assert.equal(await read('pop'),'11 / 13')
  assert.equal(await page.evaluate(()=>window.__frontier.game.player.altar.queue.length),2)
  await expectText('foodRate','+5.0')
  await expectText('woodRate','+4.0')
  await shot('desa')
  await page.mouse.click(628,331)
  await expectText('entity','Altar')
  assert.equal(await page.locator('#queue button').count(),2)
  await shot('altar')
  assert(await page.locator('[data-action=worker]').isDisabled())
  await page.keyboard.press('1')
  await expectText('message','Kapasitas penuh')
  await page.locator('#queue button').last().click()
  await expectText('reserved','1 bebas')
  await action('worker')
  await expectText('reserved','0 bebas')
  await page.mouse.click(868,255)
  await expectText('entity','Bulwark')
  await page.keyboard.press('e')
  await expectText('entity','Worker')
  assert.equal(await page.locator('#orders').isVisible(),false,'Panel produksi Altar tidak boleh tampil saat Worker dipilih')
  // Klik kiri sumber daya menampilkan jenis dan sisa stoknya.
  const feature=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const f=game.player.workers.map(w=>w.resource).find(f=>f&&f.stock>0&&game.visible(f))
    const s=world.screen(f,height(f.x,f.z)+(f.kind==='berry'?.62:2.25)*f.size)
    const r=document.querySelector('#world').getBoundingClientRect()
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height,kind:f.kind}
  })
  const featureTitle={oak:'Pohon Oak',pine:'Pohon Pinus',cherry:'Pohon Ceri',stone:'Batu',berry:'Semak Beri'}[feature.kind]
  await page.mouse.click(feature.x,feature.y)
  await expectText('entity',featureTitle)
  await expectText('detail','Sisa ')
  await expectText('health','tersisa')
  await shot('sumber-daya')
  // Kotak seleksi juga melingkupi bangunan, tetapi unit harus diprioritaskan.
  const selectionBox=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const units=game.player.units.filter(u=>!u.dead).map(u=>{
      const s=world.screen(u,height(u.x,u.z)+.92)
      return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
    })
    const buildings=game.player.buildings.filter(b=>b.hp>0).map(b=>{
      const s=world.screen(b,height(b.x,b.z)+1)
      return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
    })
    const pts=[...units,...buildings]
    return {
      from:{x:Math.max(240,Math.min(...pts.map(p=>p.x))-22),y:Math.max(215,Math.min(...pts.map(p=>p.y))-22)},
      to:{x:Math.min(r.right-30,Math.max(...pts.map(p=>p.x))+22),y:Math.min(r.bottom-190,Math.max(...pts.map(p=>p.y))+22)}
    }
  })
  await page.mouse.move(selectionBox.from.x,selectionBox.from.y)
  await page.mouse.down()
  await page.mouse.move(selectionBox.to.x,selectionBox.to.y,{steps:6})
  await page.waitForTimeout(120)
  await shot('kotak-seleksi')
  await page.mouse.up()
  await expectText('entity','Dipilih')
  await page.waitForTimeout(150)
  console.log('seleksi',await read('entity'),'|',await read('task'))
  const boxed=await page.evaluate(()=>{
    const g=window.__frontier.game
    return {units:g.selectedUnits.length,buildings:g.selectedBuildings.length,kinds:[...new Set(g.selectedUnits.map(u=>u.kind))]}
  })
  assert(boxed.units>=2,'Kotak seleksi tidak memilih beberapa unit: '+JSON.stringify(boxed))
  assert.equal(boxed.buildings,0,'Unit harus diprioritaskan di atas bangunan')
  // Klik ganda unit memilih semua unit sejenis yang tampil di layar.
  const unitSpot=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const units=game.player.units.filter(u=>!u.dead&&u.kind==='worker')
    const p=units.map(u=>{
      const s=world.screen(u,height(u.x,u.z)+.92)
      return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
    }).sort((a,b)=>Math.hypot(a.x-(r.left+r.width/2),a.y-(r.top+r.height/2))-Math.hypot(b.x-(r.left+r.width/2),b.y-(r.top+r.height/2)))[0]
    return p
  })
  await page.mouse.dblclick(unitSpot.x,unitSpot.y)
  await page.waitForTimeout(150)
  const doubled=await page.evaluate(()=>{
    const g=window.__frontier.game
    return {units:g.selectedUnits.length,buildings:g.selectedBuildings.length,kinds:[...new Set(g.selectedUnits.map(u=>u.kind))]}
  })
  assert(doubled.units>1,'Klik ganda tidak memilih semua unit sejenis')
  assert.equal(doubled.buildings,0)
  assert.deepEqual(doubled.kinds,['worker'])
  console.log('klik ganda',JSON.stringify(doubled))
  // Klik kiri area kosong membatalkan pilihan.
  const empty=await page.evaluate(()=>{
    const {game,world}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    for(let y=r.top+r.height*.28;y<r.top+r.height*.7;y+=14){
      for(let x=r.left+r.width*.22;x<r.left+r.width*.78;x+=14){
        const ndc={x:(x-r.left)/r.width*2-1,y:1-(y-r.top)/r.height*2}
        if(world.pick(game,ndc)||world.resource(game,ndc))continue
        const to=world.ground(ndc)
        if(!to||!game.visible(to))continue
        if(game.player.buildings.some(b=>Math.hypot(b.x-to.x,b.z-to.z)<5))continue
        return {x,y}
      }
    }
  })
  assert(empty,'Titik kosong untuk deselect tidak ditemukan')
  await page.mouse.click(empty.x,empty.y)
  assert(await page.locator('footer').isHidden(),'Footer seleksi harus tersembunyi saat tidak ada pilihan')
  assert(await page.evaluate(()=>{const g=window.__frontier.game;return !g.selected&&g.selectedUnits.length===0&&g.selectedBuildings.length===0}))
  await shot('deselect')
  await page.evaluate(()=>{
    const {game,features}=window.__frontier
    game.select(features.find(f=>f.kind==='stone'&&f.stock>0&&!f.gone))
  })
  await expectText('entity','Batu')
  assert(await page.locator('#health').isHidden(),'Batu tidak perlu menampilkan bar stok')
  assert.equal(await page.locator('#detail').innerText(),'')
  await page.mouse.click(empty.x,empty.y)
  assert(await page.locator('footer').isHidden())
  // Tahap 3: status berubah cepat (menuju -> memetik -> membawa setor), jadi rekam mutasinya.
  await page.evaluate(()=>{
    window.__taskLog=[]
    const el=document.querySelector('#task')
    window.__taskObs=new MutationObserver(()=>window.__taskLog.push(el.textContent))
    window.__taskObs.observe(el,{childList:true,characterData:true,subtree:true})
  })
  const berryWorker=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const u=game.player.workers.find(w=>w.resource&&w.resource.kind==='berry')||game.player.workers[0]
    const s=world.screen(u,height(u.x,u.z)+.92)
    const r=document.querySelector('#world').getBoundingClientRect()
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
  })
  await page.mouse.click(berryWorker.x,berryWorker.y)
  await page.waitForTimeout(600)
  const taskLog=await page.evaluate(()=>{window.__taskObs.disconnect();return window.__taskLog})
  console.log('DEBUG task',JSON.stringify(taskLog),'current',await read('task'))
  assert(taskLog.some(s=>/beri/i.test(s)),'Task tidak pernah menyebut beri: '+taskLog.join(' | '))
  assert.equal(await page.locator('[data-action="food"]').count(),0)
  assert.equal(await page.locator('[data-action="wood"]').count(),0)
  await page.keyboard.press('h')
  await page.mouse.click(620,354)
  await expectText('message','Terlalu dekat bangunan')
  await page.mouse.move(620,550)
  await page.waitForTimeout(400)
  await shot('pratinjau')
  await page.mouse.click(620,550)
  await expectText('message','Fondasi Hut')
  await page.evaluate(()=>{
    const g=window.__frontier.game
    const site=g.player.buildings.find(b=>b.kind==='hut'&&b.progress<1)
    if(site)g.select(site)
  })
  await expectText('entity','Hut')
  await shot('konstruksi')
  await expectText('pop','/ 16')
  await expectText('task','Kapasitas +3')
  await shot('hut')
  await page.keyboard.press('f')
  await action('shoes')
  await expectText('actions','Dalam antrean')
  await page.evaluate(()=>{window.__frontier.game.player.wood=200})
  await page.keyboard.press('e')
  await page.keyboard.press('h')
  await page.keyboard.press('Escape')
  await expectText('message','Pembangunan dibatalkan')
  await page.keyboard.press('r')
  await expectText('entity','Scout')
  const mini=page.locator('#mini')
  const view=async()=>mini.evaluate(c=>{
    const data=c.getContext('2d').getImageData(0,0,224,224).data
    const coords=[]
    for(let i=0;i<data.length;i+=4)if(data[i]>210&&data[i+1]>200&&data[i+2]>155)coords.push((i/4)%224)
    return [Math.min(...coords),Math.max(...coords)]
  })
  const play=async()=>page.waitForTimeout(470)
  const before=await view()
  await page.mouse.move(670,376)
  await page.mouse.wheel(0,280)
  await page.locator('#minus').click()
  await play()
  const after=await view()
  console.log('lebar kamera',before,after)
  assert(after[1]-after[0]>before[1]-before[0])
  await shot('jauh')
  await page.keyboard.down('d')
  await page.waitForTimeout(570)
  await page.keyboard.up('d')
  await play()
  const moved=await view()
  assert(moved[1]>after[1])
  await page.mouse.move(760,401)
  await page.mouse.down({button:'right'})
  await page.mouse.move(920,411,{steps:3})
  await page.mouse.up({button:'right'})
  await play()
  assert((await view())[1]<moved[1])
  await mini.click({position:{x:158,y:86}})
  await play()
  await shot('kabut')
  assert((await view())[0]>55)
  await page.keyboard.press('Space')
  await play()
  assert((await view())[0]<25)
  await page.locator('#plus').click()
  await page.locator('#plus').click()
  await page.locator('#plus').click()
  await play()
  await shot('dekat')
  const box=await mini.boundingBox()
  const mapPoint=(x,z)=>[box.x+box.width*x/112,box.y+box.height*z/112]
  await page.mouse.click(...mapPoint(61,56),{button:'right'})
  await expectText('task','Bergerak')
  await page.mouse.click(...mapPoint(54,56))
  await expectText('taskScout.done','Seberangi')
  await shot('sungai')
  await page.keyboard.press('Space')
  await page.keyboard.press('f')
  await expectText('detail','Fur Shoes aktif')
  await shot('sasaran')
  await page.keyboard.press('Escape')
  await page.locator('#resume').waitFor()
  const paused=await page.locator('time').innerText()
  await page.waitForTimeout(1100)
  assert.equal(await page.locator('time').innerText(),paused)
  await page.locator('#resume').click()
  await page.locator('#help').click()
  await page.locator('#back').click()
  await page.locator('nav button').first().click()
  await page.getByText('Mulai pertandingan').click()
  await expectText('entity','Scout')
  assert.equal(await read('pop'),'11 / 13')
  assert.equal(await page.locator('#objective .done').count(),0)
  assert.equal(await page.evaluate(()=>window.__frontier.game.player.altar.queue.length),2)
  // Klik kanan sumber daya harus memerintahkan semua Worker terpilih, bukan hanya yang pertama.
  const gatherTarget=await page.evaluate(()=>{
    const {game,world,height,features}=window.__frontier
    const used=new Set(game.player.workers.map(w=>w.resource).filter(Boolean))
    const r=document.querySelector('#world').getBoundingClientRect()
    const f=features.filter(f=>f&&f.kind!=='stone'&&f.stock>0&&!f.gone&&game.visible(f)&&!used.has(f))
      .sort((a,b)=>Math.hypot(a.x-game.player.altar.x,a.z-game.player.altar.z)-Math.hypot(b.x-game.player.altar.x,b.z-game.player.altar.z))[0]
    if(!f)return
    window.__gatherTarget=f
    const s=world.screen(f,height(f.x,f.z)+(f.kind==='berry'?.62:2.25)*f.size)
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
  })
  assert(gatherTarget,'Sumber daya target tidak ditemukan')
  const workerSpot=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const u=game.player.workers.find(u=>!u.dead&&world.onScreen(u,height(u.x,u.z)+.92))
    const s=world.screen(u,height(u.x,u.z)+.92)
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
  })
  await page.mouse.dblclick(workerSpot.x,workerSpot.y)
  await page.waitForTimeout(150)
  const selectedWorkers=await page.evaluate(()=>window.__frontier.game.selectedUnits.filter(u=>u.kind==='worker').length)
  assert(selectedWorkers>1,'Klik ganda Worker gagal memilih beberapa worker: '+selectedWorkers)
  await page.mouse.click(gatherTarget.x,gatherTarget.y,{button:'right'})
  await page.waitForTimeout(180)
  const assigned=await page.evaluate(()=>window.__frontier.game.selectedUnits.filter(u=>u.kind==='worker'&&u.resource===window.__gatherTarget).length)
  console.log('worker ditugaskan',assigned,'dari',selectedWorkers)
  assert(assigned>=2,'Klik kanan sumber daya hanya menugaskan '+assigned+' worker')
  await shot('kumpul-banyak')
  // Rally point Altar ke pohon: Worker baru harus langsung menuju pohon itu.
  await page.keyboard.press('f')
  await expectText('entity','Altar')
  const rallySpot=await page.evaluate(()=>{
    const {game,world,height,features}=window.__frontier
    const used=new Set(game.player.workers.map(w=>w.resource).filter(Boolean))
    const r=document.querySelector('#world').getBoundingClientRect()
    const f=features.filter(f=>['oak','pine','cherry'].includes(f.kind)&&f.stock>0&&!f.gone&&game.visible(f)&&!used.has(f))
      .sort((a,b)=>Math.hypot(a.x-game.player.altar.x,a.z-game.player.altar.z)-Math.hypot(b.x-game.player.altar.x,b.z-game.player.altar.z))[0]
    if(!f)return
    window.__rallyTarget=f
    const s=world.screen(f,height(f.x,f.z)+2.25*f.size)
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
  })
  assert(rallySpot,'Target rally tidak ditemukan')
  await page.mouse.click(rallySpot.x,rallySpot.y,{button:'right'})
  await page.waitForTimeout(120)
  assert(await page.evaluate(()=>window.__frontier.game.player.altar.rally?.resource===window.__rallyTarget),'Rally point Altar tidak tersimpan')
  const unitsBefore=await page.evaluate(()=>window.__frontier.game.player.units.length)
  await page.evaluate(()=>{const q=window.__frontier.game.player.altar.queue[0];if(q&&q.job==='worker')q.elapsed=11.95})
  await page.waitForFunction(n=>window.__frontier.game.player.units.length>n,unitsBefore,{timeout:8000})
  const rallied=await page.evaluate(()=>{
    const units=window.__frontier.game.player.units
    const u=units[units.length-1]
    return {kind:u.kind,resource:u.resource===window.__rallyTarget}
  })
  console.log('rally',JSON.stringify(rallied))
  assert.equal(rallied.kind,'worker')
  assert.equal(rallied.resource,true,'Worker hasil produksi tidak langsung menuju resource rally')
  await shot('rally-point')
  // Q = serang-gerak, Esc membatalkan; Shift + klik kanan = antrean titik.
  const unitSpot2=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const u=game.player.workers.map(u=>({u,s:world.screen(u,height(u.x,u.z)+.92)}))
      .sort((a,b)=>Math.hypot(a.s.x-836,a.s.z-470.5)-Math.hypot(b.s.x-836,b.s.z-470.5))[0].u
    const s=world.screen(u,height(u.x,u.z)+.92)
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
  })
  await page.mouse.dblclick(unitSpot2.x,unitSpot2.y)
  await page.waitForTimeout(150)
  assert(await page.evaluate(()=>window.__frontier.game.selectedUnits.length>1),'Gagal memilih beberapa unit untuk uji Q')
  await page.keyboard.press('q')
  await page.locator('#message').filter({hasText:'Klik kiri'}).waitFor()
  await page.keyboard.press('Escape')
  await page.waitForTimeout(100)
  assert(await page.locator('#message').isHidden(),'Escape tidak membatalkan mode Q')
  const [qPoint]=await emptyPoints(1)
  await page.keyboard.press('q')
  await page.locator('#message').filter({hasText:'Klik kiri'}).waitFor()
  await page.mouse.click(qPoint.x,qPoint.y,{button:'right'})
  await page.waitForTimeout(100)
  assert(await page.locator('#message').isHidden(),'Klik kanan tidak membatalkan mode Q')
  await page.keyboard.press('q')
  await page.mouse.click(qPoint.x,qPoint.y)
  await page.waitForTimeout(120)
  assert(await page.evaluate(()=>window.__frontier.game.selectedUnits.some(u=>u.attackMove)),'Q + klik kiri tidak menjalankan serang-gerak')
  const [moveA,moveB]=await emptyPoints(2)
  await page.keyboard.down('Shift')
  await page.mouse.click(moveA.x,moveA.y,{button:'right'})
  await page.mouse.click(moveB.x,moveB.y,{button:'right'})
  await page.keyboard.up('Shift')
  await page.waitForTimeout(120)
  const moveOrders=await page.evaluate(()=>window.__frontier.game.selectedUnits.map(u=>u.orders?.filter(o=>o.type==='move').length||0))
  assert(moveOrders.some(n=>n>=2),'Shift + klik kanan tidak mengantre dua titik: '+JSON.stringify(moveOrders))
  // Shift + klik saat mode bangun = antrean dua fondasi.
  await page.evaluate(()=>{
    const g=window.__frontier.game
    g.player.wood=300
    for(const u of g.selectedUnits){g.stop(u);u.orders=undefined}
  })
  const hutsBefore=await page.evaluate(()=>window.__frontier.game.player.buildings.filter(b=>b.kind==='hut').length)
  await page.keyboard.press('h')
  await page.waitForTimeout(60)
  const buildSites=await buildSpots()
  assert.equal(buildSites.length,2,'Dua titik fondasi tidak ditemukan')
  await page.keyboard.down('Shift')
  await page.mouse.click(buildSites[0].x,buildSites[0].y)
  await page.mouse.click(buildSites[1].x,buildSites[1].y)
  await page.keyboard.up('Shift')
  await page.waitForTimeout(120)
  const shiftBuild=await page.evaluate(()=>({
    huts:window.__frontier.game.player.buildings.filter(b=>b.kind==='hut').length,
    orders:window.__frontier.game.selectedUnits.map(u=>u.orders?.filter(o=>o.type==='build').length||0),
    placing:window.__frontier.game.placing
  }))
  console.log('shift build',JSON.stringify(shiftBuild))
  assert.equal(shiftBuild.huts,hutsBefore+2,'Shift + klik saat mode bangun tidak menempatkan dua fondasi')
  assert(shiftBuild.orders.some(n=>n>=1),'Antrean bangunan per Worker tidak tersimpan')
  assert.equal(shiftBuild.placing,'hut')
  await page.keyboard.press('Escape')
  // Klik kanan bangunan saat Worker membawa resource = setor ke bangunan itu.
  const altarSpot=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const b=game.player.altar
    const s=world.screen(b,height(b.x,b.z)+1)
    return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
  })
  await page.evaluate(()=>{
    const g=window.__frontier.game
    const u=g.selectedUnits.find(u=>u.kind==='worker')
    if(u){u.carry=5;u.carryType='wood'}
  })
  await page.mouse.click(altarSpot.x,altarSpot.y,{button:'right'})
  await page.waitForTimeout(120)
  assert(await page.evaluate(()=>{
    const g=window.__frontier.game
    return g.selectedUnits.some(u=>u.kind==='worker'&&u.carry>0&&u.depositTarget===g.player.altar)
  }),'Klik kanan bangunan tidak mengarahkan Worker menyetor ke bangunan itu')
  // Info Worker idle di pojok kiri bawah.
  await page.evaluate(()=>{
    const g=window.__frontier.game
    for(const u of g.player.workers){g.stop(u);u.orders=undefined;u.carry=0;u.carryType=undefined}
  })
  await page.waitForTimeout(160)
  await expectText('idle','Worker idle:')
  // Panel Fight Pit harus memuat riset Leather Shoes dan Leather Sling.
  await page.evaluate(()=>{
    const g=window.__frontier.game
    const pit={kind:'fightpit',x:g.player.altar.x+6,z:g.player.altar.z+5,hp:520,max:520,red:false,progress:1}
    g.player.buildings.push(pit)
    g.select(pit)
  })
  await expectText('entity','Fight Pit')
  assert.equal(await page.locator('[data-action="leatherShoes"]').count(),1)
  assert.equal(await page.locator('[data-action="leatherSling"]').count(),1)
  // Tahap 4: Temple -> Elder's House, riset transisi, pembatalan, dan panel Elder's House.
  await page.reload()
  await page.locator('nav button').first().click()
  await page.getByText('Mulai pertandingan').click()
  await expectText('entity','Scout')
  await page.evaluate(()=>{
    const {game,world,templePlots}=window.__frontier
    const s=game.player
    s.wood=2000; s.food=2000
    game.build(s.workers[0],templePlots[0],'temple')
    const temple=s.buildings.find(b=>b.kind==='temple')
    temple.progress=1
    game.select(temple)
    world.center(temple)
  })
  await expectText('entity','Temple')
  assert.equal(await page.locator('[data-action="europe"]').count(),1)
  assert.equal(await page.locator('[data-action="asia"]').count(),1)
  const woodBefore=await page.evaluate(()=>window.__frontier.game.player.wood)
  await page.locator('[data-action="europe"]').click()
  await page.locator('[data-action="cancelEra"]').waitFor()
  assert.equal(await page.evaluate(()=>window.__frontier.game.player.wood),woodBefore-500)
  await page.locator('[data-action="cancelEra"]').click()
  await page.waitForTimeout(80)
  assert(await page.evaluate(()=>!window.__frontier.game.player.transition))
  assert.equal(await page.evaluate(()=>window.__frontier.game.player.wood),woodBefore)
  await page.locator('[data-action="europe"]').click()
  await page.locator('#age').filter({hasText:'Europe'}).waitFor()
  await shot('riset-perunggu')
  await page.evaluate(()=>{window.__frontier.game.player.transition.elapsed=89.9})
  await page.waitForFunction(()=>window.__frontier.game.player.era==='bronze',undefined,{timeout:8000})
  const eraState=await page.evaluate(()=>{
    const g=window.__frontier.game,s=g.player
    return {era:s.era,culture:s.culture,center:s.altar.kind,altars:s.buildings.filter(b=>b.kind==='altar').length,entity:g.selected?.kind}
  })
  assert.equal(eraState.era,'bronze')
  assert.equal(eraState.culture,'europe')
  assert.equal(eraState.center,'eldersHouse')
  assert.equal(eraState.altars,0)
  assert.equal(eraState.entity,'eldersHouse')
  await expectText('entity',"Elder's House")
  await expectText('age','Zaman Perunggu')
  assert.equal(await page.locator('[data-action="worker"]').count(),1)
  assert.equal(await page.locator('[data-action="storage"]').count(),1)
  assert.equal(await page.locator('[data-action="ironAge"]').count(),1)
  assert.equal(await page.locator('[data-action="mapping"]').count(),1)
  assert(await page.locator('[data-action="ironAge"]').isDisabled())
  assert(await page.locator('[data-action="mapping"]').isDisabled())
  assert.equal(await page.locator('#iron').innerText(),'0')
  await shot('era-perunggu')
  // Tahap 5: antrean per bangunan, batch, pembatalan, seleksi banyak bangunan, antrean perintah.
  await page.reload()
  await page.locator('nav button').first().click()
  await page.getByText('Mulai pertandingan').click()
  await expectText('entity','Scout')
  const t5Setup=await page.evaluate(()=>{
    const {game}=window.__frontier
    const s=game.player
    s.buildings.forEach(b=>{b.queue=[]})
    s.food=100000; s.wood=100000; s.iron=100000
    for(let i=0;i<12;i++)s.buildings.push({kind:'hut',x:100+i*.5,z:100,hp:180,max:180,red:false,progress:1,queue:[]})
    const p1={kind:'fightpit',x:s.altar.x-8,z:s.altar.z-8,hp:520,max:520,red:false,progress:1,queue:[]}
    const p2={kind:'fightpit',x:s.altar.x-8,z:s.altar.z-2,hp:520,max:520,red:false,progress:1,queue:[]}
    s.buildings.push(p1,p2)
    window.__pits=[p1,p2]
    game.select(p1)
    return {available:s.available}
  })
  assert(t5Setup.available>=36,'Kapasitas populasi kurang untuk uji batch: '+JSON.stringify(t5Setup))
  await expectText('entity','Fight Pit')
  assert.equal(await page.locator('#orders').isVisible(),true,'Panel antrean Fight Pit harus tampil')
  const pitCounts=()=>page.evaluate(()=>window.__pits.map(p=>p.queue.length))
  await page.locator('[data-action="warrior"]').click()
  assert.deepEqual(await pitCounts(),[1,0])
  await page.keyboard.down('Shift')
  await page.locator('[data-action="warrior"]').click()
  await page.keyboard.up('Shift')
  assert.deepEqual(await pitCounts(),[6,0])
  await page.locator('[data-action="warrior"]').click({button:'right'})
  assert.deepEqual(await pitCounts(),[11,0])
  await page.keyboard.down('Control')
  await page.locator('[data-action="warrior"]').click({button:'right'})
  await page.keyboard.up('Control')
  assert.deepEqual(await pitCounts(),[36,0])
  assert.equal(await page.evaluate(()=>window.__frontier.game.player.reserved),36)
  assert.equal(await page.locator('#queue button').count(),36)
  await shot('antrean-batch')
  await page.locator('#queue button').first().click()
  assert.deepEqual(await pitCounts(),[35,0],'Klik kiri antrean harus membatalkan satu unit terakhir')
  await page.locator('#queue button').first().click({button:'right'})
  assert.deepEqual(await pitCounts(),[1,0],'Klik kanan antrean harus membatalkan semua antrean jenis itu kecuali unit aktif')
  await page.keyboard.down('Control')
  await page.locator('#queue button').first().click()
  await page.keyboard.up('Control')
  assert.deepEqual(await pitCounts(),[1,0],'Unit aktif tidak boleh dibatalkan')
  // Ctrl + klik memilih semua Fight Pit; produksi Shift dibagi rata ke semuanya.
  await page.evaluate(()=>{
    const {game,world}=window.__frontier
    const s=game.player
    s.buildings.forEach(b=>{b.queue=[]})
    game.clearSelection()
    world.center(s.altar)
  })
  await page.waitForTimeout(300)
  const pitPoints=await page.evaluate(()=>{
    const {world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    return window.__pits.map(b=>{const s=world.screen(b,height(b.x,b.z)+1.2);return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}})
  })
  await page.keyboard.down('Control')
  await page.mouse.click(pitPoints[0].x,pitPoints[0].y)
  await page.keyboard.up('Control')
  await page.waitForTimeout(160)
  assert.equal(await page.evaluate(()=>window.__frontier.game.selectedBuildings.length),2,'Ctrl + klik tidak memilih semua bangunan sejenis')
  await expectText('entity','2 Bangunan Dipilih')
  await page.keyboard.down('Shift')
  await page.locator('[data-action="warrior"]').click()
  await page.keyboard.up('Shift')
  await page.waitForTimeout(120)
  assert.deepEqual(await pitCounts(),[3,2],'Antrean Shift tidak terbagi ke semua bangunan terpilih')
  assert.equal(await page.locator('#queue button').count(),5)
  await shot('antrean-banyak-bangunan')
  await page.evaluate(()=>window.__frontier.game.clearSelection())
  await page.mouse.dblclick(pitPoints[0].x,pitPoints[0].y)
  await page.waitForTimeout(160)
  assert.equal(await page.evaluate(()=>window.__frontier.game.selectedBuildings.length),2,'Klik ganda tidak memilih semua bangunan sejenis')
  // Shift + klik kanan dua sumber daya = antrean gather.
  const gatherReady=await page.evaluate(()=>{
    const {game,world,features}=window.__frontier
    const s=game.player
    world.center(s.altar)
    const used=new Set(s.workers.map(w=>w.resource))
    const fs=features.filter(f=>f.kind!=='stone'&&f.kind!=='iron'&&f.stock>0&&!f.gone&&game.visible(f)&&!used.has(f))
      .sort((a,b)=>Math.hypot(a.x-s.altar.x,a.z-s.altar.z)-Math.hypot(b.x-s.altar.x,b.z-s.altar.z)).slice(0,2)
    window.__gatherFs=fs
    const w=s.workers[0]
    game.stop(w); w.orders=undefined; game.select(w)
    return fs.length
  })
  assert.equal(gatherReady,2,'Sumber daya untuk antrean gather tidak ditemukan')
  await page.waitForTimeout(300)
  const gatherPoints=await page.evaluate(()=>{
    const {world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    return window.__gatherFs.map(f=>{
      const s=world.screen(f,height(f.x,f.z)+(f.kind==='berry'?.62:2.25)*f.size)
      return {x:r.left+s.x/1672*r.width,y:r.top+s.z/941*r.height}
    })
  })
  await page.keyboard.down('Shift')
  await page.mouse.click(gatherPoints[0].x,gatherPoints[0].y,{button:'right'})
  await page.waitForTimeout(60)
  await page.mouse.click(gatherPoints[1].x,gatherPoints[1].y,{button:'right'})
  await page.waitForTimeout(120)
  await page.keyboard.up('Shift')
  const gatherOrders=await page.evaluate(()=>{
    const {game}=window.__frontier
    const u=game.selectedUnits[0]
    const list=[u.resource,...(u.orders??[]).filter(o=>o.type==='gather').map(o=>o.resource)].filter(Boolean)
    return {first:list.includes(window.__gatherFs[0]),second:list.includes(window.__gatherFs[1])}
  })
  assert(gatherOrders.first&&gatherOrders.second,'Shift + klik kanan tidak mengantre dua sumber daya: '+JSON.stringify(gatherOrders))
  await shot('antrean-perintah')
  // Shift + klik kanan dua bangunan musuh = antrean serang.
  const attackReady=await page.evaluate(()=>{
    const {game,world}=window.__frontier
    const s=game.player
    const scout=game.spawn(s,'scout',{x:game.ai.altar.x-10,z:game.ai.altar.z+4})
    scout.hp=9999; scout.max=9999
    const w=game.spawn(s,'warrior',{x:game.ai.altar.x-14,z:game.ai.altar.z})
    window.__attackW=w
    game.select(w)
    world.center(game.ai.altar)
    game.reveal()
    return true
  })
  assert(attackReady)
  await page.waitForTimeout(450)
  const attackPoints=await page.evaluate(()=>{
    const {game,world,height}=window.__frontier
    const r=document.querySelector('#world').getBoundingClientRect()
    const p=game.ai.tower, a=game.ai.altar
    const sp=world.screen(p,height(p.x,p.z)+2), sa=world.screen(a,height(a.x,a.z)+2)
    return [{x:r.left+sp.x/1672*r.width,y:r.top+sp.z/941*r.height},{x:r.left+sa.x/1672*r.width,y:r.top+sa.z/941*r.height}]
  })
  await page.keyboard.down('Shift')
  await page.mouse.click(attackPoints[0].x,attackPoints[0].y,{button:'right'})
  await page.waitForTimeout(80)
  await page.mouse.click(attackPoints[1].x,attackPoints[1].y,{button:'right'})
  await page.waitForTimeout(120)
  await page.keyboard.up('Shift')
  const attackOrders=await page.evaluate(()=>{
    const {game}=window.__frontier
    const w=window.__attackW
    const list=[w.target,...(w.orders??[]).filter(o=>o.type==='attack').map(o=>o.target)].filter(Boolean)
    return {tower:list.includes(game.ai.tower),altar:list.includes(game.ai.altar)}
  })
  assert(attackOrders.tower&&attackOrders.altar,'Shift + klik kanan tidak mengantre serangan ke dua bangunan musuh: '+JSON.stringify(attackOrders))
  await shot('antrean-serang')
  assert.equal(errors.length,0)
  console.log('OK')
} catch(error) {
  await shot('error')
  throw error
} finally {await browser.close()}
