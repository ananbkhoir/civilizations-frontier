from pathlib import Path
p=Path('src/main.ts')
s=p.read_text(encoding='utf-8')
s=s.replace("import {Game,jobs,isUnit,titles} from './game.ts'", "import {Game,jobs,isUnit,isFeature,titles} from './game.ts'")
s=s.replace("import type {Job,Unit} from './game.ts'", "import type {Job,Unit,Feature} from './game.ts'\nimport type {Selectable} from './game.ts'")
# add drag box state
s=s.replace("let drag:{start:Vector2,previous:Vector2,button:number,moved:boolean}|undefined",
"""let drag:{start:Vector2,previous:Vector2,button:number,moved:boolean,mode:'pan'|'select'}|undefined
let selectBox:{a:Vector2,b:Vector2}|undefined""")
# pointerdown
old="""canvas.onpointerdown=e=>{
  if(!playing())return
  const v=ndc(e)
  drag={start:v,previous:v,button:e.button,moved:false}
  canvas.setPointerCapture(e.pointerId)
}"""
new="""canvas.onpointerdown=e=>{
  if(!playing())return
  const v=ndc(e)
  const mode = e.button===0 ? 'select' : 'pan'
  drag={start:v,previous:v,button:e.button,moved:false,mode}
  canvas.setPointerCapture(e.pointerId)
}"""
if old not in s: print('NOT FOUND down'); raise SystemExit(1)
s=s.replace(old,new)
# pointermove
old="""canvas.onpointermove=e=>{
  if(!playing())return
  const p=ndc(e)
  world.pointer=p
  if(g.placing)g.msg=''
  if(!drag)return
  if(p.distanceTo(drag.start)>.009)drag.moved=true
  if(drag.moved){
    canvas.classList.add('drag')
    world.pan((drag.previous.x-p.x)*world.width/2,(p.y-drag.previous.y)*world.width*941/3344)
    drag.previous=p
  }
}"""
new="""canvas.onpointermove=e=>{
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
}"""
if old not in s: print('NOT FOUND move'); raise SystemExit(1)
s=s.replace(old,new)
# pointerleave/cancel clear box
s=s.replace("canvas.onpointerleave=()=>{if(world)world.pointer=undefined}",
"canvas.onpointerleave=()=>{if(world)world.pointer=undefined; selectBox=undefined}")
s=s.replace("canvas.onpointercancel=()=>{drag=undefined;canvas.classList.remove('drag')}",
"canvas.onpointercancel=()=>{drag=undefined;selectBox=undefined;canvas.classList.remove('drag')}")
p.write_text(s,encoding='utf-8')
print('ok')
