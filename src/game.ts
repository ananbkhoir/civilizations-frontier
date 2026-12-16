// Tahap 3 â€” dikerjakan oleh OpenCode (Big Pickle), bukan ChatGPT.
// Melanjutkan fondasi Tahap 2.5 (ChatGPT) dengan loop Zaman Batu end-to-end.
import {N,bank,blue,red,activeFeaturesGrid,block,camps,deep,dist,features,height,index,local,nearest,obstacleRadius,point,resourceOf,resetFeatures,river,route,terrain,templePlots} from './land.ts'
import type {Point,Feature,Era} from './land.ts'

export const V=N*2

export type BuildKind='hut'|'warehouse'|'fightpit'|'stonecutter'|'temple'
export type UnitKind='worker'|'scout'|'warrior'|'slinger'|'maceman'
export type TrainJob='worker'|'scout'|'warrior'|'slinger'|'maceman'
export type EraCulture='europe'|'asia'
export type ResearchJob='shoes'|'berry'|'firewood'|'mace'|'leatherShoes'|'leatherSling'|'boneArmor'|'strength'|'wickerSling'|'storage'
export type Job=TrainJob|ResearchJob
export const templeRadius=1.88*3.2

export const buildDefs:Record<BuildKind,{name:string,food:number,wood:number,time:number,hp:number,radius:number}> = {
  hut:{name:'Hut',food:0,wood:40,time:8,hp:180,radius:1.88},
  warehouse:{name:'Warehouse',food:0,wood:120,time:20,hp:420,radius:2.2},
  fightpit:{name:'Fight Pit',food:0,wood:150,time:22,hp:520,radius:2.45},
  stonecutter:{name:'Stonecutter',food:0,wood:200,time:22,hp:460,radius:2.2},
  temple:{name:'Temple',food:0,wood:500,time:35,hp:700,radius:templeRadius},
}
export const trainDefs:Record<TrainJob,{name:string,food:number,wood:number,time:number,at:'altar'|'fightpit',pop:number}> = {
  worker:{name:'Worker',food:35,wood:0,time:12,at:'altar',pop:1},
  scout:{name:'Scout',food:40,wood:0,time:15,at:'altar',pop:1},
  warrior:{name:'Warrior',food:45,wood:0,time:16,at:'fightpit',pop:1},
  slinger:{name:'Slinger',food:50,wood:0,time:18,at:'fightpit',pop:1},
  maceman:{name:'Maceman',food:50,wood:30,time:20,at:'fightpit',pop:1},
}
export const researchDefs:Record<ResearchJob,{name:string,food:number,wood:number,iron?:number,time:number,at:BuildKind|'altar'|'eldersHouse'}> = {
  shoes:{name:'Fur Shoes',food:0,wood:60,time:18,at:'altar'},
  berry:{name:'Berry Comb',food:0,wood:80,time:20,at:'warehouse'},
  firewood:{name:'Firewood Ropes',food:0,wood:80,time:20,at:'warehouse'},
  mace:{name:'Mace',food:0,wood:100,time:25,at:'fightpit'},
  leatherShoes:{name:'Leather Shoes',food:50,wood:30,time:20,at:'fightpit'},
  leatherSling:{name:'Leather Sling',food:40,wood:40,time:20,at:'fightpit'},
  boneArmor:{name:'Bone Armor',food:60,wood:40,time:22,at:'stonecutter'},
  strength:{name:'Strength Training',food:80,wood:0,time:22,at:'stonecutter'},
  wickerSling:{name:'Wicker Sling',food:30,wood:60,time:20,at:'stonecutter'},
  storage:{name:'Storage / Gathering Upgrade',food:0,wood:80,iron:40,time:25,at:'eldersHouse'},
}
// Compatibility export for old UI/tests naming.
export const jobs = {
  worker:trainDefs.worker, scout:trainDefs.scout, shoes:researchDefs.shoes, hut:buildDefs.hut,
  warrior:trainDefs.warrior, slinger:trainDefs.slinger, maceman:trainDefs.maceman,
  warehouse:buildDefs.warehouse, fightpit:buildDefs.fightpit, stonecutter:buildDefs.stonecutter, temple:buildDefs.temple,
  berry:researchDefs.berry, firewood:researchDefs.firewood, mace:researchDefs.mace,
  leatherShoes:researchDefs.leatherShoes, leatherSling:researchDefs.leatherSling,
  boneArmor:researchDefs.boneArmor, strength:researchDefs.strength, wickerSling:researchDefs.wickerSling,
  storage:researchDefs.storage,
}

export const capacity=13
export const radius:Record<BuildingKind,number>={altar:3.25,bulwark:1.8,hut:1.88,warehouse:2.2,fightpit:2.45,stonecutter:2.2,temple:templeRadius,eldersHouse:templeRadius}
export const titles:Record<string,string>={
  altar:'Altar',bulwark:'Bulwark',hut:'Hut',warehouse:'Warehouse',fightpit:'Fight Pit',stonecutter:'Stonecutter',temple:'Temple',
  eldersHouse:"Elder's House",
  worker:'Worker',scout:'Scout',warrior:'Warrior',slinger:'Slinger',maceman:'Maceman',
  oak:'Pohon Oak',pine:'Pohon Pinus',cherry:'Pohon Ceri',stone:'Batu',berry:'Semak Beri',iron:'Deposit Besi'
}
export type BuildingKind=BuildKind|'altar'|'bulwark'|'eldersHouse'
export type RallyPoint=Point & {resource?:Feature}
export type QueueItem={job:Job,elapsed:number}
export type Building=Point & {kind:BuildingKind,red:boolean,hp:number,max:number,progress:number,rally?:RallyPoint,culture?:EraCulture,queue?:QueueItem[]}
export type UnitOrder=
  |{type:'move',to:Point}
  |{type:'build',building:Building}
  |{type:'gather',resource:Feature}
  |{type:'attack',target:Entity}
  |{type:'deliver',building:Building}
export type Unit=Point & {
  kind:UnitKind,red:boolean,hp:number,max:number,heading:number,walk:number,
  path:Point[],goal:Point,moving:boolean,working:boolean,resource?:Feature,site?:Building,
  carry:number,carryType?:'food'|'wood'|'iron',target?:Entity,attackCd:number,dead?:boolean,
  attackMove?:Point,depositTarget?:Building,orders?:UnitOrder[]
}
export type Entity=Building|Unit
export type Selectable = Entity | Feature
export const isUnit=(item:Selectable|undefined):item is Unit=> !!item && 'kind' in item && 'path' in (item as any)
export const isFeature=(item:Selectable|undefined):item is Feature=> !!item && 'stock' in (item as any) && !('hp' in (item as any))
export const isTrainJob=(job:string):job is TrainJob=> job in trainDefs
export const gatherReach=1.65
const buildReach=2.8
export const treeLinger=2.5
const isTree=(f:Feature)=>f.kind==='oak'||f.kind==='pine'||f.kind==='cherry'
const combatRange:Record<UnitKind,number>={worker:1.2,scout:1.1,warrior:1.3,slinger:6.5,maceman:1.35}
const combatDps:Record<UnitKind,number>={worker:4,scout:2,warrior:10,slinger:7,maceman:14}
const unitHp:Record<UnitKind,number>={worker:100,scout:100,warrior:130,slinger:95,maceman:170}
const unitSpeedBase:Record<UnitKind,number>={worker:2.4,scout:4.35,warrior:2.9,slinger:2.8,maceman:2.55}

function structure(kind:BuildingKind,p:Point,enemy:boolean,progress=kind==='altar'||kind==='bulwark'?1:0):Building{
  const hp=kind==='altar'?900:kind==='bulwark'?480:buildDefs[kind as BuildKind].hp
  return {kind,x:p.x,z:p.z,hp,max:hp,red:enemy,progress,queue:[]}
}
function isResearch(job:Job):job is ResearchJob{ return job in researchDefs }
function isTrain(job:Job):job is TrainJob{ return job in trainDefs }

export class Settlement{
  red:boolean
  altar:Building
  tower:Building
  buildings:Building[]=[]
  units:Unit[]=[]
  shoes=false; berry=false; firewood=false; mace=false; leatherShoes=false; leatherSling=false; boneArmor=false; strength=false; wickerSling=false
  storage=false
  era:Era='stone'
  culture?:EraCulture
  transition?:{culture:EraCulture,elapsed:number,temple:Building}
  threatened?:Unit
  towerShot=-1
  food=140
  wood=80
  iron=0
  sight=new Uint8Array(V*V)
  constructor(enemy:boolean){
    this.red=enemy
    this.altar=structure('altar',enemy?red:blue,enemy,1)
    this.tower=structure('bulwark',local(this.altar,6,-6),enemy,1)
    this.buildings=[this.altar,this.tower]
  }
  get workers(){return this.units.filter(u=>u.kind==='worker'&&!u.dead)}
  get scout(){return this.units.find(u=>u.kind==='scout'&&!u.dead)}
  get fighters(){return this.units.filter(u=>!['worker','scout'].includes(u.kind)&&!u.dead)}
  get huts(){return this.buildings.filter(b=>b.kind==='hut'&&b.progress===1).length}
  get limit(){return capacity+3*this.huts}
  get active(){return this.units.filter(u=>!u.dead).length}
  get queued(){return this.buildings.flatMap(b=>b.queue??[])}
  get reserved(){return this.queued.reduce((sum,q)=>sum+(isTrain(q.job)?trainDefs[q.job].pop:0),0)}
  get available(){return this.limit-this.active-this.reserved}
  get production(){
    const rates={food:0,wood:0,iron:0}
    for(const u of this.workers){
      const node=u.resource || (u as any)._resume
      if(!node || (!u.working && u.carry<=0)) continue
      const type=resourceOf(node,this.era)
      if(type) rates[type]+=this.gatherNodeRate(node)
    }
    return rates
  }
  hasBuilding(kind:BuildingKind){return this.buildings.some(b=>b.kind===kind&&b.progress===1)}
  hasResearch(job:ResearchJob){return (this as any)[job]===true}
  hasQueued(job:Job){return this.buildings.some(b=>(b.queue??[]).some(q=>q.job===job))}
  supports(job:Job,b:Building){
    if(b.red!==this.red||b.hp<=0||b.progress<1||!this.buildings.includes(b))return false
    if(isTrain(job)){
      const at=trainDefs[job].at
      if(at==='altar')return b.kind==='altar'||b.kind==='eldersHouse'
      return b.kind===at
    }
    const at=researchDefs[job].at
    if(at==='altar')return b.kind==='altar'
    if(at==='eldersHouse')return b.kind==='eldersHouse'
    return b.kind===at
  }
  targetBuilding(job:Job){
    return this.buildings.filter(b=>this.supports(job,b)).sort((a,b)=>(a.queue?.length??0)-(b.queue?.length??0))[0]
  }
  researchedCount(){return ['shoes','berry','firewood','mace','leatherShoes','leatherSling','boneArmor','strength','wickerSling','storage'].filter(k=>(this as any)[k]).length}
  speed(unit:Unit){
    let s=unitSpeedBase[unit.kind]
    if(unit.kind==='worker'&&this.shoes)s*=1.2
    if(unit.kind==='warrior'&&this.leatherShoes)s*=1.12
    return s
  }
  attackDelay(unit:Unit){
    return unit.kind==='slinger'?(this.leatherSling?1:1.2):.8
  }
  attackDamage(unit:Unit){
    return combatDps[unit.kind]*(1+(unit.kind==='slinger'&&this.wickerSling?.15:0)+(unit.kind==='warrior'&&this.strength?.15:0)+(unit.kind==='maceman'&&this.strength?.15:0))
  }
  carryCap(_u:Unit){return 10}
  gatherRate(type:'food'|'wood'|'iron'){
    if(type==='food')return this.berry?1.18:1
    if(type==='iron')return .7
    if(this.era==='bronze')return this.storage||this.firewood?1.6:1.2
    return .8*(this.firewood?1.18:1)
  }
  gatherNodeRate(f:Feature){
    const type=resourceOf(f,this.era)
    if(!type)return 0
    if(f.kind==='stone')return this.storage?1.2:1
    return this.gatherRate(type)
  }
  depositPoint(){ // nearest finished drop-off to altar by default
    const drops=this.buildings.filter(b=>b.progress===1&&(b===this.altar||b.kind==='warehouse'))
    return drops[0]||this.altar
  }
  reason(job:Job,building?:Building){
    if(building){
      if(building.progress<1)return 'Belum selesai'
      if(!this.supports(job,building))return 'Tidak tersedia di bangunan ini'
    }
    if(isResearch(job)){
      if(this.hasResearch(job))return 'Sudah diteliti'
      if(this.hasQueued(job))return 'Dalam antrean'
      const def=researchDefs[job]
      if(!building){
        if(def.at==='altar'&&!this.hasBuilding('altar'))return 'Perlu Altar'
        if(def.at==='eldersHouse'&&!this.hasBuilding('eldersHouse'))return "Perlu Elder's House"
        if(def.at!=='altar'&&def.at!=='eldersHouse'&&!this.hasBuilding(def.at as BuildingKind))
          return 'Perlu '+buildDefs[def.at as BuildKind].name
      }
      if(job==='leatherSling'&& !this.hasBuilding('stonecutter'))return 'Perlu Stonecutter'
      if(this.food<def.food)return 'Kurang pangan'
      if(this.wood<def.wood)return 'Kurang kayu'
      const iron=(def as any).iron||0
      if(iron&&this.iron<iron)return 'Kurang besi'
      return ''
    }
    const def=trainDefs[job]
    if(this.available<def.pop)return 'Perlu Hut'
    if(!building&&def.at==='fightpit'&&!this.hasBuilding('fightpit'))return 'Perlu Fight Pit'
    if(job==='slinger'&&!this.hasBuilding('stonecutter'))return 'Perlu Stonecutter'
    if(job==='maceman'&&!this.mace)return 'Perlu riset Mace'
    if(this.food<def.food)return 'Kurang pangan'
    if(this.wood<def.wood)return 'Kurang kayu'
    return ''
  }
  reasonBuild(kind:BuildKind){
    if(this.food<buildDefs[kind].food)return 'Kurang pangan'
    if(this.wood<buildDefs[kind].wood)return 'Kurang kayu'
    return ''
  }
  enqueue(job:Job,building?:Building){
    const target=building??this.targetBuilding(job)
    if(!target)return false
    const r=this.reason(job,target); if(r)return false
    const def=isResearch(job)?researchDefs[job]:trainDefs[job]
    this.food-=def.food; this.wood-=def.wood
    if(isResearch(job)&&(def as any).iron)this.iron-=(def as any).iron
    ;(target.queue??=[]).push({job,elapsed:0}); return true
  }
  enqueueMany(job:Job,count:number,buildings:Building[]=[]){
    const result={added:0,reason:''}
    for(let i=0;i<count;i++){
      if(isResearch(job)&&i>0)break
      const target=buildings.length?buildings[i%buildings.length]:undefined
      const why=this.reason(job,target)
      if(why){result.reason=why;break}
      if(!this.enqueue(job,target)){result.reason=why||'Tidak bisa';break}
      result.added++
    }
    return result
  }
  private refund(job:Job){
    const def=isResearch(job)?researchDefs[job]:trainDefs[job]
    this.food+=def.food; this.wood+=def.wood
    if(isResearch(job)&&(def as any).iron)this.iron+=(def as any).iron
  }
  cancel(building:Building,index:number){
    const q=building.queue
    if(!q||!Number.isInteger(index)||index<0||index>=q.length)return false
    if(index===0&&isTrain(q[0].job))return false
    const [item]=q.splice(index,1)
    this.refund(item.job)
    return true
  }
  cancelLast(building:Building,job:Job){
    const q=building.queue
    if(!q)return 0
    const floor=isResearch(job)?0:1
    for(let i=q.length-1;i>=floor;i--){
      if(q[i].job===job){ q.splice(i,1); this.refund(job); return 1 }
    }
    return 0
  }
  cancelAll(building:Building,job:Job){
    const q=building.queue
    if(!q)return 0
    let removed=0
    const floor=isResearch(job)?0:1
    for(let i=q.length-1;i>=floor;i--){
      if(q[i].job===job){ q.splice(i,1); this.refund(job); removed++ }
    }
    return removed
  }
  startEra(culture:EraCulture,temple:Building){
    if(this.era!=='stone'||this.transition||temple.kind!=='temple'||temple.red!==this.red||temple.progress<1||!this.buildings.includes(temple)||this.wood<500)return false
    this.wood-=500
    this.transition={culture,elapsed:0,temple}
    return true
  }
  cancelEra(){
    if(!this.transition)return false
    this.wood+=500
    this.transition=undefined
    return true
  }
  visible(p:Point){ return this.sight[Math.floor(p.z*2)*V+Math.floor(p.x*2)]>215 }
  reveal(){
    const s=this.sight
    for(let i=0;i<s.length;i++)if(s[i]>78)s[i]=78
    const circle=(p:Point,r:number)=>{
      const x0=Math.max(0,Math.floor((p.x-r)*2)),x1=Math.min(V,(p.x+r)*2)
      const z0=Math.max(0,Math.floor((p.z-r)*2)),z1=Math.min(V,(p.z+r)*2)
      for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
        const d=(x*.5+.25-p.x)**2+(z*.5+.25-p.z)**2
        if(d<r*r)s[z*V+x]=Math.max(s[z*V+x],Math.min(255,(r*r-d)*44/r))
      }
    }
    for(const b of this.buildings)if(b.progress===1)circle(b,b===this.altar?24:b.kind==='bulwark'?13:8)
    for(const u of this.units)if(!u.dead)circle(u,u.kind==='scout'?15:8)
  }
}

export class Game {
  t=0
  difficulty:number
  player=new Settlement(false)
  ai=new Settlement(true)
  sides=[this.player,this.ai]
  selected?:Selectable
  selectedUnits:Unit[]=[]
  selectedBuildings:Building[]=[]
  placing:BuildKind|''=''
  msg=''
  result=''
  grid=terrain.slice()
  revision=0
  resourcesRevision=0
  stones:{from:Building,to:Unit,at:number}[]=[]
  private nextSight=0
  private nextDecision:number
  private patrol=0
  private nextPatrol=30
  private preview?:{p:Point,u:Unit,kind:BuildKind,from:number,grid:Uint8Array<ArrayBuffer>,path:Point[]}

  constructor(difficulty=1){
    this.difficulty=difficulty
    this.nextDecision=[32,23,16][difficulty]
    resetFeatures()
    this.grid=activeFeaturesGrid()
    for(const b of this.buildings)block(this.grid,b,this.radiusOf(b.kind))
    // block stone deposits as obstacles? they are harvestable via wood resource; keep as obstacles in terrain already
    for(const side of this.sides)this.begin(side)
    this.selected=this.player.scout!
    this.reveal()
  }
  get buildings(){return [...this.player.buildings,...this.ai.buildings].filter(b=>b.hp>0)}
  get units(){return [...this.player.units,...this.ai.units].filter(u=>!u.dead)}
  get sight(){return this.player.sight}
  visible(p:Point){return this.player.visible(p)}
  radiusOf(kind:BuildingKind){return radius[kind]}
  reveal(){ for(const side of this.sides)side.reveal(); this.revision++ }

  private begin(side:Settlement){
    const resources=camps[Number(side.red)]
    for(const type of ['wood','food'] as const){
      for(const [i,f] of resources[type].entries()){
        const start=type==='wood'?local(side.altar,-5,3-2*i):local(side.altar,2*i-5,4)
        const u=this.spawn(side,'worker',start)
        this.gather(u,f)
      }
    }
    this.spawn(side,'scout',local(side.altar,6,2))
    side.enqueue('worker'); side.enqueue('worker')
  }
  private spawn(side:Settlement,kind:UnitKind,start:Point){
    const p=point(nearest(this.grid,start))
    const u:Unit={...p,kind,red:side.red,hp:unitHp[kind],max:unitHp[kind],heading:side.red?-1:.45,
      walk:0,goal:p,path:[],working:false,moving:false,carry:0,attackCd:0}
    side.units.push(u); return u
  }

  private train(side:Settlement,dt:number){
    for(const building of side.buildings){
      if(building.hp<=0||building.progress<1||!building.queue?.length)continue
      const q=building.queue[0]
      q.elapsed+=dt
      const def=isResearch(q.job)?researchDefs[q.job]:trainDefs[q.job]
      if(q.elapsed+1e-8<def.time)continue
      building.queue.shift()
      if(isResearch(q.job)){
        (side as any)[q.job]=true
        if(!side.red)this.msg=def.name+' selesai diteliti'
      }else{
        const job=q.job
        const p=local(building,4,side.units.length%5-2)
        const u=this.spawn(side,job,p)
        const rally=building.rally
        if(rally){
          let assigned=false
          if(job==='worker'&&rally.resource&&rally.resource.stock>0&&!rally.resource.gone&&resourceOf(rally.resource,side.era))
            assigned=this.gather(u,rally.resource)
          if(!assigned)this.move(u,rally,rally.resource?gatherReach:0)
        }else if(job==='worker'){
          const type=side.workers.filter(w=>w.resource && w.resource.kind==='berry').length<side.workers.length/2?'food':'wood'
          this.closest(u,type)
        }else if(!['worker','scout'].includes(job)){
          // rally to enemy altar direction
          const foe=side.red?this.player:this.ai
          this.move(u,local(foe.altar, -6, (side.fighters.length%6)-2))
        }
      }
    }
  }

  select(entity:Selectable){ 
    if(('red' in entity) && (entity as any).red) return; 
    this.placing=''
    this.selected=entity
    this.selectedUnits=('path' in (entity as any))? [entity as Unit]:[]
    this.selectedBuildings=('progress' in (entity as any))? [entity as Building]:[]
    this.msg=''
  }
  selectUnits(units:Unit[]){
    const own=units.filter(u=>!u.red && !u.dead)
    if(!own.length) return false
    this.placing=''; this.selectedUnits=own; this.selectedBuildings=[]; this.selected=own[0]; this.msg=own.length+' unit dipilih'
    return true
  }
  selectGroup(units:Unit[],buildings:Building[]=[]){
    const ownUnits=units.filter(u=>!u.red && !u.dead)
    const ownBuildings=buildings.filter(b=>!b.red && b.hp>0)
    if(!ownUnits.length && !ownBuildings.length) return false
    this.placing=''
    this.selectedUnits=ownUnits
    this.selectedBuildings=ownBuildings
    this.selected=ownUnits[0] || ownBuildings[0]
    this.msg=ownUnits.length && ownBuildings.length
      ?ownUnits.length+' unit · '+ownBuildings.length+' bangunan dipilih'
      :ownUnits.length?ownUnits.length+' unit dipilih':ownBuildings.length+' bangunan dipilih'
    return true
  }
  clearSelection(){
    this.placing=''
    this.selected=undefined
    this.selectedUnits=[]
    this.selectedBuildings=[]
    this.msg=''
  }
  setRally(b:Building,target:Point,resource?:Feature){
    if(b.red||(b.kind!=='altar'&&b.kind!=='fightpit'))return false
    b.rally={x:target.x,z:target.z}
    if(resource)b.rally.resource=resource
    this.msg=resource?'Rally point: '+titles[resource.kind]:'Rally point ditetapkan'
    return true
  }
  stop(u:Unit){
    u.resource=u.site=u.target=undefined
    u.attackMove=undefined
    u.depositTarget=undefined
    ;(u as any)._resume=undefined
    u.working=u.moving=false
    u.path=[]
    u.goal={x:u.x,z:u.z}
  }
  move(u:Unit,p:Point,reach=0){
    if(deep(p.x,p.z)||Math.min(p.x,p.z,N-p.x,N-p.z)<1)return false
    const path=route(this.grid,u,p,reach)
    if(reach?dist(path[0]||u,p)>reach+1.6:dist(path[0]||u,p)>1.6)return false
    this.stop(u); u.goal={x:p.x,z:p.z}; u.path=path; return true
  }
  orderFrom(u:Unit,to:Point){
    if(u.red) return false
    u.orders=undefined
    const foe=this.enemyAt(to,u.red)
    if(foe && this.canFight(u)){ return this.attack(u,foe) }
    if(!this.move(u,to)){ this.msg=deep(to.x,to.z)?'Air dalam - cari jalur toska':'Tujuan terhalang'; return false }
    this.msg=''; return true
  }
  order(to:Point){
    if(!this.selected||!isUnit(this.selected)){this.msg='Pilih unit';return false}
    return this.orderFrom(this.selected as Unit,to)
  }
  private enemyAt(p:Point,red:boolean):Entity|undefined{
    for(const u of this.units){ if(u.red===red) continue; if(dist(u,p)<1.2) return u }
    for(const b of this.buildings){ if(b.red===red) continue; if(dist(b,p)<this.radiusOf(b.kind)+.6) return b }
    return undefined
  }
  canFight(u:Unit){ return ['warrior','slinger','maceman','worker','scout'].includes(u.kind) }
  attack(u:Unit,target:Entity,keepAttackMove=false){
    if(!this.canFight(u)||target.red===u.red) return false
    const attackMove=keepAttackMove?u.attackMove:undefined
    this.stop(u)
    if(attackMove)u.attackMove=attackMove
    u.target=target; this.msg=''; return true
  }
  attackMoveOrder(u:Unit,to:Point){
    if(u.red||!this.canFight(u))return false
    if(!this.move(u,to))return false
    u.attackMove={x:to.x,z:to.z}
    this.msg=''
    return true
  }
  deliver(u:Unit,b:Building){
    if(u.kind!=='worker'||b.red||b.hp<=0||b.progress<1||u.carry<=0)return false
    const reach=this.depositReach(b)
    const path=route(this.grid,u,b,reach)
    if(dist(path[0]||u,b)>reach+1.6)return false
    const resume=u.resource||(u as any)._resume
    this.stop(u)
    u.depositTarget=b
    if(resume&&resume.stock>0)(u as any)._resume=resume
    u.goal={x:b.x,z:b.z}
    u.path=path
    return true
  }

  gather(u:Unit,f:Feature){
    const side=u.red?this.ai:this.player
    if(u.kind!=='worker'||!resourceOf(f,side.era)||f.stock<=0)return false
    const occupied=new Set(this.units.filter(v=>v!==u).map(v=>{ const p=v.path[0]||v; return index(p.x,p.z) }))
    const path=route(this.grid,u,f,gatherReach,occupied)
    if(path.length&&occupied.has(index(path[0].x,path[0].z)))return false
    if(dist(path[0]||u,f)>gatherReach)return false
    this.stop(u); u.resource=f; u.goal=f; u.path=path; return true
  }
  closest(u:Unit,type:'food'|'wood'|'iron'){
    const side=u.red?this.ai:this.player
    const options=features.filter(f=>resourceOf(f,side.era)===type&&f.stock>0&&side.visible(f))
    options.sort((a,b)=>dist(a,u)-dist(b,u))
    return options.some(f=>this.gather(u,f))
  }
  private nearestDrop(side:Settlement,u:Point){
    const drops=side.buildings.filter(b=>b.progress===1&&(b===side.altar||b.kind==='warehouse'))
    drops.sort((a,b)=>dist(a,u)-dist(b,u)); return drops[0]||side.altar
  }

  private sitePlan(p:Point,u:Unit,kind:BuildKind){
    const prev=this.preview,from=index(u.x,u.z)
    if(prev&&prev.p.x===p.x&&prev.p.z===p.z&&prev.u===u&&prev.kind===kind&&prev.from===from)return prev
    const grid=this.grid.slice(); block(grid,p,this.radiusOf(kind))
    const path=route(grid,u,p,this.buildReachFor(kind))
    this.preview={p:{...p},u,kind,from,grid,path}; return this.preview
  }
  private buildReachFor(kind:BuildingKind){ return Math.max(buildReach,this.radiusOf(kind)+.6) }
  placement(p:Point,u?:Selectable,kind:BuildKind=(this.placing||'hut') as BuildKind){
    u??=this.selected
    if(!u||!('red' in u)||u.kind!=='worker')return 'Pilih Worker'
    const side=u.red?this.ai:this.player,r=this.radiusOf(kind)
    const reason=side.reasonBuild(kind); if(reason) return reason
    if(Math.min(p.x,p.z,N-p.x,N-p.z)<r+2)return 'Di luar wilayah'
    if(!side.visible(p))return 'Jelajahi lokasi ini dahulu'
    if(this.buildings.some(b=>dist(b,p)<this.radiusOf(b.kind)+r+0.3))return 'Terlalu dekat bangunan'
    if(features.some(f=>!f.gone&&Math.abs(f.x-p.x)<r+3&&dist(f,p)<obstacleRadius(f)+r))return 'Lahan terhalang'
    if(this.units.some(v=>!v.dead&&dist(v,p)<r+.55))return 'Ada unit di lokasi'
    for(let a=0;a<16;a++){
      const x=p.x+r*Math.cos(a*Math.PI/8),z=p.z+r*Math.sin(a*Math.PI/8)
      if(bank(x,z)<4.25)return 'Jauhkan dari sungai'
      if(Math.abs(height(x,z)-height(p.x,p.z))>.4)return 'Lahan terlalu curam'
      if(!side.visible({x,z}))return 'Jelajahi lokasi ini dahulu'
    }
    const plan=this.sitePlan(p,u,kind)
    if(plan.grid[index(u.x,u.z)]||dist(plan.path[0]||u,p)>this.buildReachFor(kind))return 'Lokasi tidak terjangkau'
    return ''
  }
  private createBuilding(u:Unit,p:Point,kind:BuildKind){
    const reason=this.placement(p,u,kind)
    if(reason){if(!u.red)this.msg=reason;return}
    const side=u.red?this.ai:this.player
    const b=structure(kind,p,u.red,0)
    const plan=this.sitePlan(p,u,kind)
    this.grid=plan.grid; this.preview=undefined
    side.wood-=buildDefs[kind].wood; side.food-=buildDefs[kind].food
    side.buildings.push(b)
    for(const v of this.units)if(v.path.length){ const reach=v.site?this.buildReachFor(v.site.kind):v.resource?gatherReach:0; v.path=route(this.grid,v,v.goal,reach) }
    if(!u.red){this.placing=''; this.msg='Fondasi '+buildDefs[kind].name+' ditempatkan'}
    return {b,plan}
  }
  placeBuild(u:Unit,p:Point,kind:BuildKind=(this.placing||'hut') as BuildKind){
    return this.createBuilding(u,p,kind)?.b
  }
  build(u:Unit,p:Point,kind:BuildKind=(this.placing||'hut') as BuildKind){
    const placed=this.createBuilding(u,p,kind)
    if(!placed)return false
    this.stop(u); u.site=u.goal=placed.b; u.path=placed.plan.path
    return true
  }
  resume(u:Unit,b:Building){
    if(u.kind!=='worker'||u.red!==b.red||b.progress>=1)return false
    const reach=this.buildReachFor(b.kind)
    const path=route(this.grid,u,b,reach)
    if(dist(path[0]||u,b)>reach)return false
    this.stop(u); u.site=u.goal=b; u.path=path; return true
  }

  private killUnit(u:Unit){
    if(u.dead) return
    u.dead=true; u.hp=0; u.path=[]; u.working=false; u.moving=false; u.target=undefined
    const side=u.red?this.ai:this.player
    side.units=side.units.filter(x=>x!==u)
    this.selectedUnits=this.selectedUnits.filter(x=>x!==u)
    if(this.selected===u) this.selected=this.selectedUnits[0] || this.selectedBuildings[0] || (u.red?this.ai:this.player).altar
    this.msg=titles[u.kind]+(u.red?' lawan':'')+' gugur'
  }
  private damageBuilding(b:Building,amount:number,attackerRed:boolean){
    if(b.hp<=0) return
    b.hp=Math.max(0,b.hp-amount)
    if(b.hp>0) return
    // destroyed
    const side=b.red?this.ai:this.player
    side.buildings=side.buildings.filter(x=>x!==b)
    if(side.transition?.temple===b)side.cancelEra()
    this.selectedBuildings=this.selectedBuildings.filter(x=>x!==b)
    if(this.selected===b) this.selected=this.selectedUnits[0] || this.selectedBuildings[0] || (side.altar.hp>0?side.altar:undefined)
    // unblock grid for non-altar/bulwark built structures
    if(b.kind!=='altar'&&b.kind!=='bulwark'){
      // rebuild grid simply
      this.rebuildGrid()
    }
    if(b===side.altar){
      this.result=b.red?titles[b.kind]+' lawan telah jatuh.':titles[b.kind]+' desamu telah jatuh.'
    }else this.msg=titles[b.kind]+(b.red?' lawan':'')+' hancur'
  }
  private rebuildGrid(){
    this.grid=activeFeaturesGrid()
    for(const b of this.buildings) if(b.hp>0) block(this.grid,b,this.radiusOf(b.kind))
  }
  private updateResources(){
    let gridDirty=false
    for(const f of features){
      if(f.stock>0)continue
      f.stock=0
      if(isTree(f)){
        f.felled=true
        if(f.depletedAt===undefined)f.depletedAt=this.t
        if(!f.gone&&this.t-f.depletedAt>=treeLinger){
          f.gone=true
          gridDirty=true
          this.resourcesRevision++
        }
      }else if(!f.gone){
        if(f.kind==='iron'&&f.depletedAt===undefined)f.depletedAt=this.t
        f.gone=true
        gridDirty=true
        this.resourcesRevision++
      }
      if(this.selected===f){
        this.selectedUnits=[]
        this.selectedBuildings=[]
        this.selected=undefined
      }
    }
    if(gridDirty)this.rebuildGrid()
  }
  private nextOrder(u:Unit){
    if(!u.orders?.length)return
    while(u.orders.length){
      const order=u.orders.shift()!
      if(order.type==='move'){
        if(this.move(u,order.to))return
      }else if(order.type==='build'){
        const b=order.building
        if(u.kind==='worker'&&b&&b.hp>0&&b.progress<1&&this.resume(u,b))return
      }else if(order.type==='gather'){
        const f=order.resource
        if(u.kind==='worker'&&f&&f.stock>0&&!f.gone&&this.gather(u,f))return
      }else if(order.type==='attack'){
        const t=order.target
        const dead=('dead' in t&&(t as Unit).dead)||t.hp<=0
        if(!dead&&this.attack(u,t))return
      }else{
        const b=order.building
        if(u.kind==='worker'&&b&&b.hp>0&&b.progress>=1&&u.carry>0&&this.deliver(u,b))return
      }
    }
  }
  private nearestEnemy(u:Unit,radius:number){
    let best:Entity|undefined,bestD=radius
    for(const v of this.units){
      if(v.red===u.red||v.dead)continue
      const d=dist(u,v)
      if(d<bestD){best=v;bestD=d}
    }
    for(const b of this.buildings){
      if(b.red===u.red||b.hp<=0)continue
      const d=dist(u,b)-this.radiusOf(b.kind)
      if(d<bestD){best=b;bestD=d}
    }
    return best
  }

  private updateUnit(side:Settlement,u:Unit,dt:number){
    if(u.dead) return
    u.working=u.moving=false
    u.attackCd=Math.max(0,u.attackCd-dt)
    if(u.site && (u.site.progress>=1 || u.site.hp<=0)){ this.stop(u); }
    if(!u.path.length&&!u.resource&&!u.site&&!u.target&&!u.attackMove&&!u.depositTarget&&!(u as any)._resume)this.nextOrder(u)

    // combat target
    if(u.target){
      const t=u.target
      const dead = ('dead' in t && (t as Unit).dead) || t.hp<=0
      if(dead){
        u.target=undefined
        if(u.orders?.length){ this.stop(u); this.nextOrder(u); return }
        if(u.attackMove){
          const dest=u.attackMove
          if(dist(u,dest)<=1.6)this.stop(u)
          else if(this.move(u,dest))u.attackMove=dest
          else this.stop(u)
        }
      }
      else{
        const tr = 'kind' in t && !isUnit(t as any) ? this.radiusOf((t as Building).kind) : 0
        const range=combatRange[u.kind]+tr
        if(dist(u,t)>range){
          // chase
          const path=route(this.grid,u,t,Math.max(0,range-0.2))
          u.path=path; u.goal={x:t.x,z:t.z}; u.moving=true
        }else{
          u.path=[]; u.heading=Math.atan2(t.x-u.x,t.z-u.z)
          if(u.attackCd<=0){
            const dmg=side.attackDamage(u)
            if(isUnit(t)) this.damageUnit(t as Unit, dmg)
            else this.damageBuilding(t as Building, dmg, u.red)
            u.attackCd = side.attackDelay(u)
          }
          return
        }
      }
    }
    if(u.attackMove&&!u.target){
      if(!u.path.length&&dist(u,u.attackMove)<=1.6){ u.attackMove=undefined }
      else{
        const enemy=this.nearestEnemy(u,6)
        if(enemy&&this.canFight(u)){ this.attack(u,enemy,true); return }
      }
    }

    const targetPt=u.path.at(-1)
    if(targetPt){
      const len=dist(targetPt,u)
      if(len<.001){u.path.pop();return}
      const step=Math.min(len,dt*side.speed(u))
      u.heading=Math.atan2(targetPt.x-u.x,targetPt.z-u.z)
      u.x+=(targetPt.x-u.x)*step/len
      u.z+=(targetPt.z-u.z)*step/len
      u.walk+=step*4.6
      u.moving=true
      if(step===len)u.path.pop()
      return
    }

    // Auto-deposit only when explicitly in gather-resume mode or ordered to a drop-off.
    if(u.kind==='worker' && u.carry>0 && !u.resource && !u.site && !u.path.length && ((u as any)._resume || u.depositTarget)){
      const chosen=u.depositTarget&&u.depositTarget.progress>=1&&u.depositTarget.hp>0?u.depositTarget:undefined
      const drop=chosen||this.nearestDrop(side,u)
      const reach=this.depositReach(drop)
      if(dist(u,drop)>reach+0.2){ u.goal=drop; u.path=route(this.grid,u,drop,reach); return }
      if(u.carryType==='food') side.food+=u.carry
      else if(u.carryType==='iron') side.iron+=u.carry
      else side.wood+=u.carry
      const type=u.carryType
      u.carry=0; u.carryType=undefined
      const prev=(u as any)._resume as Feature|undefined
      ;(u as any)._resume=undefined
      u.depositTarget=undefined
      if(u.orders?.length){ this.stop(u); return }
      if(prev && prev.stock>0 && type && this.gather(u,prev)) return
      if(type) this.closest(u,type)
      return
    }

    const job=u.resource||u.site
    if(!job) return
    if('stock' in job){ // resource
      const f=job as Feature
      if(f.stock<=0){ this.stop(u); if(!side.red) this.msg='Sumber daya habis'; if(u.orders?.length)return; this.closest(u, resourceOf(f,side.era)||'wood'); return }
      if(dist(u,f)>gatherReach+.01){ this.stop(u); return }
      const type=resourceOf(f,side.era)
      if(!type){ this.stop(u); return }
      // Tahap 3: finite node -> carry -> deposit at drop-off -> resume same node.
      if(u.carry>0 && u.carryType && u.carryType!==type){ this.deposit(u,f); return }
      if(u.carry>=side.carryCap(u)){ this.deposit(u,f); return }
      u.heading=Math.atan2(f.x-u.x,f.z-u.z)
      u.working=true
      const take=Math.min(dt*side.gatherNodeRate(f), f.stock, side.carryCap(u)-u.carry)
      u.carry+=take; u.carryType=type; f.stock-=take
      if(f.stock<=0){ f.stock=0; u.working=false }
      if(u.carry>=side.carryCap(u)-1e-6 || f.stock<=0){ u.working=false; this.deposit(u,f); }
      if(f.stock<=0 && !side.red) this.msg='Sumber daya habis'
    }else{
      const b=job as Building
      if(dist(u,b)>this.buildReachFor(b.kind)+.01){ this.stop(u); return }
      u.heading=Math.atan2(b.x-u.x,b.z-u.z)
      u.working=true
      b.progress=Math.min(1,b.progress+dt/buildDefs[b.kind as BuildKind].time)
      if(b.progress>=1-1e-8){ b.progress=1; this.stop(u); if(!side.red) this.msg=titles[b.kind]+' selesai dibangun' }
    }
  }
  private depositReach(b:Building){ return this.radiusOf(b.kind)+1.4 }
  private deposit(u:Unit, prev?:Feature){
    const side=u.red?this.ai:this.player
    const drop=this.nearestDrop(side,u)
    const resume=prev ?? u.resource ?? (u as any)._resume
    this.stop(u); u.goal=drop; u.path=route(this.grid,u,drop,this.depositReach(drop))
    if(resume && resume.stock>0) (u as any)._resume=resume
  }
  private damageUnit(u:Unit,amount:number){
    if(u.dead) return
    const side=u.red?this.ai:this.player
    if(side.boneArmor&&['warrior','slinger','maceman'].includes(u.kind))amount*=.85
    u.hp-=amount
    if(u.hp<=0) this.killUnit(u)
  }

  private buildSite(side:Settlement,builder:Unit,kind:BuildKind){
    const plot=templePlots[Number(side.red)]
    const keepPlotClear=kind!=='temple'&&side.era==='stone'&&!side.hasBuilding('temple')
    const safe=(p:Point)=>!keepPlotClear||dist(p,plot)>this.radiusOf('temple')+this.radiusOf(kind)+.6
    if(kind==='temple'&&this.build(builder,plot,kind))return true
    for(const [x,z] of [[7,6],[1,-6],[10,2],[-4,5],[10,-8],[-8,3],[5,9]])
      if(safe(local(side.altar,x,z))&&this.build(builder,local(side.altar,x,z),kind))return true
    for(let r=10;r<=30;r+=2){
      for(let a=0;a<16;a++){
        const ang=a*Math.PI/8
        const p=local(side.altar,Math.cos(ang)*r,Math.sin(ang)*r)
        if(safe(p)&&this.build(builder,p,kind))return true
      }
    }
    return false
  }

  // AI uses same rules/costs.
  private decide(){
    const side=this.ai; const foe=this.player
    if(this.t<this.nextDecision) return
    this.nextDecision=this.t+[10,7,4.5][this.difficulty]

    if(side.scout && this.t>=this.nextPatrol){
      const stops=[{x:river(56)+6,z:56},{x:river(56)-7,z:56},{x:64,z:27},{x:74,z:50},local(foe.altar,0,0)]
      this.move(side.scout,stops[this.patrol++%stops.length]); this.nextPatrol=this.t+18
    }

    // build economy/military buildings
    const want:(BuildKind)[]=[]
    if(!side.hasBuilding('warehouse') && !side.buildings.some(b=>b.kind==='warehouse')) want.push('warehouse')
    if(side.era==='stone' && !side.hasBuilding('temple') && !side.buildings.some(b=>b.kind==='temple')) want.push('temple')
    if(side.huts<2 && !side.buildings.some(b=>b.kind==='hut'&&b.progress<1)) want.push('hut')
    if(side.hasBuilding('warehouse') && !side.hasBuilding('fightpit') && !side.buildings.some(b=>b.kind==='fightpit')) want.push('fightpit')
    if(side.hasBuilding('fightpit') && !side.hasBuilding('stonecutter') && !side.buildings.some(b=>b.kind==='stonecutter')) want.push('stonecutter')
    if(side.hasBuilding('fightpit') && side.huts<3 && !side.buildings.some(b=>b.kind==='hut'&&b.progress<1)) want.push('hut')
    const builder=side.workers.find(u=>!u.resource&&!u.site&&u.carry===0) || side.workers[0]
    if(builder && want.length){
      const kind=want[0]
      if(!side.reasonBuild(kind)){
        this.buildSite(side,builder,kind)
      }
    }
    if(side.era==='stone'&&!side.transition){
      const temple=side.buildings.find(b=>b.kind==='temple'&&b.progress===1)
      if(temple&&side.wood>=500)side.startEra(side.red?'europe':'asia',temple)
    }

    // assign idle workers
    for(const u of side.workers){
      if(u.site || u.path.length || u.target) continue
      if(u.carry>=side.carryCap(u)){ this.deposit(u); continue }
      if(u.resource && u.resource.stock>0) continue
      const needFood = side.food < side.wood*0.9 || side.workers.filter(w=>w.carryType==='food'||(w.resource && resourceOf(w.resource,side.era)==='food')).length < Math.ceil(side.workers.length/2)
      const ironWorkers = side.workers.filter(w=>w.carryType==='iron'||(w.resource&&resourceOf(w.resource,side.era)==='iron')).length
      const needIron = side.era==='bronze'&&ironWorkers<Math.max(2,Math.floor(side.workers.length*.25))
      const type: 'food'|'wood'|'iron'=needIron?'iron':needFood?'food':'wood'
      if(!this.closest(u,type)&&type!=='wood')this.closest(u,'wood')
    }

    // research
    if(!side.shoes) side.enqueue('shoes')
    if(side.hasBuilding('warehouse') && !side.berry) side.enqueue('berry')
    if(side.hasBuilding('warehouse') && !side.firewood) side.enqueue('firewood')
    if(side.hasBuilding('fightpit') && !side.mace) side.enqueue('mace')
    if(side.hasBuilding('fightpit') && !side.leatherShoes) side.enqueue('leatherShoes')
    if(side.hasBuilding('fightpit') && !side.leatherSling) side.enqueue('leatherSling')
    if(side.hasBuilding('stonecutter') && !side.strength) side.enqueue('strength')
    if(side.hasBuilding('stonecutter') && !side.wickerSling) side.enqueue('wickerSling')
    if(side.hasBuilding('stonecutter') && !side.boneArmor) side.enqueue('boneArmor')
    if(side.era==='bronze' && !side.storage) side.enqueue('storage')

    // train
    if(side.queued.length<2){
      if(side.available>0 && side.workers.length < 9 + side.huts*2) side.enqueue('worker')
      if(side.hasBuilding('fightpit') && side.available>0){
        if(side.mace && side.food>=80 && side.wood>=40) side.enqueue('maceman')
        else if(side.hasBuilding('stonecutter') && side.food>=60) side.enqueue('slinger')
        else if(side.food>=50) side.enqueue('warrior')
      }
      if(!side.scout && side.available>0) side.enqueue('scout')
    }

    // attack
    const army=side.fighters.filter(u=>!u.target && !u.path.length)
    const threshold = this.difficulty===2?3:this.difficulty===1?4:6
    if(side.fighters.length>=threshold || this.t>360){
      for(const u of army){ this.attack(u, foe.altar) }
    }
    // defend nearby enemies
    for(const u of side.fighters){
      if(u.target) continue
      const threat=foe.units.find(e=>!e.dead && dist(e,side.altar)<18)
      if(threat) this.attack(u,threat)
    }
  }

  private defend(owner:Settlement,visitor:Settlement,dt:number){
    const tower=owner.tower
    visitor.threatened=undefined
    if(tower.hp<=0) return
    const target=visitor.units.find(u=>!u.dead&&dist(u,tower)<=8&&owner.visible(u))
    if(!target) return
    visitor.threatened=target
    if(this.t-owner.towerShot>=.45){
      owner.towerShot=this.t
      this.stones.push({from:tower,to:target,at:this.t})
    }
    this.damageUnit(target, dt*9)
  }
  private canStand(x:number,z:number){
    return x>=1&&z>=1&&x<=N-1&&z<=N-1&&!deep(x,z)&&!this.grid[index(x,z)]
  }
  private separateUnits(){
    const units=this.units,min=.85
    const movable=(u:Unit)=>u.path.length===0&&!u.working
    for(let pass=0;pass<3;pass++){
      let moved=false
      for(let i=0;i<units.length;i++){
        const a=units[i]
        for(let j=i+1;j<units.length;j++){
          const b=units[j]
          let dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
          if(d>=min)continue
          if(d<1e-5){
            const angle=(i*2.39+j*1.73)%(Math.PI*2)
            dx=Math.cos(angle);dz=Math.sin(angle);d=1
          }
          const push=Math.min(min-d,.12)/2,ux=dx/d,uz=dz/d
          const ax=a.x-ux*push,az=a.z-uz*push
          const bx=b.x+ux*push,bz=b.z+uz*push
          if(movable(a)&&this.canStand(ax,az)){a.x=ax;a.z=az;moved=true}
          if(movable(b)&&this.canStand(bx,bz)){b.x=bx;b.z=bz;moved=true}
        }
      }
      if(!moved)break
    }
  }
  private updateEra(side:Settlement,dt:number){
    const transition=side.transition
    if(!transition)return
    const temple=transition.temple
    if(!side.buildings.includes(temple)||temple.hp<=0||temple.progress<1){ side.cancelEra(); return }
    transition.elapsed+=dt
    if(transition.elapsed<90)return
    const oldAltar=side.altar
    temple.kind='eldersHouse'
    temple.culture=transition.culture
    side.culture=transition.culture
    side.era='bronze'
    side.transition=undefined
    if(oldAltar!==temple){
      oldAltar.hp=0
      side.buildings=side.buildings.filter(b=>b!==oldAltar)
      for(const u of side.units)if(u.depositTarget===oldAltar)u.depositTarget=temple
      if(this.selected===oldAltar)this.selected=temple
      this.selectedBuildings=[...new Set(this.selectedBuildings.map(b=>b===oldAltar?temple:b))].filter(b=>b.hp>0)
    }
    side.altar=temple
    this.rebuildGrid()
    this.reveal()
    if(!side.red)this.msg='Zaman Perunggu · '+(side.culture==='europe'?'Europe':'Asia')
  }

  tick(dt:number){
    if(this.result) return
    if(this.player.altar.hp<=0||this.ai.altar.hp<=0){
      this.result=this.player.altar.hp<=0
        ?titles[this.player.altar.kind]+' desamu telah jatuh.'
        :titles[this.ai.altar.kind]+' lawan telah jatuh.'
      return
    }
    this.t+=dt
    this.decide()
    for(const side of this.sides){
      this.train(side,dt)
      this.updateEra(side,dt)
      for(const u of [...side.units]) this.updateUnit(side,u,dt)
    }
    this.separateUnits()
    this.updateResources()
    this.defend(this.player,this.ai,dt)
    this.defend(this.ai,this.player,dt)
    this.stones=this.stones.filter(a=>this.t-a.at<.6&&a.from.hp>0)
    // cleanup depleted resources (leave object but stock 0; renderer will hide/gray)
    if(this.t>=this.nextSight){this.reveal();this.nextSight=this.t+.1}
  }
}
