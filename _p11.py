from pathlib import Path
p=Path('src/main.ts')
s=p.read_text(encoding='utf-8')
old="""canvas.onpointerup=e=>{
  const click=drag
  drag=undefined
  canvas.classList.remove('drag')
  if(!click||!playing()||click.moved||click.button===1)return
  const p=ndc(e)
  world.pointer=p
  const to=world.ground(p)
  const target=world.pick(g,p)
  const u=g.selected
  if(g.placing){
    // Placement: left click confirms, right click cancels.
    if(click.button===2)cancelBuild()
    else if(click.button===0 && to && u.kind==='worker')g.build(u,to,g.placing as any)
    else if(click.button===0) g.msg='Di luar wilayah'
  }else if(click.button===0){
    // Left click selects only.
    if(target) g.select(target)
  }else if(click.button===2){
    // Right click commands selected unit.
    if(target && !target.red && isUnit(target)){
      g.select(target)
    }else if(target && target.red && isUnit(u)){
      // attack enemy
      g.attack(u as any, target as any)
      world.mark(target as any,g.t)
    }else if(target && !target.red && target.kind==='hut' && (target as any).progress<1 && u.kind==='worker'){
      g.msg=g.resume(u as any,target as any)?'Konstruksi dilanjutkan':'Lokasi tidak terjangkau'
    }else if(to && isUnit(u)){
      const resource=u.kind==='worker'?world.resource(g,p):undefined
      if(resource && u.kind==='worker'){
        g.msg=g.gather(u as any,resource)?'':'Sumber daya tidak terjangkau'
      }else if(g.order(to)) world.mark(to,g.t)
    }
  }
  pickingMove=false
  update()
}"""
new="""canvas.onpointerup=e=>{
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
    const picked=g.player.units.filter((unit:any)=>{
      if(unit.dead) return false
      const s=world.screen(unit, (world as any).heightAt? (world as any).heightAt(unit.x,unit.z)+.92 : 0.92)
      // convert screen px to ndc-ish compare using screen() which returns px; easier use ndc of screen
      // screen() returns {x:px,z:px}. Convert to ndc.
      const nx = s.x/836 - 1
      const ny = 1 - s.z/470.5
      return nx>=minX && nx<=maxX && ny>=minY && ny<=maxY
    })
    if(!g.selectUnits(picked)){
      // maybe selected buildings? pick first building in box
      const b=g.player.buildings.find((b:any)=>{
        const s=world.screen(b, 1)
        const nx=s.x/836-1, ny=1-s.z/470.5
        return nx>=minX&&nx<=maxX&&ny>=minY&&ny<=maxY
      })
      if(b) g.select(b as any)
    }
    pickingMove=false
    update()
    return
  }

  if(click.moved) { update(); return }

  if(g.placing){
    // Placement: left click confirms, right click cancels.
    if(click.button===2)cancelBuild()
    else if(click.button===0 && to && isUnit(u) && u.kind==='worker')g.build(u as any,to,g.placing as any)
    else if(click.button===0) g.msg='Di luar wilayah'
  }else if(click.button===0){
    // Left click selects unit/building/resource.
    if(target) g.select(target as any)
    else if(resource) g.select(resource as any)
  }else if(click.button===2){
    // Right click commands selected unit.
    if(target && !('stock' in target) && (target as any).red && isUnit(u)){
      // attack enemy
      g.attack(u as any, target as any)
      world.mark(target as any,g.t)
    }else if(target && !('stock' in target) && !(target as any).red && (target as any).kind==='hut' && (target as any).progress<1 && isUnit(u) && u.kind==='worker'){
      g.msg=g.resume(u as any,target as any)?'Konstruksi dilanjutkan':'Lokasi tidak terjangkau'
    }else if(to && isUnit(u)){
      if(resource && u.kind==='worker'){
        g.msg=g.gather(u as any,resource)?'':'Sumber daya tidak terjangkau'
      }else{
        const pickedUnits = g.selectedUnits && g.selectedUnits.length? g.selectedUnits : [u as any]
        let moved=false
        for(const uu of pickedUnits){ if(g.orderFrom ? g.orderFrom(uu,to) : (g.selected=uu as any, g.order(to))) moved=true }
        // restore selection
        if(pickedUnits.length) { g.selectedUnits=pickedUnits as any; g.selected=pickedUnits[0] as any }
        if(moved) world.mark(to,g.t)
      }
    }
  }
  pickingMove=false
  update()
}"""
if old not in s:
    print('NOT FOUND up')
    raise SystemExit(1)
p.write_text(s.replace(old,new),encoding='utf-8')
print('ok')
