import {createTesseract} from './tesseract.mjs';
import {createStepPiano} from './piano.mjs';
import {createRobotPianoDuet} from './robot-piano-duet.mjs';
import {batchStaticMeshes} from './static-batching.mjs';

export function createReggiesRoom({THREE,GLTFLoader,manifest}) {
  const group=new THREE.Group();group.name="Reggie’s Robots | furniture and walk-on piano";
  const piano=createStepPiano(),loader=new GLTFLoader(),keys=[],obstacles=[];
  const loads=new Map(),controllers=new Map(),ownedGeometries=new Set(),ownedMaterials=new Set(),ownedTextures=new Set();
  let disposed=false,active=false,elapsed=0,lastPlayer=null,lastKey=null,modeSign=null,modeContext=null,modeTexture=null,duetSign=null,duetContext=null,duetTexture=null;
  const exhibit=new THREE.Group();
  exhibit.position.set(-81.9,.005,-71.25);
  group.add(exhibit);
  const cube=createTesseract(THREE,{scale:.65,position:new THREE.Vector3(0,.75,0)});
  exhibit.add(cube.group);
  for(const [radius,height,y,color] of [[.55,.11,.055,0x453025],[.49,.57,.395,0x533427],[.51,.035,.685,0xc89553],[.54,.065,.735,0x23332e]]){
    const geo=new THREE.CylinderGeometry(radius,radius,height,8);
    const mat=new THREE.MeshStandardMaterial({color,roughness:.33,metalness:color===0xc89553?.7:.15});
    const tier=new THREE.Mesh(geo,mat);tier.position.y=y;exhibit.add(tier);
    ownedGeometries.add(geo);ownedMaterials.add(mat);
  }
  obstacles.push(new THREE.Box3(new THREE.Vector3(-82.45,.005,-71.80),new THREE.Vector3(-81.35,.78,-70.70)));
  const inside=p=>p.x>-82.995&&p.x<-73.005&&p.z>-79.99&&p.z<-70.16&&p.y>.5&&p.y<5.9;
  const hinges = [];
  let doorOpen = 0;
  function makeCabinet(root) {
    const cabinet = new THREE.Group();
    cabinet.position.set(-74.2,0,-71.18);
    root.add(cabinet);
    function part(parent, geometry, color, x,y,z) {
      const mesh = new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.38,metalness:.35}));
      mesh.position.set(x,y,z);
      parent.add(mesh);
      return mesh;
    }
    function box(parent,w,h,d,color,x,y,z) {
      return part(parent,new THREE.BoxGeometry(w,h,d),color,x,y,z);
    }
    const brass=0xc38d47, enamel=0x392b30;
    for (const side of [-1,1]) {
      box(cabinet,.56,1,.035,enamel,0,.50,side*.36);
      const hinge=new THREE.Group();
      cabinet.add(hinge);
      hinge.position.set(-.28,0,side*.343);
      hinges.push({hinge,side});
      box(hinge,.032,.77,.341,brass,0,.395,-side*.171);
      box(hinge,.018,.69,.29,enamel,-.022,.395,-side*.171);
    }
    box(cabinet,.035,1,.74,enamel,.28,.5,0);
    box(cabinet,.58,.22,.75,brass,0,.89,0);
    box(cabinet,.61,.035,.78,enamel,0,1.016,0);
    obstacles.push(new THREE.Box3().setFromObject(cabinet));
    function button(z,color,name) {
      const cap=part(cabinet,new THREE.CylinderGeometry(.077,.083,.042,32),color,0,1.053,z);
      cap.name=name;
      return cap;
    }
    modeSign=button(-.15,0x53d5ca,'Switch piano mode');
    duetSign=button(.15,0x75db8d,'Robot Chopsticks | start-stop button');
    function icon(cap,symbol) {
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
      const ctx=canvas.getContext('2d');
      ctx.textAlign='center';ctx.font='bold 84px sans-serif';ctx.fillStyle='#171523';ctx.fillText(symbol,64,94);
      const map=new THREE.CanvasTexture(canvas);
      const face=new THREE.Mesh(new THREE.PlaneGeometry(.11,.11),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
      face.rotation.x=-Math.PI/2;face.position.y=.022;cap.add(face);
      return face;
    }
    icon(modeSign,'\u266b'); icon(duetSign,'\u25b6'); icon(duetSign,'\u25a0');
    drawDuet();
  }
  function drawMode(){modeSign.material.color.setHex(piano.mode==='free_play'?0x53d5ca:0xf9bc5b);}
  function drawDuet(){if(!duetSign)return;duetSign.children[0].visible=!duet.playing;duetSign.children[1].visible=duet.playing;duetSign.material.color.setHex(duet.playing?0xf58870:0x75db8d);}
  function release(root){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(!o.isMesh)return;gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());root.clear();}
  const ready=Promise.all(manifest.modules.map(async item=>{
    const gltf=await loader.loadAsync(new URL(item.file,manifest.assetBase).href);
    if(disposed){release(gltf.scene);return;}
    const root=gltf.scene;root.name=item.file;root.updateMatrixWorld(true);loads.set(item.file,root);group.add(root);
    if(item.file!=='floor-piano.glb')obstacles.push(new THREE.Box3().setFromObject(root));
    root.traverse(o=>{
      if(o.userData?.pianoNote!==undefined&&o.isMesh){const b=new THREE.Box3().setFromObject(o);keys.push({mesh:o,note:Number(o.userData.pianoNote),box:b,base:o.position.clone(),down:0,travel:Number(o.userData.keyTravel||.015)});}
      if(o.userData?.interaction==='piano.mode'){controllers.set(o,'legacy');}
    });
    for(const o of controllers.keys()){o.removeFromParent();ownedGeometries.add(o.geometry);ownedMaterials.add(o.material);}
    const whiteKeys=keys.filter(k=>k.mesh.name.includes('white')).sort((a,b)=>a.note-b.note);
    const pastel=[0xff9fc4,0xffb28e,0xffdf87,0xb7edaa,0x91d9e9,0xc6b0f0];
    if(item.file==='floor-piano.glb') for(const [i,k] of whiteKeys.entries()){const m=k.mesh.material.clone();ownedMaterials.add(k.mesh.material);m.color.setHex(pastel[i%pastel.length]);k.mesh.material=m;}
    const exclude=new Set();root.traverse(o=>{if(o.userData?.pianoNote!==undefined||o.userData?.interaction)exclude.add(o);});
    batchStaticMeshes(THREE,root,{exclude});
    if(item.file==='floor-piano.glb')makeCabinet(root);
  })).then(()=>{keys.sort((a,b)=>b.box.max.y-a.box.max.y);});
  const duet=createRobotPianoDuet({THREE,group,piano,keys});
  function keyAt(p){return keys.find(k=>p.x>=k.box.min.x&&p.x<=k.box.max.x&&p.z>=k.box.min.z&&p.z<=k.box.max.z)||null;}
  return {
    group,ready,
    toggleRobotPerformance(){if(lastPlayer&&inside(lastPlayer))duet.toggle();},
    handleGesture(player){if(inside(player))void piano.unlock();},
    handleClick(object){
      if(!lastPlayer||!inside(lastPlayer))return false;
      if(object===duetSign||object?.parent===duetSign){duet.toggle();drawDuet();return true;}
      if(object===modeSign||object?.parent===modeSign){void piano.unlock();piano.toggleMode();lastKey=null;drawMode();return true;}
      for(let node=object;node&&node!==group;node=node.parent){if(controllers.has(node)){duet.toggle();drawDuet();return true;}}
      const key=keys.find(k=>k.mesh===object);if(key){void piano.unlock().then(ok=>{if(ok&&!disposed&&active)piano.strike(key.note);});return true;}
      return false;
    },
    checkCollision(candidate,current,r=.35){if(disposed||candidate.y>5.9||current.y>5.9)return false;const feet=candidate.y-2;return obstacles.some(b=>candidate.y>b.min.y&&feet<b.max.y&&candidate.x>=b.min.x-r&&candidate.x<=b.max.x+r&&candidate.z>=b.min.z-r&&candidate.z<=b.max.z+r);},
    update(delta,player,{flying=false,muted=false}={}){
      lastPlayer=player;elapsed+=Math.max(0,Math.min(delta,.1));const wasActive=active;active=inside(player);piano.setMuted(muted||!active);if(active)cube.update(Math.min(delta,.1));
      if(wasActive&&!active){duet.stop();piano.stop();lastKey=null;}
      if(muted)duet.stop();
      const duetWasPlaying=duet.playing;const dt=Math.min(delta,.1);const opening=duet.playing;doorOpen=THREE.MathUtils.clamp(doorOpen+(opening?1:-1)*dt*2,0,1);for(const {hinge,side} of hinges)hinge.rotation.y=side*doorOpen*Math.PI/2; if(!opening||doorOpen>=1)duet.update(dt);if(duetWasPlaying!==duet.playing)drawDuet();
      const key=active&&!flying?keyAt(player):null;
      // The keyboard is a shallow walkable surface, not a blocking hull.
      if(active&&!flying){const surface=key?key.box.max.y:.005;if(player.y<3)player.y=surface+2;}
      if(key&&key!==lastKey&&!duet.playing){piano.strike(key.note);}lastKey=key;
      for(const k of keys){k.down=THREE.MathUtils.lerp(k.down,(k===key||duet.keyDown(k.note))?1:0,Math.min(1,delta*18));k.mesh.position.copy(k.base);k.mesh.position.y-=k.down*k.travel;}
    },
    dispose(){if(disposed)return;disposed=true;cube.dispose();duet.dispose();piano.dispose();for(const root of loads.values())release(root);ownedGeometries.forEach(g=>g.dispose());ownedMaterials.forEach(m=>m.dispose());ownedTextures.forEach(t=>t.dispose());group.removeFromParent();group.clear();}
  };
}
