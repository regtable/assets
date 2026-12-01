import {createBouncingClouds} from './bouncingClouds.mjs';
export function createPlushiePalaceAssets({THREE,GLTFLoader,assetBase}) {
 const group=new THREE.Group();group.name='PlushiePalace_CabinetAndClouds';
 const clouds=createBouncingClouds(THREE,{ceilingY:5.90});clouds.group.position.set(-78,0,-43);group.add(clouds.group);
 let disposed=false,cabinet=null;const collisionBoxes=[],resources=new Set();
 function collect(root){root.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of [].concat(o.material||[])){resources.add(m);for(const v of Object.values(m))if(v?.isTexture)resources.add(v);}});}
 const ready=(async()=>{
  const [gltf,response]=await Promise.all([new GLTFLoader().loadAsync(assetBase+'pp_corner_cabinet.glb'),fetch(assetBase+'collisions.json')]);
  if(!response.ok)throw new Error('Palace collision JSON '+response.status);const collisions=await response.json();cabinet=gltf.scene;collect(cabinet);
  if(disposed){resources.forEach(r=>r.dispose());resources.clear();return;}
  // North doorway looks south: +Z is back, +X is the viewer's left.
  // Supplied model already has its cabinet wings on +X and +Z. Keep rotation/scale.
  const bounds=new THREE.Box3().setFromObject(cabinet);
  cabinet.position.x+=-73.08-bounds.max.x;cabinet.position.z+=-38.08-bounds.max.z;cabinet.position.y+=0.005-bounds.min.y;
  group.add(cabinet);group.updateMatrixWorld(true);
  // JSON covers the FULL source room, not only this cabinet. Use its cabinet section.
  // Floor/room-envelope boxes and merged L-shaped AABBs would block empty floor.
  const list=collisions.colliders,first=list.findIndex(c=>c.name==='Southeast_Corner_Countertop_Slab')-1;
  const end=list.findIndex((c,i)=>i>first&&c.name==='Cabinet_Door_And_Drawer_Frames')+1;
  if(first<0||end<=first)throw new Error('Cabinet collider section missing');
  const offset=cabinet.getObjectByName('Plushie_Palace_Corner_Cabinet').position;
  for(const c of list.slice(first,end)){
   const size=c.max.map((v,i)=>v-c.min[i]);
   if(size[0]>2&&size[2]>2)continue; // Broad AABB of merged L geometry, not solid space.
   if(size.some(v=>v<=0))continue;
   const b=new THREE.Box3(new THREE.Vector3(...c.min),new THREE.Vector3(...c.max));
   b.translate(new THREE.Vector3(cabinet.position.x+offset.x,cabinet.position.y,cabinet.position.z+offset.z));collisionBoxes.push(b);
  }
 })().catch(error=>{if(!disposed)console.error('Plushie Palace cabinet failed to load',error);});
 return {group,ready,update(dt){if(!disposed&&group.visible&&group.parent?.visible)clouds.update(Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0)));},
  checkCollision(candidate,current,r=.35){if(disposed)return false;return collisionBoxes.some(b=>candidate.y> b.min.y&&candidate.y-2<b.max.y&&candidate.x>b.min.x-r&&candidate.x<b.max.x+r&&candidate.z>b.min.z-r&&candidate.z<b.max.z+r);},
  dispose(){if(disposed)return;disposed=true;group.removeFromParent();clouds.dispose();resources.forEach(r=>r.dispose());resources.clear();collisionBoxes.length=0;}
 };
}
