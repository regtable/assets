export function createDomeCollision(THREE,data,scale,offset) {
  const cells=new Map(),cellSize=2;
  const bounds=new THREE.Box3(),query=new THREE.Box3();
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  const triangle=new THREE.Triangle(),position=new THREE.Vector3();
  for(const collider of data.colliders) {
    if(collider.type!=='trimesh')throw new Error('Dome requires triangle collision data');
    const vertices=collider.vertices.map(v=>new THREE.Vector3(...v).multiplyScalar(scale).add(offset));
    for(let i=0;i<collider.indices.length;i+=3){
      const tri=new THREE.Triangle(...collider.indices.slice(i,i+3).map(index=>vertices[index]));
      bounds.setFromPoints([tri.a,tri.b,tri.c]);
      const record={triangle:tri,box:bounds.clone()};
      for(let x=Math.floor(bounds.min.x/cellSize);x<=Math.floor(bounds.max.x/cellSize);x++){
        for(let z=Math.floor(bounds.min.z/cellSize);z<=Math.floor(bounds.max.z/cellSize);z++){
          const key=x+','+z;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(record);
        }
      }
    }
  }
  return {
    checkCollision(next,current,radius,origin){
      const steps=Math.max(1,Math.ceil(next.distanceTo(current)/.12));
      for(let step=1;step<=steps;step++){
        position.lerpVectors(current,next,step/steps).sub(origin);
        query.min.set(position.x-radius,position.y-2+.15,position.z-radius);
        query.max.set(position.x+radius,position.y,position.z+radius);
        const seen=new Set();
        for(let x=Math.floor(query.min.x/cellSize);x<=Math.floor(query.max.x/cellSize);x++){
          for(let z=Math.floor(query.min.z/cellSize);z<=Math.floor(query.max.z/cellSize);z++){
            for(const record of cells.get(x+','+z)||[]){
              if(seen.has(record))continue;seen.add(record);
              if(query.intersectsBox(record.box)&&query.intersectsTriangle(record.triangle))return true;
            }
          }
        }
      }
      return false;
    },
    dispose(){cells.clear();}
  };
}
export function createDotsDome({THREE,GLTFLoader}) {
  const group=new THREE.Group();group.name='DotsDome_DiscoRoof';
  group.position.set(-20,12.02,-65);
  let state='loading',model=null,collision=null,mixer=null;
  const abort=new AbortController();
  function release(root){
    const geometries=new Set(),materials=new Set(),textures=new Set();
    root.traverse(o=>{if(!o.isMesh)return;geometries.add(o.geometry);for(const material of Array.isArray(o.material)?o.material:[o.material]){materials.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);}});
    geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
  }
  const base='https://raw.githubusercontent.com/regtable/assets/main/dots/';
  const ready=Promise.allSettled([
    new GLTFLoader().loadAsync(base+'dome.glb'),
    fetch(base+'collisions.json',{signal:abort.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Dome collisions HTTP '+r.status);return r.json();})
  ]).then(results=>{
    const gltf=results[0].status==='fulfilled'?results[0].value:null;
    if(state==='disposed'){if(gltf)release(gltf.scene);return;}
    if(results.some(r=>r.status==='rejected')){if(gltf)release(gltf.scene);throw results.find(r=>r.status==='rejected').reason;}
    model=gltf.scene;
    const box=new THREE.Box3().setFromObject(model),center=box.getCenter(new THREE.Vector3()),scale=.8;
    const offset=new THREE.Vector3(-center.x*scale,-box.min.y*scale,-center.z*scale);
    model.scale.setScalar(scale);model.position.copy(offset);
    collision=createDomeCollision(THREE,results[1].value,scale,offset);
    if(gltf.animations.length){mixer=new THREE.AnimationMixer(model);gltf.animations.forEach(clip=>mixer.clipAction(clip).play());}
    group.add(model);state='ready';
  }).catch(error=>{if(state!=='disposed'){state='error';if(model){release(model);model=null;}collision?.dispose();console.warn('Dome unavailable',error);}});
  return {group,ready,get status(){return state;},
    update(delta){mixer?.update(delta);},
    checkCollision(next,current,radius){return state==='ready'&&collision.checkCollision(next,current,radius,group.position);},
    dispose(){if(state==='disposed')return;state='disposed';abort.abort();mixer?.stopAllAction();if(model){mixer?.uncacheRoot(model);release(model);model=null;}collision?.dispose();group.removeFromParent();group.clear();}
  };
}
