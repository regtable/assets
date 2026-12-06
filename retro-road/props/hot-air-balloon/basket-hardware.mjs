// Standalone valve assembly mounted to the existing burner cage. All
// measurements are in the baked model's basket space, not scene space.
export function addBasketHardware(THREE,root,resources){
 const own=r=>(resources.add(r),r);
 const steel=own(new THREE.MeshStandardMaterial({color:0x2b3434,metalness:.67,roughness:.43}));
 const brass=own(new THREE.MeshStandardMaterial({color:0xb47836,metalness:.61,roughness:.37}));
 const red=own(new THREE.MeshStandardMaterial({color:0x862c21,metalness:.28,roughness:.42}));
 const mount=new THREE.Group();mount.name='BurnerValveAssembly';mount.position.set(.429,2.66,-.531);root.add(mount);
 function mesh(g,m,p,x=0,y=0,z=0){const o=new THREE.Mesh(own(g),m);p.add(o);o.position.set(x,y,z);return o;}
 // Split clamp wraps the existing right-hand upright, with stand-off and stem.
 mesh(new THREE.BoxGeometry(.138,.12,.123),steel,mount);
 mesh(new THREE.BoxGeometry(.095,.087,.16),brass,mount,0,0,.075);
 const shaft=mesh(new THREE.CylinderGeometry(.029,.029,.102,12),steel,mount,0,0,.16);shaft.rotation.x=Math.PI/2;
 const wheel=new THREE.Group();wheel.name='BurnerHandWheel';mount.add(wheel);wheel.position.z=.205;
 mesh(new THREE.TorusGeometry(.125,.016,8,32),red,wheel);
 mesh(new THREE.SphereGeometry(.031,12,8),brass,wheel);
 for(let i=0;i<3;i++){const a=i*2*Math.PI/3, spoke=mesh(new THREE.BoxGeometry(.013,.126,.019),red,wheel,-Math.sin(a)*.06,Math.cos(a)*.06,0);spoke.rotation.z=a;}
 return wheel;
}
