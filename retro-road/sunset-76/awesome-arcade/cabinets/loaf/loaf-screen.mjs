import {createCartridge} from './loaf-cartridge.mjs';
/** Attach a live cartridge without changing the model's atlas or any other mesh. */
export function mountCartridge({THREE,cabinet,canvas,seed}){
  const screen=cabinet?.getObjectByName('ScreenSurface');
  if(!screen?.isMesh)throw new Error('Model requires a mesh named ScreenSurface');
  const oldGeom=screen.geometry,oldMat=screen.material;
  const screenUV=oldGeom.getAttribute('uv1');
  if(!screenUV)throw new Error('ScreenSurface is missing TEXCOORD_1');
  const game=createCartridge({canvas,seed});
  const texture=new THREE.CanvasTexture(game.canvas);
  texture.flipY=false;texture.colorSpace=THREE.SRGBColorSpace;
  texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;texture.generateMipmaps=false;
  const g=oldGeom.clone();g.setAttribute('uv',screenUV.clone());screen.geometry=g;
  const m=new THREE.MeshBasicMaterial({map:texture,toneMapped:false});screen.material=m;
  let disposed=false;
  return {
    game,screen,texture,
    update(dt){if(!disposed){game.update(dt);texture.needsUpdate=true;}},
    dispose(){if(disposed)return;disposed=true;game.clearInput();screen.geometry=oldGeom;screen.material=oldMat;g.dispose();m.dispose();texture.dispose();}
  };
}
/** Focus the supplied viewport for key controls, and raycast pointer positions to top-origin display UV. */
export function bindCartridgeInput({THREE,camera,cabinet,element,game,screen}){
  const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
  const oldTab=element.getAttribute('tabindex');if(element.tabIndex<0)element.tabIndex=0;
  function coords(e){
    const box=element.getBoundingClientRect();if(!box.width||!box.height)return null;
    ndc.set(2*(e.clientX-box.left)/box.width-1,1-2*(e.clientY-box.top)/box.height);
    camera.updateMatrixWorld();cabinet.updateMatrixWorld(true);ray.setFromCamera(ndc,camera);
    const hits=ray.intersectObject(cabinet,true);
    const hit=hits.find(h=>h.object.visible&&h.object.material?.visible!==false);
    return hit?.object===screen&&hit.uv?hit.uv:null;
  }
  const down=e=>{if(game.useKey(e.code,true))e.preventDefault();};
  const up=e=>{if(game.useKey(e.code,false))e.preventDefault();};
  const move=e=>{if(!e.buttons&&e.pointerType==='mouse')return;const p=coords(e);if(p)game.pointer(p.x,p.y);else game.pointer(null,null);};
  const press=e=>{const p=coords(e);if(!p)return;element.focus({preventScroll:true});if(game.snapshot().phase!=='play')game.start();game.pointer(p.x,p.y);};
  const leave=()=>game.pointer(null,null);const blur=()=>game.clearInput();
  const events={keydown:down,keyup:up,pointerup:leave,pointermove:move,pointerdown:press,pointerleave:leave,pointercancel:leave,blur};
  for(const [n,fn] of Object.entries(events))element.addEventListener(n,fn);
  return ()=>{for(const [n,fn] of Object.entries(events))element.removeEventListener(n,fn);if(oldTab===null)element.removeAttribute('tabindex');else element.setAttribute('tabindex',oldTab);game.clearInput();};
}

