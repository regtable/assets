import * as Astronomy from './astronomy-engine.mjs';
const RAD=Math.PI/180,TAU=2*Math.PI;
export function observerValid(o){return Number.isFinite(o.latitude)&&Math.abs(o.latitude)<=90&&Number.isFinite(o.longitude)&&Math.abs(o.longitude)<=180;}
export function equatorialVector(ra,dec){const a=ra*RAD,d=dec*RAD;return [Math.cos(d)*Math.cos(a),Math.cos(d)*Math.sin(a),Math.sin(d)];}
export function skyRotation(date,o){return Astronomy.Rotation_EQJ_HOR(date,new Astronomy.Observer(o.latitude,o.longitude,o.heightMetres||0)).rot;}
export function toHorizon(v,m){const [x,y,z]=v;return {east:-(m[0][1]*x+m[1][1]*y+m[2][1]*z),up:m[0][2]*x+m[1][2]*y+m[2][2]*z,north:m[0][0]*x+m[1][0]*y+m[2][0]*z};}
export function activeShowers(date,events){const md=date.toISOString().slice(5,10);return events.meteorShowers.filter(s=>s.start<=s.end?(md>=s.start&&md<=s.end):(md>=s.start||md<=s.end));}
export function cometEquatorial(comet,date){
 const e=comet.elements;if(!(e.e>=0&&e.e<1))return null;
 const jd=date.getTime()/86400000+2440587.5,M=((e.ma+e.n*(jd-comet.epochJD))*RAD)%TAU;
 let E=M;for(let i=0;i<16;i++)E-=(E-e.e*Math.sin(E)-M)/(1-e.e*Math.cos(E));
 const x=e.a*(Math.cos(E)-e.e),y=e.a*Math.sqrt(1-e.e*e.e)*Math.sin(E);
 const w=e.w*RAD,n=e.om*RAD,inc=e.i*RAD;
 const u=Math.cos(w)*x-Math.sin(w)*y,v=Math.sin(w)*x+Math.cos(w)*y;
 const ex=Math.cos(n)*u-Math.sin(n)*Math.cos(inc)*v,ey=Math.sin(n)*u+Math.cos(n)*Math.cos(inc)*v,ez=Math.sin(inc)*v;
 const ob=23.4392911*RAD,earth=Astronomy.HelioVector(Astronomy.Body.Earth,date);
 const gx=ex-earth.x,gy=ey*Math.cos(ob)-ez*Math.sin(ob)-earth.y,gz=ey*Math.sin(ob)+ez*Math.cos(ob)-earth.z;
 return {ra:(Math.atan2(gy,gx)/RAD+360)%360,dec:Math.atan2(gz,Math.hypot(gx,gy))/RAD};
}
export async function createPlanetarium({THREE,GLTFLoader,base,definition,observer,signal,document:doc=globalThis.document}){
 const json=async path=>{const r=await fetch(new URL(path,base),{signal,cache:'no-store'});if(!r.ok)throw Error('Sky catalogue HTTP '+r.status);return r.json();};
 const [stars,constellations,events]=await Promise.all([json(definition.stars),json(definition.constellations),json(definition.events)]);
 const group=new THREE.Group();group.name='Dome_Interior_Planetarium';
 let tour=null,tourTime=0,tourIndex=0;
 let location={...observer},live=true,fixedDate=new Date(),showLines=true,showNames=true,demo=false,disposed=false,intro=0,repaint=0,rotate=0,uiTick=0;
 const radius=11.55,eye=2.0;
 const canvas=doc.createElement('canvas');canvas.width=4096;canvas.height=2048;const ctx=canvas.getContext('2d');
 const background=doc.createElement('canvas');background.width=canvas.width;background.height=canvas.height;const bg=background.getContext('2d');
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.minFilter=THREE.LinearFilter;texture.generateMipmaps=false;
 const skyMaterial=new THREE.MeshBasicMaterial({map:texture,side:THREE.BackSide,color:0x000000,fog:false,toneMapped:false});
 const geometry=new THREE.SphereGeometry(radius,128,64);const attr=geometry.attributes.position,uv=geometry.attributes.uv;
 const eq=new Float32Array(attr.count*3);
 for(let i=0;i<attr.count;i++){const v=equatorialVector(uv.getX(i)*360,(uv.getY(i)-.5)*180);eq.set(v,i*3);}
 const sky=new THREE.Mesh(geometry,skyMaterial);sky.name='Full-sphere astronomical projection';sky.frustumCulled=false;sky.userData.holoDelay=.22;group.add(sky);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(11.7,128),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.DoubleSide,fog:false}));floor.rotation.x=-Math.PI/2;floor.position.y=.055;floor.name='Planetarium full black circular floor';floor.userData.holoDelay=0;group.add(floor);
 const grid=new THREE.Group();grid.name='Horizon compass';group.add(grid);
 for(const [name,x,z,angle] of [['N',0,-10,0],['E',10,0,-Math.PI/2],['S',0,10,Math.PI],['W',-10,0,Math.PI/2]]){
  const c=doc.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');g.font='bold 44px sans-serif';g.textAlign='center';g.fillStyle='#91d5e8';g.fillText(name,64,49);
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,.45),new THREE.MeshBasicMaterial({map,transparent:true,alphaTest:.1,side:THREE.DoubleSide,toneMapped:false}));m.position.set(x,eye,z);m.rotation.y=angle;grid.add(m);
 }
 function xy(ra,dec){return [((ra%360)+360)%360/360*canvas.width,(90-dec)/180*canvas.height];}
 function text(context,label,x,y,color,font=18){context.font=`${font}px sans-serif`;context.strokeStyle='#000';context.lineWidth=4;context.fillStyle=color;context.save();context.translate(x,y);context.scale(-1,1);context.strokeText(label,0,0);context.fillText(label,0,0);context.restore();}
 function baseMap(){
  bg.fillStyle='#000';bg.fillRect(0,0,background.width,background.height);
  if(showLines){bg.strokeStyle='rgba(60,145,220,.42)';bg.lineWidth=1.1;
   for(const c of constellations.constellations)for(const line of c.lines){bg.beginPath();let last=null;for(const [ra,dec] of line){const p=xy(ra,dec);if(!last||Math.abs(p[0]-last[0])>canvas.width/2)bg.moveTo(...p);else bg.lineTo(...p);last=p;}bg.stroke();}
  }
  for(const [ra,dec,mag,name] of stars.stars){const [x,y]=xy(ra,dec);const r=Math.max(.55,2.6-mag*.31);bg.globalAlpha=Math.max(.22,1-mag/8);bg.fillStyle=mag<1?'#e8f3ff':'#bdcfe4';bg.beginPath();bg.arc(x,y,r,0,TAU);bg.fill();bg.globalAlpha=1;if(showNames&&name&&mag<=2.5)text(bg,name,x+6,y-5,'#d4e7ff',15);}
  if(showNames)for(const c of constellations.constellations){const [x,y]=xy(...c.position);text(bg,c.name,x,y,'#749ec2',17);}
  repaint=0;
 }
 let matrix=skyRotation(new Date(),location),active=[],sunAltitude=0,currentDate=new Date();
 function point(v,r=radius-.08){const h=toHorizon(v,matrix);return new THREE.Vector3(h.east*r,eye+h.up*r,-h.north*r);}
 function orient(date){matrix=skyRotation(date,location);for(let i=0;i<attr.count;i++){const h=toHorizon([eq[i*3],eq[i*3+1],eq[i*3+2]],matrix);attr.setXYZ(i,h.east*radius,eye+h.up*radius,-h.north*radius);}attr.needsUpdate=true;geometry.computeBoundingSphere();}
 function paint(date){
  ctx.drawImage(background,0,0);const obs=new Astronomy.Observer(location.latitude,location.longitude,location.heightMetres||0);
  const bodies=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune'];
  for(const body of bodies){const q=Astronomy.Equator(Astronomy.Body[body],date,obs,false,true),[x,y]=xy(q.ra*15,q.dec);ctx.fillStyle=body==='Sun'?'#ffdc62':body==='Mars'?'#ffa17c':'#f0f3e6';ctx.beginPath();ctx.arc(x,y,body==='Sun'||body==='Moon'?3.3:2.8,0,TAU);ctx.fill();if(showNames)text(ctx,body,x+8,y-7,'#ffe0a1',18);if(body==='Sun')sunAltitude=Math.asin(toHorizon(equatorialVector(q.ra*15,q.dec),matrix).up)/RAD;}
  for(const comet of events.comets||[]){const pos=cometEquatorial(comet,date);if(!pos)continue;ctx.strokeStyle='#5acdb6';ctx.lineWidth=1;ctx.setLineDash([5,5]);ctx.beginPath();let last=null;
   for(let day=-15;day<=15;day++){const p=cometEquatorial(comet,new Date(date.getTime()+day*86400000));if(!p)continue;const q=xy(p.ra,p.dec);if(!last||Math.abs(q[0]-last[0])>canvas.width/2)ctx.moveTo(...q);else ctx.lineTo(...q);last=q;}ctx.stroke();ctx.setLineDash([]);
   const [x,y]=xy(pos.ra,pos.dec);ctx.fillStyle='#9fffe1';ctx.beginPath();ctx.arc(x,y,3,0,TAU);ctx.fill();if(showNames)text(ctx,comet.name+' · calculated path',x+8,y+18,'#91d9c6',16);
  }
  texture.needsUpdate=true;active=activeShowers(date,events);
 }
 const meteors=[];
 for(let i=0;i<12;i++){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const m=new THREE.LineBasicMaterial({color:0xc9efff,transparent:true,opacity:0,depthWrite:false,toneMapped:false});const line=new THREE.Line(g,m);line.visible=false;line.frustumCulled=false;group.add(line);meteors.push({line,age:2,life:1,start:null,end:null});}
 let nextMeteor=2;
 function spawnMeteor(){
  const candidates=active.filter(s=>toHorizon(equatorialVector(s.ra,s.dec),matrix).up>0);if(!candidates.length)return;
  const s=candidates[Math.floor(Math.random()*candidates.length)],radiant=point(equatorialVector(s.ra,s.dec)).sub(new THREE.Vector3(0,eye,0)).normalize();
  const side=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).cross(radiant).normalize();
  const start=radiant.clone().multiplyScalar(.8).addScaledVector(side,.45).normalize();const end=start.clone().addScaledVector(side,.16).normalize();if(start.y<0||end.y<0)return;
  const meteor=meteors.find(m=>m.age>=m.life);if(!meteor)return;meteor.start=start;meteor.end=end;meteor.age=0;meteor.life=.65+Math.random()*.4;meteor.line.visible=true;
 }
 baseMap();orient(new Date());paint(new Date());
 function now(){return live?new Date():new Date(fixedDate);}
 function refresh(){const d=now();orient(d);paint(d);repaint=30;rotate=2;}
 const controls=doc.createElement('div');controls.style.cssText='display:grid;gap:8px;color:#d6edff;font:13px system-ui';
 const heading=doc.createElement('strong');heading.textContent='Jodrell Bank · live astronomical sky';controls.append(heading);
 const status=doc.createElement('div');status.style.cssText='max-width:340px;line-height:1.4';controls.append(status);
 const row=doc.createElement('div');row.style.cssText='display:flex;gap:6px;flex-wrap:wrap';controls.append(row);
 function button(label,fn){const b=doc.createElement('button');b.textContent=label;b.type='button';b.style.cssText='border:1px solid #5b9bb9;border-radius:7px;background:#102532;color:#e6f6ff;padding:7px;cursor:pointer';b.onclick=fn;row.append(b);return b;}
 button('Live now',()=>{tour=null;live=true;refresh();});button('Tonight · 22:00 UTC',()=>{live=false;fixedDate=new Date();fixedDate.setUTCHours(22,0,0,0);refresh();});
 const dateInput=doc.createElement('input');dateInput.type='datetime-local';dateInput.setAttribute('aria-label','Sky date and time in UTC');dateInput.value=new Date().toISOString().slice(0,16);dateInput.style.cssText='max-width:220px';controls.append(dateInput);
 dateInput.onchange=()=>{const date=new Date(dateInput.value+'Z');if(!Number.isNaN(date.getTime())){live=false;fixedDate=date;refresh();}};
 const locRow=doc.createElement('div');locRow.style.cssText='display:flex;gap:6px';controls.append(locRow);
 function number(label,value,min,max){const el=doc.createElement('input');el.type='number';el.step='0.0001';el.min=String(min);el.max=String(max);el.value=String(value);el.setAttribute('aria-label',label);el.style.cssText='width:95px';locRow.append(el);return el;}
 const latitude=number('Observer latitude',location.latitude,-90,90),longitude=number('Observer longitude',location.longitude,-180,180);
 button('Apply location',()=>{const o={name:'Custom location',latitude:Number(latitude.value),longitude:Number(longitude.value),heightMetres:0};if(observerValid(o)){location=o;refresh();}});
 button('Use my location',()=>{globalThis.navigator?.geolocation?.getCurrentPosition(p=>{location={name:'Your location',latitude:p.coords.latitude,longitude:p.coords.longitude,heightMetres:p.coords.altitude||0};latitude.value=String(location.latitude);longitude.value=String(location.longitude);refresh();},()=>{status.textContent='Location unavailable. Enter latitude and longitude instead.';},{timeout:10000,maximumAge:300000});});
 function toggle(label,value,fn){const wrap=doc.createElement('label'),input=doc.createElement('input');input.type='checkbox';input.checked=value;input.onchange=()=>fn(input.checked);wrap.append(input,doc.createTextNode(' '+label));controls.append(wrap);}
 toggle('Constellation lines',true,v=>{showLines=v;baseMap();refresh();});toggle('Names',true,v=>{showNames=v;baseMap();refresh();});toggle('Accelerated meteor illustration',false,v=>{demo=v;nextMeteor=.5;});
 const note=doc.createElement('small');note.textContent='Calculated sky, not a telescope stream. Comet paths are two-body approximations; meteor streaks are illustrative. Calendar: IMO '+events.reviewedYear+'.';controls.append(note);
 let landscape=null,landscapeEnabled=false,landscapeData=null;
 const lakeToggle=doc.createElement('button');lakeToggle.type='button';lakeToggle.textContent='Landscape · loading';lakeToggle.disabled=true;controls.append(lakeToggle);
 const height=(x,z)=>.08+1.85*Math.exp(-((x+6.5)**2+(z+2.2)**2)/15)+.7*Math.exp(-((x-6)**2+(z-3)**2)/18);
 if(definition.landscape&&GLTFLoader?.prototype?.loadAsync){
  const [asset,data]=await Promise.all([new GLTFLoader().loadAsync(new URL(definition.landscape,base).href),json(definition.landscapeCollisions)]);
  landscape=asset.scene;landscape.name='Planetarium mountain lake';landscapeData=data;group.add(landscape);
  const light=new THREE.HemisphereLight(0xabc9ff,0x16221b,1.6);landscape.add(light);const moon=new THREE.DirectionalLight(0xb0caff,2);moon.position.set(-5,12,3);landscape.add(moon);
  landscapeEnabled=true;floor.visible=false;lakeToggle.disabled=false;lakeToggle.textContent='Landscape · on';
  lakeToggle.onclick=()=>{landscapeEnabled=!landscapeEnabled;landscape.visible=landscapeEnabled;floor.visible=!landscapeEnabled;lakeToggle.textContent='Landscape · '+(landscapeEnabled?'on':'off');if(landscapeEnabled)group.userData.landscapeEntry=true;};
 }else lakeToggle.textContent='Landscape unavailable';
 const tourCaption=doc.createElement('p');controls.append(tourCaption);
 return {group,controls,events,
  surface(pos,parent){if(!landscapeEnabled)return null;const x=pos.x-parent.position.x,z=pos.z-parent.position.z,l=landscapeData.lookout;return parent.position.y+(Math.abs(x-l.x)<l.sx/2&&Math.abs(z-l.z)<l.sz/2?l.y:height(x,z))+.035;},
  checkCollision(next,current,radius,parent){if(!landscapeEnabled)return false;const x=next.x-parent.position.x,z=next.z-parent.position.z,c=landscapeData.lake;
   if(Math.hypot(x,z)>11.1-radius)return true;
   if((x/(c.rx+radius))**2+((z-c.z)/(c.rz+radius))**2<1)return true;
   for(const t of landscapeData.trunks)if(Math.hypot(x-t.x,z-t.z)<radius+t.radius)return true;
   const l=landscapeData.lookout;if(x>l.x-l.sx/2-radius&&x<l.x+l.sx/2+radius&&(Math.abs(z-(l.z-l.sz/2))<radius+.06||Math.abs(z-(l.z+l.sz/2))<radius+.06))return true;
   return false;
  },
  setMode(mode){tour=mode?.steps?.length?mode:null;tourTime=0;tourIndex=-1;live=true;refresh();tourCaption.textContent=tour?'Starting '+tour.title:'Live sky at '+location.name;},
  activate(){intro=0;if(landscapeEnabled)group.userData.landscapeEntry=true;refresh();},
  update(delta){if(disposed||!group.visible)return;intro+=delta;const brightness=Math.min(1,Math.max(0,(intro-.55)/.6));sky.material.color.setScalar(brightness);
   if(tour){tourTime-=delta;if(tourTime<=0){tourIndex++;if(tourIndex>=tour.steps.length){tour=null;live=true;refresh();tourCaption.textContent='Tour complete · live sky continues.';}else{const step=tour.steps[tourIndex];tourTime=step.seconds||20;tourCaption.textContent=step.body+' · '+step.text;live=false;fixedDate=new Date();for(let hour=0;hour<24;hour++){const trial=new Date();trial.setUTCHours(hour,0,0,0);const eq=Astronomy.Equator(Astronomy.Body[step.body],trial,new Astronomy.Observer(location.latitude,location.longitude,location.heightMetres||0),false,true);const h=Astronomy.Horizon(trial,new Astronomy.Observer(location.latitude,location.longitude,location.heightMetres||0),eq.ra,eq.dec,'normal');if(h.altitude>25){fixedDate=trial;break;}}refresh();const date=now(),q=Astronomy.Equator(Astronomy.Body[step.body],date,new Astronomy.Observer(location.latitude,location.longitude,location.heightMetres||0),false,true),target=point(equatorialVector(q.ra*15,q.dec));if(globalThis.console)console.debug('Dome tour',step.body);group.userData.tourTarget=target;}}}
   currentDate=now();repaint-=delta;rotate-=delta;uiTick-=delta;if(rotate<=0){orient(currentDate);rotate=2;}if(repaint<=0){paint(currentDate);repaint=30;}
   if(uiTick<=0){const names=active.map(s=>s.name).join(', ')||'no major shower in the supplied calendar';status.textContent=location.name+' · '+currentDate.toISOString().replace('T',' ').slice(0,19)+' UTC · '+(live?'LIVE':'SELECTED TIME')+' · '+names+(sunAltitude>0?' · Daylight: stars shown for study.':'')+(currentDate.getUTCFullYear()!==events.reviewedYear?' · Review event dates for this year.':'');uiTick=1;}
   nextMeteor-=delta;if(nextMeteor<=0){spawnMeteor();const rate=active.reduce((n,s)=>n+s.zhr,0)/3600;nextMeteor=demo ? .7+Math.random()*1.3 : Math.max(4,1/Math.max(.001,rate));}
   for(const m of meteors){if(m.age>=m.life)continue;m.age+=delta;const t=Math.min(1,m.age/m.life),head=m.start.clone().lerp(m.end,t).normalize(),tail=m.start.clone().lerp(m.end,Math.max(0,t-.18)).normalize(),a=m.line.geometry.attributes.position;a.setXYZ(0,head.x*(radius-.1),eye+head.y*(radius-.1),head.z*(radius-.1));a.setXYZ(1,tail.x*(radius-.1),eye+tail.y*(radius-.1),tail.z*(radius-.1));a.needsUpdate=true;m.line.material.opacity=Math.sin(t*Math.PI);if(t>=1)m.line.visible=false;}
  },
  dispose(){if(disposed)return;disposed=true;controls.remove();}
 };
}
