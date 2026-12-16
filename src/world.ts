import * as T from 'three'
import {shallows,bank,clamp,dist,features,floorY,height,N,random,roadDist,resourceOf} from './land.ts'
import type {Point,Feature} from './land.ts'
import {Game,V,radius,titles,isFeature,isUnit} from './game.ts'
import type {Unit,Building,Entity} from './game.ts'
import {visibility,shade,terrainMap,landMesh,water,miniTerrain} from './terrain.ts'
import {tree,stoneBuilding,character,clump,bush} from './models.ts'

const aspect=1672/941
const right=new T.Vector3(.835,0,-.55).normalize()
const back=new T.Vector3(-right.z,0,right.x)
const pitch=.708
const look=back.clone().multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
const sky=0x101822
const make=(s:string)=>document.querySelector<HTMLCanvasElement>(s)!
const temp=new T.Object3D()
const matrix=(x:number,y:number,z:number,size=1,angle=0)=>{
  temp.position.set(x,y,z)
  temp.rotation.set(0,angle,0)
  temp.scale.setScalar(size)
  temp.updateMatrix()
  return temp.matrix
}
const hidden=new T.Matrix4().makeScale(0,0,0)
const featureMatrix=(f:Feature,angle:number,felled:boolean)=>{
  temp.position.set(f.x,height(f.x,f.z),f.z)
  temp.rotation.order='YXZ'
  temp.rotation.set(felled?1.45:0,angle,0)
  temp.scale.setScalar(f.size)
  temp.updateMatrix()
  return temp.matrix
}

export class World {
  renderer=new T.WebGLRenderer({canvas:make('#world'),antialias:true,alpha:false,powerPreference:'high-performance'})
  scene=new T.Scene()
  camera=new T.OrthographicCamera(-1,1,1,-1,.5,260)
  focus=new T.Vector3()
  width=45
  sun=new T.DirectionalLight(0xffe5b2,2.45)
  clock={value:0}
  sight=visibility(new Uint8Array(V*V))
  paint=shade(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),this.sight)
  land:T.Mesh
  raycaster=new T.Raycaster()
  atlas=terrainMap()
  miniData=miniTerrain(this.atlas)
  mini=make('#mini').getContext('2d')!
  hud=make('#labels').getContext('2d')!
  pic=this.mini.createImageData(V,V)
  characters=[character(false,false),character(false,true),character(true,false),character(true,true)]
  figures=new Map<Unit,T.Group>()
  buildings=new Map<Building,T.Mesh>()
  shapes=[false,true].map(enemy=>({
    altar:stoneBuilding('altar',enemy),bulwark:stoneBuilding('bulwark',enemy),
    hut:stoneBuilding('hut',enemy),foundation:stoneBuilding('foundation',enemy),
    warehouse:stoneBuilding('warehouse',enemy),fightpit:stoneBuilding('fightpit',enemy),
    stonecutter:stoneBuilding('stonecutter',enemy),temple:stoneBuilding('temple',enemy),
    elderEurope:stoneBuilding('elderEurope',enemy),elderAsia:stoneBuilding('elderAsia',enemy),
  }))
  flames=new Map<Building,T.Group>()
  ember=new T.IcosahedronGeometry(1)
  fire=[0xff6008,0xffaa12,0xffec73].map(color=>new T.MeshBasicMaterial({color}))
  outlines:T.Mesh[]=[]
  resourceOutline=new T.Mesh(this.ringGeometry(),new T.MeshBasicMaterial({color:0x9dfffd,transparent:true,opacity:.92,depthTest:false}))
  private ringGeometry(){return new T.RingGeometry(.965,1,64).rotateX(-Math.PI/2)}
  hint=new T.Mesh(this.shapes[0].hut,new T.MeshLambertMaterial({transparent:true,opacity:.74,depthWrite:true,side:T.DoubleSide}))
  ring=new T.RingGeometry(.93,1,48).rotateX(-Math.PI/2)
  selection=new T.MeshBasicMaterial({color:0x9dfffd,depthTest:false,transparent:true})
  pulse=new T.Mesh(this.ring,new T.MeshBasicMaterial({color:0xffec9b,transparent:true,depthTest:false}))
  sent=-10
  revision=-1
  lastMini=-1
  pointer?:T.Vector2
  preview?:Point
  previewPointer?:T.Vector2
  sectors=new Map<number,T.Group>()
  featureSlots=new Map<Feature,{mesh:T.InstancedMesh,index:number,angle:number,felled:boolean,gone:boolean}>()
  featureMeshes:T.InstancedMesh[]=[]
  lastResourceRevision=-1
  constructor(){
    const r=this.renderer
    this.resize()
    r.setClearColor(sky)
    r.shadowMap.enabled=true
    r.shadowMap.type=T.PCFShadowMap
    this.scene.add(new T.HemisphereLight(0xfff4e6,0xb4c5ee,1.56),this.sun,this.sun.target)
    this.sun.castShadow=true
    this.sun.shadow.mapSize.set(2048,2048)
    Object.assign(this.sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:.5,far:175})
    this.sun.shadow.camera.updateProjectionMatrix()
    this.sun.shadow.normalBias=.045
    this.sun.shadow.bias=-.00028
    this.land=landMesh(this.atlas,this.sight)
    this.scene.add(this.land,water(this.sight,this.clock),this.hint,this.pulse)
    this.scenery()
    this.resourceOutline.renderOrder=2
    this.scene.add(this.resourceOutline)
    this.portraits()
  }
  // Render portraits once with the game models. No external textures or server needed.
  private portraits(){
    const scene=new T.Scene()
    const light=new T.DirectionalLight(0xffe1ac,2.7)
    light.position.set(4,8,6)
    scene.add(light,new T.HemisphereLight(0xfff3db,0xcbd4ff,1.65))
    const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
    const icon=document.createElement('canvas')
    icon.width=icon.height=160
    this.renderer.setSize(160,160,false)
    for(const kind of ['worker','scout','altar','bulwark','hut'] as const){
      const unit=kind==='worker'||kind==='scout'
      const group=new T.Group()
      if(unit){
        const [body,,arm]=this.characters[kind==='worker'?2:0]
        group.add(new T.Mesh(body,material))
        for(const s of [-1,1]){
          const m=new T.Mesh(arm,material)
          m.position.set(.304*s,1,0)
          group.add(m)
        }
      }else group.add(new T.Mesh(this.shapes[0][kind],material))
      scene.add(group)
      const d={worker:.64,scout:.85,altar:3.65,bulwark:3.72,hut:2.33}[kind]
      const y={worker:1.25,scout:1.44,altar:2.18,bulwark:3.06,hut:1.35}[kind]
      const camera=new T.OrthographicCamera(-d,d,d,-d,.1,55)
      camera.position.set(unit?-5:5,y+(unit?1.8:7),13)
      camera.lookAt(0,y,0)
      this.renderer.setClearColor(0x1c2834)
      this.renderer.render(scene,camera)
      icon.getContext('2d')!.drawImage(this.renderer.domElement,0,0)
      document.documentElement.style.setProperty('--'+kind,'url('+icon.toDataURL()+')')
      scene.remove(group)
    }
    material.dispose()
    this.renderer.setClearColor(sky)
    this.resize()
  }
  resize(){
    const scale=Math.min(1.25,Math.min(innerWidth/1672,innerHeight/941)*devicePixelRatio)
    this.renderer.setSize(Math.round(1672*scale),Math.round(941*scale),false)
  }
  reset(){
    this.width=45
    this.center({x:36,z:61})
    this.sent=-10
    this.revision=this.lastMini=-1
    this.lastResourceRevision=-1
    this.pointer=undefined
  }
  private scenery(){
    const rng=random(108)
    // Cull scenery in sectors. The terrain stays continuous under the fog.
    const batches=new Map<number,Map<T.BufferGeometry,T.Matrix4[]>>()
    const add=(geom:T.BufferGeometry,m:T.Matrix4)=>{
      const key=Math.floor(m.elements[12]/16)+7*Math.floor(m.elements[14]/16)
      if(!batches.has(key))batches.set(key,new Map())
      const sector=batches.get(key)!
      if(!sector.has(geom))sector.set(geom,[])
      sector.get(geom)!.push(m.clone())
    }
    const featureBatches=new Map<string,{geometry:T.BufferGeometry,items:{feature:Feature,angle:number}[]}>()
    for(const f of features){
      const v=Math.floor(rng()*4),key=f.kind+v
      if(!featureBatches.has(key))featureBatches.set(key,{geometry:f.kind==='berry'?bush(v):tree(f.kind,v),items:[]})
      featureBatches.get(key)!.items.push({feature:f,angle:rng()*6})
    }
    for(const batch of featureBatches.values()){
      const mesh=new T.InstancedMesh(batch.geometry,this.paint,batch.items.length)
      mesh.castShadow=mesh.receiveShadow=true
      batch.items.forEach((item,i)=>{
        mesh.setMatrixAt(i,featureMatrix(item.feature,item.angle,false))
        this.featureSlots.set(item.feature,{mesh,index:i,angle:item.angle,felled:false,gone:false})
      })
      mesh.instanceMatrix.needsUpdate=true
      this.scene.add(mesh)
      this.featureMeshes.push(mesh)
    }
    const grasses=[clump(0),clump(1),clump(2)],pebbles=tree('stone',2)
    for(let j=0;j<9400;j++){
      const x=rng()*N,z=rng()*N,h=height(x,z)
      if(h<-.24)continue
      if(shallows(x,z)){if(rng()<.46)add(pebbles,matrix(x,h+.04,z,.1+rng()*.17,rng()*6));continue}
      if(bank(x,z)<4.38||rng()<.11){
        add(pebbles,matrix(x,h,z,(bank(x,z)<4.38?.65:.18)*rng()+.06,rng()*6))
      }else if(roadDist(x,z)>1.08&&h<2.5){
        add(grasses[Math.floor(rng()*2.23)],matrix(x,h-.045,z,.4+rng()*.69,rng()*6))
      }
    }
    for(const [key,sector] of batches){
      const group=new T.Group()
      this.sectors.set(key,group)
      for(const [geometry,items] of sector){
        const batch=new T.InstancedMesh(geometry,this.paint,items.length)
        items.forEach((m,i)=>batch.setMatrixAt(i,m))
        batch.castShadow=!grasses.includes(geometry)&&geometry!==pebbles
        batch.receiveShadow=true
        group.add(batch)
      }
      this.scene.add(group)
    }
  }
  center(p:Point){
    this.previewPointer=undefined
    this.focus.set(clamp(p.x,0,N),.17,clamp(p.z,0,N))
    this.camera.position.copy(this.focus).addScaledVector(look,120)
    this.camera.lookAt(this.focus)
    this.camera.left=-(this.camera.right=this.width/2)
    this.camera.bottom=-(this.camera.top=this.width/2/aspect)
    this.camera.updateProjectionMatrix()
    this.camera.updateMatrixWorld()
  }
  pan(x:number,y:number){
    const d=right.clone().multiplyScalar(x).addScaledVector(back,y/Math.sin(pitch))
    this.center(this.focus.clone().add(d))
  }
  zoom(factor:number,p=new T.Vector2()){
    const old=this.width
    this.width=clamp(this.width*factor,19,82)
    this.pan(p.x*(old-this.width)/2,-p.y*(old-this.width)/(2*aspect))
  }
  screen(p:Point,y:number){
    const v=new T.Vector3(p.x,y,p.z).project(this.camera)
    return {x:(v.x+1)*836,z:(1-v.y)*470.5}
  }
  onScreen(p:Point,y=0){
    const s=this.screen(p,y)
    return s.x>=0&&s.x<=1672&&s.z>=0&&s.z<=941
  }
  ground(ndc:T.Vector2){
    this.raycaster.setFromCamera(ndc,this.camera)
    const hit=this.raycaster.intersectObject(this.land,false)[0]
    if(!hit)return
    const {x,z}=hit.point
    return {x,z}
  }
  pick(g:Game,p:T.Vector2){
    const s={x:(p.x+1)*836,z:(1-p.y)*470.5}
    let best:Entity|undefined,d=Math.max(18,1672/this.width*.9)
    for(const u of g.units){
      if(u.red&&!g.visible(u))continue
      const v=dist(s,this.screen(u,floorY(u.x,u.z)+.92))
      if(v<d){best=u;d=v}
    }
    if(best)return best
    this.raycaster.setFromCamera(p,this.camera)
    let first=Infinity
    for(const b of g.buildings){
      if(b.red&&!g.visible(b))continue
      const mesh=this.buildings.get(b)
      if(!mesh)continue
      const hit=this.raycaster.intersectObject(mesh,false)[0]
      if(hit&&hit.distance<first){best=b;first=hit.distance}
    }
    return best
  }
  resource(g:Game,p:T.Vector2){
    const s={x:(p.x+1)*836,z:(1-p.y)*470.5}
    let best:Feature|undefined,score=1
    for(const f of features){
      if(f.stock<=0||f.gone||!g.visible(f))continue
      const berry=f.kind==='berry'
      const fallen=f.kind!=='berry'&&f.kind!=='stone'&&!!f.felled
      const pos=this.screen(f,height(f.x,f.z)+(berry?.62:fallen?.55:2.25)*f.size)
      const scale=1672/this.width*f.size
      const value=Math.hypot((s.x-pos.x)/(scale*(berry?1.16:1.52)),(s.z-pos.z)/(scale*(berry?.94:2.07)))
      if(value<score){best=f;score=value}
    }
    return best
  }
  mark(p:Point,t:number){
    this.pulse.position.set(p.x,floorY(p.x,p.z)+.15,p.z)
    this.sent=t
  }
  private figure(u:Unit){
    const group=new T.Group(),[body,leg,arm]=this.characters[(u.kind==='worker'?2:0)+Number(u.red)]
    for(const geo of [body,leg,leg,arm,arm]){
      const part=new T.Mesh(geo,this.paint)
      part.castShadow=part.receiveShadow=true
      group.add(part)
    }
    for(const j of [1,2]){
      const x=j===1?-1:1
      group.children[j].position.set(.122*x,.55,0)
      group.children[j+2].position.set(.304*x,1,0)
    }
    const ring=new T.Mesh(this.ring,this.selection)
    ring.scale.setScalar(.72)
    ring.position.y=.045
    ring.renderOrder=3
    group.add(ring)
    this.figures.set(u,group)
    this.scene.add(group)
    return group
  }
  private campfire(b:Building,t:number){
    let fire=this.flames.get(b)
    if(!fire){
      fire=new T.Group()
      for(let i=0;i<12;i++){
        const bit=new T.Mesh(this.ember,this.fire[i%3])
        fire.add(bit)
      }
      fire.position.set(b.x,height(b.x,b.z)+1.14,b.z+.36)
      this.flames.set(b,fire)
      this.scene.add(fire)
    }
    fire.children.forEach((m,i)=>{
      const k=t*5+i*4,r=i<9?.43:.12,h=(t*.84+i*.31)%1
      m.position.set(r*Math.sin(i*4)+.06*Math.cos(k),i<9?.29+.14*Math.sin(k):.79+h*1.65,r*Math.cos(i*4))
      const w=i<9?.235+.06*Math.sin(k):.074*(1-h)
      m.scale.set(w,i<9?.53+.24*Math.sin(k):w*1.4,w)
      m.rotation.z=.22*Math.cos(k)
    })
  }
  private sync(g:Game){
    const buildings=g.buildings
    const picked=g.selected
    const selectedBuildings=new Set<Building>(g.selectedBuildings)
    if(picked&&'progress' in picked&&!isFeature(picked))selectedBuildings.add(picked as Building)
    let outlineCount=0
    for(const b of selectedBuildings){
      if(b.red||b.hp<=0)continue
      const outline=this.outlineMesh(outlineCount++)
      outline.visible=true
      outline.position.set(b.x,height(b.x,b.z)+.1,b.z)
      outline.scale.setScalar(radius[b.kind]+.21)
    }
    for(let i=outlineCount;i<this.outlines.length;i++)this.outlines[i].visible=false
    for(const [f,slot] of this.featureSlots){
      const gone=!!f.gone
      const felled=!gone&&f.kind!=='berry'&&f.kind!=='stone'&&!!f.felled
      if(slot.gone===gone&&slot.felled===felled)continue
      slot.gone=gone
      slot.felled=felled
      slot.mesh.setMatrixAt(slot.index,gone?hidden:featureMatrix(f,slot.angle,felled))
      slot.mesh.instanceMatrix.needsUpdate=true
    }
    const feature=isFeature(picked)&&picked.stock>0&&!picked.gone&&g.visible(picked)?picked:undefined
    this.resourceOutline.visible=!!feature
    if(feature){
      this.resourceOutline.position.set(feature.x,height(feature.x,feature.z)+.07,feature.z)
      this.resourceOutline.scale.setScalar(feature.size*(feature.kind==='berry'?1.15:1.45))
    }
    for(const [b,f] of this.flames)if(!buildings.includes(b)||b.red&&!g.visible(b)){
      this.scene.remove(f)
      this.flames.delete(b)
    }
    for(const [b,m] of this.buildings)if(!buildings.includes(b)){
      this.scene.remove(m)
      this.buildings.delete(b)
    }
    for(const b of buildings){
      const key=b.progress<1?'foundation':b.kind==='eldersHouse'?(b.culture==='asia'?'elderAsia':'elderEurope'):b.kind
      const shape=(this.shapes[Number(b.red)] as Record<string,T.BufferGeometry>)[key]
      let mesh=this.buildings.get(b)
      if(!mesh){
        mesh=new T.Mesh(shape,this.paint)
        mesh.castShadow=mesh.receiveShadow=true
        mesh.position.set(b.x,height(b.x,b.z),b.z)
        this.scene.add(mesh)
        this.buildings.set(b,mesh)
      }
      mesh.geometry=shape
      mesh.scale.setScalar(b.kind==='temple'||b.kind==='eldersHouse'?radius.temple/2.7:1)
      mesh.visible=!b.red||g.visible(b)
      if(mesh.visible&&b.kind==='altar')this.campfire(b,g.t)
    }
    for(const [u,m] of this.figures)if(!g.units.includes(u)){
      this.scene.remove(m)
      this.figures.delete(u)
    }
    for(const u of g.units){
      const m=this.figures.get(u)||this.figure(u)
      m.visible=!u.red||g.visible(u)
      if(!m.visible)continue
      m.rotation.y=u.heading
      m.position.set(u.x,floorY(u.x,u.z),u.z)
      const [body,l,r,a,b,ring]=m.children
      const pace=u.moving?Math.sin(u.walk)*.62:0
      l.rotation.x=pace
      r.rotation.x=-pace
      a.rotation.x=-pace*.62
      if(u.working){
        const motion=Math.sin(g.t*6.5+u.z)
        a.rotation.x=-.7+motion*.45
        b.rotation.x=-.85-motion*.54
        body.rotation.x=.23+.11*motion
      }else{
        b.rotation.x=pace*.62
        body.rotation.x=0
      }
      body.position.y=Math.abs(pace)*.12+Math.sin(g.t*3+u.x)*.012
      ring.visible=u===g.selected||g.selectedUnits.includes(u)
    }
  }
  private outlineMesh(index:number){
    let mesh=this.outlines[index]
    if(!mesh){
      mesh=new T.Mesh(this.ringGeometry(),new T.MeshBasicMaterial({color:0x9dfffd,transparent:true,opacity:.9}))
      mesh.renderOrder=2
      this.scene.add(mesh)
      this.outlines[index]=mesh
    }
    return mesh
  }
  private labels(g:Game,box?:{a:T.Vector2,b:T.Vector2}){
    const c=this.hud
    c.clearRect(0,0,1672,941)
    const notice=(text:string,x:number,z:number)=>{
      c.font='19px Segoe UI'
      c.textAlign='center'
      const width=c.measureText(text).width+28
      c.fillStyle='#0a101be6'
      c.beginPath()
      c.roundRect(x-width/2,z-24,width,35,7)
      c.fill()
      c.fillStyle='#ffe5a8'
      c.fillText(text,x,z)
    }
    const cell=clamp(Math.floor(this.focus.z*2),0,V-1)*V+clamp(Math.floor(this.focus.x*2),0,V-1)
    if(!g.sight[cell])notice('Belum dijelajahi   ·   Kirim unit untuk membuka peta',836,129)
    const hp=(p:Point,y:number,ratio:number,w:number,color:string,label='')=>{
      const {x,z}=this.screen(p,y)
      c.fillStyle='#080e16df'
      c.fillRect(x-w/2-2,z-2,w+4,9)
      c.fillStyle=color
      c.fillRect(x-w/2,z,w*clamp(ratio,0,1),5)
      if(label){
        c.fillStyle='#0e121ae6'
        c.beginPath();c.roundRect(x-w/2-2,z-29,w+4,29,[7,7,0,0]);c.fill()
        c.textAlign='center'
        c.font='bold 17px Georgia'
        c.fillStyle='#ffe0a1'
        c.fillText(label,x,z-9)
      }
    }
    const selectedBuildings=new Set<Building>(g.selectedBuildings)
    if(g.selected&&'progress' in g.selected&&!isFeature(g.selected))selectedBuildings.add(g.selected as Building)
    for(const b of g.buildings){
      if(b.red&&!g.visible(b))continue
      const big=b.kind==='temple'||b.kind==='eldersHouse'
      const y=height(b.x,b.z)+(b.kind==='altar'?5.96:b.kind==='bulwark'?6.7:big?10:3.86)
      if(b.progress<1){
        hp(b,y-1,b.progress,108,'#ffc349',(titles[b.kind]||b.kind)+' · '+Math.floor(100*b.progress)+'%')
      }else if(b.kind==='altar'||b.kind==='eldersHouse'||selectedBuildings.has(b)||b.hp<b.max){
        hp(b,y,b.hp/b.max,106,b.red?'#f6554b':'#49bbff',titles[b.kind])
      }
    }
    for(const b of selectedBuildings){
      if(!b.rally||b.red)continue
      const from=this.screen(b,height(b.x,b.z)+(b.kind==='altar'?4.6:3.8))
      const to=this.screen(b.rally,height(b.rally.x,b.rally.z)+.2)
      c.save()
      c.strokeStyle='#ffe18a99'
      c.lineWidth=2
      c.setLineDash([6,6])
      c.beginPath();c.moveTo(from.x,from.z);c.lineTo(to.x,to.z);c.stroke()
      c.setLineDash([])
      c.fillStyle='#ffe18a'
      c.beginPath();c.arc(to.x,to.z,7,0,Math.PI*2);c.fill()
      c.strokeStyle='#1b1608';c.lineWidth=2;c.stroke()
      c.restore()
    }
    const selectedUnits=new Set<Unit>(g.selectedUnits)
    if(isUnit(g.selected))selectedUnits.add(g.selected)
    for(const u of g.units)if((u.red&&g.visible(u))||selectedUnits.has(u)||u.hp<100&&!u.red){
      const warning=g.player.threatened===u
      hp(u,floorY(u.x,u.z)+2.25,u.hp/100,clamp(1300/this.width,15,38),warning?'#ff9630':u.red?'#fb6856':'#5bd3ff')
      if(warning){
        const p=this.screen(u,floorY(u.x,u.z)+2.25)
        notice('Dalam jangkauan Bulwark',p.x,p.z-20)
      }
    }
    const selectedFeature=isFeature(g.selected)?g.selected:undefined
    if(selectedFeature&&resourceOf(selectedFeature,g.player.era)){
      const f=selectedFeature
      const fallen=f.kind!=='berry'&&f.kind!=='stone'&&f.kind!=='iron'&&!!f.felled
      const y=height(f.x,f.z)+(f.kind==='berry'?1.05:fallen?1.25:2.7)*f.size
      hp(f,y,clamp(f.stock/f.max,0,1),122,'#8ee6ff',(titles[f.kind]||f.kind)+' · '+Math.floor(f.stock))
    }
    if(this.pointer&&!g.placing&&g.selected?.kind==='worker'){
      const f=this.resource(g,this.pointer)
      if(f){
        const x=(this.pointer.x+1)*836,y=(1-this.pointer.y)*470.5
        if(!resourceOf(f,g.player.era))notice('Tidak bisa ditambang',clamp(x,140,1532),clamp(y+46,118,739))
        else{
          const label=f.kind==='berry'?'Petik beri':f.kind==='stone'?'Tambang batu':f.kind==='iron'?'Tambang besi':'Tebang pohon'
          notice(label+' · sisa '+Math.floor(f.stock),clamp(x,120,1552),clamp(y+46,118,739))
        }
      }
    }
    if(this.hint.visible&&this.pointer&&this.preview){
      const reason=g.placement(this.preview)
      notice(reason||'Klik untuk membangun',clamp((this.pointer.x+1)*836,135,1537),clamp((1-this.pointer.y)*470.5+49,132,729))
    }
    for(const a of g.stones){
      if(a.from.hp<=0||(a.to.red&&!g.visible(a.to)))continue
      const age=g.t-a.at
      if(age<0||age>=.6)continue
      const from=this.screen(a.from,height(a.from.x,a.from.z)+(a.from.kind==='bulwark'?4.4:3.8))
      const to=this.screen(a.to,floorY(a.to.x,a.to.z)+1.1)
      const k=clamp(age/.38,0,1)
      const x=from.x+(to.x-from.x)*k,y=from.z+(to.z-from.z)*k-Math.sin(k*Math.PI)*20
      c.save()
      c.globalAlpha=clamp(1-age/.6,0,1)
      c.fillStyle='#a99b84';c.strokeStyle='#2b241a';c.lineWidth=2
      c.beginPath()
      for(let i=0;i<7;i++){
        const ang=i*Math.PI*2/7+age*7
        const r=i%2?6.5:8.5
        c.lineTo(x+Math.cos(ang)*r,y+Math.sin(ang)*r*.82)
      }
      c.closePath();c.fill();c.stroke()
      c.fillStyle='#d8cbb2'
      c.beginPath();c.arc(x-2,y-2,2.2,0,Math.PI*2);c.fill()
      c.restore()
    }
    if(box){
      const x1=(box.a.x+1)*836,x2=(box.b.x+1)*836
      const y1=(1-box.a.y)*470.5,y2=(1-box.b.y)*470.5
      const left=Math.min(x1,x2),top=Math.min(y1,y2)
      const width=Math.abs(x2-x1),height=Math.abs(y2-y1)
      c.save()
      c.fillStyle='#9dfffd1f'
      c.strokeStyle='#9dfffd'
      c.lineWidth=2
      c.fillRect(left,top,width,height)
      c.strokeRect(left,top,width,height)
      c.restore()
    }
  }
  private minimap(g:Game){
    const c=this.mini
    if(this.lastResourceRevision!==g.resourcesRevision){
      this.miniData=miniTerrain(this.atlas)
      this.lastResourceRevision=g.resourcesRevision
      this.lastMini=-1
    }
    if(this.lastMini!==g.revision){
      const src=this.miniData.data,dst=this.pic.data
      for(let i=0;i<g.sight.length;i++){
        const v=g.sight[i]/255
        for(let j=0;j<3;j++)dst[i*4+j]=src[i*4+j]*v+(1-v)*(8+j*3)
        dst[i*4+3]=255
      }
      this.lastMini=g.revision
    }
    c.putImageData(this.pic,0,0)
    const dot=(p:Point,size:number,color:string)=>{
      c.fillStyle=color
      c.fillRect(p.x*2-size/2,p.z*2-size/2,size,size)
    }
    for(const b of g.buildings)if(!b.red||g.visible(b))dot(b,b.kind==='altar'?10:6,b.red?'#ff3b28':'#398bff')
    for(const u of g.units)if(!u.red||g.visible(u))dot(u,u.kind==='scout'?6:4,u.red?'#ff4226':u===g.selected?'#fff799':'#7bdaff')
    c.beginPath()
    for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      const v=this.focus.clone().addScaledVector(right,i*this.width/2).addScaledVector(back,j*this.width/(2*aspect*Math.sin(pitch)))
      c.lineTo(v.x*2,v.z*2)
    }
    c.closePath()
    c.strokeStyle='#fff6ca'
    c.lineWidth=1.5
    c.stroke()
  }
  render(g:Game,box?:{a:T.Vector2,b:T.Vector2}){
    if(this.revision!==g.revision){
      for(const [key,group] of this.sectors){
        if(this.revision!==-1&&group.visible)continue
        const x=key%7*32,z=Math.floor(key/7)*32
        group.visible=false
        for(let j=Math.max(z-8,0);j<Math.min(z+40,V)&&!group.visible;j+=2){
          for(let i=Math.max(x-8,0);i<Math.min(x+40,V);i+=2){
            if(g.sight[j*V+i]){group.visible=true;break}
          }
        }
      }
      this.sight.image.data=g.sight
      this.sight.needsUpdate=true
      this.revision=g.revision
    }
    this.clock.value=g.t
    const day=g.t*.016
    this.sun.position.copy(this.focus).add(new T.Vector3(Math.sin(day-.84)*53,52+10*Math.cos(day),Math.cos(day-.84)*53))
    this.sun.target.position.copy(this.focus)
    this.sun.color.setHSL(.097,.56,.83+.11*Math.cos(day))
    this.sync(g)
    this.hint.visible=false
    if(this.pointer&&g.placing){
      if(this.previewPointer!==this.pointer){
        this.preview=this.ground(this.pointer)
        this.previewPointer=this.pointer
      }
      const p=this.preview
      if(p){
        this.hint.visible=true
        this.hint.position.set(p.x,height(p.x,p.z)+.1,p.z)
        this.hint.material.color.set(g.placement(p)?0xff4634:0x62ff9d)
      }
    }
    this.pulse.visible=g.t-this.sent<.9
    this.pulse.scale.setScalar(.6+(g.t-this.sent)*1.2)
    this.pulse.material.opacity=1-(g.t-this.sent)
    this.renderer.render(this.scene,this.camera)
    this.labels(g,box)
    this.minimap(g)
  }
}
