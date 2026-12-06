import {createBalloon} from './balloon.mjs';
import {clamp} from './flight.mjs';
// Safe rectangles on existing solid roof decks; no pool, bridge, courtyard or lift opening.
const roofs=[{id:'hotel',x:-84,z:-71,w:9,d:9,h:12.02},{id:'police',x:-79,z:-27,w:17,d:11,h:12.02},{id:'disco',x:-20,z:-65,w:18,d:18,h:12.02},{id:'music-shop',x:-25,z:30,w:10,d:8,h:12.02}];
export async function createTownBalloon({THREE,GLTFLoader,scene,container,assetBase,isBlocked=()=>false,roofSurface=()=>null}){
 const autoLaunchDelay=300;
 let disposed=false,balloon=null,idle=0,lastPlayer=new THREE.Vector3(-44,2,16),lastHose=null,lastHoseTime=-Infinity,time=0,nextRequest=0,incidentId='',landedFloor=null,landedPosition=null;
 const root=new THREE.Group();root.name='BalloonLaunchFurniture';scene.add(root);const resources=new Set(),meshes=[];
 const floorAt=(x,z)=>Math.max(0,roofSurface(x,z,1000)||0);
 const send=(type,detail)=>window.dispatchEvent(new CustomEvent(type,{detail}));
 const view=container||document;
 let firstTap=null,press=null;
 function pointerDown(e){
  if(!balloon?.state.rider || isBlocked() || e.button!==0 || !e.isPrimary || e.target.tagName!=='CANVAS'){
   firstTap=null;press=null;return;
  }
  press={id:e.pointerId,x:e.clientX,y:e.clientY};
 }
 function pointerUp(e){
  const start=press;press=null;
  if(!start||start.id!==e.pointerId||!balloon?.state.rider||isBlocked()||Math.hypot(e.clientX-start.x,e.clientY-start.y)>16){firstTap=null;return;}
  const now=performance.now();
  if(firstTap && firstTap.kind===e.pointerType && now-firstTap.time<=400 && Math.hypot(e.clientX-firstTap.x,e.clientY-firstTap.y)<=24){
   firstTap=null;balloon.parachute();
  }else firstTap={time:now,x:e.clientX,y:e.clientY,kind:e.pointerType};
 }
 function cancelTap(){press=null;firstTap=null;}
 view.addEventListener('pointerdown',pointerDown,true);
 view.addEventListener('pointerup',pointerUp,true);
 view.addEventListener('pointercancel',cancelTap,true);
 function removeRideControls(){
  view.removeEventListener('pointerdown',pointerDown,true);
  view.removeEventListener('pointerup',pointerUp,true);
  view.removeEventListener('pointercancel',cancelTap,true);
 }
 function board(){
  if(!isBlocked()&&balloon?.board(lastPlayer)){landedFloor=null;cancelTap();balloon.launch();}
 }
 const onStatus=e=>{if(e.detail?.id!==incidentId)return;if(['arrived','spraying'].includes(e.detail.phase))balloon?.truckArrived();if(e.detail.hose){lastHose=e.detail.hose;lastHoseTime=time;}};window.addEventListener('balloon-fire-status',onStatus);
 // A readable world sign, and simple wheel-driven inflation fan, remain at the launch point.
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=384;const ctx=canvas.getContext('2d');ctx.fillStyle='#20180d';ctx.fillRect(0,0,768,384);ctx.strokeStyle='#d5b770';ctx.lineWidth=12;ctx.strokeRect(8,8,752,368);ctx.textAlign='center';ctx.fillStyle='#f8e0a6';ctx.font='bold 56px sans-serif';ctx.fillText('COPPER SKY TOURS',384,90);ctx.font='32px sans-serif';ctx.fillText('Click or tap the balloon to board',384,160);ctx.fillText('Double-click or double-tap to parachute',384,220);ctx.fillText('Rooftop departures · 5 minute interval',384,292);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;const signMat=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}),signGeo=new THREE.PlaneGeometry(2.6,1.3),sign=new THREE.Mesh(signGeo,signMat);sign.position.set(-89,14,-73);sign.rotation.y=Math.PI/2;root.add(sign);resources.add(texture);resources.add(signMat);resources.add(signGeo);
 const steel=new THREE.MeshStandardMaterial({color:0x243037,metalness:.6,roughness:.4});resources.add(steel);
 const fan=new THREE.Group();fan.position.set(-86,12.62,-69.8);root.add(fan);const ringGeo=new THREE.TorusGeometry(.5,.055,6,24),ring=new THREE.Mesh(ringGeo,steel);fan.add(ring);resources.add(ringGeo);const bladeGeo=new THREE.BoxGeometry(.12,.8,.04);resources.add(bladeGeo);const rotor=new THREE.Group();fan.add(rotor);for(let i=0;i<4;i++){const blade=new THREE.Mesh(bladeGeo,steel);blade.rotation.z=i*Math.PI/4;rotor.add(blade);}
 function event(e){
  if(e.type==='dispatch'){incidentId='balloon-'+Date.now()+'-'+e.sequence;nextRequest=0;}
  if(e.type==='fire-out'){send('balloon-fire-release',{id:incidentId});lastHose=null;}
  if(e.type==='collapsed'){idle=0;lastHose=null;}
  if(e.type==='landed'){landedPosition={...e.position};landedFloor=e.position.y-2;}
 }
 try{balloon=await createBalloon({THREE,GLTFLoader,scene,assetBase,onEvent:event,options:{launch:{x:-86,y:12.03,z:-72},center:{x:-33,z:-20},radii:{x:52,z:51},cruiseHeight:42,verticalFirst:true,eyeHeight:2,bounds:{minX:-91.4,maxX:25.4,minZ:-78.4,maxZ:38.4},roofs,unmannedFlightSeconds:116,minFireInterval:900,unmannedFireChance:.10,riderFireChancePerLap:.025,selectLanding(random){const r=roofs[Math.floor(random()*roofs.length)];return {x:r.id==='hotel'?-86:r.x,y:r.h+.01,z:r.id==='hotel'?-72:r.z,roof:r.id};},surfaceAt:floorAt,mobile:matchMedia('(pointer:coarse)').matches,selectCrash(random){if(random()<.6){const r=roofs[Math.floor(random()*roofs.length)];return {x:r.x+(random()-.5)*r.w*.5,y:r.h,z:r.z+(random()-.5)*r.d*.5,roof:r.id};}return {x:-44+(random()-.5)*2,y:0,z:-68+random()*97,roof:null};}}});}
 catch(e){removeRideControls();window.removeEventListener('balloon-fire-status',onStatus);scene.remove(root);resources.forEach(r=>r.dispose());throw e;}
 const chute=new THREE.Group();scene.add(chute);const canopyGeo=new THREE.SphereGeometry(2.6,24,10,0,Math.PI*2,0,Math.PI/2),canopyMat=new THREE.MeshStandardMaterial({color:0xd58342,side:THREE.DoubleSide,roughness:.7}),canopy=new THREE.Mesh(canopyGeo,canopyMat);canopy.position.y=3;chute.add(canopy);resources.add(canopyGeo);resources.add(canopyMat);
 const cord=[];for(let i=0;i<12;i++){const a=i*Math.PI/6;cord.push(new THREE.Vector3(Math.cos(a)*2.5,3,Math.sin(a)*2.5),new THREE.Vector3(0,-.8,0));}const cg=new THREE.BufferGeometry().setFromPoints(cord),cm=new THREE.LineBasicMaterial({color:0xf3e8cd});chute.add(new THREE.LineSegments(cg,cm));resources.add(cg);resources.add(cm);chute.visible=false;
 return {
  get state(){return balloon.state;},
  update(dt,player,{controls={},yaw=0}={}){
   if(disposed)return false;lastPlayer.copy(player);const s0=balloon.state;
   if(isBlocked()){return !!(s0.rider||(s0.parachute&&!s0.parachute.landed));}
   time+=Math.min(.1,dt);const forward=Number(controls.forward)-Number(controls.backward),side=Number(controls.right)-Number(controls.left),input={x:-Math.sin(yaw)*forward+Math.cos(yaw)*side,z:-Math.cos(yaw)*forward-Math.sin(yaw)*side};
   balloon.update(dt,{input,hose:time-lastHoseTime<.5?lastHose:null});const s=balloon.state,p=balloon.flight.pose;
   if(['collapsed','parked'].includes(s.phase)){idle+=Math.min(.1,dt);if(idle>=autoLaunchDelay)balloon.launch();}else idle=0;
   if(s.phase==='wreck'&&time>=nextRequest){send('balloon-fire-request',{id:incidentId,target:s.crash});nextRequest=time+3;}
   if(s.phase==='inflating')rotor.rotation.z+=dt*32;
   let owned=false;
   if(s.rider){player.set(p.x,p.y+2,p.z);owned=true;}
   else if(s.parachute&&!s.parachute.landed){player.set(s.parachute.x,s.parachute.y,s.parachute.z);owned=true;}
   else if(landedPosition){player.set(landedPosition.x,landedPosition.y,landedPosition.z);landedPosition=null;owned=true;}
   chute.visible=!!s.parachute&&!s.parachute.landed;if(chute.visible){chute.position.set(s.parachute.x,s.parachute.y,s.parachute.z);chute.scale.setScalar(Math.max(.01,clamp((s.parachute.age-.25)/.8)));}
   return owned;
  },
  handleClick(object){let o=object;while(o){if(o===balloon.root){board();return true;}o=o.parent;}return false;},
  surface(pos,feet){if(landedFloor!==null){const f=floorAt(pos.x,pos.z);if(Math.abs(feet-f)<.5){landedFloor=f;return f;}landedFloor=null;}return null;},
  checkCollision(candidate,current,r=.35){const s=balloon.state;if(s.rider||!['collapsed','inflating','parked','wreck','extinguishing'].includes(s.phase))return false;const p=balloon.flight.pose;return candidate.y>p.y-.1&&candidate.y<p.y+3.8&&Math.abs(candidate.x-p.x)<1.45+r&&Math.abs(candidate.z-p.z)<1.45+r;},
  dispose(){if(disposed)return;disposed=true;send('balloon-fire-release',{id:incidentId});removeRideControls();window.removeEventListener('balloon-fire-status',onStatus);balloon.dispose();scene.remove(root);scene.remove(chute);resources.forEach(r=>r.dispose());}
 };
}
