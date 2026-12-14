import { batchStaticMeshes } from "../cookline/static-batching.mjs";

export function createDiner({ THREE, GLTFLoader, assetBase }) {
  const group = new THREE.Group();
  group.name = "DinerDiningArea";
  const owned = new Set(), exclude = new Set();
  let boxes = [], status = "loading", batch;
  function collect(obj) {
    if (!obj.isMesh) return;
    owned.add(obj.geometry);
    for (const mat of [].concat(obj.material)) {
      owned.add(mat);
      for (const v of Object.values(mat)) if (v?.isTexture) owned.add(v);
    }
  }
  function release() {
    batch?.dispose();
    batch = null;
    for (const item of owned) item.dispose();
    owned.clear();
    exclude.clear();
    boxes = [];
    group.clear();
  }
  function hit(name, size, position, flag) {
    const obj = new THREE.Mesh(new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({transparent:true, opacity:0, depthWrite:false}));
    obj.name = "DinerDining_" + name + "Hitbox";
    obj.position.set(...position);
    obj.userData[flag] = true;
    collect(obj);
    group.add(obj);
  }
  const url = file => new URL(file, assetBase).href;
  const ready = Promise.allSettled([
    new GLTFLoader().loadAsync(url("dollys-diner.glb")),
    fetch(url("dollys-diner.collisions.json"), {cache:"no-store"}).then(r => {
      if (!r.ok) throw Error("Diner collision HTTP " + r.status);
      return r.json();
    })
  ]).then(([glb, json]) => {
    if (glb.status === "fulfilled") glb.value.scene.traverse(collect);
    if (status === "disposed") return release();
    if (glb.status === "rejected") throw glb.reason;
    if (json.status === "rejected") throw json.reason;
    const model = glb.value.scene;
    const {colliders, colliders_count, glb_normalization_offset:o} = json.value;
    const origin = new THREE.Vector3(o.offset_x, o.offset_y, o.offset_z);
    if (!colliders.length || colliders.length !== colliders_count) throw Error("Incomplete diner collisions");
    boxes = colliders.map(b => {
      const box = new THREE.Box3(new THREE.Vector3(...b.min), new THREE.Vector3(...b.max)).translate(origin);
      if (box.isEmpty() || ![...box.min.toArray(), ...box.max.toArray()].every(Number.isFinite))
        throw Error("Invalid diner collider " + b.id);
      return box;
    });
    model.position.add(origin);
    model.updateMatrixWorld(true);
    const kitchen = model.getObjectByName("Diner_Back_Kitchen_Cookline");
    if (!kitchen) throw Error("Missing diner cookline");
    kitchen.userData.isDinerCookline = true;
    const register = new THREE.Vector3(-83.96,1.28,-50.47);
    const phone = new THREE.Vector3(-83.29,1.61,-50.51);
    model.traverse(obj => {
      if (!obj.isMesh) return;
      // The space also tests this exact name, shared by an unrelated stove part.
      if (obj.name === "mesh_108") obj.name = "DinerPart108";
      const b = new THREE.Box3().setFromObject(obj);
      if (b.getSize(new THREE.Vector3()).length() > 1.5) return;
      const c = b.getCenter(new THREE.Vector3());
      if (c.distanceTo(phone) < .29) obj.userData.isDinerWallPhone = true;
      else if (c.distanceTo(register) < .35 || b.containsPoint(register)) obj.userData.isCashRegister = true;
      else return;
      exclude.add(obj);
    });
    batch = batchStaticMeshes(THREE, model, {cellSize:Infinity, exclude});
    group.userData.batchStats = batch.stats;
    group.add(model);
    hit("CashRegister",[.5,.5,.5],[-83.96,1.25,-50.47],"isCashRegister");
    hit("Phone",[.32,.61,.37],phone.toArray(),"isDinerWallPhone");
    status = "ready";
  }).catch(error => {
    release();
    if (status !== "disposed") { status = "error"; throw error; }
  });
  function checkCollision({x,y,z}, current) {
    if (y > 3.5 || x < -93 || x >= -83 || z < -59 || z > -38.12) return false;
    const door = z >= -55 && z <= -51.15;
    if (current.x < -83 && !door && x > -83.35) return true;
    if (door && x > -85.50) return false;
    return boxes.some(({min,max}) => x >= min.x-.16 && x <= max.x+.16 &&
      z >= min.z-.16 && z <= max.z+.16 && y-1.85 < max.y && y > min.y);
  }
  return {group, ready, checkCollision, get status(){return status;},
    dispose(){status="disposed";group.removeFromParent();release();}};
}
