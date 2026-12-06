export function createLibrary({audiobook,THREE:T,camera,interactionElement:canvas,document:doc}){
 const group=new T.Group();group.name='Infinite Bookshelves';
 const controls=doc.createElement('div');controls.textContent='Descend the curved steps. Choose one of three stairways around the outer wall. Face the well and double-tap to jump back.';
 const base=4.871543, tau=2*Math.PI,steps=96,turnRise=14.4,starts=3,radius=10.1;
 const cube=new T.BoxGeometry(),dummy=new T.Object3D(),local=new T.Vector3(),dir=new T.Vector3();
 const wings=[{mark:'A',name:'Ember',ink:'#5d2928',color:0x84483b},{mark:'B',name:'Laurel',ink:'#254a40',color:0x50694a},{mark:'C',name:'Nocturne',ink:'#293950',color:0x505f83}];
 function painted(w,h,draw){
  const sheet=doc.createElement('canvas');sheet.width=w;sheet.height=h;
  draw(sheet.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(sheet);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
 }
 const walnut=painted(256,256,(g,w,h)=>{
  g.fillStyle='#966c50';g.fillRect(0,0,w,h);
  for(let i=0;i<84;i++){g.beginPath();g.strokeStyle=i%3?'#472d2b38':'#e2b99444';
   for(let x=0;x<=w;x+=4){const y=i*3.13+Math.sin(x*.02+i*.81)*3+Math.sin(x*.037+i*.15)*2;if(x)g.lineTo(x,y);else g.moveTo(x,y);}g.stroke();}
 });
 const wood=new T.MeshStandardMaterial({color:0x9d7257,roughness:.72,map:walnut});
 const ground=new T.Group();group.add(ground);
 function disk(r,top,depth,material){
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,depth,256),material);
  mesh.position.y=top-depth/2;ground.add(mesh);
 }
 const stone=new T.MeshStandardMaterial({color:0x917c68,roughness:.84});
 disk(11.65,.001,.24,wood);
 const plinthRadius=1.9,treads=30,treadDepth=.205;
 const stepsBatch=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,160),stone,treads);
 for(let i=0;i<treads;i++){const r=plinthRadius+i*treadDepth;dummy.position.set(0,base*(1-i/treads)-base/(2*treads),0);dummy.rotation.set(0,0,0);dummy.scale.set(r,base/treads,r);dummy.updateMatrix();stepsBatch.setMatrixAt(i,dummy.matrix);stepsBatch.setColorAt(i,new T.Color(i%5===0?0xbeb29e:0x988676));}
 ground.add(stepsBatch);
 const brassDeck=new T.MeshStandardMaterial({color:0xc69750,roughness:.36,metalness:.55,emissive:0x3f2409,emissiveIntensity:.25});
 const deckRim=new T.Mesh(new T.TorusGeometry(1.72,.027,9,96),brassDeck);deckRim.rotation.x=-Math.PI/2;deckRim.position.y=base+.002;ground.add(deckRim);
 const medallion=painted(256,256,(g,w,h)=>{
  g.fillStyle='#242c2c';g.fillRect(0,0,w,h);g.strokeStyle='#c9a16b';g.fillStyle='#dabe8b';g.lineWidth=3;
  g.beginPath();g.arc(128,128,103,0,Math.PI*2);g.stroke();
  g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?19:i%4?58:93;g.lineTo(128+r*Math.sin(a),128+r*Math.cos(a));}g.closePath();g.fill();g.stroke();
 });
 const crest=new T.Mesh(new T.CircleGeometry(1.52,96),new T.MeshStandardMaterial({map:medallion,roughness:.72}));crest.rotation.x=-Math.PI/2;crest.position.y=base+.001;ground.add(crest);
 function sign(wing,j){
  const a=(j+.018)*tau/starts;
  const map=painted(512,256,(g,w,h)=>{
   g.fillStyle=wing.ink;g.fillRect(0,0,w,h);g.strokeStyle='#d6a962';g.lineWidth=7;g.strokeRect(11,11,w-22,h-22);
   g.textAlign='center';g.fillStyle='#ffedc5';g.font='bold 58px Georgia';g.fillText(wing.mark+'  ·  '+wing.name,256,116);
   g.font='25px Georgia';g.fillText('ASCENDING STACKS',256,165);g.font='bold 35px Georgia';g.fillText('↑',256,213);
  });
  const plaque=new T.Mesh(new T.PlaneGeometry(1.72,.86),new T.MeshBasicMaterial({map}));plaque.name='Stair '+wing.mark+' · '+wing.name;
  plaque.position.set(8.55*Math.cos(a),2.58,8.55*Math.sin(a));plaque.rotation.y=-a-Math.PI/2;ground.add(plaque);
  const post=new T.Mesh(cube,brassDeck);post.position.set(8.55*Math.cos(a),1.08,8.55*Math.sin(a));post.scale.set(.085,2.16,.085);ground.add(post);
  const path=new T.Mesh(new T.PlaneGeometry(.95,1.5),new T.MeshBasicMaterial({color:wing.color}));path.rotation.set(-Math.PI/2,0,Math.PI/2-a);path.position.set(8.88*Math.cos(a),.002,8.88*Math.sin(a));ground.add(path);
 }
 wings.forEach(sign);
 function groundHeight(r){
  const step=Math.max(0,Math.ceil((r-plinthRadius)/treadDepth));
  return Math.max(.001,base*(1-step/treads));
 }
 // One instanced mesh describes a complete turn. All three stairways reuse its buffers.
 const books=new Map(),spineDetails=new Map();
 const blocks=[];
 function block(a,r,y,w,h,d,color){
  dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);dummy.rotation.set(0,-a,0);
  dummy.scale.set(w,h,d);dummy.updateMatrix();blocks.push([dummy.matrix.clone(),color]);
 }
 const palette=[0x963b3c,0x355c49,0x465b81,0xa4763d,0x6c395d,0x777a52];
 for(let i=0;i<steps;i++){
  const a=(i+.5)*tau/steps,y=(i+1)*turnRise/steps;

  block(a,11.24,y+1.26,.14,2.56,.76,0x4a3228);
  if(i%8===0){
   block(a-.031,10.94,y+1.27,.34,2.54,.09,0x714b32);
   block(a-.031,10.74,y+1.97,.055,.27,.075,0xf0c17c);
  }
  for(let row=0;row<3;row++){
   block(a,11.04,y+.14+row*.8,.45,.07,.74,0xb78b56);
   for(let j=0;j<4;j++){
    const h=.45+.055*((i+j+row)%4);
    const address={bay:i,row:row+1,book:j+1};books.set(blocks.length,address);
    const bound=a+(j-1.5)*.015;
    block(bound,11.05,y+.18+row*.8+h/2,.25,h,.14,palette[(i*3+j+row*2)%palette.length]);
    spineDetails.set(blocks.length,address);block(bound,10.922,y+.245+row*.8,.012,.016,.127,0xd3ad72);
    if((i+j+row)%3===0){spineDetails.set(blocks.length,address);block(bound,10.921,y+.18+row*.8+h*.73,.012,.053,.105,0xe2c38d);}
   }
  }

  block(a,9.07,y+.43,.055,.86,.055,0xa47f48);
 }
 const turn=new T.InstancedMesh(cube,new T.MeshStandardMaterial({roughness:.65}),blocks.length);
 blocks.forEach(([matrix,color],i)=>{turn.setMatrixAt(i,matrix);turn.setColorAt(i,new T.Color(color));});
 turn.computeBoundingSphere();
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
 treadsMesh.computeBoundingSphere();
 class RailPath extends T.Curve {
  getPoint(t,out=new T.Vector3()){return out.set(9.07*Math.cos(t*tau),.95+t*turnRise,9.07*Math.sin(t*tau));}
 }
 const railGeometry=new T.TubeGeometry(new RailPath(),256,.043,10,false);
 const brass=new T.MeshStandardMaterial({color:0xc69c61,metalness:.72,roughness:.28});
 // A distant turn keeps the same silhouette and rails with a baked shelf tile.
 // Reachable shelves stay fully modelled; the 4 m book ray never hits a far shelf.
 const farTile=painted(128,192,(g,w,h)=>{
  g.fillStyle='#442e23';g.fillRect(0,0,w,h);
  const covers=['#a34940','#5b7857','#527197','#946c39','#8c566d','#a29158'];
  for(let row=0;row<3;row++){
   for(let j=0;j<6;j++){
    const bh=29+(j*11+row*7)%21,x=5+j*20,y=59+64*row-bh;
    g.fillStyle=covers[(j+row*2)%covers.length];g.fillRect(x,y,16,bh);
    g.fillStyle='#d2b482';g.fillRect(x+2,y+bh-5,12,2);
   }
   g.fillStyle='#ac7950';g.fillRect(0,59+64*row,128,4);
  }
 });
 const farShelfMaterial=new T.MeshBasicMaterial({map:farTile,toneMapped:false,side:T.DoubleSide});
 const farFloorMaterial=new T.MeshBasicMaterial({color:0x553823,side:T.DoubleSide});
 const farShelfGeometry=new T.PlaneGeometry(.757,2.48),farMatrices=[];
 const ribbon=[],ribbonIndex=[];
 for(let i=0;i<=steps;i++){
  const a=i*arc,y=i*turnRise/steps;
  ribbon.push(inner*Math.cos(a),y,inner*Math.sin(a),outer*Math.cos(a),y,outer*Math.sin(a));
  if(i<steps){const j=i*2;ribbonIndex.push(j,j+2,j+1,j+1,j+2,j+3);}
  if(i===steps)continue;
  const mid=a+arc/2;
  dummy.position.set(11.03*Math.cos(mid),y+1.36,11.03*Math.sin(mid));
  dummy.rotation.set(0,-mid-Math.PI/2,0);dummy.scale.setScalar(1);dummy.updateMatrix();farMatrices.push(dummy.matrix.clone());
 }
 const farTreadGeometry=new T.BufferGeometry();
 farTreadGeometry.setAttribute('position',new T.Float32BufferAttribute(ribbon,3));farTreadGeometry.setIndex(ribbonIndex);
 const farRailGeometry=new T.TubeGeometry(new RailPath(),96,.043,4,false);
 const farRailMaterial=new T.MeshBasicMaterial({color:0x936c3c});
 // Five slots per stair cover a partial turn plus three ahead and one behind.
 const runs=Array.from({length:starts},(_,j)=>Array.from({length:5},(_,i)=>{
  const mesh=new T.InstancedMesh(turn.geometry,turn.material,0);
  mesh.instanceMatrix=turn.instanceMatrix;mesh.instanceColor=turn.instanceColor;mesh.count=turn.count;
  mesh.boundingSphere=turn.boundingSphere.clone();mesh.rotation.y=-j*tau/starts;
  mesh.userData.stair=j;
  const assembly=new T.Group();assembly.rotation.y=mesh.rotation.y;mesh.rotation.y=0;
  const treadBatch=new T.InstancedMesh(treadGeometry,wood,0);
  treadBatch.count=steps;treadBatch.instanceMatrix=treadsMesh.instanceMatrix;treadBatch.boundingSphere=treadsMesh.boundingSphere.clone();
  const farShelves=new T.InstancedMesh(farShelfGeometry,farShelfMaterial,steps);
  farMatrices.forEach((m,k)=>farShelves.setMatrixAt(k,m));
  const far=new T.Group();far.add(farShelves,new T.Mesh(farTreadGeometry,farFloorMaterial),new T.Mesh(farRailGeometry,farRailMaterial));
  assembly.add(mesh,treadBatch,new T.Mesh(railGeometry,brass),far);group.add(assembly);return assembly;
 }));
 const wall=new T.Mesh(new T.CylinderGeometry(11.58,11.58,200,96,1,false),new T.MeshBasicMaterial({color:0x261c1a,side:T.BackSide,map:walnut}));
 group.add(wall);
 // Stacked translucent horizontal veils build optical depth near each streaming boundary.
 const haze=new T.Group();group.add(haze);
 const veilGeometry=new T.CircleGeometry(11.59,48);
 for(const sign of [-1,1])for(let i=0;i<4;i++){
  const veil=new T.Mesh(veilGeometry,new T.MeshBasicMaterial({color:0x292028,transparent:i<3,opacity:[.14,.3,.52,1][i],depthWrite:i===3,side:T.DoubleSide}));
  veil.rotation.x=-Math.PI/2;veil.userData.layer=i;veil.userData.side=sign;haze.add(veil);
 }
 group.add(new T.HemisphereLight(0xffe3af,0x897b88,1.75));
 const keyLight=new T.DirectionalLight(0xffdbab,1.7);keyLight.position.set(3,10,4);group.add(keyLight);
 let active=false,drop=null,last=null,press=null,path=null,angle=0,offset=0;
 const mod=a=>(a%tau+tau)%tau;
 function stairAngle(x,z){
  const raw=Math.atan2(z,x)-path*tau/starts;
  return raw+tau*Math.round((angle-raw)/tau);
 }
 function entry(x,z){
  const r=Math.hypot(x,z);if(r<9.02||r>radius+1.075)return null;
  for(let j=0;j<starts;j++){const a=mod(Math.atan2(z,x)-j*tau/starts);if(a<tau/steps*2)return j;}
  return null;
 }
 function place(alt){
  const level=Math.max(0,Math.floor(alt/turnRise)),first=Math.max(0,level-1);
  for(const slots of runs)slots.forEach((mesh,i)=>{
   const turnNumber=first+i,start=turnNumber*turnRise,end=start+turnRise;
   const near=alt>=start-4.5&&alt<=end+4.5;
   mesh.position.y=start-offset;mesh.children[0].userData.turn=turnNumber;
   mesh.children[0].visible=mesh.children[1].visible=mesh.children[2].visible=near;
   mesh.children[3].visible=!near;
  });
  ground.visible=alt<turnRise*1.8;ground.position.y=-offset;
  wall.position.y=alt-offset+15;
  for(const v of haze.children){
   const below=v.userData.side<0;v.visible=!below||alt-turnRise*.6-v.userData.layer*2.25>0;
   v.position.y=(below?alt-turnRise*.6-v.userData.layer*2.25:alt+turnRise*2.88+v.userData.layer*2.25)-offset;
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
 const titles=[['The Amber','The Lantern of','The Cartographer of','A Cabinet of','Letters from','The Orchard of','A Quiet History of','A Door into'],['Sunday','Hidden Rivers','Salt and Bells','Borrowed Winters','Starling Court','Paper Moons','Unfinished Maps','Blue Hours'],['Mara Vale','Iona Rook','Ellis Venn','Nell Carrow','Adela Rime','A. S. Fen','Kit Alder','Beren Moss']];
 const coverColors=['#793d35','#385646','#435372','#64445a','#6c5638','#383d53'];
 function bookAt(caseNumber,shelfNumber,i){
  const identity=Math.imul(caseNumber,982451653)^Math.imul(shelfNumber,49979687)^Math.imul(i,104729);
  const x=identity>>>0,a=((caseNumber+shelfNumber+i)%titles[0].length),b=(x>>>7)%titles[1].length;
  return {title:titles[0][a]+' '+titles[1][b],author:titles[2][(x>>>14)%titles[2].length],ink:coverColors[((x>>>22)+i)%coverColors.length]};
 }
 const dialog=doc.createElement('dialog'),heading=doc.createElement('h2'),grid=doc.createElement('div');
 dialog.setAttribute('aria-label','Choose an audiobook');dialog.style.cssText='position:fixed;inset:0;margin:auto;width:min(480px,92vw);height:fit-content;max-height:85vh;overflow:auto;box-sizing:border-box;background:#302522;color:#f7e8ce;border:1px solid #ad895a;border-radius:10px;padding:20px;font:16px system-ui';
 grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';
 const modalTip=doc.createElement('p');modalTip.textContent='Choose one of the four volumes, then enter a page.';modalTip.style.cssText='margin:6px 0 14px;color:#eed6aa;font-size:.9em';
 const form=doc.createElement('form'),pageLabel=doc.createElement('label'),page=doc.createElement('input'),send=doc.createElement('button'),close=doc.createElement('button'),status=doc.createElement('p');
 page.type='number';page.min='1';page.step='1';page.required=true;page.inputMode='numeric';
 page.style.cssText='display:block;width:100%;box-sizing:border-box;padding:8px;margin:4px 0 10px';
 pageLabel.append('Page number',page);send.textContent='Generate or play page';send.type='submit';
 status.setAttribute('aria-live','polite');close.type='button';close.textContent='Close';close.onclick=()=>dialog.close();
 form.append(pageLabel,send);dialog.append(heading,modalTip,grid,form,status,close);doc.body.append(dialog);
 let shelf=null,chosen=0;
 const choices=Array.from({length:4},(_,i)=>{
  const button=doc.createElement('button');button.type='button';button.textContent='Book '+(i+1);
  button.style.cssText='padding:12px;min-height:100px;border:2px solid #ae9364;border-radius:3px 9px 9px 3px;color:#fff1d7;cursor:pointer;box-shadow:inset 5px 0 0 #22171177;font:700 15px Georgia,serif;text-align:center';
  button.onclick=()=>{if(chosen!==i+1&&playback)endAudio();chosen=i+1;page.value='1';form.hidden=false;status.textContent='';paintChoices();page.focus();};
  grid.append(button);return button;
 });
 function paintChoices(){choices.forEach((button,i)=>{
  const book=shelf&&bookAt(shelf.caseNumber,shelf.shelfNumber,i+1);
  button.setAttribute('aria-pressed',String(chosen===i+1));
  button.style.borderColor=chosen===i+1?'#fff4c9':'#ad895a';button.style.background=book?.ink||'#473932';
  if(book){
   const band=doc.createElement('small'),label=doc.createElement('span'),byline=doc.createElement('small');
   band.textContent='✦  VOL. '+(i+1)+'  ✦';label.textContent=book.title;byline.textContent=book.author;
   band.style.cssText=byline.style.cssText='display:block;color:#f8d48f;font-size:11px;margin:4px';
   button.replaceChildren(band,label,byline);
  }
 });}
 let playback=null,ownsAudio=false;
 const pages=new Map(),pendingPages=new Map();
 function cancelPendingPlayback(){playback?.abort();playback=null;send.disabled=false;}
 function endAudio(){
  cancelPendingPlayback();
  if(ownsAudio){ownsAudio=false;try{Promise.resolve(audiobook.stop()).catch(()=>{});}catch{}}
 }
 function saved(id){
  if(!id)return null;
  if(pages.has(id))return pages.get(id);
  try{return doc.defaultView.localStorage.getItem('library-clip:'+id);}catch{return null;}
 }
 function recording(id,produce){
  if(pendingPages.has(id))return pendingPages.get(id);
  const job=Promise.resolve().then(produce).then(clip=>{
   if(typeof clip?.id!=='string'||!clip.id.trim())throw Error('The generator returned no recording.');
   pages.set(id,clip.id);
   try{doc.defaultView.localStorage.setItem('library-clip:'+id,clip.id);}catch{}
   return clip.id;
  }).finally(()=>pendingPages.delete(id));
  pendingPages.set(id,job);return job;
 }
 form.onsubmit=async e=>{
  e.preventDefault();const n=page.valueAsNumber;
  if(!shelf||!chosen||!Number.isSafeInteger(n)||n<1){status.textContent='Enter a positive whole page number.';page.reportValidity();return;}
  if(!['generateSong','extendSong','play','stop'].every(method=>typeof audiobook?.[method]==='function')){status.textContent='Library audio is awaiting the space connection.';return;}
  const book=bookAt(shelf.caseNumber,shelf.shelfNumber,chosen),bookId='library/'+shelf.caseNumber+'/'+shelf.shelfNumber+'/'+chosen;
  const requestId=bookId+'/page/'+n,previous=n>1?saved(bookId+'/page/'+(n-1)):null,existing=saved(requestId);
  const title=book.title+' · '+wings[shelf.stair].mark+'/'+shelf.caseNumber+'/'+shelf.shelfNumber+'/'+chosen;
  const narrator=['Robin Bell','Tess Rowan','Avery Flint','Morgan Grey'][(shelf.caseNumber+shelf.shelfNumber+chosen)%4];
  if(!existing&&n>1&&!previous){status.textContent='Generate page '+(n-1)+' of this book first.';return;}
  endAudio();const visit=new AbortController();playback=visit;send.disabled=true;
  const current=()=>active&&playback===visit&&!visit.signal.aborted;
  try{
   status.textContent=existing?'Loading recording…':'Generating narration…';
   const id=existing??await recording(requestId,()=>n===1?
    audiobook.generateSong({title,soundPrompt:'Spoken-word audiobook, one clear speaking voice. No music or singing. Introduce yourself as '+narrator+', say you are reading '+book.title+' by '+book.author+', briefly introduce this fictional book, then begin Chapter One. End at a natural pause.'}):
    audiobook.extendSong({clipId:previous,title:title+' · Page '+n,extendSeconds:60,instruction:'Narrate page '+n+' of '+book.title+' directly after the preceding passage. Continue with the same narrator, speaking rhythm, setting and story details. No opening announcement, music or singing. End at a natural pause.'}));
   if(!current())return;
   ownsAudio=true;await audiobook.play(id,{signal:visit.signal,owner:'infinite-bookshelves',page:n,predecessorId:previous});
   if(current())status.textContent='Playing '+book.title+', page '+n+'.';
  }catch(error){if(current())status.textContent=error?.message||'Audio unavailable. Try again.';}
  finally{if(current()){playback=null;send.disabled=false;}}
 };
 const picker=new T.Raycaster(),pointer=new T.Vector2();picker.far=4;
 function inspectBook(e){
  if(!canvas||!camera)return false;
  const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return false;
  if(doc.pointerLockElement===canvas)pointer.set(0,0);
  else pointer.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height);
  picker.setFromCamera(pointer,camera);
  const hit=picker.intersectObjects(runs.flatMap(slots=>slots.flatMap(slot=>slot.children.filter(o=>o.visible))),true)[0],address=hit&&(books.get(hit.instanceId)||spineDetails.get(hit.instanceId));
  if(!address||hit.object.userData.stair===undefined)return false;
  const id=(hit.object.userData.turn*starts+hit.object.userData.stair)*steps+address.bay+1;
  if(playback)endAudio();
  const stair=hit.object.userData.stair;
  shelf={caseNumber:id,shelfNumber:address.row,stair,turn:hit.object.userData.turn};chosen=0;
  heading.textContent=wings[stair].name+' · Case '+id+' · Shelf '+address.row;form.hidden=true;status.textContent='';paintChoices();
  if(doc.pointerLockElement)doc.exitPointerLock?.();dialog.showModal();choices[address.book-1].focus();return true;
 }
 function down(e){if(active&&!dialog.open&&e.isPrimary&&e.button===0)press=[e.clientX,e.clientY,e.pointerId,0,0];}
 function move(e){
  if(!press||e.pointerId!==press[2])return;
  if(doc.pointerLockElement===canvas&&e.pointerType==='mouse'){press[3]+=e.movementX||0;press[4]+=e.movementY||0;}
  if(Math.hypot(e.clientX-press[0],e.clientY-press[1])>8||Math.hypot(press[3],press[4])>8){press=null;last=null;}
 }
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
 // Implicit touch capture is normally released after pointerup. Keep that completed tap.
 const lost=e=>{if(press?.[2]===e.pointerId)cancel();};
 const handlers=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',cancel],['lostpointercapture',lost]];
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
 },dispose(){endAudio();active=false;for(const [e,f] of handlers)canvas?.removeEventListener(e,f);dialog.remove();controls.remove();turn.dispose();treadsMesh.dispose();group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});}};
}


