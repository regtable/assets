import {createLoaf as mountGame} from '../cabinets/loaf/loaf.mjs';

function release(root) {
  root.removeFromParent();
  const resources = new Set();
  root.traverse(o => {
    if (!o.isMesh) return;
    resources.add(o.geometry);
    for (const m of [].concat(o.material)) {
      resources.add(m);
      for (const t of Object.values(m)) if (t?.isTexture) resources.add(t);
    }
  });
  for (const item of resources) item.dispose();
}

// Footprints in the exported room coordinates. Leave the aisle along the fronts open.
function blocked(p, r, loaded) {
  if (loaded.has('pinball') && p.y > 0 && p.y < 3.6 && Math.hypot(Math.max(-65.235-p.x,0,p.x+63.005),Math.max(-47.461-p.z,0,p.z+46.595)) <= r) return true;
  if (p.y > 3.65 || p.y <= 0 || p.z < -42 || p.z > -37 || p.x < -74 || p.x > -62) return false;
  const box = (x0,x1,z0,z1) => Math.hypot(Math.max(x0-p.x,0,p.x-x1),Math.max(z0-p.z,0,p.z-z1)) <= r;
  if (loaded.has('machines') && box(-72.86,-70.01,-39.13,-38.13)) return true;
  if (!loaded.has('desks')) return false;
  return box(-70,-63,-39.53,-38) ||
    Math.hypot(p.x+68.504,p.z+39.53) <= 1.5+r ||
    box(-67,-63,-40.09,-39.53) || box(-65.5,-63,-41,-40.09) ||
    Math.hypot(p.x+65.5,p.z+39.53) <= 1.48+r;
}

export async function createLoaf(options) {
  const {parent, GLTFLoader, assetBase} = options;
  const game = await mountGame(options);
  const loaded = new Map(), pending = new Set(), retry = new Map();
  let disposed = false;
  async function load(name) {
    if (disposed || loaded.has(name) || pending.has(name) || performance.now() < (retry.get(name) || 0)) return;
    pending.add(name);
    try {
      const url = new URL('../../fixtures/'+name+'.glb',assetBase);
      const {scene} = await new GLTFLoader().loadAsync(url.href);
      if (disposed) return release(scene);
      scene.name = 'Awesome Arcade '+name;
      scene.traverse(o => {
        if (o.isMesh && o.material?.transparent && o.material.map) {
          o.material.alphaTest = .03;
          o.material.depthWrite = false;
        }
      });
      parent.add(scene);
      loaded.set(name,scene);
    } catch (error) {
      retry.set(name,performance.now()+10000);
      if (!disposed) console.warn('Arcade '+name+' failed to load',error);
    } finally {pending.delete(name)}
  }
  function ensure() {
    if (!disposed && parent.visible && loaded.size < 3) {
      if (!pending.has('machines') && !loaded.has('machines')) void load('machines');
      if (!pending.has('pinball') && !loaded.has('pinball')) void load('pinball');
      if (!pending.has('desks') && !loaded.has('desks')) void load('desks');
    }
  }
  ensure();
  return {
    get active(){return game.active},
    handleClick(obj){return game.handleClick(obj)},
    update(dt){ensure();game.update(dt)},
    checkCollision(p,r=.2){return game.checkCollision(p,r) || blocked(p,r,loaded)},
    dispose(){
      if (disposed) return;
      disposed = true;
      game.dispose();
      for (const root of loaded.values()) release(root);
      loaded.clear();
    }
  };
}


