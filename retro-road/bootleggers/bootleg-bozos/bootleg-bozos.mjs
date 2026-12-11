// Standalone scene prop: no globals, click handlers, payments, or record-store changes.
export const DEFAULT_BOZO_OFFSET = Object.freeze([-1.92, 0, 0.96]);
export const WHEEL_NAMES = Object.freeze(['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR']);
export const BOZO_ASSETS = Object.freeze({
  van: new URL('./bootleg-bozos-van.glb', import.meta.url).href,
  bootlegger: new URL('./bootlegger.glb', import.meta.url).href,
});
export const BOZO_STOCK = Object.freeze([
  Object.freeze({title: 'Rumours-ish', medium: 'vinyl', priceLabel: '£2', pitch: 'All of the drama. Some of the notes.'}),
  Object.freeze({title: 'Not Quite Hits, Vol. 1', medium: 'CD', priceLabel: '£1', pitch: 'The scratches are part of the remix.'}),
  Object.freeze({title: 'Pocket Disco 76', medium: 'USB', priceLabel: '50p', pitch: 'Eighteen tracks. At least seven are different.'}),
]);

function abortError() {
  return new DOMException('Bootleg Bozos was cancelled before placement.', 'AbortError');
}

function disposeScenes(scenes) {
  const geo = new Set(), mat = new Set(), tex = new Set(), skins = new Set();
  for (const scene of scenes) {
    scene.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.skeleton) skins.add(o.skeleton);
      if (o.material) {
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          mat.add(m);
          for (const t of Object.values(m)) if (t?.isTexture) tex.add(t);
        }
      }
    });
  }
  for (const s of skins) s.dispose?.();
  for (const t of tex) t.dispose?.();
  for (const m of mat) m.dispose?.();
  for (const g of geo) g.dispose?.();
}

function asArray(value, name) {
  if (!Array.isArray(value) || value.length !== 3 || value.some(x => !Number.isFinite(x))) {
    throw new TypeError(name + ' must be three finite metre coordinates.');
  }
  return value;
}

export async function createBootlegBozos({
  THREE, loader, parent, position = [0, 0, 0], yaw = 0,
  characterOffset = DEFAULT_BOZO_OFFSET, characterYaw = -.34,
  vanURL = BOZO_ASSETS.van, bootleggerURL = BOZO_ASSETS.bootlegger, signal,
}) {
  if (!THREE?.Group || !THREE?.AnimationMixer || !loader?.loadAsync || !parent?.isObject3D) {
    throw new TypeError('Pass THREE, a GLTFLoader instance, and a Three.js parent.');
  }
  asArray(position, 'position');
  asArray(characterOffset, 'characterOffset');
  if (!Number.isFinite(yaw) || !Number.isFinite(characterYaw)) throw new TypeError('Yaw must be in radians.');
  if (signal?.aborted) throw abortError();

  const results = await Promise.allSettled([vanURL, bootleggerURL].map(url => loader.loadAsync(url)));
  const parsed = results.filter(r => r.status === 'fulfilled').map(r => r.value.scene).filter(Boolean);
  if (signal?.aborted || results.some(r => r.status === 'rejected')) {
    disposeScenes(parsed);
    if (signal?.aborted) throw abortError();
    throw new Error('Could not load both Bootleg Bozos GLBs.', {cause: results.find(r => r.status === 'rejected')?.reason});
  }

  const [v, c] = results.map(r => r.value);
  const idleClip = THREE.AnimationClip.findByName(c.animations || [], 'Idle');
  const revealClip = THREE.AnimationClip.findByName(c.animations || [], 'CoatReveal');
  const doorsClip = THREE.AnimationClip.findByName(v.animations || [], 'RearDoors');
  const wheels = Object.fromEntries(WHEEL_NAMES.map(name => [name, v.scene?.getObjectByName(name)]));
  if (!v.scene || !c.scene || !idleClip || !revealClip || !doorsClip || Object.values(wheels).some(w => !w)) {
    disposeScenes(parsed);
    throw new Error('The Bootleg Bozos GLBs are missing a named animation or wheel pivot.');
  }
  const root = new THREE.Group();
  root.name = 'Bootleg Bozos parked van and seller';
  root.position.fromArray(position);
  root.rotation.y = yaw;
  c.scene.position.fromArray(characterOffset);
  c.scene.rotation.y = characterYaw;
  root.add(v.scene, c.scene);
  parent.add(root);

  const cm = new THREE.AnimationMixer(c.scene), vm = new THREE.AnimationMixer(v.scene);
  const idle = cm.clipAction(idleClip), reveal = cm.clipAction(revealClip), doors = vm.clipAction(doorsClip);
  reveal.setLoop(THREE.LoopOnce, 1);
  doors.setLoop(THREE.LoopOnce, 1);
  reveal.clampWhenFinished = true;
  doors.clampWhenFinished = true;
  idle.play();

  let revealing = false, doorMoving = false, disposed = false;
  const revealDone = e => {
    if (e.action !== reveal) return;
    revealing = false;
    reveal.stop();
    idle.reset().play();
  };
  const doorDone = e => { if (e.action === doors) doorMoving = false; };
  cm.addEventListener('finished', revealDone);
  vm.addEventListener('finished', doorDone);
  const onAbort = () => dispose();
  signal?.addEventListener('abort', onAbort, {once: true});

  function dispose() {
    if (disposed) return;
    disposed = true;
    signal?.removeEventListener('abort', onAbort);
    cm.removeEventListener('finished', revealDone);
    vm.removeEventListener('finished', doorDone);
    cm.stopAllAction(); vm.stopAllAction();
    cm.uncacheRoot(c.scene); vm.uncacheRoot(v.scene);
    root.removeFromParent();
    disposeScenes([v.scene, c.scene]);
  }

  return {
    root, van: v.scene, bootlegger: c.scene, wheels: Object.freeze(wheels), stock: BOZO_STOCK,
    get revealing() { return revealing && !disposed; },
    get doorMoving() { return doorMoving && !disposed; },
    playReveal() {
      if (revealing || disposed) return false;
      revealing = true;
      idle.stop();
      reveal.reset().play();
      return true;
    },
    playRearDoors() {
      if (doorMoving || disposed) return false;
      doorMoving = true;
      doors.reset().play();
      return true;
    },
    update(dt) {
      if (disposed || !Number.isFinite(dt) || dt <= 0) return;
      const step = Math.min(dt, 0.1);
      cm.update(step); vm.update(step);
    },
    dispose,
  };
}
