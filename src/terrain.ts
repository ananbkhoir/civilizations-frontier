import * as T from 'three'
import {N,bank,shallows,clamp,features,height,random,roadDist,river,blue,red} from './land.ts'
import {V} from './game.ts'

export function visibility(data:Uint8Array){
  const texture=new T.DataTexture(data,V,V,T.RedFormat)
  texture.magFilter=texture.minFilter=T.LinearFilter
  texture.needsUpdate=true
  return texture
}

export function shade<TMat extends T.Material>(material:TMat, sight:T.DataTexture, time?:{value:number}){
  material.onBeforeCompile=s=>{
    s.uniforms.exploration={value:sight}
    if(time)s.uniforms.elapsed=time
    s.vertexShader='varying vec3 fieldPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 field = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        field = instanceMatrix * field;
      #endif
      fieldPos=(modelMatrix * field).xyz;
    `)
    s.fragmentShader='varying vec3 fieldPos; uniform sampler2D exploration; uniform float elapsed;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      ${time?`
        vec2 q=fieldPos.xz;
        float glint=sin(q.x*6.+3.*sin(q.y*3.+elapsed*1.8))+sin(q.y*12.-elapsed*2.+sin(q.x*4.));
        outgoingLight+=vec3(.44,.66,.67)*smoothstep(1.75,2.,glint);
        outgoingLight+=vec3(.022,.06,.07)*sin(q.y*4.-elapsed*1.7+sin(q.x*2.));
      `:''}
      float seen=texture2D(exploration,fieldPos.xz/${N}.0).r;
      float gray=dot(outgoingLight,vec3(.23,.6,.17));
      vec3 memory=mix(vec3(gray)*vec3(.75,.85,1.),outgoingLight,.4)*.32;
      vec3 haze=vec3(.005,.009,.017)*(1.+.17*sin(fieldPos.x*.8+sin(fieldPos.z*.6)));
      outgoingLight=mix(mix(haze,memory,smoothstep(0.,.31,seen)),outgoingLight,smoothstep(.31,1.,seen));
      #include <opaque_fragment>
    `)
  }
  material.customProgramCacheKey=()=>time?'river':'land'
  return material
}

// Paint one reusable atlas for the elevation mesh and the minimap.
export function terrainMap(){
  const size=896,canvas=document.createElement('canvas')
  canvas.width=canvas.height=size
  const ctx=canvas.getContext('2d')!
  const data=ctx.createImageData(size,size)
  const rand=random(917)
  const lookup=new Float32Array(N*N*4)
  for(let i=0;i<lookup.length;i++)lookup[i]=rand()
  function noise(x:number,z:number){
    const ix=Math.floor(x),iz=Math.floor(z),dx=x-ix,dz=z-iz,i=(iz*213+ix)%49000
    return (lookup[i]*(1-dx)+lookup[i+1]*dx)*(1-dz)+(lookup[i+213]*(1-dx)+lookup[i+214]*dx)*dz
  }
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const x=i/8,z=j/8,k=(j*size+i)*4
    const n=noise(x*.3,z*.3),v=noise(x*1.25,z*1.25),d=bank(x,z),h=height(x,z)
    const a=n*.74+v*.26
    const wear=1-clamp((Math.min(roadDist(x,z),Math.hypot(x-blue.x,z-blue.z)-3,Math.hypot(x-red.x,z-red.z)-3)+v*.72+n*.73-1.48)/1.15,0,1)
    const sand=Math.max(wear,clamp(5.5-d-v,0,1))
    const shale=clamp(h*.47-a*1.6-.32,0,1)
    const grain=rand()*24-12+v*11
    const rgb=[65+a*92,97+a*60,38+a*33]
    for(let c=0;c<3;c++){
      const col=rgb[c]*(1-sand)+[192,153,98][c]*sand
      data.data[k+c]=grain+col*(1-shale)+[138,130,109][c]*shale
    }
    data.data[k+3]=255
  }
  ctx.putImageData(data,0,0)
  for(const p of [...features,{...blue,size:2.75,kind:'hall'},{...red,size:2.75,kind:'hall'}]){
    const x=p.x*8,z=p.z*8,r=p.size*16
    const shadow=ctx.createRadialGradient(x,z,0,x,z,r)
    shadow.addColorStop(0,'#1e1907a0');shadow.addColorStop(1,'#22210000')
    ctx.fillStyle=shadow
    ctx.fillRect(x-r,z-r,r*2,r*2)
  }
  return canvas
}
export function landMesh(tex:HTMLCanvasElement,sight:T.DataTexture){
  const geo=new T.PlaneGeometry(N,N,N*3,N*3).rotateX(-Math.PI/2).translate(N/2,0,N/2)
  const pos=geo.getAttribute('position')
  for(let i=0;i<pos.count;i++)pos.setY(i,height(pos.getX(i),pos.getZ(i)))
  geo.computeVertexNormals()
  const map=new T.CanvasTexture(tex)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const mesh=new T.Mesh(geo,shade(new T.MeshLambertMaterial({map}),sight))
  mesh.receiveShadow=true
  return mesh
}
export function water(sight:T.DataTexture,time:{value:number}){
  const geo=new T.PlaneGeometry(8,N,24,N*4).rotateX(-Math.PI/2).translate(0,0,N/2)
  const pos=geo.getAttribute('position'), colors=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i)
    pos.setX(i,river(z)+x)
    const c=new T.Color(0x195578).lerp(new T.Color(0x52b5ad),Math.pow(Math.abs(x)/4,2))
    if(shallows(river(z)+x,z))c.lerp(new T.Color(0x86e6ca),.81)
    if(Math.abs(x)>3.1)c.lerp(new T.Color(0xc7eaca),.68)
    colors.push(c.r,c.g,c.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const mesh=new T.Mesh(geo,shade(new T.MeshLambertMaterial({vertexColors:true}),sight,time))
  mesh.receiveShadow=true
  return mesh
}

export function miniTerrain(atlas:HTMLCanvasElement){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=V
  const ctx=canvas.getContext('2d')!
  ctx.drawImage(atlas,0,0,V,V)
  for(let i=0;i<V;i++){
    ctx.fillStyle=shallows(river(i/2),i/2)?'#96edd2':'#286587'
    ctx.fillRect(river(i/2)*2-7,i,14,1)
  }
  for(const f of features){
    if(f.gone)continue
    ctx.fillStyle=f.kind==='stone'?'#af9a79':f.kind==='berry'?'#fa6671':f.kind==='iron'?'#6f7f95':'#2e5529'
    ctx.fillRect(f.x*2-1,f.z*2-1,3,3)
  }
  return ctx.getImageData(0,0,V,V)
}
