from pathlib import Path
p=Path('src/main.ts')
s=p.read_text(encoding='utf-8')
old="""function update(){
  const side=g.player,rate=side.production,item=g.selected
  if(side.units.some(u=>u.kind==='scout'&&u.x>river(u.z)+3.5))explored=true
  write('#nation',profile.name)
  write('#age','Zaman Batu')
  write('#food',Math.floor(side.food))
  write('#wood',Math.floor(side.wood))
  write('#foodRate','+'+rate.food.toFixed(1)+'/dtk')
  write('#woodRate','+'+rate.wood.toFixed(1)+'/dtk')
  write('#pop',side.active+' / '+side.limit)
  write('#reserved',side.reserved+' dipesan A� '+side.available+' bebas')
  write('time',[Math.floor(g.t/60),Math.floor(g.t%60)].map(x=>String(x).padStart(2,'0')).join(':'))
  write('#entity',titles[item.kind])
  $('#portrait').style.backgroundImage='var(--'+item.kind+')'
  $('#health div').style.width=Math.max(0,item.hp/item.max*100)+'%'
  write('#health span',Math.ceil(item.hp)+' / '+item.max)
  let task='',detail=''"""
new="""function update(){
  const side=g.player,rate=side.production,item=g.selected as any
  if(side.units.some(u=>u.kind==='scout'&&u.x>river(u.z)+3.5))explored=true
  write('#nation',profile.name)
  write('#age','Zaman Batu')
  write('#food',Math.floor(side.food))
  write('#wood',Math.floor(side.wood))
  write('#foodRate','+'+rate.food.toFixed(1)+'/dtk')
  write('#woodRate','+'+rate.wood.toFixed(1)+'/dtk')
  write('#pop',side.active+' / '+side.limit)
  write('#reserved',side.reserved+' dipesan · '+side.available+' bebas')
  write('time',[Math.floor(g.t/60),Math.floor(g.t%60)].map(x=>String(x).padStart(2,'0')).join(':'))
  const selCount=g.selectedUnits?.length||0
  if(selCount>1 && isUnit(item)){
    write('#entity',selCount+' Unit')
    $('#portrait').style.backgroundImage='var(--'+item.kind+')'
    $('#health div').style.width='100%'
    write('#health span', selCount+' unit dipilih')
  }else if(isFeature(item)){
    const name=item.kind==='berry'?'Semak Beri':item.kind==='stone'?'Batu':item.kind==='oak'?'Pohon Oak':item.kind==='pine'?'Pohon Pinus':'Pohon Cherry'
    write('#entity',name)
    $('#portrait').style.backgroundImage='var(--'+(item.kind==='berry'?'berry':item.kind==='stone'?'stone':'wood')+')'
    const pct=item.max?item.stock/item.max*100:0
    $('#health div').style.width=Math.max(0,pct)+'%'
    write('#health span', Math.floor(item.stock)+' / '+item.max)
  }else{
    write('#entity',titles[item.kind]||item.kind)
    $('#portrait').style.backgroundImage='var(--'+item.kind+')'
    $('#health div').style.width=Math.max(0,(item.hp/item.max)*100)+'%'
    write('#health span',Math.ceil(item.hp)+' / '+item.max)
  }
  let task='',detail=''"""
if old not in s:
    print('NOT FOUND'); raise SystemExit(1)
s=s.replace(old,new)
# update detail block to handle feature
old2="""  if(isUnit(item)){
    const resource=item.resource&&resourceOf(item.resource)
    task=item.site?('Membangun '+titles[item.site.kind]):resource==='food'?'Memetik beri':resource==='wood'?'Mengumpulkan kayu':item.path.length?'Bergerak':'Siap menerima tugas'
    if(item.path.length&&item.site)task='Menuju lokasi '+titles[item.site.kind]
    if(item.path.length&&resource)task=resource==='food'?'Menuju semak beri':'Menuju pohon'
    const carry = item.kind==='worker' ? ('Muatan: '+Math.floor(item.carry)+'/'+side.carryCap(item)+(item.carryType?(' '+(item.carryType==='food'?'pangan':'kayu')):'')) : ''
    detail=item.site?Math.floor(item.site.progress*100)+'% selesai':item.kind==='scout'?(carry||'Lintasi air toska yang dangkal'):(carry||'Klik kanan tanah/sumber daya untuk perintah')
  }else if(item.kind==='altar'){"""
new2="""  if(selCount>1 && isUnit(item)){
    task=selCount+' unit dipilih'
    detail='Klik kanan tanah untuk memerintah. Klik kiri untuk pilih satu.'
  }else if(isFeature(item)){
    task=item.kind==='berry'?'Sumber pangan':'Sumber kayu'
    detail='Sisa: '+Math.floor(item.stock)+' / '+item.max+(item.stock<=0?' (habis)':'')
  }else if(isUnit(item)){
    const resource=item.resource&&resourceOf(item.resource)
    task=item.site?('Membangun '+titles[item.site.kind]):resource==='food'?'Memetik beri':resource==='wood'?'Mengumpulkan kayu':item.path.length?'Bergerak':'Siap menerima tugas'
    if(item.path.length&&item.site)task='Menuju lokasi '+titles[item.site.kind]
    if(item.path.length&&resource)task=resource==='food'?'Menuju semak beri':'Menuju pohon'
    const carry = item.kind==='worker' ? ('Muatan: '+Math.floor(item.carry)+'/'+side.carryCap(item)+(item.carryType?(' '+(item.carryType==='food'?'pangan':'kayu')):'')) : ''
    detail=item.site?Math.floor(item.site.progress*100)+'% selesai':item.kind==='scout'?(carry||'Lintasi air toska yang dangkal'):(carry||'Klik kanan tanah/sumber daya untuk perintah')
  }else if(item.kind==='altar'){"""
if old2 not in s:
    print('NOT FOUND2'); raise SystemExit(1)
s=s.replace(old2,new2)
p.write_text(s,encoding='utf-8')
print('ok')
