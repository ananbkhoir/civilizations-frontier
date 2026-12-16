from pathlib import Path
p=Path('src/game.ts')
s=p.read_text(encoding='utf-8')
old="""  order(to:Point){
    if(!isUnit(this.selected)){this.msg='Pilih unit';return false}
    const u=this.selected
    // if military and clicked enemy, attack
    const foe=this.enemyAt(to,u.red)
    if(foe && this.canFight(u)){ return this.attack(u,foe) }
    if(!this.move(u,to)){ this.msg=deep(to.x,to.z)?'Air dalam â€" cari jalur toska':'Tujuan terhalang'; return false }
    this.msg=''; return true
  }"""
# locate by markers
start=s.find("  order(to:Point){")
end=s.find("  private enemyAt(", start)
if start<0 or end<0:
    print('NOT FOUND', start,end); raise SystemExit(1)
new="""  orderFrom(u:Unit,to:Point){
    if(u.red) return false
    const foe=this.enemyAt(to,u.red)
    if(foe && this.canFight(u)){ return this.attack(u,foe) }
    if(!this.move(u,to)){ this.msg=deep(to.x,to.z)?'Air dalam - cari jalur toska':'Tujuan terhalang'; return false }
    this.msg=''; return true
  }
  order(to:Point){
    if(!isUnit(this.selected)){this.msg='Pilih unit';return false}
    return this.orderFrom(this.selected as Unit,to)
  }
"""
p.write_text(s[:start]+new+s[end:],encoding='utf-8')
print('ok')
