import {createSkyClouds} from './sky-clouds.mjs';
import {createSkySettings,loadSettings,loadObserver} from './sky-settings.mjs';
import * as Astronomy from './astronomy-engine.mjs';
const RAD=Math.PI/180,TAU=2*Math.PI;
export function observerValid(o){return Number.isFinite(o.latitude)&&Math.abs(o.latitude)<=90&&Number.isFinite(o.longitude)&&Math.abs(o.longitude)<=180;}
import {observingSites} from './observing-sites.mjs';
export {observingSites};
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
export async function createPlanetarium({THREE,GLTFLoader,base,definition,observer,signal,camera,interactionElement,release,onExit,document:doc=globalThis.document}){
 const json=async path=>{const r=await fetch(new URL(path,base),{signal,cache:'no-store'});if(!r.ok)throw Error('Sky catalogue HTTP '+r.status);return r.json();};
 const [stars,constellations,events]=await Promise.all([json(definition.stars),json(definition.constellations),json(definition.events)]);
 const group=new THREE.Group();group.name='Dome_Interior_Planetarium';
 let tour=null,guideElapsed=0,guideFocus=-1,guideStage=-1,tourMidnight=0,showerSite=null,focusSite=null,featuredName=null;
 const prefs=loadSettings(doc);
 let location={...(loadObserver(doc)||observer)},live=true,fixedDate=new Date(),demo=false,disposed=false,intro=0,uiTick=0,brightness=0;
 const radius=11.55,eye=2.0;
 const canvas=doc.createElement('canvas');canvas.width=4096;canvas.height=2048;const ctx=canvas.getContext('2d');
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.wrapS=THREE.RepeatWrapping;
 const skyMaterial=new THREE.MeshBasicMaterial({map:texture,side:THREE.BackSide,color:0x000000,fog:false,toneMapped:false});
 const geometry=new THREE.SphereGeometry(radius,128,64);const attr=geometry.attributes.position,uv=geometry.attributes.uv;
 const eq=new Float32Array(attr.count*3);
 for(let i=0;i<attr.count;i++){const v=equatorialVector(uv.getX(i)*360,(uv.getY(i)-.5)*180);eq.set(v,i*3);}
 const sky=new THREE.Mesh(geometry,skyMaterial);sky.name='Full-sphere astronomical projection';sky.frustumCulled=false;sky.userData.holoDelay=.22;group.add(sky);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(11.7,128),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.DoubleSide,fog:false}));
 floor.rotation.x=-Math.PI/2;floor.position.y=.055;floor.name='Planetarium full black circular floor';floor.userData.holoDelay=0;group.add(floor);
 const clouds=createSkyClouds(THREE,doc,eye,radius);group.add(clouds.mesh);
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
 const names=[...new Set([...Object.keys(bodyColors),...constellations.constellations.map(c=>c.name),...(events.comets||[]).map(c=>c.name)])];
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
 // Hide a whole plate instead of letting a billboard get sliced by the
 // projection sphere, floor, near plane or screen edge.
 const labelEye=new THREE.Vector3(),labelOrigin=new THREE.Vector3();
 const labelAnchor=new THREE.Vector3(),labelCorner=new THREE.Vector3(),labelProjected=new THREE.Vector3();
 let showLabels=false;
 function beginLabelBounds(){
  showLabels=false;if(!activeViewer||!camera)return;
  camera.updateWorldMatrix(true,false);group.updateWorldMatrix(true,false);
  labelEye.setFromMatrixPosition(camera.matrixWorld);
  labelOrigin.set(0,eye,0).applyMatrix4(group.matrixWorld);
  const y=labelEye.y-labelOrigin.y;
  showLabels=y>-eye-.1&&y<radius&&labelEye.distanceToSquared(labelOrigin)<radius*radius;
 }
 function drawLabel(label,wanted){
  label.userData.wanted=!!wanted;label.visible=false;
  if(!wanted||!showLabels)return;
  label.getWorldPosition(labelAnchor).applyMatrix4(camera.matrixWorldInverse);
  const distance=-labelAnchor.z;
  if(distance<=camera.near||distance>=camera.far)return;
  const width=label.scale.x*distance,height=label.scale.y*distance;
  for(let i=0;i<4;i++){
   labelCorner.set(labelAnchor.x+((i&1)-label.center.x)*width,labelAnchor.y+((i>>1)-label.center.y)*height,labelAnchor.z);
   labelProjected.copy(labelCorner).applyMatrix4(camera.projectionMatrix);
   if(Math.abs(labelProjected.x)>.971||Math.abs(labelProjected.y)>.971)return;
   labelCorner.applyMatrix4(camera.matrixWorld);
   if(labelCorner.y<labelOrigin.y-eye+.07||labelCorner.distanceToSquared(labelOrigin)>(radius-.02)**2)return;
  }
  label.visible=true;
 }
 // The line nodes already mark these catalogue stars. Don't draw a second
 // copy behind them: the two radii separate on a walking camera.
 const keyOf=(ra,dec)=>(((ra%360)+360)%360).toFixed(4)+','+dec.toFixed(4);
 const vertices=new Map();
 const preferredGuide=['Ursa Major','Cassiopeia','Orion','Cygnus','Leo','Scorpius','Taurus','Gemini'];
 const zodiac=new Set(['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpius','Sagittarius','Capricornus','Aquarius','Pisces']);
 const guideSet=new Set(preferredGuide);
 const category=name=>zodiac.has(name)?'zodiac':'other';
 const automatic=name=>prefs.density==='all'||guideSet.has(name)||zodiac.has(name)||name===featuredName;
 const guideCandidates=constellations.constellations.filter(c=>preferredGuide.includes(c.name));
 const cueData=new Map();
 for(const constellation of constellations.constellations){
  const cue=cueData.get(constellation.name)||{vertices:new Map(),segments:[]};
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
      cue.segments.push(...start.toArray(),...end.toArray());start=end;
     }
    }
    previous=direction;
   }
  }
  if(cue.vertices.size)cueData.set(constellation.name,cue);
 }
 // Merge separately drawn panels with the same name (Serpens).
 // Place the name on an actual node, not in the space between panels.
 for(const cue of cueData.values()){
  const mean=new THREE.Vector3();for(const v of cue.vertices.values())mean.add(v);mean.normalize();
  let best=-Infinity,nearest;
  for(const v of cue.vertices.values()){const d=v.dot(mean);if(d>best){best=d;nearest=v;}}
  cue.anchor=nearest.clone().multiplyScalar(radius-.31);
 }
 const starNodes=new THREE.InstancedMesh(new THREE.SphereGeometry(.022,10,8),new THREE.MeshBasicMaterial({color:0xd9e9ff,toneMapped:false,fog:false}),vertices.size);
 let index=0;
 for(const direction of vertices.values())starNodes.setMatrixAt(index++,new THREE.Matrix4().makeTranslation(...direction.clone().multiplyScalar(radius-.08).toArray()));
 starNodes.name='Constellation stars';celestialFrame.add(starNodes);
 const lineMaterial=new THREE.LineBasicMaterial({color:0x69adff,transparent:true,depthWrite:false,opacity:.36});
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
  const lines=new THREE.LineSegments(geometry,lineMaterial.clone());lines.name='Featured lines';root.add(lines);
  const label=nameLabel(name,'Featured name');label.position.copy(cue.anchor);root.add(label);
  const entry={root,nodes,lines,label,strength:0,hint:0};cues.set(name,entry);return entry;
 }
 const annotationKey='copper-corner:planetarium:annotations:v1';
 const annotations=new Map();
 let aimed=null,pendingAim=null,pendingAge=0,activeViewer=false;
 const viewer=new THREE.Vector3(),look=new THREE.Vector3(),ray=new THREE.Vector3();
 const targetWorld=new THREE.Vector3(),frameRotation=new THREE.Quaternion();
 const starReach=Math.cos(5*RAD),starRetain=Math.cos(6.7*RAD),bodyReach=Math.cos(6*RAD),bodyRetain=Math.cos(8*RAD);
 const key=(kind,name)=>kind+':'+name;
 function split(id){return [id?.split(':',1)[0],id?.slice((id?.indexOf(':')??-1)+1)];}
 function allowed(id){
  if(!id)return false;
  const [kind,name]=split(id);
  return kind==='body'?bodySprites.has(name):kind==='comet'?cometVisuals.some(v=>v.comet.name===name):kind==='stars'&&cueData.has(name);
 }
 function clearLook(){aimed=pendingAim=null;pendingAge=0;}
 function restoreAnnotations(){
  try{
   const raw=doc.defaultView?.localStorage?.getItem(annotationKey);if(raw==null)return;
   const states=JSON.parse(raw);if(!Array.isArray(states))return;
   annotations.clear();
   for(const row of states.slice(0,180)){
    if(!Array.isArray(row)||typeof row[0]!=='string'||!allowed(row[0]))continue;
    const last=split(row[0])[0]==='stars'?2:1;
    if(Number.isInteger(row[1])&&row[1]>=0&&row[1]<=last)annotations.set(row[0],row[1]);
   }
  }catch{} // Storage may be blocked by a host embed; in-memory choices still work.
 }
 function saveAnnotations(){
  try{doc.defaultView?.localStorage?.setItem(annotationKey,JSON.stringify([...annotations]));}catch{}
 }
 function updateLook(dt){
  if(!camera)return;
  if(!allowed(aimed))aimed=null;
  camera.getWorldPosition(viewer);camera.getWorldDirection(look);
  const frameOrigin=celestialFrame.getWorldPosition(targetWorld);
  viewer.sub(frameOrigin).applyQuaternion(celestialFrame.getWorldQuaternion(frameRotation).invert());
  look.applyQuaternion(frameRotation);
  let next=null,best=-Infinity;
  function offer(kind,name,dot){
   const id=key(kind,name),stars=kind==='stars';
   const threshold=stars?(aimed===id?starRetain:starReach):(aimed===id?bodyRetain:bodyReach);
   const rank=dot+(kind==='body'?.0004:0);
   if(dot>=threshold&&rank>best){best=rank;next=id;}
  }
  // Score the actual drawn polyline segments, including from off-centre
  // positions. Never add an aim zone at a separate catalogue midpoint.
  for(const [name,cue] of cueData){
   const s=cue.segments;let dot=-1;
   for(let i=0;i<s.length;i+=6){
    const x=s[i]-viewer.x,y=s[i+1]-viewer.y,z=s[i+2]-viewer.z,dx=s[i+3]-s[i],dy=s[i+4]-s[i+1],dz=s[i+5]-s[i+2];
    const along=x*look.x+y*look.y+z*look.z,slope=dx*look.x+dy*look.y+dz*look.z;
    const d=dx*dx+dy*dy+dz*dz-slope*slope;
    const t=d>1e-10?Math.max(0,Math.min(1,(along*slope-x*dx-y*dy-z*dz)/d)):0;
    const hit=(along+t*slope)/Math.hypot(x+t*dx,y+t*dy,z+t*dz);
    if(hit>dot)dot=hit;
   }
   if(!s.length)dot=ray.copy(cue.anchor).sub(viewer).normalize().dot(look);
   offer('stars',name,dot);
  }
  if(prefs.planets)for(const [name,body] of bodySprites)offer('body',name,ray.copy(body.anchor.position).sub(viewer).normalize().dot(look));
  if(prefs.comets)for(const v of cometVisuals)offer('comet',v.comet.name,ray.copy(v.sprite.position).sub(viewer).normalize().dot(look));
  if(next!==pendingAim){pendingAim=next;pendingAge=0;}
  else pendingAge+=dt;
  if(pendingAge>=.11)aimed=pendingAim;
 }
 function ensurePreferenceCues(){
  for(const name of cueData.keys()){
   const cat=category(name);
   if((prefs[cat+'Boost']||(prefs.keyStars&&guideSet.has(name)))||
     (automatic(name)&&(prefs[cat+'Lines']||(prefs.names&&prefs[cat+'Names']))))getCue(name);
  }
 }
 function syncStarLayers(dt=0){
  const ambient=.64;
  syncLabelSize();beginLabelBounds();
  sky.material.color.setScalar(brightness*ambient);
  starNodes.material.color.set(0xd9e9ff).multiplyScalar(brightness*ambient);
  const [kind,target]=split(aimed);
  if(featuredName&&prefs.names&&prefs[category(featuredName)+'Names'])getCue(featuredName);
  if(kind==='stars')getCue(target);
  for(const [id,state] of annotations)if(state>0&&split(id)[0]==='stars')getCue(split(id)[1]);
  const fade=(value,to)=>value+(to-value)*(1-Math.exp(-dt*(to>value?7:5)));
  cueRoot.visible=false;
  for(const [name,entry] of cues){
   const id=key('stars',name),cat=category(name),state=annotations.get(id)||0;
   const inView=kind==='stars'&&target===name&&prefs[cat+'Highlight'];
   const boost=prefs[cat+'Boost']||(prefs.keyStars&&guideSet.has(name));
   const showName=annotations.has(id)?state>0:(prefs.names&&prefs[cat+'Names']&&automatic(name));
   const showLines=annotations.has(id)?state===2:(prefs[cat+'Lines']&&automatic(name));
   entry.strength=fade(entry.strength,inView?1:boost?.44:0);
   entry.hint=fade(entry.hint,inView?1:0);
   const hint=entry.hint>.025;
   entry.root.visible=showName||showLines||hint||entry.strength>.012;
   if(entry.root.visible)cueRoot.visible=true;
   entry.nodes.visible=entry.strength>.012;entry.nodes.material.opacity=brightness*entry.strength;entry.nodes.renderOrder=inView?5:0;
   entry.nodes.material.color.set(inView?0xffffff:0xc6ddff);
   entry.lines.visible=showLines||hint;
   entry.lines.material.opacity=brightness*(showLines?(inView?.86:.48):.26*entry.hint);entry.lines.renderOrder=inView?5:0;entry.label.renderOrder=6;
   drawLabel(entry.label,showName||(prefs.gazeNames&&hint));entry.label.material.opacity=brightness*(showName?1:.42*entry.hint);
  }
  for(const [name,o] of bodySprites){
   const id=key('body',name);
   o.reveal=fade(o.reveal,prefs.planets&&prefs.objectHints&&aimed===id?1:0);o.anchor.visible=prefs.planets;o.sprite.renderOrder=aimed===id?5:0;o.label.renderOrder=6;
   o.sprite.material.opacity=brightness*(ambient+(1-ambient)*o.reveal);
   const showName=annotations.has(id)?annotations.get(id)===1:prefs.names&&prefs.planetNames;
   drawLabel(o.label,prefs.planets&&(showName||(prefs.gazeNames&&o.reveal>.025)));o.label.material.opacity=brightness*(showName?1:.42*o.reveal);
  }
  for(const v of cometVisuals){
   const id=key('comet',v.comet.name);
   v.reveal=fade(v.reveal,prefs.comets&&prefs.objectHints&&aimed===id?1:0);v.sprite.renderOrder=aimed===id?5:0;v.caption.renderOrder=6;
   v.sprite.material.opacity=brightness*(ambient+(1-ambient)*v.reveal);
   v.line.material.opacity=prefs.comets?brightness*(.5+.2*v.reveal):0;
   v.sprite.material.opacity*=Number(prefs.comets);
   const showName=annotations.has(id)?annotations.get(id)===1:prefs.names&&prefs.cometNames;
   drawLabel(v.caption,prefs.comets&&(showName||(prefs.gazeNames&&v.reveal>.025)));v.caption.material.opacity=brightness*(showName?1:.42*v.reveal);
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
  return {comet,line,sprite,caption,reveal:0,pathDay:NaN,lastTime:NaN,a:new THREE.Vector3(),b:new THREE.Vector3()};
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
 function updateSky(date){
  orient(date);
  const fast=!!tour&&guideStage===4;
  updateBodies(date,fast?3*HOUR:60000);
  updateComets(date,fast);
 }
 const meteors=[];
 for(let i=0;i<20;i++){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const m=new THREE.LineBasicMaterial({color:0xc9efff,transparent:true,opacity:0,depthWrite:false,toneMapped:false});const line=new THREE.Line(g,m);line.visible=false;line.frustumCulled=false;group.add(line);meteors.push({line,age:2,life:1,start:null,end:null});}
 let nextMeteor=2;
 function spawnMeteor(){
  const candidates=active.filter(s=>horizonPoint(equatorialVector(s.ra,s.dec),1).y>eye);if(!candidates.length)return;
  const s=candidates[Math.floor(Math.random()*candidates.length)],radiant=horizonPoint(equatorialVector(s.ra,s.dec)).sub(new THREE.Vector3(0,eye,0)).normalize();
  const side=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).cross(radiant).normalize();
  const spread=1+(Math.random()*2-1)*prefs.variation*.7,size=.16*prefs.trail*spread;
  const start=radiant.clone().multiplyScalar(.8).addScaledVector(side,.45).normalize();const end=start.clone().addScaledVector(side,size).normalize();if(start.y<0||end.y<0)return;
  const meteor=meteors.find(m=>m.age>=m.life);if(!meteor)return;meteor.start=start;meteor.end=end;meteor.age=0;meteor.life=.65+Math.random()*.4;meteor.tail=Math.min(.45,.18*spread*prefs.trail);meteor.line.visible=true;
 }
 baseMap();updateSky(now());
 function now(){return live?new Date():new Date(fixedDate);}
 function refresh(){updateSky(now());syncStarLayers();uiTick=0;}
 const controls=doc.createElement('div');controls.style.cssText='display:grid;gap:8px;color:#d6edff;font:13px system-ui';
 const heading=doc.createElement('strong');heading.textContent='Astronomical sky';controls.append(heading);
 const status=doc.createElement('div');status.style.cssText='max-width:340px;line-height:1.4';controls.append(status);
 const actionButton=doc.createElement('button');actionButton.type='button';
 function syncLookControls(){
  const [kind,name]=split(aimed),state=annotations.get(aimed)||0;
  const label=!aimed?'Look at the sky':state===0?'Show name':kind==='stars'&&state===1?'Keep lines':'Clear';
  if(actionButton.dataset.skyTarget!==(name||''))actionButton.dataset.skyTarget=name||'';
  actionButton.disabled=!aimed;
  if(actionButton.textContent!==label)actionButton.textContent=label;
 }
 function cycleTarget(id=aimed){
  if(!activeViewer||!allowed(id))return false;
  const last=split(id)[0]==='stars'?2:1;
  annotations.set(id,((annotations.get(id)||0)+1)%(last+1));
  saveAnnotations();syncStarLayers();return true;
 }
 actionButton.onclick=()=>cycleTarget();
 // Observe only taps on the render canvas, not a manual camera drag.
 let pressed=null;
 const down=e=>{if(activeViewer&&e.isPrimary&&e.button===0)pressed={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,target:aimed};};
 const motion=e=>{if(pressed?.id===e.pointerId&&(Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)>6||Math.hypot(e.movementX||0,e.movementY||0)>6))pressed.moved=true;};
 const upPointer=e=>{const tap=pressed?.id===e.pointerId&&!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<=6;const target=pressed?.target;pressed=null;if(tap&&target&&target===aimed)cycleTarget(target);};
 const cancelPointer=()=>{pressed=null;};
 const inputHandlers=[['pointerdown',down],['pointermove',motion],['pointerup',upPointer],['pointercancel',cancelPointer],['lostpointercapture',cancelPointer]];
 for(const [event,fn] of inputHandlers)interactionElement?.addEventListener(event,fn);
 syncLookControls();
 function chooseSite(site){
  if(!site||!observerValid(site))return;
  location={...site};clearLook();focusSite=null;showerSite=null;
 }
 const note=doc.createElement('small');note.textContent='Calculated sky, not a telescope stream. Comet paths are two-body approximations; meteor streaks are illustrative. Calendar: IMO '+events.reviewedYear+'.';controls.append(note);
 const tourCaption=doc.createElement('p');controls.append(tourCaption);
 const skyModal=createSkySettings({doc,preferences:prefs,getObserver:()=>({...location}),getSites:()=>observingSites(observer),
  setObserver(site){chooseSite(site);refresh();if(!tour)tourCaption.textContent='Live sky at '+location.name;},
  clearPins(){annotations.clear();saveAnnotations();syncStarLayers();},
  onSettings(k){if(k==='preset'){clearLook();for(const cue of cues.values())cue.strength=cue.hint=0;for(const o of bodySprites.values())o.reveal=0;for(const v of cometVisuals)v.reveal=0;}ensurePreferenceCues();syncStarLayers();if(k==='meteors'||k==='preset'){nextMeteor=0;if(!prefs.meteors)for(const m of meteors){m.age=m.life;m.line.visible=false;}}},
  onOpen(){pressed=null;syncLookControls();},onExit,skyInfo:controls,targetAction:actionButton});
 ensurePreferenceCues();
 return {group,controls,settingsTrigger:skyModal.trigger,modalOpen:skyModal.isOpen,events,getObserver:()=>({...location}),deactivate(){activeViewer=false;for(const label of skyLabels)label.visible=false;skyModal.close();pressed=null;clearLook();delete group.userData.tourTarget;},
  checkCollision(next,current,playerRadius,parent){
   const boundary=radius-.25-Math.max(0,playerRadius||0);
   const nextR=Math.hypot(next.x-parent.position.x,next.z-parent.position.z);
   const currentR=Math.hypot(current.x-parent.position.x,current.z-parent.position.z);
   return nextR>boundary&&nextR>currentR;
  },
  preview(mode){activeViewer=false;intro=0;brightness=0;this.setMode(mode);},
  setMode(mode){chooseSite(mode?.observer);restoreAnnotations();for(const o of bodySprites.values())o.reveal=0;for(const v of cometVisuals)v.reveal=0;for(const cue of cues.values())cue.strength=cue.hint=0;tour=mode?.kind==='day-tour'?mode:null;guideElapsed=0;guideFocus=-1;guideStage=-1;showerSite=null;focusSite=null;featuredName=null;clearLook();live=true;demo=false;group.userData.seated=!!tour;const midnight=new Date();midnight.setUTCHours(0,0,0,0);tourMidnight=+midnight;delete group.userData.tourTarget;
   if(tour){group.userData.tourTarget=new THREE.Vector3(0,7,-9);}
   refresh();tourCaption.textContent=tour?'Starting · A day beneath the stars':'Live sky at '+location.name;},
  activate({preview=false}={}){activeViewer=true;if(!preview){intro=0;brightness=0;}refresh();},
  update(delta){if(disposed||!group.visible)return;intro+=delta;brightness=Math.min(1,Math.max(0,(intro-.55)/.6));
   if(activeViewer&&tour?.kind==='day-tour'){
    guideElapsed+=delta;live=false;const daySeconds=120,showerSeconds=18,cometSeconds=26,showerCount=3;
    const stage=guideElapsed<daySeconds?0:guideElapsed<daySeconds+showerSeconds*showerCount?1+Math.floor((guideElapsed-daySeconds)/showerSeconds):4;
    if(guideElapsed>=daySeconds+showerSeconds*showerCount+cometSeconds){tour=null;featuredName=null;clearLook();live=true;demo=false;delete group.userData.tourTarget;group.userData.seated=false;refresh();tourCaption.textContent='Show complete · returned to live system time at '+location.name;}
    else{
     group.userData.seated=true;
     if(stage!==0)featuredName=null;
     if(stage===0){fixedDate=new Date(tourMidnight+Math.min(1,guideElapsed/daySeconds)*DAY);
      const focus=Math.floor(guideElapsed/15);if(focus!==guideFocus||focusSite!==location){guideFocus=focus;focusSite=location;const rot=skyRotation(fixedDate,location);const list=guideCandidates.filter(c=>toHorizon(equatorialVector(...c.position),rot).up>.15);const c=list[focus%Math.max(1,list.length)];featuredName=c?.name??null;if(c){orient(fixedDate);group.userData.tourTarget=cueData.get(c.name).anchor.clone().applyQuaternion(celestialFrame.quaternion).addScaledVector(up,eye);}else delete group.userData.tourTarget;tourCaption.textContent='A day above '+location.name+' · 24 hours in two minutes'+(c?' · Featured: '+c.name:'')+' · stars remain visible in daylight for study.';}
     }else if(stage<4){const names=['Quadrantids','Perseids','Geminids'],shower=events.meteorShowers.find(x=>x.name===names[stage-1]);if(shower&&(stage!==guideStage||showerSite!==location)){showerSite=location;const date=new Date(events.reviewedYear+'-'+shower.peak+'T02:00:00Z');for(let h=0;h<24;h++){date.setUTCHours(h);if(toHorizon(equatorialVector(shower.ra,shower.dec),skyRotation(date,location)).up>.4)break;}fixedDate=date;demo=true;tourCaption.textContent=shower.name+' · calendar peak demonstration · accelerated illustrative meteors, not a prediction of individual streaks.';if(stage!==guideStage){orient(date);group.userData.tourTarget=horizonPoint(equatorialVector(shower.ra,shower.dec));nextMeteor=0;}}}
     else{demo=false;const comet=events.comets?.[0];if(comet)fixedDate=new Date((comet.elements.tp-2440587.5)*86400000+(guideElapsed-daySeconds-showerSeconds*3-cometSeconds/2)*86400000*2);const pos=comet&&stage!==guideStage?cometEquatorial(comet,fixedDate):null;tourCaption.textContent=(comet?.name||'Comet')+' · replay near perihelion · approximate orbit; tail and marker enlarged for explanation.';if(pos&&stage!==guideStage){orient(fixedDate);group.userData.tourTarget=horizonPoint(equatorialVector(pos.ra,pos.dec));}}
     guideStage=stage;
    }
   }
   currentDate=now();uiTick-=delta;updateSky(currentDate);clouds.update(delta,prefs.weather,Math.max(0,sunAltitude*2));
   if(activeViewer&&!skyModal.isOpen())updateLook(delta);syncStarLayers(delta);
   for(const body of ['Sun','Moon']){
    const lamp=lamps[body];
    lamp.position.copy(bodySprites.get(body).anchor.position).applyQuaternion(celestialFrame.quaternion);
    const altitudeFactor=Math.max(0,lamp.position.y/lamp.position.length());
    lamp.intensity=brightness*altitudeFactor*(body==='Sun'?380:5*moonFraction);
    lamp.position.y+=eye;
   }
   if(uiTick<=0){const names=active.map(s=>s.name).join(', ')||'no major shower in the supplied calendar';status.textContent=location.name+' · '+currentDate.toISOString().replace('T',' ').slice(0,19)+' UTC · '+(live?'LIVE':'SELECTED TIME')+' · '+names+(sunAltitude>0?' · Daylight: stars shown for study.':'')+(currentDate.getUTCFullYear()!==events.reviewedYear?' · Review event dates for this year.':'');uiTick=1;}
   if(prefs.meteors>0){nextMeteor-=delta;if(nextMeteor<=0){spawnMeteor();const rate=active.reduce((n,s)=>n+s.zhr,0)/3600;nextMeteor=(demo?.7+Math.random()*1.3:Math.max(4,1/Math.max(.001,rate)))/prefs.meteors;}}
   for(const m of meteors){if(m.age>=m.life)continue;m.age+=delta;const t=Math.min(1,m.age/m.life),head=m.start.clone().lerp(m.end,t).normalize(),tail=m.start.clone().lerp(m.end,Math.max(0,t-m.tail)).normalize(),a=m.line.geometry.attributes.position;a.setXYZ(0,head.x*(radius-.1),eye+head.y*(radius-.1),head.z*(radius-.1));a.setXYZ(1,tail.x*(radius-.1),eye+tail.y*(radius-.1),tail.z*(radius-.1));a.needsUpdate=true;m.line.material.opacity=Math.sin(t*Math.PI);if(t>=1)m.line.visible=false;}
  },
  dispose(){if(disposed)return;disposed=true;skyModal.dispose();clouds.dispose();activeViewer=false;for(const {nodes} of cues.values())nodes.dispose();for(const [event,fn] of inputHandlers)interactionElement?.removeEventListener(event,fn);lineMaterial.dispose();controls.remove();}
 };
}
