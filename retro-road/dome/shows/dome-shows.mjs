import {loadObserver} from './sky-settings.mjs';
import {observingSites} from './observing-sites.mjs';
import {createVideoDome} from './video360.mjs';
export function validateManifest(m){
 if(m?.schemaVersion!==1||!Array.isArray(m.interiors))throw Error('Unsupported dome manifest');
 const ids=new Set();for(const d of m.interiors){if(!d.id||ids.has(d.id))throw Error('Duplicate/missing dome interior id');ids.add(d.id);if(!['gltf','planetarium','video360','library','maze'].includes(d.type))throw Error('Unknown dome interior type');if(d.enabled&&d.type==='gltf'&&(!d.glb||!d.collisions))throw Error('GLB interior needs geometry and collisions');}
 if(!m.interiors.some(d=>d.id===m.defaultInterior&&d.enabled))throw Error('Default interior must be enabled');
 if(!Number.isFinite(m.observer?.latitude)||Math.abs(m.observer.latitude)>90||!Number.isFinite(m.observer?.longitude)||Math.abs(m.observer.longitude)>180)throw Error('Invalid observing location');return m;
}
export function createDomeShows({audiobook,mirror,THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,createWoodland,warm,onShellVisible,document:doc=globalThis.document,base='https://raw.githubusercontent.com/regtable/assets/main/retro-road/dome/'}){
 const fallback={schemaVersion:1,defaultInterior:'woodland',observer:{name:'Jodrell Bank',latitude:53.2353,longitude:-2.3054,heightMetres:80},interiors:[{id:'woodland',title:'Woodland retreat',type:'gltf',enabled:true,glb:'interior-one.glb',collisions:'interior-one-collisions.json'}]};
 const shows=new Map(),showLoads=new Map(),rooms=new Map();
 let manifest=fallback,manifestReady=false,selected='woodland',pending=null,disposed=false,inside=false,wasInside=false,selectionTicket=0,activeShowId=null;
 const abort=new AbortController();
 const definition=id=>manifest.interiors.find(d=>d.id===id);
 const woodland=createWoodland({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,isSelected:()=>selected==='woodland',isVisible:()=>selected==='woodland'||pending?.id==='woodland',getDefinition:()=>definition('woodland'),shouldPreload:()=>selected==='woodland'||pending?.id==='woodland'});
 rooms.set('woodland',woodland);
 const consoleRoot=new THREE.Group();consoleRoot.name='Dome inner rail selection plates';consoleRoot.visible=false;group.add(consoleRoot);
 let returnPose=null,guideRequest=null,guideWritten=false,floorBridge=null;
 const lastGuidePose=new THREE.Quaternion(),destination=new THREE.Quaternion(),parentRotation=new THREE.Quaternion();
 const aim=new THREE.Matrix4(),eyeWorld=new THREE.Vector3(),aimWorld=new THREE.Vector3();
 const hudStyle=new WeakMap();
 function steer(show,delta){
  if(show?.modalOpen?.())return;
  const request=show?.group.userData.tourTarget;
  if(!camera||!request){guideRequest=null;guideWritten=false;return;}
  if(request!==guideRequest){guideRequest=request;guideWritten=false;}
  // A host mouse/touch look between two updates takes over this cue. The next
  // distinct cue may guide again, but an old target must not fight the viewer.
  if(guideWritten&&camera.quaternion.angleTo(lastGuidePose)>.004){
   delete show.group.userData.tourTarget;guideWritten=false;return;
  }
  aimWorld.copy(request);show.group.localToWorld(aimWorld);camera.getWorldPosition(eyeWorld);
  if(eyeWorld.distanceToSquared(aimWorld)<1e-10){delete show.group.userData.tourTarget;return;}
  aim.lookAt(eyeWorld,aimWorld,camera.up);destination.setFromRotationMatrix(aim);
  if(camera.parent)destination.premultiply(camera.parent.getWorldQuaternion(parentRotation).invert());
  camera.quaternion.slerp(destination,1-Math.exp(-Math.max(0,delta)*2.5));
  lastGuidePose.copy(camera.quaternion);guideWritten=true;
  if(camera.quaternion.angleTo(destination)<.002)delete show.group.userData.tourTarget;
 }
 function makePlates(){
  for(const child of [...consoleRoot.children]){child.removeFromParent();release(child);}
  manifest.interiors.filter(d=>d.enabled).forEach((d,i,all)=>{
   const angle=-Math.PI/2+(i-(all.length-1)/2)*.48,r=3.56;
   const plate=new THREE.Group();plate.position.set(Math.cos(angle)*r,6.12,Math.sin(angle)*r);plate.rotation.y=Math.atan2(Math.cos(angle),Math.sin(angle));
   const c=doc.createElement('canvas');c.width=768;c.height=440;const x=c.getContext('2d');x.fillStyle='#071723';x.fillRect(0,0,768,440);
   if(d.type==='maze'){x.fillStyle='#c8aa64';x.fillRect(0,0,768,335);x.fillStyle='#20180f';x.fillRect(94,37,580,246);x.fillStyle='#a78542';for(let row=0;row<6;row++)for(let col=0;col<11;col++){if((row*11+col*7)%8>3)x.fillRect(120+col*48,58+row*34,34,8);}}
   else if(d.type==='planetarium'){for(let j=0;j<90;j++){x.fillStyle='#c6eaff';x.beginPath();x.arc((j*137)%768,(j*79)%320,1+j%3,0,Math.PI*2);x.fill();}x.fillStyle='#f5ce68';x.beginPath();x.arc(290,160,68,0,Math.PI*2);x.fill();x.fillStyle='#c8deea';x.beginPath();x.arc(490,200,42,0,Math.PI*2);x.fill();}
   else if(d.type==='library'){for(let row=0;row<3;row++){for(let j=0;j<30;j++){x.fillStyle=['#7c3840','#36564a','#ad8650','#475475'][(j+row)%4];x.fillRect(12+j*25,30+row*100,20,74);}x.fillStyle='#a17946';x.fillRect(0,105+row*100,768,9);}}
   else {x.fillStyle='#163e2e';x.fillRect(0,0,768,330);for(let j=0;j<12;j++){x.fillStyle='#634529';x.fillRect(j*70,95,17,240);x.fillStyle=j%2?'#4c8950':'#2b673d';x.beginPath();x.arc(j*70+10,80+j%3*25,65,0,Math.PI*2);x.fill();}}
   x.fillStyle='#07111d';x.fillRect(0,335,768,105);x.fillStyle='#f5dda0';x.font='bold 38px sans-serif';x.textAlign='center';x.fillText(d.title,384,401);
   const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
   if(d.boardImage){
    const artwork=doc.createElement('img');artwork.crossOrigin='anonymous';
    artwork.onload=()=>{if(disposed||plate.parent!==consoleRoot)return;x.drawImage(artwork,0,0,768,335);map.needsUpdate=true;};
    artwork.src=new URL(d.boardImage,base).href;
   }
   const frame=new THREE.Mesh(new THREE.BoxGeometry(1.42,.84,.075),new THREE.MeshStandardMaterial({color:0xb58a38,metalness:.9,roughness:.2}));plate.add(frame);
   const image=new THREE.Mesh(new THREE.PlaneGeometry(1.34,.77),new THREE.MeshBasicMaterial({map,toneMapped:false}));image.position.z=.041;plate.add(image);
   plate.traverse(o=>{o.userData.isDomeSelector=true;o.userData.domeInterior=d.id;});consoleRoot.add(plate);
  });
 }
 // Standalone controls occupy their own small screen areas and stop events locally.
 const host=doc.createElement('div');host.dataset.domeShows='true';host.style.cssText='position:fixed;inset:0;z-index:80;pointer-events:none;font:14px system-ui;color:#eaf7ff';doc.body.append(host);
 const panel=doc.createElement('section');panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Dome shows');panel.style.cssText='display:none;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,88vw);max-height:78vh;overflow:auto;padding:20px;border:1px solid #68c6e7;border-radius:14px;background:rgba(4,15,24,.97);pointer-events:auto';host.append(panel);
 const title=doc.createElement('h2');title.textContent='Choose a dome interior';title.style.cssText='margin:0 0 14px;font-size:20px';panel.append(title);
 const choices=doc.createElement('div');choices.style.cssText='display:grid;gap:9px';panel.append(choices);
 const message=doc.createElement('p');message.setAttribute('role','status');message.style.cssText='color:#8ce4ff;font-size:13px';panel.append(message);
 const close=doc.createElement('button');close.textContent='Close';close.type='button';panel.append(close);close.onclick=()=>panel.style.display='none';
 const hud=doc.createElement('section');hud.style.cssText='display:none;position:absolute;right:16px;bottom:100px;max-width:min(360px,86vw);padding:10px;border:1px solid #397a99;border-radius:10px;background:rgba(2,10,19,.92);pointer-events:auto';host.append(hud);
 const leave=doc.createElement('button');leave.type='button';leave.textContent='Leave show · woodland';leave.style.cssText='display:block;width:100%;padding:9px;margin-bottom:8px;border:1px solid #ccad69;border-radius:7px;background:#242115;color:#ffedbd;cursor:pointer';hud.append(leave);
 const settings=doc.createElement('details');const summary=doc.createElement('summary');summary.textContent='Sky controls & observing location';summary.style.cursor='pointer';settings.append(summary);hud.append(settings);
 for(const el of [panel,hud])for(const event of ['pointerdown','pointerup','click','dblclick','wheel','keydown','keyup'])el.addEventListener(event,e=>e.stopPropagation());
 async function ensureShow(def){
  if(showLoads.has(def.id))return showLoads.get(def.id);if(shows.has(def.id))return shows.get(def.id);
  const ready=(async()=>{
   const factory=def.type==='maze'?(await import('./yellow-maze.mjs')).createYellowMaze:def.type==='library'?(await import('./infinite-bookshelves.mjs')).createLibrary:def.type==='planetarium'?(await import('./planetarium.mjs')).createPlanetarium:createVideoDome;
   const p=await factory({audiobook,mirror,THREE,GLTFLoader,base,definition:def,observer:manifest.observer,signal:abort.signal,document:doc,camera,release,interactionElement:renderer?.domElement,onExit:()=>select(manifest.defaultInterior,true),refreshVisuals:(root,update)=>{holograms.forget(root);update();holograms.snap(root,true);}});
   if(disposed){release(p.group);p.dispose();return null;}
   shows.set(def.id,p);group.add(p.group);holograms.register(p.group);
   await warm({THREE,renderer,camera,scene,root:p.group,cancelled:()=>disposed});return disposed?null:p;
  })().catch(error=>{showLoads.delete(def.id);const p=shows.get(def.id);if(p){holograms.forget(p.group);release(p.group);p.group.removeFromParent();p.dispose();shows.delete(def.id);}throw error;});
  showLoads.set(def.id,ready);return ready;
 }
 async function ensureRoom(def){
  let room=rooms.get(def.id);
  if(!room){room=createWoodland({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,isSelected:()=>selected===def.id,isVisible:()=>selected===def.id||pending?.id===def.id,getDefinition:()=>definition(def.id),shouldPreload:()=>selected===def.id||pending?.id===def.id});rooms.set(def.id,room);}
  if(!room.prepared)await room.prepare();if(!room.prepared)throw Error('Interior assets unavailable');return room;
 }

 function groundCamera(){if(!camera)return;const feet=group.position.y+.06;if(camera.position.y>feet+2.65||camera.position.y<feet+1.5)camera.position.y=feet+2;if(Math.hypot(camera.position.x-group.position.x,camera.position.z-group.position.z)<1.4)camera.position.z=group.position.z-3;}
 async function select(id,restore=false,mode=null){
  const def=definition(id);if(disposed||!inside||!def?.enabled||id===selected||pending?.id===id)return;
  if(!restore&&!returnPose&&camera)returnPose={position:camera.position.clone(),quaternion:camera.quaternion.clone()};
  const ticket=++selectionTicket;message.textContent='Preparing '+def.title+'…';
  try{
   if(def.type==='gltf')await ensureRoom(def);else await ensureShow(def);
   if(disposed||ticket!==selectionTicket||!inside)return;
   const show=shows.get(id);show?.preview?.(mode||{id:'live'});
   // Reveal the destination first. Selection and collision ownership stay
   // with the current scene until the incoming floor has finished revealing.
   pending={id,time:1.08,restore,mode,preview:!!show?.preview};
   if(show)holograms.show(show.group);
   message.textContent='Changing interior…';panel.style.display='none';
  }catch(error){if(!disposed)message.textContent='Show unavailable: '+error.message;}
 }
 leave.onclick=()=>select(manifest.defaultInterior,true);
 function drawChoices(){choices.replaceChildren();for(const d of manifest.interiors){const b=doc.createElement('button');b.type='button';b.textContent=d.title+(d.enabled?'':' · add a source to enable');b.disabled=!d.enabled;b.style.cssText='text-align:left;border:1px solid #447f96;border-radius:8px;background:#102634;color:#e4f4ff;padding:12px;cursor:pointer';b.onclick=()=>openChoice(d);choices.append(b);}}
 function openChoice(d){
  panel.style.display='block';message.textContent='';title.textContent=d.title;choices.replaceChildren();
  const add=(label,fn)=>{const b=doc.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:14px;background:#102634;color:#e4f4ff;border:1px solid #ccad69;border-radius:8px';b.onclick=fn;choices.append(b);return b;};
  if(d.type==='planetarium'){
   void ensureShow(d).catch(()=>{});
   const sites=observingSites(manifest.observer);
   const saved=loadObserver(doc);if(saved&&!sites.some(x=>x.name===saved.name&&x.latitude===saved.latitude&&x.longitude===saved.longitude))sites.unshift(saved);
   const row=doc.createElement('label');row.textContent='Observatory';row.style.cssText='display:grid;gap:6px;color:#e4f4ff';
   const picker=doc.createElement('select');picker.style.cssText='width:100%;font:inherit;padding:9px;background:#102634;color:#e4f4ff;border:1px solid #447f96;border-radius:7px';
   for(const [i,site] of sites.entries()){
    const option=doc.createElement('option');option.value=String(i);option.textContent=site.name;picker.append(option);
   }
   const previous=shows.get(d.id)?.getObserver?.()||saved;
   picker.selectedIndex=Math.max(0,sites.findIndex(site=>site.name===previous?.name));
   row.append(picker);choices.append(row);
   const picked=()=>sites[picker.selectedIndex]||manifest.observer;
   const liveButton=add('Live now · '+picked().name,()=>select(d.id,false,{id:'live',observer:picked()}));
   picker.onchange=()=>{liveButton.textContent='Live now · '+picked().name;};
   for(const show of d.curatedShows||[])add('Curated · '+show.title,()=>select(d.id,false,{...show,observer:picked()}));
  }else add('Enter '+d.title,()=>select(d.id));
 }
 drawChoices();makePlates();
 const ready=fetch(new URL('interiors.manifest.json',base),{signal:abort.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(async data=>{if(disposed)return;manifest=validateManifest(data);selected=manifest.defaultInterior;const def=definition(selected);if(selected!=='woodland'){if(def.type==='gltf')await ensureRoom(def);else await ensureShow(def);}drawChoices();makePlates();}).catch(error=>{if(!disposed){manifest=fallback;selected='woodland';drawChoices();message.textContent='Using woodland fallback; manifest unavailable.';}}).finally(()=>{manifestReady=true;});
 return {group:consoleRoot,ready,
  handleClick(object){if(!inside||disposed)return false;if(shows.get(selected)?.handleClick?.(object))return true;for(let o=object;o&&o!==group;o=o.parent)if(o.userData?.isDomeSelector){if(doc.pointerLockElement)doc.exitPointerLock?.();if(selected===manifest.defaultInterior&&camera)returnPose={position:camera.position.clone(),quaternion:camera.quaternion.clone()};const d=definition(o.userData.domeInterior);if(d)openChoice(d);else{drawChoices();panel.style.display='block';}return true;}return false;},
  update(delta,player){
   if(disposed||!manifestReady)return;for(const room of rooms.values())room.update(player);inside=woodland.inside;consoleRoot.visible=inside&&selected===manifest.defaultInterior&&!pending;
   if(wasInside&&!inside){selectionTicket++;pending=null;returnPose=null;floorBridge=null;guideRequest=null;guideWritten=false;panel.style.display='none';for(const show of shows.values()){holograms.hide(show.group);show.deactivate?.();}selected=manifest.defaultInterior;}
   wasInside=inside;
   if(floorBridge&&(floorBridge.time-=delta)<=0)floorBridge=null;
   let mode=null,preview=false;
   if(inside&&pending){
    const nextShow=shows.get(pending.id);
    if(pending.preview&&nextShow?.group.visible)nextShow.update(delta);
    pending.time-=delta;
    if(pending.time<=0){
     const arrival=pending,outgoing=shows.get(selected);
     // The Annex pins the camera at the centre tree. Do not leave fading
     // woodland geometry over that eye position, or maze walls at the return rail.
     if(definition(arrival.id)?.type==='maze')rooms.get(selected)?.hideImmediately?.();
     if(outgoing&&definition(selected)?.type==='maze')holograms.snap(outgoing.group,false);
     pending=null;selected=arrival.id;mode=arrival.mode;preview=arrival.preview;
     if(outgoing&&outgoing!==nextShow)outgoing.deactivate?.();
     if(arrival.restore&&returnPose&&camera){
      camera.position.copy(returnPose.position);camera.quaternion.copy(returnPose.quaternion);
      floorBridge={x:camera.position.x,z:camera.position.z,height:camera.position.y-2,time:.6};returnPose=null;
     }
    }
   }
   const currentShow=inside?shows.get(selected):null;if(!currentShow)activeShowId=null;else if(activeShowId!==selected){activeShowId=selected;groundCamera();if(!currentShow.settingsTrigger)settings.replaceChildren(summary,currentShow.controls);if(!preview)currentShow.setMode?.(mode||{id:'live'});currentShow.activate({preview});settings.open=false;
    const day=doc.querySelector?.('button[title^="Sky Mode" i],button[aria-label^="Sky Mode" i]');
    (day?.parentElement||host).append(hud);
    hud.style.cssText='display:flex;gap:4px;align-items:center;pointer-events:auto;'+(day?'':'position:absolute;right:10px;top:60px;');
    leave.textContent='Exit';leave.style.cssText='cursor:pointer';summary.textContent=definition(selected)?.type==='planetarium'?'Sky info':'Options';settings.style.position='relative';if(!hudStyle.has(currentShow))hudStyle.set(currentShow,currentShow.controls.style.cssText);currentShow.controls.style.cssText=hudStyle.get(currentShow)+';position:absolute;right:0;top:100%;width:min(270px,86vw);max-height:45vh;overflow:auto;background:#15130f;padding:8px;';
    if(currentShow.settingsTrigger)currentShow.controls.style.cssText='display:grid;gap:6px;color:#d6edff;font:13px system-ui';
    if(currentShow.settingsTrigger)hud.replaceChildren(currentShow.settingsTrigger);
    else hud.replaceChildren(leave,settings,...(currentShow.toolbar?[currentShow.toolbar]:[]));
    if(currentShow.group.userData.seated&&camera)camera.position.set(group.position.x,group.position.y+2.055,group.position.z);}
   for(const [id,show] of shows){if(inside&&(selected===id||pending?.id===id))holograms.show(show.group);else holograms.hide(show.group);}
   if(currentShow?.group.visible)currentShow.update(delta);
   steer(currentShow,delta);
   hud.style.display=inside&&(shows.has(selected)||shows.has(pending?.id))?'flex':'none';
   onShellVisible?.(!(inside&&shows.has(selected)));
  },
  surface(pos,feet){
   if(inside&&shows.has(selected))return shows.get(selected).surface?.(pos,group)??group.position.y+.055;
   const floor=rooms.get(selected)?.surface(pos,feet);
   if(floor!=null)return floor;
   if(inside&&floorBridge&&Math.hypot(pos.x-floorBridge.x,pos.z-floorBridge.z)<.8)return floorBridge.height;
   return null;
  },
  checkCollision(next,current,radius){return shows.get(selected)?.checkCollision?.(next,current,radius,group)??rooms.get(selected)?.checkCollision(next,current,radius)??false;},
  slideMovement(next,current,radius){const show=inside?shows.get(selected):null;if(show?.slideMovement){show.slideMovement(next,current,radius,group);return;}if(show?.checkCollision){if(show.checkCollision(next,current,radius,group)){const x=next.x;next.x=current.x;if(show.checkCollision(next,current,radius,group)){next.x=x;next.z=current.z;if(show.checkCollision(next,current,radius,group)){next.x=current.x;next.z=current.z;}}}}else rooms.get(selected)?.slideMovement(next,current,radius);},
  dispose(){if(disposed)return;disposed=true;selectionTicket++;abort.abort();for(const room of rooms.values())room.dispose();rooms.clear();for(const show of shows.values()){holograms.forget(show.group);show.dispose();show.group.removeFromParent();release(show.group);}shows.clear();hud.remove();host.remove();consoleRoot.removeFromParent();release(consoleRoot);onShellVisible?.(true);}
 };
}
