import {createSparkRobot} from './spark-robot/spark-robot.mjs';
import {CHOPSTICKS_EVENTS as score,CHOPSTICKS_BPM,CHOPSTICKS_DURATION} from './chopsticks-score.mjs';
export function createRobotPianoDuet({THREE,group,piano,keys}){
 let robots=[],phase='idle',disposed=false,token=0,start=0,cursor=0,stageTime=0,paths=[[],[]];
 const homes=[new THREE.Vector3(-74.25,.065,-71.09),new THREE.Vector3(-74.25,.065,-71.27)],seconds=60/CHOPSTICKS_BPM;
 const held=new Map(),laneTargets=[null,null],laneFrom=[null,null],laneAt=[0,0];
 function visualNote(note,lane){let n=note;const lo=lane===0?48:60,hi=lane===0?60:72;while(n<lo)n+=12;while(n>hi)n-=12;return n;}
 function target(note,lane){const n=visualNote(note,lane),key=keys.find(k=>k.note===n)||keys[0];if(!key)return homes[lane].clone();const v=key.box.getCenter(new THREE.Vector3());v.y=key.box.max.y+.006;return v;}
 function remove(){robots.forEach(r=>r.dispose());robots=[];held.clear();phase='idle';}
 function aisle(lane,z){return new THREE.Vector3(-74.87-lane*.18,.005,z);}
 function walk(dt){let complete=true;robots.forEach((r,lane)=>{let budget=.7*dt;while(paths[lane].length&&budget>0){const next=paths[lane][0],delta=next.clone().sub(r.group.position),distance=delta.length();if(distance<.0001){paths[lane].shift();continue;}const step=Math.min(distance,budget);r.group.rotation.y=Math.atan2(delta.x,delta.z);r.group.position.addScaledVector(delta,step/distance);budget-=step;if(step>=distance-.00001)paths[lane].shift();}r.setWalking(paths[lane].length>0);r.update(dt);if(paths[lane].length)complete=false;});return complete;}
 function stop(){token++;piano.stop();held.clear();if(robots.length&&phase!=='return'){phase='return';stageTime=0;paths=robots.map((r,lane)=>[aisle(lane,r.group.position.z),aisle(lane,homes[lane].z),homes[lane].clone()]);}else if(!robots.length)phase='idle';}
 function toggle(){if(disposed)return;if(phase!=='idle'){stop();return;}phase='unlock';const request=++token;void piano.unlock().then(ok=>{if(disposed||request!==token)return;if(!ok){phase='idle';return;}if(!keys.length){phase='idle';return;}robots=[0,1].map(lane=>{const r=createSparkRobot(THREE,{pedestal:false,scale:.23,interactionInterval:9999});r.group.name='Spark | piano performer '+(lane+1);r.group.position.copy(homes[lane]);r.setWalking(true);group.add(r.group);return r;});for(let lane=0;lane<2;lane++){const first=score.find(e=>e.lane===lane);laneTargets[lane]=target(first.notes[0],lane);paths[lane]=[aisle(lane,homes[lane].z),aisle(lane,laneTargets[lane].z),laneTargets[lane].clone()];laneAt[lane]=null;}phase='entrance';stageTime=0;cursor=0;});}
 function update(dt){if(disposed||phase==='idle'||phase==='unlock')return;stageTime+=dt;let t=piano.now-start;
  if(phase==='entrance'){if(walk(dt)){phase='playing';stageTime=0;start=piano.now;t=0;robots.forEach(r=>r.setWalking(true));}}
  if(phase==='playing'){
   while(cursor<score.length&&score[cursor].beat*seconds<=t+.12){const event=score[cursor++],when=event.beat*seconds;if(when<t-.2)continue;piano.playNotes(event.notes,Math.max(0,when-t));}
   // Draw/step only when the audio clock reaches each event, not at look-ahead time.
   for(let lane=0;lane<2;lane++){let latest=null;for(const e of score){if(e.beat*seconds>t)break;if(e.lane===lane)latest=e;}if(latest&&laneAt[lane]!==latest){laneAt[lane]=latest;laneFrom[lane]=robots[lane].group.position.clone();laneTargets[lane]=target(latest.notes[latest.notes.length-1],lane);for(const n of latest.notes)held.set(visualNote(n,lane),latest.beat*seconds+Math.min(latest.duration*seconds,.24));}const at=latest?latest.beat*seconds:0,a=Math.min(1,Math.max(0,(t-at)/.16));const r=robots[lane];if(laneFrom[lane])r.group.position.lerpVectors(laneFrom[lane],laneTargets[lane],a);r.group.position.y=laneTargets[lane].y+Math.sin(a*Math.PI)*.12;r.group.rotation.y=lane===0?Math.PI/2:-Math.PI/2;r.update(dt);}
   if(t>=CHOPSTICKS_DURATION+.9)stop();
  }
  if(phase==='return'){if(walk(dt))remove();}
 }
 return {toggle,stop,update,keyDown(note){return phase==='playing'&&(held.get(note)??-1)>piano.now-start;},get playing(){return phase!=='idle';},dispose(){disposed=true;token++;piano.stop();remove();}};
}
