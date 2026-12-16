from pathlib import Path
p=Path('src/game.ts')
s=p.read_text(encoding='utf-8')
old = "export type Entity=Building|Unit\nexport const isUnit=(item:Entity):item is Unit=>'path' in item"
new = """export type Entity=Building|Unit
export type Selectable = Entity | Feature
export const isUnit=(item:Selectable):item is Unit=> 'kind' in item && 'path' in (item as any)
export const isFeature=(item:Selectable):item is Feature=> 'stock' in (item as any) && !('hp' in (item as any))"""
if old not in s:
    print('NOT FOUND'); raise SystemExit(1)
s=s.replace(old,new)
# update selected type
s=s.replace("  selected:Entity", "  selected:Selectable\n  selectedUnits:Unit[]=[]",1)
s=s.replace("  select(entity:Entity){ if(entity.red)return; this.placing=''; this.selected=entity; this.msg='' }",
"""  select(entity:Selectable){ 
    if(('red' in entity) && (entity as any).red) return; 
    this.placing=''; this.selected=entity; this.selectedUnits=('path' in (entity as any))? [entity as Unit]:[]; this.msg='' 
  }
  selectUnits(units:Unit[]){
    const own=units.filter(u=>!u.red && !u.dead)
    if(!own.length) return false
    this.placing=''; this.selectedUnits=own; this.selected=own[0]; this.msg=own.length+' unit dipilih'
    return true
  }""",1)
# when selected unit dies
s=s.replace("""    if(this.selected===u) this.selected=(u.red?this.ai:this.player).altar""",
"""    this.selectedUnits=this.selectedUnits.filter(x=>x!==u)
    if(this.selected===u) this.selected=this.selectedUnits[0] || (u.red?this.ai:this.player).altar""")
p.write_text(s,encoding='utf-8')
print('ok')
