import {createBouncingClouds} from './bouncingClouds.mjs';
export function createPlushiePalaceAssets({THREE,GLTFLoader,assetBase}) {
 const group=new THREE.Group();group.name='PlushiePalace_CabinetAndClouds';
 const clouds=createBouncingClouds(THREE,{ceilingY:5.90});clouds.group.position.set(-78,0,-43);group.add(clouds.group);
 let disposed=false,cabinet=null;const collisionBoxes=[],resources=new Set(),loader=new GLTFLoader(),worldBox=new THREE.Box3();
 function collect(root){root.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of [].concat(o.material||[])){resources.add(m);for(const v of Object.values(m))if(v?.isTexture)resources.add(v);}});}
 function release(){resources.forEach(r=>r.dispose());resources.clear();}
 async function read(name){const r=await fetch(assetBase+name);if(!r.ok)throw new Error(name+' HTTP '+r.status);return r.json();}
 const ready=(async()=>{
  const [gltf,collisions,placement]=await Promise.all([loader.loadAsync(assetBase+'pp_corner_cabinet.glb'),read('collisions.json'),read('placement.json')]);
  cabinet=gltf.scene;collect(cabinet);if(disposed){release();return;}
  const bounds=new THREE.Box3().setFromObject(cabinet);
  cabinet.position.x+=-73.08-bounds.max.x;cabinet.position.z+=-38.08-bounds.max.z;cabinet.position.y+=.005-bounds.min.y;
  group.add(cabinet);
  for(const c of collisions.colliders)collisionBoxes.push(new THREE.Box3(new THREE.Vector3(...c.min),new THREE.Vector3(...c.max)));
  // Identity child of the centred GLB SCENE root, not its internally offset cabinet node.
  const shelves=new THREE.Group();shelves.name='PlushiePalace_ShelfPlushies';cabinet.add(shelves);
  const templates=new Map();
  await Promise.all(Object.entries(placement.assets).map(async([key,asset])=>{
   try{const gltf=await loader.loadAsync(asset.modelUrl),model=gltf.scene;collect(model);
    model.traverse(o=>{if(!o.isMesh||!o.material)return;const convert=m=>{const basic=new THREE.MeshBasicMaterial({map:m.map||null,color:m.color?.clone()||0xffffff,alphaMap:m.alphaMap||null,transparent:!!m.transparent,opacity:m.opacity??1,side:THREE.DoubleSide,fog:false});resources.add(basic);return basic;};o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material);});
    templates.set(key,model);
   }catch(error){if(!disposed)console.error('Plushie model failed: '+key,error);}
  }));
  if(disposed){release();return;}
  for(const item of placement.placements){
   const template=templates.get(item.asset);if(!template)continue;
   const model=template.clone(true),box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3()),scale=item.targetHeight/(size.y||1);
   model.scale.setScalar(scale);model.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale);
   const wrapper=new THREE.Group();wrapper.name=item.id;wrapper.userData={plushieName:item.name,asset:item.asset,bay:item.bay,tier:item.tier,copy:item.copy};wrapper.position.fromArray(item.cabinetLocalPosition);wrapper.rotation.set(...item.rotation,item.rotationOrder||'XYZ');wrapper.add(model);shelves.add(wrapper);
  }
  group.updateMatrixWorld(true);
 })().catch(error=>{if(!disposed)console.error('Plushie Palace assets failed to load',error);});
 return {group,ready,update(dt){if(!disposed&&group.visible&&group.parent?.visible)clouds.update(Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0)));},
  checkCollision(candidate,current,r=.35){if(disposed||!cabinet)return false;cabinet.updateWorldMatrix(true,false);return collisionBoxes.some(box=>{worldBox.copy(box).applyMatrix4(cabinet.matrixWorld);return candidate.y>worldBox.min.y&&candidate.y-2<worldBox.max.y&&candidate.x>worldBox.min.x-r&&candidate.x<worldBox.max.x+r&&candidate.z>worldBox.min.z-r&&candidate.z<worldBox.max.z+r;});},
  dispose(){if(disposed)return;disposed=true;group.removeFromParent();clouds.dispose();release();collisionBoxes.length=0;}
 };
}
