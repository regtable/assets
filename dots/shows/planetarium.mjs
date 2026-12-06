import * as Astronomy from './astronomy-engine.mjs';
import {loadLakeIndexLOD,applyLakeIndexLOD} from './landscapes/lake-index-lod.mjs';
const RAD=Math.PI/180,TAU=2*Math.PI;
export function observerValid(o){return Number.isFinite(o.latitude)&&Math.abs(o.latitude)<=90&&Number.isFinite(o.longitude)&&Math.abs(o.longitude)<=180;}
const siteRows=[['Jodrell Bank',53.2353,-2.3054],['Greenwich',51.4779,0],['Mauna Kea',19.82,-155.47],['Paranal',-24.63,-70.40],['La Silla',-29.26,-70.73],['Siding Spring',-31.27,149.07],['Sutherland',-32.38,20.81],['Roque de los Muchachos',28.76,-17.89],['Kitt Peak',31.96,-111.60],['Hanle',32.78,78.96]];
export function observingSites(observer){
 return [observer,...siteRows.filter(([name])=>name!==observer.name).map(([name,latitude,longitude])=>({name,latitude,longitude,heightMetres:0}))];
}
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
export async function createPlanetarium({THREE,GLTFLoader,base,definition,observer,signal,camera,interactionElement,document:doc=globalThis.document}){
 const json=async path=>{const r=await fetch(new URL(path,base),{signal,cache:'no-store'});if(!r.ok)throw Error('Sky catalogue HTTP '+r.status);return r.json();};
 const [stars,constellations,events]=await Promise.all([json(definition.stars),json(definition.constellations),json(definition.events)]);
 const group=new THREE.Group();group.name='Dome_Interior_Planetarium';
 let tour=null,guideElapsed=0,guideFocus=-1,guideStage=-1,tourMidnight=0,showerSite=null,focusSite=null,featuredName=null;
 let location={...observer},live=true,fixedDate=new Date(),showLines=true,showNames=true,demo=false,disposed=false,intro=0,uiTick=0,brightness=0;
 const radius=11.55,eye=2.0;
 const canvas=doc.createElement('canvas');canvas.width=4096;canvas.height=2048;const ctx=canvas.getContext('2d');
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.wrapS=THREE.RepeatWrapping;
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

 function baseMap(){
  const bg=ctx;bg.fillStyle='#000';bg.fillRect(0,0,canvas.width,canvas.height);
  for(const [ra,dec,mag] of stars.stars){const [x,y]=xy(ra,dec);if(!vertices.has(keyOf(ra,dec))){const r=Math.max(.55,2.6-mag*.31);bg.globalAlpha=Math.max(.22,1-mag/8);bg.fillStyle=mag<1?'#e8f3ff':'#bdcfe4';bg.beginPath();bg.arc(x,y,r,0,TAU);bg.fill();bg.globalAlpha=1;}}
  texture.needsUpdate=true;
 }
 let active=[],sunAltitude=0,currentDate=new Date();
 function horizonPoint(v,r=radius-.08){return new THREE.Vector3(...v).multiplyScalar(r).applyQuaternion(celestialFrame.quaternion).addScaledVector(up,eye);}
 const up=new THREE.Vector3(0,1,0);
 const celestialFrame=new THREE.Group();celestialFrame.name='Shared equatorial sky frame';celestialFrame.position.y=eye;group.add(celestialFrame);
 // Names are camera-facing sprites, not lettering wrapped around the dome.
 // All names share one atlas and the same screen height, font, and offset.
 const bodyColors={Sun:'#ffd46c',Moon:'#cbd3d8',Mercury:'#a99c8c',Venus:'#e3c18b',Mars:'#c66b42',Jupiter:'#c5a582',Saturn:'#d8c08a',Uranus:'#96dedc',Neptune:'#587dd6'};
 const namedStars=stars.stars.filter(([, ,mag,name])=>name&&mag<=2.5);
 const names=[...new Set([...Object.keys(bodyColors),...constellations.constellations.map(c=>c.name),...namedStars.map(s=>s[3]),...(events.comets||[]).map(c=>c.name)])];
 const labelPixels=29,tileW=512,tileH=80,columns=4;
 const atlasCanvas=doc.createElement('canvas');atlasCanvas.width=tileW*columns;atlasCanvas.height=tileH*Math.max(1,Math.ceil(names.length/columns));
 const ac=atlasCanvas.getContext('2d');
 ac.font='600 44px system-ui, sans-serif';ac.textAlign='center';ac.textBaseline='middle';
 const atlas=new THREE.CanvasTexture(atlasCanvas);atlas.colorSpace=THREE.SRGBColorSpace;atlas.minFilter=THREE.LinearFilter;atlas.generateMipmaps=false;
 const tiles=new Map();
 names.forEach((name,i)=>{
  const width=Math.min(tileW,Math.ceil(ac.measureText(name).width+44)),x=(i%columns)*tileW,y=Math.floor(i/columns)*tileH;
  ac.fillStyle='rgba(5,11,24,.94)';
  ac.beginPath();ac.roundRect(x+2,y+4,width-4,tileH-8,15);ac.fill();ac.strokeStyle='rgba(175,205,238,.52)';ac.lineWidth=2;ac.stroke();
  ac.fillStyle='#f1f6ff';ac.fillText(name,x+width/2,y+tileH/2+1,width-28);
  const map=atlas.clone();map.offset.set(x/atlasCanvas.width,1-(y+tileH)/atlasCanvas.height);map.repeat.set(width/atlasCanvas.width,tileH/atlasCanvas.height);
  tiles.set(name,{map,aspect:width/tileH});
 });
 atlas.needsUpdate=true;
 const skyLabels=[];
 let labelScale=0;
 function sizeLabel(label,scale){
  label.scale.set(scale*label.userData.labelAspect,scale,1);
 }
 function nameLabel(name,role){
  const {map,aspect}=tiles.get(name);
  const label=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false,sizeAttenuation:false}));
  label.name=role;label.userData.skyLabel=name;label.userData.labelAspect=aspect;
  label.center.set(.5,-.38);label.visible=false;skyLabels.push(label);
  sizeLabel(label,labelScale||.045);return label;
 }
 function syncLabelSize(){
  const viewport=interactionElement?.clientHeight||doc.defaultView?.innerHeight||720;
  const projection=camera?.projectionMatrix.elements[5]||1.6;
  const amount=2*labelPixels/(viewport*projection);
  if(amount!==labelScale){labelScale=amount;for(const label of skyLabels)sizeLabel(label,labelScale);}
 }
 const catalogueLabels=new THREE.Group();catalogueLabels.name='Sky catalogue labels';catalogueLabels.visible=false;celestialFrame.add(catalogueLabels);
 function addCatalogueName(name,ra,dec){
  const label=nameLabel(name,'Catalogue name');
  label.position.set(...equatorialVector(ra,dec)).multiplyScalar(radius-.31);catalogueLabels.add(label);
 }
 for(const c of constellations.constellations)addCatalogueName(c.name,...c.position);
 for(const [ra,dec,,name] of namedStars)addCatalogueName(name,ra,dec);
 // The hidden catalogue has one representative for GPU prewarming.
 if(catalogueLabels.children[0])catalogueLabels.children[0].visible=true;

 // The line nodes already mark these catalogue stars. Don't draw a second
 // copy behind them: the two radii separate on a walking camera.
 const keyOf=(ra,dec)=>(((ra%360)+360)%360).toFixed(4)+','+dec.toFixed(4);
 const vertices=new Map(),segments=[];
 const preferredGuide=['Ursa Major','Cassiopeia','Orion','Cygnus','Leo','Scorpius','Taurus','Gemini'];
 const guideCandidates=constellations.constellations.filter(c=>preferredGuide.includes(c.name));
 const cueData=new Map();
 for(const constellation of constellations.constellations){
  const cue={vertices:new Map(),start:segments.length,position:constellation.position};
  for(const line of constellation.lines){
   let previous=null;
   for(const [ra,dec] of line){
    const key=keyOf(ra,dec);
    if(!vertices.has(key))vertices.set(key,new THREE.Vector3(...equatorialVector(ra,dec)));
    const direction=vertices.get(key);cue.vertices.set(key,direction);
    if(previous){
     const steps=Math.max(1,Math.ceil(previous.angleTo(direction)/.04));
     let start=previous.clone().multiplyScalar(radius-.08);
     for(let j=1;j<=steps;j++){
      const end=previous.clone().lerp(direction,j/steps).normalize().multiplyScalar(radius-.08);
      segments.push(...start.toArray(),...end.toArray());start=end;
     }
    }
    previous=direction;
   }
  }
  if(cue.vertices.size)cueData.set(constellation.name,{...cue,anchor:new THREE.Vector3(...equatorialVector(...cue.position)).multiplyScalar(radius-.31),segments:segments.slice(cue.start)});
 }
 const starNodes=new THREE.InstancedMesh(new THREE.SphereGeometry(.022,10,8),new THREE.MeshBasicMaterial({color:0xd9e9ff,toneMapped:false,fog:false}),vertices.size);
 let index=0;
 for(const direction of vertices.values())starNodes.setMatrixAt(index++,new THREE.Matrix4().makeTranslation(...direction.clone().multiplyScalar(radius-.08).toArray()));
 starNodes.name='Constellation stars';celestialFrame.add(starNodes);
 const paths=new THREE.BufferGeometry();paths.setAttribute('position',new THREE.Float32BufferAttribute(segments,3));
 const linework=new THREE.LineSegments(paths,new THREE.LineBasicMaterial({color:0x69adff,transparent:true,depthWrite:false,opacity:.36}));
 linework.name='Constellation paths';celestialFrame.add(linework);
 // Store geometry recipes, but create only the cues actually viewed. Cue layers
 // stay in the same equatorial frame and never trigger a large sky bitmap upload.
 const cueRoot=new THREE.Group();cueRoot.name='Curated constellation cues';cueRoot.visible=false;celestialFrame.add(cueRoot);
 const cues=new Map();
 function getCue(name){
  if(cues.has(name))return cues.get(name);
  const cue=cueData.get(name);if(!cue)return null;
  const root=new THREE.Group();root.name=name;root.visible=false;cueRoot.add(root);
  const material=new THREE.MeshBasicMaterial({color:0xd9e9ff,transparent:true,depthWrite:false,toneMapped:false,fog:false});
  const nodes=new THREE.InstancedMesh(starNodes.geometry,material,cue.vertices.size);
  const transform=new THREE.Matrix4();let i=0;
  for(const v of cue.vertices.values())nodes.setMatrixAt(i++,transform.makeTranslation(v.x*(radius-.08),v.y*(radius-.08),v.z*(radius-.08)));
  nodes.name='Featured stars';root.add(nodes);
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(cue.segments,3));
  const lines=new THREE.LineSegments(geometry,linework.material.clone());lines.name='Featured lines';root.add(lines);
  const label=nameLabel(name,'Featured name');label.position.copy(cue.anchor);root.add(label);
  const entry={root,nodes,lines,label,strength:0};cues.set(name,entry);return entry;
 }
 let focusMode=true,aimed=null,pinned=null,pendingAim=null,pendingAge=0,activeViewer=false;
 const viewer=new THREE.Vector3(),look=new THREE.Vector3(),ray=new THREE.Vector3();
 const targetWorld=new THREE.Vector3(),frameRotation=new THREE.Quaternion();
 const starReach=Math.cos(16*RAD),bodyReach=Math.cos(10*RAD),retainReach=Math.cos(19*RAD);
 const key=(kind,name)=>kind+':'+name;
 function split(id){return [id?.split(':',1)[0],id?.slice((id?.indexOf(':')??-1)+1)];}
 function allowed(id){
  if(!id)return false;
  const [kind,name]=split(id);
  return kind==='body'?bodySprites.has(name):cueData.has(name);
 }
 function clearLook(){aimed=pinned=pendingAim=null;pendingAge=0;}
 function updateLook(dt){
  if(!focusMode||!camera)return;
  if(!allowed(pinned))pinned=null;
  if(!allowed(aimed))aimed=null;
  camera.getWorldPosition(viewer);camera.getWorldDirection(look);
  const frameOrigin=celestialFrame.getWorldPosition(targetWorld);
  viewer.sub(frameOrigin).applyQuaternion(celestialFrame.getWorldQuaternion(frameRotation).invert());
  look.applyQuaternion(frameRotation);
  let next=null,best=0;
  function score(kind,name,point,reach){
   const id=key(kind,name);ray.copy(point).sub(viewer).normalize();
   const dot=ray.dot(look),threshold=aimed===id?retainReach:reach;
   if(dot<threshold)return;
   const rank=(dot-threshold)/(1-threshold)+(kind==='body'?.07:0);
   if(rank>best){best=rank;next=id;}
  }
  for(const [name,cue] of cueData)score('stars',name,cue.anchor,starReach);
  for(const [name,body] of bodySprites)score('body',name,body.anchor.position,bodyReach);
  if(next!==pendingAim){pendingAim=next;pendingAge=0;}
  else pendingAge+=dt;
  if(pendingAge>=.11)aimed=pendingAim;
 }
 function syncStarLayers(dt=0){
  // Focus adds emphasis; it never hides the rest of the sky. The curated
  // featured-only view is still available by switching Focus off.
  const curated=!!tour,masked=curated&&!focusMode,ambient=focusMode?.64:1;
  syncLabelSize();
  catalogueLabels.visible=!masked&&showNames;
  sky.material.color.setScalar(masked?0:brightness*ambient);
  starNodes.visible=!masked;linework.visible=!masked&&showLines;
  starNodes.material.color.set(0xd9e9ff).multiplyScalar(brightness*ambient);
  const pulse=.35+.075*Math.sin(intro*.8);
  linework.material.opacity=brightness*pulse*ambient;
  const visible=new Map();
  if(!focusMode&&curated&&featuredName)visible.set(featuredName,1);
  if(focusMode)for(const [id,strength] of [[aimed,.58],[pinned,1]]){
   const [kind,name]=split(id);
   if(kind==='stars'&&allowed(id))visible.set(name,strength);
  }
  for(const name of visible.keys())getCue(name);
  cueRoot.visible=false;
  for(const [name,entry] of cues){
   const target=visible.get(name)||0;
   const canShow=focusMode||(masked&&featuredName===name);
   if(!canShow)entry.strength=0;
   else if(!focusMode)entry.strength=target;
   else if(dt>0)entry.strength+=(target-entry.strength)*(1-Math.exp(-dt*(target>entry.strength?7:5)));
   entry.root.visible=canShow&&entry.strength>.012;
   if(!entry.root.visible)continue;
   cueRoot.visible=true;
   entry.nodes.material.opacity=brightness*entry.strength;
   entry.lines.visible=showLines;entry.lines.material.opacity=brightness*pulse*entry.strength;
   // Reuse the catalogue label in Focus; no doubled glyphs over the same star.
   entry.label.visible=showNames&&masked;entry.label.material.opacity=brightness*entry.strength;
  }
  if(catalogueLabels.visible)for(const label of catalogueLabels.children){
   const emphasis=cues.get(label.userData.skyLabel)?.strength||0;
   label.visible=true;label.material.opacity=brightness*(ambient+(1-ambient)*emphasis);
  }
  for(const [name,o] of bodySprites){
   const id=key('body',name),strength=!focusMode||id===pinned?1:id===aimed?.58:0;
   if(!focusMode)o.reveal=1;
   else if(dt>0)o.reveal+=(strength-o.reveal)*(1-Math.exp(-dt*(strength>o.reveal?7:5)));
   o.sprite.material.opacity=brightness*(ambient+(1-ambient)*o.reveal);
   o.label.visible=showNames;
   o.label.material.opacity=o.sprite.material.opacity;
  }
  syncLookControls();
 }
 const lamps={Sun:new THREE.PointLight(0xffeed2,0,25),Moon:new THREE.PointLight(0xbacfff,0,25)};
 group.add(lamps.Sun,lamps.Moon);
 let moonFraction=0;
 for(let i=0;i<attr.count;i++)attr.setXYZ(i,eq[i*3]*radius,eq[i*3+1]*radius,eq[i*3+2]*radius);attr.needsUpdate=true;geometry.computeBoundingSphere();sky.position.y=eye;
 const orientationMatrix=new THREE.Matrix4();
 let orientationStart=-Infinity, orientationSite=null;
 const firstRotation=new THREE.Quaternion(),lastRotation=new THREE.Quaternion();
 function rotationAt(date,out){const m=skyRotation(date,location);
  orientationMatrix.set(-m[0][1],-m[1][1],-m[2][1],0,m[0][2],m[1][2],m[2][2],0,-m[0][0],-m[1][0],-m[2][0],0,0,0,0,1);
  out.setFromRotationMatrix(orientationMatrix).normalize();
 }
 function orient(date){
  const time=date.getTime(),interval=60000;
  if(location!==orientationSite||time<orientationStart||time>=orientationStart+interval){
   orientationStart=time;orientationSite=location;
   rotationAt(date,firstRotation);rotationAt(new Date(time+interval),lastRotation);
  }
  sky.quaternion.slerpQuaternions(firstRotation,lastRotation,(time-orientationStart)/interval);
  celestialFrame.quaternion.copy(sky.quaternion);
 }
 const bodySprites=new Map();

 for(const body of Object.keys(bodyColors)){
  const c=doc.createElement('canvas');c.width=c.height=256;const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));sprite.name=body+' celestial proxy';sprite.scale.setScalar(body==='Sun'||body==='Moon'?.38:body==='Saturn'?.32:.15);const anchor=new THREE.Group();anchor.name=body+' body and label';celestialFrame.add(anchor);anchor.add(sprite);
  const label=nameLabel(body,'Body name');anchor.add(label);bodySprites.set(body,{sprite,label,anchor,canvas:c,map,reveal:0});
 }
 function paintBody(body,date){
  const o=bodySprites.get(body),c=o.canvas.getContext('2d',body==='Moon'?{willReadFrequently:true}:undefined);c.clearRect(0,0,256,256);
  if(body==='Sun'){const glow=c.createRadialGradient(128,128,30,128,128,125);glow.addColorStop(0,'#fff4c0');glow.addColorStop(.5,'#ffcf58');glow.addColorStop(1,'#ffb02900');c.fillStyle=glow;c.fillRect(0,0,256,256);}
  c.fillStyle=bodyColors[body];c.beginPath();c.arc(128,128,body==='Saturn'?65:82,0,TAU);c.fill();
  if(body==='Moon'){
   const phase=Astronomy.MoonPhase(date)*RAD,lightX=Math.sin(phase),lightZ=-Math.cos(phase),image=c.getImageData(46,46,164,164);
   for(let y=0;y<164;y++)for(let x=0;x<164;x++){const nx=(x-82)/82,ny=(y-82)/82,r=nx*nx+ny*ny;if(r>1)continue;const nz=Math.sqrt(1-r),lit=Math.max(.035,nx*lightX+nz*lightZ),noise=.86+.14*Math.sin(x*.43)*Math.sin(y*.27);const i=(y*164+x)*4;image.data[i]=205*lit*noise;image.data[i+1]=214*lit*noise;image.data[i+2]=223*lit*noise;image.data[i+3]=255;}c.putImageData(image,46,46);
  }else if(body==='Jupiter'||body==='Saturn'){c.save();c.beginPath();c.arc(128,128,body==='Saturn'?65:82,0,TAU);c.clip();for(let j=0;j<8;j++){c.fillStyle=j%2?'#936f514f':'#fff1bf55';c.fillRect(40,48+j*22,180,9);}c.restore();}
  if(body==='Saturn'){c.strokeStyle='#cbb886';c.lineWidth=13;c.beginPath();c.ellipse(128,128,114,34,-.3,0,TAU);c.stroke();}
  o.map.needsUpdate=true;
 }
 // The sky map only changes when the labels setting changes. The lightweight
 // bodies, comet paths and light positions update independently of that texture.
 const ephemeris=new Map();
 let bodySite=null,bodyStart=NaN,bodySpan=0,moonTextureSlot=NaN,activeDay='',phaseA=0,phaseB=0;
 function updateBodies(date,span){
  const ms=+date, start=Math.floor(ms/span)*span;
  if(location!==bodySite||start!==bodyStart||span!==bodySpan){
   const obs=new Astronomy.Observer(location.latitude,location.longitude,location.heightMetres||0);
   const prev=location===bodySite&&span===bodySpan&&start===bodyStart+span;
   const vector=(body,time)=>{
    const q=Astronomy.Equator(Astronomy.Body[body],time,obs,false,true);
    return new THREE.Vector3(...equatorialVector(q.ra*15,q.dec));
   };
   const a=new Date(start),b=new Date(start+span);
   for(const body of bodySprites.keys())ephemeris.set(body,{
    a:prev?ephemeris.get(body).b:vector(body,a),b:vector(body,b)
   });
   phaseA=prev?phaseB:Astronomy.Illumination('Moon',a).phase_fraction;phaseB=Astronomy.Illumination('Moon',b).phase_fraction;
   bodyStart=start;bodySite=location;bodySpan=span;
  }
  const t=(ms-start)/span;
  for(const [body,o] of bodySprites){
   const {a,b}=ephemeris.get(body);
   o.anchor.position.lerpVectors(a,b,t).normalize().multiplyScalar(radius-.25);
  }
  // The phase image is a small texture. Cap refresh even in fast comet replay.
  const phaseSpan=Math.max(600000,span),phaseSlot=Math.floor(ms/phaseSpan)*phaseSpan;
  if(phaseSlot!==moonTextureSlot){
   moonTextureSlot=phaseSlot;paintBody('Moon',new Date(phaseSlot));
  }
  moonFraction=phaseA+(phaseB-phaseA)*t;
  const sun=bodySprites.get('Sun').anchor.position;
  const horizonSun=sunDirection.copy(sun).normalize().applyQuaternion(celestialFrame.quaternion);
  sunAltitude=Math.asin(THREE.MathUtils.clamp(horizonSun.y,-1,1))/RAD;
  const day=date.toISOString().slice(0,10);
  if(day!==activeDay){active=activeShowers(date,events);activeDay=day;}
 }
 const sunDirection=new THREE.Vector3();
 for(const body of bodySprites.keys())if(body!=='Moon')paintBody(body,new Date());
 const cometVisuals=(events.comets||[]).filter(comet=>comet.elements.e>=0&&comet.elements.e<1).map(comet=>{
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(31*3),3));
  const line=new THREE.Line(geometry,new THREE.LineDashedMaterial({color:0x5acdb6,dashSize:.12,gapSize:.09,transparent:true,opacity:.68,depthWrite:false,toneMapped:false}));
  line.frustumCulled=false;line.name=comet.name+' equatorial orbit';celestialFrame.add(line);
  const c=doc.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');
  x.fillStyle='#9fffe1';x.beginPath();x.arc(34,42,8,0,TAU);x.fill();
  x.fillStyle='rgba(115,234,202,.46)';x.beginPath();x.moveTo(34,42);x.lineTo(8,8);x.lineTo(3,27);x.closePath();x.fill();
  const makeSprite=canvas=>{const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;return new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));};
  const sprite=makeSprite(c);sprite.center.set(34/512,1-42/128);sprite.scale.set(1.6,.4,1);sprite.name=comet.name+' comet proxy';celestialFrame.add(sprite);
  const caption=nameLabel(comet.name,'Comet name');celestialFrame.add(caption);
  return {comet,line,sprite,caption,pathDay:NaN,lastTime:NaN,a:new THREE.Vector3(),b:new THREE.Vector3()};
 });
 const DAY=86400000,HOUR=3600000;
 function updateComets(date,fast){
  const ms=+date,step=fast?6*HOUR:HOUR;
  const pathDay=Math.floor(ms/DAY)*DAY,start=Math.floor(ms/step)*step;
  for(const v of cometVisuals){
   const p=v.line.geometry.attributes.position;
   const eqAt=(time,out)=>{
    const point=cometEquatorial(v.comet,new Date(time));
    return out.set(...equatorialVector(point.ra,point.dec)).multiplyScalar(radius-.19);
   };
   if(pathDay!==v.pathDay){
    const point=new THREE.Vector3();
    for(let j=0;j<31;j++){eqAt(pathDay+(j-15)*DAY,point);p.setXYZ(j,point.x,point.y,point.z);}
    p.needsUpdate=true;
    const d=new Float32Array(31);for(let j=1;j<31;j++)d[j]=d[j-1]+Math.hypot(p.getX(j)-p.getX(j-1),p.getY(j)-p.getY(j-1),p.getZ(j)-p.getZ(j-1));
    const lengths=v.line.geometry.getAttribute('lineDistance');
    if(lengths){lengths.array.set(d);lengths.needsUpdate=true;}else v.line.geometry.setAttribute('lineDistance',new THREE.BufferAttribute(d,1));
    v.pathDay=pathDay;
   }
   if(start!==v.lastTime||step!==v.step){eqAt(start,v.a);eqAt(start+step,v.b);v.lastTime=start;v.step=step;}
   v.sprite.position.lerpVectors(v.a,v.b,(ms-start)/step).normalize().multiplyScalar(radius-.2);
   v.caption.position.copy(v.sprite.position);
  }
 }
 function showNamesChanged(){
  for(const v of cometVisuals)v.caption.visible=showNames;
  syncStarLayers();
 }
 function updateSky(date){
  orient(date);
  const fast=!!tour&&guideStage===4;
  updateBodies(date,fast?3*HOUR:60000);
  updateComets(date,fast);
 }
 const meteors=[];
 for(let i=0;i<12;i++){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const m=new THREE.LineBasicMaterial({color:0xc9efff,transparent:true,opacity:0,depthWrite:false,toneMapped:false});const line=new THREE.Line(g,m);line.visible=false;line.frustumCulled=false;group.add(line);meteors.push({line,age:2,life:1,start:null,end:null});}
 let nextMeteor=2;
 function spawnMeteor(){
  const candidates=active.filter(s=>horizonPoint(equatorialVector(s.ra,s.dec),1).y>eye);if(!candidates.length)return;
  const s=candidates[Math.floor(Math.random()*candidates.length)],radiant=horizonPoint(equatorialVector(s.ra,s.dec)).sub(new THREE.Vector3(0,eye,0)).normalize();
  const side=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).cross(radiant).normalize();
  const start=radiant.clone().multiplyScalar(.8).addScaledVector(side,.45).normalize();const end=start.clone().addScaledVector(side,.16).normalize();if(start.y<0||end.y<0)return;
  const meteor=meteors.find(m=>m.age>=m.life);if(!meteor)return;meteor.start=start;meteor.end=end;meteor.age=0;meteor.life=.65+Math.random()*.4;meteor.line.visible=true;
 }
 baseMap();updateSky(now());
 function now(){return live?new Date():new Date(fixedDate);}
 function refresh(){updateSky(now());syncStarLayers();uiTick=0;}
 const controls=doc.createElement('div');controls.style.cssText='display:grid;gap:8px;color:#d6edff;font:13px system-ui';
 const heading=doc.createElement('strong');heading.textContent='Jodrell Bank · live astronomical sky';controls.append(heading);
 const status=doc.createElement('div');status.style.cssText='max-width:340px;line-height:1.4';controls.append(status);
 const row=doc.createElement('div');row.style.cssText='display:flex;gap:6px;flex-wrap:wrap';controls.append(row);
 function button(label,fn){const b=doc.createElement('button');b.textContent=label;b.type='button';b.style.cssText='border:1px solid #5b9bb9;border-radius:7px;background:#102532;color:#e6f6ff;padding:7px;cursor:pointer';b.onclick=fn;row.append(b);return b;}
 button('Live now',()=>{tour=null;featuredName=null;clearLook();delete group.userData.tourTarget;group.userData.seated=false;demo=false;live=true;refresh();});button('Tonight · 22:00 UTC',()=>{live=false;fixedDate=new Date();fixedDate.setUTCHours(22,0,0,0);refresh();});
 const dateInput=doc.createElement('input');dateInput.type='datetime-local';dateInput.setAttribute('aria-label','Sky date and time in UTC');dateInput.value=new Date().toISOString().slice(0,16);dateInput.style.cssText='max-width:220px';controls.append(dateInput);
 dateInput.onchange=()=>{const date=new Date(dateInput.value+'Z');if(!Number.isNaN(date.getTime())){live=false;fixedDate=date;refresh();}};
 const locationGrid=doc.createElement('div');
 locationGrid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;max-height:180px;overflow-y:auto';

 const toolbar=doc.createElement('div');toolbar.style.cssText='display:flex;gap:4px;align-items:center';
 const timeChip=doc.createElement('button'),siteChip=doc.createElement('button');
 const modeButton=doc.createElement('button'),pinButton=doc.createElement('button');
 toolbar.append(timeChip,siteChip,modeButton,pinButton);
 modeButton.type=pinButton.type='button';modeButton.title='Toggle sky highlights';
 pinButton.title='Pin or unpin the constellation or planet you are looking at';
 function syncLookControls(){
  const text=focusMode?'Sky: Focus':tour?'Sky: Featured':'Sky: Full';
  if(modeButton.textContent!==text)modeButton.textContent=text;
  modeButton.setAttribute('aria-pressed',String(focusMode));
  pinButton.hidden=!focusMode;
  const target=aimed||pinned,[,name]=split(target);
  pinButton.disabled=!target;
  const label=target?(target===pinned?'Unpin '+name:'Pin '+name):'Look to highlight';
  if(pinButton.textContent!==label)pinButton.textContent=label;
 }
 function togglePin(id=aimed||pinned){if(!focusMode||!allowed(id))return false;pinned=pinned===id?null:id;syncLookControls();return true;}
 modeButton.onclick=()=>{focusMode=!focusMode;clearLook();if(focusMode)for(const o of bodySprites.values())o.reveal=0;syncStarLayers();};
 pinButton.onclick=()=>togglePin();
 // Listen only on the render canvas. Dragging the view, UI controls, and
 // clicks outside an active planetarium do not pin anything.
 let pressed=null;
 const down=e=>{if(activeViewer&&focusMode&&e.isPrimary&&e.button===0)pressed={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};};
 const motion=e=>{if(pressed?.id===e.pointerId&&(Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)>6||Math.hypot(e.movementX||0,e.movementY||0)>6))pressed.moved=true;};
 const upPointer=e=>{const tap=pressed?.id===e.pointerId&&!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<=6;pressed=null;if(activeViewer&&tap&&aimed)togglePin(aimed);};
 const cancelPointer=()=>{pressed=null;};
 for(const [event,fn] of [['pointerdown',down],['pointermove',motion],['pointerup',upPointer],['pointercancel',cancelPointer],['lostpointercapture',cancelPointer]])interactionElement?.addEventListener(event,fn);
 syncLookControls();
 siteChip.textContent=location.name;timeChip.textContent='Time · UTC';
 const popup=doc.createElement('section');popup.setAttribute('role','dialog');popup.style.cssText='display:none;position:fixed;right:12px;top:64px;width:min(300px,88vw);padding:12px;background:#17140f;color:#ffe9ad;border:1px solid #a78040;border-radius:8px;z-index:100;pointer-events:auto';
 toolbar.append(popup);
 function openPicker(label,items){popup.replaceChildren();const heading=doc.createElement('strong');heading.textContent=label;const close=doc.createElement('button');close.textContent='Close';close.style.float='right';close.onclick=()=>popup.style.display='none';popup.append(heading,close,...items);popup.style.display='block';}
 function chooseSite(site){
  if(!site||!observerValid(site))return;
  location={...site};siteChip.textContent=site.name;clearLook();
 }
 for(const site of observingSites(observer)){const item=doc.createElement('button');item.textContent=site.name;item.onclick=()=>{chooseSite(site);refresh();popup.style.display='none';};locationGrid.append(item);}
 siteChip.onclick=()=>openPicker('Observatory',[locationGrid]);
 const apply=doc.createElement('button');apply.textContent='Set UTC time';dateInput.onchange=null;
 apply.onclick=()=>{const d=new Date(dateInput.value+'Z');if(!Number.isFinite(+d))return;tour=null;featuredName=null;clearLook();group.userData.seated=false;delete group.userData.tourTarget;demo=false;live=false;fixedDate=d;refresh();popup.style.display='none';};
 const liveButton=row.children[0];timeChip.onclick=()=>{dateInput.value=now().toISOString().slice(0,16);openPicker('Date and time (UTC)',[dateInput,apply,liveButton]);};liveButton.onclick=()=>{tour=null;featuredName=null;clearLook();group.userData.seated=false;demo=false;delete group.userData.tourTarget;live=true;refresh();popup.style.display='none';};
 row.style.display='none';dateInput.remove();
 toolbar.addEventListener('keydown',e=>{if(e.key==='Escape')popup.style.display='none';});
 function toggle(label,value,fn){const wrap=doc.createElement('label'),input=doc.createElement('input');input.type='checkbox';input.checked=value;input.onchange=()=>fn(input.checked);wrap.append(input,doc.createTextNode(' '+label));controls.append(wrap);}
 toggle('Constellation lines',true,v=>{showLines=v;syncStarLayers();});toggle('Names',true,v=>{showNames=v;showNamesChanged();});toggle('Accelerated meteor illustration',false,v=>{demo=v;nextMeteor=.5;});
 const note=doc.createElement('small');note.textContent='Calculated sky, not a telescope stream. Comet paths are two-body approximations; meteor streaks are illustrative. Calendar: IMO '+events.reviewedYear+'.';controls.append(note);
 let landscape=null,landscapeEnabled=false,landscapeData=null;
 const lakeToggle=doc.createElement('button');lakeToggle.type='button';lakeToggle.textContent='Landscape · loading';lakeToggle.disabled=true;controls.append(lakeToggle);
 const height=(x,z)=>.08+1.85*Math.exp(-((x+6.5)**2+(z+2.2)**2)/15)+.7*Math.exp(-((x-6)**2+(z-3)**2)/18);
 if(definition.landscape&&GLTFLoader?.prototype?.loadAsync){
  const [asset,data,lod]=await Promise.all([new GLTFLoader().loadAsync(new URL(definition.landscape,base).href),json(definition.landscapeCollisions),loadLakeIndexLOD(signal)]);
  landscape=asset.scene;landscape.name='Planetarium mountain lake';landscapeData=data;applyLakeIndexLOD(THREE,landscape,lod);group.add(landscape);

  landscapeEnabled=true;floor.visible=false;lakeToggle.disabled=false;lakeToggle.textContent='Landscape · on';
  lakeToggle.onclick=()=>{landscapeEnabled=!landscapeEnabled;landscape.visible=landscapeEnabled;floor.visible=!landscapeEnabled;lakeToggle.textContent='Landscape · '+(landscapeEnabled?'on':'off');if(landscapeEnabled)group.userData.landscapeEntry=true;};
 }else lakeToggle.textContent='Landscape unavailable';
 const tourCaption=doc.createElement('p');controls.append(tourCaption);
 return {group,controls,toolbar,events,getObserver:()=>({...location}),deactivate(){activeViewer=false;pressed=null;clearLook();popup.style.display='none';delete group.userData.tourTarget;delete group.userData.landscapeEntry;},
  surface(pos,parent){if(!landscapeEnabled)return null;const x=pos.x-parent.position.x,z=pos.z-parent.position.z,l=landscapeData.lookout;return parent.position.y+(Math.abs(x-l.x)<l.sx/2&&Math.abs(z-l.z)<l.sz/2?l.y:height(x,z))+.035;},
  checkCollision(next,current,radius,parent){if(!landscapeEnabled)return false;const x=next.x-parent.position.x,z=next.z-parent.position.z,c=landscapeData.lake;
   if(Math.hypot(x,z)>11.1-radius)return true;
   if((x/(c.rx+radius))**2+((z-c.z)/(c.rz+radius))**2<1)return true;
   for(const t of landscapeData.trunks)if(Math.hypot(x-t.x,z-t.z)<radius+t.radius)return true;
   const l=landscapeData.lookout;if(x>l.x-l.sx/2-radius&&x<l.x+l.sx/2+radius&&(Math.abs(z-(l.z-l.sz/2))<radius+.06||Math.abs(z-(l.z+l.sz/2))<radius+.06))return true;
   return false;
  },
  setMode(mode){chooseSite(mode?.observer);focusMode=true;for(const o of bodySprites.values())o.reveal=0;tour=mode?.kind==='day-tour'?mode:null;guideElapsed=0;guideFocus=-1;guideStage=-1;showerSite=null;focusSite=null;featuredName=null;clearLook();live=true;demo=false;group.userData.seated=!!tour;const midnight=new Date();midnight.setUTCHours(0,0,0,0);tourMidnight=+midnight;delete group.userData.tourTarget;
   if(tour){landscapeEnabled=false;if(landscape)landscape.visible=false;floor.visible=true;lakeToggle.textContent='Landscape · off';delete group.userData.landscapeEntry;group.userData.tourTarget=new THREE.Vector3(0,7,-9);}
   refresh();tourCaption.textContent=tour?'Starting · A day beneath the stars':'Live sky at '+location.name;},
  activate(){activeViewer=true;intro=0;brightness=0;if(landscapeEnabled)group.userData.landscapeEntry=true;refresh();},
  update(delta){if(disposed||!group.visible)return;intro+=delta;brightness=Math.min(1,Math.max(0,(intro-.55)/.6));for(const v of cometVisuals){v.sprite.material.opacity=brightness;v.caption.visible=showNames;v.caption.material.opacity=brightness;v.line.material.opacity=brightness*.68;}
   if(tour?.kind==='day-tour'){
    guideElapsed+=delta;live=false;const daySeconds=120,showerSeconds=18,cometSeconds=26,showerCount=3;
    const stage=guideElapsed<daySeconds?0:guideElapsed<daySeconds+showerSeconds*showerCount?1+Math.floor((guideElapsed-daySeconds)/showerSeconds):4;
    if(guideElapsed>=daySeconds+showerSeconds*showerCount+cometSeconds){tour=null;featuredName=null;clearLook();live=true;demo=false;delete group.userData.tourTarget;group.userData.seated=false;refresh();tourCaption.textContent='Show complete · returned to live system time at '+location.name;}
    else{
     group.userData.seated=true;
     if(stage!==0)featuredName=null;
     if(stage===0){fixedDate=new Date(tourMidnight+Math.min(1,guideElapsed/daySeconds)*DAY);
      const focus=Math.floor(guideElapsed/15);if(focus!==guideFocus||focusSite!==location){guideFocus=focus;focusSite=location;const rot=skyRotation(fixedDate,location);const list=guideCandidates.filter(c=>toHorizon(equatorialVector(...c.position),rot).up>.15);const c=list[focus%Math.max(1,list.length)];featuredName=c?.name??null;if(c){orient(fixedDate);group.userData.tourTarget=horizonPoint(equatorialVector(...c.position));}else delete group.userData.tourTarget;tourCaption.textContent='A day above '+location.name+' · 24 hours in two minutes'+(c?' · Featured: '+c.name:'')+' · stars remain visible in daylight for study.';}
     }else if(stage<4){const names=['Quadrantids','Perseids','Geminids'],shower=events.meteorShowers.find(x=>x.name===names[stage-1]);if(shower&&(stage!==guideStage||showerSite!==location)){showerSite=location;const date=new Date(events.reviewedYear+'-'+shower.peak+'T02:00:00Z');for(let h=0;h<24;h++){date.setUTCHours(h);if(toHorizon(equatorialVector(shower.ra,shower.dec),skyRotation(date,location)).up>.4)break;}fixedDate=date;demo=true;tourCaption.textContent=shower.name+' · calendar peak demonstration · accelerated illustrative meteors, not a prediction of individual streaks.';if(stage!==guideStage){orient(date);group.userData.tourTarget=horizonPoint(equatorialVector(shower.ra,shower.dec));nextMeteor=0;}}}
     else{demo=false;const comet=events.comets?.[0];if(comet)fixedDate=new Date((comet.elements.tp-2440587.5)*86400000+(guideElapsed-daySeconds-showerSeconds*3-cometSeconds/2)*86400000*2);const pos=comet&&stage!==guideStage?cometEquatorial(comet,fixedDate):null;tourCaption.textContent=(comet?.name||'Comet')+' · replay near perihelion · approximate orbit; tail and marker enlarged for explanation.';if(pos&&stage!==guideStage){orient(fixedDate);group.userData.tourTarget=horizonPoint(equatorialVector(pos.ra,pos.dec));}}
     guideStage=stage;
    }
   }
   currentDate=now();uiTick-=delta;updateSky(currentDate);
   updateLook(delta);syncStarLayers(delta);
   for(const body of ['Sun','Moon']){
    const lamp=lamps[body];
    lamp.position.copy(bodySprites.get(body).anchor.position).applyQuaternion(celestialFrame.quaternion);
    const altitudeFactor=Math.max(0,lamp.position.y/lamp.position.length());
    lamp.intensity=brightness*altitudeFactor*(body==='Sun'?380:5*moonFraction);
    lamp.position.y+=eye;
   }
   if(uiTick<=0){timeChip.textContent=currentDate.toISOString().slice(11,16)+" UTC";const names=active.map(s=>s.name).join(', ')||'no major shower in the supplied calendar';status.textContent=location.name+' · '+currentDate.toISOString().replace('T',' ').slice(0,19)+' UTC · '+(live?'LIVE':'SELECTED TIME')+' · '+names+(sunAltitude>0?' · Daylight: stars shown for study.':'')+(currentDate.getUTCFullYear()!==events.reviewedYear?' · Review event dates for this year.':'');uiTick=1;}
   nextMeteor-=delta;if(nextMeteor<=0){spawnMeteor();const rate=active.reduce((n,s)=>n+s.zhr,0)/3600;nextMeteor=demo ? .7+Math.random()*1.3 : Math.max(4,1/Math.max(.001,rate));}
   for(const m of meteors){if(m.age>=m.life)continue;m.age+=delta;const t=Math.min(1,m.age/m.life),head=m.start.clone().lerp(m.end,t).normalize(),tail=m.start.clone().lerp(m.end,Math.max(0,t-.18)).normalize(),a=m.line.geometry.attributes.position;a.setXYZ(0,head.x*(radius-.1),eye+head.y*(radius-.1),head.z*(radius-.1));a.setXYZ(1,tail.x*(radius-.1),eye+tail.y*(radius-.1),tail.z*(radius-.1));a.needsUpdate=true;m.line.material.opacity=Math.sin(t*Math.PI);if(t>=1)m.line.visible=false;}
  },
  dispose(){if(disposed)return;disposed=true;activeViewer=false;for(const {nodes} of cues.values())nodes.dispose();for(const [event,fn] of [['pointerdown',down],['pointermove',motion],['pointerup',upPointer],['pointercancel',cancelPointer],['lostpointercapture',cancelPointer]])interactionElement?.removeEventListener(event,fn);controls.remove();}
 };
}
