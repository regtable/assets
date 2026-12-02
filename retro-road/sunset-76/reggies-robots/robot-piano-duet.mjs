import {createSparkRobot} from './spark-robot/spark-robot.mjs';
import {CHOPSTICKS_EVENTS as score,CHOPSTICKS_BPM,CHOPSTICKS_DURATION} from './chopsticks-score.mjs';
export function createRobotPianoDuet({THREE,group,piano,keys}){
 let robots=[],phase='idle',disposed=false,token=0,start=0,cursor=0,stageTime=0;
 const homes=[new THREE.Vector3(-82.4,1.88,-77.9),new THREE.Vector3(-82.4,1.88,-77.6)],seconds=60/CHOPSTICKS_BPM;
 const held=new Map(),laneTargets=[null,null],laneFrom=[null,null],laneAt=[0,0];
 function visualNote(note,lane){let n=note;const lo=lane===0?48:60,hi=lane===0?60:72;while(n<lo)n+=12;while(n>hi)n-=12;return n;}
 function target(note,lane){const n=visualNote(note,lane),key=keys.find(k=>k.note===n)||keys[0];if(!key)return homes[lane].clone();const v=key.box.getCenter(new THREE.Vector3());v.y=key.box.max.y+.006;return v;}
 function remove(){robots.forEach(r=>r.dispose());robots=[];held.clear();phase='idle';}
 function stop(){token++;piano.stop();held.clear();if(robots.length&&phase!=='return'){phase='return';stageTime=0;laneFrom[0]=robots[0].group.position.clone();laneFrom[1]=robots[1].group.position.clone();}else if(!robots.length)phase='idle';}
 function toggle(){if(disposed)return;if(phase!=='idle'){stop();return;}phase='unlock';const request=++token;void piano.unlock().then(ok=>{if(disposed||request!==token)return;if(!ok){phase='idle';return;}if(!keys.length){phase='idle';return;}robots=[0,1].map(lane=>{const r=createSparkRobot(THREE,{pedestal:false,scale:.23,interactionInterval:9999});r.group.name='Spark | piano performer '+(lane+1);r.group.position.copy(homes[lane]);r.setWalking(true);group.add(r.group);return r;});for(let lane=0;lane<2;lane++){const first=score.find(e=>e.lane===lane);laneTargets[lane]=target(first.notes[0],lane);}phase='entrance';stageTime=0;cursor=0;start=piano.now+1.6;});}
 function update(dt){if(disposed||phase==='idle'||phase==='unlock')return;stageTime+=dt;const t=piano.now-start;
  if(phase==='entrance'){const a=Math.min(1,stageTime/1.6),smooth=a*a*(3-2*a);robots.forEach((r,lane)=>{r.group.position.lerpVectors(homes[lane],laneTargets[lane],smooth);r.group.position.y+=Math.sin(a*Math.PI)*.8;r.update(dt);});if(a>=1){phase='playing';stageTime=0;}}
  if(phase==='playing'){
   while(cursor<score.length&&score[cursor].beat*seconds<=t+.12){const event=score[cursor++],when=event.beat*seconds;if(when<t-.2)continue;piano.playNotes(event.notes,Math.max(0,when-t));}
   // Draw/step only when the audio clock reaches each event, not at look-ahead time.
   for(let lane=0;lane<2;lane++){let latest=null;for(const e of score){if(e.beat*seconds>t)break;if(e.lane===lane)latest=e;}if(latest&&laneAt[lane]!==latest){laneAt[lane]=latest;laneFrom[lane]=robots[lane].group.position.clone();laneTargets[lane]=target(latest.notes[latest.notes.length-1],lane);for(const n of latest.notes)held.set(visualNote(n,lane),latest.beat*seconds+Math.min(latest.duration*seconds,.24));}const at=latest?latest.beat*seconds:0,a=Math.min(1,Math.max(0,(t-at)/.16));const r=robots[lane];if(laneFrom[lane])r.group.position.lerpVectors(laneFrom[lane],laneTargets[lane],a);r.group.position.y=laneTargets[lane].y+Math.sin(a*Math.PI)*.12;r.group.rotation.y=lane===0?Math.PI/2:-Math.PI/2;r.update(dt);}
   if(t>=CHOPSTICKS_DURATION+.9)stop();
  }
  if(phase==='return'){const a=Math.min(1,stageTime/1.4),smooth=a*a*(3-2*a);robots.forEach((r,lane)=>{r.group.position.lerpVectors(laneFrom[lane],homes[lane],smooth);r.group.position.y+=Math.sin(a*Math.PI)*.7;r.update(dt);});if(a>=1)remove();}
 }
 return {toggle,stop,update,keyDown(note){return phase==='playing'&&(held.get(note)??-1)>piano.now-start;},get playing(){return phase!=='idle';},dispose(){disposed=true;token++;piano.stop();remove();}};
}
