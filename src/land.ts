export type Point = { x: number; z: number }
export type Era = 'stone' | 'bronze'
export const N = 112
export const blue = {x:34,z:61}, red = {x:79,z:43}
export const fords = [23,56,89]
export const clamp = (x:number, min:number, max:number) => Math.max(min,Math.min(max,x))
export const dist = (a:Point,b:Point) => Math.hypot(a.x-b.x,a.z-b.z)
export function random(seed:number) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) >>> 0) / 4294967296
}
const sq = (x:number) => x*x
export function river(z:number) {
  const t = fords.find(b=>Math.abs(b-z)<5)
  const y = t === undefined ? z : t + Math.sign(z-t)*Math.max(0,Math.abs(z-t)-2.5)*2
  return 55 + 4*Math.sin((y-59)*.124) + 1.8*Math.sin((y-56)*.25)
}
export const bank = (x:number,z:number) => Math.abs(x-river(z))
export const shallows = (x:number,z:number) => bank(x,z)<4.2 && fords.some(b=>Math.abs(b-z)<=2.45)
export const deep = (x:number,z:number) => bank(x,z)<3.45 && !shallows(x,z)
export function height(x:number,z:number) {
  const d = bank(x,z)
  if (d<5.5) return Math.max(shallows(x,z)?-.12:-2,Math.min(.15,(d-3.45)*.53))
  const hill = (cx:number,cz:number,w:number) => Math.exp(-(sq(x-cx)+sq(z-cz))/sq(w))
  const peaks = 7*hill(14,35,11)+5*hill(37,14,9)+6*hill(84,80,12)+5*hill(20,93,10)+6*hill(97,18,10)+4*hill(64,100,7)
  const edge = Math.max(0,8-Math.min(x,N-x,z,N-z))
  const rough = .23*Math.sin(x*.4)*Math.sin(z*.32)+.12*Math.cos(z*.75+x*.48)
  const flat = Math.min(Math.hypot(x-blue.x,z-blue.z),Math.hypot(x-red.x,z-red.z))
  return .15+clamp((d-5.5)/5,0,1)*clamp((flat-12)/10,0,1)*(peaks*(1+rough*.38)+rough+edge*edge*.1)
}
export const floorY = height
export const roads = [
  [5,68,34,65],[34,65,48,56],[48,56,60,56],[60,56,79,47],[79,47,107,39],
  [34,65,34,51],[23,64,29,55],[34,65,40,74],[79,47,79,35],
  [13,15,45,23],[45,23,68,23],[68,23,93,32],[26,81,48,89],[48,89,71,89],[71,89,104,100]
]
export function roadDist(x:number,z:number) {
  let min = 1e5
  for(const [a,b,c,d] of roads) {
    const u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1)
    min=Math.min(min,sq(x-a-u*t)+sq(z-b-v*t))
  }
  return Math.sqrt(min)
}
export type Feature = Point & {
  kind:'oak'|'pine'|'stone'|'cherry'|'berry'|'iron',
  size:number,stock:number,max:number,
  felled?:boolean,gone?:boolean,depletedAt?:number
}
export const features:Feature[]=[]
const rand=random(168)
const stockOf=(kind:Feature['kind'])=>kind==='berry'?250:kind==='stone'||kind==='iron'?10000:120
function add(kind:Feature['kind'],x:number,z:number,size:number) {
  const stock=stockOf(kind)
  const feature={kind,x,z,size,stock,max:stock}
  features.push(feature)
  return feature
}
export function resetFeatures(){
  for(const f of features){ f.stock=f.max; f.felled=undefined; f.gone=false; f.depletedAt=undefined }
}
// Stone and iron are locked until Bronze Age workers evolve.
export const resourceOf=(p:Feature,era:Era='stone'):'food'|'wood'|'iron'|undefined=>
  p.kind==='berry'?'food':
  p.kind==='stone'?(era==='bronze'?'wood':undefined):
  p.kind==='iron'?(era==='bronze'?'iron':undefined):'wood'
export function local(base:Point,x:number,z:number){
  const sign=base.x===red.x?-1:1
  return {x:base.x+x*sign,z:base.z+z*sign}
}
// Matched groves give both teams the same initial walking distances.
export const camps=[blue,red].map(base=>{
  function place(kind:Feature['kind'],x:number,z:number,size=1){
    const p=local(base,x,z)
    return add(kind,p.x,p.z,size)
  }
  const wood=[[-10,3],[-10,0],[-10,-3],[-8,-6],[-5,-9]].map(([x,z],i)=>place(i===1||i===3?'pine':'oak',x,z,1.1))
  const food=[-6,-4,-2,0,2].map((x,i)=>place('berry',x,8+i%2))
  place('cherry',1,-11,1.15)
  place('stone',-8,7,1.03)
  place('stone',9,-2,.87)
  place('oak',-12,-2,1.17)
  place('pine',-11,-6,1.2)
  place('oak',-8,-10,1.02)
  place('pine',-3,-12,1.1)
  return {wood,food}
})
// Deterministic, mirrored iron deposits: two near each base and one contested pair by the river.
for(const base of [blue,red]){
  for(const [x,z,size] of [[-18,-10,1.08],[12,16,1.12],[18,2,1.04]] as const){
    const p=local(base,x,z)
    add('iron',p.x,p.z,size)
  }
}
// Keep a cleared, symmetric plot for the large Temple near each starting base.
export const templePlots=[blue,red].map(base=>local(base,11,7))
for(let i=0;i<3700;i++) {
  const x=rand()*N,z=rand()*N
  const D=Math.min(dist({x,z},blue),dist({x,z},red))
  if(D<13 || bank(x,z)<4.4 || roadDist(x,z)<2.25)continue
  if(templePlots.some(p=>dist(p,{x,z})<8))continue
  const forest=Math.sin(.3*x)+Math.cos(z*.44)+Math.sin(x*.5+z*.23)
  if(forest<.32 && rand()>.11) continue
  const size=.62+rand()*.66
  if(features.some(p=>dist(p,{x,z})<1.45*size))continue
  const kind=rand()<.045?'berry':rand()<.14?'stone':height(x,z)>1.7||rand()<.36?'pine':'oak'
  if([blue,red].some(p=>dist({x,z},local(p,9,9))<5.6||dist({x,z},local(p,1,13))<4.8))continue
  add(kind,x,z,size)
}

// Navigation cells are one world unit wide, centred on whole coordinates.
export const index = (x:number,z:number)=>Math.round(z)*N+Math.round(x)
export const point = (i:number)=>({x:i%N,z:Math.floor(i/N)})
export const obstacleRadius = (p:Feature) => p.kind==='berry'?.76:p.size*(p.kind==='stone'||p.kind==='iron'?1.12:.72)
export function block(grid:Uint8Array,p:Point,r:number) {
  for(let z=Math.max(0,Math.floor(p.z-r));z<=Math.min(N-1,p.z+r);z++)
    for(let x=Math.max(0,Math.floor(p.x-r));x<=Math.min(N-1,p.x+r);x++)
      if(dist(p,{x,z})<r)grid[index(x,z)]=1
}
export const terrain=new Uint8Array(N*N)
for(let z=0;z<N;z++)for(let x=0;x<N;x++){
  if(x<2||z<2||x>N-3||z>N-3||(!shallows(x,z)&&bank(x,z)<4.05)||height(x,z)>3.6)terrain[index(x,z)]=1
}
// The base terrain never contains resources. Gameplay grids add only features that still exist.
export function activeFeaturesGrid(){
  const grid=terrain.slice()
  for(const f of features)if(!f.gone)block(grid,f,obstacleRadius(f))
  return grid
}


export function nearest(grid:Uint8Array,p:Point) {
  const x=clamp(Math.round(p.x),2,N-3),z=clamp(Math.round(p.z),2,N-3)
  if(!grid[index(x,z)])return index(x,z)
  for(let r=1;r<N;r++)for(let a=0;a<=r;a++)for(const offset of [a,-a])for(const b of [-r,r]){
    for(const [cx,cz] of [[x+offset,z+b],[x+b,z+offset]]) {
      if(cx>=2&&cx<N-2&&cz>=2&&cz<N-2&&!grid[index(cx,cz)])return index(cx,cz)
    }
  }
  throw Error('Tidak ada jalur')
}
const steps=[1,-1,N,-N,1+N,1-N,-1+N,-1-N]
// A nonzero reach stops at the first accessible work spot beside a blocked target.
export function route(grid:Uint8Array,from:Point,to:Point,reach=0,occupied?:Set<number>) {
  const start=nearest(grid,from),goal=nearest(grid,to)
  const queue=new Int32Array(N*N),prev=new Int32Array(N*N)
  queue[0]=start
  prev[start]=-1
  let end=1,best=start,score=Infinity
  for(let i=0;i<end;i++) {
    const here=queue[i]
    const d=reach ? sq(here%N-to.x)+sq(Math.floor(here/N)-to.z)
      : sq(here%N-goal%N)+sq(Math.floor(here/N)-Math.floor(goal/N))
    if(!occupied?.has(here)){
      if(d<score){best=here;score=d}
      if(d<=reach*reach)break
    }
    for(const step of steps) {
      const next=here+step
      if(grid[next] || prev[next])continue
      if(Math.abs(step)>1 && Math.abs(step)!==N){
        const vertical=step<0?-N:N
        if(grid[here+vertical]||grid[next-vertical])continue
      }
      queue[end++]=next
      prev[next]=here
    }
  }
  const result:Point[]=[]
  for(let i=best;i!==start;i=prev[i])result.push(point(i))
  if(!result.length && dist(from,point(start))>.1)result.push(point(start))
  return result
}
