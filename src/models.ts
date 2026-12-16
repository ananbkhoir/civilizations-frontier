import * as T from 'three'
import {random} from './land.ts'

const box=new T.BoxGeometry().toNonIndexed()
const rock=new T.DodecahedronGeometry(1,0)
const prism=new T.CylinderGeometry(1,1,1,8).toNonIndexed()
const cone=new T.CylinderGeometry(.02,1,1,8).toNonIndexed()
const twig=new T.CylinderGeometry(.6,1,1,5).toNonIndexed()
const rand=random(8265)
const timber=0x804124, dark=0x492b21, straw=0xf0b958, gold=0xf7b74b, tile=0x364867, stone=0xb0a088
type XYZ=[number,number,number]

// Batch the coloured architectural details into a single geometry per model.
class Model{
  positions:number[]=[]
  colors:number[]=[]
  add(geo:T.BufferGeometry,c:number,x:number,y:number,z:number,w:number,h:number,d:number,rx=0,ry=0,rz=0){
    const pos=geo.getAttribute('position')
    const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
    const p=new T.Vector3(),col=new T.Color(c)
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(m)
      this.positions.push(p.x,p.y,p.z)
      this.colors.push(col.r,col.g,col.b)
    }
  }
  block(c:number,x:number,y:number,z:number,w:number,h:number,d:number,rx=0,ry=0,rz=0){
    this.add(box,c,x,y,z,w,h,d,rx,ry,rz)
  }
  quad(a:XYZ,b:XYZ,c:XYZ,d:XYZ,tint:number){
    this.positions.push(...a,...b,...c,...a,...c,...d)
    const color=new T.Color(tint)
    for(let i=0;i<6;i++)this.colors.push(color.r,color.g,color.b)
  }
  mesh(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    return g
  }
}

export function tree(kind:string,v:number){
  const m=new Model()
  if(kind==='stone'||kind==='iron'){
    const colors=kind==='iron'
      ?[0x4b5563,0x6b7280,0x8a94a6,0x8a5a3c]
      :[0x8e887d,0xc7bba0,0xa29c90,0x716e66]
    for(let i=0;i<5;i++){
      const r=i===0?.93:.26+rand()*.46
      m.add(rock,colors[(v+i)%4],i?Math.cos(i*2)*.89:0,r*.35,i?Math.sin(i*2)*.84:0,r,r*(.6+rand()),r*.88,rand(),rand())
    }
    return m.mesh()
  }
  m.add(twig,dark,0,1.1,0,.235,3.35,.235)
  if(kind==='pine'){
    for(let j=0;j<4;j++)m.add(cone,[[0x244e35,0x2d6340,0x508341,0x689445],[0x143e3c,0x285445,0x327051,0x52905b]][v%2][j],
      0,1.58+j*.77,0,1.31-j*.218,2.12-j*.14,1.31-j*.218,0,rand())
  }else{
    const colors=kind==='cherry'?[0x923e56,0xdb667a,0xf8939d,0xffbcaf]:[
      [0x355227,0x54762b,0x759334,0xa5b843],
      [0x374d19,0x697917,0xbb9c26,0xf5be36],
      [0x1e492b,0x37672f,0x508324,0x83a63f],
      [0x264e22,0x416526,0x6d8f34,0x8cb042]][v%4]
    for(let i=0;i<6;i++){
      const a=i*2.4,x=i<5?Math.cos(a)*.83:0,z=i<5?Math.sin(a)*.83:0
      if(i<4)m.add(twig,timber,x*.47,1.95,z*.47,.1,1.75,.11,z*.65,0,-x*.65)
      m.add(rock,colors[i<2?0:i<4?1:2],x,2.45+i*.17,z,1.07,1+rand()*.5,1.04,rand(),rand())
      m.add(rock,colors[i<3?2:3],x*1.2,3.13+i*.16,z*1.2,.78,.67,.82,rand(),rand())
    }
  }
  return m.mesh()
}

function roof(m:Model,y:number,w:number,d:number,h:number,blue:boolean,ornate:boolean){
  const colors=blue?[tile,0x415674,0x4b6181]:[0xab642f,0xcd8640,0xdda453]
  // Hip roof with raised eaves and alternating bands of tiles.
  for(let side=0;side<4;side++){
    const front=side%2===0
    function p(t:number,u:number):XYZ{
      const f=1-t
      const r=w*f+(.36*w)*t,s=d*f
      const x=front?r*u:r,z=front?s:-s*u
      const rise=ornate?.27*f*Math.pow(u,6):0
      return [side<2?x:-x,y+h*t*(.55+.45*t)+rise,side<2?z:-z]
    }
    const n=ornate?24:8
    for(let j=0;j<(ornate?4:1);j++)for(let i=0;i<n;i++){
      const a=2*i/n-1,b=2*(i+1)/n-1,t=ornate?j/4:0,l=ornate?(j+1)/4:1
      m.quad(p(t,a),p(t,b),p(l,b),p(l,a),colors[(i+j%2)%3])
      if(!j){
        const A=p(0,a),B=p(0,b)
        m.quad([A[0],A[1]-.15,A[2]],[B[0],B[1]-.15,B[2]],B,A,ornate?gold:dark)
      }
    }
  }
  m.block(ornate?dark:timber,0,y+h,0,w*.89,.17,.21)
  if(ornate)for(const k of [-1,1]){
    m.block(gold,k*w*.44,y+h+.12,0,.4,.12,.19,0,0,k*.6)
    for(const j of [-1,1])m.add(cone,gold,k*w,y+.42,j*d,.105,.43,.105)
  }
}
function house(m:Model,w:number,d:number,y:number,h:number,c:number,grand:boolean) {
  m.block(grand?0xe0ae72:0xe0b27a,0,y+h/2,0,w,h,d)
  for(const s of [-1,1]){
    for(let i=0;i<5;i++)m.block(timber,w*(i-2)/4,y+h/2,d*s*.51,.14,h+.1,.17)
    for(let i=0;i<3;i++)m.block(dark,w*s*.51,y+h/2,d*(i-1)/2,.15,h,.14)
    m.block(dark,w*s*.508,y+h*.55,0,.08,h*.53,d*.59)
    for(let i=-4;i<=4;i++)m.block(timber,w*s*.522,y+h*.55,d*i*.067,.08,h*.54,.055)
    m.block(dark,s*w*.35,y+h*.54,d*.51,w*.17,h*.47,.12)
    for(let i=-2;i<=2;i++)m.block(straw,s*w*.35+i*w*.032,y+h*.54,d*.525,.035,h*.43,.11)
    m.block(c,s*w*.26,y+h*.62,d*.565,w*.089,h*.62,.09)
    m.block(gold,s*w*.26,y+h*.46,d*.59,w*.084,.065,.08)
  }
  for(const j of [0,.84,1])m.block(dark,0,y+j*h,0,w+.28,.12,d+.27)
  m.block(0x321e19,0,y+h*.4,d*.525,w*.33,h*.8,.11)
  for(let i=-2;i<=2;i++)m.block(0x8b4e29,w*i*.065,y+h*.39,d*.55,w*.051,h*.78,.1)
}
export function building(type:number,enemy=false){
  const m=new Model(),team=enemy?0xb22726:0x164caf
  if(type===0||type===1){
    for(let j=0;j<3;j++){
      m.block([0x7b7061,stone,0xdac5a4][j],0,j*.24-.05,0,7.4-j*.38,.36,6.3-j*.38)
      m.block(stone,0,j*.19+.055,3.75-j*.36,2.52,.22,1.08)
    }
    house(m,5,3.8,.63,2.2,team,true)
    for(const s of [-1,1])for(const x of [-2.9,-1.55,1.55,2.9]){
      m.block(0x993a1b,x,1.74,2.42*s,.19,2.25,.19)
      m.block(gold,x,2.46,2.42*s,.28,.13,.28)
      m.block(dark,x,.8,2.42*s,.29,.4,.29)
    }
    roof(m,2.9,3.87,3.06,1.65,true,true)
    house(m,3.62,2.62,3.87,1.45,team,true)
    roof(m,5.38,2.76,2.08,1.42,true,true)
    for(const s of [-1,1]){
      m.block(dark,3.28*s,2.43,3,.105,4.8,.105)
      m.add(cone,gold,3.28*s,4.97,3,.13,.44,.13)
      m.block(team,3.28*s,3.43,3,.86,2.3,.085)
      m.block(gold,3.28*s,3.78,3,.43,.43,.105,0,0,.785)
      m.block(gold,3.28*s,2.51,3,.88,.11,.11)
    }
  }else if(type===2){
    m.block(0x73461e,0,-.07,0,3.9,.28,3.9)
    for(let i=0;i<13;i++){
      m.block(i%2?0xc48a1f:0xe9ac2a,(i-6)*.28,.25,0,.22,.43,3.45)
      for(let j=0;j<14;j++)m.block(rand()>.5?0xfbd459:0xf2ad28,(i-6)*.28,.5,(j-6.5)*.25,.12,rand()*.42+.17,.14,.17,0,.13)
    }
    for(const s of [-1,1]){
      for(const j of [-1,0,1]){
        m.block(dark,1.9*j,.39,1.9*s,.12,.88,.12)
        m.block(dark,1.9*s,.39,1.9*j,.12,.88,.12)
      }
      m.block(timber,0,.5,1.9*s,3.85,.12,.1)
      m.block(timber,1.9*s,.5,0,.1,.12,3.85)
    }
  }else if(type===4){
    for(let i=0;i<4;i++)m.block(i%2?stone:0xe5c89e,0,.15+i*.27,0,4.5-i*.56,.32,4.5-i*.56)
    for(let i=0;i<3;i++){
      m.block(0xc87837,0,1.7+i*1.48,0,2.4-i*.36,1.54,2.4-i*.36)
      roof(m,2.2+i*1.48,2-i*.29,1.85-i*.29,1,true,true)
    }
    m.add(cone,gold,0,6.49,0,.3,1.62,.3)
  }else{
    const mill=type===3
    m.block(stone,0,-.04,0,3.45,.57,2.85)
    house(m,2.92,2.27,.24,1.57,team,false)
    roof(m,1.88,1.93,1.63,1.32,mill,false)
    if(mill){
      for(let i=0;i<5;i++){
        m.add(prism,timber,(i%3-.8)*.47,.24+Math.floor(i/3)*.4,1.77,.24,2.55,.24,0,0,Math.PI/2)
      }
      m.block(stone,1.17,2,0,.56,3.84,.53)
      m.block(dark,1.17,3.87,0,.71,.15,.68)
    }else{
      for(const s of [-1,1])m.add(prism,0x9c5c2c,s*1.34,.42,1.51,.29,.75,.29)
    }
  }
  return m.mesh()
}

// Stone Age models. Keep the later architectural set separate from these meshes.
const skin=0xd48750,bark=0x68391f,reed=0xc5863c,ivory=0xffebbf
const tau=Math.PI*2
const drum=new T.CylinderGeometry(1,1,1,16).toNonIndexed()
const thatch=new T.CylinderGeometry(.4,1,1,16).toNonIndexed()

export function bush(variation:number){
  const m=new Model()
  const rng=random(411+variation)
  for(let i=0;i<7;i++){
    const a=tau*i/6,r=i===6?0:.49,x=r*Math.sin(a),z=r*Math.cos(a)
    const y=.4+rng()*.3+(i===6?.3:0)
    m.add(rock,[0x547722,0x3c6620,0x71942a][i%3],x,y-.13,z,.62,.58,.58,rng(),rng())
    for(let j=0;j<4;j++){
      const k=a+(rng()-.5)*1.9
      m.add(rock,j%2?0xf42125:0xb2092e,x+.39*Math.sin(k),y+.18+rng()*.19,z+.4*Math.cos(k),.114,.126,.114)
    }
  }
  return m.mesh()
}
function banner(m:Model,x:number,y:number,z:number,team:number,scale=1){
  m.add(prism,bark,x,y-1.03*scale,z,.072,3.6*scale,.072)
  m.add(cone,ivory,x,y+.94*scale,z,.14,.5,.14)
  m.block(dark,x,y+.62*scale,z,1.18*scale,.11,.12)
  m.block(team,x,y-.25*scale,z,.94*scale,1.68*scale,.092)
  m.block(gold,x,y-.91*scale,z,.96*scale,.09,.11)
  m.block(ivory,x,y+.03*scale,z,.46*scale,.46*scale,.12,0,0,.785)
  m.block(team,x,y+.03*scale,z,.25*scale,.25*scale,.14,0,0,.785)
}
function hideRoof(m:Model,y:number,r:number,h:number,team:number){
  const shade=[0xeeb056,0xd79641,0xf3bb67,0xc78539]
  for(let i=0;i<24;i++){
    const p=(j:number,t:number):XYZ=>{
      const a=j*tau/24
      return [Math.sin(a)*r*(1-t),y+t*h+(t===0?Math.cos(4*a)*.07:0),Math.cos(a)*r*(1-t)]
    }
    m.quad(p(i,0),p(i+1,0),p(i+1,.93),p(i,.93),shade[i%4])
    if(i%4===0){
      const a=i*tau/24
      const pos=p(i,.46)
      const tilt=Math.atan(r/h)
      const rz=Math.asin(Math.sin(a)*Math.sin(tilt))
      const rx=Math.atan2(-Math.cos(a)*Math.sin(tilt),Math.cos(tilt))
      m.add(prism,bark,...pos,.046,Math.hypot(r,h)*1.06,.046,rx,0,rz)
    }
  }
  m.add(thatch,team,0,y+.76*h,0,.355*r,h*.21,.355*r)
  m.add(cone,bark,0,y+.99*h,0,.145*r,h*.29,.145*r)
}
export function stoneBuilding(kind:'altar'|'bulwark'|'hut'|'foundation'|'warehouse'|'fightpit'|'stonecutter'|'temple'|'elderEurope'|'elderAsia',enemy=false){
  const m=new Model(),team=enemy?0xcc3724:0x1453ad
  const rng=random(125)
  if(kind==='altar'){
    for(let i=0;i<3;i++){
      const r=3.12-i*.31
      m.add(drum,[0x776855,0xad9071,0xcab08d][i],0,.01+i*.22,0,r,.32,r)
      for(let j=0;j<20;j++){
        const a=j*tau/20+i*.25
        m.block(j%2?0x8d7b67:0xb59e7c,Math.sin(a)*r,.08+i*.22,Math.cos(a)*r,.27*r,.23,.18,0,a)
      }
      m.block(i===0?stone:0xd2ba94,0,.09+i*.18,3.05-i*.38,1.85,.23,.74)
    }
    for(const s of [-1,1]){
      // A ring of irregular standing stones with a painted clan symbol.
      for(let i=0;i<3;i++){
        const a=(i*.68+.57)*s,x=Math.sin(a)*2.11,z=-Math.cos(a)*2.11
        const h=[3.45,2.18,1.27][i]
        m.add(rock,0x60564b,x,.56+h*.41,z,.74,h*.69,.61,.08,0,s*.1)
        m.add(rock,0xb7aa97,x,.6+h*.54,z,.65,h*.61,.57,.1,0,s*.1)
        m.add(rock,0x948471,x,.7,z,.76,.55,.71,0,.34)
      }
      banner(m,s*1.86,2.67,1.44,team,.94)
      m.add(rock,0x6e5442,s*1.83,.62,1.44,.42,.48,.42)
      for(let j=0;j<3;j++)m.add(prism,timber,s*2.9,.29+j*.17,-.25+j*.3,.21,1.76,.21,Math.PI*.5)
    }
    m.add(rock,0x857663,0,2.78,-1.85,1.23,2.72,.77,.06,.08)
    m.add(rock,0xd9bd98,0,3.32,-1.73,1.15,2.15,.72,.09,.12)
    for(let i=0;i<3;i++)m.block([bark,team,ivory][i],0,3.45,-1.08+i*.035,1.13-i*.35,1.13-i*.35,.13,0,0,.785)
    m.add(drum,0x624336,0,.62,.32,1.22,.13,1.22)
    for(let i=0;i<11;i++){
      const a=tau*i/11
      m.add(rock,i%2?stone:0x817566,1.07*Math.cos(a),.8,.32+1.07*Math.sin(a),.36,.28,.32,0,rng())
    }
    for(let i=0;i<5;i++)m.add(prism,dark,0,.89,.32,.18,1.79,.18,1.57,i*.61)
  }else if(kind==='bulwark'){
    for(const s of [-1,1])for(const j of [-1,1]){
      m.add(prism,timber,s*.96,2.21,j*.96,.163,5.04,.163)
      for(const y of [.45,2.63,3.66,4.4])m.add(prism,straw,s*.96,y,j*.96,.185,.13,.185)
      m.block(bark,.98*s,1.48,0,.18,3.2,.15,j*.65)
      m.block(bark,0,1.48,.98*s,.15,3.2,.18,0,0,j*.65)
      m.add(rock,stone,s*.96,.16,j*.96,.49,.42,.5)
    }
    for(let j=-4;j<=4;j++)m.block(j%2?timber:reed,j*.305,2.9,0,.29,.24,2.75)
    for(const s of [-1,1])for(let i=0;i<3;i++){
      m.block(i===2?reed:bark,0,3.06+.28*i,s*1.26,2.74,.23,.16)
      m.block(i===2?reed:bark,s*1.26,3.06+.28*i,0,.16,.23,2.74)
    }
    for(const s of [-1,1])m.block(timber,s*.42,1.5,1.39,.13,3.27,.15,-.14)
    for(let i=0;i<8;i++)m.block(straw,0,.3+i*.35,1.59-i*.048,.94,.09,.1)
    hideRoof(m,4.52,1.96,1.52,team)
    banner(m,1.3,3.09,1.29,team,.72)
  }else if(kind==='hut' || kind==='foundation'){
    m.add(drum,0x815537,0,-.05,0,1.76,.36,1.76)
    for(let i=0;i<22;i++){
      const a=tau*i/22
      if(i<2||i>20)continue
      const h=kind==='hut'?1.59:.42
      m.add(prism,i%2?0x996237:0xad7945,Math.sin(a)*1.38,h/2,Math.cos(a)*1.38,.211,h,.211)
    }
    if(kind==='hut'){
      m.block(0x281714,0,.83,1.28,1,1.52,.18)
      m.block(timber,0,1.45,1.41,1.16,.19,.21)
      m.block(team,0,1.24,1.44,.92,.25,.11)
      hideRoof(m,1.43,1.95,1.78,team)
      m.add(prism,0xb37640,-.92,.35,1.48,.24,.6,.24)
    }else{
      for(const s of [-1,1])for(const j of [-1,1])m.add(twig,timber,s,1,j,.12,2,.12)
      for(let i=0;i<4;i++)m.block(reed,.39*i-.6,.22,0,.27,.2,2.4)
    }
  }else if(kind==='warehouse'){
    // Low-poly Stone Age storage pit/shed. Tahap 3 (OpenCode/Big Pickle).
    m.add(drum,0x7a6a57,0,-.03,0,2.3,.35,2.3)
    m.block(0x8d7a5f,0,.35,0,3.2,.7,2.4)
    m.block(0x6e5843,0,.78,0,3.4,.12,2.7)
    for(const s of [-1,1]){
      m.add(prism,bark,s*1.35,.9,1.0,.12,1.8,.12)
      m.add(prism,bark,s*1.35,.9,-1.0,.12,1.8,.12)
      m.block(reed,s*1.55,.7,0,.12,.9,2.0)
      m.block(team,s*1.72,.95,0,.08,.55,.55)
    }
    hideRoof(m,.95,2.3,1.35,team)
    m.block(0x5a3f24,0,.45,1.35,.9,.9,.12)
    m.add(drum,0xc8a46a,.9,.25,.7,.35,.28,.35)
    m.add(drum,0xc8a46a,-.9,.25,.7,.35,.28,.35)
  }else if(kind==='fightpit'){
    // Stone Age training pit/arena. Tahap 3.
    m.add(drum,0x7d6b58,0,-.02,0,2.7,.34,2.7)
    for(let i=0;i<16;i++){
      const a=tau*i/16
      m.add(rock,i%2?0x9f8c74:0x766657,Math.sin(a)*2.2,.28,Math.cos(a)*2.2,.45,.38,.42,0,rng())
      if(i%4===0) m.add(prism,bark,Math.sin(a)*2.35,.9,Math.cos(a)*2.35,.09,1.8,.09)
    }
    banner(m,0,2.2,-2.1,team,.75)
    m.block(0x5c3f24,-.8,.25,.2,1.2,.18,.18,.2,0,0)
    m.block(0x5c3f24,.8,.25,-.1,1.2,.18,.18,-.2,0,0)
    m.add(drum,0x967a5a,0,.18,0,1.0,.12,1.0)
  }else if(kind==='stonecutter'){
    // Open stone quarry workshop: cutting bench, slab roof, and quarried blocks.
    m.add(drum,0x7b6c5b,0,-.03,0,2.35,.3,2.35)
    m.block(0x93826c,0,.25,0,3.2,.42,2.5)
    for(let i=0;i<4;i++)m.block(i%2?0xb9ac94:0xa3937c,-1.2+i*.8,.55,-1.0,.72,.42,.45,0,.1*i)
    for(const s of [-1,1])m.add(prism,bark,s*1.42,1.15,-.2,.15,1.9,.15)
    m.block(0x9d8d76,0,2.35,-.15,3.5,.2,2.4,.16,0,0)
    m.block(0xbaab90,0,2.53,-.2,3.72,.16,2.15,.16,0,0)
    m.block(0x684a32,-.55,.62,.7,1.5,.16,.55)
    m.block(0xb7aa91,-.55,.85,.7,.85,.28,.42)
    m.add(prism,0xd2c7b3,-.55,1.2,.7,.09,.62,.09,Math.PI/2)
    m.add(rock,0x9b8d78,-.55,1.48,.7,.28,.16,.28,0,.5)
    for(let i=0;i<3;i++){
      m.block(i%2?0xc2b59d:0xa69882,.85,.25+i*.33,.55-i*.06,.85-i*.13,.28,.62,0,.15*i)
      if(i<2)m.block(0x897b68,.85,.42+i*.33,.85-i*.06,.55-i*.1,.22,.4,0,-.1)
    }
    m.add(rock,0xa89b84,-1.3,.35,1.05,.42,.32,.38,.2,.4)
    m.add(rock,0x857967,-1.55,.2,1.25,.3,.24,.28,0,1.1)
    banner(m,-1.65,1.7,.25,team,.55)
  }else if(kind==='elderEurope'){
    // Bronze Age European center: stone hall with timber posts and tiled roof.
    for(let i=0;i<3;i++){
      const r=2.65-i*.2
      m.add(drum,[0x7a6a56,0xa08a69,0xc5ad86][i],0,.01+i*.2,0,r,.3,r)
    }
    m.block(0x9a846a,0,.45,0,3.9,.8,2.7)
    for(const s of [-1,1]){
      for(const j of [-1,1])m.add(prism,bark,s*1.7,1.3,j*.85,.16,2.2,.16)
      m.block(team,s*1.74,1.45,.85,.22,.9,.7)
    }
    m.block(0x8a745d,0,1.2,-1.0,3.1,1.45,.45)
    m.block(dark,0,1.2,1.18,1.05,1.45,.22)
    m.block(gold,0,1.9,1.3,1.2,.16,.2)
    roof(m,1.95,2.55,1.65,1.55,true,true)
    banner(m,-2.0,2.0,1.15,team,.72)
    banner(m,2.0,2.0,1.15,team,.72)
  }else if(kind==='elderAsia'){
    // Bronze Age Asian center: stepped base and tiered roofs.
    for(let i=0;i<3;i++){
      const r=2.65-i*.22
      m.add(drum,[0x7b6a58,0xa08a6d,0xc9b28d][i],0,.01+i*.2,0,r,.3,r)
    }
    m.block(0x9b8568,0,.5,0,3.6,.9,2.8)
    for(const s of [-1,1])for(const j of [-1,1])m.add(prism,bark,s*1.32,1.25,j*.9,.14,2.0,.14)
    m.block(team,0,1.4,1.05,2.5,1.0,.16)
    roof(m,1.95,2.25,1.75,1.25,true,true)
    m.block(0x8e7862,0,2.7,0,1.5,.8,1.2)
    roof(m,3.15,1.75,1.35,1.25,false,true)
    m.add(cone,gold,0,4.65,0,.2,.6,.2)
    banner(m,-2.05,2.0,.85,team,.7)
    banner(m,2.05,2.0,.85,team,.7)
  }else if(kind==='temple'){
    // Stone Age temple placeholder (transition building). Tahap 3.
    for(let i=0;i<3;i++){
      const r=2.7-i*.28
      m.add(drum,[0x7f7260,0xa59378,0xcab08d][i],0,.02+i*.2,0,r,.28,r)
    }
    for(const s of [-1,1]){
      m.add(rock,0xb8ab97,s*1.7,1.2,-.2,.7,2.4,.6,.05,0,s*.08)
      m.add(rock,0x6d6258,s*1.7,.4,-.2,.75,.5,.7,0,.3)
      banner(m,s*2.2,1.9,.9,team,.8)
    }
    m.add(rock,0xd8c7a6,0,1.6,-1.2,.9,1.9,.65,.08,.1)
    m.block(team,0,1.9,-.8,.8,.8,.1,0,0,.785)
    m.add(cone,gold,0,3.0,-1.1,.18,.55,.18)
  }
  return m.mesh()
}
export function character(worker:boolean,enemy:boolean){
  const m=new Model(),leg=new Model(),arm=new Model(),team=enemy?0xe3422b:0x1e69e6
  m.add(prism,skin,0,.88,0,.249,.58,.235)
  m.add(thatch,worker?0xb46732:team,0,.66,0,.331,.39,.293)
  m.add(prism,dark,0,.776,0,.284,.1,.256)
  m.block(team,0,.975,.016,.532,.17,.5,0,0,.21)
  m.add(prism,skin,0,1.32,0,.234,.396,.234)
  m.add(rock,0x352117,0,1.51,-.05,.308,.23,.291)
  m.add(prism,team,0,1.47,0,.288,.108,.285)
  for(const s of [-1,1])m.block(dark,s*.092,1.36,.224,.044,.049,.035)
  if(worker){
    m.add(rock,dark,0,1.73,-.083,.13,.145,.15)
    m.add(prism,0xb47835,0,.953,-.32,.23,.49,.22)
    for(const y of [.784,1.08,1.19])m.add(prism,straw,0,y,-.32,.24,.049,.24)
  }else{
    m.add(thatch,team,0,.88,-.25,.48,.88,.21,-.28)
    m.add(rock,0xdab585,0,1.16,-.07,.414,.184,.29)
    m.add(rock,team,0,1.53,-.049,.325,.253,.36)
    // A swept plume and contrasting cloak distinguish the scout at map scale.
    m.add(rock,0xc9481f,.24,1.72,-.24,.115,.401,.105,-1.06,0,-.29)
    m.add(rock,straw,.23,1.85,-.22,.105,.42,.093,-.88,0,-.34)
    m.add(rock,ivory,.214,1.72,-.08,.051,.25,.032,-.8,0,-.3)
    m.block(gold,0,1.45,.285,.119,.118,.054,0,0,.78)
  }
  leg.block(skin,0,-.245,0,.17,.48,.18)
  leg.block(0x493024,0,-.46,.04,.199,.152,.29)
  arm.add(prism,skin,0,-.185,0,.108,.473,.108)
  arm.add(prism,team,0,-.095,0,.123,.142,.123)
  arm.add(rock,skin,0,-.412,.03,.106,.123,.121)
  return [m.mesh(),leg.mesh(),arm.mesh()]
}
// Tahap 3 (OpenCode/Big Pickle): low-poly weapon variants for Stone Age fighters.
export function weapon(kind:'warrior'|'slinger'|'maceman'){
  const m=new Model()
  if(kind==='warrior'){
    m.add(twig,timber,0,-.32,0,.09,.64,.09,0,0,.38)
    m.add(rock,0x9b8b72,0,.02,0,.17,.14,.17)
  }else if(kind==='slinger'){
    m.add(prism,straw,0,-.34,0,.17,.06,.17,Math.PI/2)
    m.add(twig,dark,0,-.02,0,.045,.42,.045,0,0,.3)
    m.add(rock,stone,0,.2,0,.1,.1,.1)
  }else{
    m.add(twig,timber,0,-.38,0,.08,.76,.08,0,0,.42)
    m.add(rock,0xa89b86,0,.04,0,.23,.2,.23)
    m.block(0x6d5540,0,.15,0,.1,.1,.3)
  }
  return m.mesh()
}
export function clump(v:number){
  const m=new Model()
  for(let i=0;i<5;i++){
    const x=rand()*.62,z=rand()*.52,h=.18+rand()*.34
    m.quad([x,0,z],[x+.12,0,z],[x-.09,h,z+.08],[x-.09,h,z+.08],[0x9ba83b,0x607b26,0xc8b94b][v%3])
    if(v===2)m.block(i%2?0xffc730:0xffebc5,x-.09,h,z+.08,.09,.085,.09)
  }
  return m.mesh()
}
