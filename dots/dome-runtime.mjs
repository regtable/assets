import {createDomeShows} from './shows/dome-shows.mjs';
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
export function createDotsDome({audiobook,mirror,THREE,GLTFLoader,renderer,camera,scene}) {
  const group=new THREE.Group();group.name='DotsDome_DiscoRoof';
  group.position.set(-20,12.02,-65);
  let state='loading',model=null,collision=null,mixer=null,shellActive=true;
  const abort=new AbortController();
  function release(root){
    const geometries=new Set(),materials=new Set(),textures=new Set();
    root.traverse(o=>{if(!o.isMesh&&!o.isLine&&!o.isSprite&&!o.isPoints)return;if(!o.isSprite)geometries.add(o.geometry);for(const material of Array.isArray(o.material)?o.material:[o.material]){materials.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);}});
    geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
  }
  const holograms=createInteriorHolograms({THREE,scene:group});
  const interior=createDomeShows({audiobook,mirror,THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,createWoodland:createDomeInterior,warm:warmDomeInterior,onShellVisible:visible=>{shellActive=visible;if(model)model.visible=visible;}});
  const base='https://raw.githubusercontent.com/regtable/assets/main/dots/';
  let retryAt=0;
  function loadShell(){state='loading';return Promise.allSettled([
    new GLTFLoader().loadAsync(base+'dome.glb'),
    fetch(base+'collisions.json',{signal:abort.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Dome collisions HTTP '+r.status);return r.json();})
  ]).then(results=>{
    const gltf=results[0].status==='fulfilled'?results[0].value:null;
    if(state==='disposed'){if(gltf)release(gltf.scene);return;}
    if(results.some(r=>r.status==='rejected')){if(gltf)release(gltf.scene);throw results.find(r=>r.status==='rejected').reason;}
    model=gltf.scene;
    const box=new THREE.Box3().setFromObject(model),center=box.getCenter(new THREE.Vector3()),scale=.8;
    const offset=new THREE.Vector3(-center.x*scale,-box.min.y*scale,-center.z*scale);
    model.scale.setScalar(scale);model.position.copy(offset);model.visible=shellActive;
    collision=createDomeCollision(THREE,results[1].value,scale,offset);
    if(gltf.animations.length){mixer=new THREE.AnimationMixer(model);gltf.animations.forEach(clip=>mixer.clipAction(clip).play());}
    group.add(model);state='ready';
  }).catch(error=>{if(state!=='disposed'){state='error';retryAt=Date.now()+5000;if(model){release(model);model=null;}collision?.dispose();console.warn('Dome unavailable',error);}});}
  const ready=loadShell();
  return {group,ready,get status(){return state;},
    update(delta,player){if(state==='error'&&Date.now()>=retryAt)void loadShell();mixer?.update(delta);if(state==='ready')interior.update(delta,player);holograms.update(delta);},
    surface(pos,feet){return interior.surface(pos,feet);},
    handleClick(object){return state==='ready'&&interior.handleClick(object);},
    checkCollision(next,current,radius){
      if(state!=='ready')return false;
      interior.slideMovement(next,current,radius);
      // Switch the shell mesh and its collision together. The active show
      // owns movement until its exit transition restores the physical dome.
      return interior.checkCollision(next,current,radius)
        || (shellActive&&collision.checkCollision(next,current,radius,group.position));
    },
    dispose(){if(state==='disposed')return;state='disposed';interior.dispose();holograms.dispose();abort.abort();mixer?.stopAllAction();if(model){mixer?.uncacheRoot(model);release(model);model=null;}collision?.dispose();group.removeFromParent();group.clear();}
  };
}


// Separate, exportable interior. Coordinates are already final metres at the dome origin.

// Separate, exportable interior. Coordinates are already final metres at the dome origin.

// Separate, exportable interior. Coordinates are already final metres at the dome origin.
// Separate, exportable interior. Coordinates are already final metres at the dome origin.
export function createDomeInterior({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,isSelected=()=>true,isVisible=isSelected,getDefinition=()=>null,shouldPreload=()=>true}) {
 const base='https://raw.githubusercontent.com/regtable/assets/main/dots/';
 let inside=false,previous=null,model=null,data=null,loading=false,prepared=false,generation=0,disposed=false,retryAt=0;
 const local=new THREE.Vector3();
 function unload(){if(model&&prepared){if(holograms)holograms.hide(model);else model.visible=false;}}
 async function load(){
  if(disposed||model||loading||Date.now()<retryAt)return;
  loading=true;const ticket=++generation;const definition=getDefinition()||{};
  const results=await Promise.allSettled([new GLTFLoader().loadAsync(new URL(definition.glb||'interior-one.glb',base).href),fetch(new URL(definition.collisions||'interior-one-collisions.json',base).href,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();})]);
  const gltf=results[0].status==='fulfilled'?results[0].value:null;
  if(disposed||ticket!==generation){if(gltf)release(gltf.scene);return;}
  if(results.some(r=>r.status==='rejected')){loading=false;if(gltf)release(gltf.scene);retryAt=Date.now()+5000;console.warn('Dome interior unavailable',results);return;}
  data=results[1].value;model=gltf.scene;model.name='Dome_Interior_'+(definition.id||'One');model.visible=false;group.add(model);holograms?.register(model);
  try {await warmDomeInterior({THREE,renderer,camera,scene,root:model,cancelled:()=>disposed});}
  catch(error){if(!disposed)console.warn('Dome GPU preparation unavailable',error);}
  if(disposed)return;loading=false;prepared=true;
  if(inside&&isVisible()){if(holograms)holograms.show(model);else model.visible=true;}
 }
 function inPolygon(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
 function pointDistance(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
 return {
  get inside(){return inside;},get prepared(){return prepared;},prepare:async()=>{if(loading){while(loading&&!disposed)await new Promise(resolve=>setTimeout(resolve,16));}else await load();},
  get active(){return inside&&isSelected()&&prepared&&!!model;},
   hideImmediately(){if(model){if(holograms)holograms.snap(model,false);else model.visible=false;}},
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
   previous=local.clone();
   // Prepare on the roof approach, hidden, before crossing either entrance.
   if(shouldPreload()&&(inside||(Math.hypot(local.x,local.z)<18&&local.y>0&&local.y<19)))load();
   if(inside&&isVisible()&&model&&prepared){if(holograms)holograms.show(model);else model.visible=true;}
   else unload();
  },
  surface(pos,feet){
   if(!inside||!isSelected()||!prepared||!data)return null;const x=pos.x-group.position.x,z=pos.z-group.position.z,f=feet-group.position.y;
   let best=null;
   for(const s of data.surfaces){if(Math.abs(f-s.y)<=.65&&inPolygon(x,z,s.polygon)&&(best===null||s.y>best))best=s.y;}
   return best===null?null:best+group.position.y;
  },
  checkCollision(next,current,radius){
   if(!inside||!isSelected()||!prepared||!data)return false;
   const steps=Math.max(1,Math.ceil(next.distanceTo(current)/.1));
   for(let i=1;i<=steps;i++){
    local.lerpVectors(current,next,i/steps).sub(group.position);const feet=local.y-2;
    for(const rail of data.rails){if(feet<rail.top&&local.y>rail.bottom+.15&&pointDistance(local.x,local.z,rail.a,rail.b)<radius+.035)return true;}
   }return false;
  },
  slideMovement(next,current,radius){
   if(!inside||!isSelected()||!prepared||!data)return;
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
  dispose(){if(disposed)return;disposed=true;inside=false;generation++;if(model){holograms?.forget(model);model.removeFromParent();release(model);}model=null;data=null;prepared=false;previous=null;}
 };
}

// Persistent transition materials and in-place fades: no geometry copies or exit uploads.
export function createInteriorHolograms({THREE,scene,random=Math.random}) {
 const records=new Map(),active=new Set();let disposed=false;
 const duration=.7,spread=.35;
 function effect(material,uniform,seed){
  if(!material||material.isShaderMaterial||material.isRawShaderMaterial)return material;
  const m=material.clone(),before=material.onBeforeCompile;
  m.onBeforeCompile=function(shader,renderer){
   before.call(this,shader,renderer);
   shader.uniforms.holoProgress=uniform;shader.uniforms.holoSeed={value:seed};
   shader.vertexShader='varying vec3 vHoloPosition;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHoloPosition = position;\n#ifdef USE_INSTANCING\nvHoloPosition = (instanceMatrix * vec4(position, 1.0)).xyz;\n#endif');
   shader.fragmentShader='varying vec3 vHoloPosition;\nuniform float holoProgress;\nuniform float holoSeed;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
    float holoNoise = 0.0;
    if (holoProgress < 0.999) {
      vec3 holoCell = floor(vHoloPosition * 9.0);
      holoNoise = fract(sin(dot(holoCell, vec3(12.9898,78.233,37.719)) + holoSeed) * 43758.5453);
      if (holoNoise > holoProgress) discard;
    }
   `);
   shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`float holoEdge = (1.0-step(0.14,abs(holoProgress-holoNoise))) * (1.0-step(0.999,holoProgress));
    float holoScan = 0.6 + 0.4*sin(vHoloPosition.y*110.0);
    gl_FragColor.rgb = mix(gl_FragColor.rgb,vec3(0.05,1.3,2.1),holoEdge*holoScan);
    #include <tonemapping_fragment>`);
  };
  m.customProgramCacheKey=()=> 'interior-hologram-v2';return m;
 }
 function register(root){
  if(records.has(root))return records.get(root);
  const record={root,entries:[],target:0};root.visible=false;
  root.traverse(mesh=>{
   if(!mesh.isMesh||!mesh.geometry||!mesh.material)return;
   const original=mesh.material,uniform={value:0};
   const originals=Array.isArray(original)?original:[original];
   const materials=originals.map(m=>effect(m,uniform,random()*1000));
   mesh.material=Array.isArray(original)?materials:materials[0];
   record.entries.push({mesh,original,materials,uniform,from:0,age:0,delay:0});
  });
  records.set(root,record);return record;
 }
 function target(root,value){
  if(disposed)return;const r=register(root);if(r.target===value)return;
  r.target=value;root.visible=true;
  for(const e of r.entries){e.from=e.uniform.value;e.age=0;e.delay=Number.isFinite(e.mesh.userData.holoDelay)?e.mesh.userData.holoDelay:random()*spread;}
  active.add(r);
 }
 function forget(root){
  const r=records.get(root);if(!r)return;active.delete(r);
  for(const e of r.entries){
   e.mesh.material=e.original;const originals=Array.isArray(e.original)?e.original:[e.original];
   for(const m of e.materials)if(!originals.includes(m))m.dispose();
  }
  records.delete(root);
 }
 return {
  register,show(root){target(root,1);},hide(root){target(root,0);},forget,
  snap(root,visible){if(disposed)return;const r=register(root),value=visible?1:0;r.target=value;for(const e of r.entries)e.uniform.value=value;root.visible=visible;active.delete(r);},
  isHidden(root){return !root.visible;},
  update(delta){
   if(disposed)return;const dt=Math.min(Math.max(delta,0),.1);
   for(const r of active){let done=true;
    for(const e of r.entries){e.age+=dt;const t=Math.min(1,Math.max(0,(e.age-e.delay)/duration));e.uniform.value=e.from+(r.target-e.from)*t;if(t<1)done=false;}
    if(done){r.root.visible=r.target===1;active.delete(r);}
   }
  },
  dispose(){if(disposed)return;disposed=true;for(const root of records.keys())forget(root);}
 };
}

// Spread texture and vertex-buffer uploads across approach frames, not the reveal.
export async function warmDomeInterior({THREE,renderer,camera,scene,root,cancelled=()=>false,frame}) {
 if(!renderer||!camera||!scene)return;
 const nextFrame=frame||(()=>new Promise(resolve=>(globalThis.requestAnimationFrame||((fn)=>setTimeout(fn,0)))(resolve)));
 const textures=new Set(),meshes=[];
 root.updateWorldMatrix(true,true);
 root.traverse(mesh=>{
  if((!mesh.isMesh&&!mesh.isLine&&!mesh.isSprite&&!mesh.isPoints)||!mesh.visible)return;meshes.push(mesh);
  for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material])for(const value of Object.values(m))if(value?.isTexture)textures.add(value);
 });
 let deadline=performance.now()+4;
 for(const texture of textures){if(performance.now()>=deadline){await nextFrame();deadline=performance.now()+4;}if(cancelled())return;renderer.initTexture(texture);}
 const stage=new THREE.Scene();stage.environment=scene.environment;stage.fog=scene.fog;
 scene.updateWorldMatrix(true,true);
 scene.traverseVisible(light=>{if(!light.isLight)return;const copy=light.clone(false);copy.castShadow=false;copy.matrixAutoUpdate=false;copy.matrix.copy(light.matrixWorld);stage.add(copy);});
 const copies=meshes.map(mesh=>{const copy=mesh.clone(false);copy.matrixAutoUpdate=false;copy.matrix.copy(mesh.matrixWorld);copy.frustumCulled=false;copy.visible=true;stage.add(copy);return copy;});
 if(cancelled())return;
 if(renderer.compileAsync)await renderer.compileAsync(stage,camera);else renderer.compile(stage,camera);
 copies.forEach(copy=>copy.visible=false);
 const target=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false});
 try {
  for(const copy of copies){
   if(performance.now()>=deadline){await nextFrame();deadline=performance.now()+4;}if(cancelled())return;
   const previous=renderer.getRenderTarget(),viewport=renderer.getViewport(new THREE.Vector4()),scissor=renderer.getScissor(new THREE.Vector4()),scissorTest=renderer.getScissorTest();
   try{copy.visible=true;renderer.setRenderTarget(target);renderer.setScissorTest(false);renderer.clear();renderer.render(stage,camera);}
   finally{copy.visible=false;renderer.setRenderTarget(previous);renderer.setViewport(viewport);renderer.setScissor(scissor);renderer.setScissorTest(scissorTest);}
  }
 } finally {target.dispose();stage.clear();}
 if(!cancelled()){
  if(renderer.compileAsync)await renderer.compileAsync(root,camera,scene);else renderer.compile(root,camera,scene);
 }
}
