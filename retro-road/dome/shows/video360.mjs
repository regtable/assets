export async function createVideoDome({THREE,definition,document:doc=globalThis.document}){
 if(!definition.videoUrl)throw Error('A 360° equirectangular video URL is required');
 const group=new THREE.Group();group.name='Dome_Interior_'+definition.id;
 const video=doc.createElement('video');video.crossOrigin='anonymous';video.playsInline=true;video.muted=true;video.preload='metadata';video.loop=!!definition.loop;video.src=definition.videoUrl;
 const texture=new THREE.VideoTexture(video);texture.colorSpace=THREE.SRGBColorSpace;
 const sphere=new THREE.Mesh(new THREE.SphereGeometry(11.55,96,64),new THREE.MeshBasicMaterial({map:texture,side:THREE.BackSide,fog:false,toneMapped:false}));sphere.position.y=2;sphere.scale.x=-1;group.add(sphere);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(11.7,96),new THREE.MeshBasicMaterial({color:0,side:THREE.DoubleSide}));floor.rotation.x=-Math.PI/2;floor.position.y=.055;group.add(floor);
 const controls=doc.createElement('div');controls.style.cssText='display:flex;gap:8px;flex-wrap:wrap';const status=doc.createElement('span');status.textContent='360° video · press Play';controls.append(status);
 function button(label,fn){const b=doc.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;controls.append(b);return b;}
 button('Play / pause',()=>{if(video.paused)video.play().catch(e=>status.textContent='Playback unavailable: '+e.message);else video.pause();});
 button('Rotate left',()=>sphere.rotation.y+=Math.PI/8);button('Rotate right',()=>sphere.rotation.y-=Math.PI/8);button('Reset view',()=>sphere.rotation.y=0);button('Mute / unmute',()=>video.muted=!video.muted);
 return {group,controls,activate(){status.textContent='360° video · press Play';},deactivate(){video.pause();},update(){},dispose(){video.pause();video.removeAttribute('src');video.load();controls.remove();}};
}
