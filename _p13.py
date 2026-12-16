from pathlib import Path
p=Path('src/main.ts')
s=p.read_text(encoding='utf-8')
old="""      }else{
        const pickedUnits = g.selectedUnits && g.selectedUnits.length? g.selectedUnits : [u as any]
        let moved=false
        for(const uu of pickedUnits){ if(g.orderFrom ? g.orderFrom(uu,to) : (g.selected=uu as any, g.order(to))) moved=true }
        // restore selection
        if(pickedUnits.length) { g.selectedUnits=pickedUnits as any; g.selected=pickedUnits[0] as any }
        if(moved) world.mark(to,g.t)
      }"""
new="""      }else{
        const pickedUnits = g.selectedUnits && g.selectedUnits.length? g.selectedUnits : [u as any]
        let moved=false
        for(const uu of pickedUnits){ if((g as any).orderFrom(uu,to)) moved=true }
        if(pickedUnits.length) { g.selectedUnits=pickedUnits as any; g.selected=pickedUnits[0] as any }
        if(moved) world.mark(to,g.t)
      }"""
if old not in s:
    print('NOT FOUND'); raise SystemExit(1)
p.write_text(s.replace(old,new),encoding='utf-8')
print('ok')
