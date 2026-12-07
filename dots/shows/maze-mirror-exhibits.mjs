import {geodesicImage,geodesicPrompt} from './annex-geodesic-art.mjs';
const KEYS=['genre','vocal','instrument','style','production_level','wildcard','sound_vibe','lyrical_vibe'];
const catalogRoot=new URL('./maze-mirror-art/',import.meta.url);
const safeImage=s=>typeof s==='string'&&s.length<350000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
const str=(v,m)=>typeof v==='string'?v.slice(0,m):'';
export function verifyMirrorPack(data,root=catalogRoot){
 if(!data||data.schemaVersion!==1||!Array.isArray(data.records)||data.records.length<1||data.records.length>180)throw Error('Choose a Mirror gallery pack with 1 to 180 exhibits.');
 const ids=new Set();
 const records=data.records.map(record=>{
  const id=str(record?.id,64),title=str(record?.title,95);
  const asset=typeof record.asset==='string'&&/^img\/\d{3}\.webp$/.test(record.asset)&&record.asset==='img/'+id+'.webp'?new URL(record.asset,root).href:null;
  if(!id||!title||ids.has(id)||(!asset&&!safeImage(record.image)))throw Error('The catalogue has a missing or invalid picture.');
  const s=record.ssavb;
  if(!s||typeof s!=='object'||Array.isArray(s)||Object.keys(s).length!==KEYS.length||KEYS.some(k=>!(k in s)))throw Error('An exhibit is missing its full SSAVB.');
  const sound=JSON.stringify(s);if(sound.length>3000)throw Error('An exhibit’s SSAVB exceeds the Flow Sound prompt limit.');
  if(typeof s.sound_vibe!=='string'||typeof s.lyrical_vibe!=='string')throw Error('The SSAVB is missing its sound or lyrical direction.');
  ids.add(id);return {id,title,image:asset??record.image,caption:str(record.caption,500),sound,look:record.look&&typeof record.look==='object'&&!Array.isArray(record.look)?Object.fromEntries(Object.entries(record.look).slice(0,64).map(([k,v])=>[str(k,60),str(v,320)])):null};
 });
 return {name:str(data.collection,95)||'Mirror gallery',records};
}
export function chooseExhibitWalls(layout,wallSlots,max=16){
 const available=[...wallSlots.entries()].filter(([cell,w])=>cell!==layout.start&&cell!==layout.finish&&w.length).sort(([a],[b])=>layout.distance[b]-layout.distance[a]||a-b);
 const slots=[],taken=new Set(),portions=Math.min(max,available.length);
 for(let j=0;j<portions;j++){
  const lo=Math.floor(j*available.length/portions),hi=Math.floor((j+1)*available.length/portions);
  const segment=available.slice(lo,Math.max(lo+1,hi));
  for(const [cell,walls] of segment){
   const w=walls.find(x=>!taken.has([x.x0,x.z0,x.x1,x.z1].join(',')));
   if(!w)continue;
   taken.add([w.x0,w.z0,w.x1,w.z1].join(','));slots.push([cell,w]);break;
  }
 }
 return slots;
}
export function createMazeExhibits({T,doc,camera,canvas,room,audiobook,mirror}){
 const artwork=new Map();
 const frames=[],pane=new T.PlaneGeometry(1,1),box=new T.BoxGeometry(1,1,1),loader=new T.TextureLoader(),saved=new Map(),generatedPictures=new Map();
 let pack=null,active=false,destroyed=false,picked=null,provider=null,song=null,picture=null,played=false,down=null,seedOffset=0;
 const dialog=doc.createElement('dialog');dialog.setAttribute('aria-label','Mirror exhibit');
 dialog.style.cssText='position:fixed;inset:0;margin:auto;width:min(480px,92vw);height:fit-content;max-height:85vh;max-height:85dvh;overflow:auto;box-sizing:border-box;background:#302522;border:1px solid #ad895a;color:#f7e8ce;border-radius:10px;padding:20px;font:16px system-ui';
 const heading=doc.createElement('h2'),caption=doc.createElement('p'),status=doc.createElement('p'),preview=doc.createElement('img'),actions=doc.createElement('div');
 const utility=doc.createElement('div'),eyebrow=doc.createElement('div');eyebrow.textContent='SUNSET 76 · MIRROR EXHIBIT';eyebrow.style.cssText='font:600 11px system-ui;letter-spacing:.14em;color:#d8b677';heading.style.cssText='margin:.25em 0 .55em;font:700 28px Georgia,serif';caption.style.cssText='font-size:14px;color:#e8cc9f';
 preview.style.cssText='width:100%;max-height:34dvh;object-fit:contain;background:#211813;border:1px solid #6e513e;border-radius:4px';status.setAttribute('role','status');
 actions.className='annex-mirror-choices';
 actions.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px';utility.style.cssText='display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7px;margin-top:11px';
 doc.body.append(dialog);dialog.append(eyebrow,heading,preview,caption,actions,status,utility);
 const buttons={};
 function add(key,label,fn){const b=doc.createElement('button');b.type='button';b.textContent=label;const primary=['picture','song','copyPicture','copy'].includes(key);
  b.style.cssText=primary?'min-height:66px;padding:9px 7px;background:#4b352e;color:#fff1d7;border:2px solid #ae9364;border-radius:3px 9px 9px 3px;box-shadow:inset 4px 0 0 #22171177;font:700 15px Georgia,serif':'padding:.34em .55em;background:#352824;color:#f8e4bd;border:1px solid #ae9364;border-radius:4px;font:14px system-ui';
  b.onclick=fn;(primary?actions:utility).append(b);buttons[key]=b;return b;}
 const frameM=new T.MeshStandardMaterial({color:0x7a521d,metalness:.35,roughness:.51}),matte=new T.MeshBasicMaterial({color:0x160f0a});
 const blank=(()=>{const c=doc.createElement('canvas');c.width=384;c.height=224;const g=c.getContext('2d');g.fillStyle='#1c130b';g.fillRect(0,0,384,224);g.strokeStyle='#9e7635';g.lineWidth=4;g.strokeRect(9,9,366,206);g.fillStyle='#e0b979';g.textAlign='center';g.font='35px Georgia';g.fillText('GEODESIC PRINTS',192,108);g.font='16px Georgia';g.fillText('SELECT EXHIBIT',192,145);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;})();
 const showPicture=r=>{
  if(generatedPictures.has(r.id))return generatedPictures.get(r.id);
  if(!artwork.has(r.id))artwork.set(r.id,geodesicImage('exhibit:'+r.id));
  return artwork.get(r.id);
 };
 function setMap(frame,map){
  frame.material.map=map;frame.material.needsUpdate=true;
  if(frame.mesh.material!==frame.material){frame.mesh.material.map=map;frame.mesh.material.needsUpdate=true;}
  const a=(map.image?.width||1)/(map.image?.height||1),w=Math.min(.99,.63*a),h=Math.min(.63,.99/a);frame.mesh.scale.set(w,h,1);
 }
 function restoreFrame(frame){
  frame.ticket++;frame.map?.dispose();frame.map=null;setMap(frame,blank);
 }
 function recordFor(frame){return frame?pack?.records[frame.index]??null:null;}
 async function display(frame,keep=false){
  if(keep)frame.ticket++;else restoreFrame(frame);const r=recordFor(frame),ticket=frame.ticket;if(!r)return;
  try{const t=await loader.loadAsync(showPicture(r));if(destroyed||frame.ticket!==ticket){t.dispose();return;}t.colorSpace=T.SRGBColorSpace;frame.map?.dispose();frame.map=t;setMap(frame,t);}catch{}
 }
 function frameIndex(j,size){
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  let stride=Math.max(1,Math.floor(size/2));while(gcd(stride,size)!==1)stride++;
  return (seedOffset+j*stride)%size;
 }
 function setPack(raw){
  const next=verifyMirrorPack(raw);stopSound();picture?.abort();picture=null;saved.clear();generatedPictures.clear();artwork.clear();pack=next;
  frames.forEach((f,j)=>{f.index=frameIndex(j,pack.records.length);void display(f);});render();
 }
 function mount(slots,seed){
  seedOffset=(seed>>>0)%7919;
  for(const f of frames){restoreFrame(f);f.material.dispose();f.root.removeFromParent();}
  frames.length=0;
  slots.forEach(([,w],j)=>{
   const yaw=[0,-Math.PI/2,Math.PI,Math.PI/2][w.side],root=new T.Group(),nx=Math.sin(yaw),nz=Math.cos(yaw);
   root.rotation.y=yaw;root.position.set((w.x0+w.x1)/2+nx*.083,1.67,(w.z0+w.z1)/2+nz*.083);
   const frame=new T.Mesh(box,frameM);frame.scale.set(1.12,.75,.047);
   const black=new T.Mesh(box,matte);black.scale.set(1.035,.672,.016);black.position.z=.027;
   const material=new T.MeshBasicMaterial({color:0xffffff,map:blank,toneMapped:false});const mesh=new T.Mesh(pane,material);mesh.position.z=.037;
   const f={root,mesh,material,index:pack?frameIndex(j,pack.records.length):0,ticket:0,map:null};
   for(const o of [root,frame,black,mesh])o.userData.mirrorExhibit=j;
   root.add(frame,black,mesh);room.add(root);frames.push(f);void display(f);
  });
  picked=null;
 }
 function render(){
  const f=frames[picked],r=f&&recordFor(f);
  heading.textContent=r?.title||'Geodesic prints';
  if(r){preview.hidden=false;preview.src=showPicture(r);preview.alt='Psychedelic geodesic print for '+r.title;}
  else{preview.removeAttribute('src');preview.hidden=true;}
  caption.textContent=r?.caption||(pack?'Choose an exhibit on a wall.':'The Sunset 76 archive is loading.');
  buttons.picture.hidden=!r;
  buttons.picture.disabled=!!picture||typeof mirror?.generateImage!=='function';
  buttons.copyPicture.hidden=!r;
  buttons.song.hidden=!r;buttons.song.disabled=!!song||typeof audiobook?.generateSong!=='function'||typeof audiobook?.play!=='function';
  buttons.song.textContent=r&&saved.has(r.id)?'Play song':'Make a song';
  buttons.copy.hidden=!r;
  buttons.stop.hidden=!played&&!song;
  if(r&&!picture&&!song&&(!mirror?.generateImage||!audiobook?.generateSong||!audiobook?.play)&&(!status.textContent||status.textContent===pack.name))status.textContent='Generation needs the corresponding Flow bridge; you can still copy the prompts.';

 }
 function open(index=null){
  if(!active||destroyed)return false;
  if(index!==null&&(index<0||index>=frames.length))return false;
  picked=index;status.textContent=pack?pack.name:'';
  if(doc.pointerLockElement)doc.exitPointerLock?.();
  render();if(!dialog.open)dialog.showModal();return true;
 }
 function stopSound(){
  song?.abort();song=null;if(played){played=false;try{Promise.resolve(audiobook?.stop?.()).catch(()=>{});}catch{}}
 }
 const makePrintPrompt=r=>geodesicPrompt('exhibit:'+r.id);
 add('picture','Swap picture',async()=>{
  const r=recordFor(frames[picked]);if(!r||picture||!mirror?.generateImage)return;
  const request=new AbortController();picture=request;status.textContent='Asking Flow for a new picture of '+r.title+'…';render();
  try{
   const result=await mirror.generateImage({prompt:makePrintPrompt(r),aspectRatio:'3:2',signal:request.signal});
   if(!active||request.signal.aborted||picture!==request)return;
   const url=typeof result==='string'?result:result?.imageUrl??result?.image;
   if(!safeImage(url)&&!(typeof url==='string'&&/^https:\/\//.test(url)&&url.length<2048))throw Error('No usable image returned.');
   // Keep the original on any failed or cancelled generation.
   const replacement=await loader.loadAsync(url);replacement.dispose();
   if(!active||request.signal.aborted||picture!==request)return;
   generatedPictures.set(r.id,url);for(const frame of frames)if(recordFor(frame)?.id===r.id)void display(frame,true);
   status.textContent='New picture for '+r.title+' is ready.';
  }catch(e){if(!request.signal.aborted)status.textContent=e?.message||'Picture unavailable.';}
  finally{if(picture===request){picture=null;render();}}
 });
 add('song','Make a song',async()=>{
  const r=recordFor(frames[picked]);if(!r||song||!active||!audiobook?.generateSong||!audiobook?.play)return;
  const request=new AbortController();song=request;render();status.textContent=saved.has(r.id)?'Loading song…':'Making a song from '+r.title+'’s SSAVB…';
  try{
   let id=saved.get(r.id);
   if(!id){
    const clip=await audiobook.generateSong({title:r.title+' · Yellow Annex',soundPrompt:r.sound});
    id=clip?.id??clip?.clip?.id??clip?.[0]?.id;if(typeof id!=='string'||!id)throw Error('The music bridge returned no song ID.');
    if(!active||song!==request||request.signal.aborted)return;
    saved.set(r.id,id);
   }
   if(!active||song!==request||request.signal.aborted)return;
   played=true;await audiobook.play(id,{signal:request.signal});
   if(active&&!request.signal.aborted)status.textContent='Playing '+r.title+'’s song.';
  }catch(e){if(!request.signal.aborted)status.textContent=e?.message||'Song unavailable.';}
  finally{if(song===request){song=null;render();}}
 });
 add('copyPicture','Copy image prompt',async()=>{const r=recordFor(frames[picked]);if(!r)return;try{await doc.defaultView.navigator.clipboard.writeText(makePrintPrompt(r));status.textContent='Image prompt copied.';}catch{status.textContent='Clipboard unavailable.';}});
 add('copy','Copy SSAVB',async()=>{const r=recordFor(frames[picked]);if(!r)return;try{await doc.defaultView.navigator.clipboard.writeText(r.sound);status.textContent='SSAVB copied.';}catch{status.textContent='Clipboard unavailable.';}});
 add('stop','Stop song',()=>{stopSound();status.textContent='Stopped.';render();});
 add('close','Close',()=>dialog.close());
 const ray=new T.Raycaster(),pointer=new T.Vector2();ray.far=4.2;
 function pick(e){
  if(!camera||!canvas)return;
  const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
  if(doc.pointerLockElement===canvas)pointer.set(0,0);else pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
  room.updateWorldMatrix(true,true);camera.updateWorldMatrix(true,false);ray.setFromCamera(pointer,camera);
  // The nearest hit must be the frame itself; an intervening wall hides it.
  const nearest=ray.intersectObject(room,true)[0];if(nearest?.object.userData?.mirrorExhibit!==undefined)open(nearest.object.userData.mirrorExhibit);
 }
 function onDown(e){if(active&&!dialog.open&&e.isPrimary&&e.button===0)down={x:e.clientX,y:e.clientY,id:e.pointerId,dx:0,dy:0};}
 function onMove(e){if(down?.id!==e.pointerId)return;down.dx+=e.movementX||0;down.dy+=e.movementY||0;if(Math.hypot(down.dx,down.dy)>9||Math.hypot(down.x-e.clientX,down.y-e.clientY)>9)down=null;}
 function onUp(e){const d=down;down=null;if(d?.id===e.pointerId&&Math.hypot(d.x-e.clientX,d.y-e.clientY)<=9)pick(e);}
 function cancel(){down=null;}
 const events=[['pointerdown',onDown],['pointermove',onMove],['pointerup',onUp],['pointercancel',cancel]];
 for(const [e,f] of events)canvas?.addEventListener(e,f);
 for(const e of ['pointerdown','pointerup','click','wheel','keydown','keyup'])dialog.addEventListener(e,event=>event.stopPropagation());
 return {mount,open,
  async activate(){active=true;if(pack||provider)return;
   const request=new AbortController();provider=request;
   try{
    const raw=mirror?.loadPack?await mirror.loadPack({signal:request.signal}):await fetch(new URL('catalog.json',catalogRoot),{signal:request.signal}).then(r=>{if(!r.ok)throw Error('Archive unavailable');return r.json();});
    if(active&&!destroyed&&!request.signal.aborted&&provider===request)setPack(raw);
   }catch{if(active&&!request.signal.aborted){caption.textContent='The public exhibit archive could not load. Leave the maze, then try again.';}}finally{if(provider===request)provider=null;}
  },
  deactivate(){active=false;down=null;provider?.abort();provider=null;picture?.abort();picture=null;stopSound();if(dialog.open)dialog.close();},
  dispose(){this.deactivate();destroyed=true;for(const [e,f] of events)canvas?.removeEventListener(e,f);for(const f of frames){restoreFrame(f);f.material.dispose();f.root.removeFromParent();}frames.length=0;pane.dispose();box.dispose();frameM.dispose();matte.dispose();blank.dispose();dialog.remove();pack=null;saved.clear();generatedPictures.clear();artwork.clear();}
 };
}
