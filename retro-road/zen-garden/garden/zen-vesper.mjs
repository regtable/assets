// Vesper House exterior and street lobby for the Zen Garden slot.
// This adapter is visual-only above ground: the garden host has no lift transport hook.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/+esm';
import {GLTFLoader} from 'https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/loaders/GLTFLoader.js/+esm';

export const ZEN_CORNER_VARIANT='vesper-house';
export const ZEN_CORNER_TARGET_BOUNDS={minX:-15,maxX:27,minZ:-20,maxZ:40,width:42,depth:60};
export const VESPER_MANIFEST='https://raw.githubusercontent.com/regtable/assets/5af8bcaafb0e8d329a553f367e1d1800a8105a85/retro-road/vesper-house/manifest.json';

const free=roots=>{
 const resources=new Set();
 for(const root of roots) root.traverse(o=>{
  if(o.geometry)resources.add(o.geometry);
  for(const m of [].concat(o.material||[])){resources.add(m);for(const v of Object.values(m))if(v?.isTexture)resources.add(v);}
 });
 for(const x of resources)x.dispose();
};

export function createExportedScene(options={}){
 const group=new THREE.Group(),model=new THREE.Group();
 group.name='ZenCorner | Vesper House';model.name='Vesper House';group.add(model);
 if(options.position)group.position.copy(Array.isArray(options.position)?new THREE.Vector3(...options.position):options.position);
 group.rotation.y=options.rotationY??0;
 group.scale.setScalar(options.scale??1);
 // The worksite coordinates are X -14.13..26.13, Z -39.13..19.13
 // before the Zen factory's usual +20 Z offset. Face the road at its -Z edge.
 model.position.set(6,0,-10);
 model.rotation.y=Math.PI;
 let status='loading',boxes=[];
 const abort=new AbortController(),assets=new Set();
 const loader=options.loader?.loadAsync?options.loader:new GLTFLoader();
 const read=async href=>{
  const r=await fetch(href,{signal:abort.signal});
  if(!r.ok)throw Error('Vesper asset unavailable: '+href+' ('+r.status+')');
  return r.json();
 };
 const href=path=>new URL(path,VESPER_MANIFEST).href;
 async function load(path){
  const {scene}=await loader.loadAsync(href(path));
  if(status==='disposed'||abort.signal.aborted){free([scene]);throw new DOMException('Mount cancelled','AbortError');}
  assets.add(scene);return scene;
 }
 const ready=(async()=>{
  try{
   const m=await read(VESPER_MANIFEST);
   if(m.id!=='vesper-house'||m.floors?.length!==40||!m.interiors?.Lobby)throw Error('Unexpected tower manifest');
   const results=await Promise.allSettled([load(m.shell),load(m.interiors.Lobby),load(m.lift),read(href(m.colliders))]);
   if(status==='disposed')return null;
   const fail=results.find(x=>x.status==='rejected');
   if(fail)throw fail.reason;
   const [shell,lobby,lift,colliders]=results.map(x=>x.value);
   if(!Array.isArray(colliders.Lobby))throw Error('Missing tower lobby colliders');
   const name=o=>o.userData?.vesperKey??o.name.replace(/(?:[._]\d{3})$/,'');
   shell.traverse(o=>{if(name(o)==='Blind_F01')o.visible=false;});
   // The original lobby shell bounds remain walkable, but the lift stays parked
   // and room doors stay shut because the host does not route Vesper input.
   boxes=[...colliders.Lobby,[0,-2.127,2.16,.13]];
   lobby.traverse(o=>{if(/^Door_[1-4]$/.test(name(o)))boxes.push([o.position.x+.70,o.position.z,1.40,.10]);});
   model.add(shell,lobby,lift);
   status='ready';options.onLoad?.(model);return model;
  }catch(err){
   if(status==='disposed')return null;
   status='error';model.clear();free(assets);assets.clear();
   console.warn('Zen Garden Vesper House mount failed',err);
   return null;
  }
 })();
 const p=new THREE.Vector3(),q=new THREE.Vector3(),worldScale=new THREE.Vector3();
 function checkCollision(candidate,current,radius=.35){
  if(status!=='ready'||!candidate)return false;
  model.updateWorldMatrix(true,false);model.getWorldScale(worldScale);
  if(!(worldScale.x>0))return false;
  model.worldToLocal(p.copy(candidate));
  const eyeHeight=2/worldScale.y;
  if(p.y<=0||p.y-eyeHeight>=3.35)return false;
  if(current)model.worldToLocal(q.copy(current));else q.copy(p);
  const r=(Number.isFinite(radius)?Math.max(0,radius):.35)/worldScale.x;
  const steps=Math.min(100,Math.max(1,Math.ceil(Math.hypot(p.x-q.x,p.z-q.z)/.12)));
  // Test the proposed motion without trapping a player already touching a wall.
  const touches=(x,z,b)=>{
   const [cx,cz,w,d,a=0]=b,c=Math.cos(a),s=Math.sin(a);
   const xx=(x-cx)*c-(z-cz)*s,zz=(x-cx)*s+(z-cz)*c;
   return Math.hypot(Math.max(0,Math.abs(xx)-w/2),Math.max(0,Math.abs(zz)-d/2))<=r;
  };
  return boxes.some(b=>{
   if(!current)return touches(p.x,p.z,b);
   if(touches(q.x,q.z,b))return false;
   for(let i=1;i<=steps;i++)if(touches(q.x+(p.x-q.x)*i/steps,q.z+(p.z-q.z)*i/steps,b))return true;
   return false;
  });
 }
 function dispose(){
  if(status==='disposed')return;
  status='disposed';abort.abort();group.removeFromParent();model.clear();free(assets);assets.clear();group.clear();boxes=[];
 }
 return {group,ready,checkCollision,update(){},handleClick(){return false;},startWaterfall(){},stopWaterfall(){},dispose,
  get waterfallActive(){return false;},get status(){return status;}};
}
export function createZenCorner(options={}){return createExportedScene({...options,position:options.position??[0,.005,20]});}
export default createZenCorner;
