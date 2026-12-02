import {createStepPiano} from './piano.mjs';
import {createRobotPianoDuet} from './robot-piano-duet.mjs';
import {batchStaticMeshes} from './static-batching.mjs';

export function createReggiesRoom({THREE,GLTFLoader,manifest}) {
  const group=new THREE.Group();group.name="Reggie’s Robots | furniture and walk-on piano";
  const piano=createStepPiano(),loader=new GLTFLoader(),mixers=[],keys=[],obstacles=[];
  const loads=new Map(),controllers=new Map(),ownedGeometries=new Set(),ownedMaterials=new Set(),ownedTextures=new Set();
  let disposed=false,active=false,elapsed=0,lastPlayer=null,lastKey=null,modeSign=null,modeContext=null,modeTexture=null,duetSign=null,duetContext=null,duetTexture=null;
  const inside=p=>p.x>-82.995&&p.x<-73.005&&p.z>-79.99&&p.z<-70.16&&p.y>.5&&p.y<5.9;
  function textSign(parent){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const ctx=canvas.getContext('2d');
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;ownedTextures.add(tex);
    const mat=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide});ownedMaterials.add(mat);
    const geo=new THREE.PlaneGeometry(.48,.24);ownedGeometries.add(geo);const sign=new THREE.Mesh(geo,mat);
    // Visible from the west/room side of the mode pedestal.
    sign.rotation.y=-Math.PI/2;sign.position.set(-74.456,.96,-71.18);parent.add(sign);modeSign=sign;modeContext=ctx;modeTexture=tex;drawMode();
    const c=document.createElement("canvas");c.width=1024;c.height=256;duetContext=c.getContext("2d");duetTexture=new THREE.CanvasTexture(c);duetTexture.colorSpace=THREE.SRGBColorSpace;ownedTextures.add(duetTexture);const m=new THREE.MeshBasicMaterial({map:duetTexture,side:THREE.DoubleSide});ownedMaterials.add(m);const g=new THREE.PlaneGeometry(.62,.20);ownedGeometries.add(g);duetSign=new THREE.Mesh(g,m);duetSign.name="Robot Chopsticks | start-stop button";duetSign.rotation.y=-Math.PI/2;duetSign.position.set(-74.47,1.23,-71.18);parent.add(duetSign);drawDuet();
  }
  function drawMode(){if(!modeContext)return;const c=modeContext;c.fillStyle='#17130d';c.fillRect(0,0,1024,512);c.textAlign='center';c.fillStyle='#f3d683';c.font='bold 65px sans-serif';c.fillText('PIANO MODE',512,110);c.font='bold 53px sans-serif';c.fillText(piano.mode==='free_play'?'FREE PLAY':'CHOPSTICKS',512,230);c.font='36px sans-serif';c.fillText('Tap to switch · walk on the keys',512,345);modeTexture.needsUpdate=true;}
  function drawDuet(){if(!duetContext)return;const c=duetContext;c.fillStyle="#231608";c.fillRect(0,0,1024,256);c.fillStyle="#ffe19b";c.textAlign="center";c.font="bold 62px sans-serif";c.fillText("ROBOT CHOPSTICKS",512,95);c.font="46px sans-serif";c.fillText(duet.playing?"TAP TO STOP":"TAP TO PLAY FULL DUET",512,190);duetTexture.needsUpdate=true;}
  function release(root){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(!o.isMesh)return;gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());root.clear();}
  const ready=Promise.all(manifest.modules.map(async item=>{
    const gltf=await loader.loadAsync(new URL(item.file,manifest.assetBase).href);
    if(disposed){release(gltf.scene);return;}
    const root=gltf.scene;root.name=item.file;root.updateMatrixWorld(true);loads.set(item.file,root);group.add(root);
    if(item.file!=='floor-piano.glb')obstacles.push(new THREE.Box3().setFromObject(root));
    root.traverse(o=>{
      if(o.userData?.pianoNote!==undefined&&o.isMesh){const b=new THREE.Box3().setFromObject(o);keys.push({mesh:o,note:Number(o.userData.pianoNote),box:b,base:o.position.clone(),down:0,travel:Number(o.userData.keyTravel||.015)});}
      if(o.userData?.interaction==='piano.mode'){controllers.set(o,'mode');obstacles.push(new THREE.Box3().setFromObject(o));}
    });
    const exclude=new Set();root.traverse(o=>{if(o.userData?.pianoNote!==undefined||o.userData?.interaction)exclude.add(o);});
    batchStaticMeshes(THREE,root,{exclude});
    if(gltf.animations?.length){const mixer=new THREE.AnimationMixer(root);for(const clip of gltf.animations)mixer.clipAction(clip).setLoop(THREE.LoopRepeat,Infinity).play();mixers.push(mixer);}
    if(item.file==='floor-piano.glb')textSign(root);
  })).then(()=>{keys.sort((a,b)=>b.box.max.y-a.box.max.y);});
  const duet=createRobotPianoDuet({THREE,group,piano,keys});
  function keyAt(p){return keys.find(k=>p.x>=k.box.min.x&&p.x<=k.box.max.x&&p.z>=k.box.min.z&&p.z<=k.box.max.z)||null;}
  return {
    group,ready,
    toggleRobotPerformance(){if(lastPlayer&&inside(lastPlayer))duet.toggle();},
    handleGesture(player){if(inside(player))void piano.unlock();},
    handleClick(object){
      if(!lastPlayer||!inside(lastPlayer))return false;
      if(object===duetSign){duet.toggle();drawDuet();return true;}
      if(object===modeSign){void piano.unlock();piano.toggleMode();lastKey=null;drawMode();return true;}
      for(let node=object;node&&node!==group;node=node.parent){if(controllers.has(node)){duet.toggle();drawDuet();return true;}}
      const key=keys.find(k=>k.mesh===object);if(key){void piano.unlock().then(ok=>{if(ok&&!disposed&&active)piano.strike(key.note);});return true;}
      return false;
    },
    checkCollision(candidate,current,r=.35){if(disposed||candidate.y>5.9||current.y>5.9)return false;const feet=candidate.y-2;return obstacles.some(b=>candidate.y>b.min.y&&feet<b.max.y&&candidate.x>=b.min.x-r&&candidate.x<=b.max.x+r&&candidate.z>=b.min.z-r&&candidate.z<=b.max.z+r);},
    update(delta,player,{flying=false,muted=false}={}){
      lastPlayer=player;elapsed+=Math.max(0,Math.min(delta,.1));const wasActive=active;active=inside(player);piano.setMuted(muted||!active);
      if(wasActive&&!active){duet.stop();piano.stop();lastKey=null;}
      if(muted)duet.stop();
      const duetWasPlaying=duet.playing;duet.update(Math.min(delta,.1));if(duetWasPlaying!==duet.playing)drawDuet();
      const key=active&&!flying?keyAt(player):null;
      // The keyboard is a shallow walkable surface, not a blocking hull.
      if(active&&!flying){const surface=key?key.box.max.y:.005;if(player.y<3)player.y=surface+2;}
      if(key&&key!==lastKey&&!duet.playing){piano.strike(key.note);}lastKey=key;
      for(const k of keys){k.down=THREE.MathUtils.lerp(k.down,(k===key||duet.keyDown(k.note))?1:0,Math.min(1,delta*18));k.mesh.position.copy(k.base);k.mesh.position.y-=k.down*k.travel;}
      for(const mixer of mixers)mixer.update(Math.min(delta,.1));
    },
    dispose(){if(disposed)return;disposed=true;duet.dispose();piano.dispose();mixers.forEach(m=>m.stopAllAction());for(const root of loads.values())release(root);ownedGeometries.forEach(g=>g.dispose());ownedMaterials.forEach(m=>m.dispose());ownedTextures.forEach(t=>t.dispose());group.removeFromParent();group.clear();}
  };
}
