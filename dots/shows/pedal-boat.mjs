// One shared swell drives the sea mesh and the boat. The eye follows the seat
// while the visitor retains control of the camera orientation.
export function createPedalBoat(T, group) {
 const water = new T.Mesh(new T.RingGeometry(.001,11.7,64,16).rotateX(-Math.PI/2),
  new T.MeshPhongMaterial({color:0x194859,emissive:0x09202a,specular:0x819ea8,shininess:40,flatShading:true,side:T.DoubleSide}));
 water.name='Planetarium sea';group.add(water);
 const boat=new T.Group();boat.name='Pedal boat';group.add(boat);
 const paint=color=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.15,roughness:.48});
 const teal=paint(0x328381),cream=paint(0xe4cf9d),metal=paint(0x71848a);
 function part(geometry,material,x,y,z){const mesh=new T.Mesh(geometry,material);mesh.position.set(x,y,z);boat.add(mesh);return mesh;}
 function box(x,y,z,w,h,d,mat){return part(new T.BoxGeometry(w,h,d),mat,x,y,z);}
 for(const x of [-.59,.59]){
  const hull=part(new T.SphereGeometry(1,16,8),teal,x,.04,0);hull.scale.set(.27,.27,1.38);
 }
 box(0,.23,0,1.22,.12,1.78,cream);
 box(0,.47,.32,.91,.14,.5,teal);
 box(0,.73,.57,.92,.48,.12,teal).rotation.x=.12;
 const axle=part(new T.CylinderGeometry(.04,.04,.55,8),metal,0,.44,-.39);axle.rotation.z=Math.PI/2;
 for(const sign of [-1,1]){
  box(sign*.28,.44+sign*.08,-.39,.05,.19,.06,metal);
  box(sign*.34,.44+sign*.16,-.39,.18,.05,.14,teal);
 }
 const eye=new T.Object3D();eye.position.set(0,1.43,.27);boat.add(eye);
 const ray=new T.Raycaster(),pointer=new T.Vector2(),positions=water.geometry.attributes.position;
 let time=0,moving=true;
 const height=(x,z)=>.07+.044*Math.sin(.85*x+.52*z+time*.85)+.022*Math.sin(.34*x-1.15*z+time*.62);
 function pose(){
  for(let i=0;i<positions.count;i++)positions.setY(i,height(positions.getX(i),positions.getZ(i)));
  positions.needsUpdate=true;water.geometry.computeVertexNormals();
  boat.position.y=height(0,0);
  boat.rotation.z=Math.atan2(height(.5,0)-height(-.5,0),1);
  boat.rotation.x=-Math.atan2(height(0,.5)-height(0,-.5),1);
 }
 pose();
 return {eye,update(dt){if(moving){time+=Math.min(.1,dt);pose();}},toggle(){moving=!moving;},
  hitWater(camera,canvas,event,locked){
   if(!camera||!canvas)return false;
   const bounds=canvas.getBoundingClientRect();
   if(!bounds.width||!bounds.height)return false;
   if(locked===canvas)pointer.set(0,0);
   else pointer.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
   ray.setFromCamera(pointer,camera);
   return ray.intersectObjects([boat,water],true)[0]?.object===water;
  }};
}
