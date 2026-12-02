import {createSparkRobot} from './spark-robot.mjs';
export function createSparkSystem({THREE,GLTFLoader,scene,camera,onPianoToggle=()=>{}}){
 const loader=new GLTFLoader(),radius=.27,speed=.58;
 const shop=p=>p.x>-83&&p.x<-73&&p.z>-80&&p.z<-70;
 // Surveyed paved areas only. No asphalt road is included.
 const paved=[[-83,-53,-70,-48],[-53,-35,-80,-38],[-53,-48.28,-38,-11.06],[-53,-48.28,-2.94,39.5],[-39.72,-35,-24.72,39.5],[-39.72,26.5,-24.72,-20],[-53,26.5,-38,-33.28],[-5,26.5,-80,-38],[-35,26.5,-20,39.5]];
 const onPath=(x,z)=>shop({x,z})||paved.some(([a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d);
 const pianoBounds=new THREE.Box3(new THREE.Vector3(-74.70,0,-77.42),new THREE.Vector3(-73.15,2,-70.99));let pianoRoot=null;
 const allowed=p=>!(p.x+radius>=pianoBounds.min.x&&p.x-radius<=pianoBounds.max.x&&p.z+radius>=pianoBounds.min.z&&p.z-radius<=pianoBounds.max.z)&&[-radius,0,radius].every(dx=>[-radius,0,radius].every(dz=>onPath(p.x+dx,p.z+dz)));
 let robot=null,display=null,displayPending=false,displayToken=0,carried=false,outside=false,disposed=false,collision=()=>true,time=0,target=null,turn=0;
 let displayRetry=0;
 const pos=new THREE.Vector3(-78,.005,-74),velocity=new THREE.Vector3(),forward=new THREE.Vector3(),test=new THREE.Vector3(),current=new THREE.Vector3();
 const hud=document.createElement('div');hud.style.cssText='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);z-index:85;color:#ffe2a0;background:#17110ddd;padding:8px 14px;border-radius:10px;pointer-events:none;font:14px sans-serif;display:none';hud.textContent='Carrying Spark · click/tap to place on clear floor';document.body.append(hud);
 function release(root){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());root.removeFromParent();}
 function loadDisplay(){display=createSparkRobot(THREE,{pedestal:true,scale:.47,interactionInterval:20});display.group.position.set(-82.45,1.205,-77.79);display.group.rotation.y=Math.PI/2;display.group.name='Spark | counter display';scene.add(display.group);}
 function removeDisplay(){if(display){display.dispose();display=null;}}
 function spawn(){robot=createSparkRobot(THREE,{pedestal:false,scale:.65,interactionInterval:20});robot.group.name='Spark | roaming robot';robot.group.userData.sparkRoamer=true;robot.group.position.copy(pos);scene.add(robot.group);}
 function clearAt(p,from=pos){const steps=Math.max(1,Math.ceil(p.distanceTo(from)/.1));current.set(from.x,2,from.z);for(let i=1;i<=steps;i++){test.lerpVectors(from,p,i/steps);if(!allowed(test))return false;test.y=2;if(collision(test,current,radius))return false;current.copy(test);}return true;}
 function chooseTarget(){for(let i=0;i<32;i++){const a=Math.random()*Math.PI*2,r=2+Math.random()*5,p=pos.clone().add(new THREE.Vector3(Math.sin(a)*r,0,Math.cos(a)*r));if(clearAt(p)){target=p;return;}}target=null;}
 function move(dt){if(!target||target.distanceTo(pos)<.3||time>turn){chooseTarget();turn=time+6+Math.random()*8;}let moving=false;if(target){const desired=target.clone().sub(pos).setY(0).normalize().multiplyScalar(speed);velocity.lerp(desired,Math.min(1,dt*3));for(const angle of [0,.6,-.6,1.2,-1.2]){const step=velocity.clone().applyAxisAngle(new THREE.Vector3(0,1,0),angle).multiplyScalar(dt),next=pos.clone().add(step);if(clearAt(next)){pos.copy(next);moving=true;robot.group.rotation.y=Math.atan2(step.x,step.z);break;}}if(!moving){velocity.set(0,0,0);target=null;}}robot.group.position.copy(pos);robot.setWalking(moving);robot.update(dt);outside=!shop(pos);}
 function drop(){camera.getWorldDirection(forward);forward.y=0;if(forward.lengthSq()<.001)forward.set(0,0,-1);forward.normalize();for(const distance of [1.1,.85,1.4]){const p=camera.position.clone().addScaledVector(forward,distance);p.y=.005;const from=camera.position.clone();from.y=.005;if(camera.position.y>3||camera.position.y<1.8||!clearAt(p,from))continue;pos.copy(p);robot.group.position.copy(pos);carried=false;outside=!shop(pos);hud.style.display='none';target=null;return true;}hud.textContent='No clear floor here · move to an open spot and click/tap';return true;}
 return {
  setCollision(fn){collision=fn;if(!pianoRoot?.parent){const root=scene.getObjectByName('floor-piano.glb');if(root){pianoRoot=root;pianoBounds.setFromObject(root);}}},
  handleClick(object){if(carried)return drop();for(let n=object;n;n=n.parent)if(n.userData?.sparkRoamer){if(camera.position.distanceTo(robot.group.position)<3){carried=true;robot.setWalking(false);hud.textContent='Carrying Spark · click/tap to place on clear floor';hud.style.display='block';return true;}return false;}return false;},
  update(delta,shopLoaded){if(disposed)return;const dt=Math.min(.05,Math.max(0,delta));time+=dt;if(shopLoaded){if(!display&&!displayPending&&time>=displayRetry)void loadDisplay();if(!robot){pos.set(-78,.005,-74);outside=false;spawn();}}else{if(display||displayPending)removeDisplay();if(robot&&!outside&&!carried){robot.dispose();robot=null;target=null;}}display?.update(dt);if(!robot)return;if(carried){camera.getWorldDirection(forward);robot.group.position.copy(camera.position).addScaledVector(forward,.9);robot.group.position.y-=.8;robot.group.rotation.y=Math.atan2(-forward.x,-forward.z);robot.update(dt);}else move(dt);},
  dispose(){if(disposed)return;disposed=true;removeDisplay();robot?.dispose();robot=null;hud.remove();},
  get carried(){return carried;}
 };
}
