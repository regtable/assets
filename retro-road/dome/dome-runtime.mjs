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
  const shellAsset=name=>new URL('./'+name,import.meta.url).href;
  let retryAt=0;
  function loadShell(){state='loading';return Promise.allSettled([
    new GLTFLoader().loadAsync(shellAsset('dome.glb')),
    fetch(shellAsset('collisions.json'),{signal:abort.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Dome collisions HTTP '+r.status);return r.json();})
  ]).then(results=>{
    const gltf=results[0].status==='fulfilled'?results[0].value:null;
    if(state==='disposed'){if(gltf)release(gltf.scene);return;}
    if(results.some(r=>r.status==='rejected')){if(gltf)release(gltf.scene);throw results.find(r=>r.status==='rejected').reason;}
    model=gltf.scene;
    const box=new THREE.Box3().setFromObject(model),center=box.getCenter(new THREE.Vector3()),scale=.8;
    const mount=model.userData.dotsShellMountOffset;
    const offset=Array.isArray(mount)&&mount.length===3&&mount.every(Number.isFinite)
      ?new THREE.Vector3(...mount):new THREE.Vector3(-center.x*scale,-box.min.y*scale,-center.z*scale);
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
function createWoodlandBarriers(rails) {
 const eps=1e-7,same=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<eps;
 const shapes=[];
 for(let i=0;i<rails.length;){
  const r=rails[i],path=[r],low=r.bottom<1;
  let j=i+1;
  while(low&&j<rails.length&&!same(path.at(-1).b,r.a)&&
    same(path.at(-1).b,rails[j].a)&&rails[j].bottom===r.bottom&&rails[j].top===r.top)path.push(rails[j++]);
  const closed=path.length>2&&same(path.at(-1).b,r.a);
  for(const lines of closed?[path]:path.map(line=>[line])){
   let minX=Infinity,minZ=Infinity,maxX=-Infinity,maxZ=-Infinity;
   const spans=lines.map(({a,b},k)=>{
    if(closed)b=lines[(k+1)%lines.length].a; // weld the exporter’s sub-ulp closing seam
    minX=Math.min(minX,a[0],b[0]);maxX=Math.max(maxX,a[0],b[0]);
    minZ=Math.min(minZ,a[1],b[1]);maxZ=Math.max(maxZ,a[1],b[1]);
    const dx=b[0]-a[0],dz=b[1]-a[1];
    return [a[0],a[1],dx,dz,1/(dx*dx+dz*dz||1)];
   });
   shapes.push({closed,spans,minX,maxX,minZ,maxZ,bottom:r.bottom,top:r.top});
  }
  i=j;
 }
 function depth(s,x,y,z,r){
  if(y-2>=s.top||y<=s.bottom+.15||x<s.minX-r||x>s.maxX+r||z<s.minZ-r||z>s.maxZ+r)return 0;
  let min=Infinity,inside=false;
  for(const [ax,az,dx,dz,inv] of s.spans){
   const px=x-ax,pz=z-az,t=Math.max(0,Math.min(1,(px*dx+pz*dz)*inv));
   min=Math.min(min,(px-t*dx)**2+(pz-t*dz)**2);
   if(s.closed&&(az>z)!==(az+dz>z)&&px<pz*dx/dz)inside=!inside;
  }
  return Math.max(0,r+(inside?1:-1)*Math.sqrt(min));
 }
 function probe(x,y,z,endY,reach,radius,near=shapes){
  const r=radius+.035,pad=reach+r,lo=Math.min(y,endY),hi=Math.max(y,endY);
  const tests=near.filter(s=>lo-2<s.top&&hi>s.bottom+.15&&x>=s.minX-pad&&x<=s.maxX+pad&&z>=s.minZ-pad&&z<=s.maxZ+pad);
  const before=tests.map(s=>depth(s,x,y,z,r)),sum=before.reduce((a,b)=>a+b,0);
  function change(nx,ny,nz,requireProgress){
   let cost=0,midCost=0;
   for(let i=0;i<tests.length;i++){
    const s=tests[i],b=before[i],d=depth(s,nx,ny,nz,r),m=depth(s,(x+nx)*.5,(y+ny)*.5,(z+nz)*.5,r);
    if((b<=eps&&(d>eps||m>eps))||m>Math.max(b,d)+eps)return Infinity;
    cost+=d;midCost+=m;
   }
   if(midCost>sum+eps||cost>sum+eps||(requireProgress&&sum>eps&&cost>=sum-eps))return Infinity;
   return cost;
  }
  return {change,sum};
 }
 function blocks(x,y,z,nx,ny,nz,radius){
  const dx=nx-x,dy=ny-y,dz=nz-z,count=Math.max(1,Math.ceil(Math.hypot(dx,dy,dz)/.045-1e-9));
  for(let i=0;i<count;i++){
   const x0=x+dx*i/count,y0=y+dy*i/count,z0=z+dz*i/count,y1=y+dy*(i+1)/count;
   const p=probe(x0,y0,z0,y1,Math.hypot(dx,dz)/count,radius);
   if(!Number.isFinite(p.change(x+dx*(i+1)/count,y1,z+dz*(i+1)/count,false)))return true;
  }
  return false;
 }
 function escapePocket(x,y,z,radius){
  // A narrow pocket may require walking along an already-overlapped buffer before
  // moving out. Search a bounded local grid; never acquire another blocker or cross
  // the solid face of a blocker the player is still outside of.
  const r=radius+.035,reach=1.25,grid=.06,pad=reach+r;
  const close=shapes.filter(s=>y-2<s.top&&y>s.bottom+.15&&x>=s.minX-pad&&x<=s.maxX+pad&&z>=s.minZ-pad&&z<=s.maxZ+pad);
  const initial=close.map(s=>depth(s,x,y,z,r));
  const legal=(px,pz)=>close.every((s,i)=>{
   const v=depth(s,px,y,pz,r),b=initial[i];
   return b<=eps?v<=eps:b<r-eps?v<r-eps:true;
  });
  const edge=(ax,az,bx,bz)=>legal(bx,bz)&&legal((ax+bx)*.5,(az+bz)*.5);
  const clear=(px,pz)=>close.every(s=>depth(s,px,y,pz,r)<=eps);
  const queue=[[0,0,-1]],seen=new Set(['0,0']);
  for(let k=0;k<queue.length&&k<900;k++){
   const [i,j]=queue[k],px=x+i*grid,pz=z+j*grid;
   if(k&&clear(px,pz)){
    const path=[];
    for(let p=k;p>0;p=queue[p][2])path.push([x+queue[p][0]*grid,z+queue[p][1]*grid]);
    return {path:path.reverse(),edge};
   }
   for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
    const dx=i+u,dz=j+v,key=dx+','+dz;
    if(seen.has(key)||Math.hypot(dx,dz)*grid>reach||!edge(px,pz,x+dx*grid,z+dz*grid))continue;
    seen.add(key);queue.push([dx,dz,k]);
   }
  }
  return null;
 }
 let recoveryPlan=null,failedPocket=null,recoveryRadius=NaN;
 function followPocket(plan,x,z,stride){
  const [tx,tz]=plan.path[0],d=Math.hypot(tx-x,tz-z);
  const t=Math.min(1,stride/Math.max(d,eps)),nx=x+(tx-x)*t,nz=z+(tz-z)*t;
  if(!plan.edge(x,z,nx,nz))return null;
  if(t===1)plan.path.shift();
  return [nx,nz];
 }
 let recoveryAngle=null,recoveryX=NaN,recoveryY=NaN,recoveryZ=NaN;
 const turns=Array.from({length:24},(_,i)=>i*2*Math.PI/24);
 function slide(x,y,z,nx,ny,nz,radius){
  const dx=nx-x,dy=ny-y,dz=nz-z,length=Math.hypot(dx,dz);
  if(length<eps)return [nx,nz,false]; // no synthetic horizontal motion without player input
  const count=Math.max(1,Math.ceil(Math.hypot(length,dy)/.045-1e-9)),stride=length/count,heading=Math.atan2(dz,dx);
  let px=x,pz=z;
  if(Math.hypot(x-recoveryX,y-recoveryY,z-recoveryZ)>eps||!Number.isFinite(recoveryX)||radius!==recoveryRadius){recoveryAngle=null;recoveryPlan=null;failedPocket=null;}
  for(let i=0;i<count;i++){
   const y0=y+dy*i/count,y1=y+dy*(i+1)/count,p=probe(px,y0,pz,y1,stride,radius);
   const wantedX=px+dx/count,wantedZ=pz+dz/count;
   if(p.sum<=eps){recoveryAngle=null;recoveryPlan=null;}
   if(Math.abs(y1-y0)>eps)recoveryPlan=null;
   if(recoveryPlan){
    const next=followPocket(recoveryPlan,px,pz,stride);
    if(!recoveryPlan.path.length||!next)recoveryPlan=null;
    if(next){[px,pz]=next;continue;}
   }
   if(recoveryAngle!==null){
    const hx=px+Math.cos(recoveryAngle)*stride,hz=pz+Math.sin(recoveryAngle)*stride;
    if(Number.isFinite(p.change(hx,y1,hz,true))){px=hx;pz=hz;continue;}
    recoveryAngle=null;
   }
   if(p.sum<=eps&&Number.isFinite(p.change(wantedX,y1,wantedZ,true))){px=wantedX;pz=wantedZ;continue;}
   let best=-Infinity,bx=px,bz=pz,chosen=null;
   const nearby=p.sum>eps?shapes.filter(s=>y0-2<s.top&&y0>s.bottom+.15&&px>=s.minX-2&&px<=s.maxX+2&&pz>=s.minZ-2&&pz<=s.maxZ+2):null;
   for(const scale of [1,.5]){
    for(const turn of turns){
     const forward=Math.cos(turn);
     if(p.sum<=eps&&forward<=eps)continue;
     const a=heading+turn,hx=px+Math.cos(a)*stride*scale,hz=pz+Math.sin(a)*stride*scale;
     const cost=p.change(hx,y1,hz,true);
     if(!Number.isFinite(cost))continue;
     let escape=Infinity;
     if(nearby&&scale===1){
      const ux=Math.cos(a),uz=Math.sin(a),reach=stride;let ex=hx,ez=hz;
      for(let k=0;k*reach<=1.71&&k<=86;k++){
       const q=probe(ex,y1,ez,y1,reach,radius,nearby);
       if(q.sum<=eps){escape=stride+k*reach;break;}
       const gx=ex+ux*reach,gz=ez+uz*reach;
       if(!Number.isFinite(q.change(gx,y1,gz,true)))break;
       ex=gx;ez=gz;
      }
     }
     const score=p.sum<=eps?forward*scale:Number.isFinite(escape)?4-escape+.0001*forward:(p.sum-cost)+.001*forward*stride*scale;
     if(score>best){best=score;bx=hx;bz=hz;chosen=Number.isFinite(escape)?a:null;}
    }
   }
   if(best===-Infinity){
    if(p.sum>eps&&Math.abs(y1-y0)<=eps){
     if(!failedPocket||Math.hypot(px-failedPocket[0],y0-failedPocket[1],pz-failedPocket[2])>eps){
      recoveryPlan=escapePocket(px,y0,pz,radius);
      if(!recoveryPlan)failedPocket=[px,y0,pz];
     }
     if(recoveryPlan){
      const next=followPocket(recoveryPlan,px,pz,stride);
      if(!recoveryPlan.path.length||!next)recoveryPlan=null;
      if(next){[px,pz]=next;continue;}
     }
    }
    // The unchanged horizontal point still needs a vertical clearance check.
    if(!Number.isFinite(p.change(px,y1,pz,false)))return [px,pz,false];
   }
   px=bx;pz=bz;recoveryAngle=chosen;
  }
  recoveryX=px;recoveryY=ny;recoveryZ=pz;recoveryRadius=radius;
  return [px,pz,true];
 }
 return {blocks,slide};
}

export function createDomeInterior({THREE,GLTFLoader,group,release,holograms,renderer,camera,scene,isSelected=()=>true,isVisible=isSelected,getDefinition=()=>null,shouldPreload=()=>true}) {
 const base='https://raw.githubusercontent.com/regtable/assets/main/retro-road/dome/';
 let inside=false,previous=null,model=null,data=null,loading=false,prepared=false,generation=0,disposed=false,retryAt=0;
 const local=new THREE.Vector3();
 let woodlandBarriers=null,checkedWoodlandMove=null;
 function unload(){if(model&&prepared){if(holograms)holograms.hide(model);else model.visible=false;}}
 async function load(){
  if(disposed||model||loading||Date.now()<retryAt)return;
  loading=true;const ticket=++generation;const definition=getDefinition()||{};
  const results=await Promise.allSettled([new GLTFLoader().loadAsync(new URL(definition.glb||'interior-one.glb',base).href),fetch(new URL(definition.collisions||'interior-one-collisions.json',base).href,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();})]);
  const gltf=results[0].status==='fulfilled'?results[0].value:null;
  if(disposed||ticket!==generation){if(gltf)release(gltf.scene);return;}
  if(results.some(r=>r.status==='rejected')){loading=false;if(gltf)release(gltf.scene);retryAt=Date.now()+5000;console.warn('Dome interior unavailable',results);return;}
  data=results[1].value;if(definition.id==='woodland'||(!definition.id&&!definition.glb&&!definition.collisions))woodlandBarriers=createWoodlandBarriers(data.rails);model=gltf.scene;model.name='Dome_Interior_'+(definition.id||'One');model.visible=false;group.add(model);holograms?.register(model);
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
   if(woodlandBarriers){
    const p=group.position,w=checkedWoodlandMove;
    checkedWoodlandMove=null;
    // The host immediately checks the exact endpoint produced by slideMovement.
    // Do not reject a validated bent path by testing its untraveled straight chord.
    if(w&&w[0]===next&&w[1]===current.x&&w[2]===current.y&&w[3]===current.z&&
      w[4]===next.x&&w[5]===next.y&&w[6]===next.z&&w[7]===radius&&
      w[8]===p.x&&w[9]===p.y&&w[10]===p.z)return false;
    return woodlandBarriers.blocks(current.x-p.x,current.y-p.y,current.z-p.z,next.x-p.x,next.y-p.y,next.z-p.z,radius);
   }
   const steps=Math.max(1,Math.ceil(next.distanceTo(current)/.1));
   for(let i=1;i<=steps;i++){
    local.lerpVectors(current,next,i/steps).sub(group.position);const feet=local.y-2;
    for(const rail of data.rails){if(feet<rail.top&&local.y>rail.bottom+.15&&pointDistance(local.x,local.z,rail.a,rail.b)<radius+.035)return true;}
   }return false;
  },
  slideMovement(next,current,radius){
   if(!inside||!isSelected()||!prepared||!data)return;
   if(woodlandBarriers){
    checkedWoodlandMove=null;
    const p=group.position;
    const [x,z,verified]=woodlandBarriers.slide(current.x-p.x,current.y-p.y,current.z-p.z,next.x-p.x,next.y-p.y,next.z-p.z,radius);
    next.x=x+p.x;next.z=z+p.z;
    if(verified)checkedWoodlandMove=[next,current.x,current.y,current.z,next.x,next.y,next.z,radius,p.x,p.y,p.z];
    return;
   }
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
  dispose(){if(disposed)return;disposed=true;inside=false;generation++;if(model){holograms?.forget(model);model.removeFromParent();release(model);}model=null;data=null;woodlandBarriers=null;checkedWoodlandMove=null;prepared=false;previous=null;}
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
