import {clamp,smooth} from './flight.mjs';

// One lightweight ram-air wing, two webbing risers, individual A/B/C lines.
export function createParachute(THREE,scene){
 const root=new THREE.Group(),wing=new THREE.Group(),shoulders=new THREE.Group();
 root.name='Parachute';wing.name='RamAirWing';shoulders.name='PlayerShoulderHarness';
 root.add(wing,shoulders);scene.add(root);root.visible=false;
 const resources=new Set();
 const own=r=>(resources.add(r),r);
 const fabric=own(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.88}));
 const web=own(new THREE.MeshStandardMaterial({color:0x36241d,roughness:.9}));
 const thread=own(new THREE.MeshStandardMaterial({color:0xffe6b7,roughness:.85}));
 const metal=own(new THREE.MeshStandardMaterial({color:0xcb9b51,metalness:.52,roughness:.4}));
 const orange=new THREE.Color(0xcd562a),cream=new THREE.Color(0xffdda2),rust=new THREE.Color(0x68291e);
 const seamGeo=own(new THREE.CylinderGeometry(.009,.009,1,5));
 const lineGeo=own(new THREE.CylinderGeometry(.007,.007,1,5));
 const riserGeo=own(new THREE.BoxGeometry(.039,1,.013));
 const buckleGeo=own(new THREE.TorusGeometry(.032,.008,6,12));
 const up=new THREE.Vector3(0,1,0), delta=new THREE.Vector3(), scratch=new THREE.Vector3();
 function stretch(mesh,a,b){
  delta.subVectors(b,a);mesh.position.copy(a).addScaledVector(delta,.5);
  mesh.scale.y=delta.length();
  if(mesh.scale.y>1e-5)mesh.quaternion.setFromUnitVectors(up,delta.normalize());
 }
 function point(u,t,top){
  // Scooped tips, scalloped cell panels and a rounded leading edge.
  const cell=(u+1)*4.5,scallop=Math.sin((cell-Math.floor(cell))*Math.PI);
  const chord=2.08-.52*u*u;
  const height=(top?(.36+.056*scallop):-.042)*Math.sin(Math.PI*(.1+.9*t))**.8;
  return new THREE.Vector3(u*2.72,-.49*u*u+height,(t-.44)*chord+.26*u*u);
 }
 const pos=[],colors=[],indices=[];
 const steps=14;
 for(let cell=0;cell<9;cell++){
  for(const top of [true,false]){
   const first=pos.length/3;
   for(let s=0;s<=4;s++)for(let j=0;j<=steps;j++){
    const u=(cell+s/4)*2/9-1,p=point(u,j/steps,top);
    pos.push(...p.toArray());
    const col=(cell===0||cell===8?rust:cell%3===1?cream:orange).clone().multiplyScalar(top?1:.78);
    colors.push(col.r,col.g,col.b);
   }
   for(let s=0;s<4;s++)for(let j=0;j<steps;j++){
    const a=first+s*(steps+1)+j,b=a+steps+1;
    if(top)indices.push(a,a+1,b,b,a+1,b+1);else indices.push(a,b,a+1,b,b+1,a+1);
   }
  }
 }
 const skin=own(new THREE.BufferGeometry());
 skin.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 skin.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 skin.setIndex(indices);skin.computeVertexNormals();wing.add(new THREE.Mesh(skin,fabric));
 const seamMat=own(new THREE.MeshStandardMaterial({color:0x6f3323,roughness:.85}));
 for(let i=0;i<=9;i++){
  const u=i*2/9-1;
  const lower=point(u,0,false),upper=point(u,0,true);
  const divider=new THREE.Mesh(seamGeo,seamMat);wing.add(divider);stretch(divider,lower,upper);
  for(let j=0;j<7;j++){
   const mesh=new THREE.Mesh(seamGeo,seamMat);wing.add(mesh);
   stretch(mesh,point(u,j/7,false),point(u,(j+1)/7,false));
  }
 }
 const banks=[-1,1].map(side=>{
  const buckle=new THREE.Mesh(buckleGeo,metal);shoulders.add(buckle);
  const riser=new THREE.Mesh(riserGeo,web);root.add(riser);riser.name=side<0?'LeftRiser':'RightRiser';
  const links=[];
  for(const u of [.19,.41,.64,.87])for(const t of [.13,.52,.86]){
   const cord=new THREE.Mesh(lineGeo,thread);cord.name='SuspensionCord';root.add(cord);
   links.push({cord,anchor:point(u*side,t,false)});
  }
  return {side,anchor:new THREE.Vector3(side*.245,-.36,.16),foot:new THREE.Vector3(),split:new THREE.Vector3(),buckle,riser,links};
 });
 for(const b of banks)b.buckle.position.copy(b.anchor);
 let heading=0,wasVisible=false;
 return {root,update(p,yaw,dt){
  root.visible=!!p&&!p.landed;
  if(!root.visible){wasVisible=false;return;}
  const open=smooth((p.age-.2)/.95), pull=smooth(p.age/.35);
  if(!wasVisible)heading=yaw;wasVisible=true;
  const facing=Math.hypot(p.vx,p.vz)>1.6?Math.atan2(-p.vx,-p.vz):heading;
  const error=Math.atan2(Math.sin(facing-heading),Math.cos(facing-heading));
  heading+=clamp(error,-dt*.65,dt*.65);
  root.position.set(p.x,p.y,p.z);
  shoulders.rotation.y=yaw;
  wing.position.set(-p.vx*.1, .65+3.55*open, -p.vz*.1);
  wing.rotation.set(-.08,heading,.035*Math.sin(p.age*2.4)-p.vx*.014,'YXZ');
  wing.scale.set(.075+.925*open,.26+.74*open,.22+.78*open);
  wing.visible=pull>.1;
  shoulders.updateMatrix();wing.updateMatrix();
  for(const b of banks){
   const foot=b.foot.copy(b.anchor).applyMatrix4(shoulders.matrix);
   b.split.set(b.side*(.44+open*.28),.035+.81*open,-.32-open*1.34).applyMatrix4(shoulders.matrix);
   b.riser.visible=wing.visible;
   stretch(b.riser,foot,b.split);
   for(const {cord,anchor} of b.links){
    cord.visible=wing.visible;
    stretch(cord,b.split,scratch.copy(anchor).applyMatrix4(wing.matrix));
   }
  }
 },dispose(){root.removeFromParent();resources.forEach(r=>r.dispose());}};
}
