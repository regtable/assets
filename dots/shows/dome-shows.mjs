import {createPlanetarium} from './planetarium.mjs';
import {createVideoDome} from './video360.mjs';
export function validateManifest(m){
 if(m?.schemaVersion!==1||!Array.isArray(m.interiors))throw Error('Unsupported dome manifest');
 const ids=new Set();for(const d of m.interiors){if(!d.id||ids.has(d.id))throw Error('Duplicate/missing dome interior id');ids.add(d.id);if(!['gltf','planetarium','video360'].includes(d.type))throw Error('Unknown dome interior type');if(d.enabled&&d.type==='gltf'&&(!d.glb||!d.collisions))throw Error('GLB interior needs geometry and collisions');}
 if(!m.interiors.some(d=>d.id===m.defaultInterior&&d.enabled))throw Error('Default interior must be enabled');
 if(!Number.isFinite(m.observer?.latitude)||Math.abs(m.observer.latitude)>90||!Number.isFinite(m.observer?.longitude)||Math.abs(m.observer.longitude)>180)throw Error('Invalid observing location');return m;
}
export function createDomeShows({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,createWoodland,warm,onShellVisible,document:doc=globalThis.document,base='https://raw.githubusercontent.com/regtable/assets/main/dots/'}){
 const fallback={schemaVersion:1,defaultInterior:'woodland',observer:{name:'Jodrell Bank',latitude:53.2353,longitude:-2.3054,heightMetres:80},interiors:[{id:'woodland',title:'Woodland retreat',type:'gltf',enabled:true,glb:'interior-one.glb',collisions:'interior-one-collisions.json'}]};
 const shows=new Map(),showLoads=new Map(),rooms=new Map();
 let manifest=fallback,manifestReady=false,selected='woodland',pending=null,disposed=false,inside=false,wasInside=false,selectionTicket=0,activeShowId=null;
 const abort=new AbortController();
 const definition=id=>manifest.interiors.find(d=>d.id===id);
 const woodland=createWoodland({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,isSelected:()=>selected==='woodland',getDefinition:()=>definition('woodland'),shouldPreload:()=>selected==='woodland'||pending?.id==='woodland'});
 rooms.set('woodland',woodland);
 const consoleRoot=new THREE.Group();consoleRoot.name='Dome inner rail selection plates';consoleRoot.visible=false;group.add(consoleRoot);
 let returnPose=null,restoreOnArrival=false,requestedMode=null;
 function makePlates(){
  for(const child of [...consoleRoot.children]){child.removeFromParent();release(child);}
  manifest.interiors.filter(d=>d.enabled).forEach((d,i,all)=>{
   const angle=-Math.PI/2+(i-(all.length-1)/2)*.48,r=3.56;
   const plate=new THREE.Group();plate.position.set(Math.cos(angle)*r,6.12,Math.sin(angle)*r);plate.rotation.y=Math.atan2(Math.cos(angle),Math.sin(angle));
   const c=doc.createElement('canvas');c.width=768;c.height=440;const x=c.getContext('2d');x.fillStyle='#071723';x.fillRect(0,0,768,440);
   if(d.type==='planetarium'){for(let j=0;j<90;j++){x.fillStyle='#c6eaff';x.beginPath();x.arc((j*137)%768,(j*79)%320,1+j%3,0,Math.PI*2);x.fill();}x.fillStyle='#f5ce68';x.beginPath();x.arc(290,160,68,0,Math.PI*2);x.fill();x.fillStyle='#c8deea';x.beginPath();x.arc(490,200,42,0,Math.PI*2);x.fill();}
   else {x.fillStyle='#163e2e';x.fillRect(0,0,768,330);for(let j=0;j<12;j++){x.fillStyle='#634529';x.fillRect(j*70,95,17,240);x.fillStyle=j%2?'#4c8950':'#2b673d';x.beginPath();x.arc(j*70+10,80+j%3*25,65,0,Math.PI*2);x.fill();}}
   x.fillStyle='#07111d';x.fillRect(0,335,768,105);x.fillStyle='#f5dda0';x.font='bold 38px sans-serif';x.textAlign='center';x.fillText(d.title,384,401);
   const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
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
  if(shows.has(def.id))return shows.get(def.id);if(showLoads.has(def.id))return showLoads.get(def.id);
  const ready=(async()=>{
   const factory=def.type==='planetarium'?createPlanetarium:createVideoDome;
   const p=await factory({THREE,GLTFLoader,base,definition:def,observer:manifest.observer,signal:abort.signal,document:doc});
   if(disposed){release(p.group);p.dispose();return null;}
   shows.set(def.id,p);group.add(p.group);holograms.register(p.group);
   await warm({THREE,renderer,camera,scene,root:p.group,cancelled:()=>disposed});return disposed?null:p;
  })().catch(error=>{showLoads.delete(def.id);const p=shows.get(def.id);if(p){holograms.forget(p.group);release(p.group);p.group.removeFromParent();p.dispose();shows.delete(def.id);}throw error;});
  showLoads.set(def.id,ready);return ready;
 }
 async function ensureRoom(def){
  let room=rooms.get(def.id);
  if(!room){room=createWoodland({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,isSelected:()=>selected===def.id,getDefinition:()=>definition(def.id),shouldPreload:()=>selected===def.id||pending?.id===def.id});rooms.set(def.id,room);}
  if(!room.prepared)await room.prepare();if(!room.prepared)throw Error('Interior assets unavailable');return room;
 }

 function groundCamera(){if(!camera)return;const feet=group.position.y+.06;if(camera.position.y>feet+2.65||camera.position.y<feet+1.5)camera.position.y=feet+2;if(Math.hypot(camera.position.x-group.position.x,camera.position.z-group.position.z)<1.4)camera.position.z=group.position.z-3;}
 async function select(id,restore=false){
  const def=definition(id);if(disposed||!inside||!def?.enabled||id===selected)return;
  if(!restore&&!returnPose&&camera)returnPose={position:camera.position.clone(),quaternion:camera.quaternion.clone()};restoreOnArrival=restore;
  const ticket=++selectionTicket;message.textContent='Preparing '+def.title+'…';
  try{
   if(def.type==='gltf')await ensureRoom(def);else await ensureShow(def);
   if(disposed||ticket!==selectionTicket||!inside)return;
   for(const show of shows.values()){holograms.hide(show.group);show.deactivate?.();}selected=null;pending={id,time:1.08};groundCamera();message.textContent='Changing interior…';panel.style.display='none';
  }catch(error){if(!disposed)message.textContent='Show unavailable: '+error.message;}
 }
 leave.onclick=()=>select(manifest.defaultInterior,true);
 function drawChoices(){choices.replaceChildren();for(const d of manifest.interiors){const b=doc.createElement('button');b.type='button';b.textContent=d.title+(d.enabled?'':' · add a source to enable');b.disabled=!d.enabled;b.style.cssText='text-align:left;border:1px solid #447f96;border-radius:8px;background:#102634;color:#e4f4ff;padding:12px;cursor:pointer';b.onclick=()=>openChoice(d);choices.append(b);}}
 function openChoice(d){
  panel.style.display='block';message.textContent='';title.textContent=d.title;choices.replaceChildren();
  const add=(label,fn)=>{const b=doc.createElement('button');b.type='button';b.textContent=label;b.style.cssText='padding:14px;background:#102634;color:#e4f4ff;border:1px solid #ccad69;border-radius:8px';b.onclick=fn;choices.append(b);};
  if(d.type==='planetarium'){
   add('Live now · '+manifest.observer.name,()=>{requestedMode={id:'live'};return select(d.id);});
   for(const show of d.curatedShows||[])add('Curated · '+show.title,()=>{requestedMode=show;return select(d.id);});
  }else add('Enter '+d.title,()=>{requestedMode=null;return select(d.id);});
 }
 drawChoices();makePlates();
 const ready=fetch(new URL('interiors.manifest.json',base),{signal:abort.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(async data=>{if(disposed)return;manifest=validateManifest(data);selected=manifest.defaultInterior;const def=definition(selected);if(selected!=='woodland'){if(def.type==='gltf')await ensureRoom(def);else await ensureShow(def);}drawChoices();makePlates();}).catch(error=>{if(!disposed){manifest=fallback;selected='woodland';drawChoices();message.textContent='Using woodland fallback; manifest unavailable.';}}).finally(()=>{manifestReady=true;});
 return {group:consoleRoot,ready,
  handleClick(object){if(!inside||disposed)return false;for(let o=object;o&&o!==group;o=o.parent)if(o.userData?.isDomeSelector){if(doc.pointerLockElement)doc.exitPointerLock?.();if(selected===manifest.defaultInterior&&camera)returnPose={position:camera.position.clone(),quaternion:camera.quaternion.clone()};const d=definition(o.userData.domeInterior);if(d)openChoice(d);else{drawChoices();panel.style.display='block';}return true;}return false;},
  update(delta,player){
   if(disposed||!manifestReady)return;for(const room of rooms.values())room.update(player);inside=woodland.inside;consoleRoot.visible=inside&&selected===manifest.defaultInterior&&!pending;
   if(wasInside&&!inside){selectionTicket++;pending=null;returnPose=null;restoreOnArrival=false;panel.style.display='none';for(const show of shows.values()){holograms.hide(show.group);show.deactivate?.();}selected=manifest.defaultInterior;}
   wasInside=inside;
   if(inside&&pending){pending.time-=delta;if(pending.time<=0){selected=pending.id;pending=null;if(restoreOnArrival&&returnPose&&camera){camera.position.copy(returnPose.position);camera.quaternion.copy(returnPose.quaternion);returnPose=null;restoreOnArrival=false;}}}
   const currentShow=inside?shows.get(selected):null;if(!currentShow)activeShowId=null;else if(activeShowId!==selected){activeShowId=selected;groundCamera();settings.replaceChildren(summary,currentShow.controls);currentShow.activate();currentShow.setMode?.(requestedMode||{id:'live'});settings.open=false;
    const day=doc.querySelector?.('button[title^="Sky Mode" i],button[aria-label^="Sky Mode" i]');
    (day?.parentElement||host).append(hud);
    hud.style.cssText='display:flex;gap:4px;align-items:center;pointer-events:auto;'+(day?'':'position:absolute;right:10px;top:60px;');
    leave.textContent='Exit';leave.style.cssText='cursor:pointer';summary.textContent='Options';settings.style.position='relative';currentShow.controls.style.cssText+=';position:absolute;right:0;top:100%;width:min(270px,86vw);max-height:45vh;overflow:auto;background:#15130f;padding:8px;';
    if(currentShow.toolbar)hud.append(currentShow.toolbar);
    if(currentShow.group.userData.seated&&camera)camera.position.set(group.position.x,group.position.y+2.055,group.position.z);}
   for(const [id,show] of shows){if(inside&&selected===id)holograms.show(show.group);else holograms.hide(show.group);if(show.group.visible){show.update(delta);if(show.group.userData.landscapeEntry&&camera){camera.position.set(group.position.x,group.position.y+2.15,group.position.z+8);camera.lookAt(group.position.x,group.position.y+2,group.position.z-3);delete show.group.userData.landscapeEntry;}if(inside&&selected===id&&show.group.userData.tourTarget&&camera){const target=show.group.userData.tourTarget.clone();show.group.localToWorld(target);const previous=camera.quaternion.clone();camera.lookAt(target);const destination=camera.quaternion.clone();camera.quaternion.copy(previous).slerp(destination,1-Math.exp(-delta*2.5));if(camera.quaternion.angleTo(destination)<.002)delete show.group.userData.tourTarget;}}}
   hud.style.display=inside&&(shows.has(selected)||shows.has(pending?.id))?'flex':'none';
   onShellVisible?.(!(inside&&[...shows.values()].some(show=>show.group.visible)));
  },
  surface(pos,feet){if(inside&&shows.has(selected))return shows.get(selected).surface?.(pos,group)??group.position.y+.055;return rooms.get(selected)?.surface(pos,feet)??null;},
  checkCollision(next,current,radius){return shows.get(selected)?.checkCollision?.(next,current,radius,group)??rooms.get(selected)?.checkCollision(next,current,radius)??false;},
  slideMovement(next,current,radius){const show=shows.get(selected);if(show?.checkCollision){if(show.checkCollision(next,current,radius,group)){const x=next.x;next.x=current.x;if(show.checkCollision(next,current,radius,group)){next.x=x;next.z=current.z;if(show.checkCollision(next,current,radius,group)){next.x=current.x;next.z=current.z;}}}}else rooms.get(selected)?.slideMovement(next,current,radius);},
  dispose(){if(disposed)return;disposed=true;selectionTicket++;abort.abort();for(const room of rooms.values())room.dispose();rooms.clear();for(const show of shows.values()){holograms.forget(show.group);show.dispose();show.group.removeFromParent();release(show.group);}shows.clear();hud.remove();host.remove();consoleRoot.removeFromParent();release(consoleRoot);onShellVisible?.(true);}
 };
}
