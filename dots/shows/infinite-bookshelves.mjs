export function createLibrary({THREE:T,camera,interactionElement:canvas,document:doc}){
 const group=new T.Group();group.name='Infinite Bookshelves';
 const controls=doc.createElement('div');controls.textContent='Climb the spiral. Face the central well and double-tap or double-click to jump down.';
 const base=4.871543,run=Math.PI/4,count=8,rise=.96,low=base-rise;
 const wood=new T.MeshStandardMaterial({color:0x633b26,roughness:.68});
 const gold=new T.MeshStandardMaterial({color:0xb08a50,metalness:.65,roughness:.32});
 const cube=new T.BoxGeometry(),dummy=new T.Object3D();
 function box(parent,x,y,z,w,h,d,mat){
  const mesh=new T.Mesh(cube,mat);mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh);return mesh;
 }
 const plinth=new T.Mesh(new T.CylinderGeometry(3,3,base,48),wood);
 plinth.position.y=base/2;group.add(plinth);
 for(let i=0;i<8;i++)box(group,2.8+i*.35,base-(i+1)*.12-.12,0,.36,.24,1.6,wood);
 const palette=[0x783634,0x294b45,0x35465c,0x866641,0x653f55,0x777451];
 const slots=[];
 for(let k=0;k<3;k++){
  const root=new T.Group();group.add(root);
  const blocks=[];
  function block(angle,r,y,radial,h,tangent,color){
   dummy.position.set(Math.cos(angle)*r,y,Math.sin(angle)*r);dummy.rotation.set(0,-angle,0);
   dummy.scale.set(radial,h,tangent);dummy.updateMatrix();blocks.push([dummy.matrix.clone(),color]);
  }
  for(let i=0;i<count;i++){
   const a=(i+.5)*run/count,y=(i+1)*rise/count;
   block(a,5.55,y-.11,2.1,.22,.67,0x75492d);
   block(a,6.64,y+1.08,.12,2.2,.68,0x40291e);
   for(let row=0;row<3;row++){
    block(a,6.48,y+.12+row*.67,.46,.07,.67,0xb08750);
    for(let j=0;j<5;j++)block(a+(j-2)*.018,6.49,y+.155+row*.67+(.43+(i+j)%3*.055)/2,.25,.43+(i+j)%3*.055,.093,palette[(j+row*3+i)%palette.length]);
   }
   block(a,4.55,y+.8,.06,.07,.51,0xb99b60);
   block(a,4.55,y+.38,.055,.78,.055,0xa27b44);
  }
  const mat=new T.MeshStandardMaterial({roughness:.63});
  const batch=new T.InstancedMesh(cube,mat,blocks.length);
  blocks.forEach(([matrix,color],i)=>{batch.setMatrixAt(i,matrix);batch.setColorAt(i,new T.Color(color));});
  root.add(batch);slots.push(root);
 }
 const lamp=new T.HemisphereLight(0xffe3af,0x645465,1.4);group.add(lamp);
 let flight=0,offset=0,active=false,drop=null,last=null,press=null;
 const local=new T.Vector3(),dir=new T.Vector3();
 function place(){
  const first=Math.max(0,flight-1);slots.forEach((root,i)=>{const n=first+i;root.rotation.y=-(n%8)*run;root.position.y=low+n*rise-offset;});
  plinth.parent.children.slice(0,9).forEach(o=>{o.visible=offset===0;});
 }
 function angleAt(x,z){
  const raw=Math.atan2(z,x),mid=(flight+.5)*run;
  return raw+2*Math.PI*Math.round((mid-raw)/(2*Math.PI));
 }
 function onEntry(x,z){return flight<2&&x>=0&&x<=5.8&&Math.abs(z)<.81;}
 function height(x,z){
  if(drop)return drop.y-2;
  if(flight<2&&Math.hypot(x,z)<=3)return base;
  if(onEntry(x,z)&&z<=.28)return base-.12*Math.max(0,Math.min(8,Math.floor((x-2.625)/.35)+1));
  const a=Math.max(0,angleAt(x,z));return low+(Math.floor(a/(run/count))+1)*rise/count-offset;
 }
 function allowed(x,z,r){
  if(flight<2&&(Math.hypot(x,z)<3-r||onEntry(x,z)))return true;
  const dist=Math.hypot(x,z);return dist>=4.52+r&&dist<=6.29-r&&angleAt(x,z)>=0;
 }
 function down(e){if(active&&e.isPrimary&&e.button===0)press=[e.clientX,e.clientY,e.pointerId];}
 function move(e){if(press&&(Math.hypot(e.clientX-press[0],e.clientY-press[1])>8||Math.hypot(e.movementX||0,e.movementY||0)>8)){press=null;last=null;}}
 function up(e){
  const p=press;press=null;if(!p||p[2]!==e.pointerId||Math.hypot(e.clientX-p[0],e.clientY-p[1])>8||drop)return;
  group.worldToLocal(camera.getWorldPosition(local));camera.getWorldDirection(dir);
  const distance=Math.hypot(local.x,local.z),horizontal=Math.hypot(dir.x,dir.z);
  if(distance<4.45||horizontal<.15||-(local.x*dir.x+local.z*dir.z)<.7*distance*horizontal){last=null;return;}
  if(last&&e.timeStamp-last.t<400&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<24){
   drop={x:local.x,z:local.z,y:local.y,t:0,startY:local.y,altitude:Math.max(0,local.y+offset-base-2)};last=null;
  }else last={t:e.timeStamp,x:e.clientX,y:e.clientY};
 }
 function cancel(){press=null;last=null;}
 const handlers=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',cancel]];
 for(const [e,f] of handlers)canvas?.addEventListener(e,f);
 function position(x,y,z){local.set(x,y,z);group.localToWorld(local);camera.parent?.worldToLocal(local);camera.position.copy(local);}
 place();
 return {group,controls,activate(){active=true;flight=offset=0;drop=null;place();position(1.6,base+2,0);camera.lookAt(group.localToWorld(new T.Vector3(5.5,base+1,0)));},
 deactivate(){active=false;cancel();drop=null;},
 surface(pos,parent){return parent.position.y+height(pos.x-parent.position.x,pos.z-parent.position.z);},
 checkCollision(next,current,r,parent){return !drop&&!allowed(next.x-parent.position.x,next.z-parent.position.z,r);},
 update(dt){
  if(!active)return;
  if(drop){
   drop.t+=Math.min(.1,dt);const duration=Math.max(.8,Math.sqrt(2*drop.altitude/9.81));
   const f=Math.min(1,drop.t/duration),absolute=base+2+drop.altitude*(1-f*f)+.55*Math.sin(Math.PI*f);
   flight=Math.max(0,Math.floor((absolute-2-low)/rise));offset=Math.floor(flight/8)*8*rise;place();
   const inward=Math.min(1,drop.t/.75);drop.y=absolute-offset;position(drop.x*(1-inward),drop.y,drop.z*(1-inward));
   if(f===1){flight=offset=0;drop=null;place();position(0,base+2,0);}return;
  }
  group.worldToLocal(camera.getWorldPosition(local));if(Math.hypot(local.x,local.z)<4.45)return;
  const next=Math.max(0,Math.floor(angleAt(local.x,local.z)/run));if(next===flight)return;
  flight=next;const old=offset;offset=Math.floor(flight/8)*8*rise;
  if(old!==offset)position(local.x,local.y+old-offset,local.z);place();
 },dispose(){active=false;for(const [e,f] of handlers)canvas?.removeEventListener(e,f);controls.remove();gold.dispose();}};
}
