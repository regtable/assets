/**
 * Vesper House, Retro Road. Standalone Y-up/metre asset kit, no globals or game SDK.
 * Use one tick(dt, playerXZ) loop. Player XZ and walk-box coordinates are tower-local.
 */
const url = new URL('./manifest.json', import.meta.url).href;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const ease=t=>t*t*(3-2*t);
const abortError=()=>new DOMException('Vesper House load cancelled','AbortError');
const isXZ=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
export const inCab=p=>isXZ(p)&&Math.abs(p[0])<.94&&p[1]<-2.66&&p[1]>-5.12;
const canonical=name=>name.replace(/(?:[._]\d{3})$/,'');
const keyOf=o=>o.userData?.vesperKey??canonical(o.name);
const find=(r,name)=>{let o;r.traverse(x=>{if(!o&&keyOf(x)===name)o=x;});return o;};
function collectDispose(scenes) {
  const gg=new Set(),mm=new Set(),tt=new Set();
  for (const scene of scenes) scene?.traverse(o=>{
    if (o.geometry)gg.add(o.geometry);
    for (const m of Array.isArray(o.material)?o.material:[o.material]) if(m) {
      mm.add(m);for(const t of Object.values(m))if(t?.isTexture)tt.add(t);
    }
  });
  gg.forEach(x=>x.dispose());mm.forEach(x=>x.dispose());tt.forEach(x=>x.dispose());
}
/** [cx,cz,width,depth,yaw], with Three.js +Y yaw. */
export function diskTouchesBox(x,z,r,b) {
  const [cx,cz,w,d,a=0]=b, c=Math.cos(a),s=Math.sin(a);
  const bx=(x-cx)*c-(z-cz)*s,bz=(x-cx)*s+(z-cz)*c;
  const dx=Math.max(0,Math.abs(bx)-w/2),dz=Math.max(0,Math.abs(bz)-d/2);
  return dx*dx+dz*dz < r*r;
}
export function sweepWalk(from,delta,boxes,r=.3) {
  if(!isXZ(from)||!isXZ(delta)||!(r>0&&r<=.60))throw new TypeError('Expected local [x,z] coordinates and player radius');
  const steps=clamp(Math.ceil(Math.hypot(...delta)/.060),1,160);
  let [x,z]=from;
  const dx=delta[0]/steps,dz=delta[1]/steps;
  const safe=(a,b)=>!boxes.some(q=>diskTouchesBox(a,b,r,q));
  for(let k=0;k<steps;k++){
    if(safe(x+dx,z+dz)){x+=dx;z+=dz;}
    else{
      if(safe(x+dx,z))x+=dx;
      if(safe(x,z+dz))z+=dz;
    }
  }
  return [x,z];
}
export async function createVesperTower({
  THREE, loader, parent, position=[0,0,0], yaw=0, initialLevel=1,
  manifestURL=url, fetcher=globalThis.fetch, signal, radius=.30
}={}) {
  if(!THREE?.Group || !loader?.loadAsync || !parent?.add || typeof fetcher!=='function')throw new TypeError('Provide THREE, a GLTFLoader and a scene parent');
  if(!(radius>0&&radius<=.60))throw new RangeError('Invalid player radius');
  if(signal?.aborted)throw abortError();
  const href=new URL(manifestURL,import.meta.url).href, resource=p=>new URL(p,href).href;
  const read=async p=>{const r=await fetcher(p,{signal});if(!r.ok)throw new Error('Could not load '+p+' ('+r.status+')');return r.json();};
  const manifest=await read(href);
  const floorInfo=n=>manifest.floors[n-1];
  if(manifest?.id!=='vesper-house'||manifest.floors?.length!==40||manifest.floors.some((q,i)=>q.level!==i+1||q.y!==Math.round(i*345)/100||!manifest.interiors[q.layout]))throw new Error('Bad Vesper House floor table');
  if(!Number.isInteger(initialLevel)||!floorInfo(initialLevel))throw new RangeError('Choose a floor from 1 through 40');
  const assets=new Set(),cache=new Map();
  let closed=false;
  const stage=async path=>{
    const r=await loader.loadAsync(resource(path));
    if(closed||signal?.aborted){collectDispose([r.scene]);throw abortError();}
    assets.add(r.scene);return r.scene;
  };
  const cacheFloor=lay=>{
    if(!cache.has(lay)){
      const res=stage(manifest.interiors[lay]).then(src=>{
        if(!find(src,'Door_1')||!find(src,'Door_4')||!find(src,'Landing_L')||!find(src,'Landing_R')||!find(src,'LiftCall'))throw new Error('Invalid layout nodes: '+lay);
        return src;
      }).catch(err=>{cache.delete(lay);throw err;});
      cache.set(lay,res);
    }
    return cache.get(lay);
  };
  const root=new THREE.Group();root.name='Vesper House';root.position.fromArray(position);root.rotation.y=yaw;
  const mounted=await Promise.allSettled([
    stage(manifest.shell),stage(manifest.lift),read(resource(manifest.colliders)),cacheFloor(floorInfo(initialLevel).layout)
  ]);
  const failed=mounted.find(x=>x.status==='rejected');
  if(failed||signal?.aborted){closed=true;collectDispose(assets);throw signal?.aborted?abortError():failed.reason;}
  const [shell,lift,colliders,initial]=mounted.map(x=>x.value);
  const cabGates=['CabGate_L','CabGate_R'].map(n=>find(lift,n));
  const cabPanel=find(lift,'LiftPanel');
  if(!cabPanel||cabGates.some(x=>!x)||!Array.isArray(colliders[floorInfo(initialLevel).layout])){
    closed=true;collectDispose(assets);throw new Error('Missing lift or collision objects');
  }
  root.add(shell,lift);
  const hiddenBlinds=Array.from({length:40},(_,i)=>find(shell,'Blind_F'+String(i+1).padStart(2,'0')));
  const cabStart=cabGates.map(o=>o.position.x);
  let level=initialLevel,active,rooms=[],landing=[],landingStart=[],pending=null,moveStart=0,progress=0,clock=0;
  let mode='ready',gate=0,gateTarget=0,footY=floorInfo(level).y;
  let occupant=null,error=null,floorLabel=null;
  const opened=new Map();
  const listeners=new Set();
  function status(){return Object.freeze({level,name:floorInfo(level).name,layout:floorInfo(level).layout,elevation:footY,mode,gateOpen:gate>=.97,destination:pending?.level??null,error});}
  function emit(){const s=status();for(const fn of listeners)fn(s);}
  /** A browser-only level label; host-neutral code does not require window or DOM. */
  function floorIndicator() {
    if(typeof document==='undefined')return null;
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=100;
    const ctx=canvas.getContext('2d');if(!ctx)return null;
    ctx.fillStyle='#201a1e';ctx.fillRect(0,0,512,100);
    ctx.fillStyle='#ebc080';ctx.font='700 58px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(level===1?'G / 01':String(level).padStart(2,'0'),256,52);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1.27,.246),new THREE.MeshBasicMaterial({map:tex}));
    mesh.position.set(0,2.63,-1.960);mesh.name='Local floor display';return mesh;
  }
  function removeLabel(){
    if(!floorLabel)return;
    floorLabel.removeFromParent();floorLabel.geometry.dispose();floorLabel.material.map.dispose();floorLabel.material.dispose();floorLabel=null;
  }
  function install(src,n) {
    if(active)active.removeFromParent();removeLabel();
    hiddenBlinds.forEach(x=>{if(x)x.visible=true;});
    level=n;active=src.clone(true);active.name='Vesper level '+n;active.position.y=floorInfo(n).y;
    if(hiddenBlinds[n-1])hiddenBlinds[n-1].visible=false;
    landing=['Landing_L','Landing_R'].map(key=>find(active,key));
    landingStart=landing.map(o=>o.position.x);
    rooms=Array.from({length:4},(_,i)=>{
      const ob=find(active,'Door_'+(i+1)),sg=i<2?1:-1,o=opened.get(n+':'+i)??false;
      const d={ob,sg,angle:o?1.527:0,want:o};ob.rotation.y=d.angle*sg;return d;
    });
    floorLabel=floorIndicator();if(floorLabel)active.add(floorLabel);
    root.add(active);
  }
  function updateLeaves() {
    for(let i=0;i<2;i++){
      const off=(i?1:-1)*1.062*ease(gate);
      cabGates[i].position.x=cabStart[i]+off;landing[i].position.x=landingStart[i]+off;
    }
  }
  install(initial,level);lift.position.y=footY;updateLeaves();
  parent.add(root);
  function requestDoors(open=true) {
    if(closed||mode!=='ready')return false;
    gateTarget=open?1:0;
    return true;
  }
  function toggleRoom(i) {
    if(closed||mode==='riding'||!Number.isInteger(i)||!rooms[i])return false;
    const door=rooms[i];
    door.want=!door.want;opened.set(level+':'+i,door.want);return true;
  }
  /** Caller supplies a getter so moving out while data loads also cancels boarding. */
  async function goTo(n,getLocalPlayerXZ) {
    if(closed||mode!=='ready'||!Number.isInteger(n)||!floorInfo(n)||n===level)return false;
    if(typeof getLocalPlayerXZ!=='function'||!inCab(getLocalPlayerXZ())||gate<.96)return false;
    error=null;mode='loading';emit();
    try {
      const row=floorInfo(n);
      const src=await cacheFloor(row.layout);
      if(closed)return false;
      if(!Array.isArray(colliders[row.layout]))throw new Error('Missing '+row.layout+' collision layout');
      if(!inCab(getLocalPlayerXZ())){mode='ready';emit();return false;}
      pending={level:n,src,y:row.y,who:getLocalPlayerXZ,time:clamp(1.25+.25*Math.abs(n-level),1.5,9.8)};
      occupant=getLocalPlayerXZ;
      mode='closing';gateTarget=0;emit();return true;
    } catch(err) {
      if(closed)return false;
      mode='ready';error=err.message;pending=null;gateTarget=1;emit();return false;
    }
  }
  function doorBox(d,angle=d.angle){
    const theta=d.sg*angle, x=d.ob.position.x,z=d.ob.position.z;
    return [x+Math.cos(theta)*.70,z-Math.sin(theta)*.70,1.40,.100,theta];
  }
  const CAB=[[1.272,-3.85,.150,3.07],[-1.272,-3.85,.150,3.07],[0,-5.324,2.65,.15]];
  const STREET_LIMITS=[[-3.01,13.86,.17,3.02],[3.01,13.86,.17,3.02],[0,15.34,6.2,.12]];
  function walkBoxes() {
    const boxes=mode==='riding'?CAB.slice():[...colliders[floorInfo(level).layout],...CAB,...rooms.map(d=>doorBox(d))];
    if(mode!=='riding'&&level===1)boxes.push(...STREET_LIMITS);
    if(gate<.97||mode==='riding')boxes.push([0,-2.400,2.16,.09],[0,-2.127,2.16,.09]);
    return boxes;
  }
  function movePlayer(from,delta,r=radius) {
    if(closed)throw new Error('Tower disposed');
    const clipped=delta.map(x=>clamp(x,-4.5,4.5));
    return sweepWalk(from,clipped,walkBoxes(),r);
  }
  function tick(dt,playerXZ) {
    if(closed||!Number.isFinite(dt)||dt<=0)return;
    dt=Math.min(dt,.100);
    const oldGate=gate;
    if(mode==='closing'&&(!pending||!inCab(occupant?.()))){
      pending=null;occupant=null;mode='ready';gateTarget=1;emit();
    }
    // Hold sliding doors if a person is straddling the threshold.
    const thresh=isXZ(playerXZ)&&Math.abs(playerXZ[0])<1.18&&playerXZ[1]>-2.64&&playerXZ[1]<-1.82;
    if(!(gate>gateTarget&&thresh))gate+=clamp(gateTarget-gate,-dt*1.33,dt*1.33);
    if(gate!==oldGate)updateLeaves();
    if(mode==='closing'&&gate<.00001&&pending) {
      mode='riding';moveStart=footY;clock=0;active.visible=false;
      if(hiddenBlinds[level-1])hiddenBlinds[level-1].visible=true;
      emit();
    }
    if(mode==='riding'){
      clock+=dt;progress=clamp(clock/pending.time,0,1);
      footY=moveStart+(pending.y-moveStart)*ease(progress);lift.position.y=footY;
      if(progress>=1){
        install(pending.src,pending.level);
        pending=null;occupant=null;mode='opening';gateTarget=1;
        updateLeaves();emit();
      }
    }
    if(mode==='opening'&&gate>=.9999){mode='ready';emit();}
    if(mode!=='riding')for(const d of rooms) {
      const goal=d.want?1.527:0;
      const q=d.angle+clamp(goal-d.angle,-2.85*dt,2.85*dt);
      if(isXZ(playerXZ)&&diskTouchesBox(...playerXZ,radius,doorBox(d,q)))continue;
      d.angle=q;d.ob.rotation.y=d.sg*q;
    }
    if((oldGate>=.97)!==(gate>=.97))emit();
  }
  function interact(raycaster){
    if(closed||mode==='riding'||!raycaster?.intersectObjects)return null;
    root.updateWorldMatrix(true,true);
    const hit=raycaster.intersectObjects([active,lift],true)[0];
    if(!hit)return null;
    for(let o=hit.object;o&&o!==root;o=o.parent){
      const key=keyOf(o);
      if(key==='LiftPanel')return {type:'floor-select'};
      if(key==='LiftCall'){requestDoors(true);return {type:'call-lift'};}
      const found=/^Door_([1-4])$/.exec(key);
      if(found){const room=Number(found[1])-1;toggleRoom(room);return {type:'room-door',room:room+1};}
    }
    return null;
  }
  function toLocalXZ(point) {
    const p=root.worldToLocal(point.clone());return [p.x,p.z];
  }
  function worldAt(p,offsetY=0) {
    return root.localToWorld(new THREE.Vector3(p[0],footY+offsetY,p[1]));
  }
  function dispose() {
    if(closed)return;
    closed=true;signal?.removeEventListener('abort',dispose);
    removeLabel();root.removeFromParent();listeners.clear();cache.clear();collectDispose(assets);assets.clear();
  }
  signal?.addEventListener('abort',dispose,{once:true});
  if(signal?.aborted){dispose();throw abortError();}
  return {root,shell,lift,manifest,tick,goTo,requestDoors,toggleRoom,walkBoxes,movePlayer,interact,toLocalXZ,worldAt,dispose,
    subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);},
    get floor(){return active;}, get status(){return status();}
  };
}
