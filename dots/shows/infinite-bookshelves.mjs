export function createLibrary({audiobook,THREE:T,camera,interactionElement:canvas,document:doc}){
 const group=new T.Group();group.name='Infinite Bookshelves';
 const controls=doc.createElement('div');controls.textContent='Descend the curved steps. Choose one of three stairways around the outer wall. Face the well and double-tap to jump back.';
 const base=4.871543, tau=2*Math.PI,steps=96,turnRise=14.4,starts=3,radius=10.1;
 const cube=new T.BoxGeometry(),dummy=new T.Object3D(),local=new T.Vector3(),dir=new T.Vector3();
 const wood=new T.MeshStandardMaterial({color:0x71452c,roughness:.72});
 const ground=new T.Group();group.add(ground);
 function disk(r,top,depth,material){
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,depth,256),material);
  mesh.position.y=top-depth/2;ground.add(mesh);
 }
 const stone=new T.MeshStandardMaterial({color:0x795d50,roughness:.8});
 disk(11.65,.001,.24,wood);
 const plinthRadius=1.9, treads=30, treadDepth=.205;
 for(let i=treads-1;i>=0;i--)disk(plinthRadius+i*treadDepth,base*(1-i/treads),base/treads,stone);
 function groundHeight(r){
  const step=Math.max(0,Math.ceil((r-plinthRadius)/treadDepth));
  return Math.max(.001,base*(1-step/treads));
 }
 // One instanced mesh describes a complete turn. All three stairways reuse its buffers.
 const books=new Map();
 const blocks=[];
 function block(a,r,y,w,h,d,color){
  dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);dummy.rotation.set(0,-a,0);
  dummy.scale.set(w,h,d);dummy.updateMatrix();blocks.push([dummy.matrix.clone(),color]);
 }
 const palette=[0x843b3d,0x34564b,0x435575,0xae884f,0x704558];
 for(let i=0;i<steps;i++){
  const a=(i+.5)*tau/steps,y=(i+1)*turnRise/steps;

  block(a,11.24,y+1.26,.14,2.56,.76,0x38291f);
  for(let row=0;row<3;row++){
   block(a,11.04,y+.14+row*.8,.45,.07,.74,0xb78b56);
   for(let j=0;j<4;j++){
    const h=.45+.055*((i+j+row)%4);
    books.set(blocks.length,{bay:i,row:row+1,book:j+1});
    block(a+(j-1.5)*.015,11.05,y+.18+row*.8+h/2,.25,h,.14,palette[(i+j+row)%palette.length]);
   }
  }

  block(a,9.07,y+.43,.055,.86,.055,0xa47f48);
 }
 const turn=new T.InstancedMesh(cube,new T.MeshStandardMaterial({roughness:.65}),blocks.length);
 blocks.forEach(([matrix,color],i)=>{turn.setMatrixAt(i,matrix);turn.setColorAt(i,new T.Color(color));});
 // Each wedge follows concentric arcs and meets its neighbours on radial lines.
 const arc=tau/steps,inner=radius-1.075,outer=radius+1.075;
 const wedge=new T.Shape();
 wedge.absarc(0,0,outer,0,-arc,true);
 wedge.lineTo(inner*Math.cos(arc),-inner*Math.sin(arc));
 wedge.absarc(0,0,inner,-arc,0,false);wedge.closePath();
 const treadGeometry=new T.ExtrudeGeometry(wedge,{depth:.15,curveSegments:4,bevelEnabled:false});
 treadGeometry.rotateX(-Math.PI/2);
 const treadsMesh=new T.InstancedMesh(treadGeometry,wood,steps);
 for(let i=0;i<steps;i++){
  dummy.position.set(0,i*turnRise/steps,0);dummy.rotation.set(0,-i*arc,0);dummy.scale.setScalar(1);dummy.updateMatrix();
  treadsMesh.setMatrixAt(i,dummy.matrix);
 }
 class RailPath extends T.Curve {
  getPoint(t,out=new T.Vector3()){return out.set(9.07*Math.cos(t*tau),.95+t*turnRise,9.07*Math.sin(t*tau));}
 }
 const railGeometry=new T.TubeGeometry(new RailPath(),256,.043,10,false);
 const brass=new T.MeshStandardMaterial({color:0xc69c61,metalness:.72,roughness:.28});
 // Five slots per stair cover a partial turn plus three ahead and one behind.
 const runs=Array.from({length:starts},(_,j)=>Array.from({length:5},(_,i)=>{
  const mesh=new T.InstancedMesh(turn.geometry,turn.material,0);
  mesh.instanceMatrix=turn.instanceMatrix;mesh.instanceColor=turn.instanceColor;mesh.count=turn.count;
  mesh.frustumCulled=false;mesh.rotation.y=-j*tau/starts;
  mesh.userData.stair=j;
  const assembly=new T.Group();assembly.rotation.y=mesh.rotation.y;mesh.rotation.y=0;
  const treadBatch=new T.InstancedMesh(treadGeometry,wood,0);
  treadBatch.count=steps;treadBatch.instanceMatrix=treadsMesh.instanceMatrix;treadBatch.frustumCulled=false;
  assembly.add(mesh,treadBatch,new T.Mesh(railGeometry,brass));group.add(assembly);return assembly;
 }));
 const wall=new T.Mesh(new T.CylinderGeometry(11.58,11.58,200,96,1,false),new T.MeshBasicMaterial({color:0x20171b,side:T.BackSide}));
 group.add(wall);
 // Stacked translucent horizontal veils build optical depth near each streaming boundary.
 const haze=new T.Group();group.add(haze);
 for(const sign of [-1,1])for(let i=0;i<9;i++){
  const veil=new T.Mesh(new T.CircleGeometry(11.59,64),new T.MeshBasicMaterial({color:0x292028,transparent:i<8,opacity:(i+1)/9,depthWrite:i===8,side:T.DoubleSide}));
  veil.rotation.x=-Math.PI/2;veil.userData.layer=i;veil.userData.side=sign;haze.add(veil);
 }
 group.add(new T.HemisphereLight(0xffe3af,0x77636b,1.6));
 let active=false,drop=null,last=null,press=null,path=null,angle=0,offset=0;
 const mod=a=>(a%tau+tau)%tau;
 function stairAngle(x,z){
  const raw=Math.atan2(z,x)-path*tau/starts;
  return raw+tau*Math.round((angle-raw)/tau);
 }
 function entry(x,z){
  if(Math.hypot(x,z)<9.02)return null;
  for(let j=0;j<starts;j++){const a=mod(Math.atan2(z,x)-j*tau/starts);if(a<tau/steps*2)return j;}
  return null;
 }
 function place(alt){
  const level=Math.max(0,Math.floor(alt/turnRise)),first=Math.max(0,level-1);
  for(const slots of runs)slots.forEach((mesh,i)=>{mesh.position.y=(first+i)*turnRise-offset;mesh.children[0].userData.turn=first+i;});
  ground.visible=alt<turnRise*1.8;ground.position.y=-offset;
  wall.position.y=alt-offset+15;
  for(const v of haze.children){
   const below=v.userData.side<0;v.visible=!below||alt-turnRise*.45-v.userData.layer*.8>0;
   v.position.y=(below?alt-turnRise*.45-v.userData.layer*.8:alt+turnRise*2.8+v.userData.layer*.95)-offset;
  }
 }
 function height(x,z){
  if(drop)return drop.y-2;
  if(path===null)return groundHeight(Math.hypot(x,z));
  return Math.max(0,Math.floor(stairAngle(x,z)*steps/tau)+1)*turnRise/steps-offset;
 }
 function allowed(x,z,r){
  const dist=Math.hypot(x,z);
  if(path===null)return dist<=11.42-r;
  if(angle<.18&&dist<radius&&dist>=8.5)return true;
  return dist>=9.04+r&&dist<=10.93-r;
 }
 const dialog=doc.createElement('dialog'),heading=doc.createElement('h2'),grid=doc.createElement('div');
 dialog.setAttribute('aria-label','Choose an audiobook');dialog.style.cssText='position:fixed;inset:0;margin:auto;width:min(340px,88vw);height:fit-content;max-height:85vh;overflow:auto;box-sizing:border-box;background:#302522;color:#f7e8ce;border:1px solid #ad895a;border-radius:10px;padding:20px;font:16px system-ui';
 grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';
 const form=doc.createElement('form'),pageLabel=doc.createElement('label'),page=doc.createElement('input'),send=doc.createElement('button'),close=doc.createElement('button'),status=doc.createElement('p');
 page.type='number';page.min='1';page.step='1';page.required=true;page.inputMode='numeric';
 page.style.cssText='display:block;width:100%;box-sizing:border-box;padding:8px;margin:4px 0 10px';
 pageLabel.append('Page number',page);send.textContent='Generate or play page';send.type='submit';
 status.setAttribute('aria-live','polite');close.type='button';close.textContent='Close';close.onclick=()=>dialog.close();
 form.append(pageLabel,send);dialog.append(heading,grid,form,status,close);doc.body.append(dialog);
 let shelf=null,chosen=0;
 const choices=Array.from({length:4},(_,i)=>{
  const button=doc.createElement('button');button.type='button';button.textContent='Book '+(i+1);
  button.style.cssText='padding:12px;border:1px solid #ae9364;border-radius:6px;color:#fff1d7;cursor:pointer';
  button.onclick=()=>{chosen=i+1;page.value='1';form.hidden=false;status.textContent='';paintChoices();page.focus();};
  grid.append(button);return button;
 });
 function paintChoices(){choices.forEach((button,i)=>{button.setAttribute('aria-pressed',String(chosen===i+1));button.style.background=chosen===i+1?'#78582c':'#473932';});}
 let session=0,busy=false,ownsAudio=false;
 const pages=new Map();
 function endAudio(){session++;if(ownsAudio)audiobook?.stop();ownsAudio=false;}
 function saved(id){if(pages.has(id))return pages.get(id);try{return doc.defaultView.localStorage.getItem('library-clip:'+id);}catch{return null;}}
 form.onsubmit=async e=>{
  e.preventDefault();const n=page.valueAsNumber;
  if(!shelf||!chosen||!Number.isSafeInteger(n)||n<1){page.reportValidity();return;}
  const bookId='library/'+shelf.caseNumber+'/'+shelf.shelfNumber+'/'+chosen;
  const detail={...shelf,book:chosen,bookId,page:n,requestId:bookId+'/page/'+n,mode:n===1?'start':'extend',
   sourcePageId:n===1?null:bookId+'/page/1',previousPageId:n===1?null:bookId+'/page/'+(n-1),durationSeconds:180,
   prompt:n===1?'Begin a new audiobook. Introduce yourself by name, announce the title of the book you are performing, and briefly tell the listener what it is about. Then begin Chapter 1. Pace the introduction and chapter to finish within three minutes.':
    'Perform page '+n+' of this audiobook. Use the same book’s page 1 recording and story data as the basis for the extension. Continue from the preceding page in the same voice, style and storyline. Skip the opening introduction and keep this installment within three minutes.'};
  if(busy)return;
  if(!audiobook?.generateSong||!audiobook?.extendSong||!audiobook?.play||!audiobook?.stop){status.textContent='Library audio is awaiting the space connection.';return;}
  const previous=saved(detail.previousPageId),existing=saved(detail.requestId);
  if(!existing&&n>1&&!previous){status.textContent='Generate page '+(n-1)+' of this book first.';return;}
  endAudio();const visit=session;busy=true;send.disabled=true;
  try{
   status.textContent=existing?'Loading recording…':'Generating narration…';
   let id=existing;
   if(!id){
    const title='Case '+detail.caseNumber+', shelf '+detail.shelfNumber+', book '+chosen;
    const clip=n===1?await audiobook.generateSong({title,soundPrompt:'Spoken-word audiobook, solo narrator, no music or singing. '+detail.prompt+' Library volume: '+title}):
     await audiobook.extendSong({clipId:previous,instruction:detail.prompt,extendSeconds:60,title:title+' · Page '+n});
    if(!clip?.id)throw Error('The generator returned no recording.');
    id=clip.id;pages.set(detail.requestId,id);try{doc.defaultView.localStorage.setItem('library-clip:'+detail.requestId,id);}catch{}
   }
   if(!active||session!==visit)return;
   ownsAudio=true;await audiobook.play(id);
   if(active&&session===visit)status.textContent='Playing book '+detail.book+', page '+n+'.';
  }catch(error){if(active&&session===visit)status.textContent=error.message||'Audio unavailable. Try again.';}
  finally{busy=false;send.disabled=false;}
 };
 const picker=new T.Raycaster(),pointer=new T.Vector2();picker.far=4;
 function inspectBook(e){
  const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return false;
  if(doc.pointerLockElement===canvas)pointer.set(0,0);
  else pointer.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height);
  picker.setFromCamera(pointer,camera);
  const hit=picker.intersectObjects(runs.flat(),true)[0],address=hit&&books.get(hit.instanceId);
  if(!address||hit.object.userData.stair===undefined)return false;
  const id=(hit.object.userData.turn*starts+hit.object.userData.stair)*steps+address.bay+1;
  shelf={caseNumber:id,shelfNumber:address.row};chosen=0;heading.textContent='Case '+id+' · Shelf '+address.row;form.hidden=true;status.textContent='';paintChoices();
  if(doc.pointerLockElement)doc.exitPointerLock?.();dialog.showModal();return true;
 }
 function down(e){if(active&&e.isPrimary&&e.button===0)press=[e.clientX,e.clientY,e.pointerId];}
 function move(e){if(press&&(Math.hypot(e.clientX-press[0],e.clientY-press[1])>8||Math.hypot(e.movementX||0,e.movementY||0)>8)){press=null;last=null;}}
 function up(e){
  const p=press;press=null;if(!p||p[2]!==e.pointerId||Math.hypot(e.clientX-p[0],e.clientY-p[1])>8||drop)return;
  if(inspectBook(e)){last=null;return;}
  group.worldToLocal(camera.getWorldPosition(local));camera.getWorldDirection(dir);
  const distance=Math.hypot(local.x,local.z),horizontal=Math.hypot(dir.x,dir.z);
  if(path===null||distance<4.45||horizontal<.15||-(local.x*dir.x+local.z*dir.z)<.7*distance*horizontal){last=null;return;}
  if(last&&e.timeStamp-last.t<400&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<24){
   drop={x:local.x,z:local.z,y:local.y,t:0,startY:local.y,altitude:local.y+offset-base-2};last=null;
  }else last={t:e.timeStamp,x:e.clientX,y:e.clientY};
 }
 function cancel(){press=null;last=null;}
 const handlers=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',cancel]];
 for(const [e,f] of handlers)canvas?.addEventListener(e,f);
 function position(x,y,z){local.set(x,y,z);group.localToWorld(local);camera.parent?.worldToLocal(local);camera.position.copy(local);}
 place(0);
 return {group,controls,activate(){active=true;path=null;angle=offset=0;drop=null;place(0);position(1.6,base+2,0);camera.lookAt(group.localToWorld(new T.Vector3(5.5,base+1,0)));},
 deactivate(){endAudio();if(dialog.open)dialog.close();active=false;cancel();drop=null;},
 surface(pos,parent){return parent.position.y+height(pos.x-parent.position.x,pos.z-parent.position.z);},
 checkCollision(next,current,r,parent){return !drop&&!allowed(next.x-parent.position.x,next.z-parent.position.z,r);},
 update(dt){
  if(!active)return;
  if(drop){
   drop.t+=Math.min(.1,dt);const duration=Math.max(.8,Math.sqrt(2*Math.abs(drop.altitude)/9.81));
   const f=Math.min(1,drop.t/duration),absolute=base+2+drop.altitude*(1-f*f)+.55*Math.sin(Math.PI*f);
   offset=Math.max(0,Math.floor((absolute-2)/turnRise))*turnRise;place(absolute-2);
   const inward=Math.min(1,drop.t/.75);drop.y=absolute-offset;position(drop.x*(1-inward),drop.y,drop.z*(1-inward));
   if(f===1){path=null;angle=offset=0;drop=null;place(0);position(0,base+2,0);}return;
  }
  group.worldToLocal(camera.getWorldPosition(local));
  if(path===null){path=entry(local.x,local.z);angle=0;if(path===null)return;}
  angle=stairAngle(local.x,local.z);
  if(angle<0||(angle<.18&&Math.hypot(local.x,local.z)<9.02)){path=null;angle=0;return;}
  const alt=angle/tau*turnRise,old=offset;offset=Math.floor(alt/turnRise)*turnRise;
  if(old!==offset)position(local.x,local.y+old-offset,local.z);place(alt);
 },dispose(){endAudio();active=false;for(const [e,f] of handlers)canvas?.removeEventListener(e,f);dialog.remove();controls.remove();turn.dispose();treadsMesh.dispose();}};
}

