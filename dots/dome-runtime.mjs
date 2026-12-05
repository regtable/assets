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
        query.min.set(position.x-radius,position.y-2+.20,position.z-radius);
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
  const interior=createDomeInterior({THREE,GLTFLoader,group,release});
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
    update(delta,player){mixer?.update(delta);if(state==='ready')interior.update(player);},
    surface(pos,feet){return interior.surface(pos,feet);},
    checkCollision(next,current,radius){if(state==='ready')interior.slideMovement(next,current,radius);return state==='ready'&&(interior.checkCollision(next,current,radius)||collision.checkCollision(next,current,radius,group.position));},
    dispose(){if(state==='disposed')return;state='disposed';interior.dispose();abort.abort();mixer?.stopAllAction();if(model){mixer?.uncacheRoot(model);release(model);model=null;}collision?.dispose();group.removeFromParent();group.clear();}
  };
}

// Separate, exportable interior. Coordinates are already final metres at the dome origin.
// Separate, exportable interior. Coordinates are already final metres at the dome origin.
export function createDomeInterior({THREE,GLTFLoader,group,release}) {
 const base='https://raw.githubusercontent.com/regtable/assets/main/dots/';
 let inside=false,previous=null,model=null,data=null,loading=false,generation=0,disposed=false,retryAt=0;
 const local=new THREE.Vector3();
 function unload(){generation++;if(model){model.removeFromParent();release(model);}model=null;data=null;loading=false;}
 async function load(){
  if(disposed||!inside||model||loading||Date.now()<retryAt)return;
  loading=true;const ticket=++generation;
  const results=await Promise.allSettled([new GLTFLoader().loadAsync(base+'interior-one.glb'),fetch(base+'interior-one-collisions.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();})]);
  const gltf=results[0].status==='fulfilled'?results[0].value:null;
  if(disposed||!inside||ticket!==generation){if(gltf)release(gltf.scene);return;}
  loading=false;
  if(results.some(r=>r.status==='rejected')){if(gltf)release(gltf.scene);retryAt=Date.now()+5000;console.warn('Dome interior unavailable',results);return;}
  data=results[1].value;model=gltf.scene;model.name='Dome_Interior_One';group.add(model);
 }
 function inPolygon(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
 function pointDistance(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
 return {
  get active(){return !!model;},
  update(player){
   if(disposed||!player)return;local.copy(player).sub(group.position);
   // First position supports a saved spawn inside; proximity outside never mounts it.
   if(!previous)inside=Math.hypot(local.x,local.z)<9.8&&local.y>=0&&local.y<17;
   else if(Math.abs(local.x)<1.85&&Math.abs(previous.x)<1.85&&local.y<4.5&&previous.y<4.5){
    for(const side of [-1,1]){
     const before=previous.z*side-9.9,after=local.z*side-9.9;
     if(before>=0&&after<0)inside=true;
     if(before<0&&after>=0)inside=false;
    }
   }
   if(Math.hypot(local.x,local.z)>12.4||local.y<-1||local.y>19)inside=false;
   previous=local.clone();if(inside)load();else if(model||loading)unload();
  },
  surface(pos,feet){
   if(!data)return null;const x=pos.x-group.position.x,z=pos.z-group.position.z,f=feet-group.position.y;
   let best=null;
   for(const s of data.surfaces){if(Math.abs(f-s.y)<=.65&&inPolygon(x,z,s.polygon)&&(best===null||s.y>best))best=s.y;}
   return best===null?null:best+group.position.y;
  },
  checkCollision(next,current,radius){
   if(!data)return false;
   const steps=Math.max(1,Math.ceil(next.distanceTo(current)/.1));
   for(let i=1;i<=steps;i++){
    local.lerpVectors(current,next,i/steps).sub(group.position);const feet=local.y-2;
    for(const rail of data.rails){if(feet<rail.top&&local.y>rail.bottom+.15&&pointDistance(local.x,local.z,rail.a,rail.b)<radius+.035)return true;}
   }return false;
  },
  slideMovement(next,current,radius){
   if(!data)return;
   const distance=next.distanceTo(current),steps=Math.max(1,Math.ceil(distance/.08));
   const dx=(next.x-current.x)/steps,dz=(next.z-current.z)/steps;
   let x=current.x-group.position.x,z=current.z-group.position.z;
   const feet=current.y-group.position.y-2,head=current.y-group.position.y,limit=radius+.038;
   for(let step=0;step<steps;step++){
    x+=dx;z+=dz;
    for(let pass=0;pass<6;pass++){
     let changed=false;
     for(const rail of data.rails){
      if(feet>=rail.top||head<=rail.bottom+.15)continue;
      const vx=rail.b[0]-rail.a[0],vz=rail.b[1]-rail.a[1];
      const t=Math.max(0,Math.min(1,((x-rail.a[0])*vx+(z-rail.a[1])*vz)/(vx*vx+vz*vz)));
      const qx=rail.a[0]+t*vx,qz=rail.a[1]+t*vz;
      let nx=x-qx,nz=z-qz,len=Math.hypot(nx,nz);
      if(len>=limit)continue;
      if(len<1e-8){nx=current.x-group.position.x-qx;nz=current.z-group.position.z-qz;len=Math.hypot(nx,nz)||1;}
      x=qx+nx/len*limit;z=qz+nz/len*limit;changed=true;
     }
     if(!changed)break;
    }
   }
   next.x=x+group.position.x;next.z=z+group.position.z;
  },
  dispose(){disposed=true;inside=false;unload();previous=null;}
 };
}
