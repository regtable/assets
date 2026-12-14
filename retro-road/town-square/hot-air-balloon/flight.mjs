// Deterministic simulation, independent of renderer. Metres and seconds, Y up.
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
export const mix=(a,b,t)=>a+(b-a)*t;
export function rng(seed=7319){let x=seed>>>0;return ()=>{x=(1664525*x+1013904223)>>>0;return x/4294967296;};}
export const DEFAULT_ROOFS=[
 {id:'hotel',x:-61,z:-59,w:68,d:23,h:12},
 {id:'firehouse',x:-24,z:-13,w:28,d:20,h:12},
 {id:'music-shop',x:25,z:-60,w:28,d:24,h:9},
 {id:'cinema',x:27,z:22,w:30,d:28,h:10},
 {id:'hospital',x:-61,z:22,w:38,d:28,h:13},
];
export function surfaceAt(x,z,roofs=DEFAULT_ROOFS){let y=0;for(const r of roofs)if(Math.abs(x-r.x)<=r.w/2&&Math.abs(z-r.z)<=r.d/2)y=Math.max(y,r.h);return y;}
export function makeBalloonFlight(options={}){
 const random=options.random||rng(options.seed??7319),roofs=options.roofs||DEFAULT_ROOFS;
 const launch={x:-7,y:0,z:37,...options.launch},center={x:-20,z:-15,...options.center};
 const radii={x:91,z:72,...options.radii},cruiseHeight=options.cruiseHeight??36;
 const durations={inflate:4.5,ascend:12,lap:58,fall:9,land:20,extinguish:7,reset:5,...options.durations};
 let disposed=false,sequence=0,events=[],clock=0,phaseTime=0,burn=0,heat=0,burner=0,rider=false,parachute=null,crash=null,unmannedDeadline=Infinity,lap=0;
 const pose={...launch,yaw:0,roll:0,pitch:0},from={...launch};let phase='parked',inflation=1,landing=null,lastFire=-Infinity;
 const emit=(type,data={})=>events.push({type,sequence:sequence++,...data});
 function enter(next){phase=next;phaseTime=0;emit(next);}
 const floorAt=options.surfaceAt||((x,z)=>surfaceAt(x,z,roofs));
 function target(){
  if(options.selectCrash)return options.selectCrash(random,pose);
  const useRoof=random()<.55;
  if(useRoof){const r=roofs[Math.floor(random()*roofs.length)];return {x:r.x+(random()-.5)*Math.max(0,r.w-12),y:r.h,z:r.z+(random()-.5)*Math.max(0,r.d-12),roof:r.id};}
  const vertical=random()<.5;return {x:vertical?-7:-80+random()*110,y:0,z:vertical?-75+random()*105:-32.5,roof:null};
 }
 function fire(){if(!['ascending','circling'].includes(phase))return false;lastFire=clock;crash=target();Object.assign(from,pose);burn=.04;enter('burning');emit('mayday',{target:{...crash},rider});return true;}
 function detach(yaw=pose.yaw){
  if(!rider||disposed)return false;
  const eye=options.eyeHeight??1.7;
  // Start at the rider's actual eye; kick gently to the side to clear the basket.
  const sideX=Math.cos(yaw),sideZ=-Math.sin(yaw);
  const ground=floorAt(pose.x,pose.z);
  rider=false;
  parachute={x:pose.x,y:pose.y+eye,z:pose.z,vx:sideX*4.8,vz:sideZ*4.8,sideX,sideZ,vy:0,age:0,landed:false};
  unmannedDeadline=clock+(options.unmannedFlightSeconds??durations.lap);
  emit('parachute');
  // An immediate exit from a grounded basket steps out onto the same roof.
  if(pose.y-ground<.6){
   const p=parachute;
   for(const sign of [1,-1]){
    const x=pose.x+sideX*sign*1.7,z=pose.z+sideZ*sign*1.7,f=floorAt(x,z);
    if(Math.abs(f-ground)<.45){p.x=x;p.z=z;break;}
   }
   p.y=floorAt(p.x,p.z)+eye;p.landed=true;
   emit('landed',{position:{x:p.x,y:p.y,z:p.z}});
  }
  return true;
 }
 function land(){const r=roofs[Math.floor(random()*roofs.length)];landing=options.selectLanding?options.selectLanding(random,pose):{x:r.x,y:r.h,z:r.z,roof:r.id};Object.assign(from,pose);enter('landing');}
 function reset({clearParachute=false}={}){if(rider)detach();if(clearParachute)parachute=null;Object.assign(pose,launch,{yaw:0,roll:0,pitch:0});burn=0;heat=0;burner=0;inflation=1;crash=null;unmannedDeadline=Infinity;lap=0;enter('parked');}
 return {
  pose,launch,roofs,durations,
  get state(){return {phase,phaseTime,inflation,burn,burner,heat,rider,lap,crash:crash&&{...crash},parachute:parachute&&{...parachute},clock};},
  drainEvents(){const result=events;events=[];return result;},
  board(player){if(disposed||rider||!['collapsed','inflating','parked'].includes(phase)||Math.hypot(player.x-pose.x,player.z-pose.z)>4||Math.abs(player.y-pose.y)>3)return false;rider=true;parachute=null;emit('board');return true;},
  launch(){if(disposed||!['collapsed','parked'].includes(phase))return false;enter('inflating');return true;},
  parachute:detach,
  ignite(){return fire();},
  truckArrived(){if(phase!=='wreck')return false;enter('extinguishing');return true;},
  reset,
  update(dt,input={}){
   if(disposed||!Number.isFinite(dt)||dt<=0)return;
   // Bound simulation work after backgrounding; host can pause rather than teleport.
   dt=Math.min(dt,.1);clock+=dt;phaseTime+=dt;
   if(parachute&&!parachute.landed){
    const p=parachute;p.age+=dt;const open=smooth((p.age-.25)/.8);
    const steer=1-Math.exp(-dt*2),exit=1-open;p.vy=Math.max(mix(-24,-3.8,open),p.vy-9.81*dt);p.vx=mix(p.vx,(input.x||0)*4.4*open+.55+p.sideX*4.5*exit,steer);p.vz=mix(p.vz,(input.z||0)*4.4*open+p.sideZ*4.5*exit,steer);p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;
    if(options.bounds){p.x=clamp(p.x,options.bounds.minX,options.bounds.maxX);p.z=clamp(p.z,options.bounds.minZ,options.bounds.maxZ);}
    const surface=floorAt(p.x,p.z)+(options.eyeHeight||1.7);if(p.y<=surface){p.y=surface;p.vy=0;p.landed=true;emit('landed',{position:{x:p.x,y:p.y,z:p.z}});}
   }
   const flame=phase==='inflating'?(phaseTime%1.27<.75?1:0):
    phase==='ascending'?.93:phase==='circling'?(Math.sin(clock*1.4)>.18?.72:0):0;
   burner=mix(burner,flame,1-Math.exp(-dt*11));
   if(burner<.025&&flame===0)burner=0;
   heat=mix(heat,burner,1-Math.exp(-dt*(burner>heat?.85:.19)));
   if(phase==='inflating'){
    if(phaseTime>=durations.inflate){Object.assign(from,pose);enter('ascending');}
   }else if(phase==='ascending'){
    const t=smooth(phaseTime/durations.ascend);const horizontal=options.verticalFirst?smooth((phaseTime/durations.ascend-.55)/.45):t;const vertical=options.verticalFirst?smooth(phaseTime/durations.ascend/.55):t;pose.x=mix(from.x,center.x+radii.x,horizontal);pose.z=mix(from.z,center.z,horizontal);pose.y=mix(from.y,cruiseHeight,vertical);pose.yaw=from.yaw+Math.atan2(Math.sin(Math.PI-from.yaw),Math.cos(Math.PI-from.yaw))*t;pose.roll=Math.sin(clock)*.018*Math.sin(t*Math.PI);
    if(phaseTime>=durations.ascend){enter('circling');lap=0;if(!rider)unmannedDeadline=clock+(options.unmannedFlightSeconds??durations.lap);}
   }else if(phase==='circling'){
    const a=phaseTime/durations.lap*Math.PI*2;pose.x=center.x+Math.cos(a)*radii.x;pose.z=center.z+Math.sin(a)*radii.z;pose.y=cruiseHeight+Math.sin(a*2)*2;pose.yaw=Math.atan2(Math.sin(a)*radii.x,-Math.cos(a)*radii.z);const blend=smooth(phaseTime/2.5);pose.roll=-.035*blend;pose.pitch=Math.sin(clock*.7)*.02*blend;
    const nextLap=Math.floor(phaseTime/durations.lap);if(nextLap>lap){lap=nextLap;emit('lap',{lap});if(rider&&clock-lastFire>=(options.minFireInterval??900)&&random()<(options.riderFireChancePerLap??.025))fire();}
    if(phase==='circling'&&!rider&&clock>=unmannedDeadline){if(clock-lastFire>=(options.minFireInterval??900)&&random()<(options.unmannedFireChance??.10))fire();else land();}
   }else if(phase==='landing'){
    const t=clamp(phaseTime/durations.land), horizontal=smooth(t/.65), vertical=smooth((t-.4)/.6);
    pose.x=mix(from.x,landing.x,horizontal);pose.z=mix(from.z,landing.z,horizontal);pose.y=mix(from.y,landing.y,vertical);pose.roll=0;pose.pitch=0;
    if(t>=1){Object.assign(pose,landing);inflation=1;unmannedDeadline=Infinity;enter('parked');emit('touchdown',{position:{...landing}});}
   }else if(phase==='burning'){
    burn=clamp(phaseTime/(durations.fall+14),.04,.75);const t=clamp(phaseTime/durations.fall),s=smooth(t);
    pose.x=mix(from.x,crash.x,s);pose.z=mix(from.z,crash.z,s);pose.y=mix(from.y,crash.y,t*t);pose.roll=Math.sin(clock*2.2)*t*.4;pose.pitch=t*.4;
    const hitFloor=floorAt(pose.x,pose.z);if(t>=1||pose.y<=hitFloor){if(t<1){crash={x:pose.x,y:hitFloor,z:pose.z,roof:hitFloor>1?'roof':null};}if(rider)detach();pose.y=crash.y;burner=0;pose.roll=0;pose.pitch=0;enter('wreck');emit('dispatch',{target:{...crash},style:'envelope-loss'});}
   }else if(phase==='wreck')burn=clamp(burn+dt*.016,0,.92);
   else if(phase==='extinguishing'){
    burn=Math.max(0,burn-dt*.14);
    if(phaseTime>=durations.extinguish){enter('resetting');emit('fire-out');}
   }else if(phase==='resetting'&&phaseTime>=durations.reset)reset();
  },
  dispose(){disposed=true;rider=false;parachute=null;events=[];}
 };
}
