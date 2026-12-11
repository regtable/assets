/** Retro Road: standalone Dodgy Dave kit. Host passes its own Three.js and GLTFLoader. */
const relative = (file) => new URL(file, import.meta.url).href;
export const DAVE_ASSETS = Object.freeze({
  car: relative('dodgy-dave-cortina.glb'),
  dave: relative('dodgy-dave.glb'),
  tray: relative('dodgy-dave-boot-stock.glb'),
  catalog: relative('stash-catalog.json'),
});
export const WHEEL_NAMES = Object.freeze(['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR']);
const OPEN_TIME = 3.2916666666666665; // Keyframe of the complete boot opening.
const OPEN_WALL_TIME = 1.15;
const cancelled = () => new DOMException('Dodgy Dave asset load cancelled', 'AbortError');
function clean(groups) {
  const geometries = new Set(), materials = new Set(), textures = new Set(), skeletons = new Set();
  for (const g of groups) g?.traverse((obj) => {
    if (obj.geometry) geometries.add(obj.geometry);
    if (obj.skeleton) skeletons.add(obj.skeleton);
    for (const m of (Array.isArray(obj.material) ? obj.material : [obj.material])) {
      if (!m) continue;
      materials.add(m);
      Object.values(m).forEach((v) => { if (v?.isTexture) textures.add(v); });
    }
  });
  geometries.forEach((g) => g.dispose());
  skeletons.forEach((s) => s.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}

/**
 * Load three models and the catalog as a unit; reject without partial placement.
 * Returns a parked vendor assembly. No game/economy/artist mutation or UI by default.
 * If overriding catalogURL, place its image folder next to that URL.
 */
export async function createDodgyDave({
  THREE, loader, parent, position = [0, 0, 0], yaw = 0,
  daveOffset = [1.32, 0, -1.68], daveYaw = Math.PI - 0.30,
  carURL = DAVE_ASSETS.car, daveURL = DAVE_ASSETS.dave, trayURL = DAVE_ASSETS.tray,
  catalogURL = DAVE_ASSETS.catalog, fetcher = globalThis.fetch, signal,
} = {}) {
  if (!THREE?.AnimationMixer || !loader?.loadAsync || !parent?.add || !fetcher) {
    throw new TypeError('Expected THREE, GLTFLoader, a Three.js parent and fetch');
  }
  if (signal?.aborted) throw cancelled();
  const readCatalog = async () => {
    const res = await fetcher(catalogURL, {signal});
    if (!res.ok) throw new Error('Dodgy Dave catalog failed to load (' + res.status + ')');
    return res.json();
  };
  const loaded = await Promise.allSettled([
    ...[carURL, daveURL, trayURL].map((url) => Promise.resolve().then(() => loader.loadAsync(url))),
    readCatalog(),
  ]);
  const models = loaded.slice(0, 3).map((x) => x.value);
  const bad = loaded.find((x) => x.status === 'rejected');
  if (bad || signal?.aborted) {
    clean(models.map((x) => x?.scene));
    throw signal?.aborted ? cancelled() : bad.reason;
  }
  const [carGLB, daveGLB, trayGLB] = models;
  const [car, dave, tray] = models.map((g) => g.scene);
  const stock = loaded[3].value.items;
  let bootAnchor, bootClip, idleClip, pitchClip, wheels, stockNodes, products;
  try {
    bootAnchor = car.getObjectByName('Boot_Contents');
    bootClip = carGLB.animations.find((a) => a.name === 'BootReveal');
    idleClip = daveGLB.animations.find((a) => a.name === 'Idle');
    pitchClip = daveGLB.animations.find((a) => a.name === 'Pitch');
    wheels = Object.freeze(Object.fromEntries(WHEEL_NAMES.map((name) => [name, car.getObjectByName(name)])));
    if (!bootAnchor || !bootClip || !idleClip || !pitchClip || Object.values(wheels).some((wheel) => !wheel)) {
      throw new Error('Missing boot, wheels or Dave animation bindings');
    }
    if (!Array.isArray(stock) || stock.length !== 26 ||
        new Set(stock.map((item) => item.id)).size !== 26 ||
        stock.some((item, i) => item.letter !== String.fromCharCode(65 + i) || !item.artistCue?.id ||
          !/^stash\/[a-z0-9-]+\.png$/.test(item.image))) throw new Error('Invalid A–Z stock catalog');
    products = Object.freeze(stock.map((item) => Object.freeze({
      ...item, artistCue: Object.freeze({...item.artistCue}),
      imageURL: new URL(item.image, new URL(catalogURL, import.meta.url)).href,
    })));
    stockNodes = products.map((item) => tray.getObjectByName('Stock_' + item.letter));
    if (stockNodes.some((obj, i) => obj?.userData?.stockId !== products[i].id)) {
      throw new Error('A–Z catalog does not match boot stock meshes');
    }
  } catch (err) {
    clean([car, dave, tray]); throw err;
  }
  const byStockId = new Map(products.map((item) => [item.id, item]));
  const root = new THREE.Group();
  root.name = 'Dodgy Dave • vendor';
  root.position.fromArray(position); root.rotation.y = yaw;
  dave.position.fromArray(daveOffset); dave.rotation.y = daveYaw;
  const blockers = [];
  car.traverse((obj) => { if (obj.isMesh && obj.visible) blockers.push(obj); });
  root.add(car, dave); bootAnchor.add(tray);
  const bootMixer = new THREE.AnimationMixer(car), daveMixer = new THREE.AnimationMixer(dave);
  const boot = bootMixer.clipAction(bootClip).play();
  boot.paused = true;
  const idle = daveMixer.clipAction(idleClip).play();
  const pitch = daveMixer.clipAction(pitchClip).setLoop(THREE.LoopOnce, 1);
  pitch.clampWhenFinished = true;
  let disposed = false, aimedOpen = false, opening = 0, pitching = false;
  let pitchFade = 0;
  const onFinished = ({action}) => {
    if (action !== pitch) return;
    pitching = false; pitchFade = .18;
    idle.reset().setEffectiveWeight(1).play().crossFadeFrom(pitch, .18, false);
  };
  daveMixer.addEventListener('finished', onFinished);
  function applyBoot() {
    boot.time = opening * OPEN_TIME;
    bootMixer.update(0);
  }
  function setBootOpen(open) {
    if (disposed || aimedOpen === Boolean(open)) return false;
    aimedOpen = Boolean(open);
    if (aimedOpen) playPitch();
    return true;
  }
  function playPitch() {
    if (disposed || pitching) return false;
    pitchFade = 0; pitching = true;
    pitch.reset().setEffectiveWeight(1).play().crossFadeFrom(idle, .15, false);
    return true;
  }
  function update(dt) {
    if (disposed || !(dt > 0) || !Number.isFinite(dt)) return;
    const before = opening, delta = dt / OPEN_WALL_TIME;
    opening = aimedOpen ? Math.min(1, opening+delta) : Math.max(0, opening-delta);
    if (opening !== before) applyBoot();
    daveMixer.update(dt);
    if (pitchFade > 0) {
      pitchFade = Math.max(0, pitchFade-dt);
      if (!pitchFade) pitch.stop();
    }
  }
  function pickStock(raycaster) {
    if (disposed || !aimedOpen || opening < .95 || !raycaster?.intersectObjects) return null;
    root.updateWorldMatrix(true, true);
    const hit = raycaster.intersectObjects(stockNodes, false)[0];
    if (!hit || raycaster.intersectObjects(blockers, false).some((wall) => wall.distance < hit.distance - .001)) return null;
    return byStockId.get(hit.object.userData.stockId) ?? null;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    signal?.removeEventListener('abort', dispose);
    daveMixer.removeEventListener('finished', onFinished);
    bootMixer.stopAllAction(); daveMixer.stopAllAction();
    bootMixer.uncacheRoot(car); daveMixer.uncacheRoot(dave);
    root.removeFromParent(); clean([car, dave]);
  }
  applyBoot();
  parent.add(root);
  signal?.addEventListener('abort', dispose, { once: true });
  if (signal?.aborted) {
    dispose();
    throw cancelled();
  }
  return {
    root, car, dave, tray, wheels, products, setBootOpen, playPitch, pickStock, update, dispose,
    get bootIsOpen() { return !disposed && aimedOpen && opening >= .95; },
  };
}
