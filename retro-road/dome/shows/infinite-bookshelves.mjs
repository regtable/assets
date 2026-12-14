export function createLibrary({audiobook,THREE:T,camera,interactionElement:canvas,document:doc}){
 const group=new T.Group();group.name='Infinite Bookshelves';
 const controls=doc.createElement('div');controls.textContent='Descend the curved steps. Choose one of three stairways around the outer wall. Face the well and double-tap to jump back.';
 const base=4.871543, tau=2*Math.PI,steps=96,turnRise=14.4,starts=3,radius=10.1;
 const cube=new T.BoxGeometry(),dummy=new T.Object3D(),local=new T.Vector3(),dir=new T.Vector3();
 const wings=[{mark:'A',name:'Ember',ink:'#5d2928',color:0x84483b},{mark:'B',name:'Laurel',ink:'#254a40',color:0x50694a},{mark:'C',name:'Nocturne',ink:'#293950',color:0x505f83}];
 function painted(w,h,draw){
  const sheet=doc.createElement('canvas');sheet.width=w;sheet.height=h;
  draw(sheet.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(sheet);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
 }
 const walnut=painted(256,256,(g,w,h)=>{
  g.fillStyle='#966c50';g.fillRect(0,0,w,h);
  for(let i=0;i<84;i++){g.beginPath();g.strokeStyle=i%3?'#472d2b38':'#e2b99444';
   for(let x=0;x<=w;x+=4){const y=i*3.13+Math.sin(x*.02+i*.81)*3+Math.sin(x*.037+i*.15)*2;if(x)g.lineTo(x,y);else g.moveTo(x,y);}g.stroke();}
 });
 // Timber, stone and leather are original procedural materials (no asset downloads).
 const ashlar=painted(512,512,(g,w,h)=>{
  g.fillStyle='#a49480';g.fillRect(0,0,w,h);
  for(let i=0;i<4900;i++){const x=i*151%w,y=(i*i*43+i*91)%h;g.fillStyle=i%4===0?'#fff1cf30':'#51453a16';g.fillRect(x,y,1+i%6,1+i%3);}
  for(let j=0;j<10;j++){const y=j*51;g.fillStyle='#73695b50';g.fillRect(0,y,w,1);g.fillStyle='#e2cead40';g.fillRect(0,y+1,w,1);}
 });ashlar.wrapS=ashlar.wrapT=T.RepeatWrapping;ashlar.repeat.set(3,3);
 const parquet=painted(512,512,(g,w,h)=>{
  for(let row=0;row<8;row++)for(let col=0;col<8;col++){
   const x=col*64,y=row*64,vertical=(col+row)%2===0;
   g.fillStyle=['#4d3022','#614032','#583729','#6a4630'][(row*3+col)%4];g.fillRect(x,y,64,64);
   g.strokeStyle='#261a15';g.strokeRect(x+.5,y+.5,63,63);
   for(let a=4;a<64;a+=4){g.strokeStyle=a%3?'#e0a46d20':'#241b1835';g.beginPath();
    if(vertical){g.moveTo(x+a,y);g.bezierCurveTo(x+a-3,y+20,x+a+3,y+42,x+a,y+64);}
    else{g.moveTo(x,y+a);g.bezierCurveTo(x+20,y+a-3,x+42,y+a+3,x+64,y+a);}g.stroke();}
  }
 });parquet.wrapS=parquet.wrapT=T.RepeatWrapping;parquet.repeat.set(3,3);
 const wood=new T.MeshStandardMaterial({color:0x9d7257,roughness:.72,map:walnut});
 const ground=new T.Group();group.add(ground);
 function disk(r,top,depth,material){
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,depth,256),material);
  mesh.position.y=top-depth/2;ground.add(mesh);
 }
 const stone=new T.MeshStandardMaterial({color:0xe3cdb7,roughness:.89,map:ashlar});
 const floorMaterial=new T.MeshStandardMaterial({color:0xdab99d,roughness:.76,map:parquet});
 disk(11.65,.001,.24,floorMaterial);
 const plinthRadius=1.9,treads=30,treadDepth=.205;
 const stepsBatch=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,160),stone,treads);
 for(let i=0;i<treads;i++){const r=plinthRadius+i*treadDepth;dummy.position.set(0,base*(1-i/treads)-base/(2*treads),0);dummy.rotation.set(0,0,0);dummy.scale.set(r,base/treads,r);dummy.updateMatrix();stepsBatch.setMatrixAt(i,dummy.matrix);stepsBatch.setColorAt(i,new T.Color(i%5===0?0xbeb29e:0x988676));}
 ground.add(stepsBatch);
 const brassDeck=new T.MeshStandardMaterial({color:0xc69750,roughness:.36,metalness:.55,emissive:0x3f2409,emissiveIntensity:.25});
 const deckRim=new T.Mesh(new T.TorusGeometry(1.72,.027,9,96),brassDeck);deckRim.rotation.x=-Math.PI/2;deckRim.position.y=base+.002;ground.add(deckRim);
 const medallion=painted(256,256,(g,w,h)=>{
  g.fillStyle='#242c2c';g.fillRect(0,0,w,h);g.strokeStyle='#c9a16b';g.fillStyle='#dabe8b';g.lineWidth=3;
  g.beginPath();g.arc(128,128,103,0,Math.PI*2);g.stroke();
  g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?19:i%4?58:93;g.lineTo(128+r*Math.sin(a),128+r*Math.cos(a));}g.closePath();g.fill();g.stroke();
 });
 const crest=new T.Mesh(new T.CircleGeometry(1.52,96),new T.MeshStandardMaterial({map:medallion,roughness:.72}));crest.rotation.x=-Math.PI/2;crest.position.y=base+.001;ground.add(crest);
 function sign(wing,j){
  const a=(j+.018)*tau/starts;
  const map=painted(512,256,(g,w,h)=>{
   g.fillStyle=wing.ink;g.fillRect(0,0,w,h);g.strokeStyle='#d6a962';g.lineWidth=7;g.strokeRect(11,11,w-22,h-22);
   g.textAlign='center';g.fillStyle='#ffedc5';g.font='bold 58px Georgia';g.fillText(wing.mark+'  ·  '+wing.name,256,116);
   g.font='25px Georgia';g.fillText('ASCENDING STACKS',256,165);g.font='bold 35px Georgia';g.fillText('↑',256,213);
  });
  const plaque=new T.Mesh(new T.PlaneGeometry(1.72,.86),new T.MeshBasicMaterial({map}));plaque.name='Stair '+wing.mark+' · '+wing.name;
  plaque.position.set(8.55*Math.cos(a),2.58,8.55*Math.sin(a));plaque.rotation.y=-a-Math.PI/2;ground.add(plaque);
  const post=new T.Mesh(cube,brassDeck);post.position.set(8.55*Math.cos(a),1.08,8.55*Math.sin(a));post.scale.set(.085,2.16,.085);ground.add(post);
  const path=new T.Mesh(new T.PlaneGeometry(.95,1.5),new T.MeshBasicMaterial({color:wing.color}));path.rotation.set(-Math.PI/2,0,Math.PI/2-a);path.position.set(8.88*Math.cos(a),.002,8.88*Math.sin(a));ground.add(path);
 }
 wings.forEach(sign);
 function groundHeight(r){
  const step=Math.max(0,Math.ceil((r-plinthRadius)/treadDepth));
  return Math.max(.001,base*(1-step/treads));
 }
 // One instanced mesh describes a complete turn. All three stairways reuse its buffers.
 const books=Array.from({length:3},()=>new Map());
 const blocks=[];
 function block(a,r,y,w,h,d,color){
  dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);dummy.rotation.set(0,-a,0);
  dummy.scale.set(w,h,d);dummy.updateMatrix();blocks.push([dummy.matrix.clone(),color]);
 }
 const volumes=Array.from({length:3},()=>[]);
 const palette=[0xa24947,0x4a7259,0x48688c,0xb27a42,0x7d4e70,0x7b8050,0x59423f,0xa35740,0x667477];
 const spineAtlas=painted(1024,512,(g,w,h)=>{
  g.fillStyle='#8b806f';g.fillRect(0,0,w,h);
  function leather(x,y,w,h){
   const z=g.createLinearGradient(x,y,x+w,y);z.addColorStop(0,'#2d2727');z.addColorStop(.16,'#99908b');z.addColorStop(.38,'#d7c9bc');z.addColorStop(.82,'#a0958c');z.addColorStop(1,'#42342e');g.fillStyle=z;g.fillRect(x,y,w,h);
   for(let i=0;i<1300;i++){g.fillStyle=i%3?'#e7cdbd25':'#2b201e30';g.fillRect(x+(i*83+13)%w,y+(i*i*131+17)%h,1.7,1.2);}
  }
  leather(0,0,240,352);leather(256,0,240,352);
  g.fillStyle='#dfcaa1';g.strokeStyle='#e9d9b7';g.lineWidth=3;g.strokeRect(20,16,200,319);
  for(const y of [27,53,282,310,325]){g.fillStyle='#382d26';g.fillRect(13,y+3,214,7);g.fillStyle='#e3c58d';g.fillRect(17,y,207,4);}
  g.fillStyle='#3c322c';g.fillRect(44,78,152,72);g.strokeStyle='#b9a070';g.strokeRect(48,83,144,62);
  g.fillStyle='#efd8a9';g.textAlign='center';g.font='bold 19px Georgia';g.fillText('COLLECTED',120,105);g.font='16px Georgia';g.fillText('WORKS',120,128);
  g.beginPath();g.moveTo(120,179);g.lineTo(162,216);g.lineTo(120,253);g.lineTo(78,216);g.closePath();g.stroke();
  g.font='33px Georgia';g.fillText('❧',120,228);
  g.fillStyle='#e8dbb7';g.fillRect(0,368,496,144);
  for(let y=371;y<511;y+=3){g.fillStyle=y%2?'#af946975':'#f4e9c6';g.fillRect(1,y,493,1);}
  g.fillStyle='#72574b';g.fillRect(0,368,496,6);g.fillRect(0,504,496,8);
  for(let i=0;i<2;i++){
   const start=512+i*256;leather(start,0,240,352);
   g.strokeStyle='#d5bd8c';g.lineWidth=3;g.strokeRect(start+15,13,210,325);
   for(const y of [21,30,281,306,323]){
    g.fillStyle='#3b302c';g.fillRect(start+12,y+1,216,5);
    g.fillStyle='#bfab80';g.fillRect(start+16,y,208,2);
   }
   g.fillStyle='#434041';g.fillRect(start+44,72,152,102);
   g.strokeStyle='#dfc490';g.strokeRect(start+48,76,144,94);
   g.fillStyle='#ede1bd';g.textAlign='center';g.font='bold 18px Georgia';
   g.fillText(i?'FIELD':'MISCELLANY',start+120,108);
   g.font='17px Georgia';g.fillText(i?'NOTES':'& LETTERS',start+120,135);
   g.font='34px Georgia';g.fillText(i?'✥':'Ⅲ',start+120,233);
  }
 });
 const bookGeometries=[0,512,768].map(front=>{
  const geom=new T.BoxGeometry(),uv=geom.attributes.uv;
  const regions=[[264,8,228,336],[front+8,8,224,336],[8,374,480,125],[8,374,480,125],[264,8,224,336],[264,8,224,336]];
  for(let face=0;face<6;face++){const [x,y,w,h]=regions[face];for(let v=4*face;v<4*face+4;v++)uv.setXY(v,(x+w*uv.getX(v))/1024,1-(y+h*(1-uv.getY(v)))/512);}
  uv.needsUpdate=true;return geom;
 });
 const bindingMaterial=new T.MeshStandardMaterial({map:spineAtlas,roughness:.74,metalness:.05});
 function volume(a,r,y,w,h,d,color,address,style){
  dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);dummy.rotation.set(0,-a,0);
  dummy.scale.set(w,h,d);dummy.updateMatrix();books[style].set(volumes[style].length,address);
  volumes[style].push([dummy.matrix.clone(),color]);
 }
 for(let i=0;i<steps;i++){
  const a=(i+.5)*tau/steps,y=(i+1)*turnRise/steps;

  block(a,11.26,y+1.29,.14,2.60,.753,0xa67b65);
  block(a,11.08,y+2.55,.37,.09,.75,0xc59b7d);
  block(a,11.055,y+.08,.40,.15,.752,0xa17b64);
  block(a-.033,11.075,y+1.32,.31,2.47,.058,0xb98b6f);
  if(i%8===0){
   block(a-.033,11.01,y+1.93,.14,.27,.065,0xb78a50);
   block(a-.033,10.927,y+1.95,.035,.14,.048,0xffd591);
  }
  for(let row=0;row<3;row++){
   block(a,11.10,y+.14+row*.8,.35,.085,.72,0xb88c6c);
   for(let j=0;j<4;j++){
    const h=.43+.042*((i*13+j*7+row)%7),width=.118+.013*((i+j*2+row)%4);
    const address={bay:i,row:row+1,book:j+1},bound=a+(j-1.5)*.015;
    volume(bound,11.092+(.008*((i+j)%3)),y+.185+row*.8+h/2,.25,h,width,palette[(i*3+j+row*2)%palette.length],address,(i+j+row*2)%3);
   }
  }

  block(a,9.07,y+.43,.055,.86,.055,0xa47f48);
 }
 const turn=new T.InstancedMesh(cube,new T.MeshStandardMaterial({map:walnut,roughness:.73}),blocks.length);
 blocks.forEach(([matrix,color],i)=>{turn.setMatrixAt(i,matrix);turn.setColorAt(i,new T.Color(color));});
 turn.computeBoundingSphere();
 const bookMasters=volumes.map((variants,j)=>{
  const master=new T.InstancedMesh(bookGeometries[j],bindingMaterial,variants.length);
  variants.forEach(([matrix,color],i)=>{master.setMatrixAt(i,matrix);master.setColorAt(i,new T.Color(color));});
  master.computeBoundingSphere();return master;
 });
 // Each wedge follows concentric arcs and meets its neighbours on radial lines.
 const arc=tau/steps,inner=radius-1.075,outer=radius+1.075;
 const wedge=new T.Shape();
 wedge.absarc(0,0,outer,0,-arc,true);
 wedge.lineTo(inner*Math.cos(arc),-inner*Math.sin(arc));
 wedge.absarc(0,0,inner,-arc,0,false);wedge.closePath();
 const treadGeometry=new T.ExtrudeGeometry(wedge,{depth:.15,curveSegments:4,bevelEnabled:false});
 treadGeometry.rotateX(-Math.PI/2);
 const treadsMesh=new T.InstancedMesh(treadGeometry,wood,steps);
 for(let i=0;i<steps;i++){
  dummy.position.set(0,i*turnRise/steps,0);dummy.rotation.set(0,-i*arc,0);dummy.scale.setScalar(1);dummy.updateMatrix();
  treadsMesh.setMatrixAt(i,dummy.matrix);
 }
 treadsMesh.computeBoundingSphere();
 class RailPath extends T.Curve {
  getPoint(t,out=new T.Vector3()){return out.set(9.07*Math.cos(t*tau),.95+t*turnRise,9.07*Math.sin(t*tau));}
 }
 const railGeometry=new T.TubeGeometry(new RailPath(),256,.043,10,false);
 const brass=new T.MeshStandardMaterial({color:0xc69c61,metalness:.72,roughness:.28});
 // A distant turn keeps the same silhouette and rails with a baked shelf tile.
 // Reachable shelves stay fully modelled; the 4 m book ray never hits a far shelf.
 const farTile=painted(128,192,(g,w,h)=>{
  g.fillStyle='#442e23';g.fillRect(0,0,w,h);
  const covers=['#a34940','#5b7857','#527197','#946c39','#8c566d','#a29158'];
  for(let row=0;row<3;row++){
   for(let j=0;j<6;j++){
    const bh=29+(j*11+row*7)%21,x=5+j*20,y=59+64*row-bh;
    g.fillStyle=covers[(j+row*2)%covers.length];g.fillRect(x,y,16,bh);
    g.fillStyle='#d2b482';g.fillRect(x+2,y+bh-5,12,2);
   }
   g.fillStyle='#ac7950';g.fillRect(0,59+64*row,128,4);
  }
 });
 const farShelfMaterial=new T.MeshBasicMaterial({map:farTile,toneMapped:false,side:T.DoubleSide});
 const farFloorMaterial=new T.MeshBasicMaterial({color:0x553823,side:T.DoubleSide});
 const farShelfGeometry=new T.PlaneGeometry(.757,2.48),farMatrices=[];
 const ribbon=[],ribbonIndex=[];
 for(let i=0;i<=steps;i++){
  const a=i*arc,y=i*turnRise/steps;
  ribbon.push(inner*Math.cos(a),y,inner*Math.sin(a),outer*Math.cos(a),y,outer*Math.sin(a));
  if(i<steps){const j=i*2;ribbonIndex.push(j,j+2,j+1,j+1,j+2,j+3);}
  if(i===steps)continue;
  const mid=a+arc/2;
  dummy.position.set(11.03*Math.cos(mid),y+1.36,11.03*Math.sin(mid));
  dummy.rotation.set(0,-mid-Math.PI/2,0);dummy.scale.setScalar(1);dummy.updateMatrix();farMatrices.push(dummy.matrix.clone());
 }
 const farTreadGeometry=new T.BufferGeometry();
 farTreadGeometry.setAttribute('position',new T.Float32BufferAttribute(ribbon,3));farTreadGeometry.setIndex(ribbonIndex);
 const farRailGeometry=new T.TubeGeometry(new RailPath(),96,.043,4,false);
 const farRailMaterial=new T.MeshBasicMaterial({color:0x936c3c});
 // Five slots per stair cover a partial turn plus three ahead and one behind.
 const runs=Array.from({length:starts},(_,j)=>Array.from({length:5},(_,i)=>{
  const mesh=new T.InstancedMesh(turn.geometry,turn.material,0);
  mesh.instanceMatrix=turn.instanceMatrix;mesh.instanceColor=turn.instanceColor;mesh.count=turn.count;
  mesh.boundingSphere=turn.boundingSphere.clone();mesh.rotation.y=-j*tau/starts;
  const bindings=new T.Group();bindings.name='Leather-bound volumes';
  bookMasters.forEach((master,style)=>{
   const detail=new T.InstancedMesh(master.geometry,bindingMaterial,0);
   detail.instanceMatrix=master.instanceMatrix;detail.instanceColor=master.instanceColor;detail.count=master.count;
   detail.boundingSphere=master.boundingSphere.clone();detail.userData.stair=j;detail.userData.bindingStyle=style;bindings.add(detail);
  });
  const assembly=new T.Group();assembly.rotation.y=mesh.rotation.y;mesh.rotation.y=0;
  const treadBatch=new T.InstancedMesh(treadGeometry,wood,0);
  treadBatch.count=steps;treadBatch.instanceMatrix=treadsMesh.instanceMatrix;treadBatch.boundingSphere=treadsMesh.boundingSphere.clone();
  const farShelves=new T.InstancedMesh(farShelfGeometry,farShelfMaterial,steps);
  farMatrices.forEach((m,k)=>farShelves.setMatrixAt(k,m));
  const far=new T.Group();far.add(farShelves,new T.Mesh(farTreadGeometry,farFloorMaterial),new T.Mesh(farRailGeometry,farRailMaterial));
  assembly.add(mesh,treadBatch,new T.Mesh(railGeometry,brass),far,bindings);group.add(assembly);return assembly;
 }));
 // The enclosure is continuous. Its repeat is exactly one streamed turn, so
 // the wall appears stationary when the spatial origin wraps by 14.4 m.
 const wallTile=painted(768,1024,(g,w,h)=>{
  const tone=g.createLinearGradient(0,0,w,0);
  tone.addColorStop(0,'#342a2a');tone.addColorStop(.16,'#78685e');tone.addColorStop(.51,'#9d846a');tone.addColorStop(.84,'#7a675e');tone.addColorStop(1,'#332828');
  g.fillStyle=tone;g.fillRect(0,0,w,h);
  for(let i=0;i<8200;i++){const x=i*137%w,y=(i*i*47+i*31)%h;g.fillStyle=i%3?'#d3b69315':'#39273027';g.fillRect(x,y,1+i%7,1+i%3);}
  for(let j=0;j<4;j++){
   const y=256*j;
   for(let a=1;a<7;a++){g.fillStyle='#36282946';g.fillRect(4,y+a*29,w-8,1);for(let c=0;c<4;c++){g.fillRect((c*216+(a%2)*73)%w,y+a*29,1,29);}}
   const frame=g.createLinearGradient(108,y,652,y);
   frame.addColorStop(0,'#442d26');frame.addColorStop(.22,'#4b3230');frame.addColorStop(.51,'#715046');frame.addColorStop(.78,'#483029');frame.addColorStop(1,'#352322');g.fillStyle=frame;
   g.beginPath();g.moveTo(138,y+199);g.lineTo(138,y+95);g.bezierCurveTo(138,y+21,629,y+21,629,y+95);g.lineTo(629,y+199);g.closePath();g.fill();
   g.strokeStyle='#c9a678';g.lineWidth=2;g.stroke();g.strokeStyle='#40312b';g.lineWidth=9;g.strokeRect(149,y+174,469,23);
   const lamp=g.createRadialGradient(383,y+116,6,383,y+116,118);lamp.addColorStop(0,'#e3a36c9a');lamp.addColorStop(1,'#e3a36c00');g.fillStyle=lamp;g.fillRect(262,y+17,245,192);
   g.fillStyle='#aa8359';g.fillRect(364,y+100,39,31);g.fillStyle='#f4cf8c';g.fillRect(369,y+104,29,18);g.fillStyle='#544035';g.fillRect(356,y+96,55,5);g.fillRect(358,y+128,50,5);
   for(const [dy,hh,col] of [[0,7,'#372726'],[7,4,'#cba77d'],[11,11,'#7a5540'],[22,4,'#49342c'],[219,6,'#6a4a37'],[225,5,'#d2b185'],[230,27,'#4c342c']]){
    g.fillStyle=col;g.fillRect(0,y+dy,w,hh);
   }
  }
 });
 wallTile.wrapS=wallTile.wrapT=T.RepeatWrapping;wallTile.repeat.set(16,10);
 const wall=new T.Mesh(new T.CylinderGeometry(11.63,11.63,144,128,1,true),new T.MeshBasicMaterial({color:0xeedacb,side:T.BackSide,map:wallTile}));
 wall.name='Continuous carved stone rotunda';wall.position.y=28.8;group.add(wall);
 const pilasters=new T.InstancedMesh(cube,new T.MeshStandardMaterial({color:0x4c3428,map:walnut,roughness:.66}),48);
 pilasters.name='Continuous walnut pilasters';
 for(let i=0,k=0;i<16;i++)for(let f=0;f<3;f++){
  const a=i*tau/16,t=(f-1)*.11;dummy.rotation.set(0,-a,0);
  dummy.position.set(11.54*Math.cos(a)-t*Math.sin(a),28.8,11.54*Math.sin(a)+t*Math.cos(a));
  dummy.scale.set(f===1?.16:.12,144,f===1?.23:.048);dummy.updateMatrix();pilasters.setMatrixAt(k++,dummy.matrix);
 }
 group.add(pilasters);
 // Stacked translucent horizontal veils build optical depth near each streaming boundary.
 const haze=new T.Group();group.add(haze);
 const veilGeometry=new T.CircleGeometry(11.59,48);
 for(const sign of [-1,1])for(let i=0;i<4;i++){
  const veil=new T.Mesh(veilGeometry,new T.MeshBasicMaterial({color:0x292028,transparent:i<3,opacity:[.14,.3,.52,1][i],depthWrite:i===3,side:T.DoubleSide}));
  veil.rotation.x=-Math.PI/2;veil.userData.layer=i;veil.userData.side=sign;haze.add(veil);
 }
 group.add(new T.HemisphereLight(0xffe3af,0x897b88,1.75));
 const keyLight=new T.DirectionalLight(0xffdbab,1.7);keyLight.position.set(3,10,4);group.add(keyLight);
 let active=false,drop=null,last=null,press=null,path=null,angle=0,offset=0;
 const mod=a=>(a%tau+tau)%tau;
 function stairAngle(x,z){
  const raw=Math.atan2(z,x)-path*tau/starts;
  return raw+tau*Math.round((angle-raw)/tau);
 }
 function entry(x,z){
  const r=Math.hypot(x,z);if(r<9.02||r>radius+1.075)return null;
  for(let j=0;j<starts;j++){const a=mod(Math.atan2(z,x)-j*tau/starts);if(a<tau/steps*2)return j;}
  return null;
 }
 function place(alt){
  const level=Math.max(0,Math.floor(alt/turnRise)),first=Math.max(0,level-1);
  for(const slots of runs)slots.forEach((mesh,i)=>{
   const turnNumber=first+i,start=turnNumber*turnRise,end=start+turnRise;
   const near=alt>=start-4.5&&alt<=end+4.5;
   mesh.position.y=start-offset;for(const volumeBatch of mesh.children[4].children)volumeBatch.userData.turn=turnNumber;
   mesh.children[0].visible=mesh.children[1].visible=mesh.children[2].visible=mesh.children[4].visible=near;
   mesh.children[3].visible=!near;
  });
  ground.visible=alt<turnRise*1.8;ground.position.y=-offset;
  for(const v of haze.children){
   const below=v.userData.side<0;v.visible=!below||alt-turnRise*.6-v.userData.layer*2.25>0;
   v.position.y=(below?alt-turnRise*.6-v.userData.layer*2.25:alt+turnRise*2.88+v.userData.layer*2.25)-offset;
  }
 }
 function height(x,z){
  if(drop)return drop.y-2;
  if(path===null)return groundHeight(Math.hypot(x,z));
  return Math.max(0,Math.floor(stairAngle(x,z)*steps/tau)+1)*turnRise/steps-offset;
 }
 function allowed(x,z,r){
  const dist=Math.hypot(x,z);
  if(path===null)return dist<=11.42-r;
  if(angle<.18&&dist<radius&&dist>=8.5)return true;
  return dist>=9.04+r&&dist<=10.93-r;
 }
 const titles=[['The Amber','The Lantern of','The Cartographer of','A Cabinet of','Letters from','The Orchard of','A Quiet History of','A Door into'],['Sunday','Hidden Rivers','Salt and Bells','Borrowed Winters','Starling Court','Paper Moons','Unfinished Maps','Blue Hours'],['Mara Vale','Iona Rook','Ellis Venn','Nell Carrow','Adela Rime','A. S. Fen','Kit Alder','Beren Moss']];
 const coverColors=['#793d35','#385646','#435372','#64445a','#6c5638','#383d53'];
 function bookAt(caseNumber,shelfNumber,i){
  const identity=Math.imul(caseNumber,982451653)^Math.imul(shelfNumber,49979687)^Math.imul(i,104729);
  const x=identity>>>0,a=((caseNumber+shelfNumber+i)%titles[0].length),b=(x>>>7)%titles[1].length;
  return {title:titles[0][a]+' '+titles[1][b],author:titles[2][(x>>>14)%titles[2].length],ink:coverColors[((x>>>22)+i)%coverColors.length]};
 }
 const dialog=doc.createElement('dialog'),heading=doc.createElement('h2'),grid=doc.createElement('div');
 dialog.setAttribute('aria-label','Choose an audiobook');dialog.style.cssText='position:fixed;inset:0;margin:auto;width:min(480px,92vw);height:fit-content;max-height:85vh;overflow:auto;box-sizing:border-box;background:#302522;color:#f7e8ce;border:1px solid #ad895a;border-radius:10px;padding:20px;font:16px system-ui';
 grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';
 const modalTip=doc.createElement('p');modalTip.textContent='Choose one of the four volumes, then enter a page.';modalTip.style.cssText='margin:6px 0 14px;color:#eed6aa;font-size:.9em';
 const form=doc.createElement('form'),pageLabel=doc.createElement('label'),page=doc.createElement('input'),send=doc.createElement('button'),close=doc.createElement('button'),status=doc.createElement('p');
 page.type='number';page.min='1';page.step='1';page.required=true;page.inputMode='numeric';
 page.style.cssText='display:block;width:100%;box-sizing:border-box;padding:8px;margin:4px 0 10px';
 pageLabel.append('Page number',page);send.textContent='Generate or play page';send.type='submit';
 status.setAttribute('aria-live','polite');close.type='button';close.textContent='Close';close.onclick=()=>dialog.close();
 form.append(pageLabel,send);dialog.append(heading,modalTip,grid,form,status,close);doc.body.append(dialog);
 let shelf=null,chosen=0;
 const choices=Array.from({length:4},(_,i)=>{
  const button=doc.createElement('button');button.type='button';button.textContent='Book '+(i+1);
  button.style.cssText='padding:12px;min-height:100px;border:2px solid #ae9364;border-radius:3px 9px 9px 3px;color:#fff1d7;cursor:pointer;box-shadow:inset 5px 0 0 #22171177;font:700 15px Georgia,serif;text-align:center';
  button.onclick=()=>{if(chosen!==i+1&&playback)endAudio();chosen=i+1;page.value='1';form.hidden=false;status.textContent='';paintChoices();page.focus();};
  grid.append(button);return button;
 });
 function paintChoices(){choices.forEach((button,i)=>{
  const book=shelf&&bookAt(shelf.caseNumber,shelf.shelfNumber,i+1);
  button.setAttribute('aria-pressed',String(chosen===i+1));
  button.style.borderColor=chosen===i+1?'#fff4c9':'#ad895a';button.style.background=book?.ink||'#473932';
  if(book){
   const band=doc.createElement('small'),label=doc.createElement('span'),byline=doc.createElement('small');
   band.textContent='✦  VOL. '+(i+1)+'  ✦';label.textContent=book.title;byline.textContent=book.author;
   band.style.cssText=byline.style.cssText='display:block;color:#f8d48f;font-size:11px;margin:4px';
   button.replaceChildren(band,label,byline);
  }
 });}
 let playback=null,ownsAudio=false;
 const pages=new Map(),pendingPages=new Map();
 function cancelPendingPlayback(){playback?.abort();playback=null;send.disabled=false;}
 function endAudio(){
  cancelPendingPlayback();
  if(ownsAudio){ownsAudio=false;try{Promise.resolve(audiobook.stop()).catch(()=>{});}catch{}}
 }
 function saved(id){
  if(!id)return null;
  if(pages.has(id))return pages.get(id);
  try{return doc.defaultView.localStorage.getItem('library-clip:'+id);}catch{return null;}
 }
 function recording(id,produce){
  if(pendingPages.has(id))return pendingPages.get(id);
  const job=Promise.resolve().then(produce).then(clip=>{
   if(typeof clip?.id!=='string'||!clip.id.trim())throw Error('The generator returned no recording.');
   pages.set(id,clip.id);
   try{doc.defaultView.localStorage.setItem('library-clip:'+id,clip.id);}catch{}
   return clip.id;
  }).finally(()=>pendingPages.delete(id));
  pendingPages.set(id,job);return job;
 }
 form.onsubmit=async e=>{
  e.preventDefault();const n=page.valueAsNumber;
  if(!shelf||!chosen||!Number.isSafeInteger(n)||n<1){status.textContent='Enter a positive whole page number.';page.reportValidity();return;}
  if(!['generateSong','extendSong','play','stop'].every(method=>typeof audiobook?.[method]==='function')){status.textContent='Library audio is awaiting the space connection.';return;}
  const book=bookAt(shelf.caseNumber,shelf.shelfNumber,chosen),bookId='library/'+shelf.caseNumber+'/'+shelf.shelfNumber+'/'+chosen;
  const requestId=bookId+'/page/'+n,previous=n>1?saved(bookId+'/page/'+(n-1)):null,existing=saved(requestId);
  const title=book.title+' · '+wings[shelf.stair].mark+'/'+shelf.caseNumber+'/'+shelf.shelfNumber+'/'+chosen;
  const narrator=['Robin Bell','Tess Rowan','Avery Flint','Morgan Grey'][(shelf.caseNumber+shelf.shelfNumber+chosen)%4];
  if(!existing&&n>1&&!previous){status.textContent='Generate page '+(n-1)+' of this book first.';return;}
  endAudio();const visit=new AbortController();playback=visit;send.disabled=true;
  const current=()=>active&&playback===visit&&!visit.signal.aborted;
  try{
   status.textContent=existing?'Loading recording…':'Generating narration…';
   const id=existing??await recording(requestId,()=>n===1?
    audiobook.generateSong({title,soundPrompt:'Spoken-word audiobook, one clear speaking voice. No music or singing. Introduce yourself as '+narrator+', say you are reading '+book.title+' by '+book.author+', briefly introduce this fictional book, then begin Chapter One. End at a natural pause.'}):
    audiobook.extendSong({clipId:previous,title:title+' · Page '+n,extendSeconds:60,instruction:'Narrate page '+n+' of '+book.title+' directly after the preceding passage. Continue with the same narrator, speaking rhythm, setting and story details. No opening announcement, music or singing. End at a natural pause.'}));
   if(!current())return;
   ownsAudio=true;await audiobook.play(id,{signal:visit.signal,owner:'infinite-bookshelves',page:n,predecessorId:previous});
   if(current())status.textContent='Playing '+book.title+', page '+n+'.';
  }catch(error){if(current())status.textContent=error?.message||'Audio unavailable. Try again.';}
  finally{if(current()){playback=null;send.disabled=false;}}
 };
 const picker=new T.Raycaster(),pointer=new T.Vector2();picker.far=4;
 function inspectBook(e){
  if(!canvas||!camera)return false;
  const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return false;
  if(doc.pointerLockElement===canvas)pointer.set(0,0);
  else pointer.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height);
  picker.setFromCamera(pointer,camera);
  const hit=picker.intersectObjects(runs.flatMap(slots=>slots.flatMap(slot=>slot.children.filter(o=>o.visible))),true)[0],address=hit?.object.userData.stair!==undefined&&books[hit.object.userData.bindingStyle]?.get(hit.instanceId);
  if(!address||hit.object.userData.stair===undefined)return false;
  const id=(hit.object.userData.turn*starts+hit.object.userData.stair)*steps+address.bay+1;
  if(playback)endAudio();
  const stair=hit.object.userData.stair;
  shelf={caseNumber:id,shelfNumber:address.row,stair,turn:hit.object.userData.turn};chosen=0;
  heading.textContent=wings[stair].name+' · Case '+id+' · Shelf '+address.row;form.hidden=true;status.textContent='';paintChoices();
  if(doc.pointerLockElement)doc.exitPointerLock?.();dialog.showModal();choices[address.book-1].focus();return true;
 }
 function down(e){if(active&&!dialog.open&&e.isPrimary&&e.button===0)press=[e.clientX,e.clientY,e.pointerId,0,0];}
 function move(e){
  if(!press||e.pointerId!==press[2])return;
  if(doc.pointerLockElement===canvas&&e.pointerType==='mouse'){press[3]+=e.movementX||0;press[4]+=e.movementY||0;}
  if(Math.hypot(e.clientX-press[0],e.clientY-press[1])>8||Math.hypot(press[3],press[4])>8){press=null;last=null;}
 }
 function up(e){
  const p=press;press=null;if(!p||p[2]!==e.pointerId||Math.hypot(e.clientX-p[0],e.clientY-p[1])>8||drop)return;
  if(inspectBook(e)){last=null;return;}
  group.worldToLocal(camera.getWorldPosition(local));camera.getWorldDirection(dir);
  const distance=Math.hypot(local.x,local.z),horizontal=Math.hypot(dir.x,dir.z);
  if(path===null||distance<4.45||horizontal<.15||-(local.x*dir.x+local.z*dir.z)<.7*distance*horizontal){last=null;return;}
  if(last&&e.timeStamp-last.t<400&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<24){
   drop={x:local.x,z:local.z,y:local.y,t:0,startY:local.y,altitude:local.y+offset-base-2};last=null;
  }else last={t:e.timeStamp,x:e.clientX,y:e.clientY};
 }
 function cancel(){press=null;last=null;}
 // Implicit touch capture is normally released after pointerup. Keep that completed tap.
 const lost=e=>{if(press?.[2]===e.pointerId)cancel();};
 const handlers=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',cancel],['lostpointercapture',lost]];
 for(const [e,f] of handlers)canvas?.addEventListener(e,f);
 function position(x,y,z){local.set(x,y,z);group.localToWorld(local);camera.parent?.worldToLocal(local);camera.position.copy(local);}
 place(0);
 return {group,controls,activate(){active=true;path=null;angle=offset=0;drop=null;place(0);position(1.6,base+2,0);camera.lookAt(group.localToWorld(new T.Vector3(5.5,base+1,0)));},
 deactivate(){endAudio();if(dialog.open)dialog.close();active=false;cancel();drop=null;},
 surface(pos,parent){return parent.position.y+height(pos.x-parent.position.x,pos.z-parent.position.z);},
 checkCollision(next,current,r,parent){return !drop&&!allowed(next.x-parent.position.x,next.z-parent.position.z,r);},
 update(dt){
  if(!active)return;
  if(drop){
   drop.t+=Math.min(.1,dt);const duration=Math.max(.8,Math.sqrt(2*Math.abs(drop.altitude)/9.81));
   const f=Math.min(1,drop.t/duration),absolute=base+2+drop.altitude*(1-f*f)+.55*Math.sin(Math.PI*f);
   offset=Math.max(0,Math.floor((absolute-2)/turnRise))*turnRise;place(absolute-2);
   const inward=Math.min(1,drop.t/.75);drop.y=absolute-offset;position(drop.x*(1-inward),drop.y,drop.z*(1-inward));
   if(f===1){path=null;angle=offset=0;drop=null;place(0);position(0,base+2,0);}return;
  }
  group.worldToLocal(camera.getWorldPosition(local));
  if(path===null){path=entry(local.x,local.z);angle=0;if(path===null)return;}
  angle=stairAngle(local.x,local.z);
  if(angle<0||(angle<.18&&Math.hypot(local.x,local.z)<9.02)){path=null;angle=0;return;}
  const alt=angle/tau*turnRise,old=offset;offset=Math.floor(alt/turnRise)*turnRise;
  if(old!==offset)position(local.x,local.y+old-offset,local.z);place(alt);
 },dispose(){endAudio();active=false;for(const [e,f] of handlers)canvas?.removeEventListener(e,f);dialog.remove();controls.remove();turn.dispose();for(const master of bookMasters)master.dispose();treadsMesh.dispose();group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});}};
}


