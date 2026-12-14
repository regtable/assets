import {makeBalloonFlight,smooth,clamp} from './flight.mjs';
import {makeEffects} from './effects.mjs';
import {addBasketHardware} from './basket-hardware.mjs';

export async function createBalloon({THREE,GLTFLoader,scene,assetBase,options={},onEvent=()=>{}}){
 const flight=makeBalloonFlight(options),loader=new GLTFLoader(),gltf=await loader.loadAsync(assetBase+'balloon.glb');
 const root=gltf.scene;scene.add(root);root.name='HotAirBalloon';
 let disposed=false,age=0;const envelopes=[],materials=new Set(),allResources=new Set(),burnUniform={value:0};
 const effects=makeEffects(THREE,scene,{mobile:options.mobile});
 root.traverse(o=>{
  if(o.geometry)allResources.add(o.geometry);
  if(o.material){allResources.add(o.material);o.material=o.material.clone();materials.add(o.material);if(o.material.map)allResources.add(o.material.map);}
  if(/^Envelope_(Gore|Tape)_/.test(o.name)){
   envelopes.push(o);o.material.side=THREE.DoubleSide;
   o.material.onBeforeCompile=shader=>{shader.uniforms.uBurn=burnUniform;shader.vertexShader='varying vec3 vFabric;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFabric=position;');shader.fragmentShader='uniform float uBurn;varying vec3 vFabric;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
float grain=fract(sin(dot(floor(vFabric*7.),vec3(12.9898,78.233,37.719)))*43758.5453);
if(uBurn>.01 && grain<uBurn*.88)discard;
`).replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(1.,.12,uBurn);');};
  }
 });
 const wheel=addBasketHardware(THREE,root,allResources);
 const glow=new THREE.PointLight(0xffa83d,0,14,2);root.add(glow);glow.position.set(0,3.4,0);
 const v=new THREE.Vector3();
 function place(){const p=flight.pose;root.position.set(p.x,p.y,p.z);root.rotation.set(p.pitch,p.yaw,p.roll,'YXZ');}
 // Place the fully inflated GLB immediately, before the first host frame.
 for(const o of envelopes)o.morphTargetInfluences?.fill(0);
 place();
 return {
  flight,root,
  get state(){return flight.state;},
  board:position=>flight.board(position),launch:()=>flight.launch(),parachute:()=>flight.parachute(),ignite:()=>flight.ignite(),truckArrived:()=>flight.truckArrived(),reset:()=>flight.reset({clearParachute:true}),
  update(dt,{input={},hose=null}={}){
   if(disposed)return;dt=Math.min(.1,Math.max(0,dt));flight.update(dt,input);age+=dt;
   for(const e of flight.drainEvents()){if(e.type==='parked')effects.clear();onEvent(e);}
   const s=flight.state,p=flight.pose;place();
   const wrecked=['wreck','extinguishing','resetting'].includes(s.phase),burning=['burning','wreck','extinguishing'].includes(s.phase);
   burnUniform.value=s.phase==='burning'?Math.min(.96,s.burn):0;
   const fade=s.phase==='resetting'?1-smooth(s.phaseTime/flight.durations.reset):1;
   root.visible=fade>.01;
   for(const o of envelopes)o.visible=!wrecked;
   for(const material of materials){material.transparent=fade<1;material.opacity=fade;}
   for(const resource of allResources)if(resource.isMaterial){resource.transparent=fade<1;resource.opacity=fade;}
   const burnerOn=s.burner>0;
   wheel.rotation.z=-s.burner*.48;
   glow.intensity=s.burner*(9+Math.sin(age*39)*1.4);
   const burner=burnerOn?root.localToWorld(v.set(0,3.05,-.0516)).clone():null;
   const firePosition=burning?{x:p.x,y:p.y+(s.phase==='burning'?10:0),z:p.z,radius:s.phase==='burning'?5.7:3,height:s.phase==='burning'?6:0}:null;
   const heat=burning?(s.phase==='extinguishing'?1-smooth(s.phaseTime/flight.durations.extinguish):.85):0;
   effects.update(dt,{time:age,burner,firePosition,heat,hose});
  },
  dispose(){if(disposed)return;disposed=true;flight.dispose();effects.dispose();scene.remove(root);for(const r of allResources)r.dispose();for(const m of materials)m.dispose();glow.dispose?.();}
 };
}

// Test-lab responder. Production integration can supply its own incident adapter.
export async function createBalloonResponder({THREE,GLTFLoader,scene,assetBase,onArrive=()=>{},onHome=()=>{}}){
 const {scene:model}=await new GLTFLoader().loadAsync(assetBase+'pump.glb');scene.add(model);const home=new THREE.Vector3(-24,0,-13.5);model.position.copy(home);
 const beacons=[],wheels=[];model.traverse(o=>{if(/^Beacon_/.test(o.name)&&o.material){o.material=o.material.clone();beacons.push(o);}if(/^Wheel_/.test(o.name))wheels.push(o);});
 let phase='idle',path=[],point=0,target=null,age=0,disposed=false;
 function incidentRoute(t){
  const choices=[{x:-7,z:clamp(t.z,-82,42)},{x:clamp(t.x,-87,45),z:-32.5},{x:clamp(t.x,-87,45),z:46}];choices.sort((a,b)=>Math.hypot(t.x-a.x,t.z-a.z)-Math.hypot(t.x-b.x,t.z-b.z));const stop=choices[0];
  const nodes=[{x:-24,z:-32.5}];if(stop.z===-32.5)nodes.push(stop);else nodes.push({x:-7,z:-32.5},{x:-7,z:stop.z},stop);return nodes;
 }
 return {
  model,get phase(){return phase;},get target(){return target;},
  dispatch(t){if(disposed||phase!=='idle')return false;target={...t};path=incidentRoute(t);point=0;phase='responding';return true;},
  release(){if(phase!=='spraying')return;path=incidentRoute(target).reverse();path.push({x:home.x,z:home.z});point=0;phase='returning';},
  get hose(){return phase==='spraying'?{from:{x:model.position.x,y:3,z:model.position.z},to:{x:target.x,y:target.y+1,z:target.z}}:null;},
  update(dt){
   if(disposed)return;dt=Math.min(.1,Math.max(0,dt));age+=dt;
   if(['responding','returning'].includes(phase)){
    let budget=dt*6;while(budget>0&&point<path.length){const t=path[point],dx=t.x-model.position.x,dz=t.z-model.position.z,d=Math.hypot(dx,dz),step=Math.min(d,budget);if(d>.001){model.position.x+=dx/d*step;model.position.z+=dz/d*step;const targetYaw=Math.atan2(-dx,-dz);let diff=targetYaw-model.rotation.y;diff=Math.atan2(Math.sin(diff),Math.cos(diff));model.rotation.y+=clamp(diff,-dt*2.8,dt*2.8);wheels.forEach(w=>w.rotation.x-=step/.45);}budget-=step;if(d<=step+.001)point++;}
    if(point>=path.length){if(phase==='responding'){phase='spraying';onArrive();}else{phase='idle';target=null;model.position.copy(home);model.rotation.y=0;onHome();}}
   }
   beacons.forEach((b,i)=>{if(b.material.emissive){b.material.emissive.setHex(0x197aff);b.material.emissiveIntensity=phase!=='idle'&&(Math.floor(age*7)+i)%2?4:0;}});
  },
  reset(){phase='idle';target=null;path=[];model.position.copy(home);model.rotation.y=0;},
  dispose(){if(disposed)return;disposed=true;scene.remove(model);const resources=new Set();model.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of [].concat(o.material||[])){resources.add(m);for(const v of Object.values(m))if(v?.isTexture)resources.add(v);}});resources.forEach(r=>r.dispose());}
 };
}
