import {strict as assert} from 'node:assert';
import {makeBalloonFlight} from '../flight.mjs';
import {rideSettings} from '../settings.mjs';
import {readFileSync} from 'node:fs';
const manifest=JSON.parse(readFileSync(new URL('../manifest.json',import.meta.url)));
for(const [key,value] of Object.entries(rideSettings))assert.deepEqual(manifest[key],value);
const duration={inflate:4,ascend:12,lap:58,land:20,fall:8,extinguish:3,reset:2};
const roof={x:-86,y:12.03,z:-72};
const options={launch:roof,seed:8761,durations:duration,eyeHeight:2,
 surfaceAt:(x,z)=>Math.hypot(x-roof.x,z-roof.z)<6?roof.y:0, verticalFirst:true,
 selectLanding:()=>({...roof,roof:'hotel'}),selectCrash:()=>({x:-44,y:0,z:0}),unmannedFireChance:0,riderFireChancePerLap:0};
function frames(f,seconds,hz){for(let n=0;n<seconds*hz;n++)f.update(1/hz);}
function until(f,p,hz=60){for(let n=0;n<120*hz;n++){if(f.state.phase===p)return;f.update(1/hz);}assert.fail(p);}
function run(hz){
 const f=makeBalloonFlight(options);
 assert.equal(f.state.phase,'parked');assert.equal(f.state.inflation,1);
 assert(f.board({...roof,y:14.03}));assert(f.launch());frames(f,.5,hz);assert(f.state.heat>0);
 assert(f.parachute(Math.PI/2));assert(f.state.parachute.landed);
 assert(Math.abs(f.state.parachute.z-(roof.z-1.7))<1e-6);
 assert.equal(f.state.inflation,1);
 until(f,'circling',hz);frames(f,17,hz);const sample={...f.pose};until(f,'parked',hz);
 assert.equal(f.pose.y,roof.y);assert.equal(f.state.inflation,1);
 assert(f.launch());frames(f,1,hz);assert.equal(f.pose.y,roof.y);
 f.reset({clearParachute:true});
 for(let i=0;i<3;i++){
  assert(f.board({...roof,y:14.03}));f.launch();until(f,'circling',hz);
  assert(f.ignite());if(i===1){assert(f.parachute(.6));assert(!f.state.parachute.landed);}
  until(f,'wreck',hz);frames(f,5,hz);assert.equal(f.state.phase,'wreck');
  assert(f.truckArrived());until(f,'parked',hz);
  assert.equal(f.state.inflation,1);assert.equal(f.pose.y,roof.y);
 }
 const e=f.drainEvents();assert.equal(e.filter(v=>v.type==='dispatch').length,3);assert.equal(e.filter(v=>v.type==='fire-out').length,3);
 f.dispose();return sample;
}
const a=run(30),b=run(60);
assert(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.28);
console.log('30/60 fps: parked, launch, roof exit, landing, relaunch and three incidents passed.');
