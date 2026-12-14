const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_EXECUTABLE||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await b.newPage({viewport:{width:960,height:650}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
try{
 await page.route('**/weewoo.mp3',route=>route.fulfill({status:204,body:''}));
 await page.goto((process.env.BALLOON_TEST_ORIGIN||'http://127.0.0.1:8762')+'/assets/tests/ride.html');await page.waitForFunction(()=>window.app);
 await page.screenshot({path:'parked.png'});
 await page.evaluate(()=>app.board());
 assert(await page.evaluate(()=>app.town.state.rider));
 // Drags and two different pointers are not interpreted as taps.
 await page.mouse.move(400,315);await page.mouse.down();await page.mouse.move(480,315);await page.mouse.up();await page.mouse.click(480,315);
 assert(await page.evaluate(()=>app.town.state.rider));
 await page.mouse.click(480,315);
 await page.evaluate(()=>app.step(1));
 assert(await page.evaluate(()=>app.town.state.parachute.landed));
 assert(await page.evaluate(()=>app.player.y>13));
 await page.evaluate(()=>{app.step(15000);app.roofView()});
 assert.equal(await page.evaluate(()=>app.town.state.phase),'parked');
 await page.evaluate(()=>{app.player.copy(app.model().position);app.player.y+=2;app.step(1);app.board();app.step(1600);app.riderView()});
 assert(await page.evaluate(()=>app.town.state.rider));
 await page.screenshot({path:'basket.png'});
 await page.evaluate(()=>{app.tap();app.tap();app.step(86);app.riderView(.42)});
 assert(await page.evaluate(()=>app.town.state.parachute&&!app.town.state.parachute.landed));
 await page.screenshot({path:'rider.png'});
 await page.evaluate(()=>app.riderView(.98));await page.screenshot({path:'rider-up.png'});
 await page.evaluate(()=>{const p=app.player;app.render([p.x+7,p.y+3,p.z+8],[p.x,p.y+2,p.z]);});await page.screenshot({path:'canopy.png'});
 assert(await page.evaluate(()=>{
  const root=app.scene.getObjectByName('Parachute'),left=root.getObjectByName('LeftRiser'),right=root.getObjectByName('RightRiser');
  const before=left.position.clone();app.step(1,1/60,1.4);
  return root.visible&&root.position.distanceTo(app.player)<1e-6&&left.position.distanceTo(before)>.1&&left.position.distanceTo(right.position)>.3;
 }));
 await page.evaluate(()=>{app.step(4000);});
 assert(await page.evaluate(()=>app.town.state.parachute.landed&&!app.scene.getObjectByName('Parachute').visible));
 const checks=await page.evaluate(async()=>{
  const {THREE,scene,player,step,make,createFleet}=app;
  app.town.dispose();
  let reject;const pending=make({GLTFLoader:class{loadAsync(){return new Promise((_,r)=>reject=r)}}});
  const failed=pending.then(()=>false,()=>true);reject(new Error('fixture cancelled'));
  if(!await failed||scene.getObjectByName('BalloonLaunchFurniture'))throw new Error('Rejected load leaked furniture');
  const fleetGroup=new THREE.Group();scene.add(fleetGroup);const fleet=await createFleet(fleetGroup,{loadAsync:async()=>({scene:new THREE.Group()})});
  // Occupy the actual production pump controller while the first flight calls it.
  fleet.dispatch(1);
  const original=[];
  const onstatus=e=>original.push([e.detail.id,e.detail.phase,Date.now()]);
  window.addEventListener('balloon-fire-status',onstatus);
  const settings={autoLaunchSeconds:.1,minFireIntervalSeconds:0,unmannedFireChance:1,riderFireChancePerLap:1};
  const flightOptions={durations:{inflate:.5,ascend:2,lap:8,fall:2.8,land:3,extinguish:2,reset:1},unmannedFlightSeconds:1,selectCrash:()=>({x:-44,y:0,z:-44})};
  const obj=await make({settings,flightOptions});
  let inFlight=false,didExit=false,maydayDuringRide=false,resets=0,sawDelayed=false,prev='';
  for(let i=0;i<24000;i++){
   const state=obj.state;
   if(!inFlight&&state.phase==='inflating'){player.set(-86,14.03,-72);step(1,.05,0,obj);app.board(obj);inFlight=obj.state.rider;}
   if(!didExit&&state.phase==='burning'&&state.rider){maydayDuringRide=true;app.tap();app.tap();didExit=true;}
   step(1,.05,0,obj);
   const next=obj.state.phase;
   if(next==='wreck'&&obj.state.phaseTime>3)sawDelayed=true;
   fleet.update(.05,[1,1],player,true);
   if(next==='parked'&&prev==='resetting')resets++;
   if(resets===3)break;
   prev=next;
  }
  obj.dispose();fleet.dispose();fleetGroup.removeFromParent();window.removeEventListener('balloon-fire-status',onstatus);
  const arrivals=original.filter(v=>v[1]==='arrived').map(v=>v[0]);
  return {resets,didExit,maydayDuringRide,sawDelayed,arrivals:new Set(arrivals).size,remaining:!!scene.getObjectByName('HotAirBalloon')};
 });
 assert.deepEqual(checks,{resets:3,didExit:true,maydayDuringRide:true,sawDelayed:true,arrivals:3,remaining:false});
 assert.deepEqual(errors,[]);
 console.log('Passed actual GLB load and WebGL rendering; desktop click/drag, touch bailout, shoulder yaw, landing cleanup, failed load and re-entry, three incidents with busy pump and rider bailout.',checks);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
