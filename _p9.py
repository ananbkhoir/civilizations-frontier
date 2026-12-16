from pathlib import Path
p=Path('src/world.ts')
s=p.read_text(encoding='utf-8')
old="""  resource(g:Game,p:T.Vector2){
    const s={x:(p.x+1)*836,z:(1-p.y)*470.5}
    let best:Feature|undefined,score=1
    for(const f of features){
      if(!resourceOf(f)||!g.visible(f))continue
      const berry=f.kind==='berry'
      const pos=this.screen(f,height(f.x,f.z)+(berry?.62:2.25)*f.size)
      const scale=1672/this.width*f.size
      const value=Math.hypot((s.x-pos.x)/(scale*(berry?1.16:1.52)),(s.z-pos.z)/(scale*(berry?.94:2.07)))
      if(value<score){best=f;score=value}
    }
    return best
  }"""
new="""  resource(g:Game,p:T.Vector2){
    const s={x:(p.x+1)*836,z:(1-p.y)*470.5}
    let best:Feature|undefined,score=1
    for(const f of features){
      if(!resourceOf(f)||f.stock<=0||!g.visible(f))continue
      const berry=f.kind==='berry'
      const pos=this.screen(f,height(f.x,f.z)+(berry?.62:2.25)*f.size)
      const scale=1672/this.width*f.size
      const value=Math.hypot((s.x-pos.x)/(scale*(berry?1.16:1.52)),(s.z-pos.z)/(scale*(berry?.94:2.07)))
      if(value<score){best=f;score=value}
    }
    return best
  }"""
if old not in s:
    print('NOT FOUND'); raise SystemExit(1)
p.write_text(s.replace(old,new),encoding='utf-8')
print('ok')
