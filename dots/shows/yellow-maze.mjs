import {createMazeExhibits,chooseExhibitWalls} from './maze-mirror-exhibits.mjs';
import {N,CELL,OUT,TOP,THICK,makeLayout,center,cellAt,slide} from './yellow-maze-layout.mjs';

const raw='https://raw.githubusercontent.com/regtable/assets/main/';
const textures={
 walnut:'walnut', gold:'gold-weave', terrazzo:'black-terrazzo', tracery:'gold-tracery',
 clock:'lobby-clock',checkin:'check-in',directory:'room-directory',poster:'sunset-poster',events:'daily-events'
};
export async function createYellowMaze({THREE:T,GLTFLoader,document:doc,camera,definition,onExit,refreshVisuals,interactionElement,audiobook,mirror}){
 const group=new T.Group();group.name='Sunset 76 | Yellow Annex';
 const pivot=new T.Group();pivot.position.y=TOP;group.add(pivot);
 const room=new T.Group();room.name='Yellow Annex moving room';pivot.add(room);
 const imageBridge=mirror??(audiobook?.generateImage?{generateImage:args=>audiobook.generateImage(args)}:undefined);
 const exhibits=createMazeExhibits({T,doc,camera,canvas:interactionElement,room,audiobook,mirror:imageBridge});
 const controls=doc.createElement('div'),toolbar=doc.createElement('div'),info=doc.createElement('div');
 controls.style.cssText='display:grid;gap:7px';toolbar.setAttribute('aria-label','Move the Yellow Annex');
 toolbar.style.cssText='display:flex;flex-wrap:wrap;gap:3px;max-width:min(62vw,23rem);';
 const button=(where,label,fn,title=label)=>{
  const b=doc.createElement('button');b.type='button';b.textContent=label;b.title=title;b.setAttribute('aria-label',title);
  b.style.cssText='padding:.35em .52em;background:#241a10;color:#ffe6aa;border:1px solid #ac813b;border-radius:.3em;font:600 13px system-ui';
  b.onclick=fn;where.append(b);return b;
 };
 info.style.cssText='font:13px system-ui;color:#ffe6aa;min-width:12ch';controls.append(info);
 const status=doc.createElement('div');status.textContent='Stay on the centre mark. Move the hotel around you. Find Room 76.';status.style.cssText='font:13px system-ui;color:#ffe4a2';controls.append(status);
 const orientation=doc.createElement('div');orientation.style.cssText='display:flex;gap:4px;flex-wrap:wrap';controls.append(orientation);
 let seed=Number.isInteger(definition?.seed)?definition.seed:0x1978,layout=makeLayout(seed),active=false,dead=false,
 x=0,z=0,yaw=0,turn=0,pending=null,tap=null,radius=.35,won=false,lastCell=null;
 const point=new T.Vector3(),heading=new T.Vector3(),aim=new T.Vector3(),anchor=new T.Vector3();
 const floorHeight=TOP+.025;
 function forward(){
  camera?.getWorldDirection(heading);const l=Math.hypot(heading.x,heading.z);
  return l>.0001?[heading.x/l,heading.z/l]:[0,-1];
 }
 function nudge(f,s){const [fx,fz]=forward();tap={x:fx*f-fz*s,z:fz*f+fx*s,r:.52};}
 button(toolbar,'▲',()=>nudge(1,0),'Shift room forward');
 button(toolbar,'▼',()=>nudge(-1,0),'Shift room backward');
 button(toolbar,'←',()=>nudge(0,-1),'Shift room left');
 button(toolbar,'→',()=>nudge(0,1),'Shift room right');
 button(toolbar,'↶',()=>{turn+=Math.PI/2;},'Turn room left');
 button(toolbar,'↷',()=>{turn-=Math.PI/2;},'Turn room right');
 button(orientation,'Find a clue',()=>{
  const i=cellAt(x,z), next=layout.neighbors(i).find(k=>layout.distance[k]<layout.distance[i]);
  if(next==null){status.textContent='You found Room 76.';return;}
  const [ax,az]=center(i),[bx,bz]=center(next),a=Math.cos(yaw),b=Math.sin(yaw),gx=(bx-ax)*a+(bz-az)*b,gz=-(bx-ax)*b+(bz-az)*a;
  const [fx,fz]=forward(),d=fx*gx+fz*gz,l=fx*gz-fz*gx;
  status.textContent='Brass clue: take the opening '+(Math.abs(d)>=Math.abs(l)?d>=0?'ahead.':'behind you.':l>=0?'on your right.':'on your left.');
 });
 button(orientation,'Shuffle halls',()=>{if(!active)return;seed=(seed+0x9e3779b9)>>>0;if(refreshVisuals)refreshVisuals(group,build);else build();reset(true);});
 button(orientation,'Return to dome',()=>onExit?.());
 const box=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1);
 const shared=new Set([box,plane]), ownedMaterials=new Set(), ownedMaps=new Set();
 function mapCanvas(w,h,draw){
  const c=doc.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;ownedMaps.add(t);return t;
 }
 function mat(params){
  const m=new T.MeshStandardMaterial({roughness:.84,...params});ownedMaterials.add(m);return m;
 }
 function flat(params){
  const m=new T.MeshBasicMaterial(params);ownedMaterials.add(m);return m;
 }
 const textureLoader=new T.TextureLoader();
 async function imageTexture(url){
  try{
   const t=await textureLoader.loadAsync(url); if(dead){t.dispose();return null;}
   t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;ownedMaps.add(t);return t;
  }catch{return null;}
 }
 const paint=(c,w,h)=>{
  c.fillStyle='#c3a459';c.fillRect(0,0,w,h);
  for(let i=0;i<5000;i++){const x=i*109%w,y=(i*i*31+i*17)%h;c.fillStyle=i%3===0?'#f8de8834':'#67521a1b';c.fillRect(x,y,1+i%4,1+i%3);}
  c.strokeStyle='#94753177';c.lineWidth=2;
  for(let a=-1;a<9;a++)for(let b=-1;b<9;b++){const x=a*32+(b%2)*16,y=b*32;c.beginPath();c.ellipse(x,y,8,13,0,0,Math.PI*2);c.stroke();c.beginPath();c.ellipse(x+16,y+16,3,6,0,0,Math.PI*2);c.stroke();}
  c.fillStyle='#533c1e45';c.fillRect(0,0,2,h);c.fillRect(w-1,0,1,h);
 };
 const carpetFallback=mapCanvas(128,128,(c,w,h)=>{
  c.fillStyle='#87652f';c.fillRect(0,0,w,h);
  for(let i=0;i<2300;i++){c.strokeStyle=i%3?'#af8c434c':'#3424166c';const x=i*31%128,y=i*i*7%128;c.beginPath();c.moveTo(x,y);c.lineTo(x+1+i%6,y+2);c.stroke();}
 });
 const wallpaper=mat({map:mapCanvas(256,256,paint),color:0xe9cf8b}),darkWall=mat({map:wallpaper.map,color:0xb39865});
 const walnut=mat({color:0x4a2c1a}),terrazzo=mat({color:0x4e4435}), carpet=mat({map:carpetFallback,color:0xc39f50});
 const brass=mat({color:0x977332,metalness:.34,roughness:.39}),black=mat({color:0x201810});
 const ceiling=mat({color:0x96764d}), tiles=mat({color:0xd0b38b}),lamp=flat({color:0xffe1a0}),lampDead=mat({color:0x8c7549});
 const tracery=mat({color:0x725735}), welcome=mat({color:0x92864a}), finish=mat({color:0x7b4c20});
 const materialMap={walnut,terrazzo,gold:carpet,tracery};
 const pictures={};
 // Load original project maps in parallel. Each marked finish has a generated/material fallback.
 await Promise.all([...Object.entries(textures).map(async([key,file])=>{
  const t=await imageTexture(new URL('./maze-textures/'+file+'.jpg',import.meta.url).href);if(!t)return;
  if(materialMap[key]){materialMap[key].map=t;materialMap[key].color.set(key==='walnut'?0xb9905d:key==='terrazzo'?0xb29c88:key==='tracery'?0xcfb476:0xb6904b);}
  else pictures[key]=flat({map:t,color:0xe1be8a});
 }), (async()=>{
  const t=await imageTexture(raw+'retro-road/hotel76/delyria_delights/textures/delyria-delights-sold-out-70s.png');if(t)pictures.soldout=flat({map:t,color:0xe2c092});
 })()]);
 const numberMats={};
 function plaque(text,small='SUNSET 76   /   ANNEX',tone='#eed094'){
  const k=text+'\0'+small;if(numberMats[k])return numberMats[k];
  return numberMats[k]=flat({map:mapCanvas(256,128,(c,w,h)=>{
   c.fillStyle='#20150d';c.fillRect(0,0,w,h);c.strokeStyle='#bd9550';c.lineWidth=4;c.strokeRect(7,7,w-14,h-14);
   c.strokeStyle='#735126';c.lineWidth=1;c.strokeRect(13,13,w-26,h-26);c.fillStyle=tone;
   c.textAlign='center';c.font='bold 41px Georgia';c.fillText(text,w/2,65);c.fillStyle='#d6ae62';c.font='11px Georgia';c.fillText(small,w/2,96);
  })});
 }
 const first=plaque('THE ANNEX','SUNSET 76 · LOWER YOUR VOICE'),last=plaque('ROOM 76','YOU WERE EXPECTED');
 let props=[];
 async function projectProp(file,w,h,d){
  if(!GLTFLoader)return null;
  try{
   const r=await new GLTFLoader().loadAsync(raw+'retro-road/'+file+'.glb'),m=r.scene,b=new T.Box3().setFromObject(m),s=b.getSize(new T.Vector3());
   if(Math.min(s.x,s.y,s.z)<=0)return null;
   const wrapper=new T.Group();const inset=new T.Group(),q=Math.min(w/s.x,h/s.y,d/s.z);
   inset.scale.setScalar(q);const c=b.getCenter(new T.Vector3());inset.position.set(-c.x*q,-c.y*q,-c.z*q);inset.add(m);wrapper.add(inset);
   props.push(wrapper);return wrapper;
  }catch{return null;}
 }
 const [phone,coffee]=await Promise.all([projectProp('wall_phone',.5,.72,.21),projectProp('coffee_brewer',.52,.58,.33)]);
 const work=new T.Object3D(),pinnedLight=new T.PointLight(0xffd688,6,7,2);
 pinnedLight.position.set(0,TOP+2.3,0);group.add(pinnedLight,new T.HemisphereLight(0xffe4b1,0x5a4435,1.65),new T.AmbientLight(0xffdbb4,.24));
 function clearRoom(){
  phone?.removeFromParent();coffee?.removeFromParent();
  for(const obj of [...room.children]){if(obj.isInstancedMesh)obj.dispose();room.remove(obj);}
 }
 function build(){
  clearRoom();layout=makeLayout(seed);
  const parts=new Map();
  function put(geo,m,xx,yy,zz,sx,sy,sz,a=0,tint=null){
   const k=geo.uuid+m.uuid;if(!parts.has(k))parts.set(k,{geo,m,items:[]});
   work.position.set(xx,yy,zz);work.rotation.set(0,a,0);work.scale.set(sx,sy,sz);work.updateMatrix();parts.get(k).items.push([work.matrix.clone(),tint]);
  }
  function block(m,xx,yy,zz,sx,sy,sz,a=0,tint=null){put(box,m,xx,yy,zz,sx,sy,sz,a,tint);}
  function placeSign(s,w,y,width,height,offset=.065){
   const a=[0,-Math.PI/2,Math.PI,Math.PI/2][w.side],nx=Math.sin(a),nz=Math.cos(a);
   put(plane,s,(w.x0+w.x1)/2+nx*offset,y,(w.z0+w.z1)/2+nz*offset,width,height,1,a);
  }
  const wallSlots=new Map();
  for(const wall of layout.walls){
   const {x0,z0,x1,z1}=wall,mx=(x0+x1)/2,mz=(z0+z1)/2,a=z0===z1?0:Math.PI/2;
   const t=layout.rng()<.16?darkWall:wallpaper;
   block(t,mx,1.59,mz,CELL+.014,2.15,THICK,a);
   block(walnut,mx,.44,mz,CELL+.015,.88,THICK+.022,a);
   block(black,mx,.075,mz,CELL+.015,.15,THICK+.065,a);
   block(brass,mx,.891,mz,CELL+.015,.027,THICK+.078,a);
   block(black,mx,2.57,mz,CELL+.015,.13,THICK+.024,a);
   const alt=wall.side===0?wall.cell-N:wall.side===3?wall.cell-1:null;
   for(const s of [wall,alt!==null&&alt>=0?{...wall,cell:alt,side:wall.side===0?2:1}:null])if(s){
    if(!wallSlots.has(s.cell))wallSlots.set(s.cell,[]);
    wallSlots.get(s.cell).push(s);
   }
  }
  const exhibitSlots=chooseExhibitWalls(layout,wallSlots);
  const marked=new Set(exhibitSlots.map(([,w])=>w));
  const trims=new T.Color();
  for(let i=0;i<N*N;i++){
   const [cx,cz]=center(i),d=layout.distance[i],choices=wallSlots.get(i)??[],slot=choices.find(w=>!marked.has(w)),paths=layout.neighbors(i);
   const c=i===layout.finish?finish:i===layout.start?welcome:carpet;
   block(terrazzo,cx,-.037,cz,CELL,.081,CELL);
   block(c,cx,.012,cz,1.49,.025,1.49,Math.PI/2*(i%2),trims.setScalar((.73+.26*layout.rng())).clone());
   block(ceiling,cx,2.686,cz,CELL+.012,.14,CELL+.012);
   block(i%11===3?tracery:tiles,cx,2.608,cz,1.72,.032,1.72);
   block(black,cx,2.559,cz,1.04,.065,.31,i%2?Math.PI/2:0);
   block(d%13===4?lampDead:lamp,cx,2.522,cz,.97,.04,.24,i%2?Math.PI/2:0);
   if(slot&&(i===layout.finish||i===layout.start)){
    placeSign(i===layout.finish?last:first,slot,1.56,1.33,.58,.16);
    const a=[0,-Math.PI/2,Math.PI,Math.PI/2][slot.side],nx=Math.sin(a),nz=Math.cos(a);
    const mx=(slot.x0+slot.x1)/2,mz=(slot.z0+slot.z1)/2;
    block(black,mx+.10*nx,.985,mz+.10*nz,1.46,1.89,.08,a);
    block(brass,mx+.144*nx,2.08,mz+.144*nz,1.49,.058,.037,a);
    // The hotel lobby counter is recast as a much shallower service hatch.
    for(const sx of [-1,1]){
     const tx=sx*.71*Math.cos(a),tz=-sx*.71*Math.sin(a);
     block(walnut,mx+nx*.111+tx,1.09,mz+nz*.111+tz,.10,2.07,.14,a);
     block(brass,mx+nx*.188+tx,1.09,mz+nz*.188+tz,.016,2.00,.023,a);
    }
    if(i===layout.start){
     block(walnut,mx+.18*nx,.89,mz+.18*nz,1.1,.22,.18,a);
     block(brass,mx+.26*nx,1.011,mz+.26*nz,1.14,.044,.135,a);
     placeSign(pictures.checkin??plaque('CHECK IN'),slot,.67,.73,.26,.167);
    }
    if(i===layout.finish&&coffee){
     coffee.position.set(mx+.30*nx,.88,mz+.30*nz);coffee.rotation.y=a;room.add(coffee);
     block(black,mx+.27*nx,.29,mz+.27*nz,.59,.54,.30,a);
    }
   }else if(slot&&((i%4===0)||(paths.length===1))){
    const rotation=[0,-Math.PI/2,Math.PI,Math.PI/2][slot.side],nx=Math.sin(rotation),nz=Math.cos(rotation);
    const mx=(slot.x0+slot.x1)/2,mz=(slot.z0+slot.z1)/2;
    if(i%3===0){
     block(black,mx+.075*nx,1.09,mz+.075*nz,.86,2.00,.048,rotation);
     block(brass,mx+.102*nx,1.98,mz+.102*nz,.90,.038,.025,rotation);
     block(brass,mx+.12*nx+.27*Math.cos(rotation),1.01,mz+.12*nz-.27*Math.sin(rotation),.13,.032,.044,rotation);
     placeSign(plaque(String(70+i%5),'GUEST ROOM'),slot,1.63,.40,.19,.109);
    }else{
     const names=['clock','checkin','directory','poster','events','soldout'],name=names[i%names.length],m=pictures[name]??plaque('VACANCY','ANNEX OFFICE'); 
     block(walnut,mx+.085*nx,1.51,mz+.085*nz,name==='checkin'||name==='soldout'?1.21:.83,name==='checkin'||name==='soldout'?.59:.77,.046,rotation);
     placeSign(m,slot,1.51,name==='checkin'||name==='soldout'?1.13:.74,name==='checkin'||name==='soldout'?.50:.69,.111);
    }
   }
  }
  if(phone){
   const i=[...wallSlots.keys()].find(i=>i!==layout.finish&&i!==layout.start&&layout.neighbors(i).length===1);
   const w=wallSlots.get(i)?.[1]??wallSlots.get(i)?.[0];
   if(w){const a=[0,-Math.PI/2,Math.PI,Math.PI/2][w.side],nx=Math.sin(a),nz=Math.cos(a);
    phone.position.set((w.x0+w.x1)/2+nx*.18,1.28,(w.z0+w.z1)/2+nz*.18);phone.rotation.y=a;room.add(phone);}
  }
  exhibits.mount(exhibitSlots,seed);
  for(const {geo,m,items} of parts.values()){
   const mesh=new T.InstancedMesh(geo,m,items.length);items.forEach(([matrix,col],i)=>{mesh.setMatrixAt(i,matrix);if(col)mesh.setColorAt(i,col);});mesh.computeBoundingSphere();room.add(mesh);
  }
 }
 function matrix(){pivot.rotation.y=yaw;room.position.set(-x,0,-z);}
 function pin(){
  if(!camera)return;
  group.localToWorld(anchor.set(0,floorHeight+2,0));
  if(camera.parent)camera.parent.worldToLocal(point.copy(anchor));else point.copy(anchor);
  camera.position.copy(point);
 }
 function reset(look){
  [x,z]=center(layout.start);yaw=turn=0;pending=tap=null;won=false;lastCell=null;matrix();pin();
  info.textContent='Room 76 is somewhere in the Annex.';
  status.textContent='Stay on the centre mark. Shift or turn the hotel to find Room 76.';
  if(look&&camera){
   const span=i=>{const d=i-layout.start;let n=1;for(let j=i;layout.neighbors(j).includes(j+d);j+=d)n++;return n;};
   const firstStep=layout.neighbors(layout.start).sort((a,b)=>span(b)-span(a))[0];
   const [xx,zz]=center(firstStep);camera.lookAt(group.localToWorld(aim.set(xx-x,floorHeight+1.43,zz-z)));
  }
 }
 function update(dt){
  if(!active)return;const step=Math.min(.05,Math.max(0,dt||0));let move=pending;pending=null;
  const r=yaw,df=turn-yaw;yaw+=Math.abs(df)<.001?df:df*(1-Math.exp(-step*9));
  if(tap){const amount=Math.min(tap.r,step*1.65);move=[tap.x*amount,tap.z*amount];tap.r-=amount;if(tap.r<=.001)tap=null;}
  if(move){
   const scale=Math.min(1,step*2.65/(Math.hypot(...move)||1)),c=Math.cos(r),s=Math.sin(r);
   const dx=move[0]*scale,dz=move[1]*scale;
   [x,z]=slide(layout,x,z,dx*c-dz*s,dx*s+dz*c,radius);
  }
  matrix();pin();
  const i=cellAt(x,z);
  if(i!==lastCell){lastCell=i;if(i===layout.finish){won=true;status.textContent='You found Room 76. Stay a while, shuffle the halls, or return to the dome.';info.textContent='Room 76 · found';}
   else info.textContent=won?'Room 76 · found':'Brass clue: '+layout.distance[i]+' passages away.';}
 }
 build();
 return {group,controls,toolbar,activate(){active=true;reset(true);void exhibits.activate();},deactivate(){active=false;pending=tap=null;exhibits.deactivate();},
  handleClick(object){return Number.isInteger(object?.userData?.mirrorExhibit)&&exhibits.open(object.userData.mirrorExhibit);},update,
  slideMovement(next,current,r){
   if(!active)return;
   const dx=next.x-current.x,dz=next.z-current.z;if(Math.hypot(dx,dz)>.00005)pending=[dx,dz];
   if(Number.isFinite(r))radius=Math.max(.22,Math.min(.52,r));
   group.localToWorld(anchor.set(0,0,0));next.x=anchor.x;next.z=anchor.z;
  },
  checkCollision(){return false;},
  surface(){return group.localToWorld(anchor.set(0,floorHeight,0)).y;},
  getState(){return {x,z,yaw,seed,cell:cellAt(x,z),finish:layout.finish,won};},
  dispose(){if(dead)return;dead=true;active=false;exhibits.dispose();clearRoom();for(const m of props)m.traverse(o=>{if(o.isMesh){shared.add(o.geometry);for(const a of Array.isArray(o.material)?o.material:[o.material]){ownedMaterials.add(a);for(const v of Object.values(a))if(v?.isTexture)ownedMaps.add(v);}}});
   for(const g of shared)g.dispose();for(const m of ownedMaterials)m.dispose();for(const t of ownedMaps)t.dispose();controls.remove();toolbar.remove();}
 };
}
