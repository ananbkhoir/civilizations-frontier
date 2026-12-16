from pathlib import Path
p=Path('src/main.ts')
s=p.read_text(encoding='utf-8')
s=s.replace("import {blue,N,river,resourceOf,deep,dist} from './land.ts'", "import {blue,N,river,resourceOf,deep,dist,floorY} from './land.ts'")
# fix selection box block
old = """  // Left-drag selection box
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
  }"""
new = """  // Left-drag selection box
  if(click.button===0 && click.mode==='select' && click.moved && box){
    const minX=Math.min(box.a.x,box.b.x), maxX=Math.max(box.a.x,box.b.x)
    const minY=Math.min(box.a.y,box.b.y), maxY=Math.max(box.a.y,box.b.y)
    const picked=g.player.units.filter((unit:any)=>{
      if(unit.dead) return false
      const s=world.screen(unit, floorY(unit.x,unit.z)+.92)
      const nx = s.x/836 - 1
      const ny = 1 - s.z/470.5
      return nx>=minX && nx<=maxX && ny>=minY && ny<=maxY
    })
    if(!g.selectUnits(picked)){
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
  }"""
if old not in s:
    print('NOT FOUND')
    raise SystemExit(1)
p.write_text(s.replace(old,new),encoding='utf-8')
print('ok')
