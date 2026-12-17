// Copper Corner room builders. Host supplies Three.js, shared materials and callbacks.

// sunset76.ts
export function createSunset76({ THREE, catwalkBrickTex, pebbledLongLeatherMat, createLobbyFurniture, createLobbyRestroomWall, createLadiesBathroom, createGentsBathroom, createSunsetLobby, GLTFLoader, createDinerJukebox, createPlushiePalace, createBouncingClouds, createCeilingFan, darkGoldTrimTex, createDiscoGlitter, createDelyriaUDesk, createPlanetLight, darkGoldTrimMat, createRoom3CosmicBounce, createRoom3MeltingDrips, mountDancingBananaToWall, mountDancingPickleToWall, mountDoNotPressButton, texturedBlackBasicMat, scenicTrim, createDoorCasingMesh, createSaloonDoors, catwalkBrickMat, createDoorCasingGeometry, WINDOW_WIDTH, WINDOW_HEIGHT, exteriorBacklitGlassMat, interiorNeutralGlassMat, winOuterGoldFrameGeo, winBlackFrameAndCrossGeo, windowMullionBlackMat, createRotatedCapGeo, createLobbyCrown, createLobbySkirting, createRestroomDividingWall, createBlackCeilBox, champagneDomeMat, createCatwalkLattice, playCashRegisterChaching, stopCashRegisterChaching, createShaggyShearsRoomLoader, createTripleElevator, releaseSaloonDoorMaterialAccess, champagneGoldTrimMat }, textureLoader, sharedMaterials, options) {
  const boutiqueGroup = new THREE.Group();
  const proceduralUnregisters = [];
  const room3ButtonEffects = new THREE.Group();
  room3ButtonEffects.name = "Room3ButtonEffects";
  room3ButtonEffects.visible = false;
  let dancingBanana = null;
  let dancingPickle = null;
  let doNotPressBtn = null;
  const suite76DoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/sunset-suites-door.jpg";
  const suite76DoorTex = textureLoader.load(suite76DoorTexUrl);
  suite76DoorTex.colorSpace = THREE.SRGBColorSpace;
  const suite76DoorMat = new THREE.MeshBasicMaterial({
    map: suite76DoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const hotelLobbyDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/hoteldoor.jpg";
  const hotelLobbyDoorTex = textureLoader.load(hotelLobbyDoorTexUrl);
  hotelLobbyDoorTex.colorSpace = THREE.SRGBColorSpace;
  const hotelLobbyDoorMat = new THREE.MeshBasicMaterial({
    map: hotelLobbyDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const dinerDoorUrls = [
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dollysdoor.jpg",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/dollysdoor.jpg",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dollysdoor.jpg",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/dollysdoor.jpg"
  ];
  let dinerDoorDisposed = false;
  let dinerDoorTex;
  const dinerDoorMat = new THREE.MeshBasicMaterial({
    side: THREE.DoubleSide,
    fog: false
  });
  const loadDinerDoorAt = (idx) => {
    if (dinerDoorDisposed || idx >= dinerDoorUrls.length) return;
    const tex = textureLoader.load(
      dinerDoorUrls[idx],
      (loaded) => {
        if (dinerDoorDisposed) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        dinerDoorMat.map = loaded;
        dinerDoorMat.needsUpdate = true;
      },
      void 0,
      () => {
        tex.dispose();
        loadDinerDoorAt(idx + 1);
      }
    );
    tex.colorSpace = THREE.SRGBColorSpace;
    dinerDoorTex = tex;
    dinerDoorMat.map = tex;
    dinerDoorMat.needsUpdate = true;
  };
  loadDinerDoorAt(0);
  const dinerInnerDoorUrls = [
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dollysinnerdoor.png",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/dollysinnerdoor.png",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dollysinnerdoor.png",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/dollysinnerdoor.png"
  ];
  let dinerInnerDoorDisposed = false;
  let dinerInnerDoorTex;
  const dinerInnerDoorMat = new THREE.MeshBasicMaterial({
    side: THREE.DoubleSide,
    fog: false
  });
  const loadDinerInnerDoorAt = (idx) => {
    if (dinerInnerDoorDisposed || idx >= dinerInnerDoorUrls.length) return;
    const tex = textureLoader.load(
      dinerInnerDoorUrls[idx],
      (loaded) => {
        if (dinerInnerDoorDisposed) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        dinerInnerDoorMat.map = loaded;
        dinerInnerDoorMat.needsUpdate = true;
      },
      void 0,
      () => {
        tex.dispose();
        loadDinerInnerDoorAt(idx + 1);
      }
    );
    tex.colorSpace = THREE.SRGBColorSpace;
    dinerInnerDoorTex = tex;
    dinerInnerDoorMat.map = tex;
    dinerInnerDoorMat.needsUpdate = true;
  };
  loadDinerInnerDoorAt(0);
  const funkyFindsDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/funky-finds/textures/funky-finds-door.jpg";
  const funkyFindsDoorTex = textureLoader.load(funkyFindsDoorTexUrl);
  funkyFindsDoorTex.colorSpace = THREE.SRGBColorSpace;
  const funkyFindsDoorMat = new THREE.MeshBasicMaterial({
    map: funkyFindsDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const arcadeDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/awesome-arcade/textures/awesome-arcade-door.png";
  const arcadeDoorTex = textureLoader.load(arcadeDoorTexUrl);
  arcadeDoorTex.colorSpace = THREE.SRGBColorSpace;
  const arcadeDoorMat = new THREE.MeshBasicMaterial({
    map: arcadeDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const plushiePalaceDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/palacedoorgold.jpeg";
  const plushiePalaceDoorTex = textureLoader.load(plushiePalaceDoorTexUrl);
  plushiePalaceDoorTex.colorSpace = THREE.SRGBColorSpace;
  const plushiePalaceDoorMat = new THREE.MeshBasicMaterial({
    map: plushiePalaceDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const plushiePalaceInsideDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/palacedoor.jpg";
  let plushieInsideDoorDisposed = false;
  const plushiePalaceInsideDoorMat = new THREE.MeshBasicMaterial({
    map: plushiePalaceDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const plushiePalaceInsideDoorTex = textureLoader.load(
    plushiePalaceInsideDoorTexUrl,
    (loadedTex) => {
      if (plushieInsideDoorDisposed) {
        loadedTex.dispose();
        return;
      }
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      plushiePalaceInsideDoorMat.map = loadedTex;
      plushiePalaceInsideDoorMat.needsUpdate = true;
    },
    void 0,
    () => {
      if (plushieInsideDoorDisposed) return;
      plushiePalaceInsideDoorMat.map = plushiePalaceDoorTex;
      plushiePalaceInsideDoorMat.needsUpdate = true;
    }
  );
  plushiePalaceInsideDoorTex.colorSpace = THREE.SRGBColorSpace;
  const arcadeWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/awesome-arcade/textures/gamewallpaper.png";
  const arcadeWallTex = textureLoader.load(arcadeWallTexUrl, (loaded) => {
    const img = loaded.image;
    if (img && img.width && img.height && img.height > 0) {
      const aspect = img.width / img.height;
      if (aspect >= 4) {
        loaded.repeat.set(0.25, 1);
        loaded.needsUpdate = true;
      }
    }
  });
  arcadeWallTex.wrapS = THREE.RepeatWrapping;
  arcadeWallTex.wrapT = THREE.ClampToEdgeWrapping;
  arcadeWallTex.repeat.set(2, 1);
  arcadeWallTex.colorSpace = THREE.SRGBColorSpace;
  arcadeWallTex.anisotropy = 8;
  const arcadeWallMat = new THREE.MeshBasicMaterial({
    map: arcadeWallTex,
    side: THREE.FrontSide,
    fog: false
  });
  const arcadeFloorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/awesome-arcade/textures/arcade-floor.png";
  const arcadeFloorTex = textureLoader.load(arcadeFloorTexUrl);
  arcadeFloorTex.colorSpace = THREE.SRGBColorSpace;
  arcadeFloorTex.wrapS = THREE.ClampToEdgeWrapping;
  arcadeFloorTex.wrapT = THREE.ClampToEdgeWrapping;
  arcadeFloorTex.anisotropy = 8;
  const arcadeFloorMat = new THREE.MeshBasicMaterial({
    map: arcadeFloorTex,
    side: THREE.FrontSide,
    fog: false
  });
  const retroRoadCarpetTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/textures/retro-road-carpet.jpg";
  const retroRoadCarpetTex = textureLoader.load(retroRoadCarpetTexUrl);
  retroRoadCarpetTex.colorSpace = THREE.SRGBColorSpace;
  retroRoadCarpetTex.wrapS = THREE.ClampToEdgeWrapping;
  retroRoadCarpetTex.wrapT = THREE.ClampToEdgeWrapping;
  retroRoadCarpetTex.anisotropy = 8;
  const retroRoadCarpetMat = new THREE.MeshBasicMaterial({
    map: retroRoadCarpetTex,
    side: THREE.FrontSide,
    fog: false
  });
  const delyriaDelightsDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/delyria-delights-door.png";
  const delyriaDelightsDoorTex = textureLoader.load(delyriaDelightsDoorTexUrl);
  delyriaDelightsDoorTex.colorSpace = THREE.SRGBColorSpace;
  const delyriaDelightsDoorMat = new THREE.MeshBasicMaterial({
    map: delyriaDelightsDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const shaggyShearsDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/shaggy-shears/textures/shaggy-shears-door.png";
  const shaggyShearsDoorTex = textureLoader.load(shaggyShearsDoorTexUrl);
  shaggyShearsDoorTex.colorSpace = THREE.SRGBColorSpace;
  const shaggyShearsDoorMat = new THREE.MeshBasicMaterial({
    map: shaggyShearsDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const reggysRobotsDoorTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/reggies-robots/textures/reggies-door.jpg"
  );
  reggysRobotsDoorTex.colorSpace = THREE.SRGBColorSpace;
  reggysRobotsDoorTex.wrapS = THREE.ClampToEdgeWrapping;
  reggysRobotsDoorTex.wrapT = THREE.ClampToEdgeWrapping;
  const reggysRobotsDoorMat = new THREE.MeshBasicMaterial({
    map: reggysRobotsDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const hotelYellowShagTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/yellow-shag.jpg";
  const hotelYellowShagTex = textureLoader.load(hotelYellowShagTexUrl);
  hotelYellowShagTex.wrapS = THREE.RepeatWrapping;
  hotelYellowShagTex.wrapT = THREE.RepeatWrapping;
  hotelYellowShagTex.colorSpace = THREE.SRGBColorSpace;
  const hotelCarpetMat = new THREE.MeshBasicMaterial({ map: hotelYellowShagTex, fog: false });
  const hotelCeilMat = new THREE.MeshBasicMaterial({ map: hotelYellowShagTex, side: THREE.FrontSide, fog: false });
  const room7174TexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/orange-shag.jpg";
  const room7174Tex = textureLoader.load(room7174TexUrl);
  room7174Tex.wrapS = THREE.RepeatWrapping;
  room7174Tex.wrapT = THREE.RepeatWrapping;
  room7174Tex.colorSpace = THREE.SRGBColorSpace;
  const room7174CarpetMat = new THREE.MeshBasicMaterial({ map: room7174Tex, fog: false });
  const room7174CeilMat = new THREE.MeshBasicMaterial({ map: room7174Tex, side: THREE.FrontSide, fog: false });
  const room74CarpetTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/upper-rooms/textures/76carpet5.jpg";
  const room74CarpetTex = textureLoader.load(room74CarpetTexUrl);
  room74CarpetTex.wrapS = THREE.RepeatWrapping;
  room74CarpetTex.wrapT = THREE.RepeatWrapping;
  room74CarpetTex.colorSpace = THREE.SRGBColorSpace;
  const room74CarpetMat = new THREE.MeshBasicMaterial({ map: room74CarpetTex, fog: false });
  const room10CloudRoofTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/palaceroof.png";
  const room10CloudRoofTex = textureLoader.load(room10CloudRoofTexUrl);
  room10CloudRoofTex.wrapS = THREE.RepeatWrapping;
  room10CloudRoofTex.wrapT = THREE.RepeatWrapping;
  room10CloudRoofTex.colorSpace = THREE.SRGBColorSpace;
  const room10CloudRoofMat = new THREE.MeshBasicMaterial({
    map: room10CloudRoofTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const room10FloorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/palacefloor.png";
  const room10FloorTex = textureLoader.load(room10FloorTexUrl);
  room10FloorTex.wrapS = THREE.RepeatWrapping;
  room10FloorTex.wrapT = THREE.RepeatWrapping;
  room10FloorTex.colorSpace = THREE.SRGBColorSpace;
  const room10FloorMat = new THREE.MeshBasicMaterial({
    map: room10FloorTex,
    side: THREE.FrontSide,
    fog: false
  });
  const room10WallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/palacewallpaper.png";
  const room10WallTex = textureLoader.load(room10WallTexUrl);
  room10WallTex.wrapS = THREE.RepeatWrapping;
  room10WallTex.wrapT = THREE.RepeatWrapping;
  room10WallTex.colorSpace = THREE.SRGBColorSpace;
  const room10WallMat = new THREE.MeshBasicMaterial({
    map: room10WallTex,
    side: THREE.FrontSide,
    fog: false
  });
  const room7275TexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/brown-shag.jpg";
  const room7275Tex = textureLoader.load(room7275TexUrl);
  room7275Tex.wrapS = THREE.RepeatWrapping;
  room7275Tex.wrapT = THREE.RepeatWrapping;
  room7275Tex.colorSpace = THREE.SRGBColorSpace;
  const room7275CarpetMat = new THREE.MeshBasicMaterial({ map: room7275Tex, fog: false });
  const room7275CeilMat = new THREE.MeshBasicMaterial({ map: room7275Tex, side: THREE.FrontSide, fog: false });
  const room7376CarpetMat = new THREE.MeshBasicMaterial({ map: hotelYellowShagTex, fog: false });
  const room7376CeilMat = new THREE.MeshBasicMaterial({ map: hotelYellowShagTex, side: THREE.FrontSide, fog: false });
  const dinerFloorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dinerfloor.jpg";
  const dinerFloorTex = textureLoader.load(dinerFloorTexUrl);
  dinerFloorTex.wrapS = THREE.RepeatWrapping;
  dinerFloorTex.wrapT = THREE.RepeatWrapping;
  dinerFloorTex.colorSpace = THREE.SRGBColorSpace;
  const dinerFloorMat = new THREE.MeshBasicMaterial({ map: dinerFloorTex, fog: false });
  const dinerWallUrls = [
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dollyspaper2.png",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/dollyspaper2.png",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/textures/dollyspaper2.png",
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/dollyspaper2.png"
  ];
  let dinerWallDisposed = false;
  let dinerWallTex;
  const dinerWallMat = new THREE.MeshBasicMaterial({ side: THREE.FrontSide, fog: false });
  const loadDinerWallAt = (idx) => {
    if (dinerWallDisposed || idx >= dinerWallUrls.length) return;
    const tex = textureLoader.load(
      dinerWallUrls[idx],
      (loaded) => {
        if (dinerWallDisposed) {
          loaded.dispose();
          return;
        }
        loaded.wrapS = THREE.RepeatWrapping;
        loaded.wrapT = THREE.ClampToEdgeWrapping;
        loaded.colorSpace = THREE.SRGBColorSpace;
        dinerWallMat.map = loaded;
        dinerWallMat.needsUpdate = true;
      },
      void 0,
      () => {
        tex.dispose();
        loadDinerWallAt(idx + 1);
      }
    );
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    dinerWallTex = tex;
    dinerWallMat.map = tex;
    dinerWallMat.needsUpdate = true;
  };
  loadDinerWallAt(0);
  const room4WallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/shaggy-shears/textures/salwallpaper.png";
  const room4WallTex = textureLoader.load(room4WallTexUrl);
  room4WallTex.wrapS = THREE.RepeatWrapping;
  room4WallTex.wrapT = THREE.ClampToEdgeWrapping;
  room4WallTex.colorSpace = THREE.SRGBColorSpace;
  const room4WallMat = new THREE.MeshBasicMaterial({ map: room4WallTex, side: THREE.FrontSide, fog: false });
  const room3WallTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/desk-stars.png");
  room3WallTex.wrapS = THREE.RepeatWrapping;
  room3WallTex.wrapT = THREE.RepeatWrapping;
  room3WallTex.colorSpace = THREE.SRGBColorSpace;
  const room3WallMat = new THREE.MeshBasicMaterial({ map: room3WallTex, side: THREE.FrontSide, fog: false });
  const RICKROLL_VIDEO_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/video/picklenana.mp4";
  const rickRollVideo = document.createElement("video");
  rickRollVideo.crossOrigin = "anonymous";
  rickRollVideo.loop = true;
  rickRollVideo.playsInline = true;
  rickRollVideo.muted = true;
  rickRollVideo.preload = "auto";
  rickRollVideo.src = RICKROLL_VIDEO_URL;
  let rickRollPlayPending = false;
  const rickRollVideoTex = new THREE.VideoTexture(rickRollVideo);
  rickRollVideoTex.colorSpace = THREE.SRGBColorSpace;
  rickRollVideoTex.minFilter = THREE.LinearFilter;
  rickRollVideoTex.magFilter = THREE.LinearFilter;
  rickRollVideoTex.wrapS = THREE.RepeatWrapping;
  rickRollVideoTex.wrapT = THREE.ClampToEdgeWrapping;
  const rickRollVideoMat = new THREE.MeshBasicMaterial({
    map: rickRollVideoTex,
    side: THREE.FrontSide,
    fog: false
  });
  const createPlanetariumCeilingTexture = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      const cx = 1024;
      const cy = 1024;
      ctx.fillStyle = "#020205";
      ctx.fillRect(0, 0, 2048, 2048);
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150);
      coreGrad.addColorStop(0, "rgba(224, 195, 254, 0.32)");
      coreGrad.addColorStop(0.3, "rgba(186, 230, 253, 0.18)");
      coreGrad.addColorStop(0.65, "rgba(56, 189, 248, 0.07)");
      coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 150, 0, Math.PI * 2);
      ctx.fill();
      for (let c = 0; c < 150; c++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.pow(Math.random(), 0.75) * 150;
        const kx = cx + Math.cos(ang) * dist;
        const ky = cy + Math.sin(ang) * dist;
        const alpha = 0.3 + Math.random() * 0.65;
        const roll = Math.random();
        ctx.fillStyle = roll > 0.6 ? `rgba(254, 240, 138, ${alpha})` : roll > 0.3 ? `rgba(224, 242, 254, ${alpha})` : `rgba(244, 114, 182, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(kx, ky, 0.5 + Math.random() * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 3500; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * 1450;
        const sx = cx + Math.cos(ang) * dist;
        const sy = cy + Math.sin(ang) * dist;
        const sRad = 0.6 + Math.random() * 1.8;
        const alpha = 0.25 + Math.random() * 0.7;
        const roll = Math.random();
        const col = roll > 0.8 ? `rgba(254, 240, 138, ${alpha})` : roll > 0.6 ? `rgba(186, 230, 253, ${alpha})` : roll > 0.4 ? `rgba(244, 114, 182, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(sx, sy, sRad, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let b = 0; b < 90; b++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 60 + Math.pow(Math.random(), 0.75) * 1350;
        const bx = cx + Math.cos(ang) * dist;
        const by = cy + Math.sin(ang) * dist;
        const bRad = 2.5 + Math.random() * 3.5;
        const isGold = Math.random() > 0.5;
        const hGrad = ctx.createRadialGradient(bx, by, 0, bx, by, bRad * 6);
        hGrad.addColorStop(0, isGold ? "rgba(254, 240, 138, 0.85)" : "rgba(224, 242, 254, 0.90)");
        hGrad.addColorStop(0.3, isGold ? "rgba(234, 179, 8, 0.35)" : "rgba(56, 189, 248, 0.35)");
        hGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = hGrad;
        ctx.beginPath();
        ctx.arc(bx, by, bRad * 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(bx, by, bRad, 0, Math.PI * 2);
        ctx.fill();
        const spikeLen = bRad * 7;
        ctx.strokeStyle = isGold ? "rgba(254, 240, 138, 0.65)" : "rgba(186, 230, 253, 0.70)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx - spikeLen, by);
        ctx.lineTo(bx + spikeLen, by);
        ctx.moveTo(bx, by - spikeLen);
        ctx.lineTo(bx, by + spikeLen);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.center.set(0.5, 0.5);
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    return tex;
  };
  const room3CeilTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/delightsroof.png?t=" + Date.now()
  );
  room3CeilTex.colorSpace = THREE.SRGBColorSpace;
  room3CeilTex.wrapS = THREE.ClampToEdgeWrapping;
  room3CeilTex.wrapT = THREE.ClampToEdgeWrapping;
  room3CeilTex.generateMipmaps = true;
  room3CeilTex.minFilter = THREE.LinearMipmapLinearFilter;
  room3CeilTex.magFilter = THREE.LinearFilter;
  room3CeilTex.anisotropy = 8;
  const room3CeilMat = new THREE.MeshBasicMaterial({ map: room3CeilTex, side: THREE.FrontSide, fog: false });
  const room3FloorLogoTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/floor-logo.jpg");
  room3FloorLogoTex.colorSpace = THREE.SRGBColorSpace;
  room3FloorLogoTex.wrapS = THREE.ClampToEdgeWrapping;
  room3FloorLogoTex.wrapT = THREE.ClampToEdgeWrapping;
  room3FloorLogoTex.generateMipmaps = true;
  room3FloorLogoTex.minFilter = THREE.LinearMipmapLinearFilter;
  room3FloorLogoTex.magFilter = THREE.LinearFilter;
  const room3FloorLogoMat = new THREE.MeshBasicMaterial({
    map: room3FloorLogoTex,
    side: THREE.DoubleSide,
    depthWrite: true,
    depthTest: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
    fog: false
  });
  const room3FloorStarTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/desk-stars.png");
  room3FloorStarTex.colorSpace = THREE.SRGBColorSpace;
  room3FloorStarTex.wrapS = THREE.RepeatWrapping;
  room3FloorStarTex.wrapT = THREE.RepeatWrapping;
  room3FloorStarTex.repeat.set(2, 2);
  const room3FloorStarMat = new THREE.MeshBasicMaterial({ map: room3FloorStarTex, side: THREE.FrontSide, fog: false });
  const lobbyWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/lobbywallpaper2.png";
  const lobbyWallTex = textureLoader.load(lobbyWallTexUrl);
  lobbyWallTex.wrapS = THREE.RepeatWrapping;
  lobbyWallTex.wrapT = THREE.ClampToEdgeWrapping;
  lobbyWallTex.colorSpace = THREE.SRGBColorSpace;
  const lobbyWallMat = new THREE.MeshBasicMaterial({ map: lobbyWallTex, side: THREE.FrontSide, fog: false });
  const applyLobbyWestWallUvs = (geo, centerZ) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ - pos.getX(i);
        const wy = 3 + pos.getY(i);
        const u = 3.375 + (-65 - wz) / 10.44 * 2.2347406;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyLobbySouthWallUvs = (geo) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = -88.08 - pos.getX(i);
        const wy = 3 + pos.getY(i);
        const u = 0.175688 + (-83.16 - wx) / 9.83 * 1.916048;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyLobbyEastWallUvs = (geo, centerZ, centerY = 3) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ + pos.getX(i);
        const wy = centerY + pos.getY(i);
        const u = 7.6097406 + (wz - -75.44) / 10.44 * 2.2652594;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyDinerNorthWallUvs = (geo) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = -88.08 + pos.getX(i);
        const wy = 3 + pos.getY(i);
        const u = (wx - -92.99) / 9.83 * 2;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyDinerWestWallUvs = (geo, centerZ) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ - pos.getX(i);
        const wy = 3 + pos.getY(i);
        const u = 8 + (-40.637 - wz) / 18.358 * 4;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyDinerEastWallUvs = (geo, centerZ, centerY = 3) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ + pos.getX(i);
        const wy = centerY + pos.getY(i);
        const u = 2 + (wz - -58.995) / 18.358 * 4;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const hotelWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/fluted-wallpaper.jpg";
  const hotelWallTex = textureLoader.load(hotelWallTexUrl);
  hotelWallTex.wrapS = THREE.RepeatWrapping;
  hotelWallTex.wrapT = THREE.ClampToEdgeWrapping;
  hotelWallTex.colorSpace = THREE.SRGBColorSpace;
  const l2InsideBrickMat = new THREE.MeshBasicMaterial({
    map: catwalkBrickTex,
    side: THREE.FrontSide,
    fog: false
  });
  const hotelWallMat = new THREE.MeshBasicMaterial({ map: hotelWallTex, side: THREE.FrontSide, fog: false });
  const apply360RepeatIfPanoramic = (loaded) => {
    const img = loaded.image;
    if (img && img.width && img.height && img.height > 0) {
      const aspect = img.width / img.height;
      if (aspect >= 3.5) {
        loaded.repeat.set(0.125, 1);
        loaded.needsUpdate = true;
      }
    }
  };
  const room74WallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/upper-rooms/textures/76wallpaper5.png";
  const room74WallTex = textureLoader.load(room74WallTexUrl, apply360RepeatIfPanoramic);
  room74WallTex.wrapS = THREE.RepeatWrapping;
  room74WallTex.wrapT = THREE.ClampToEdgeWrapping;
  room74WallTex.anisotropy = 8;
  room74WallTex.colorSpace = THREE.SRGBColorSpace;
  const room74WallMat = new THREE.MeshBasicMaterial({ map: room74WallTex, side: THREE.FrontSide, fog: false });
  const room75WallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/upper-rooms/textures/76wallpaper3.png";
  const room75WallTex = textureLoader.load(room75WallTexUrl, apply360RepeatIfPanoramic);
  room75WallTex.wrapS = THREE.RepeatWrapping;
  room75WallTex.wrapT = THREE.ClampToEdgeWrapping;
  room75WallTex.anisotropy = 8;
  room75WallTex.colorSpace = THREE.SRGBColorSpace;
  const room75WallMat = new THREE.MeshBasicMaterial({ map: room75WallTex, side: THREE.FrontSide, fog: false });
  const funkyFindsWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/funky-finds/textures/wallpaper.png";
  const funkyFindsWallTex = textureLoader.load(funkyFindsWallTexUrl);
  funkyFindsWallTex.wrapS = THREE.RepeatWrapping;
  funkyFindsWallTex.wrapT = THREE.ClampToEdgeWrapping;
  funkyFindsWallTex.colorSpace = THREE.SRGBColorSpace;
  const funkyFindsWallMat = new THREE.MeshBasicMaterial({ map: funkyFindsWallTex, side: THREE.FrontSide, fog: false });
  const pawnShopCarpetTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/funky-finds/textures/carpet.jpg";
  const pawnShopCarpetTex = textureLoader.load(pawnShopCarpetTexUrl);
  pawnShopCarpetTex.wrapS = THREE.RepeatWrapping;
  pawnShopCarpetTex.wrapT = THREE.RepeatWrapping;
  pawnShopCarpetTex.colorSpace = THREE.SRGBColorSpace;
  const pawnShopCarpetMat = new THREE.MeshBasicMaterial({ map: pawnShopCarpetTex, fog: false });
  const createRoomPlaqueMat = (roomNum, isOccupied = false) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#0c0a0a";
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 4e3; i++) {
        const rx = Math.random() * 1024;
        const ry = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255, 255, 255, 0.025)" : "rgba(0, 0, 0, 0.45)";
        ctx.fillRect(rx, ry, 2, 2);
      }
      const isRestroom = roomNum === "WOMEN" || roomNum === "MEN";
      const goldGrad = ctx.createLinearGradient(0, 140, 0, 420);
      goldGrad.addColorStop(0, "#e5c158");
      goldGrad.addColorStop(0.35, "#c6923b");
      goldGrad.addColorStop(0.7, "#855b24");
      goldGrad.addColorStop(1, "#3d2812");
      if (isRestroom) {
        ctx.fillStyle = goldGrad;
        ctx.shadowColor = "#050302";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 8;
        ctx.font = "900 170px 'Cinzel', serif, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(roomNum, 512, 256);
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "#140a03";
        ctx.lineWidth = 5;
        ctx.strokeText(roomNum, 512, 256);
      } else {
        const badgeW = 460;
        const badgeH = 68;
        const badgeX = 512 - badgeW / 2;
        const badgeY = 64;
        if (isOccupied) {
          const occGrad = ctx.createLinearGradient(0, badgeY, 0, badgeY + badgeH);
          occGrad.addColorStop(0, "#7f1d1d");
          occGrad.addColorStop(0.5, "#991b1b");
          occGrad.addColorStop(1, "#450a0a");
          ctx.fillStyle = occGrad;
          ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
          ctx.strokeStyle = "#e5c158";
          ctx.lineWidth = 3.5;
          ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
          ctx.fillStyle = "#fffbeb";
          ctx.font = "900 34px 'Cinzel', serif, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("&#9733;  OCCUPIED  &#9733;", 512, badgeY + badgeH / 2);
        } else {
          const vacGrad = ctx.createLinearGradient(0, badgeY, 0, badgeY + badgeH);
          vacGrad.addColorStop(0, "#064e3b");
          vacGrad.addColorStop(0.5, "#065f46");
          vacGrad.addColorStop(1, "#022c22");
          ctx.fillStyle = vacGrad;
          ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
          ctx.strokeStyle = "#e5c158";
          ctx.lineWidth = 3.5;
          ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
          ctx.fillStyle = "#ecfdf5";
          ctx.font = "900 34px 'Cinzel', serif, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("&#9733;  VACANT  &#9733;", 512, badgeY + badgeH / 2);
        }
        ctx.fillStyle = goldGrad;
        ctx.shadowColor = "#050302";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 8;
        const numFontSize = roomNum.length > 3 ? 140 : roomNum.length > 2 ? 180 : 250;
        ctx.font = `900 ${numFontSize}px 'Cinzel', serif, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(roomNum, 512, 330);
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "#140a03";
        ctx.lineWidth = 6;
        ctx.strokeText(roomNum, 512, 330);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    return new THREE.MeshBasicMaterial({ map: tex, fog: false });
  };
  const plaqueMatCache = /* @__PURE__ */ new Map();
  const getRoomPlaqueMat = (roomNum, isOccupied = false) => {
    const key = `${roomNum}_${isOccupied ? "occ" : "vac"}`;
    let m = plaqueMatCache.get(key);
    if (!m) {
      m = createRoomPlaqueMat(roomNum, isOccupied);
      plaqueMatCache.set(key, m);
    }
    return m;
  };
  const herringboneAlleyTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/herringbone.jpg";
  const herringboneAlleyTex = textureLoader.load(herringboneAlleyTexUrl);
  herringboneAlleyTex.wrapS = THREE.RepeatWrapping;
  herringboneAlleyTex.wrapT = THREE.RepeatWrapping;
  herringboneAlleyTex.repeat.set(1, 1);
  herringboneAlleyTex.anisotropy = 8;
  herringboneAlleyTex.colorSpace = THREE.SRGBColorSpace;
  const herringboneAlleyMat = new THREE.MeshBasicMaterial({
    map: herringboneAlleyTex,
    fog: false,
    side: THREE.DoubleSide
  });
  const applyHerringboneUvs = (geo, centerX, centerZ) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const worldX = centerX + pos.getX(i);
        const worldZ = centerZ - pos.getY(i);
        uv.setXY(i, (worldX + 93) / 7.5, (worldZ + 38) / 7.5);
      }
      uv.needsUpdate = true;
    }
  };
  const courtyardFloorGeo = new THREE.PlaneGeometry(30.1, 22);
  applyHerringboneUvs(courtyardFloorGeo, -68, -59);
  const courtyardFloorMesh = new THREE.Mesh(courtyardFloorGeo, herringboneAlleyMat);
  courtyardFloorMesh.rotation.x = -Math.PI / 2;
  courtyardFloorMesh.position.set(-68, 4e-3, -59);
  boutiqueGroup.add(courtyardFloorMesh);
  const ROOM_NAMES = {
    1: "sunsetLobby",
    2: "sunsetN71",
    3: "sunsetN72",
    4: "sunsetN73",
    5: "sunsetWBR",
    6: "sunsetN74",
    7: "sunsetN75",
    8: "sunsetN76",
    9: "sunsetDiner",
    10: "sunsetS71",
    11: "sunsetS72",
    12: "sunsetS73",
    13: "sunsetMBR",
    14: "sunsetS74",
    15: "sunsetS75",
    16: "sunsetS76"
  };
  const suiteInteriorGroups = /* @__PURE__ */ new Map();
  for (let id = 1; id <= 16; id++) {
    const rGroup = new THREE.Group();
    rGroup.name = ROOM_NAMES[id] || `SuiteInterior_${id}`;
    rGroup.visible = false;
    boutiqueGroup.add(rGroup);
    suiteInteriorGroups.set(id, rGroup);
  }
  const createFloorPlane = (w, d, repX, repY) => {
    const geo = new THREE.PlaneGeometry(w, d);
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) * repX, uv.getY(i) * repY);
      }
      uv.needsUpdate = true;
    }
    return geo;
  };
  const create10x10Plane = (repeatsX, repeatsY) => {
    const geo = new THREE.PlaneGeometry(10, 10);
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) * repeatsX, uv.getY(i) * repeatsY);
      }
      uv.needsUpdate = true;
    }
    return geo;
  };
  const suiteLights = /* @__PURE__ */ new Map();
  let room4OldFloor = null;
  let room4OldCeil = null;
  let room4OldNorthWall = null;
  let room4OldEastWall = null;
  let room4OldWestWall = null;
  const room4OldSouthWalls = [];
  const room4OldNWETrims = [];
  const room4OldSouthTrims = [];
  const s101FloorGeo = new THREE.PlaneGeometry(9.92, 16.475);
  const s101fPos = s101FloorGeo.attributes.position;
  const s101fUv = s101FloorGeo.attributes.uv;
  if (s101fPos && s101fUv) {
    for (let i = 0; i < s101fPos.count; i++) {
      const wx = -88.04 + s101fPos.getX(i);
      const wz = -67.2425 - s101fPos.getY(i);
      s101fUv.setXY(i, (wx + 93) / 2, (wz + 80) / 2);
    }
    s101fUv.needsUpdate = true;
  }
  const s101Floor = new THREE.Mesh(s101FloorGeo, dinerFloorMat);
  s101Floor.name = "LobbyOpenFloor_DinerCheckerboard";
  s101Floor.rotation.x = -Math.PI / 2;
  s101Floor.position.set(-88.04, 5e-3, -67.2425);
  suiteInteriorGroups.get(1)?.add(s101Floor);
  const mensRestroomFloorShape = new THREE.Shape();
  mensRestroomFloorShape.moveTo(-92.99, 75.48);
  mensRestroomFloorShape.lineTo(-89.54, 75.48);
  mensRestroomFloorShape.lineTo(-89.54, 77.56);
  mensRestroomFloorShape.lineTo(-88.04, 77.56);
  mensRestroomFloorShape.lineTo(-88.04, 79.99);
  mensRestroomFloorShape.lineTo(-92.99, 79.99);
  mensRestroomFloorShape.closePath();
  const mensFloorGeo = new THREE.ShapeGeometry(mensRestroomFloorShape);
  const mfpPos = mensFloorGeo.attributes.position;
  const mfpUv = mensFloorGeo.attributes.uv;
  if (mfpPos && mfpUv) {
    for (let i = 0; i < mfpPos.count; i++) {
      const wx = mfpPos.getX(i);
      const wz = -mfpPos.getY(i);
      mfpUv.setXY(i, (wx + 93) / 2, (wz + 80) / 2);
    }
    mfpUv.needsUpdate = true;
  }
  const mensFloorMesh = new THREE.Mesh(mensFloorGeo, dinerFloorMat);
  mensFloorMesh.name = "MensRestroom_DinerCheckerboardFloor";
  mensFloorMesh.rotation.x = -Math.PI / 2;
  mensFloorMesh.position.set(0, 5e-3, 0);
  suiteInteriorGroups.get(1)?.add(mensFloorMesh);
  const ladiesRestroomFloorShape = new THREE.Shape();
  ladiesRestroomFloorShape.moveTo(-86.46, 75.48);
  ladiesRestroomFloorShape.lineTo(-83.16, 75.48);
  ladiesRestroomFloorShape.lineTo(-83.16, 79.99);
  ladiesRestroomFloorShape.lineTo(-87.96, 79.99);
  ladiesRestroomFloorShape.lineTo(-87.96, 77.56);
  ladiesRestroomFloorShape.lineTo(-86.46, 77.56);
  ladiesRestroomFloorShape.closePath();
  const ladiesFloorGeo = new THREE.ShapeGeometry(ladiesRestroomFloorShape);
  const lfpPos = ladiesFloorGeo.attributes.position;
  const lfpUv = ladiesFloorGeo.attributes.uv;
  if (lfpPos && lfpUv) {
    for (let i = 0; i < lfpPos.count; i++) {
      const wx = lfpPos.getX(i);
      const wz = -lfpPos.getY(i);
      lfpUv.setXY(i, (wx + 93) / 2, (wz + 80) / 2);
    }
    lfpUv.needsUpdate = true;
  }
  const ladiesFloorMesh = new THREE.Mesh(ladiesFloorGeo, dinerFloorMat);
  ladiesFloorMesh.name = "LadiesRestroom_DinerCheckerboardFloor";
  ladiesFloorMesh.rotation.x = -Math.PI / 2;
  ladiesFloorMesh.position.set(0, 5e-3, 0);
  suiteInteriorGroups.get(1)?.add(ladiesFloorMesh);
  const lobbyCeilShape = new THREE.Shape();
  lobbyCeilShape.moveTo(-4.92, -10.5);
  lobbyCeilShape.lineTo(4.92, -10.5);
  lobbyCeilShape.lineTo(4.92, 10.5);
  lobbyCeilShape.lineTo(-4.92, 10.5);
  lobbyCeilShape.closePath();
  const elevCeilHole = new THREE.Path();
  elevCeilHole.moveTo(-1.38, -7.98);
  elevCeilHole.lineTo(1.54, -7.98);
  elevCeilHole.lineTo(1.54, -6.02);
  elevCeilHole.lineTo(-1.38, -6.02);
  elevCeilHole.closePath();
  lobbyCeilShape.holes.push(elevCeilHole);
  const s101CeilGeo = new THREE.ShapeGeometry(lobbyCeilShape);
  const s101cPos = s101CeilGeo.attributes.position;
  const s101cUv = s101CeilGeo.attributes.uv;
  if (s101cPos && s101cUv) {
    for (let i = 0; i < s101cPos.count; i++) {
      const wx = -88.08 + s101cPos.getX(i);
      const wz = -69.5 + s101cPos.getY(i);
      const u = (wx - -93) / 9.84 * 2;
      const v = (wz - -80) / 21 * 2;
      s101cUv.setXY(i, u, v);
    }
    s101cUv.needsUpdate = true;
  }
  const s101Ceil = new THREE.Mesh(s101CeilGeo, pebbledLongLeatherMat);
  s101Ceil.rotation.x = Math.PI / 2;
  s101Ceil.position.set(-88.08, 5.9, -69.5);
  suiteInteriorGroups.get(1)?.add(s101Ceil);
  const s101Light = new THREE.PointLight("#fef08a", 2.2, 25);
  s101Light.position.set(-88, 4.5, -70);
  s101Light.visible = false;
  suiteInteriorGroups.get(1)?.add(s101Light);
  suiteLights.set(1, s101Light);
  const lobbyFurniture = createLobbyFurniture(textureLoader, {
    yellowCarpetTex: hotelYellowShagTex,
    orangeCarpetTex: room7174Tex,
    brownCarpetTex: room7275Tex
  });
  suiteInteriorGroups.get(1)?.add(lobbyFurniture.group);
  suiteInteriorGroups.get(4)?.add(lobbyFurniture.loungeGroup);
  suiteInteriorGroups.get(4)?.add(lobbyFurniture.shaggyShearsRadio);
  const lobbyRestroomWall = createLobbyRestroomWall(textureLoader);
  suiteInteriorGroups.get(1)?.add(lobbyRestroomWall.group);
  const ladiesBathroom = createLadiesBathroom();
  suiteInteriorGroups.get(1)?.add(ladiesBathroom.group);
  const gentsBathroom = createGentsBathroom();
  suiteInteriorGroups.get(1)?.add(gentsBathroom.group);
  const sunsetLobby = createSunsetLobby({
    onPianoStateChange: options?.onLobbyPianoStateChange
  });
  suiteInteriorGroups.get(1)?.add(sunsetLobby.group);
  const COOKLINE_SIZZLE_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/kitchen/audio/sizzlepan.mp3";
  const sizzleAudio = new Audio(COOKLINE_SIZZLE_URL);
  sizzleAudio.crossOrigin = "anonymous";
  sizzleAudio.preload = "auto";
  sizzleAudio.loop = false;
  sizzleAudio.volume = 0.75;
  let isSizzlePlaying = false;
  const stopSizzle = () => {
    isSizzlePlaying = false;
    try {
      sizzleAudio.pause();
      sizzleAudio.currentTime = 0;
    } catch (_) {
    }
  };
  const onSizzleEnded = () => {
    isSizzlePlaying = false;
    try {
      sizzleAudio.currentTime = 0;
    } catch (_) {
    }
  };
  const onSizzleError = () => {
    isSizzlePlaying = false;
  };
  sizzleAudio.addEventListener("ended", onSizzleEnded);
  sizzleAudio.addEventListener("error", onSizzleError);
  const toggleCooklineSizzle = () => {
    if (isSizzlePlaying || !sizzleAudio.paused) {
      stopSizzle();
      return;
    }
    isSizzlePlaying = true;
    try {
      sizzleAudio.currentTime = 0;
    } catch (_) {
    }
    sizzleAudio.play().catch((err) => {
      isSizzlePlaying = false;
      console.warn("Cookline sizzle audio playback failed:", err);
    });
  };
  const dinerDining = (() => {
    const group = new THREE.Group();
    const url = "https://cdn.jsdelivr.net/gh/regtable/assets@7e269ecb6431d1851d201ef2efeff4bf35bdcd8d/retro-road/sunset-76/dollys-diner/dining/dollys-diner.mjs";
    const assetBase = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/dollys-diner/dining/";
    let active = null;
    let disposed = false;
    let retry;
    async function load() {
      try {
        const mod = await import(
          /* @vite-ignore */
          url
        );
        if (disposed) return;
        const diner = mod.createDiner({ THREE, GLTFLoader, assetBase });
        active = diner;
        await diner.ready;
        if (!disposed) group.add(diner.group);
      } catch (error) {
        active?.dispose();
        active = null;
        if (!disposed) {
          console.warn("Dolly's Diner unavailable, retrying in 30 seconds", error);
          retry = setTimeout(load, 3e4);
        }
      }
    }
    void load();
    return {
      group,
      checkCollision(next, current, radius) {
        return active?.checkCollision(next, current, radius) ?? false;
      },
      dispose() {
        disposed = true;
        clearTimeout(retry);
        active?.dispose();
        active = null;
        group.removeFromParent();
      }
    };
  })();
  suiteInteriorGroups.get(9)?.add(dinerDining.group);
  const dinerJukebox = createDinerJukebox({
    position: new THREE.Vector3(-87.705, 7e-3, -58.56)
  });
  suiteInteriorGroups.get(9)?.add(dinerJukebox.group);
  const plushiePalace = createPlushiePalace();
  suiteInteriorGroups.get(10)?.add(plushiePalace.group);
  const plushieClouds = createBouncingClouds({ ceilingY: 5.9, scale: 0.78 });
  plushieClouds.group.position.set(-78, 0, -43);
  suiteInteriorGroups.get(10)?.add(plushieClouds.group);
  const dinerFan = createCeilingFan({
    position: new THREE.Vector3(-88, 5.85, -48),
    scale: 0.95,
    bezelTex: darkGoldTrimTex
  });
  suiteInteriorGroups.get(9)?.add(dinerFan.group);
  const l1Suites = [
    { doorId: 2, cx: -78, cz: -75.04 },
    { doorId: 3, cx: -68, cz: -75.04 },
    { doorId: 4, cx: -58, cz: -75.04 }
  ];
  l1Suites.forEach(({ cx, cz, doorId }) => {
    let carpet = hotelCarpetMat;
    let ceilMat = hotelCeilMat;
    if (cx === -78) {
      carpet = room7174CarpetMat;
      ceilMat = room7174CeilMat;
    } else if (cx === -68) {
      carpet = room7275CarpetMat;
      ceilMat = room7275CeilMat;
    } else if (cx === -58) {
      carpet = room7376CarpetMat;
      ceilMat = room7376CeilMat;
    }
    if (doorId === 2) {
      const roadFloorGeo = new THREE.PlaneGeometry(10, 9.92);
      const rfPos = roadFloorGeo.attributes.position;
      const rfUv = roadFloorGeo.attributes.uv;
      if (rfPos && rfUv) {
        for (let i = 0; i < rfPos.count; i++) {
          const lx = rfPos.getX(i);
          const ly = rfPos.getY(i);
          rfUv.setXY(i, (lx + 5) / 10, (ly + 4.96) / 9.92);
        }
        rfUv.needsUpdate = true;
      }
      const floor = new THREE.Mesh(roadFloorGeo, retroRoadCarpetMat);
      floor.name = "Room2_RetroRoadPlaymatFloor";
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 5e-3, cz);
      suiteInteriorGroups.get(doorId)?.add(floor);
      const robotCeilingTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/146add96be78c93e8080cba38dcb212a4916cc80/retro-road/sunset-76/reggies-robots/textures/robot-creation-ceiling.png");
      robotCeilingTex.wrapS = robotCeilingTex.wrapT = THREE.ClampToEdgeWrapping;
      robotCeilingTex.repeat.set(1, 1);
      robotCeilingTex.colorSpace = THREE.SRGBColorSpace;
      robotCeilingTex.anisotropy = 8;
      const robotCeilingMat = new THREE.MeshBasicMaterial({ map: robotCeilingTex, side: THREE.FrontSide, fog: false });
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), robotCeilingMat);
      ceil.name = "ReggiesRobots_CeilingMural";
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, 5.9, -75);
      suiteInteriorGroups.get(doorId)?.add(ceil);
    } else if (doorId === 3) {
      const TILE_SCALE = 5;
      const X_REF = -68;
      const Z_REF = -80;
      const applyIsometricStarUvs = (geo, cx2, cz2) => {
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        if (!pos || !uv) return;
        for (let i = 0; i < pos.count; i++) {
          const wx = cx2 + pos.getX(i);
          const wz = cz2 - pos.getY(i);
          const u = (wx - X_REF) / TILE_SCALE;
          const v = (wz - Z_REF) / TILE_SCALE;
          uv.setXY(i, u, v);
        }
        uv.needsUpdate = true;
      };
      room3FloorStarTex.repeat.set(1, 1);
      const r3SubfloorGeo = new THREE.PlaneGeometry(10, 10);
      applyIsometricStarUvs(r3SubfloorGeo, -68, -75);
      const r3SubfloorMesh = new THREE.Mesh(r3SubfloorGeo, room3FloorStarMat);
      r3SubfloorMesh.name = "Room3_StationarySafetySubfloor";
      r3SubfloorMesh.rotation.x = -Math.PI / 2;
      r3SubfloorMesh.position.set(-68, 4e-3, -75);
      r3SubfloorMesh.renderOrder = 0;
      suiteInteriorGroups.get(3)?.add(r3SubfloorMesh);
      const planeSouthDoor = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(0, 0, -1),
        new THREE.Vector3(0, 0, -70)
      );
      const planeSouthSplit = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(0, 0, 1),
        new THREE.Vector3(0, 0, -74.385)
      );
      const planeNorthSplit = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(0, 0, -1),
        new THREE.Vector3(0, 0, -74.385)
      );
      const planeNorthCounter = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(0, 0, 1),
        new THREE.Vector3(0, 0, -78.69)
      );
      const planeWestCounter = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(-71.695, 0, 0)
      );
      const planeEastCounter = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(-64.305, 0, 0)
      );
      const planeCenterSeamNW = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(-68, 0, 0)
      );
      const planeCenterSeamNE = new THREE.Plane().setFromNormalAndCoplanarPoint(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(-68, 0, 0)
      );
      const southMovingFloorMat = room3FloorStarMat.clone();
      southMovingFloorMat.clippingPlanes = [planeSouthDoor, planeSouthSplit];
      southMovingFloorMat.clipShadows = true;
      southMovingFloorMat.depthWrite = true;
      southMovingFloorMat.depthTest = true;
      southMovingFloorMat.polygonOffset = false;
      const nwMovingFloorMat = room3FloorStarMat.clone();
      nwMovingFloorMat.clippingPlanes = [planeNorthSplit, planeNorthCounter, planeWestCounter, planeCenterSeamNW];
      nwMovingFloorMat.clipShadows = true;
      nwMovingFloorMat.depthWrite = true;
      nwMovingFloorMat.depthTest = true;
      nwMovingFloorMat.polygonOffset = false;
      const neMovingFloorMat = room3FloorStarMat.clone();
      neMovingFloorMat.clippingPlanes = [planeNorthSplit, planeNorthCounter, planeEastCounter, planeCenterSeamNE];
      neMovingFloorMat.clipShadows = true;
      neMovingFloorMat.depthWrite = true;
      neMovingFloorMat.depthTest = true;
      neMovingFloorMat.polygonOffset = false;
      const swSlabGeo = new THREE.PlaneGeometry(4, 5.385);
      swSlabGeo.translate(0, -2.3075, 0);
      applyIsometricStarUvs(swSlabGeo, -70, -74.5);
      swSlabGeo.rotateX(-Math.PI / 2);
      const swSlabMesh = new THREE.Mesh(swSlabGeo, southMovingFloorMat);
      swSlabMesh.name = "Room3_MovingFloor_SW";
      swSlabMesh.position.set(-70, 5e-3, -74.5);
      swSlabMesh.renderOrder = 1;
      suiteInteriorGroups.get(3)?.add(swSlabMesh);
      const seSlabGeo = new THREE.PlaneGeometry(4, 5.385);
      seSlabGeo.translate(0, -2.3075, 0);
      applyIsometricStarUvs(seSlabGeo, -66, -74.5);
      seSlabGeo.rotateX(-Math.PI / 2);
      const seSlabMesh = new THREE.Mesh(seSlabGeo, southMovingFloorMat);
      seSlabMesh.name = "Room3_MovingFloor_SE";
      seSlabMesh.position.set(-66, 5e-3, -74.5);
      seSlabMesh.renderOrder = 1;
      suiteInteriorGroups.get(3)?.add(seSlabMesh);
      const nwSlabGeo = new THREE.PlaneGeometry(5, 5.305);
      applyIsometricStarUvs(nwSlabGeo, -70, -76.5375);
      nwSlabGeo.rotateX(-Math.PI / 2);
      const nwSlabMesh = new THREE.Mesh(nwSlabGeo, nwMovingFloorMat);
      nwSlabMesh.name = "Room3_MovingFloor_NW";
      nwSlabMesh.position.set(-70, 5e-3, -76.5375);
      nwSlabMesh.renderOrder = 1;
      suiteInteriorGroups.get(3)?.add(nwSlabMesh);
      const neSlabGeo = new THREE.PlaneGeometry(5, 5.305);
      applyIsometricStarUvs(neSlabGeo, -66, -76.5375);
      neSlabGeo.rotateX(-Math.PI / 2);
      const neSlabMesh = new THREE.Mesh(neSlabGeo, neMovingFloorMat);
      neSlabMesh.name = "Room3_MovingFloor_NE";
      neSlabMesh.position.set(-66, 5e-3, -76.5375);
      neSlabMesh.renderOrder = 1;
      suiteInteriorGroups.get(3)?.add(neSlabMesh);
      const r3OverlayGeo = new THREE.PlaneGeometry(10, 10);
      applyIsometricStarUvs(r3OverlayGeo, -68, -75);
      const r3OverlayMesh = new THREE.Mesh(r3OverlayGeo, room3FloorStarMat);
      r3OverlayMesh.name = "Room3_StationaryStarOverlay";
      r3OverlayMesh.rotation.x = -Math.PI / 2;
      r3OverlayMesh.position.set(-68, 6e-3, -75);
      r3OverlayMesh.renderOrder = 2;
      suiteInteriorGroups.get(3)?.add(r3OverlayMesh);
      const r3CeilGeo = new THREE.PlaneGeometry(10, 9.92);
      const r3CeilMesh = new THREE.Mesh(r3CeilGeo, room3CeilMat);
      r3CeilMesh.rotation.x = Math.PI / 2;
      r3CeilMesh.position.set(-68, 5.9, -75.04);
      suiteInteriorGroups.get(3)?.add(r3CeilMesh);
      const room3Glitter = createDiscoGlitter({
        minX: -72.95,
        maxX: -63.05,
        minZ: -79.95,
        maxZ: -70.3,
        minY: 0.2,
        maxY: 5.8,
        uCounterOnly: true
      });
      room3Glitter.group.userData = { glitterSystem: room3Glitter };
      room3Glitter.group.visible = false;
      suiteInteriorGroups.get(3)?.add(room3Glitter.group);
      suiteInteriorGroups.get(3)?.add(room3ButtonEffects);
      const delyriaUDesk = createDelyriaUDesk();
      suiteInteriorGroups.get(3)?.add(delyriaUDesk.group);
      suiteInteriorGroups.get(3).userData.delyriaUDesk = delyriaUDesk;
      const saturnLight = createPlanetLight({
        position: new THREE.Vector3(-68, 0, -75),
        canopyY: 5.895,
        planetY: 4.85,
        scale: 1,
        goldMat: darkGoldTrimMat
      });
      suiteInteriorGroups.get(3)?.add(saturnLight);
      suiteInteriorGroups.get(3).userData.saturnLight = saturnLight;
      const cosmicBounce = createRoom3CosmicBounce();
      room3ButtonEffects.add(cosmicBounce.group);
      suiteInteriorGroups.get(3).userData.cosmicBounce = cosmicBounce;
      const meltingDrips = createRoom3MeltingDrips();
      suiteInteriorGroups.get(3)?.add(meltingDrips.group);
      suiteInteriorGroups.get(3).userData.meltingDrips = meltingDrips;
      const runnerGroup = new THREE.Group();
      runnerGroup.name = "Room3_KineticDRunner";
      runnerGroup.renderOrder = 10;
      const TILE_PITCH = 1.435;
      const DISC_R = 0.67;
      const discGeo = new THREE.CircleGeometry(DISC_R, 64);
      discGeo.rotateX(-Math.PI / 2);
      const CIRCLE_UV_RADIUS = 0.41;
      const dgPos2 = discGeo.attributes.position;
      const dgUv2 = discGeo.attributes.uv;
      if (dgPos2 && dgUv2) {
        for (let i = 0; i < dgPos2.count; i++) {
          const px = dgPos2.getX(i);
          const pz = dgPos2.getZ(i);
          dgUv2.setXY(
            i,
            0.5 + px / DISC_R * CIRCLE_UV_RADIUS,
            0.5 - pz / DISC_R * CIRCLE_UV_RADIUS
          );
        }
        dgUv2.needsUpdate = true;
      }
      const create360MiteredDiscRingGeometry = (radius, width = 0.044, height = 0.022, segments = 64) => {
        const rIn = radius - width / 2;
        const rMid = radius;
        const rOut = radius + width / 2;
        const rdr = width / 2;
        const profile = [
          [rIn, -2e-3, 0.08],
          [rIn, 8e-3, 0.22],
          [rIn + rdr * 0.35, height * 0.75, 0.36],
          [rMid, height, 0.5],
          [rOut - rdr * 0.35, height * 0.75, 0.64],
          [rOut, 8e-3, 0.78],
          [rOut, -4e-3, 0.92]
        ];
        const positions = [];
        const normals = [];
        const uvs = [];
        const numPts = profile.length;
        const uRepeats = 8;
        for (let s = 0; s <= segments; s++) {
          const uFrac = s / segments;
          const theta = uFrac * Math.PI * 2;
          const cosT = Math.cos(theta);
          const sinT = Math.sin(theta);
          for (let p = 0; p < numPts; p++) {
            const [r, y, uVal] = profile[p];
            positions.push(r * cosT, y, r * sinT);
            uvs.push(uVal, uFrac * uRepeats);
            if (p === 0) normals.push(-cosT, 0, -sinT);
            else if (p === 1) normals.push(-cosT * 0.7, 0.7, -sinT * 0.7);
            else if (p === 2) normals.push(-cosT * 0.35, 0.9, -sinT * 0.35);
            else if (p === 3) normals.push(0, 1, 0);
            else if (p === 4) normals.push(cosT * 0.35, 0.9, sinT * 0.35);
            else if (p === 5) normals.push(cosT * 0.7, 0.7, sinT * 0.7);
            else normals.push(cosT, 0.2, sinT);
          }
        }
        const indices = [];
        for (let s = 0; s < segments; s++) {
          const ringA = s * numPts;
          const ringB = (s + 1) * numPts;
          for (let p = 0; p < numPts - 1; p++) {
            indices.push(ringA + p, ringB + p, ringA + p + 1);
            indices.push(ringA + p + 1, ringB + p, ringB + p + 1);
          }
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        return geo;
      };
      const discRingGeo = create360MiteredDiscRingGeometry(DISC_R);
      const kineticTiles = [];
      for (let i = 0; i < 6; i++) {
        const tileZ = -70.08 - (i + 0.5) * TILE_PITCH;
        const tileDiscGroup = new THREE.Group();
        tileDiscGroup.position.set(-68, 9e-3, tileZ);
        tileDiscGroup.renderOrder = 10;
        const discMesh = new THREE.Mesh(discGeo, room3FloorLogoMat);
        discMesh.renderOrder = 10;
        tileDiscGroup.add(discMesh);
        const ringMesh = new THREE.Mesh(discRingGeo, darkGoldTrimMat);
        ringMesh.renderOrder = 11;
        tileDiscGroup.add(discMesh);
        tileDiscGroup.add(ringMesh);
        runnerGroup.add(tileDiscGroup);
        const dir = i % 2 === 0 ? 1 : -1;
        kineticTiles.push({ mesh: discMesh, dir });
      }
      suiteInteriorGroups.get(3)?.add(runnerGroup);
      suiteInteriorGroups.get(3).userData.r3KineticTiles = kineticTiles;
      suiteInteriorGroups.get(3).userData.r3OverlayGeo = r3OverlayGeo;
      suiteInteriorGroups.get(3).userData.swSlabMesh = swSlabMesh;
      suiteInteriorGroups.get(3).userData.seSlabMesh = seSlabMesh;
      suiteInteriorGroups.get(3).userData.nwSlabMesh = nwSlabMesh;
      suiteInteriorGroups.get(3).userData.neSlabMesh = neSlabMesh;
      suiteInteriorGroups.get(3).userData.southMovingFloorMat = southMovingFloorMat;
      suiteInteriorGroups.get(3).userData.nwMovingFloorMat = nwMovingFloorMat;
      suiteInteriorGroups.get(3).userData.neMovingFloorMat = neMovingFloorMat;
      suiteInteriorGroups.get(3).userData.r3SubfloorGeo = r3SubfloorGeo;
      suiteInteriorGroups.get(3).userData.swSlabGeo = swSlabGeo;
      suiteInteriorGroups.get(3).userData.seSlabGeo = seSlabGeo;
      suiteInteriorGroups.get(3).userData.nwSlabGeo = nwSlabGeo;
      suiteInteriorGroups.get(3).userData.neSlabGeo = neSlabGeo;
      dancingBanana = mountDancingBananaToWall(room3ButtonEffects);
      dancingPickle = mountDancingPickleToWall(room3ButtonEffects);
      doNotPressBtn = mountDoNotPressButton(suiteInteriorGroups.get(3), {
        onToggle: (active) => {
          room3ButtonEffects.visible = active;
          const glitterObj = suiteInteriorGroups.get(3)?.getObjectByName("DiscoGlitterRain");
          if (glitterObj) glitterObj.visible = active;
          options?.onDoNotPressToggle?.(active);
        },
        onGreenToggle: (active) => {
          options?.onGreenButtonToggle?.(active);
        },
        onYellowToggle: (active) => {
          options?.onYellowButtonToggle?.(active);
        }
      });
      const r3NorthScreenGeo = new THREE.PlaneGeometry(7.39, 3.9);
      const r3NorthScreen = new THREE.Mesh(r3NorthScreenGeo, rickRollVideoMat);
      r3NorthScreen.name = "Room3_NorthWall_VideoScreen";
      r3NorthScreen.position.set(-68, 2.95, -79.97);
      r3NorthScreen.rotation.y = 0;
      r3NorthScreen.visible = false;
      suiteInteriorGroups.get(3)?.add(r3NorthScreen);
      const r3WestScreenGeo = new THREE.PlaneGeometry(8.53, 3.9);
      const r3WestScreen = new THREE.Mesh(r3WestScreenGeo, rickRollVideoMat);
      r3WestScreen.name = "Room3_WestWall_VideoScreen";
      r3WestScreen.position.set(-72.97, 2.95, -74.425);
      r3WestScreen.rotation.y = Math.PI / 2;
      r3WestScreen.visible = false;
      suiteInteriorGroups.get(3)?.add(r3WestScreen);
      const r3EastScreenGeo = new THREE.PlaneGeometry(8.53, 3.9);
      const r3EastScreen = new THREE.Mesh(r3EastScreenGeo, rickRollVideoMat);
      r3EastScreen.name = "Room3_EastWall_VideoScreen";
      r3EastScreen.position.set(-63.03, 2.95, -74.425);
      r3EastScreen.rotation.y = -Math.PI / 2;
      r3EastScreen.visible = false;
      suiteInteriorGroups.get(3)?.add(r3EastScreen);
      suiteInteriorGroups.get(3).userData.r3NorthScreen = r3NorthScreen;
      suiteInteriorGroups.get(3).userData.r3WestScreen = r3WestScreen;
      suiteInteriorGroups.get(3).userData.r3EastScreen = r3EastScreen;
      suiteInteriorGroups.get(3).userData.r3NorthScreenGeo = r3NorthScreenGeo;
      suiteInteriorGroups.get(3).userData.r3WestScreenGeo = r3WestScreenGeo;
      suiteInteriorGroups.get(3).userData.r3EastScreenGeo = r3EastScreenGeo;
    } else {
      const floor = new THREE.Mesh(createFloorPlane(10, 9.92, 4, 4), carpet);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 5e-3, cz);
      suiteInteriorGroups.get(doorId)?.add(floor);
      const ceil = new THREE.Mesh(create10x10Plane(4, 4), ceilMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, 5.9, -75);
      suiteInteriorGroups.get(doorId)?.add(ceil);
      if (doorId === 4) {
        room4OldFloor = floor;
        room4OldCeil = ceil;
      }
    }
    const light = new THREE.PointLight("#fef08a", 2, 20);
    light.position.set(cx, 4.5, -75);
    light.visible = false;
    suiteInteriorGroups.get(doorId)?.add(light);
    suiteLights.set(doorId, light);
  });
  const l2FloorShape = new THREE.Shape();
  l2FloorShape.moveTo(-5, -21);
  l2FloorShape.lineTo(5, -21);
  l2FloorShape.lineTo(5, 21);
  l2FloorShape.lineTo(-5, 21);
  l2FloorShape.closePath();
  const elevHoleL2 = new THREE.Path();
  elevHoleL2.moveTo(-1.46, 16.52);
  elevHoleL2.lineTo(1.46, 16.52);
  elevHoleL2.lineTo(1.46, 18.48);
  elevHoleL2.lineTo(-1.46, 18.48);
  elevHoleL2.closePath();
  l2FloorShape.holes.push(elevHoleL2);
  const l2FloorGeo = new THREE.ShapeGeometry(l2FloorShape);
  const l2fpPos = l2FloorGeo.attributes.position;
  const l2fpUv = l2FloorGeo.attributes.uv;
  if (l2fpPos && l2fpUv) {
    for (let i = 0; i < l2fpPos.count; i++) {
      const wx = -88 + l2fpPos.getX(i);
      const wz = -59 - l2fpPos.getY(i);
      l2fpUv.setXY(i, (wx + 93) / 7.5, (wz + 38) / 7.5);
    }
    l2fpUv.needsUpdate = true;
  }
  const l2MasterFloor = new THREE.Mesh(l2FloorGeo, herringboneAlleyMat);
  l2MasterFloor.rotation.x = -Math.PI / 2;
  l2MasterFloor.position.set(-88, 6.005, -59);
  suiteInteriorGroups.get(5)?.add(l2MasterFloor);
  const s201CeilShape = new THREE.Shape();
  s201CeilShape.moveTo(-5, -10.5);
  s201CeilShape.lineTo(5, -10.5);
  s201CeilShape.lineTo(5, 10.5);
  s201CeilShape.lineTo(-5, 10.5);
  s201CeilShape.closePath();
  const elevHoleCeil = new THREE.Path();
  elevHoleCeil.moveTo(-1.46, -6.02);
  elevHoleCeil.lineTo(1.46, -6.02);
  elevHoleCeil.lineTo(1.46, -7.98);
  elevHoleCeil.lineTo(-1.46, -7.98);
  elevHoleCeil.closePath();
  s201CeilShape.holes.push(elevHoleCeil);
  const s201CeilGeo = new THREE.ShapeGeometry(s201CeilShape);
  const s201cPos = s201CeilGeo.attributes.position;
  const s201cUv = s201CeilGeo.attributes.uv;
  if (s201cPos && s201cUv) {
    for (let i = 0; i < s201cPos.count; i++) {
      const wx = -88 + s201cPos.getX(i);
      const wz = -69.5 + s201cPos.getY(i);
      s201cUv.setXY(i, (wx + 93) / 7.5, (wz + 38) / 7.5);
    }
    s201cUv.needsUpdate = true;
  }
  const s201Ceil = new THREE.Mesh(s201CeilGeo, herringboneAlleyMat);
  s201Ceil.name = "Room5_HerringboneCeiling";
  s201Ceil.rotation.x = Math.PI / 2;
  s201Ceil.position.set(-88, 12, -69.5);
  suiteInteriorGroups.get(5)?.add(s201Ceil);
  const s201Light = new THREE.PointLight("#fef08a", 2.2, 25);
  s201Light.position.set(-88, 10.5, -70);
  s201Light.visible = false;
  suiteInteriorGroups.get(5)?.add(s201Light);
  suiteLights.set(5, s201Light);
  const l2Suites = [
    { doorId: 6, cx: -78, cz: -75.04 },
    { doorId: 7, cx: -68, cz: -75.04 },
    { doorId: 8, cx: -58, cz: -75.04 }
  ];
  l2Suites.forEach(({ cx, cz, doorId }) => {
    let carpet = hotelCarpetMat;
    let ceilMat = hotelCeilMat;
    if (cx === -78) {
      carpet = room74CarpetMat;
      ceilMat = room7174CeilMat;
    } else if (cx === -68) {
      carpet = room7275CarpetMat;
      ceilMat = room7275CeilMat;
    } else if (cx === -58) {
      carpet = room7376CarpetMat;
      ceilMat = room7376CeilMat;
    }
    const floor = new THREE.Mesh(createFloorPlane(10, 9.92, 4, 4), carpet);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 6.005, cz);
    suiteInteriorGroups.get(doorId)?.add(floor);
    const ceil = new THREE.Mesh(create10x10Plane(4, 4), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(cx, 12, -75);
    suiteInteriorGroups.get(doorId)?.add(ceil);
    const light = new THREE.PointLight("#fef08a", 2, 20);
    light.position.set(cx, 10.5, -75);
    light.visible = false;
    suiteInteriorGroups.get(doorId)?.add(light);
    suiteLights.set(doorId, light);
  });
  const westRoofShape = new THREE.Shape();
  westRoofShape.moveTo(-5, -21);
  westRoofShape.lineTo(5, -21);
  westRoofShape.lineTo(5, 21);
  westRoofShape.lineTo(-5, 21);
  westRoofShape.closePath();
  const elevHoleRoof = new THREE.Path();
  elevHoleRoof.moveTo(-1.46, 18.48);
  elevHoleRoof.lineTo(1.46, 18.48);
  elevHoleRoof.lineTo(1.46, 16.52);
  elevHoleRoof.lineTo(-1.46, 16.52);
  elevHoleRoof.closePath();
  westRoofShape.holes.push(elevHoleRoof);
  const westRoofGeo = new THREE.ShapeGeometry(westRoofShape);
  const wrpPos = westRoofGeo.attributes.position;
  const wrpUv = westRoofGeo.attributes.uv;
  if (wrpPos && wrpUv) {
    for (let i = 0; i < wrpPos.count; i++) {
      const wx = -88 + wrpPos.getX(i);
      const wz = -59 - wrpPos.getY(i);
      wrpUv.setXY(i, (wx + 93) / 2.5, (wz + 80) / 2.5);
    }
    wrpUv.needsUpdate = true;
  }
  const westRoofDeck = new THREE.Mesh(westRoofGeo, sharedMaterials.roofDeckMat);
  westRoofDeck.rotation.x = -Math.PI / 2;
  westRoofDeck.position.set(-88, 12.02, -59);
  boutiqueGroup.add(westRoofDeck);
  const suiteRoofDeck2 = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 10),
    sharedMaterials.roofDeckMat
  );
  suiteRoofDeck2.rotation.x = -Math.PI / 2;
  suiteRoofDeck2.position.set(-68, 12.02, -75);
  boutiqueGroup.add(suiteRoofDeck2);
  const dinerFloorGeo = new THREE.PlaneGeometry(9.92, 21);
  const dfPos = dinerFloorGeo.attributes.position;
  const dfUv = dinerFloorGeo.attributes.uv;
  if (dfPos && dfUv) {
    for (let i = 0; i < dfPos.count; i++) {
      const u = (dfPos.getX(i) + 4.96) / 9.92 * 4.96;
      const v = (10.5 - dfPos.getY(i)) / 21 * 10.5;
      dfUv.setXY(i, u, v);
    }
    dfUv.needsUpdate = true;
  }
  const dinerFloor = new THREE.Mesh(dinerFloorGeo, dinerFloorMat);
  dinerFloor.rotation.x = -Math.PI / 2;
  dinerFloor.position.set(-88.04, 5e-3, -48.5);
  suiteInteriorGroups.get(9)?.add(dinerFloor);
  const s105CeilGeo = new THREE.PlaneGeometry(9.84, 21);
  const s105cPos = s105CeilGeo.attributes.position;
  const s105cUv = s105CeilGeo.attributes.uv;
  if (s105cPos && s105cUv) {
    for (let i = 0; i < s105cPos.count; i++) {
      const wx = -88.08 + s105cPos.getX(i);
      const wz = -48.5 + s105cPos.getY(i);
      const u = (wx - -93) / 9.84 * 2;
      const v = (wz - -59) / 21 * 2;
      s105cUv.setXY(i, u, v);
    }
    s105cUv.needsUpdate = true;
  }
  const s105Ceil = new THREE.Mesh(s105CeilGeo, pebbledLongLeatherMat);
  s105Ceil.rotation.x = Math.PI / 2;
  s105Ceil.position.set(-88.08, 5.9, -48.5);
  suiteInteriorGroups.get(9)?.add(s105Ceil);
  const l1MirroredSuites = [
    { doorId: 10, cx: -78, cz: -42.96 },
    { doorId: 11, cx: -68, cz: -42.96 },
    { doorId: 12, cx: -58, cz: -42.96 }
  ];
  l1MirroredSuites.forEach(({ cx, cz, doorId }) => {
    let carpet = hotelCarpetMat;
    let ceilMat = hotelCeilMat;
    if (cx === -78) {
      carpet = room7174CarpetMat;
      ceilMat = room7174CeilMat;
    } else if (cx === -68) {
      carpet = room7275CarpetMat;
      ceilMat = room7275CeilMat;
    } else if (cx === -58) {
      carpet = doorId === 12 ? pawnShopCarpetMat : room7376CarpetMat;
      ceilMat = doorId === 12 ? texturedBlackBasicMat : room7376CeilMat;
    }
    const isPawnShop = doorId === 12;
    const isArcade = doorId === 11;
    const isRoom10 = doorId === 10;
    if (isArcade) {
      const arcadeFloorGeo = new THREE.PlaneGeometry(10, 9.92);
      const afPos = arcadeFloorGeo.attributes.position;
      const afUv = arcadeFloorGeo.attributes.uv;
      if (afPos && afUv) {
        for (let i = 0; i < afPos.count; i++) {
          const lx = afPos.getX(i);
          const ly = afPos.getY(i);
          afUv.setXY(i, (5 - lx) / 10, (4.96 - ly) / 9.92);
        }
        afUv.needsUpdate = true;
      }
      const floor = new THREE.Mesh(arcadeFloorGeo, arcadeFloorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 5e-3, cz);
      suiteInteriorGroups.get(doorId)?.add(floor);
    } else if (isRoom10) {
      const floorGeo = createFloorPlane(10, 9.92, 2, 2);
      const floor = new THREE.Mesh(floorGeo, room10FloorMat);
      floor.name = "Room10_CheckeredFloor";
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 5e-3, cz);
      suiteInteriorGroups.get(doorId)?.add(floor);
    } else {
      const floorGeo = isPawnShop ? createFloorPlane(10, 9.92, 2, 2) : createFloorPlane(10, 9.92, 4, 4);
      const finalFloorMat = isPawnShop ? pebbledLongLeatherMat : carpet;
      const floor = new THREE.Mesh(floorGeo, finalFloorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 5e-3, cz);
      suiteInteriorGroups.get(doorId)?.add(floor);
    }
    const ceilGeo = isPawnShop ? create10x10Plane(3, 3) : isArcade ? create10x10Plane(2, 2) : isRoom10 ? create10x10Plane(2, 2) : create10x10Plane(4, 4);
    const finalCeilMat = isPawnShop || isArcade ? pebbledLongLeatherMat : isRoom10 ? room10CloudRoofMat : ceilMat;
    const ceil = new THREE.Mesh(ceilGeo, finalCeilMat);
    if (isRoom10) {
      ceil.name = "Room10_CloudSkyRoof";
    }
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(cx, 5.9, -43);
    suiteInteriorGroups.get(doorId)?.add(ceil);
    const light = new THREE.PointLight("#fef08a", 2, 20);
    light.position.set(cx, 4.5, -43);
    light.visible = false;
    suiteInteriorGroups.get(doorId)?.add(light);
    suiteLights.set(doorId, light);
  });
  const s205CeilGeo = new THREE.PlaneGeometry(10, 21);
  const s205cPos = s205CeilGeo.attributes.position;
  const s205cUv = s205CeilGeo.attributes.uv;
  if (s205cPos && s205cUv) {
    for (let i = 0; i < s205cPos.count; i++) {
      const wx = -88 + s205cPos.getX(i);
      const wz = -48.5 + s205cPos.getY(i);
      s205cUv.setXY(i, (wx + 93) / 7.5, (wz + 38) / 7.5);
    }
    s205cUv.needsUpdate = true;
  }
  const s205Ceil = new THREE.Mesh(s205CeilGeo, herringboneAlleyMat);
  s205Ceil.name = "Room13_HerringboneCeiling";
  s205Ceil.rotation.x = Math.PI / 2;
  s205Ceil.position.set(-88, 12, -48.5);
  suiteInteriorGroups.get(13)?.add(s205Ceil);
  const s205Light = new THREE.PointLight("#fef08a", 2.2, 25);
  s205Light.position.set(-88, 10.5, -48);
  s205Light.visible = false;
  suiteInteriorGroups.get(13)?.add(s205Light);
  suiteLights.set(13, s205Light);
  const l2MirroredSuites = [
    { doorId: 14, cx: -78, cz: -42.96 },
    { doorId: 15, cx: -68, cz: -42.96 },
    { doorId: 16, cx: -58, cz: -42.96 }
  ];
  l2MirroredSuites.forEach(({ cx, cz, doorId }) => {
    let carpet = hotelCarpetMat;
    let ceilMat = hotelCeilMat;
    if (cx === -78) {
      carpet = room7174CarpetMat;
      ceilMat = room7174CeilMat;
    } else if (cx === -68) {
      carpet = room7275CarpetMat;
      ceilMat = room7275CeilMat;
    } else if (cx === -58) {
      carpet = room7376CarpetMat;
      ceilMat = room7376CeilMat;
    }
    const floor = new THREE.Mesh(createFloorPlane(10, 9.92, 4, 4), carpet);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 6.005, cz);
    suiteInteriorGroups.get(doorId)?.add(floor);
    const ceil = new THREE.Mesh(create10x10Plane(4, 4), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(cx, 12, -43);
    suiteInteriorGroups.get(doorId)?.add(ceil);
    const light = new THREE.PointLight("#fef08a", 2, 20);
    light.position.set(cx, 10.5, -43);
    light.visible = false;
    suiteInteriorGroups.get(doorId)?.add(light);
    suiteLights.set(doorId, light);
  });
  const suiteRoofDeck4 = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 10),
    sharedMaterials.roofDeckMat
  );
  suiteRoofDeck4.rotation.x = -Math.PI / 2;
  suiteRoofDeck4.position.set(-68, 12.02, -43);
  boutiqueGroup.add(suiteRoofDeck4);
  const applySuiteInteriorWallUvs = (geo, wallWidth, uStart = 0) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const repeatsU = wallWidth / 10 * 2;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const localX = pos.getX(i);
        const localY = pos.getY(i);
        const h = 6;
        const u = uStart + (localX + wallWidth / 2) / wallWidth * repeatsU;
        const v = (localY + h / 2) / h;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  [false, true].forEach((isL2) => {
    const yCenter = isL2 ? 9 : 3;
    const doorId1 = isL2 ? 5 : 1;
    const s1NorthGeo = new THREE.PlaneGeometry(9.84, 6);
    if (isL2) {
      const pos = s1NorthGeo.attributes.position;
      const uv = s1NorthGeo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const wx = -88.08 + pos.getX(i);
          const wy = 9 + pos.getY(i);
          uv.setXY(i, (wx + 93) / 12, wy / 12);
        }
        uv.needsUpdate = true;
      }
    } else {
      const pos = s1NorthGeo.attributes.position;
      const uv = s1NorthGeo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const lx = pos.getX(i);
          const ly = pos.getY(i);
          const u = (lx + 4.92) / 9.84 * 2;
          const v = (ly + 3) / 6;
          uv.setXY(i, u, v);
        }
        uv.needsUpdate = true;
      }
    }
    const s1NorthMat = isL2 ? l2InsideBrickMat : pebbledLongLeatherMat;
    const s1North = new THREE.Mesh(s1NorthGeo, s1NorthMat);
    s1North.position.set(-88.08, yCenter, -79.99);
    suiteInteriorGroups.get(doorId1)?.add(s1North);
    const suiteXs = [
      { cx: -78, id: isL2 ? 6 : 2 },
      { cx: -68, id: isL2 ? 7 : 3 },
      { cx: -58, id: isL2 ? 8 : 4 }
      // Room 73 & 76!
    ];
    suiteXs.forEach(({ cx, id }) => {
      const nGeo = new THREE.PlaneGeometry(10, 6);
      if (id === 3) {
        const pos = nGeo.attributes.position;
        const uv = nGeo.attributes.uv;
        if (pos && uv) {
          for (let i = 0; i < pos.count; i++) {
            const u = (pos.getX(i) + 5) / 10;
            const v = (pos.getY(i) + 3) / 6;
            uv.setXY(i, u, v);
          }
          uv.needsUpdate = true;
        }
      } else if (id === 4) {
        const pos = nGeo.attributes.position;
        const uv = nGeo.attributes.uv;
        if (pos && uv) {
          for (let i = 0; i < pos.count; i++) {
            const u = 2 + (pos.getX(i) + 5) / 10 * 2;
            const v = (pos.getY(i) + 3) / 6;
            uv.setXY(i, u, v);
          }
          uv.needsUpdate = true;
        }
      } else {
        applySuiteInteriorWallUvs(nGeo, 10);
      }
      const nMat = id === 3 ? room3WallMat : id === 4 ? room4WallMat : id === 6 ? room74WallMat : id === 7 ? room75WallMat : hotelWallMat;
      const nMesh = new THREE.Mesh(nGeo, nMat);
      nMesh.position.set(cx, yCenter, -79.99);
      if (!isL2 && id === 3) {
        nMesh.name = "Room3_NorthWall";
        suiteInteriorGroups.get(3).userData.r3NorthWallMesh = nMesh;
      }
      if (!isL2 && id === 4) {
        room4OldNorthWall = nMesh;
      }
      suiteInteriorGroups.get(id)?.add(nMesh);
    });
  });
  const s1wBathGeo = new THREE.PlaneGeometry(4.52, 6);
  const s1wBathMesh = new THREE.Mesh(s1wBathGeo, pebbledLongLeatherMat);
  s1wBathMesh.name = "MensRestroom_WestWall_Pebble";
  s1wBathMesh.rotation.y = Math.PI / 2;
  s1wBathMesh.position.set(-92.99, 3, -77.74);
  suiteInteriorGroups.get(1)?.add(s1wBathMesh);
  const s1wLobbyGeo = new THREE.PlaneGeometry(16.475, 6);
  applyLobbyWestWallUvs(s1wLobbyGeo, -67.2425);
  const s1wLobbyMesh = new THREE.Mesh(s1wLobbyGeo, lobbyWallMat);
  s1wLobbyMesh.name = "LobbyOpenArea_WestWall_Wallpaper";
  s1wLobbyMesh.rotation.y = Math.PI / 2;
  s1wLobbyMesh.position.set(-92.99, 3, -67.2425);
  suiteInteriorGroups.get(1)?.add(s1wLobbyMesh);
  const lobbyTvGroup = new THREE.Group();
  lobbyTvGroup.name = "LobbyWestWall_BigScreenTV";
  lobbyTvGroup.position.set(-92.99, 2.76, -71.13);
  lobbyTvGroup.rotation.y = Math.PI / 2;
  const tvChassisMat = new THREE.MeshStandardMaterial({
    color: "#111216",
    roughness: 0.45,
    metalness: 0.35
  });
  const tvBezelMat = new THREE.MeshStandardMaterial({
    color: "#090a0d",
    roughness: 0.3,
    metalness: 0.45
  });
  const tvBlackScreenMat = new THREE.MeshStandardMaterial({
    color: "#030406",
    roughness: 0.14,
    metalness: 0.2
  });
  const LOBBY_TV_VIDEO_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/video/butterad1.mp4";
  const lobbyTvVideo = document.createElement("video");
  lobbyTvVideo.crossOrigin = "anonymous";
  lobbyTvVideo.loop = false;
  lobbyTvVideo.playsInline = true;
  lobbyTvVideo.preload = "auto";
  lobbyTvVideo.muted = true;
  lobbyTvVideo.src = LOBBY_TV_VIDEO_URL;
  const lobbyTvVideoTex = new THREE.VideoTexture(lobbyTvVideo);
  lobbyTvVideoTex.colorSpace = THREE.SRGBColorSpace;
  lobbyTvVideoTex.minFilter = THREE.LinearFilter;
  lobbyTvVideoTex.magFilter = THREE.LinearFilter;
  const lobbyTvVideoMat = new THREE.MeshBasicMaterial({
    map: lobbyTvVideoTex,
    side: THREE.FrontSide,
    fog: false
  });
  const tvMountPlate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.7, 0.024), tvChassisMat);
  tvMountPlate.name = "LobbyTV_WallMountBracket";
  tvMountPlate.position.set(0, 0, 0.012);
  tvMountPlate.userData = { isLobbyTv: true };
  lobbyTvGroup.add(tvMountPlate);
  const tvChassis = new THREE.Mesh(new THREE.BoxGeometry(3.04, 1.73, 0.044), tvChassisMat);
  tvChassis.name = "LobbyTV_Chassis";
  tvChassis.position.set(0, 0, 0.044);
  tvChassis.userData = { isLobbyTv: true };
  lobbyTvGroup.add(tvChassis);
  const tvOuterGoldTrim = new THREE.Mesh(
    scenicTrim.createMiteredPictureFrameGeometry(3, 1.69, 0.02, 0.02),
    darkGoldTrimMat
  );
  tvOuterGoldTrim.name = "LobbyTV_OuterGoldTrim";
  tvOuterGoldTrim.position.set(0, 0, 0.068);
  tvOuterGoldTrim.userData = { isLobbyTv: true };
  lobbyTvGroup.add(tvOuterGoldTrim);
  const tvBezelFrame = new THREE.Mesh(
    scenicTrim.createMiteredPictureFrameGeometry(2.88, 1.57, 0.06, 0.022),
    tvBezelMat
  );
  tvBezelFrame.name = "LobbyTV_BezelFrame";
  tvBezelFrame.position.set(0, 0, 0.072);
  tvBezelFrame.userData = { isLobbyTv: true };
  lobbyTvGroup.add(tvBezelFrame);
  const tvScreenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.88, 1.57),
    tvBlackScreenMat
  );
  tvScreenMesh.name = "LobbyTV_BlackScreen";
  tvScreenMesh.position.set(0, 0, 0.069);
  tvScreenMesh.userData = { isLobbyTv: true };
  lobbyTvGroup.add(tvScreenMesh);
  lobbyTvGroup.userData = { isLobbyTv: true };
  suiteInteriorGroups.get(1)?.add(lobbyTvGroup);
  const l2WestWallGeo = new THREE.PlaneGeometry(42, 6);
  const l2wwPos = l2WestWallGeo.attributes.position;
  const l2wwUv = l2WestWallGeo.attributes.uv;
  if (l2wwPos && l2wwUv) {
    for (let i = 0; i < l2wwPos.count; i++) {
      const wz = -59 + l2wwPos.getX(i);
      const wy = 9 + l2wwPos.getY(i);
      l2wwUv.setXY(i, (wz + 80) / 12, wy / 12);
    }
    l2wwUv.needsUpdate = true;
  }
  const l2WestWall = new THREE.Mesh(l2WestWallGeo, l2InsideBrickMat);
  l2WestWall.rotation.y = Math.PI / 2;
  l2WestWall.position.set(-92.99, 9, -59);
  suiteInteriorGroups.get(5)?.add(l2WestWall);
  const lobbySouthWallGeo = new THREE.PlaneGeometry(9.84, 6);
  applyLobbySouthWallUvs(lobbySouthWallGeo);
  const lobbySouthWallMesh = new THREE.Mesh(lobbySouthWallGeo, lobbyWallMat);
  lobbySouthWallMesh.rotation.y = Math.PI;
  lobbySouthWallMesh.position.set(-88.08, 3, -59.005);
  suiteInteriorGroups.get(1)?.add(lobbySouthWallMesh);
  const dinerNorthWallGeo = new THREE.PlaneGeometry(9.84, 6);
  applyDinerNorthWallUvs(dinerNorthWallGeo);
  const dinerNorthWallMesh = new THREE.Mesh(dinerNorthWallGeo, dinerWallMat);
  dinerNorthWallMesh.rotation.y = 0;
  dinerNorthWallMesh.position.set(-88.08, 3, -58.995);
  suiteInteriorGroups.get(9)?.add(dinerNorthWallMesh);
  const DINER_KITCHEN_WALL_CZ = -40.597;
  const DINER_KITCHEN_WALL_D = 0.08;
  const DINER_DOOR_CX = -89.76;
  const DINER_DOOR_W = 1.8;
  const DINER_DOOR_H = 3;
  const buildKitchenPartitionPiece = (w, h, cx, cy) => {
    const geo = new THREE.BoxGeometry(w, h, DINER_KITCHEN_WALL_D);
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const nz = norm.getZ(i);
        const wx = cx + pos.getX(i);
        const wy = cy + pos.getY(i);
        if (nz < -0.5) {
          const u = 6 + (-83.16 - wx) / 9.83 * 2;
          const v = wy / 6;
          uv.setXY(i, u, v);
        } else if (nz > 0.5) {
          const u = 2.5 + (wx - -92.99) / 9.83 * 2;
          const v = wy / 6;
          uv.setXY(i, u, v);
        }
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, [
      texturedBlackBasicMat,
      // +X East end against East wall
      texturedBlackBasicMat,
      // -X West end against West wall
      texturedBlackBasicMat,
      // +Y Top against ceiling
      texturedBlackBasicMat,
      // -Y Bottom against floor
      dinerWallMat,
      // +Z South face facing kitchen (360- diner wallpaper)
      dinerWallMat
      // -Z North face facing dining room (360- diner wallpaper)
    ]);
    mesh.name = "DinerKitchenPartitionWall";
    mesh.position.set(cx, cy, DINER_KITCHEN_WALL_CZ);
    suiteInteriorGroups.get(9)?.add(mesh);
    return mesh;
  };
  buildKitchenPartitionPiece(2.19, 5.895, -91.895, 2.9525);
  const DINER_WIN_CX = -86.42;
  const DINER_WIN_W = 2.58;
  const DINER_WIN_Y_BTM = 1.14;
  const DINER_WIN_Y_TOP = 2.35;
  const DINER_WIN_H = DINER_WIN_Y_TOP - DINER_WIN_Y_BTM;
  const DINER_WIN_CY = (DINER_WIN_Y_BTM + DINER_WIN_Y_TOP) / 2;
  const DINER_WIN_BORDER = 0.1;
  const WIN_WALL_OUT_W = DINER_WIN_W + 2 * DINER_WIN_BORDER - 4e-3;
  const WIN_WALL_X_L = DINER_WIN_CX - WIN_WALL_OUT_W / 2;
  const WIN_WALL_X_R = DINER_WIN_CX + WIN_WALL_OUT_W / 2;
  const WIN_WALL_Y_BTM = DINER_WIN_Y_BTM - DINER_WIN_BORDER + 2e-3;
  const WIN_WALL_Y_TOP = DINER_WIN_Y_TOP + DINER_WIN_BORDER - 2e-3;
  const westPierW = WIN_WALL_X_L - -88.72;
  buildKitchenPartitionPiece(westPierW, 5.895, -88.72 + westPierW / 2, 2.9525);
  const eastPierW = -83.16 - WIN_WALL_X_R;
  buildKitchenPartitionPiece(eastPierW, 5.895, WIN_WALL_X_R + eastPierW / 2, 2.9525);
  buildKitchenPartitionPiece(WIN_WALL_OUT_W, WIN_WALL_Y_BTM - 5e-3, DINER_WIN_CX, (5e-3 + WIN_WALL_Y_BTM) / 2);
  buildKitchenPartitionPiece(WIN_WALL_OUT_W, 5.9 - WIN_WALL_Y_TOP, DINER_WIN_CX, (WIN_WALL_Y_TOP + 5.9) / 2);
  const dinerWinCasing = createDoorCasingMesh(
    DINER_WIN_W,
    DINER_WIN_H,
    DINER_WIN_BORDER,
    0.16,
    darkGoldTrimMat,
    5e-3
  );
  dinerWinCasing.name = "DinerKitchenWindowGoldCasing";
  dinerWinCasing.position.set(DINER_WIN_CX, DINER_WIN_Y_BTM, DINER_KITCHEN_WALL_CZ);
  dinerWinCasing.rotation.y = Math.PI / 2;
  suiteInteriorGroups.get(9)?.add(dinerWinCasing);
  const HOT_PLATE_W = DINER_WIN_W + 2 * DINER_WIN_BORDER + 0.02;
  const HOT_PLATE_D = 0.56;
  const HOT_PLATE_H = 0.12;
  const HOT_PLATE_RIM_X = DINER_WIN_BORDER + 0.01;
  const HOT_PLATE_RIM_Z = 0.04;
  const HOT_PLATE_INNER_W = HOT_PLATE_W - 2 * HOT_PLATE_RIM_X;
  const HOT_PLATE_INNER_D = HOT_PLATE_D - 2 * HOT_PLATE_RIM_Z;
  const hotPlateGroup = new THREE.Group();
  hotPlateGroup.name = "DinerHotPlateCountertop";
  hotPlateGroup.position.set(DINER_WIN_CX, DINER_WIN_Y_BTM - HOT_PLATE_H + HOT_PLATE_H / 2, DINER_KITCHEN_WALL_CZ);
  const createCounterRimGeo = (innerW, innerD, borderX, borderZ, depth) => {
    const hw = innerW / 2;
    const hh = innerD / 2;
    const outerW = hw + borderX;
    const outerH = hh + borderZ;
    const zF = depth / 2;
    const zB = -depth / 2;
    const totalW = 2 * outerW;
    const totalH = 2 * outerH;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const pushQuad = (v0, v1, v2, v3, n, uv0, uv1, uv2, uv3) => {
      const base = positions.length / 3;
      positions.push(...v0, ...v1, ...v2, ...v3);
      normals.push(...n, ...n, ...n, ...n);
      uvs.push(...uv0, ...uv1, ...uv2, ...uv3);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };
    pushQuad([-outerW, -outerH, zF], [-hw, -hh, zF], [-hw, hh, zF], [-outerW, outerH, zF], [0, 0, 1], [0, 0], [1, borderZ / 2], [1, (totalH - borderZ) / 2], [0, totalH / 2]);
    pushQuad([-outerW, -outerH, zB], [-outerW, outerH, zB], [-hw, hh, zB], [-hw, -hh, zB], [0, 0, -1], [0, 0], [0, totalH / 2], [1, (totalH - borderZ) / 2], [1, borderZ / 2]);
    pushQuad([-outerW, -outerH, zF], [-outerW, outerH, zF], [-outerW, outerH, zB], [-outerW, -outerH, zB], [-1, 0, 0], [1, 0], [1, totalH / 2], [0, totalH / 2], [0, 0]);
    pushQuad([-hw, -hh, zB], [-hw, hh, zB], [-hw, hh, zF], [-hw, -hh, zF], [1, 0, 0], [0, 0], [0, hh], [1, hh], [1, 0]);
    pushQuad([hw, -hh, zF], [outerW, -outerH, zF], [outerW, outerH, zF], [hw, hh, zF], [0, 0, 1], [1, borderZ / 2], [0, 0], [0, totalH / 2], [1, (totalH - borderZ) / 2]);
    pushQuad([hw, -hh, zB], [hw, hh, zB], [outerW, outerH, zB], [outerW, -outerH, zB], [0, 0, -1], [1, borderZ / 2], [1, (totalH - borderZ) / 2], [0, totalH / 2], [0, 0]);
    pushQuad([outerW, -outerH, zB], [outerW, outerH, zB], [outerW, outerH, zF], [outerW, -outerH, zF], [1, 0, 0], [0, 0], [0, totalH / 2], [1, totalH / 2], [1, 0]);
    pushQuad([hw, -hh, zF], [hw, hh, zF], [hw, hh, zB], [hw, -hh, zB], [-1, 0, 0], [1, 0], [1, hh], [0, hh], [0, 0]);
    pushQuad([-hw, hh, zF], [hw, hh, zF], [outerW, outerH, zF], [-outerW, outerH, zF], [0, 0, 1], [1, borderX / 2], [1, (totalW - borderX) / 2], [0, totalW / 2], [0, 0]);
    pushQuad([-hw, hh, zB], [-outerW, outerH, zB], [outerW, outerH, zB], [hw, hh, zB], [0, 0, -1], [1, borderX / 2], [0, 0], [0, totalW / 2], [1, (totalW - borderX) / 2]);
    pushQuad([-outerW, outerH, zF], [outerW, outerH, zF], [outerW, outerH, zB], [-outerW, outerH, zB], [0, 1, 0], [1, 0], [1, totalW / 2], [0, totalW / 2], [0, 0]);
    pushQuad([-hw, hh, zB], [hw, hh, zB], [hw, hh, zF], [-hw, hh, zF], [0, -1, 0], [0, 0], [0, hw], [1, hw], [1, 0]);
    pushQuad([-outerW, -outerH, zF], [outerW, -outerH, zF], [hw, -hh, zF], [-hw, -hh, zF], [0, 0, 1], [0, 0], [0, totalW / 2], [1, (totalW - borderX) / 2], [1, borderX / 2]);
    pushQuad([-outerW, -outerH, zB], [-hw, -hh, zB], [hw, -hh, zB], [outerW, -outerH, zB], [0, 0, -1], [0, 0], [1, borderX / 2], [1, (totalW - borderX) / 2], [0, totalW / 2]);
    pushQuad([-outerW, -outerH, zB], [outerW, -outerH, zB], [outerW, -outerH, zF], [-outerW, -outerH, zF], [0, -1, 0], [0, 0], [0, totalW / 2], [1, totalW / 2], [1, 0]);
    pushQuad([-hw, -hh, zF], [hw, -hh, zF], [hw, -hh, zB], [-hw, -hh, zB], [0, 1, 0], [1, 0], [1, hw], [0, hw], [0, 0]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  };
  const hotPlateRimGeo = createCounterRimGeo(
    HOT_PLATE_INNER_W,
    HOT_PLATE_INNER_D,
    HOT_PLATE_RIM_X,
    HOT_PLATE_RIM_Z,
    HOT_PLATE_H
  );
  const hotPlateRimMesh = new THREE.Mesh(hotPlateRimGeo, darkGoldTrimMat);
  hotPlateRimMesh.name = "DinerHotPlateGoldRim";
  hotPlateRimMesh.rotation.x = -Math.PI / 2;
  hotPlateGroup.add(hotPlateRimMesh);
  const hotPlateTopGeo = new THREE.BoxGeometry(HOT_PLATE_INNER_W, HOT_PLATE_H - 2e-3, HOT_PLATE_INNER_D);
  const hpPos = hotPlateTopGeo.attributes.position;
  const hpNorm = hotPlateTopGeo.attributes.normal;
  const hpUv = hotPlateTopGeo.attributes.uv;
  if (hpPos && hpNorm && hpUv) {
    for (let i = 0; i < hpPos.count; i++) {
      const px = hpPos.getX(i);
      const pz = hpPos.getZ(i);
      const ny = hpNorm.getY(i);
      if (Math.abs(ny) > 0.5) {
        hpUv.setXY(i, (pz + HOT_PLATE_INNER_D / 2) / 1, (px + HOT_PLATE_INNER_W / 2) / 1);
      } else {
        hpUv.setXY(i, 0.5, 0.5);
      }
    }
    hpUv.needsUpdate = true;
  }
  const hotPlateTopMesh = new THREE.Mesh(hotPlateTopGeo, pebbledLongLeatherMat);
  hotPlateTopMesh.name = "DinerHotPlatePebbledSurface";
  hotPlateTopMesh.position.y = -1e-3;
  hotPlateGroup.add(hotPlateTopMesh);
  suiteInteriorGroups.get(9)?.add(hotPlateGroup);
  buildKitchenPartitionPiece(2.08, 2.755, DINER_DOOR_CX, 4.5175);
  const dinerKitchenDoorCasing = createDoorCasingMesh(
    DINER_DOOR_W,
    DINER_DOOR_H,
    0.14,
    0.16,
    darkGoldTrimMat,
    5e-3
  );
  dinerKitchenDoorCasing.name = "DinerKitchenDoorCasing";
  dinerKitchenDoorCasing.position.set(DINER_DOOR_CX, 0, DINER_KITCHEN_WALL_CZ);
  dinerKitchenDoorCasing.rotation.y = Math.PI / 2;
  suiteInteriorGroups.get(9)?.add(dinerKitchenDoorCasing);
  const dinerSaloonDoorsEast = createSaloonDoors({
    openingW: 2.02,
    prefix: "DinerSaloonDoors_East"
  });
  dinerSaloonDoorsEast.position.set(-85.5, 5e-3, -49.21);
  dinerSaloonDoorsEast.rotation.y = Math.PI / 2;
  suiteInteriorGroups.get(9)?.add(dinerSaloonDoorsEast);
  const saloonEastLeftWing = dinerSaloonDoorsEast.getObjectByName("DinerSaloonDoors_East_Left_Wing");
  const saloonEastRightWing = dinerSaloonDoorsEast.getObjectByName("DinerSaloonDoors_East_Right_Wing");
  let saloonEastSwingAngle = 0;
  let saloonEastSwingVel = 0;
  const dinerSaloonDoorsSouth = createSaloonDoors({
    openingW: 2.02,
    prefix: "DinerSaloonDoors_South"
  });
  dinerSaloonDoorsSouth.position.set(-89.78, 5e-3, -42.98);
  dinerSaloonDoorsSouth.rotation.y = 0;
  suiteInteriorGroups.get(9)?.add(dinerSaloonDoorsSouth);
  const saloonSouthLeftWing = dinerSaloonDoorsSouth.getObjectByName("DinerSaloonDoors_South_Left_Wing");
  const saloonSouthRightWing = dinerSaloonDoorsSouth.getObjectByName("DinerSaloonDoors_South_Right_Wing");
  let saloonSouthSwingAngle = 0;
  let saloonSouthSwingVel = 0;
  const dinerWestExtGeo = new THREE.PlaneGeometry(1, 6);
  applyDinerWestWallUvs(dinerWestExtGeo, -58.5);
  const dinerWestExt = new THREE.Mesh(dinerWestExtGeo, dinerWallMat);
  dinerWestExt.rotation.y = Math.PI / 2;
  dinerWestExt.position.set(-92.99, 3, -58.5);
  suiteInteriorGroups.get(9)?.add(dinerWestExt);
  const dinerEastExtGeo = new THREE.PlaneGeometry(1, 6);
  applyDinerEastWallUvs(dinerEastExtGeo, -58.5);
  const dinerEastExt = new THREE.Mesh(dinerEastExtGeo, dinerWallMat);
  dinerEastExt.rotation.y = -Math.PI / 2;
  dinerEastExt.position.set(-83.16, 3, -58.5);
  suiteInteriorGroups.get(9)?.add(dinerEastExt);
  const s4eShape = new THREE.Shape();
  s4eShape.moveTo(-5, 0);
  s4eShape.lineTo(5, 0);
  s4eShape.lineTo(5, 12);
  s4eShape.lineTo(-5, 12);
  s4eShape.lineTo(-5, 0);
  const win73Hole = new THREE.Path();
  win73Hole.moveTo(-1.062, 1.798);
  win73Hole.lineTo(1.062, 1.798);
  win73Hole.lineTo(1.062, 3.852);
  win73Hole.lineTo(-1.062, 3.852);
  win73Hole.lineTo(-1.062, 1.798);
  s4eShape.holes.push(win73Hole);
  const win76Hole = new THREE.Path();
  win76Hole.moveTo(-1.062, 7.798);
  win76Hole.lineTo(1.062, 7.798);
  win76Hole.lineTo(1.062, 9.852);
  win76Hole.lineTo(-1.062, 9.852);
  win76Hole.lineTo(-1.062, 7.798);
  s4eShape.holes.push(win76Hole);
  const s4eBrickGeo = new THREE.ShapeGeometry(s4eShape);
  const s4ebPos = s4eBrickGeo.attributes.position;
  const s4ebUv = s4eBrickGeo.attributes.uv;
  if (s4ebPos && s4ebUv) {
    for (let i = 0; i < s4ebPos.count; i++) {
      const wz = -75 - s4ebPos.getX(i);
      const wy = s4ebPos.getY(i);
      s4ebUv.setXY(i, (wz + 80) / 12, wy / 12);
    }
    s4ebUv.needsUpdate = true;
  }
  const s4eBrick = new THREE.Mesh(s4eBrickGeo, sharedMaterials.ext12mBrickMat);
  s4eBrick.position.set(-53, 0, -75);
  s4eBrick.rotation.y = Math.PI / 2;
  boutiqueGroup.add(s4eBrick);
  [false, true].forEach((isL2) => {
    const yBase = isL2 ? 6 : 0;
    const s4eIntShape = new THREE.Shape();
    s4eIntShape.moveTo(-5, 0);
    s4eIntShape.lineTo(5, 0);
    s4eIntShape.lineTo(5, 6);
    s4eIntShape.lineTo(-5, 6);
    s4eIntShape.lineTo(-5, 0);
    const intHole = new THREE.Path();
    intHole.moveTo(-1.062, 1.798);
    intHole.lineTo(1.062, 1.798);
    intHole.lineTo(1.062, 3.852);
    intHole.lineTo(-1.062, 3.852);
    intHole.lineTo(-1.062, 1.798);
    s4eIntShape.holes.push(intHole);
    const roomEastId = isL2 ? 8 : 4;
    const eGeo = new THREE.ShapeGeometry(s4eIntShape);
    const pos = eGeo.attributes.position;
    const uv = eGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const u = roomEastId === 4 ? 4 + (pos.getX(i) + 5) / 10 * 2 : (pos.getX(i) + 5) / 10 * 2;
        const v = pos.getY(i) / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
    const eMat = roomEastId === 4 ? room4WallMat : hotelWallMat;
    const eMesh = new THREE.Mesh(eGeo, eMat);
    eMesh.rotation.y = -Math.PI / 2;
    eMesh.position.set(-53.01, yBase, -75);
    if (roomEastId === 4) {
      room4OldEastWall = eMesh;
    }
    suiteInteriorGroups.get(roomEastId)?.add(eMesh);
  });
  [false, true].forEach((isL2) => {
    const yCenter = isL2 ? 9 : 3;
    const dividerXPositions = [-83, -73, -63];
    dividerXPositions.forEach((divX) => {
      const isBoundary = divX === -83;
      const eastFaceX = isBoundary ? -83.16 : divX - 5e-3;
      const westFaceX = isBoundary ? -82.995 : divX + 5e-3;
      const westLength = isBoundary ? 9.84 : 10;
      const westCenterZ = isBoundary ? -75.08 : -75;
      if (!isL2 && isBoundary) {
        const bathEastGeo = new THREE.PlaneGeometry(4.52, 6);
        const bathEastMesh = new THREE.Mesh(bathEastGeo, pebbledLongLeatherMat);
        bathEastMesh.name = "WomensRestroom_EastWall_Pebble";
        bathEastMesh.rotation.y = -Math.PI / 2;
        bathEastMesh.position.set(-83.16, 3, -77.74);
        suiteInteriorGroups.get(1)?.add(bathEastMesh);
      } else {
        const divEastGeo = new THREE.PlaneGeometry(10, 6);
        const isRoom3East = !isL2 && divX === -63;
        if (isRoom3East) {
          const pos = divEastGeo.attributes.position;
          const uv = divEastGeo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const u = (pos.getX(i) + 5) / 10;
              const v = (pos.getY(i) + 3) / 6;
              uv.setXY(i, u, v);
            }
            uv.needsUpdate = true;
          }
        } else if (isL2 && divX === -83) {
          const pos = divEastGeo.attributes.position;
          const uv = divEastGeo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const wz = -75 - pos.getX(i);
              const wy = yCenter + pos.getY(i);
              uv.setXY(i, (wz + 80) / 12, wy / 12);
            }
            uv.needsUpdate = true;
          }
        } else {
          applySuiteInteriorWallUvs(divEastGeo, 10);
        }
        const leftRoomId = isL2 ? divX === -83 ? 5 : divX === -73 ? 6 : 7 : divX === -73 ? 2 : 3;
        const divEastMat = isL2 && divX === -83 ? catwalkBrickMat : isRoom3East ? room3WallMat : leftRoomId === 6 ? room74WallMat : leftRoomId === 7 ? room75WallMat : hotelWallMat;
        const divEastMesh = new THREE.Mesh(divEastGeo, divEastMat);
        divEastMesh.rotation.y = -Math.PI / 2;
        divEastMesh.position.set(eastFaceX, yCenter, -75);
        if (isRoom3East) {
          divEastMesh.name = "Room3_EastWall";
          suiteInteriorGroups.get(3).userData.r3EastWallMesh = divEastMesh;
        }
        suiteInteriorGroups.get(leftRoomId)?.add(divEastMesh);
      }
      const rightRoomId = isL2 ? divX === -83 ? 6 : divX === -73 ? 7 : 8 : divX === -83 ? 2 : divX === -73 ? 3 : 4;
      const divWestGeo = new THREE.PlaneGeometry(westLength, 6);
      if (rightRoomId === 3) {
        const pos = divWestGeo.attributes.position;
        const uv = divWestGeo.attributes.uv;
        if (pos && uv) {
          for (let i = 0; i < pos.count; i++) {
            const u = (pos.getX(i) + westLength / 2) / westLength;
            const v = (pos.getY(i) + 3) / 6;
            uv.setXY(i, u, v);
          }
          uv.needsUpdate = true;
        }
      } else if (rightRoomId === 4) {
        const pos = divWestGeo.attributes.position;
        const uv = divWestGeo.attributes.uv;
        if (pos && uv) {
          for (let i = 0; i < pos.count; i++) {
            const u = 0 + (pos.getX(i) + westLength / 2) / westLength * 2;
            const v = (pos.getY(i) + 3) / 6;
            uv.setXY(i, u, v);
          }
          uv.needsUpdate = true;
        }
      } else {
        applySuiteInteriorWallUvs(divWestGeo, westLength);
      }
      const divWestMat = rightRoomId === 3 ? room3WallMat : rightRoomId === 4 ? room4WallMat : rightRoomId === 6 ? room74WallMat : rightRoomId === 7 ? room75WallMat : hotelWallMat;
      const divWestMesh = new THREE.Mesh(divWestGeo, divWestMat);
      divWestMesh.rotation.y = Math.PI / 2;
      divWestMesh.position.set(westFaceX, yCenter, westCenterZ);
      if (rightRoomId === 3) {
        divWestMesh.name = "Room3_WestWall";
        suiteInteriorGroups.get(3).userData.r3WestWallMesh = divWestMesh;
      }
      if (rightRoomId === 4) {
        room4OldWestWall = divWestMesh;
      }
      suiteInteriorGroups.get(rightRoomId)?.add(divWestMesh);
    });
  });
  [false, true].forEach((isL2) => {
    const yCenter = isL2 ? 9 : 3;
    const doorId9 = isL2 ? 13 : 9;
    const s5SouthGeo = new THREE.PlaneGeometry(9.84, 6);
    if (isL2) {
      const pos = s5SouthGeo.attributes.position;
      const uv = s5SouthGeo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const wx = -88.08 - pos.getX(i);
          const wy = 9 + pos.getY(i);
          uv.setXY(i, (wx + 93) / 12, wy / 12);
        }
        uv.needsUpdate = true;
      }
    } else {
      const pos = s5SouthGeo.attributes.position;
      const uv = s5SouthGeo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const lx = pos.getX(i);
          const ly = pos.getY(i);
          const u = (lx + 4.92) / 9.84 * 2;
          const v = (ly + 3) / 6;
          uv.setXY(i, u, v);
        }
        uv.needsUpdate = true;
      }
    }
    const s5SouthMat = isL2 ? l2InsideBrickMat : dinerWallMat;
    const s5South = new THREE.Mesh(s5SouthGeo, s5SouthMat);
    s5South.rotation.y = Math.PI;
    s5South.position.set(-88.08, yCenter, -38.12);
    suiteInteriorGroups.get(doorId9)?.add(s5South);
    const mirroredSuiteXs = [
      { cx: -78, id: isL2 ? 14 : 10 },
      { cx: -68, id: isL2 ? 15 : 11 },
      { cx: -58, id: isL2 ? 16 : 12 }
      // South Room 73 & 76!
    ];
    mirroredSuiteXs.forEach(({ cx, id }) => {
      if (cx === -58) {
        const sShape = new THREE.Shape();
        sShape.moveTo(-5, -3);
        sShape.lineTo(5, -3);
        sShape.lineTo(5, 3);
        sShape.lineTo(-5, 3);
        sShape.lineTo(-5, -3);
        const winHole = new THREE.Path();
        winHole.moveTo(-1.062, -1.202);
        winHole.lineTo(1.062, -1.202);
        winHole.lineTo(1.062, 0.852);
        winHole.lineTo(-1.062, 0.852);
        winHole.lineTo(-1.062, -1.202);
        sShape.holes.push(winHole);
        const sGeo = new THREE.ShapeGeometry(sShape);
        if (id === 12) {
          const pos = sGeo.attributes.position;
          const uv = sGeo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const u = 4 + (pos.getX(i) + 5) / 10 * 2;
              const v = (pos.getY(i) + 3) / 6;
              uv.setXY(i, u, v);
            }
            uv.needsUpdate = true;
          }
        } else {
          applySuiteInteriorWallUvs(sGeo, 10);
        }
        const sMesh = new THREE.Mesh(sGeo, id === 12 ? funkyFindsWallMat : hotelWallMat);
        sMesh.rotation.y = Math.PI;
        sMesh.position.set(cx, yCenter, id === 12 ? -38.035 : -38);
        if (id === 12) sMesh.renderOrder = 2;
        suiteInteriorGroups.get(id)?.add(sMesh);
      } else {
        const sGeo = new THREE.PlaneGeometry(10, 6);
        applySuiteInteriorWallUvs(sGeo, 10);
        const sMat = id === 11 ? arcadeWallMat : id === 10 ? room10WallMat : hotelWallMat;
        const sMesh = new THREE.Mesh(sGeo, sMat);
        sMesh.rotation.y = Math.PI;
        sMesh.position.set(cx, yCenter, -38);
        suiteInteriorGroups.get(id)?.add(sMesh);
      }
    });
  });
  const s5wGeo = new THREE.PlaneGeometry(17.363, 6);
  applyDinerWestWallUvs(s5wGeo, -49.3185);
  const s5wMesh = new THREE.Mesh(s5wGeo, dinerWallMat);
  s5wMesh.rotation.y = Math.PI / 2;
  s5wMesh.position.set(-92.99, 3, -49.3185);
  suiteInteriorGroups.get(9)?.add(s5wMesh);
  const s5wKitchenGeo = new THREE.PlaneGeometry(2.437, 6);
  {
    const pos = s5wKitchenGeo.attributes.position;
    const uv = s5wKitchenGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = -39.3385 - pos.getX(i);
        const wy = 3 + pos.getY(i);
        const u = 2 + (-38.12 - wz) / 2.437 * 0.5;
        const v = wy / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  }
  const s5wKitchenMesh = new THREE.Mesh(s5wKitchenGeo, dinerWallMat);
  s5wKitchenMesh.name = "DinerKitchen_WestWall";
  s5wKitchenMesh.rotation.y = Math.PI / 2;
  s5wKitchenMesh.position.set(-92.99, 3, -39.3385);
  suiteInteriorGroups.get(9)?.add(s5wKitchenMesh);
  let scenicWindow;
  let dinerWindowDisposed = false;
  let dinerWindowNight = false;
  void (async () => {
    const url = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/scenic-window/scenic-window.json?t=" + Date.now();
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error("Scenic window manifest HTTP " + response.status);
    const { moduleUrl } = await response.json();
    const { default: createScenicWindow } = await import(
      /* @vite-ignore */
      moduleUrl
    );
    if (dinerWindowDisposed) return;
    const windowGroup = createScenicWindow({ scale: 1, isNight: dinerWindowNight, darkGoldTrimMat: scenicTrim.darkGoldTrimMat, pebbledLongLeatherTexUrl: scenicTrim.pebbledLongLeatherTexUrl });
    windowGroup.position.set(-92.9, 1.45, -51.18);
    windowGroup.rotation.y = Math.PI / 2;
    suiteInteriorGroups.get(9)?.add(windowGroup);
    scenicWindow = windowGroup;
  })().catch((error) => console.error("Diner scenic window failed to load", error));
  const s8eShape = new THREE.Shape();
  s8eShape.moveTo(-5, 0);
  s8eShape.lineTo(5, 0);
  s8eShape.lineTo(5, 12);
  s8eShape.lineTo(-5, 12);
  s8eShape.lineTo(-5, 0);
  const win108Hole = new THREE.Path();
  win108Hole.moveTo(-1.062, 1.798);
  win108Hole.lineTo(1.062, 1.798);
  win108Hole.lineTo(1.062, 3.852);
  win108Hole.lineTo(-1.062, 3.852);
  win108Hole.lineTo(-1.062, 1.798);
  s8eShape.holes.push(win108Hole);
  const win208Hole = new THREE.Path();
  win208Hole.moveTo(-1.062, 7.798);
  win208Hole.lineTo(1.062, 7.798);
  win208Hole.lineTo(1.062, 9.852);
  win208Hole.lineTo(-1.062, 9.852);
  win208Hole.lineTo(-1.062, 7.798);
  s8eShape.holes.push(win208Hole);
  const s8eBrickGeo = new THREE.ShapeGeometry(s8eShape);
  const s8ebPos = s8eBrickGeo.attributes.position;
  const s8ebUv = s8eBrickGeo.attributes.uv;
  if (s8ebPos && s8ebUv) {
    for (let i = 0; i < s8ebPos.count; i++) {
      const wz = -43 - s8ebPos.getX(i);
      const wy = s8ebPos.getY(i);
      s8ebUv.setXY(i, (wz + 80) / 12, wy / 12);
    }
    s8ebUv.needsUpdate = true;
  }
  const s8eBrick = new THREE.Mesh(s8eBrickGeo, sharedMaterials.ext12mBrickMat);
  s8eBrick.position.set(-53, 0, -43);
  s8eBrick.rotation.y = Math.PI / 2;
  boutiqueGroup.add(s8eBrick);
  [false, true].forEach((isL2) => {
    const yBase = isL2 ? 6 : 0;
    const s8eIntShape = new THREE.Shape();
    s8eIntShape.moveTo(-5, 0);
    s8eIntShape.lineTo(5, 0);
    s8eIntShape.lineTo(5, 6);
    s8eIntShape.lineTo(-5, 6);
    s8eIntShape.lineTo(-5, 0);
    const intHole = new THREE.Path();
    intHole.moveTo(-1.062, 1.798);
    intHole.lineTo(1.062, 1.798);
    intHole.lineTo(1.062, 3.852);
    intHole.lineTo(-1.062, 3.852);
    intHole.lineTo(-1.062, 1.798);
    s8eIntShape.holes.push(intHole);
    const mRoomEastId = isL2 ? 16 : 12;
    const eGeo = new THREE.ShapeGeometry(s8eIntShape);
    const pos = eGeo.attributes.position;
    const uv = eGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const u = mRoomEastId === 12 ? 2 + (5 - pos.getX(i)) / 10 * 2 : (pos.getX(i) + 5) / 10 * 2;
        const v = pos.getY(i) / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
    const eMesh = new THREE.Mesh(eGeo, mRoomEastId === 12 ? funkyFindsWallMat : hotelWallMat);
    eMesh.rotation.y = -Math.PI / 2;
    eMesh.position.set(mRoomEastId === 12 ? -53.035 : -53.01, yBase, -43);
    if (mRoomEastId === 12) eMesh.renderOrder = 2;
    suiteInteriorGroups.get(mRoomEastId)?.add(eMesh);
  });
  [false, true].forEach((isL2) => {
    const yCenter = isL2 ? 9 : 3;
    const dividerXPositions = [-83, -73, -63];
    dividerXPositions.forEach((divX) => {
      const isBoundary = divX === -83;
      const eastFaceX = isBoundary ? -83.16 : divX - 5e-3;
      const westFaceX = isBoundary ? -82.995 : divX + 5e-3;
      const westLength = isBoundary ? 9.84 : 10;
      const westCenterZ = isBoundary ? -42.92 : -43;
      const leftRoomId = isL2 ? divX === -83 ? 13 : divX === -73 ? 14 : 15 : divX === -83 ? 9 : divX === -73 ? 10 : 11;
      if (!isL2 && divX === -83) {
        const dinerEastDiningGeo = new THREE.PlaneGeometry(7.363, 6);
        applyDinerEastWallUvs(dinerEastDiningGeo, -44.3185);
        const dinerEastDiningMesh = new THREE.Mesh(dinerEastDiningGeo, dinerWallMat);
        dinerEastDiningMesh.rotation.y = -Math.PI / 2;
        dinerEastDiningMesh.position.set(eastFaceX, yCenter, -44.3185);
        suiteInteriorGroups.get(9)?.add(dinerEastDiningMesh);
        const dinerEastKitchenGeo = new THREE.PlaneGeometry(2.437, 6);
        {
          const pos = dinerEastKitchenGeo.attributes.position;
          const uv = dinerEastKitchenGeo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const wz = -39.3385 + pos.getX(i);
              const wy = yCenter + pos.getY(i);
              const u = 4.5 + (wz - -40.557) / 2.437 * 0.5;
              const v = wy / 6;
              uv.setXY(i, u, v);
            }
            uv.needsUpdate = true;
          }
        }
        const dinerEastKitchenMesh = new THREE.Mesh(dinerEastKitchenGeo, dinerWallMat);
        dinerEastKitchenMesh.name = "DinerKitchen_EastWall";
        dinerEastKitchenMesh.rotation.y = -Math.PI / 2;
        dinerEastKitchenMesh.position.set(eastFaceX, yCenter, -39.3385);
        suiteInteriorGroups.get(9)?.add(dinerEastKitchenMesh);
      } else {
        const divEastGeo = new THREE.PlaneGeometry(10, 6);
        if (isL2 && divX === -83) {
          const pos = divEastGeo.attributes.position;
          const uv = divEastGeo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const wz = -43 - pos.getX(i);
              const wy = yCenter + pos.getY(i);
              uv.setXY(i, (wz + 80) / 12, wy / 12);
            }
            uv.needsUpdate = true;
          }
        } else {
          applySuiteInteriorWallUvs(divEastGeo, 10);
        }
        const isArcadeEast = !isL2 && divX === -63;
        const divEastMat = isL2 && divX === -83 ? catwalkBrickMat : isArcadeEast ? arcadeWallMat : leftRoomId === 10 ? room10WallMat : hotelWallMat;
        if (leftRoomId === 10) {
          const positions = divEastGeo.attributes.position;
          const uv = divEastGeo.attributes.uv;
          const visibleNorthZ = -47.84;
          const visibleSouthZ = -38;
          const northCornerU = (eastFaceX + 83) / 5;
          const southCornerU = 4 + (-73 - eastFaceX) / 5;
          for (let i = 0; i < positions.count; i++) {
            const worldZ = -43 + positions.getX(i);
            const along = (worldZ - visibleNorthZ) / (visibleSouthZ - visibleNorthZ);
            uv.setXY(i, northCornerU + along * (southCornerU - northCornerU), (positions.getY(i) + 3) / 6);
          }
          uv.needsUpdate = true;
        }
        const divEastMesh = new THREE.Mesh(divEastGeo, divEastMat);
        divEastMesh.rotation.y = -Math.PI / 2;
        divEastMesh.position.set(eastFaceX, yCenter, -43);
        suiteInteriorGroups.get(leftRoomId)?.add(divEastMesh);
      }
      const rightRoomId = isL2 ? divX === -83 ? 14 : divX === -73 ? 15 : 16 : divX === -83 ? 10 : divX === -73 ? 11 : 12;
      const divWestGeo = new THREE.PlaneGeometry(westLength, 6);
      if (rightRoomId === 12) {
        const pos = divWestGeo.attributes.position;
        const uv = divWestGeo.attributes.uv;
        if (pos && uv) {
          for (let i = 0; i < pos.count; i++) {
            const u = 6 + (5 - pos.getX(i)) / 10 * 2;
            const v = (pos.getY(i) + 3) / 6;
            uv.setXY(i, u, v);
          }
          uv.needsUpdate = true;
        }
      } else if (rightRoomId === 10) {
        const pos = divWestGeo.attributes.position;
        const uv = divWestGeo.attributes.uv;
        if (pos && uv) {
          for (let i = 0; i < pos.count; i++) {
            const u = (pos.getX(i) + westLength / 2) / westLength * 2;
            const v = (pos.getY(i) + 3) / 6;
            uv.setXY(i, u, v);
          }
          uv.needsUpdate = true;
        }
      } else {
        applySuiteInteriorWallUvs(divWestGeo, westLength);
      }
      const rightMat = rightRoomId === 12 ? funkyFindsWallMat : rightRoomId === 11 ? arcadeWallMat : rightRoomId === 10 ? room10WallMat : hotelWallMat;
      const divWestMesh = new THREE.Mesh(divWestGeo, rightMat);
      divWestMesh.rotation.y = Math.PI / 2;
      divWestMesh.position.set(westFaceX, yCenter, westCenterZ);
      suiteInteriorGroups.get(rightRoomId)?.add(divWestMesh);
    });
  });
  const OPENING_W = 4;
  const OPENING_H = 4;
  const leafW = OPENING_W / 2;
  const leafH = OPENING_H;
  const leafThick = 0.035;
  const WALL_THICKNESS = 0.16;
  const CASING_PROUD = 0.04;
  const CASING_DEPTH = WALL_THICKNESS + 2 * CASING_PROUD;
  const CASING_Z = -WALL_THICKNESS / 2;
  const POCKET_Z = -0.08;
  const buildSuite76ThickDoorLeaf = (isLeft, doorFaceMat = suite76DoorMat, doorBackFaceMat = doorFaceMat) => {
    const leafGeo = new THREE.BoxGeometry(leafW, leafH, leafThick);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const px = lPos.getX(i);
        const py = lPos.getY(i);
        const nz = lNorm.getZ(i);
        if (nz > 0.5) {
          const normX = (px + leafW / 2) / leafW;
          const u = isLeft ? normX * 0.5 : 0.5 + normX * 0.5;
          const v = (py + leafH / 2) / leafH;
          lUv.setXY(i, u, v);
        } else if (nz < -0.5) {
          const normX = (px + leafW / 2) / leafW;
          const u = isLeft ? 1 - normX * 0.5 : (1 - normX) * 0.5;
          const v = (py + leafH / 2) / leafH;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      darkGoldTrimMat,
      // +X edge
      darkGoldTrimMat,
      // -X edge
      darkGoldTrimMat,
      // +Y top edge
      darkGoldTrimMat,
      // -Y bottom edge
      doorFaceMat,
      // +Z front door face
      doorBackFaceMat
      // -Z back door face
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafMesh.userData = { isSuiteDoor: true };
    return leafMesh;
  };
  const doorControllers = [];
  const casingAndBezelGeos = [];
  const thresholdGeos = [];
  let room10InteriorCasingGeo = null;
  const createSuite76DoorEnsemble = (id, roomNum, doorX, doorY, doorZ, facingDir, customDoorMat, customBackDoorMat) => {
    const activeDoorMat = customDoorMat || suite76DoorMat;
    const activeBackDoorMat = customBackDoorMat || activeDoorMat;
    const ensembleGroup = new THREE.Group();
    ensembleGroup.position.set(doorX, doorY, doorZ);
    if (facingDir === "E") {
      ensembleGroup.rotation.y = Math.PI / 2;
    } else if (facingDir === "N") {
      ensembleGroup.rotation.y = Math.PI;
    }
    const ensembleMatrix = new THREE.Matrix4();
    const rotEuler = new THREE.Euler(0, facingDir === "E" ? Math.PI / 2 : facingDir === "N" ? Math.PI : 0, 0);
    ensembleMatrix.makeRotationFromEuler(rotEuler);
    ensembleMatrix.setPosition(doorX, doorY, doorZ);
    const casingDropBottom = 0;
    if (id === 10) {
      const halfDepth = CASING_DEPTH / 2;
      const cExtGeo = createDoorCasingGeometry(OPENING_W, OPENING_H, 0.14, halfDepth, casingDropBottom);
      cExtGeo.rotateY(-Math.PI / 2);
      cExtGeo.translate(0, 0, CASING_Z + halfDepth / 2);
      cExtGeo.applyMatrix4(ensembleMatrix);
      casingAndBezelGeos.push(cExtGeo);
      const cIntGeo = createDoorCasingGeometry(OPENING_W, OPENING_H, 0.14, halfDepth, casingDropBottom);
      cIntGeo.rotateY(-Math.PI / 2);
      cIntGeo.translate(0, 0, CASING_Z - halfDepth / 2);
      cIntGeo.applyMatrix4(ensembleMatrix);
      room10InteriorCasingGeo = cIntGeo;
    } else {
      const cGeo = createDoorCasingGeometry(OPENING_W, OPENING_H, 0.14, CASING_DEPTH, casingDropBottom);
      cGeo.rotateY(-Math.PI / 2);
      cGeo.translate(0, 0, CASING_Z);
      cGeo.applyMatrix4(ensembleMatrix);
      casingAndBezelGeos.push(cGeo);
    }
    const threshW = OPENING_W + 0.3;
    const threshD = 0.2;
    const threshGeo = new THREE.PlaneGeometry(threshW, threshD);
    const tPos = threshGeo.attributes.position;
    const tUv = threshGeo.attributes.uv;
    if (tPos && tUv) {
      for (let i = 0; i < tPos.count; i++) {
        const lx = tPos.getX(i);
        const ly = tPos.getY(i);
        const ensX = lx;
        const ensZ = -ly + CASING_Z;
        let wx = doorX;
        let wz = doorZ;
        if (facingDir === "S") {
          wx += ensX;
          wz += ensZ;
        } else if (facingDir === "E") {
          wx += ensZ;
          wz -= ensX;
        } else if (facingDir === "N") {
          wx -= ensX;
          wz -= ensZ;
        }
        tUv.setXY(i, (wx + 93) / 7.5, (wz + 38) / 7.5);
      }
      tUv.needsUpdate = true;
    }
    const threshLocalY = 46e-4;
    threshGeo.rotateX(-Math.PI / 2);
    threshGeo.translate(0, threshLocalY, CASING_Z);
    threshGeo.applyMatrix4(ensembleMatrix);
    if (id !== 3) {
      thresholdGeos.push(threshGeo);
    }
    const meshL = buildSuite76ThickDoorLeaf(true, activeDoorMat, activeBackDoorMat);
    meshL.position.set(-leafW / 2, leafH / 2, POCKET_Z);
    meshL.userData = { isSuiteDoor: true, doorId: id };
    ensembleGroup.add(meshL);
    const meshR = buildSuite76ThickDoorLeaf(false, activeDoorMat, activeBackDoorMat);
    meshR.position.set(leafW / 2, leafH / 2, POCKET_Z);
    meshR.userData = { isSuiteDoor: true, doorId: id };
    ensembleGroup.add(meshR);
    if (roomNum) {
      const isOccupied = roomNum === "76" || roomNum === "72";
      const plaqueGroup = new THREE.Group();
      const PLAQUE_W = 0.76;
      const PLAQUE_H = 0.38;
      const PLAQUE_D = 0.035;
      const plateGeo = new THREE.BoxGeometry(PLAQUE_W, PLAQUE_H, PLAQUE_D);
      const plateMesh = new THREE.Mesh(plateGeo, [
        darkGoldTrimMat,
        darkGoldTrimMat,
        darkGoldTrimMat,
        darkGoldTrimMat,
        getRoomPlaqueMat(roomNum, isOccupied),
        // +Z front face
        darkGoldTrimMat
      ]);
      plateMesh.userData = { isSuitePlaque: true, doorId: id };
      plaqueGroup.add(plateMesh);
      const BEZEL_W = 0.032;
      const BEZEL_D = 0.042;
      const totalW = PLAQUE_W + 2 * BEZEL_W;
      const plaqueLocalMatrix = new THREE.Matrix4();
      plaqueLocalMatrix.setPosition(OPENING_W / 2 + 0.58, 2, 0.015);
      const combinedPlaqueMatrix = ensembleMatrix.clone().multiply(plaqueLocalMatrix);
      const topBezelGeo = new THREE.BoxGeometry(totalW, BEZEL_W, BEZEL_D);
      topBezelGeo.translate(0, PLAQUE_H / 2 + BEZEL_W / 2, 5e-3);
      topBezelGeo.applyMatrix4(combinedPlaqueMatrix);
      casingAndBezelGeos.push(topBezelGeo);
      const btmBezelGeo = new THREE.BoxGeometry(totalW, BEZEL_W, BEZEL_D);
      btmBezelGeo.translate(0, -PLAQUE_H / 2 - BEZEL_W / 2, 5e-3);
      btmBezelGeo.applyMatrix4(combinedPlaqueMatrix);
      casingAndBezelGeos.push(btmBezelGeo);
      const lBezelGeo = new THREE.BoxGeometry(BEZEL_W, PLAQUE_H, BEZEL_D);
      lBezelGeo.translate(-PLAQUE_W / 2 - BEZEL_W / 2, 0, 5e-3);
      lBezelGeo.applyMatrix4(combinedPlaqueMatrix);
      casingAndBezelGeos.push(lBezelGeo);
      const rBezelGeo = new THREE.BoxGeometry(BEZEL_W, PLAQUE_H, BEZEL_D);
      rBezelGeo.translate(PLAQUE_W / 2 + BEZEL_W / 2, 0, 5e-3);
      rBezelGeo.applyMatrix4(combinedPlaqueMatrix);
      casingAndBezelGeos.push(rBezelGeo);
      plaqueGroup.position.set(OPENING_W / 2 + 0.58, 2, 0.015);
      plaqueGroup.userData = { isSuitePlaque: true, doorId: id };
      ensembleGroup.add(plaqueGroup);
    }
    const doorClickHitbox = new THREE.Mesh(
      new THREE.BoxGeometry(OPENING_W, OPENING_H, WALL_THICKNESS + 0.2),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    doorClickHitbox.position.set(0, OPENING_H / 2, -WALL_THICKNESS / 2);
    doorClickHitbox.userData = { isSuiteDoor: true, doorId: id };
    ensembleGroup.add(doorClickHitbox);
    boutiqueGroup.add(ensembleGroup);
    doorControllers.push({
      id,
      doorX,
      doorY,
      doorZ,
      facingDir,
      leafL: meshL,
      leafR: meshR,
      isOpen: false,
      targetOffset: 0,
      openTimer: 0
    });
  };
  createSuite76DoorEnsemble(1, "", -83, 0, -65, "E", hotelLobbyDoorMat);
  createSuite76DoorEnsemble(2, "", -78, 0, -70, "S", reggysRobotsDoorMat);
  createSuite76DoorEnsemble(3, "", -68, 0, -70, "S", delyriaDelightsDoorMat);
  createSuite76DoorEnsemble(4, "", -58, 0, -70, "S", shaggyShearsDoorMat);
  createSuite76DoorEnsemble(5, "", -83, 6, -59, "E", suite76DoorMat);
  createSuite76DoorEnsemble(6, "74", -78, 6, -70, "S");
  createSuite76DoorEnsemble(7, "75", -68, 6, -70, "S");
  createSuite76DoorEnsemble(8, "76", -58, 6, -70, "S");
  createSuite76DoorEnsemble(9, "", -83, 0, -53, "E", dinerDoorMat, dinerInnerDoorMat);
  createSuite76DoorEnsemble(10, "", -78, 0, -48, "N", plushiePalaceDoorMat, plushiePalaceInsideDoorMat);
  createSuite76DoorEnsemble(11, "", -68, 0, -48, "N", arcadeDoorMat);
  createSuite76DoorEnsemble(12, "", -58, 0, -48, "N", funkyFindsDoorMat);
  createSuite76DoorEnsemble(14, "73", -78, 6, -48, "N");
  createSuite76DoorEnsemble(15, "72", -68, 6, -48, "N");
  createSuite76DoorEnsemble(16, "71", -58, 6, -48, "N");
  const mergedCasingsAndBezelsGeo = mergeBufferGeos(casingAndBezelGeos);
  const unifiedCasingsAndBezelsMesh = new THREE.Mesh(mergedCasingsAndBezelsGeo, darkGoldTrimMat);
  unifiedCasingsAndBezelsMesh.name = "UnifiedSunset76CasingsAndBezels";
  boutiqueGroup.add(unifiedCasingsAndBezelsMesh);
  const mergedThresholdsGeo = mergeBufferGeos(thresholdGeos);
  const unifiedThresholdsMesh = new THREE.Mesh(mergedThresholdsGeo, herringboneAlleyMat);
  unifiedThresholdsMesh.name = "UnifiedSunset76Thresholds";
  boutiqueGroup.add(unifiedThresholdsMesh);
  const FLANK_W = 3;
  const SPANDREL_H = 2;
  const SPANDREL_MID_Y = 5;
  const SPANDREL_ROOF_Y = 11;
  const INT_WALL_Z_OFFSET = -0.16;
  const doorExtBrickGeos = [];
  const southBays = [
    { doorX: -78, xMin: -83 },
    { doorX: -68, xMin: -73 },
    { doorX: -58, xMin: -63 }
  ];
  southBays.forEach(({ doorX, xMin }) => {
    const applySouthBrickUvs = (geo, centerX, centerY) => {
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const wx = centerX + pos.getX(i);
          const wy = centerY + pos.getY(i);
          uv.setXY(i, (wx + 93) / 12, wy / 12);
        }
        uv.needsUpdate = true;
      }
    };
    const extWFlankGeo = new THREE.PlaneGeometry(FLANK_W, 12);
    applySouthBrickUvs(extWFlankGeo, doorX - 3.5, 6);
    extWFlankGeo.translate(doorX - 3.5, 6, -70);
    doorExtBrickGeos.push(extWFlankGeo);
    const extEFlankGeo = new THREE.PlaneGeometry(FLANK_W, 12);
    applySouthBrickUvs(extEFlankGeo, doorX + 3.5, 6);
    extEFlankGeo.translate(doorX + 3.5, 6, -70);
    doorExtBrickGeos.push(extEFlankGeo);
    const extMidSpandrelGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
    applySouthBrickUvs(extMidSpandrelGeo, doorX, SPANDREL_MID_Y);
    extMidSpandrelGeo.translate(doorX, SPANDREL_MID_Y, -70);
    doorExtBrickGeos.push(extMidSpandrelGeo);
    const extRoofSpandrelGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
    applySouthBrickUvs(extRoofSpandrelGeo, doorX, SPANDREL_ROOF_Y);
    extRoofSpandrelGeo.translate(doorX, SPANDREL_ROOF_Y, -70);
    doorExtBrickGeos.push(extRoofSpandrelGeo);
    const applyContinuousRoomWallUvs = (geo, centerX, centerY, yBase) => {
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const wx = centerX + pos.getX(i);
          const wy = centerY + pos.getY(i);
          const u = (wx - xMin) / 10 * 2;
          const v = (wy - yBase) / 6;
          uv.setXY(i, u, v);
        }
        uv.needsUpdate = true;
      }
    };
    [false, true].forEach((isL2) => {
      const yBase = isL2 ? 6 : 0;
      const wallZ = -70 + INT_WALL_Z_OFFSET;
      const roomId = isL2 ? doorX === -78 ? 6 : doorX === -68 ? 7 : 8 : doorX === -78 ? 2 : doorX === -68 ? 3 : 4;
      const applySouthWallPieceUvs = (geo, pieceCenterX, pieceCenterY) => {
        if (roomId === 3) {
          const pos = geo.attributes.position;
          const uv = geo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const worldX = pieceCenterX - pos.getX(i);
              const worldY = pieceCenterY + pos.getY(i);
              const u = 2 + (-63 - worldX) / 10;
              const v = (worldY - yBase) / 6;
              uv.setXY(i, u, v);
            }
            uv.needsUpdate = true;
          }
        } else if (roomId === 4) {
          const pos = geo.attributes.position;
          const uv = geo.attributes.uv;
          if (pos && uv) {
            for (let i = 0; i < pos.count; i++) {
              const worldX = pieceCenterX - pos.getX(i);
              const worldY = pieceCenterY + pos.getY(i);
              const u = 6 + (-53 - worldX) / 10 * 2;
              const v = (worldY - yBase) / 6;
              uv.setXY(i, u, v);
            }
            uv.needsUpdate = true;
          }
        } else {
          applyContinuousRoomWallUvs(geo, pieceCenterX, pieceCenterY, yBase);
        }
      };
      const southWallMat = roomId === 3 ? room3WallMat : roomId === 4 ? room4WallMat : roomId === 6 ? room74WallMat : roomId === 7 ? room75WallMat : hotelWallMat;
      const intWFlankGeo = new THREE.PlaneGeometry(FLANK_W, 6);
      applySouthWallPieceUvs(intWFlankGeo, doorX - 3.5, yBase + 3);
      const intWFlank = new THREE.Mesh(intWFlankGeo, southWallMat);
      intWFlank.rotation.y = Math.PI;
      intWFlank.position.set(doorX - 3.5, yBase + 3, wallZ);
      suiteInteriorGroups.get(roomId)?.add(intWFlank);
      const intEFlankGeo = new THREE.PlaneGeometry(FLANK_W, 6);
      applySouthWallPieceUvs(intEFlankGeo, doorX + 3.5, yBase + 3);
      const intEFlank = new THREE.Mesh(intEFlankGeo, southWallMat);
      intEFlank.rotation.y = Math.PI;
      intEFlank.position.set(doorX + 3.5, yBase + 3, wallZ);
      suiteInteriorGroups.get(roomId)?.add(intEFlank);
      const intHeaderGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
      applySouthWallPieceUvs(intHeaderGeo, doorX, yBase + SPANDREL_MID_Y);
      const intHeader = new THREE.Mesh(intHeaderGeo, southWallMat);
      intHeader.rotation.y = Math.PI;
      intHeader.position.set(doorX, yBase + SPANDREL_MID_Y, wallZ);
      suiteInteriorGroups.get(roomId)?.add(intHeader);
      if (roomId === 4) {
        room4OldSouthWalls.push(intWFlank, intEFlank, intHeader);
      }
    });
  });
  const winGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  const createBoutiqueSquareWindow = (x, y, z, facing = "E") => {
    const winGroup = new THREE.Group();
    winGroup.position.set(x, y, z);
    if (facing === "E") {
      winGroup.rotation.y = -Math.PI / 2;
    } else {
      winGroup.rotation.y = Math.PI;
    }
    const extGlass = new THREE.Mesh(winGlassGeo, exteriorBacklitGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(winGlassGeo, interiorNeutralGlassMat);
    intGlass.position.set(0, 0, 8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    const outerGoldFrame = new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat);
    winGroup.add(outerGoldFrame);
    const innerBlackFrame = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, 1e-3);
    winGroup.add(innerBlackFrame);
    return winGroup;
  };
  boutiqueGroup.add(createBoutiqueSquareWindow(-53, 2.825, -75));
  boutiqueGroup.add(createBoutiqueSquareWindow(-53, 8.825, -75));
  boutiqueGroup.add(createBoutiqueSquareWindow(-53, 2.825, -43));
  boutiqueGroup.add(createBoutiqueSquareWindow(-53, 8.825, -43));
  boutiqueGroup.add(createBoutiqueSquareWindow(-58, 2.825, -38, "S"));
  boutiqueGroup.add(createBoutiqueSquareWindow(-58, 8.825, -38, "S"));
  const applyS1eBrickUvs = (geo, centerZ, centerY) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ - pos.getX(i);
        const wy = centerY + pos.getY(i);
        uv.setXY(i, (wz + 80) / 12, wy / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const s1eExtNFlankGeo = new THREE.PlaneGeometry(FLANK_W, 6);
  applyS1eBrickUvs(s1eExtNFlankGeo, -68.5, 3);
  s1eExtNFlankGeo.rotateY(Math.PI / 2);
  s1eExtNFlankGeo.translate(-83, 3, -68.5);
  doorExtBrickGeos.push(s1eExtNFlankGeo);
  const s1eExtMidGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
  applyS1eBrickUvs(s1eExtMidGeo, -65, SPANDREL_MID_Y);
  s1eExtMidGeo.rotateY(Math.PI / 2);
  s1eExtMidGeo.translate(-83, SPANDREL_MID_Y, -65);
  doorExtBrickGeos.push(s1eExtMidGeo);
  const centerEastWallL1Geo = new THREE.PlaneGeometry(8, 6);
  applyS1eBrickUvs(centerEastWallL1Geo, -59, 3);
  centerEastWallL1Geo.rotateY(Math.PI / 2);
  centerEastWallL1Geo.translate(-83, 3, -59);
  doorExtBrickGeos.push(centerEastWallL1Geo);
  const s5eExtMidGeoA = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
  applyS1eBrickUvs(s5eExtMidGeoA, -53, SPANDREL_MID_Y);
  s5eExtMidGeoA.rotateY(Math.PI / 2);
  s5eExtMidGeoA.translate(-83, SPANDREL_MID_Y, -53);
  doorExtBrickGeos.push(s5eExtMidGeoA);
  const s5eExtSFlankGeoA = new THREE.PlaneGeometry(FLANK_W, 6);
  applyS1eBrickUvs(s5eExtSFlankGeoA, -49.5, 3);
  s5eExtSFlankGeoA.rotateY(Math.PI / 2);
  s5eExtSFlankGeoA.translate(-83, 3, -49.5);
  doorExtBrickGeos.push(s5eExtSFlankGeoA);
  const applyS1ContinuousWallUvs = (geo, centerZ, centerY, yBase) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ + pos.getX(i);
        const wy = centerY + pos.getY(i);
        const u = (wz - -80) / 20 * 4;
        const v = (wy - yBase) / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const s1eLobbyNorthGeo = new THREE.PlaneGeometry(8.48, 6);
  applyLobbyEastWallUvs(s1eLobbyNorthGeo, -71.24);
  const s1eLobbyNorth = new THREE.Mesh(s1eLobbyNorthGeo, lobbyWallMat);
  s1eLobbyNorth.name = "LobbyOpenArea_EastWall_NorthOfDoor";
  s1eLobbyNorth.rotation.y = -Math.PI / 2;
  s1eLobbyNorth.position.set(-83.16, 3, -71.24);
  suiteInteriorGroups.get(1)?.add(s1eLobbyNorth);
  const s1eLobbyHeaderGeo = new THREE.PlaneGeometry(4, 2);
  applyLobbyEastWallUvs(s1eLobbyHeaderGeo, -65, 5);
  const s1eLobbyHeader = new THREE.Mesh(s1eLobbyHeaderGeo, lobbyWallMat);
  s1eLobbyHeader.name = "LobbyOpenArea_EastWall_DoorHeader";
  s1eLobbyHeader.rotation.y = -Math.PI / 2;
  s1eLobbyHeader.position.set(-83.16, 5, -65);
  suiteInteriorGroups.get(1)?.add(s1eLobbyHeader);
  const s1eLobbySouthGeo = new THREE.PlaneGeometry(3.995, 6);
  applyLobbyEastWallUvs(s1eLobbySouthGeo, -61.0025);
  const s1eLobbySouth = new THREE.Mesh(s1eLobbySouthGeo, lobbyWallMat);
  s1eLobbySouth.name = "LobbyOpenArea_EastWall_SouthOfDoor";
  s1eLobbySouth.rotation.y = -Math.PI / 2;
  s1eLobbySouth.position.set(-83.16, 3, -61.0025);
  suiteInteriorGroups.get(1)?.add(s1eLobbySouth);
  const northMirroredBays = [
    { doorX: -78, xMin: -83 },
    { doorX: -68, xMin: -73 },
    { doorX: -58, xMin: -63 }
  ];
  northMirroredBays.forEach(({ doorX, xMin }) => {
    const applyNorthBrickUvs = (geo, centerX, centerY) => {
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const wx = centerX - pos.getX(i);
          const wy = centerY + pos.getY(i);
          uv.setXY(i, (wx + 93) / 12, wy / 12);
        }
        uv.needsUpdate = true;
      }
    };
    const extWFlankGeo = new THREE.PlaneGeometry(FLANK_W, 12);
    applyNorthBrickUvs(extWFlankGeo, doorX - 3.5, 6);
    extWFlankGeo.rotateY(Math.PI);
    extWFlankGeo.translate(doorX - 3.5, 6, -48);
    doorExtBrickGeos.push(extWFlankGeo);
    const extEFlankGeo = new THREE.PlaneGeometry(FLANK_W, 12);
    applyNorthBrickUvs(extEFlankGeo, doorX + 3.5, 6);
    extEFlankGeo.rotateY(Math.PI);
    extEFlankGeo.translate(doorX + 3.5, 6, -48);
    doorExtBrickGeos.push(extEFlankGeo);
    const extMidSpandrelGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
    applyNorthBrickUvs(extMidSpandrelGeo, doorX, SPANDREL_MID_Y);
    extMidSpandrelGeo.rotateY(Math.PI);
    extMidSpandrelGeo.translate(doorX, SPANDREL_MID_Y, -48);
    doorExtBrickGeos.push(extMidSpandrelGeo);
    const extRoofSpandrelGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
    applyNorthBrickUvs(extRoofSpandrelGeo, doorX, SPANDREL_ROOF_Y);
    extRoofSpandrelGeo.rotateY(Math.PI);
    extRoofSpandrelGeo.translate(doorX, SPANDREL_ROOF_Y, -48);
    doorExtBrickGeos.push(extRoofSpandrelGeo);
    const applyMirroredContinuousWallUvs = (geo, centerX, centerY, yBase) => {
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const wx = centerX + pos.getX(i);
          const wy = centerY + pos.getY(i);
          const u = (wx - xMin) / 10 * 2;
          const v = (wy - yBase) / 6;
          uv.setXY(i, u, v);
        }
        uv.needsUpdate = true;
      }
    };
    [false, true].forEach((isL2) => {
      const yBase = isL2 ? 6 : 0;
      const wallZ = -48 - INT_WALL_Z_OFFSET;
      const mRoomId = isL2 ? doorX === -78 ? 14 : doorX === -68 ? 15 : 16 : doorX === -78 ? 10 : doorX === -68 ? 11 : 12;
      const curWallMat = mRoomId === 12 ? funkyFindsWallMat : mRoomId === 11 ? arcadeWallMat : mRoomId === 10 ? room10WallMat : hotelWallMat;
      const intWFlankGeo = new THREE.PlaneGeometry(FLANK_W, 6);
      applyMirroredContinuousWallUvs(intWFlankGeo, doorX - 3.5, yBase + 3, yBase);
      const intWFlank = new THREE.Mesh(intWFlankGeo, curWallMat);
      intWFlank.position.set(doorX - 3.5, yBase + 3, wallZ);
      suiteInteriorGroups.get(mRoomId)?.add(intWFlank);
      const intEFlankGeo = new THREE.PlaneGeometry(FLANK_W, 6);
      applyMirroredContinuousWallUvs(intEFlankGeo, doorX + 3.5, yBase + 3, yBase);
      const intEFlank = new THREE.Mesh(intEFlankGeo, curWallMat);
      intEFlank.position.set(doorX + 3.5, yBase + 3, wallZ);
      suiteInteriorGroups.get(mRoomId)?.add(intEFlank);
      const intHeaderGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
      applyMirroredContinuousWallUvs(intHeaderGeo, doorX, yBase + SPANDREL_MID_Y, yBase);
      const intHeader = new THREE.Mesh(intHeaderGeo, curWallMat);
      intHeader.position.set(doorX, yBase + SPANDREL_MID_Y, wallZ);
      suiteInteriorGroups.get(mRoomId)?.add(intHeader);
    });
  });
  const applyS5eBrickUvs = (geo, centerZ, centerY) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = centerZ - pos.getX(i);
        const wy = centerY + pos.getY(i);
        uv.setXY(i, (wz + 70) / 12, wy / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const s5eExtSFlankGeo = new THREE.PlaneGeometry(FLANK_W, 6);
  applyS5eBrickUvs(s5eExtSFlankGeo, -49.5, 3);
  s5eExtSFlankGeo.rotateY(Math.PI / 2);
  s5eExtSFlankGeo.translate(-83, 3, -49.5);
  doorExtBrickGeos.push(s5eExtSFlankGeo);
  const s5eExtMidGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
  applyS5eBrickUvs(s5eExtMidGeo, -53, SPANDREL_MID_Y);
  s5eExtMidGeo.rotateY(Math.PI / 2);
  s5eExtMidGeo.translate(-83, SPANDREL_MID_Y, -53);
  doorExtBrickGeos.push(s5eExtMidGeo);
  const mergedDoorExtBrickGeo = mergeBufferGeos(doorExtBrickGeos);
  const unifiedDoorExtBrickMesh = new THREE.Mesh(mergedDoorExtBrickGeo, sharedMaterials.ext12mBrickMat);
  unifiedDoorExtBrickMesh.name = "UnifiedSunset76DoorExtBrick";
  boutiqueGroup.add(unifiedDoorExtBrickMesh);
  [false].forEach((isL2) => {
    const yBase = 0;
    const wallX = -83.16;
    const s5RoomId = 9;
    if (isL2) {
      const s5eIntNHeaderGeo = new THREE.PlaneGeometry(3, SPANDREL_H);
      applyS1ContinuousWallUvs(s5eIntNHeaderGeo, -56.5, yBase + SPANDREL_MID_Y, yBase);
      const s5eIntNHeader = new THREE.Mesh(s5eIntNHeaderGeo, hotelWallMat);
      s5eIntNHeader.rotation.y = -Math.PI / 2;
      s5eIntNHeader.position.set(wallX, yBase + SPANDREL_MID_Y, -56.5);
      suiteInteriorGroups.get(s5RoomId)?.add(s5eIntNHeader);
    } else {
      const s5eIntNGeo = new THREE.PlaneGeometry(FLANK_W, 6);
      applyDinerEastWallUvs(s5eIntNGeo, -56.5, yBase + 3);
      const s5eIntN = new THREE.Mesh(s5eIntNGeo, dinerWallMat);
      s5eIntN.rotation.y = -Math.PI / 2;
      s5eIntN.position.set(wallX, yBase + 3, -56.5);
      suiteInteriorGroups.get(s5RoomId)?.add(s5eIntN);
    }
    const s5eIntSGeo = new THREE.PlaneGeometry(FLANK_W, 6);
    applyDinerEastWallUvs(s5eIntSGeo, -49.5, yBase + 3);
    const s5eIntS = new THREE.Mesh(s5eIntSGeo, dinerWallMat);
    s5eIntS.rotation.y = -Math.PI / 2;
    s5eIntS.position.set(wallX, yBase + 3, -49.5);
    suiteInteriorGroups.get(s5RoomId)?.add(s5eIntS);
    if (isL2) {
      const s5eIntCenterGeo = new THREE.PlaneGeometry(OPENING_W, 6);
      applyS1ContinuousWallUvs(s5eIntCenterGeo, -53, yBase + 3, yBase);
      const s5eIntCenter = new THREE.Mesh(s5eIntCenterGeo, hotelWallMat);
      s5eIntCenter.rotation.y = -Math.PI / 2;
      s5eIntCenter.position.set(wallX, yBase + 3, -53);
      suiteInteriorGroups.get(s5RoomId)?.add(s5eIntCenter);
    } else {
      const s5eIntHeaderGeo = new THREE.PlaneGeometry(OPENING_W, SPANDREL_H);
      applyDinerEastWallUvs(s5eIntHeaderGeo, -53, yBase + SPANDREL_MID_Y);
      const s5eIntHeader = new THREE.Mesh(s5eIntHeaderGeo, dinerWallMat);
      s5eIntHeader.rotation.y = -Math.PI / 2;
      s5eIntHeader.position.set(wallX, yBase + SPANDREL_MID_Y, -53);
      suiteInteriorGroups.get(s5RoomId)?.add(s5eIntHeader);
    }
  });
  const colGlassMat = new THREE.MeshBasicMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const COL_W = 1;
  const COL_D = 1;
  const COL_H = 5.895;
  const COL_MIN_Y = 0.35;
  const COL_MAX_Y = 5.5;
  const PLATE_H = 0.2;
  const FRAME_T = 0.06;
  const FRAME_H = 0.045;
  const BEAM_H = COL_H - 2 * PLATE_H;
  const OPEN_H = BEAM_H - 2 * FRAME_H;
  const OPEN_CY = (0.25 + 5.655) / 2;
  const GLASS_CY = OPEN_CY;
  const GLASS_H = OPEN_H;
  const createLavaVerticalBeam = (wX, hY, dZ, cx, cy, cz) => {
    const geo = new THREE.BoxGeometry(wX, hY, dZ);
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        let u = 0.5;
        const v = (y + hY / 2) / 2;
        if (ny > 0.5) {
          u = (pos.getX(i) + wX / 2) / wX;
        } else if (nz > 0.5) {
          u = (pos.getX(i) + wX / 2) / wX;
        } else if (nx > 0.5) {
          u = (pos.getZ(i) + dZ / 2) / dZ;
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, darkGoldTrimMat);
    mesh.position.set(cx, cy, cz);
    return mesh;
  };
  const createLavaHorizontalFrame = (wX, hY, dZ, cx, cy, cz, isLongitudinalX) => {
    const geo = new THREE.BoxGeometry(wX, hY, dZ);
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const ny = Math.abs(norm.getY(i));
        let u = (y + hY / 2) / hY;
        let v = isLongitudinalX ? (pos.getX(i) + wX / 2) / 2 : (pos.getZ(i) + dZ / 2) / 2;
        if (ny > 0.5) {
          u = isLongitudinalX ? (pos.getZ(i) + dZ / 2) / dZ : (pos.getX(i) + wX / 2) / wX;
          v = isLongitudinalX ? (pos.getX(i) + wX / 2) / 2 : (pos.getZ(i) + dZ / 2) / 2;
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, darkGoldTrimMat);
    mesh.position.set(cx, cy, cz);
    return mesh;
  };
  const createLavaBackingWall = (w, h, cx, cy, cz, rotY, uStart = 0, uEnd = 1) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const fracX = (pos.getX(i) + w / 2) / w;
        const u = uStart + fracX * (uEnd - uStart);
        const v = (pos.getY(i) + h / 2) / h;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, pebbledLongLeatherMat);
    mesh.position.set(cx, cy, cz);
    mesh.rotation.y = rotY;
    return mesh;
  };
  const lavaMatPopOrange = new THREE.MeshStandardMaterial({
    color: "#E25D13",
    emissive: "#c2410c",
    emissiveIntensity: 0.85,
    roughness: 0.2
  });
  const lavaMatAmberGold = new THREE.MeshStandardMaterial({
    color: "#f59e0b",
    emissive: "#d97706",
    emissiveIntensity: 0.9,
    roughness: 0.18
  });
  const lavaMatWarmYellow = new THREE.MeshStandardMaterial({
    color: "#fef08a",
    emissive: "#eab308",
    emissiveIntensity: 0.95,
    roughness: 0.15
  });
  const animatedLavaBlobs = [];
  const createPeaceSignMeshGroup = (radius, mat) => {
    const pGroup = new THREE.Group();
    const tubeRadius = radius * 0.16;
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tubeRadius, 16, 32), mat);
    pGroup.add(ringMesh);
    const vertBar = new THREE.Mesh(new THREE.CylinderGeometry(tubeRadius, tubeRadius, radius * 2 - tubeRadius * 1.2, 12), mat);
    pGroup.add(vertBar);
    const armLen = radius * 0.95;
    const armGeo = new THREE.CylinderGeometry(tubeRadius, tubeRadius, armLen, 12);
    const armAngle = Math.PI * 0.25;
    const leftArm = new THREE.Mesh(armGeo, mat);
    leftArm.position.set(-Math.cos(armAngle) * (armLen / 2), -Math.sin(armAngle) * (armLen / 2), 0);
    leftArm.rotation.z = Math.PI * 0.75;
    pGroup.add(leftArm);
    const rightArm = new THREE.Mesh(armGeo, mat);
    rightArm.position.set(Math.cos(armAngle) * (armLen / 2), -Math.sin(armAngle) * (armLen / 2), 0);
    rightArm.rotation.z = -Math.PI * 0.75;
    pGroup.add(rightArm);
    pGroup.add(new THREE.Mesh(new THREE.SphereGeometry(tubeRadius * 1.35, 10, 10), mat));
    return pGroup;
  };
  const peaceMatNeonGold = new THREE.MeshStandardMaterial({
    color: "#fef08a",
    emissive: "#ca8a04",
    emissiveIntensity: 0.95,
    roughness: 0.15,
    metalness: 0.4
  });
  const peaceMatPopOrange = new THREE.MeshStandardMaterial({
    color: "#E25D13",
    emissive: "#ea580c",
    emissiveIntensity: 0.9,
    roughness: 0.18,
    metalness: 0.3
  });
  const peaceMatHoneyGold = new THREE.MeshStandardMaterial({
    color: "#f59e0b",
    emissive: "#d97706",
    emissiveIntensity: 0.92,
    roughness: 0.18,
    metalness: 0.3
  });
  const animatedPeaceSigns = [];
  const blobSphereGeo = new THREE.SphereGeometry(1, 24, 18);
  const blobConfigs = [
    { r: 0.14, mat: lavaMatPopOrange, speed: 0.22, dir: 1, phase: 0 },
    { r: 0.15, mat: lavaMatAmberGold, speed: 0.2, dir: -1, phase: 3.1 },
    { r: 0.13, mat: lavaMatWarmYellow, speed: 0.24, dir: 1, phase: 1.4 },
    { r: 0.11, mat: lavaMatPopOrange, speed: 0.28, dir: 1, phase: 5 },
    { r: 0.1, mat: lavaMatAmberGold, speed: 0.3, dir: -1, phase: 2.1 },
    { r: 0.11, mat: lavaMatWarmYellow, speed: 0.27, dir: -1, phase: 4.2 },
    { r: 0.14, mat: lavaMatPopOrange, speed: 0.21, dir: -1, phase: 2.6 },
    { r: 0.15, mat: lavaMatAmberGold, speed: 0.23, dir: 1, phase: 4.8 },
    { r: 0.13, mat: lavaMatWarmYellow, speed: 0.25, dir: 1, phase: 0.8 },
    { r: 0.1, mat: lavaMatPopOrange, speed: 0.32, dir: -1, phase: 3.7 },
    { r: 0.09, mat: lavaMatAmberGold, speed: 0.34, dir: 1, phase: 5.5 },
    { r: 0.1, mat: lavaMatWarmYellow, speed: 0.31, dir: -1, phase: 1.8 }
  ];
  const peaceConfigs = [
    { radius: 0.1, mat: peaceMatPopOrange, speedY: 0.24, dir: 1, phase: 0.5, rotX: 0.012, rotY: 0.016, rotZ: 8e-3 },
    { radius: 0.09, mat: peaceMatHoneyGold, speedY: 0.26, dir: -1, phase: 2.4, rotX: -0.01, rotY: 0.014, rotZ: -0.012 },
    { radius: 0.1, mat: peaceMatNeonGold, speedY: 0.25, dir: 1, phase: 4.1, rotX: 0.014, rotY: -0.012, rotZ: 0.015 },
    { radius: 0.09, mat: peaceMatPopOrange, speedY: 0.27, dir: -1, phase: 1.7, rotX: -0.015, rotY: 0.02, rotZ: 0.012 },
    { radius: 0.085, mat: peaceMatHoneyGold, speedY: 0.28, dir: 1, phase: 3.8, rotX: 0.018, rotY: -0.016, rotZ: -0.014 },
    { radius: 0.095, mat: peaceMatNeonGold, speedY: 0.26, dir: 1, phase: 5.2, rotX: 0.016, rotY: 0.018, rotZ: -0.01 }
  ];
  const nwColGroup = new THREE.Group();
  nwColGroup.name = "NW_LavaColumn";
  const nwCX = -62.49, nwCZ = -47.34;
  const applyLavaPlinthUvs = (geo, w, h, d) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        let u = (y + h / 2) / h;
        let v = nx > 0.5 ? (pos.getZ(i) + d / 2) / 2 : (pos.getX(i) + w / 2) / 2;
        if (ny > 0.5) {
          u = 0.5;
          v = 0.5;
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
  };
  const nwBaseBoxGeo = new THREE.BoxGeometry(COL_W, PLATE_H, COL_D);
  applyLavaPlinthUvs(nwBaseBoxGeo, COL_W, PLATE_H, COL_D);
  const nwBaseBox = new THREE.Mesh(nwBaseBoxGeo, darkGoldTrimMat);
  nwBaseBox.position.set(nwCX, 0.105, nwCZ);
  nwColGroup.add(nwBaseBox);
  const nwTopBoxGeo = new THREE.BoxGeometry(COL_W, PLATE_H, COL_D);
  applyLavaPlinthUvs(nwTopBoxGeo, COL_W, PLATE_H, COL_D);
  const nwTopBox = new THREE.Mesh(nwTopBoxGeo, darkGoldTrimMat);
  nwTopBox.position.set(nwCX, 5.8, nwCZ);
  nwColGroup.add(nwTopBox);
  const nwCapGeo = createRotatedCapGeo(COL_W, COL_D);
  const nwFloorCap = new THREE.Mesh(nwCapGeo, pebbledLongLeatherMat);
  nwFloorCap.rotation.x = -Math.PI / 2;
  nwFloorCap.position.set(nwCX, 0.2055, nwCZ);
  nwColGroup.add(nwFloorCap);
  const nwCeilCap = new THREE.Mesh(nwCapGeo, pebbledLongLeatherMat);
  nwCeilCap.rotation.x = Math.PI / 2;
  nwCeilCap.position.set(nwCX, 5.6995, nwCZ);
  nwColGroup.add(nwCeilCap);
  nwColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, nwCX, 0.2275, -46.87, true));
  nwColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, nwCX, 0.2275, -47.81, true));
  nwColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -62.96, 0.2275, nwCZ, false));
  nwColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -62.02, 0.2275, nwCZ, false));
  nwColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, nwCX, 5.6775, -46.87, true));
  nwColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, nwCX, 5.6775, -47.81, true));
  nwColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -62.96, 5.6775, nwCZ, false));
  nwColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -62.02, 5.6775, nwCZ, false));
  nwColGroup.add(createLavaVerticalBeam(FRAME_T, OPEN_H, FRAME_T, -62.96, OPEN_CY, -46.87));
  nwColGroup.add(createLavaVerticalBeam(FRAME_T, OPEN_H, FRAME_T, -62.02, OPEN_CY, -47.81));
  nwColGroup.add(createLavaVerticalBeam(FRAME_T, OPEN_H, FRAME_T, -62.96, OPEN_CY, -47.81));
  nwColGroup.add(createLavaBackingWall(COL_D, OPEN_H, -62.96, OPEN_CY, nwCZ, Math.PI / 2, 0, 0.5));
  nwColGroup.add(createLavaBackingWall(COL_W, OPEN_H, nwCX, OPEN_CY, -47.81, 0, 0.5, 1));
  const nwCornerGlassW = 0.91;
  const nwGlassSouth = new THREE.Mesh(new THREE.PlaneGeometry(nwCornerGlassW, GLASS_H), colGlassMat);
  nwGlassSouth.position.set(-62.475, GLASS_CY, -46.87);
  nwColGroup.add(nwGlassSouth);
  const nwGlassEast = new THREE.Mesh(new THREE.PlaneGeometry(nwCornerGlassW, GLASS_H), colGlassMat);
  nwGlassEast.rotation.y = Math.PI / 2;
  nwGlassEast.position.set(-62.02, GLASS_CY, -47.325);
  nwColGroup.add(nwGlassEast);
  for (let b = 0; b < 6; b++) {
    const cfg = blobConfigs[b];
    const bMesh = new THREE.Mesh(blobSphereGeo, cfg.mat);
    bMesh.scale.set(cfg.r, cfg.r, cfg.r);
    const startY = COL_MIN_Y + b * 0.85 % (COL_MAX_Y - COL_MIN_Y);
    bMesh.position.set(nwCX, startY, nwCZ);
    nwColGroup.add(bMesh);
    animatedLavaBlobs.push({
      mesh: bMesh,
      curX: nwCX,
      curZ: nwCZ,
      targetX: nwCX + (Math.random() - 0.5) * 0.5,
      targetZ: nwCZ + (Math.random() - 0.5) * 0.5,
      colCenterX: nwCX,
      colCenterZ: nwCZ,
      radius: cfg.r,
      speedY: cfg.speed,
      dir: cfg.dir,
      phase: cfg.phase,
      minY: COL_MIN_Y,
      maxY: COL_MAX_Y
    });
  }
  for (let p = 0; p < 3; p++) {
    const cfg = peaceConfigs[p];
    const psMesh = createPeaceSignMeshGroup(cfg.radius, cfg.mat);
    const startY = COL_MIN_Y + 0.5 + p * 1.5;
    psMesh.position.set(nwCX, startY, nwCZ);
    nwColGroup.add(psMesh);
    animatedPeaceSigns.push({
      group: psMesh,
      curX: nwCX,
      curZ: nwCZ,
      targetX: nwCX + (Math.random() - 0.5) * 0.45,
      targetZ: nwCZ + (Math.random() - 0.5) * 0.45,
      colCenterX: nwCX,
      colCenterZ: nwCZ,
      radius: cfg.radius,
      speedY: cfg.speedY,
      dir: cfg.dir,
      phase: cfg.phase,
      minY: COL_MIN_Y,
      maxY: COL_MAX_Y,
      rotSpeedX: cfg.rotX,
      rotSpeedY: cfg.rotY,
      rotSpeedZ: cfg.rotZ
    });
  }
  suiteInteriorGroups.get(12)?.add(nwColGroup);
  const neColGroup = new THREE.Group();
  neColGroup.name = "NE_LavaColumn";
  const neCX = -53.53, neCZ = -47.34;
  const neBaseBoxGeo = new THREE.BoxGeometry(COL_W, PLATE_H, COL_D);
  applyLavaPlinthUvs(neBaseBoxGeo, COL_W, PLATE_H, COL_D);
  const neBaseBox = new THREE.Mesh(neBaseBoxGeo, darkGoldTrimMat);
  neBaseBox.position.set(neCX, 0.105, neCZ);
  neColGroup.add(neBaseBox);
  const neTopBoxGeo = new THREE.BoxGeometry(COL_W, PLATE_H, COL_D);
  applyLavaPlinthUvs(neTopBoxGeo, COL_W, PLATE_H, COL_D);
  const neTopBox = new THREE.Mesh(neTopBoxGeo, darkGoldTrimMat);
  neTopBox.position.set(neCX, 5.8, neCZ);
  neColGroup.add(neTopBox);
  const neCapGeo = createRotatedCapGeo(COL_W, COL_D);
  const neFloorCap = new THREE.Mesh(neCapGeo, pebbledLongLeatherMat);
  neFloorCap.rotation.x = -Math.PI / 2;
  neFloorCap.position.set(neCX, 0.2055, neCZ);
  neColGroup.add(neFloorCap);
  const neCeilCap = new THREE.Mesh(neCapGeo, pebbledLongLeatherMat);
  neCeilCap.rotation.x = Math.PI / 2;
  neCeilCap.position.set(neCX, 5.6995, neCZ);
  neColGroup.add(neCeilCap);
  neColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, neCX, 0.2275, -46.87, true));
  neColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, neCX, 0.2275, -47.81, true));
  neColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -54, 0.2275, neCZ, false));
  neColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -53.06, 0.2275, neCZ, false));
  neColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, neCX, 5.6775, -46.87, true));
  neColGroup.add(createLavaHorizontalFrame(COL_W, FRAME_H, FRAME_T, neCX, 5.6775, -47.81, true));
  neColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -54, 5.6775, neCZ, false));
  neColGroup.add(createLavaHorizontalFrame(FRAME_T, FRAME_H, COL_D - 2 * FRAME_T, -53.06, 5.6775, neCZ, false));
  neColGroup.add(createLavaVerticalBeam(FRAME_T, OPEN_H, FRAME_T, -53.06, OPEN_CY, -46.87));
  neColGroup.add(createLavaVerticalBeam(FRAME_T, OPEN_H, FRAME_T, -54, OPEN_CY, -47.81));
  neColGroup.add(createLavaVerticalBeam(FRAME_T, OPEN_H, FRAME_T, -53.06, OPEN_CY, -47.81));
  neColGroup.add(createLavaBackingWall(COL_W, OPEN_H, neCX, OPEN_CY, -47.81, 0, 0, 0.5));
  neColGroup.add(createLavaBackingWall(COL_D, OPEN_H, -53.06, OPEN_CY, neCZ, -Math.PI / 2, 0.5, 1));
  const neCornerGlassW = 0.91;
  const neGlassSouth = new THREE.Mesh(new THREE.PlaneGeometry(neCornerGlassW, GLASS_H), colGlassMat);
  neGlassSouth.position.set(-53.545, GLASS_CY, -46.87);
  neColGroup.add(neGlassSouth);
  const neGlassWest = new THREE.Mesh(new THREE.PlaneGeometry(neCornerGlassW, GLASS_H), colGlassMat);
  neGlassWest.rotation.y = Math.PI / 2;
  neGlassWest.position.set(-54, GLASS_CY, -47.325);
  neColGroup.add(neGlassWest);
  for (let b = 6; b < 12; b++) {
    const cfg = blobConfigs[b];
    const bMesh = new THREE.Mesh(blobSphereGeo, cfg.mat);
    bMesh.scale.set(cfg.r, cfg.r, cfg.r);
    const startY = COL_MIN_Y + (b - 6) * 0.85 % (COL_MAX_Y - COL_MIN_Y);
    bMesh.position.set(neCX, startY, neCZ);
    neColGroup.add(bMesh);
    animatedLavaBlobs.push({
      mesh: bMesh,
      curX: neCX,
      curZ: neCZ,
      targetX: neCX + (Math.random() - 0.5) * 0.5,
      targetZ: neCZ + (Math.random() - 0.5) * 0.5,
      colCenterX: neCX,
      colCenterZ: neCZ,
      radius: cfg.r,
      speedY: cfg.speed,
      dir: cfg.dir,
      phase: cfg.phase,
      minY: COL_MIN_Y,
      maxY: COL_MAX_Y
    });
  }
  for (let p = 3; p < 6; p++) {
    const cfg = peaceConfigs[p];
    const psMesh = createPeaceSignMeshGroup(cfg.radius, cfg.mat);
    const startY = COL_MIN_Y + 0.5 + (p - 3) * 1.5;
    psMesh.position.set(neCX, startY, neCZ);
    neColGroup.add(psMesh);
    animatedPeaceSigns.push({
      group: psMesh,
      curX: neCX,
      curZ: neCZ,
      targetX: neCX + (Math.random() - 0.5) * 0.45,
      targetZ: neCZ + (Math.random() - 0.5) * 0.45,
      colCenterX: neCX,
      colCenterZ: neCZ,
      radius: cfg.radius,
      speedY: cfg.speedY,
      dir: cfg.dir,
      phase: cfg.phase,
      minY: COL_MIN_Y,
      maxY: COL_MAX_Y,
      rotSpeedX: cfg.rotX,
      rotSpeedY: cfg.rotY,
      rotSpeedZ: cfg.rotZ
    });
  }
  suiteInteriorGroups.get(12)?.add(neColGroup);
  const R12_TRIM_T = 0.035;
  const r12_xW = -62.99;
  const r12_xE = -53.035;
  const r12_zS = -38.035;
  const r12_colZ = -46.84;
  suiteInteriorGroups.get(12)?.add(buildMiteredTrimPrism([r12_xW, r12_colZ], [r12_xW, r12_zS], [r12_xW + R12_TRIM_T, r12_colZ], [r12_xW + R12_TRIM_T, r12_zS - R12_TRIM_T], 5e-3, 0.205, [1, 0]));
  suiteInteriorGroups.get(12)?.add(buildMiteredTrimPrism([r12_xW, r12_colZ], [r12_xW, r12_zS], [r12_xW + R12_TRIM_T, r12_colZ], [r12_xW + R12_TRIM_T, r12_zS - R12_TRIM_T], 5.7, 5.9, [1, 0]));
  suiteInteriorGroups.get(12)?.add(buildMiteredTrimPrism([r12_xE, r12_colZ], [r12_xE, r12_zS], [r12_xE - R12_TRIM_T, r12_colZ], [r12_xE - R12_TRIM_T, r12_zS - R12_TRIM_T], 5e-3, 0.205, [-1, 0]));
  suiteInteriorGroups.get(12)?.add(buildMiteredTrimPrism([r12_xE, r12_colZ], [r12_xE, r12_zS], [r12_xE - R12_TRIM_T, r12_colZ], [r12_xE - R12_TRIM_T, r12_zS - R12_TRIM_T], 5.7, 5.9, [-1, 0]));
  suiteInteriorGroups.get(12)?.add(buildMiteredTrimPrism([r12_xW, r12_zS], [r12_xE, r12_zS], [r12_xW + R12_TRIM_T, r12_zS - R12_TRIM_T], [r12_xE - R12_TRIM_T, r12_zS - R12_TRIM_T], 5e-3, 0.205, [0, -1]));
  suiteInteriorGroups.get(12)?.add(buildMiteredTrimPrism([r12_xW, r12_zS], [r12_xE, r12_zS], [r12_xW + R12_TRIM_T, r12_zS - R12_TRIM_T], [r12_xE - R12_TRIM_T, r12_zS - R12_TRIM_T], 5.7, 5.9, [0, -1]));
  suiteInteriorGroups.get(12)?.add(createLavaHorizontalFrame(1.85, 0.2, R12_TRIM_T, -61.065, 0.105, -47.8225, true));
  suiteInteriorGroups.get(12)?.add(createLavaHorizontalFrame(1.83, 0.2, R12_TRIM_T, -54.945, 0.105, -47.8225, true));
  suiteInteriorGroups.get(12)?.add(createLavaHorizontalFrame(7.96, 0.2, R12_TRIM_T, -58.01, 5.8, -47.8225, true));
  const R9_T = 0.028;
  const R9_BASE_Y0 = 5e-3;
  const R9_BASE_Y1 = 0.205;
  const R9_CROWN_Y0 = 5.7;
  const R9_CROWN_Y1 = 5.9;
  const r9_xW = -92.99;
  const r9_xE = -83.16;
  const r9_zN = -58.995;
  const r9_zP_N = -40.637;
  const r9_zP_S = -40.557;
  const r9_zS = -38.12;
  const r9_zDoor9N = -55.14;
  const r9_zDoor9S = -50.86;
  const r9_xKDoorW = -90.8;
  const r9_xKDoorE = -88.72;
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zN], [r9_xE, r9_zN], [r9_xW + R9_T, r9_zN + R9_T], [r9_xE - R9_T, r9_zN + R9_T], R9_BASE_Y0, R9_BASE_Y1, [0, 1]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zN], [r9_xW, r9_zP_N], [r9_xW + R9_T, r9_zN + R9_T], [r9_xW + R9_T, r9_zP_N - R9_T], R9_BASE_Y0, R9_BASE_Y1, [1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xE, r9_zN], [r9_xE, r9_zDoor9N], [r9_xE - R9_T, r9_zN + R9_T], [r9_xE - R9_T, r9_zDoor9N], R9_BASE_Y0, R9_BASE_Y1, [-1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xE, r9_zDoor9S], [r9_xE, r9_zP_N], [r9_xE - R9_T, r9_zDoor9S], [r9_xE - R9_T, r9_zP_N - R9_T], R9_BASE_Y0, R9_BASE_Y1, [-1, 0]));
  const dinerKitchenBaseboardNorthW = buildMiteredTrimPrism([r9_xW, r9_zP_N], [r9_xKDoorW, r9_zP_N], [r9_xW + R9_T, r9_zP_N - R9_T], [r9_xKDoorW, r9_zP_N - R9_T], R9_BASE_Y0, R9_BASE_Y1, [0, -1]);
  dinerKitchenBaseboardNorthW.name = "DinerKitchenPartitionBaseboard_NorthW";
  suiteInteriorGroups.get(9)?.add(dinerKitchenBaseboardNorthW);
  const dinerKitchenBaseboardNorthE = buildMiteredTrimPrism([r9_xKDoorE, r9_zP_N], [r9_xE, r9_zP_N], [r9_xKDoorE, r9_zP_N - R9_T], [r9_xE - R9_T, r9_zP_N - R9_T], R9_BASE_Y0, R9_BASE_Y1, [0, -1]);
  dinerKitchenBaseboardNorthE.name = "DinerKitchenPartitionBaseboard_NorthE";
  suiteInteriorGroups.get(9)?.add(dinerKitchenBaseboardNorthE);
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zN], [r9_xE, r9_zN], [r9_xW + R9_T, r9_zN + R9_T], [r9_xE - R9_T, r9_zN + R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [0, 1]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zN], [r9_xW, r9_zP_N], [r9_xW + R9_T, r9_zN + R9_T], [r9_xW + R9_T, r9_zP_N - R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xE, r9_zN], [r9_xE, r9_zP_N], [r9_xE - R9_T, r9_zN + R9_T], [r9_xE - R9_T, r9_zP_N - R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [-1, 0]));
  const dinerKitchenCrownNorth = buildMiteredTrimPrism([r9_xW, r9_zP_N], [r9_xE, r9_zP_N], [r9_xW + R9_T, r9_zP_N - R9_T], [r9_xE - R9_T, r9_zP_N - R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [0, -1]);
  dinerKitchenCrownNorth.name = "DinerKitchenPartitionCrown_North";
  suiteInteriorGroups.get(9)?.add(dinerKitchenCrownNorth);
  const dinerKitchenBaseboardSouthW = buildMiteredTrimPrism([r9_xW, r9_zP_S], [r9_xKDoorW, r9_zP_S], [r9_xW + R9_T, r9_zP_S + R9_T], [r9_xKDoorW, r9_zP_S + R9_T], R9_BASE_Y0, R9_BASE_Y1, [0, 1]);
  dinerKitchenBaseboardSouthW.name = "DinerKitchenPartitionBaseboard_SouthW";
  suiteInteriorGroups.get(9)?.add(dinerKitchenBaseboardSouthW);
  const dinerKitchenBaseboardSouthE = buildMiteredTrimPrism([r9_xKDoorE, r9_zP_S], [r9_xE, r9_zP_S], [r9_xKDoorE, r9_zP_S + R9_T], [r9_xE - R9_T, r9_zP_S + R9_T], R9_BASE_Y0, R9_BASE_Y1, [0, 1]);
  dinerKitchenBaseboardSouthE.name = "DinerKitchenPartitionBaseboard_SouthE";
  suiteInteriorGroups.get(9)?.add(dinerKitchenBaseboardSouthE);
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zP_S], [r9_xW, r9_zS], [r9_xW + R9_T, r9_zP_S + R9_T], [r9_xW + R9_T, r9_zS - R9_T], R9_BASE_Y0, R9_BASE_Y1, [1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xE, r9_zP_S], [r9_xE, r9_zS], [r9_xE - R9_T, r9_zP_S + R9_T], [r9_xE - R9_T, r9_zS - R9_T], R9_BASE_Y0, R9_BASE_Y1, [-1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zS], [r9_xE, r9_zS], [r9_xW + R9_T, r9_zS - R9_T], [r9_xE - R9_T, r9_zS - R9_T], R9_BASE_Y0, R9_BASE_Y1, [0, -1]));
  const dinerKitchenCrownSouth = buildMiteredTrimPrism([r9_xW, r9_zP_S], [r9_xE, r9_zP_S], [r9_xW + R9_T, r9_zP_S + R9_T], [r9_xE - R9_T, r9_zP_S + R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [0, 1]);
  dinerKitchenCrownSouth.name = "DinerKitchenPartitionCrown_South";
  suiteInteriorGroups.get(9)?.add(dinerKitchenCrownSouth);
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zP_S], [r9_xW, r9_zS], [r9_xW + R9_T, r9_zP_S + R9_T], [r9_xW + R9_T, r9_zS - R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xE, r9_zP_S], [r9_xE, r9_zS], [r9_xE - R9_T, r9_zP_S + R9_T], [r9_xE - R9_T, r9_zS - R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [-1, 0]));
  suiteInteriorGroups.get(9)?.add(buildMiteredTrimPrism([r9_xW, r9_zS], [r9_xE, r9_zS], [r9_xW + R9_T, r9_zS - R9_T], [r9_xE - R9_T, r9_zS - R9_T], R9_CROWN_Y0, R9_CROWN_Y1, [0, -1]));
  const lobbyCrown = createLobbyCrown();
  suiteInteriorGroups.get(1)?.add(lobbyCrown.group);
  const lobbySkirting = createLobbySkirting();
  suiteInteriorGroups.get(1)?.add(lobbySkirting.group);
  const restroomDividingWall = createRestroomDividingWall();
  suiteInteriorGroups.get(1)?.add(restroomDividingWall.group);
  function buildMiteredTrimPrism(p0, p1, q0, q1, y0, y1, roomDir, material = darkGoldTrimMat) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const V0 = [p0[0], y0, p0[1]];
    const V1 = [p1[0], y0, p1[1]];
    const V2 = [q0[0], y0, q0[1]];
    const V3 = [q1[0], y0, q1[1]];
    const V4 = [p0[0], y1, p0[1]];
    const V5 = [p1[0], y1, p1[1]];
    const V6 = [q0[0], y1, q0[1]];
    const V7 = [q1[0], y1, q1[1]];
    const addQuad = (a, b, c, d, intendedNorm, uvA, uvB, uvC, uvD) => {
      const v1x = b[0] - a[0], v1y = b[1] - a[1], v1z = b[2] - a[2];
      const v2x = c[0] - a[0], v2y = c[1] - a[1], v2z = c[2] - a[2];
      let nx = v1y * v2z - v1z * v2y;
      let ny = v1z * v2x - v1x * v2z;
      let nz = v1x * v2y - v1y * v2x;
      const len2 = Math.hypot(nx, ny, nz) || 1;
      nx /= len2;
      ny /= len2;
      nz /= len2;
      const dot = nx * intendedNorm[0] + ny * intendedNorm[1] + nz * intendedNorm[2];
      let pA = a, pB = b, pC = c, pD = d;
      let uA = uvA, uB = uvB, uC = uvC, uD = uvD;
      if (dot < 0) {
        pB = d;
        pD = b;
        uB = uvD;
        uD = uvB;
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }
      const base = positions.length / 3;
      positions.push(...pA, ...pB, ...pC, ...pA, ...pC, ...pD);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
      uvs.push(...uA, ...uB, ...uC, ...uA, ...uC, ...uD);
      indices.push(base, base + 1, base + 2, base + 3, base + 4, base + 5);
    };
    const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const vLen = len / 2;
    const fnX = roomDir[0];
    const fnZ = roomDir[1];
    addQuad(
      V2,
      V3,
      V7,
      V6,
      [fnX, 0, fnZ],
      [0.02, 0],
      [0.02, vLen],
      [0.98, vLen],
      [0.98, 0]
    );
    addQuad(
      V6,
      V7,
      V5,
      V4,
      [0, 1, 0],
      [0.98, 0],
      [0.98, vLen],
      [0.02, vLen],
      [0.02, 0]
    );
    addQuad(
      V0,
      V1,
      V3,
      V2,
      [0, -1, 0],
      [0.02, 0],
      [0.02, vLen],
      [0.98, vLen],
      [0.98, 0]
    );
    addQuad(
      V1,
      V0,
      V4,
      V5,
      [-fnX, 0, -fnZ],
      [0.02, vLen],
      [0.02, 0],
      [0.98, 0],
      [0.98, vLen]
    );
    const m0x = -(p0[0] - q0[0]);
    const m0z = -(p0[1] - q0[1]);
    const m0Len = Math.hypot(m0x, m0z) || 1;
    addQuad(
      V0,
      V2,
      V6,
      V4,
      [-m0x / m0Len, 0, -m0z / m0Len],
      [0.02, 0],
      [0.98, 0],
      [0.98, 1],
      [0.02, 1]
    );
    const m1x = p1[0] - q1[0];
    const m1z = p1[1] - q1[1];
    const m1Len = Math.hypot(m1x, m1z) || 1;
    addQuad(
      V3,
      V1,
      V5,
      V7,
      [m1x / m1Len, 0, m1z / m1Len],
      [0.98, 0],
      [0.02, 0],
      [0.02, 1],
      [0.98, 1]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return new THREE.Mesh(geo, material);
  }
  function createMiteredSuiteTrims(roomId, cx, isNorth, isLevel2, customXW, customXE, skipBaseboard = false, material = darkGoldTrimMat) {
    const rGroup = suiteInteriorGroups.get(roomId);
    if (!rGroup) return;
    const yBtm0 = isLevel2 ? 6.005 : 5e-3;
    const yBtm1 = isLevel2 ? 6.205 : 0.205;
    const yTop0 = isLevel2 ? 11.8 : 5.7;
    const yTop1 = isLevel2 ? 12 : 5.9;
    const T = 0.035;
    const jambW = cx - 2.14;
    const jambE = cx + 2.14;
    const xW = customXW ?? (cx === -78 ? -82.995 : cx === -68 ? -72.995 : -62.995);
    const xE = customXE ?? (cx === -78 ? -73.005 : cx === -68 ? -63.005 : -53.01);
    if (isNorth) {
      const zN = -79.99;
      const zS = -70.16;
      if (roomId === 3) {
        const deskInW = -71.695;
        const deskInE = -64.305;
        rGroup.add(buildMiteredTrimPrism([deskInW, zS], [jambW, zS], [deskInW + T, zS - T], [jambW, zS - T], yBtm0, yBtm1, [0, -1], material));
        rGroup.add(buildMiteredTrimPrism([jambE, zS], [deskInE, zS], [jambE, zS - T], [deskInE - T, zS - T], yBtm0, yBtm1, [0, -1], material));
        rGroup.add(buildMiteredTrimPrism([deskInW, zS], [deskInE, zS], [deskInW + T, zS - T], [deskInE - T, zS - T], yTop0, yTop1, [0, -1], material));
        return;
      }
      const addTrim = (mesh, isSouth) => {
        rGroup.add(mesh);
        if (roomId === 4) {
          if (isSouth) room4OldSouthTrims.push(mesh);
          else room4OldNWETrims.push(mesh);
        }
      };
      if (!skipBaseboard) {
        addTrim(buildMiteredTrimPrism([xW, zN], [xE, zN], [xW + T, zN + T], [xE - T, zN + T], yBtm0, yBtm1, [0, 1], material), false);
        addTrim(buildMiteredTrimPrism([xW, zN], [xW, zS], [xW + T, zN + T], [xW + T, zS - T], yBtm0, yBtm1, [1, 0], material), false);
        addTrim(buildMiteredTrimPrism([xE, zN], [xE, zS], [xE - T, zN + T], [xE - T, zS - T], yBtm0, yBtm1, [-1, 0], material), false);
        addTrim(buildMiteredTrimPrism([xW, zS], [jambW, zS], [xW + T, zS - T], [jambW, zS - T], yBtm0, yBtm1, [0, -1], material), true);
        addTrim(buildMiteredTrimPrism([jambE, zS], [xE, zS], [jambE, zS - T], [xE - T, zS - T], yBtm0, yBtm1, [0, -1], material), true);
      }
      addTrim(buildMiteredTrimPrism([xW, zN], [xE, zN], [xW + T, zN + T], [xE - T, zN + T], yTop0, yTop1, [0, 1], material), false);
      addTrim(buildMiteredTrimPrism([xW, zN], [xW, zS], [xW + T, zN + T], [xW + T, zS - T], yTop0, yTop1, [1, 0], material), false);
      addTrim(buildMiteredTrimPrism([xE, zN], [xE, zS], [xE - T, zN + T], [xE - T, zS - T], yTop0, yTop1, [-1, 0], material), false);
      addTrim(buildMiteredTrimPrism([xW, zS], [xE, zS], [xW + T, zS - T], [xE - T, zS - T], yTop0, yTop1, [0, -1], material), true);
    } else {
      const zS = -38;
      const zN = -47.84;
      if (!skipBaseboard) {
        rGroup.add(buildMiteredTrimPrism([xW, zS], [xE, zS], [xW + T, zS - T], [xE - T, zS - T], yBtm0, yBtm1, [0, -1], material));
        rGroup.add(buildMiteredTrimPrism([xW, zS], [xW, zN], [xW + T, zS - T], [xW + T, zN + T], yBtm0, yBtm1, [1, 0], material));
        rGroup.add(buildMiteredTrimPrism([xE, zS], [xE, zN], [xE - T, zS - T], [xE - T, zN + T], yBtm0, yBtm1, [-1, 0], material));
        rGroup.add(buildMiteredTrimPrism([xW, zN], [jambW, zN], [xW + T, zN + T], [jambW, zN + T], yBtm0, yBtm1, [0, 1], material));
        rGroup.add(buildMiteredTrimPrism([jambE, zN], [xE, zN], [jambE, zN + T], [xE - T, zN + T], yBtm0, yBtm1, [0, 1], material));
      }
      rGroup.add(buildMiteredTrimPrism([xW, zS], [xE, zS], [xW + T, zS - T], [xE - T, zS - T], yTop0, yTop1, [0, -1], material));
      rGroup.add(buildMiteredTrimPrism([xW, zS], [xW, zN], [xW + T, zS - T], [xW + T, zN + T], yTop0, yTop1, [1, 0], material));
      rGroup.add(buildMiteredTrimPrism([xE, zS], [xE, zN], [xE - T, zS - T], [xE - T, zN + T], yTop0, yTop1, [-1, 0], material));
      rGroup.add(buildMiteredTrimPrism([xW, zN], [xE, zN], [xW + T, zN + T], [xE - T, zN + T], yTop0, yTop1, [0, 1], material));
    }
  }
  const plushieTrimTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/palacetrim.png?t=" + Date.now()
  );
  plushieTrimTex.wrapS = THREE.RepeatWrapping;
  plushieTrimTex.wrapT = THREE.RepeatWrapping;
  plushieTrimTex.colorSpace = THREE.SRGBColorSpace;
  const plushieTrimMat = new THREE.MeshBasicMaterial({
    map: plushieTrimTex,
    color: "#ffffff",
    fog: false
  });
  if (room10InteriorCasingGeo) {
    const r10IntCasingMesh = new THREE.Mesh(room10InteriorCasingGeo, plushieTrimMat);
    r10IntCasingMesh.name = "Room10InteriorPinkDoorCasing";
    suiteInteriorGroups.get(10)?.add(r10IntCasingMesh);
  }
  createMiteredSuiteTrims(2, -78, true, false);
  createMiteredSuiteTrims(3, -68, true, false);
  createMiteredSuiteTrims(4, -58, true, false);
  createMiteredSuiteTrims(10, -78, false, false, void 0, void 0, false, plushieTrimMat);
  createMiteredSuiteTrims(11, -68, false, false);
  createMiteredSuiteTrims(6, -78, true, true);
  createMiteredSuiteTrims(7, -68, true, true);
  createMiteredSuiteTrims(8, -58, true, true);
  createMiteredSuiteTrims(14, -78, false, true);
  createMiteredSuiteTrims(15, -68, false, true);
  createMiteredSuiteTrims(16, -58, false, true);
  const l2LongGroup = suiteInteriorGroups.get(5);
  if (l2LongGroup) {
    const L2_T = 0.035;
    const l2_xW = -92.99;
    const l2_xE = -83.16;
    const l2_zN = -79.99;
    const l2_zS = -38.12;
    const l2_frameN = -67.1;
    const l2_frameS = -50.9;
    l2LongGroup.add(buildMiteredTrimPrism([l2_xW, l2_zN], [l2_xE, l2_zN], [l2_xW + L2_T, l2_zN + L2_T], [l2_xE - L2_T, l2_zN + L2_T], 11.8, 12, [0, 1]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xW, l2_zN], [l2_xW, l2_zS], [l2_xW + L2_T, l2_zN + L2_T], [l2_xW + L2_T, l2_zS - L2_T], 11.8, 12, [1, 0]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xW, l2_zS], [l2_xE, l2_zS], [l2_xW + L2_T, l2_zS - L2_T], [l2_xE - L2_T, l2_zS - L2_T], 11.8, 12, [0, -1]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xE, l2_zN], [l2_xE, l2_zS], [l2_xE - L2_T, l2_zN + L2_T], [l2_xE - L2_T, l2_zS - L2_T], 11.8, 12, [-1, 0]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xW, l2_zN], [l2_xE, l2_zN], [l2_xW + L2_T, l2_zN + L2_T], [l2_xE - L2_T, l2_zN + L2_T], 6.005, 6.205, [0, 1]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xW, l2_zN], [l2_xW, l2_zS], [l2_xW + L2_T, l2_zN + L2_T], [l2_xW + L2_T, l2_zS - L2_T], 6.005, 6.205, [1, 0]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xW, l2_zS], [l2_xE, l2_zS], [l2_xW + L2_T, l2_zS - L2_T], [l2_xE - L2_T, l2_zS - L2_T], 6.005, 6.205, [0, -1]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xE, l2_zN], [l2_xE, l2_frameN], [l2_xE - L2_T, l2_zN + L2_T], [l2_xE - L2_T, l2_frameN], 6.005, 6.205, [-1, 0]));
    l2LongGroup.add(buildMiteredTrimPrism([l2_xE, l2_frameS], [l2_xE, l2_zS], [l2_xE - L2_T, l2_frameS], [l2_xE - L2_T, l2_zS - L2_T], 6.005, 6.205, [-1, 0]));
  }
  const r12CeilGroup = new THREE.Group();
  r12CeilGroup.name = "PawnShopCeilingCrossBeams";
  const r12CX = -58;
  const r12CZ = -43;
  const boxSize = 0.32;
  const boxH = 0.085;
  const boxY = 5.9 - boxH / 2;
  const xWestLine = -59.67;
  const xEastLine = -56.33;
  const zNorthLine = -44.67;
  const zSouthLine = -41.33;
  r12CeilGroup.add(createBlackCeilBox(boxSize, boxH, boxSize, xWestLine, boxY, zNorthLine));
  r12CeilGroup.add(createBlackCeilBox(boxSize, boxH, boxSize, xEastLine, boxY, zNorthLine));
  r12CeilGroup.add(createBlackCeilBox(boxSize, boxH, boxSize, xWestLine, boxY, zSouthLine));
  r12CeilGroup.add(createBlackCeilBox(boxSize, boxH, boxSize, xEastLine, boxY, zSouthLine));
  const beamW = 0.1;
  const beamH = 0.05;
  const beamY = 5.9 - beamH / 2;
  r12CeilGroup.add(createLavaHorizontalFrame(3.29, beamH, beamW, -61.315, beamY, zNorthLine, true));
  r12CeilGroup.add(createLavaHorizontalFrame(3.34, beamH, beamW, r12CX, beamY, zNorthLine, true));
  r12CeilGroup.add(createLavaHorizontalFrame(3.27, beamH, beamW, -54.695, beamY, zNorthLine, true));
  r12CeilGroup.add(createLavaHorizontalFrame(3.29, beamH, beamW, -61.315, beamY, zSouthLine, true));
  r12CeilGroup.add(createLavaHorizontalFrame(3.34, beamH, beamW, r12CX, beamY, zSouthLine, true));
  r12CeilGroup.add(createLavaHorizontalFrame(3.27, beamH, beamW, -54.695, beamY, zSouthLine, true));
  r12CeilGroup.add(createLavaHorizontalFrame(beamW, beamH, 3.14, xWestLine, beamY, -46.24, false));
  r12CeilGroup.add(createLavaHorizontalFrame(beamW, beamH, 3.34, xWestLine, beamY, r12CZ, false));
  r12CeilGroup.add(createLavaHorizontalFrame(beamW, beamH, 3.295, xWestLine, beamY, -39.6825, false));
  r12CeilGroup.add(createLavaHorizontalFrame(beamW, beamH, 3.14, xEastLine, beamY, -46.24, false));
  r12CeilGroup.add(createLavaHorizontalFrame(beamW, beamH, 3.34, xEastLine, beamY, r12CZ, false));
  r12CeilGroup.add(createLavaHorizontalFrame(beamW, beamH, 3.295, xEastLine, beamY, -39.6825, false));
  const r12DomeGroup = new THREE.Group();
  r12DomeGroup.name = "PawnShopCatwalkDomeLight";
  r12DomeGroup.position.set(r12CX, 5.9, r12CZ);
  r12DomeGroup.scale.set(1.32, 1.25, 1.32);
  const r12OuterBezelGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.02, 36, 1, false);
  r12OuterBezelGeo.translate(0, -0.01, 0);
  const r12InnerBezelGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.03, 36, 1, false);
  r12InnerBezelGeo.translate(0, -0.015, 0);
  const r12BezelCombinedGeo = mergeBufferGeos([r12OuterBezelGeo, r12InnerBezelGeo]);
  const r12BezelMesh = new THREE.Mesh(r12BezelCombinedGeo, darkGoldTrimMat);
  r12DomeGroup.add(r12BezelMesh);
  const r12DomeGlassGeo = new THREE.SphereGeometry(1.6, 32, 16, 0, Math.PI * 2, Math.PI - 0.285, 0.285);
  const r12dgPos = r12DomeGlassGeo.attributes.position;
  const r12dgUv = r12DomeGlassGeo.attributes.uv;
  if (r12dgPos && r12dgUv) {
    for (let i = 0; i < r12dgPos.count; i++) {
      const px = r12dgPos.getX(i);
      const pz = r12dgPos.getZ(i);
      const u = (px + 0.48) / 0.96;
      const v = (pz + 0.48) / 0.96;
      r12dgUv.setXY(i, u, v);
    }
    r12dgUv.needsUpdate = true;
  }
  r12DomeGlassGeo.translate(0, 1.535, 0);
  const r12DomeMesh = new THREE.Mesh(r12DomeGlassGeo, champagneDomeMat);
  r12DomeGroup.add(r12DomeMesh);
  const r12CenterLight = new THREE.PointLight("#fef08a", 2.2, 14);
  r12CenterLight.position.set(0, -0.25, 0);
  r12DomeGroup.add(r12CenterLight);
  r12CeilGroup.add(r12DomeGroup);
  suiteInteriorGroups.get(12)?.add(r12CeilGroup);
  const walkwayGroup = new THREE.Group();
  const concreteMat = new THREE.MeshBasicMaterial({
    color: "#18181b",
    fog: false
  });
  const platformGeo = new THREE.BoxGeometry(2.76, 0.08, 21.96);
  const platformMesh = new THREE.Mesh(platformGeo, concreteMat);
  platformMesh.position.set(-81.62, 5.96, -59);
  walkwayGroup.add(platformMesh);
  const platNorthGeo = new THREE.BoxGeometry(27, 0.08, 2.76);
  const platNorthMesh = new THREE.Mesh(platNorthGeo, concreteMat);
  platNorthMesh.position.set(-66.7, 5.96, -68.6);
  walkwayGroup.add(platNorthMesh);
  const platSouthGeo = new THREE.BoxGeometry(27, 0.08, 2.76);
  const platSouthMesh = new THREE.Mesh(platSouthGeo, concreteMat);
  platSouthMesh.position.set(-66.7, 5.96, -49.4);
  walkwayGroup.add(platSouthMesh);
  const topFloorMidGeo = new THREE.PlaneGeometry(2.8, 16.4);
  applyHerringboneUvs(topFloorMidGeo, -81.6, -59);
  const topFloorMidMesh = new THREE.Mesh(topFloorMidGeo, herringboneAlleyMat);
  topFloorMidMesh.rotation.x = -Math.PI / 2;
  topFloorMidMesh.position.set(-81.6, 6.004, -59);
  walkwayGroup.add(topFloorMidMesh);
  const topFloorNCornerGeo = new THREE.PlaneGeometry(2.8, 2.8);
  applyHerringboneUvs(topFloorNCornerGeo, -81.6, -68.6);
  const topFloorNCornerMesh = new THREE.Mesh(topFloorNCornerGeo, herringboneAlleyMat);
  topFloorNCornerMesh.rotation.x = -Math.PI / 2;
  topFloorNCornerMesh.position.set(-81.6, 6.004, -68.6);
  walkwayGroup.add(topFloorNCornerMesh);
  const topFloorSCornerGeo = new THREE.PlaneGeometry(2.8, 2.8);
  applyHerringboneUvs(topFloorSCornerGeo, -81.6, -49.4);
  const topFloorSCornerMesh = new THREE.Mesh(topFloorSCornerGeo, herringboneAlleyMat);
  topFloorSCornerMesh.rotation.x = -Math.PI / 2;
  topFloorSCornerMesh.position.set(-81.6, 6.004, -49.4);
  walkwayGroup.add(topFloorSCornerMesh);
  const topFloorNorthGeo = new THREE.PlaneGeometry(27, 2.8);
  applyHerringboneUvs(topFloorNorthGeo, -66.7, -68.6);
  const topFloorNorthMesh = new THREE.Mesh(topFloorNorthGeo, herringboneAlleyMat);
  topFloorNorthMesh.rotation.x = -Math.PI / 2;
  topFloorNorthMesh.position.set(-66.7, 6.004, -68.6);
  walkwayGroup.add(topFloorNorthMesh);
  const topFloorSouthGeo = new THREE.PlaneGeometry(27, 2.8);
  applyHerringboneUvs(topFloorSouthGeo, -66.7, -49.4);
  const topFloorSouthMesh = new THREE.Mesh(topFloorSouthGeo, herringboneAlleyMat);
  topFloorSouthMesh.rotation.x = -Math.PI / 2;
  topFloorSouthMesh.position.set(-66.7, 6.004, -49.4);
  walkwayGroup.add(topFloorSouthMesh);
  const applySoffitLeatherUvs = (geo, lenRepeats, widRepeats = 1) => {
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) * lenRepeats, uv.getY(i) * widRepeats);
      }
      uv.needsUpdate = true;
    }
  };
  const btmCeilMidGeo = new THREE.PlaneGeometry(2.8, 16.4);
  applySoffitLeatherUvs(btmCeilMidGeo, 1, 2);
  const btmCeilMidMesh = new THREE.Mesh(btmCeilMidGeo, pebbledLongLeatherMat);
  btmCeilMidMesh.rotation.x = Math.PI / 2;
  btmCeilMidMesh.position.set(-81.6, 5.804, -59);
  walkwayGroup.add(btmCeilMidMesh);
  const btmCeilNCornerGeo = new THREE.PlaneGeometry(2.8, 2.8);
  applySoffitLeatherUvs(btmCeilNCornerGeo, 1, 1);
  const btmCeilNCornerMesh = new THREE.Mesh(btmCeilNCornerGeo, pebbledLongLeatherMat);
  btmCeilNCornerMesh.rotation.x = Math.PI / 2;
  btmCeilNCornerMesh.position.set(-81.6, 5.804, -68.6);
  walkwayGroup.add(btmCeilNCornerMesh);
  const btmCeilSCornerGeo = new THREE.PlaneGeometry(2.8, 2.8);
  applySoffitLeatherUvs(btmCeilSCornerGeo, 1, 1);
  const btmCeilSCornerMesh = new THREE.Mesh(btmCeilSCornerGeo, pebbledLongLeatherMat);
  btmCeilSCornerMesh.rotation.x = Math.PI / 2;
  btmCeilSCornerMesh.position.set(-81.6, 5.804, -49.4);
  walkwayGroup.add(btmCeilSCornerMesh);
  const btmCeilNorthGeo = new THREE.PlaneGeometry(27, 2.8);
  applySoffitLeatherUvs(btmCeilNorthGeo, 3, 1);
  const btmCeilNorthMesh = new THREE.Mesh(btmCeilNorthGeo, pebbledLongLeatherMat);
  btmCeilNorthMesh.rotation.x = Math.PI / 2;
  btmCeilNorthMesh.position.set(-66.7, 5.804, -68.6);
  walkwayGroup.add(btmCeilNorthMesh);
  const btmCeilSouthGeo = new THREE.PlaneGeometry(27, 2.8);
  applySoffitLeatherUvs(btmCeilSouthGeo, 3, 1);
  const btmCeilSouthMesh = new THREE.Mesh(btmCeilSouthGeo, pebbledLongLeatherMat);
  btmCeilSouthMesh.rotation.x = Math.PI / 2;
  btmCeilSouthMesh.position.set(-66.7, 5.804, -49.4);
  walkwayGroup.add(btmCeilSouthMesh);
  const termFloorNGeo = new THREE.PlaneGeometry(0.24, 2.8);
  applyHerringboneUvs(termFloorNGeo, -53.1, -68.6);
  const termFloorN = new THREE.Mesh(termFloorNGeo, herringboneAlleyMat);
  termFloorN.rotation.x = -Math.PI / 2;
  termFloorN.position.set(-53.1, 6.004, -68.6);
  walkwayGroup.add(termFloorN);
  const termPlatN = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 2.76), concreteMat);
  termPlatN.position.set(-53.1, 5.96, -68.6);
  walkwayGroup.add(termPlatN);
  const termBtmCeilNGeo = new THREE.PlaneGeometry(0.24, 2.8);
  applySoffitLeatherUvs(termBtmCeilNGeo, 1, 1);
  const termBtmCeilN = new THREE.Mesh(termBtmCeilNGeo, pebbledLongLeatherMat);
  termBtmCeilN.rotation.x = Math.PI / 2;
  termBtmCeilN.position.set(-53.1, 5.804, -68.6);
  walkwayGroup.add(termBtmCeilN);
  const termFloorSGeo = new THREE.PlaneGeometry(0.24, 2.8);
  applyHerringboneUvs(termFloorSGeo, -53.1, -49.4);
  const termFloorS = new THREE.Mesh(termFloorSGeo, herringboneAlleyMat);
  termFloorS.rotation.x = -Math.PI / 2;
  termFloorS.position.set(-53.1, 6.004, -49.4);
  walkwayGroup.add(termFloorS);
  const termPlatS = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 2.76), concreteMat);
  termPlatS.position.set(-53.1, 5.96, -49.4);
  walkwayGroup.add(termPlatS);
  const termBtmCeilSGeo = new THREE.PlaneGeometry(0.24, 2.8);
  applySoffitLeatherUvs(termBtmCeilSGeo, 1, 1);
  const termBtmCeilS = new THREE.Mesh(termBtmCeilSGeo, pebbledLongLeatherMat);
  termBtmCeilS.rotation.x = Math.PI / 2;
  termBtmCeilS.position.set(-53.1, 5.804, -49.4);
  walkwayGroup.add(termBtmCeilS);
  const catwalkGoldRailMat = new THREE.MeshBasicMaterial({
    map: darkGoldTrimTex,
    fog: false
  });
  const applyCatwalkRailUvs = (geo, width, height, depth, isLongitudinalInX) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        let u = 0;
        let v = 0;
        if (ny > 0.5) {
          if (isLongitudinalInX) {
            u = (z + depth / 2) / depth;
            v = (x + width / 2) / 2;
          } else {
            u = (x + width / 2) / width;
            v = (z + depth / 2) / 2;
          }
        } else {
          u = (y + height / 2) / height;
          v = nz > 0.5 ? (x + width / 2) / 2 : (z + depth / 2) / 2;
        }
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  function applyColumnGoldUvs(geo, w, h, d) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        if (ny > 0.5) {
          uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getZ(i) + d / 2) / d);
        } else {
          const horiz = nx > 0.5 ? (pos.getZ(i) + d / 2) / d : (pos.getX(i) + w / 2) / w;
          const vert = (y + h / 2) / 2;
          uv.setXY(i, horiz, vert);
        }
      }
      uv.needsUpdate = true;
    }
  }
  const applyL2ExtBrickUvs = (geo, centerZ, centerY) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const worldZ = centerZ - lx;
        const worldY = centerY + pos.getY(i);
        uv.setXY(i, (worldZ + 80) / 12, worldY / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const applyL2IntWallpaperUvs = (geo, centerZ, centerY) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const worldZ = centerZ - lx;
        const worldY = centerY + pos.getY(i);
        uv.setXY(i, (worldZ + 80) / 12, worldY / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const l2NorthEastGeo = new THREE.PlaneGeometry(2.9, 6);
  applyL2ExtBrickUvs(l2NorthEastGeo, -68.55, 9);
  const l2NorthEastMesh = new THREE.Mesh(l2NorthEastGeo, sharedMaterials.ext12mBrickMat);
  l2NorthEastMesh.position.set(-83, 9, -68.55);
  l2NorthEastMesh.rotation.y = Math.PI / 2;
  boutiqueGroup.add(l2NorthEastMesh);
  const l2SouthEastGeo = new THREE.PlaneGeometry(2.9, 6);
  applyL2ExtBrickUvs(l2SouthEastGeo, -49.45, 9);
  const l2SouthEastMesh = new THREE.Mesh(l2SouthEastGeo, sharedMaterials.ext12mBrickMat);
  l2SouthEastMesh.position.set(-83, 9, -49.45);
  l2SouthEastMesh.rotation.y = Math.PI / 2;
  boutiqueGroup.add(l2SouthEastMesh);
  const l2HeaderEastGeo = new THREE.PlaneGeometry(16.2, 2);
  applyL2ExtBrickUvs(l2HeaderEastGeo, -59, 11);
  const l2HeaderEastMesh = new THREE.Mesh(l2HeaderEastGeo, sharedMaterials.ext12mBrickMat);
  l2HeaderEastMesh.position.set(-83, 11, -59);
  l2HeaderEastMesh.rotation.y = Math.PI / 2;
  boutiqueGroup.add(l2HeaderEastMesh);
  const l2NorthWestGeo = new THREE.PlaneGeometry(2.9, 6);
  applyL2IntWallpaperUvs(l2NorthWestGeo, -68.55, 9);
  const l2NorthWestMesh = new THREE.Mesh(l2NorthWestGeo, catwalkBrickMat);
  l2NorthWestMesh.position.set(-83.16, 9, -68.55);
  l2NorthWestMesh.rotation.y = -Math.PI / 2;
  suiteInteriorGroups.get(5)?.add(l2NorthWestMesh);
  const l2SouthWestGeo = new THREE.PlaneGeometry(2.9, 6);
  applyL2IntWallpaperUvs(l2SouthWestGeo, -49.45, 9);
  const l2SouthWestMesh = new THREE.Mesh(l2SouthWestGeo, catwalkBrickMat);
  l2SouthWestMesh.position.set(-83.16, 9, -49.45);
  l2SouthWestMesh.rotation.y = -Math.PI / 2;
  suiteInteriorGroups.get(5)?.add(l2SouthWestMesh);
  const l2HeaderWestGeo = new THREE.PlaneGeometry(16.2, 2);
  applyL2IntWallpaperUvs(l2HeaderWestGeo, -59, 11);
  const l2HeaderWestMesh = new THREE.Mesh(l2HeaderWestGeo, catwalkBrickMat);
  l2HeaderWestMesh.position.set(-83.16, 11, -59);
  l2HeaderWestMesh.rotation.y = -Math.PI / 2;
  suiteInteriorGroups.get(5)?.add(l2HeaderWestMesh);
  function createCatwalkUFrameMesh(hw, y0, y1, material) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const addQuad = (p0, p1, p2, p3, intendedNorm, u0, u1, u2, u3) => {
      const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
      const bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
      let nx = ay * bz - az * by;
      let ny = az * bx - ax * bz;
      let nz = ax * by - ay * bx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      const dot = nx * intendedNorm[0] + ny * intendedNorm[1] + nz * intendedNorm[2];
      let v0 = p0, v1 = p1, v2 = p2, v3 = p3;
      let uv0 = u0, uv1 = u1, uv2 = u2, uv3 = u3;
      if (dot < 0) {
        v1 = p3;
        v3 = p1;
        uv1 = u3;
        uv3 = u1;
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }
      const base = positions.length / 3;
      positions.push(...v0, ...v1, ...v2, ...v0, ...v2, ...v3);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
      uvs.push(...uv0, ...uv1, ...uv2, ...uv0, ...uv2, ...uv3);
      indices.push(base, base + 1, base + 2, base + 3, base + 4, base + 5);
    };
    const xEast = -53;
    const xCorner = -80.1;
    const zNorth = -67.1;
    const zSouth = -50.9;
    const N_out_E = [xEast, zNorth + hw];
    const N_in_E = [xEast, zNorth - hw];
    const N_out_W = [xCorner + hw, zNorth + hw];
    const N_in_W = [xCorner - hw, zNorth - hw];
    const S_out_E = [xEast, zSouth - hw];
    const S_in_E = [xEast, zSouth + hw];
    const S_out_W = [xCorner + hw, zSouth - hw];
    const S_in_W = [xCorner - hw, zSouth + hw];
    addQuad(
      [N_in_E[0], y1, N_in_E[1]],
      [N_in_W[0], y1, N_in_W[1]],
      [N_out_W[0], y1, N_out_W[1]],
      [N_out_E[0], y1, N_out_E[1]],
      [0, 1, 0],
      [1, 0],
      [1, 13.5],
      [0, 13.5],
      [0, 0]
    );
    addQuad(
      [N_in_E[0], y0, N_in_E[1]],
      [N_out_E[0], y0, N_out_E[1]],
      [N_out_W[0], y0, N_out_W[1]],
      [N_in_W[0], y0, N_in_W[1]],
      [0, -1, 0],
      [1, 0],
      [0, 0],
      [0, 13.5],
      [1, 13.5]
    );
    addQuad(
      [N_out_W[0], y0, N_out_W[1]],
      [N_out_E[0], y0, N_out_E[1]],
      [N_out_E[0], y1, N_out_E[1]],
      [N_out_W[0], y1, N_out_W[1]],
      [0, 0, 1],
      [0.05, 13.5],
      [0.05, 0],
      [0.95, 0],
      [0.95, 13.5]
    );
    addQuad(
      [N_in_E[0], y0, N_in_E[1]],
      [N_in_W[0], y0, N_in_W[1]],
      [N_in_W[0], y1, N_in_W[1]],
      [N_in_E[0], y1, N_in_E[1]],
      [0, 0, -1],
      [0.05, 0],
      [0.05, 13.5],
      [0.95, 13.5],
      [0.95, 0]
    );
    addQuad(
      [N_in_E[0], y0, N_in_E[1]],
      [N_out_E[0], y0, N_out_E[1]],
      [N_out_E[0], y1, N_out_E[1]],
      [N_in_E[0], y1, N_in_E[1]],
      [1, 0, 0],
      [0.1, 0.05],
      [0.9, 0.05],
      [0.9, 0.95],
      [0.1, 0.95]
    );
    addQuad(
      [N_in_W[0], y1, N_in_W[1]],
      [S_in_W[0], y1, S_in_W[1]],
      [S_out_W[0], y1, S_out_W[1]],
      [N_out_W[0], y1, N_out_W[1]],
      [0, 1, 0],
      [1, 0],
      [1, 8.1],
      [0, 8.1],
      [0, 0]
    );
    addQuad(
      [N_in_W[0], y0, N_in_W[1]],
      [N_out_W[0], y0, N_out_W[1]],
      [S_out_W[0], y0, S_out_W[1]],
      [S_in_W[0], y0, S_in_W[1]],
      [0, -1, 0],
      [1, 0],
      [0, 0],
      [0, 8.1],
      [1, 8.1]
    );
    addQuad(
      [N_out_W[0], y0, N_out_W[1]],
      [S_out_W[0], y0, S_out_W[1]],
      [S_out_W[0], y1, S_out_W[1]],
      [N_out_W[0], y1, N_out_W[1]],
      [1, 0, 0],
      [0.05, 0],
      [0.05, 8.1],
      [0.95, 8.1],
      [0.95, 0]
    );
    addQuad(
      [S_in_W[0], y0, S_in_W[1]],
      [N_in_W[0], y0, N_in_W[1]],
      [N_in_W[0], y1, N_in_W[1]],
      [S_in_W[0], y1, S_in_W[1]],
      [-1, 0, 0],
      [0.05, 8.1],
      [0.05, 0],
      [0.95, 0],
      [0.95, 8.1]
    );
    addQuad(
      [S_in_W[0], y1, S_in_W[1]],
      [S_in_E[0], y1, S_in_E[1]],
      [S_out_E[0], y1, S_out_E[1]],
      [S_out_W[0], y1, S_out_W[1]],
      [0, 1, 0],
      [1, 13.5],
      [1, 0],
      [0, 0],
      [0, 13.5]
    );
    addQuad(
      [S_in_W[0], y0, S_in_W[1]],
      [S_out_W[0], y0, S_out_W[1]],
      [S_out_E[0], y0, S_out_E[1]],
      [S_in_E[0], y0, S_in_E[1]],
      [0, -1, 0],
      [1, 13.5],
      [0, 13.5],
      [0, 0],
      [1, 0]
    );
    addQuad(
      [S_out_E[0], y0, S_out_E[1]],
      [S_out_W[0], y0, S_out_W[1]],
      [S_out_W[0], y1, S_out_W[1]],
      [S_out_E[0], y1, S_out_E[1]],
      [0, 0, -1],
      [0.05, 0],
      [0.05, 13.5],
      [0.95, 13.5],
      [0.95, 0]
    );
    addQuad(
      [S_in_W[0], y0, S_in_W[1]],
      [S_in_E[0], y0, S_in_E[1]],
      [S_in_E[0], y1, S_in_E[1]],
      [S_in_W[0], y1, S_in_W[1]],
      [0, 0, 1],
      [0.05, 13.5],
      [0.05, 0],
      [0.95, 0],
      [0.95, 13.5]
    );
    addQuad(
      [S_out_E[0], y0, S_out_E[1]],
      [S_in_E[0], y0, S_in_E[1]],
      [S_in_E[0], y1, S_in_E[1]],
      [S_out_E[0], y1, S_out_E[1]],
      [1, 0, 0],
      [0.1, 0.05],
      [0.9, 0.05],
      [0.9, 0.95],
      [0.1, 0.95]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return new THREE.Mesh(geo, material);
  }
  walkwayGroup.add(createCatwalkUFrameMesh(0.13, 7.16, 7.34, catwalkGoldRailMat));
  walkwayGroup.add(createCatwalkUFrameMesh(0.1, 5.78, 7.16, darkGoldTrimMat));
  walkwayGroup.add(createCatwalkUFrameMesh(0.13, 5.68, 5.82, catwalkGoldRailMat));
  const signSouthGeo = new THREE.PlaneGeometry(26.82, 1.34);
  const ssPos = signSouthGeo.attributes.position;
  const ssUv = signSouthGeo.attributes.uv;
  if (ssPos && ssUv) {
    for (let i = 0; i < ssPos.count; i++) {
      const u = (ssPos.getX(i) + 13.41) / 26.82;
      const v = (ssPos.getY(i) + 0.67) / 1.34;
      ssUv.setXY(i, u, v);
    }
    ssUv.needsUpdate = true;
  }
  const parapetSEastCapGeo = new THREE.PlaneGeometry(2.9, 12);
  const psePos = parapetSEastCapGeo.attributes.position;
  const pseUv = parapetSEastCapGeo.attributes.uv;
  if (psePos && pseUv) {
    for (let i = 0; i < psePos.count; i++) {
      const wz = -49.45 - psePos.getX(i);
      const wy = 6 + psePos.getY(i);
      pseUv.setXY(i, (wz + 80) / 12, wy / 12);
    }
    pseUv.needsUpdate = true;
  }
  const parapetSEastCapMesh = new THREE.Mesh(parapetSEastCapGeo, catwalkBrickMat);
  parapetSEastCapMesh.position.set(-53, 6, -49.45);
  parapetSEastCapMesh.rotation.y = Math.PI / 2;
  walkwayGroup.add(parapetSEastCapMesh);
  const parapetNEastCapGeo = new THREE.PlaneGeometry(2.9, 12);
  const pnePos = parapetNEastCapGeo.attributes.position;
  const pneUv = parapetNEastCapGeo.attributes.uv;
  if (pnePos && pneUv) {
    for (let i = 0; i < pnePos.count; i++) {
      const wz = -68.55 - pnePos.getX(i);
      const wy = 6 + pnePos.getY(i);
      pneUv.setXY(i, (wz + 80) / 12, wy / 12);
    }
    pneUv.needsUpdate = true;
  }
  const parapetNEastCapMesh = new THREE.Mesh(parapetNEastCapGeo, catwalkBrickMat);
  parapetNEastCapMesh.position.set(-53, 6, -68.55);
  parapetNEastCapMesh.rotation.y = Math.PI / 2;
  walkwayGroup.add(parapetNEastCapMesh);
  const colNEastGeo = new THREE.BoxGeometry(0.28, 12.02, 0.28);
  applyColumnGoldUvs(colNEastGeo, 0.28, 12.02, 0.28);
  const colNEastMesh = new THREE.Mesh(colNEastGeo, catwalkGoldRailMat);
  colNEastMesh.position.set(-53, 6.01, -67.1);
  walkwayGroup.add(colNEastMesh);
  const colSEastGeo = new THREE.BoxGeometry(0.28, 12.02, 0.28);
  applyColumnGoldUvs(colSEastGeo, 0.28, 12.02, 0.28);
  const colSEastMesh = new THREE.Mesh(colSEastGeo, catwalkGoldRailMat);
  colSEastMesh.position.set(-53, 6.01, -50.9);
  walkwayGroup.add(colSEastMesh);
  const domeGlassGeo = new THREE.SphereGeometry(1.6, 32, 16, 0, Math.PI * 2, Math.PI - 0.285, 0.285);
  const dgPos = domeGlassGeo.attributes.position;
  const dgUv = domeGlassGeo.attributes.uv;
  if (dgPos && dgUv) {
    for (let i = 0; i < dgPos.count; i++) {
      const px = dgPos.getX(i);
      const pz = dgPos.getZ(i);
      const u = (px + 0.48) / 0.96;
      const v = (pz + 0.48) / 0.96;
      dgUv.setXY(i, u, v);
    }
    dgUv.needsUpdate = true;
  }
  domeGlassGeo.translate(0, 1.535, 0);
  const outerBezelGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.02, 36, 1, false);
  outerBezelGeo.translate(0, -0.01, 0);
  const innerBezelGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.03, 36, 1, false);
  innerBezelGeo.translate(0, -0.015, 0);
  function mergeBufferGeos(geos) {
    let totalVerts = 0;
    let totalIndices = 0;
    for (let i = 0; i < geos.length; i++) {
      totalVerts += geos[i].attributes.position.count;
      totalIndices += geos[i].index ? geos[i].index.count : 0;
    }
    const posArr = new Float32Array(totalVerts * 3);
    const normArr = new Float32Array(totalVerts * 3);
    const uvArr = new Float32Array(totalVerts * 2);
    const idxArr = totalVerts > 65535 ? new Uint32Array(totalIndices) : new Uint16Array(totalIndices);
    let vOffset = 0;
    let iOffset = 0;
    for (let i = 0; i < geos.length; i++) {
      const g = geos[i];
      if (!g.attributes.normal) g.computeVertexNormals();
      const pos = g.attributes.position;
      const norm = g.attributes.normal;
      const uv = g.attributes.uv;
      const vCount = pos.count;
      for (let j = 0; j < vCount; j++) {
        const idx3 = (vOffset + j) * 3;
        posArr[idx3] = pos.getX(j);
        posArr[idx3 + 1] = pos.getY(j);
        posArr[idx3 + 2] = pos.getZ(j);
        if (norm) {
          normArr[idx3] = norm.getX(j);
          normArr[idx3 + 1] = norm.getY(j);
          normArr[idx3 + 2] = norm.getZ(j);
        }
        if (uv) {
          const idx2 = (vOffset + j) * 2;
          uvArr[idx2] = uv.getX(j);
          uvArr[idx2 + 1] = uv.getY(j);
        }
      }
      if (g.index) {
        const idx = g.index;
        for (let j = 0; j < idx.count; j++) {
          idxArr[iOffset++] = idx.getX(j) + vOffset;
        }
      }
      vOffset += vCount;
      g.dispose();
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
    merged.setAttribute("normal", new THREE.BufferAttribute(normArr, 3));
    merged.setAttribute("uv", new THREE.BufferAttribute(uvArr, 2));
    if (totalIndices > 0) {
      merged.setIndex(new THREE.BufferAttribute(idxArr, 1));
    }
    return merged;
  }
  const bezelCombinedGeo = mergeBufferGeos([outerBezelGeo, innerBezelGeo]);
  const catwalkDoorOpenings = [
    { x: -81.6, z: -65 },
    { x: -78, z: -68.6 },
    { x: -68, z: -68.6 },
    { x: -58, z: -68.6 },
    { x: -81.6, z: -59 },
    { x: -81.6, z: -53 },
    { x: -78, z: -49.4 },
    { x: -68, z: -49.4 },
    { x: -58, z: -49.4 }
  ];
  const catwalkLightPositions = [];
  catwalkDoorOpenings.forEach(({ x, z }) => {
    catwalkLightPositions.push([x, 5.804, z]);
    catwalkLightPositions.push([x, 12, z]);
  });
  const totalCatwalkLights = catwalkLightPositions.length;
  const bezelInstancedMesh = new THREE.InstancedMesh(bezelCombinedGeo, darkGoldTrimMat, totalCatwalkLights);
  bezelInstancedMesh.name = "CatwalkDomeLightBezels";
  const domeInstancedMesh = new THREE.InstancedMesh(domeGlassGeo, champagneDomeMat, totalCatwalkLights);
  domeInstancedMesh.name = "CatwalkDomeLightGlass";
  const lightDummy = new THREE.Object3D();
  catwalkLightPositions.forEach(([lx, ly, lz], idx) => {
    lightDummy.position.set(lx, ly, lz);
    lightDummy.scale.set(1.32, 1.25, 1.32);
    lightDummy.updateMatrix();
    bezelInstancedMesh.setMatrixAt(idx, lightDummy.matrix);
    domeInstancedMesh.setMatrixAt(idx, lightDummy.matrix);
  });
  bezelInstancedMesh.instanceMatrix.needsUpdate = true;
  domeInstancedMesh.instanceMatrix.needsUpdate = true;
  boutiqueGroup.add(bezelInstancedMesh);
  boutiqueGroup.add(domeInstancedMesh);
  boutiqueGroup.add(walkwayGroup);
  const roofAwningGroup = new THREE.Group();
  const awningRoofMid = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 16.4), sharedMaterials.roofDeckMat);
  awningRoofMid.rotation.x = -Math.PI / 2;
  awningRoofMid.position.set(-81.6, 12.02, -59);
  roofAwningGroup.add(awningRoofMid);
  const awningRoofNCorner = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), sharedMaterials.roofDeckMat);
  awningRoofNCorner.rotation.x = -Math.PI / 2;
  awningRoofNCorner.position.set(-81.6, 12.02, -68.6);
  roofAwningGroup.add(awningRoofNCorner);
  const awningRoofSCorner = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), sharedMaterials.roofDeckMat);
  awningRoofSCorner.rotation.x = -Math.PI / 2;
  awningRoofSCorner.position.set(-81.6, 12.02, -49.4);
  roofAwningGroup.add(awningRoofSCorner);
  const awningRoofNorth = new THREE.Mesh(new THREE.PlaneGeometry(27.2, 2.9), sharedMaterials.roofDeckMat);
  awningRoofNorth.rotation.x = -Math.PI / 2;
  awningRoofNorth.position.set(-66.6, 12.02, -68.55);
  roofAwningGroup.add(awningRoofNorth);
  const awningRoofSouth = new THREE.Mesh(new THREE.PlaneGeometry(27.2, 2.9), sharedMaterials.roofDeckMat);
  awningRoofSouth.rotation.x = -Math.PI / 2;
  awningRoofSouth.position.set(-66.6, 12.02, -49.45);
  roofAwningGroup.add(awningRoofSouth);
  const awningSoffitMid = new THREE.Mesh(btmCeilMidGeo, pebbledLongLeatherMat);
  awningSoffitMid.rotation.x = Math.PI / 2;
  awningSoffitMid.position.set(-81.6, 12, -59);
  roofAwningGroup.add(awningSoffitMid);
  const awningSoffitNCorner = new THREE.Mesh(btmCeilNCornerGeo, pebbledLongLeatherMat);
  awningSoffitNCorner.rotation.x = Math.PI / 2;
  awningSoffitNCorner.position.set(-81.6, 12, -68.6);
  roofAwningGroup.add(awningSoffitNCorner);
  const awningSoffitSCorner = new THREE.Mesh(btmCeilSCornerGeo, pebbledLongLeatherMat);
  awningSoffitSCorner.rotation.x = Math.PI / 2;
  awningSoffitSCorner.position.set(-81.6, 12, -49.4);
  roofAwningGroup.add(awningSoffitSCorner);
  const awningSoffitNorthGeo = new THREE.PlaneGeometry(27.2, 2.9);
  applySoffitLeatherUvs(awningSoffitNorthGeo, 3, 1);
  const awningSoffitNorth = new THREE.Mesh(awningSoffitNorthGeo, pebbledLongLeatherMat);
  awningSoffitNorth.rotation.x = Math.PI / 2;
  awningSoffitNorth.position.set(-66.6, 12, -68.55);
  roofAwningGroup.add(awningSoffitNorth);
  const awningSoffitSouthGeo = new THREE.PlaneGeometry(27.2, 2.9);
  applySoffitLeatherUvs(awningSoffitSouthGeo, 3, 1);
  const awningSoffitSouth = new THREE.Mesh(awningSoffitSouthGeo, pebbledLongLeatherMat);
  awningSoffitSouth.rotation.x = Math.PI / 2;
  awningSoffitSouth.position.set(-66.6, 12, -49.45);
  roofAwningGroup.add(awningSoffitSouth);
  boutiqueGroup.add(roofAwningGroup);
  const catwalkLatticeOut = createCatwalkLattice({ isInside: false });
  boutiqueGroup.add(catwalkLatticeOut.group);
  const catwalkLatticeIn = createCatwalkLattice({ isInside: true });
  suiteInteriorGroups.get(5)?.add(catwalkLatticeIn.group);
  const roomDividersGroup = new THREE.Group();
  roomDividersGroup.name = "Sunset76RoomDividers";
  const dividerPositions = [
    // North Wing dividers (Z = -70.00 to -69.95, facing South into courtyard)
    { x: -73, zBack: -70, zFront: -69.95 },
    { x: -63, zBack: -70, zFront: -69.95 },
    // South Wing dividers (Z = -48.00 to -48.05, facing North into courtyard)
    { x: -73, zBack: -48, zFront: -48.05 },
    { x: -63, zBack: -48, zFront: -48.05 }
  ];
  dividerPositions.forEach(({ x, zBack, zFront }) => {
    const w = 0.14;
    const h = 11.96;
    const d = Math.abs(zFront - zBack);
    const cz = (zBack + zFront) / 2;
    const divGeo = new THREE.BoxGeometry(w, h, d);
    applyColumnGoldUvs(divGeo, w, h, d);
    const divMesh = new THREE.Mesh(divGeo, darkGoldTrimMat);
    divMesh.position.set(x, h / 2, cz);
    roomDividersGroup.add(divMesh);
  });
  boutiqueGroup.add(roomDividersGroup);
  const isPlayerInSuiteRoomOrDoorway = (ctrl, cameraPos) => {
    const isL1 = cameraPos.y >= 0.5 && cameraPos.y <= 4.5;
    const isL2 = cameraPos.y >= 6.5 && cameraPos.y <= 10.5;
    const isTargetFloor = ctrl.doorY === 0 && isL1 || ctrl.doorY === 6 && isL2;
    if (!isTargetFloor) return false;
    const distToDoor = Math.hypot(cameraPos.x - ctrl.doorX, cameraPos.z - ctrl.doorZ);
    if (distToDoor <= 2.2) return true;
    const px = cameraPos.x;
    const pz = cameraPos.z;
    switch (ctrl.id) {
      // North Wing Level 1
      case 1:
        return px >= -93 && px <= -83 && pz >= -80 && pz <= -59.005;
      // sunsetLobby
      case 2:
        return px >= -83 && px <= -73 && pz >= -80 && pz <= -70;
      // sunsetN71
      case 3:
        return px >= -73 && px <= -63 && pz >= -80 && pz <= -70;
      // sunsetN72
      case 4:
        return px >= -63 && px <= -53 && pz >= -80 && pz <= -70;
      // sunsetN73
      // North Wing Level 2
      case 5:
        return px >= -93 && px <= -83 && pz >= -80 && pz <= -60;
      // sunsetWBR (Women's Restroom)
      case 6:
        return px >= -83 && px <= -73 && pz >= -80 && pz <= -70;
      // sunsetN74
      case 7:
        return px >= -73 && px <= -63 && pz >= -80 && pz <= -70;
      // sunsetN75
      case 8:
        return px >= -63 && px <= -53 && pz >= -80 && pz <= -70;
      // sunsetN76
      // South Wing Level 1
      case 9:
        return px >= -93 && px <= -83 && pz >= -58.995 && pz <= -38.12;
      // sunsetDiner
      case 10:
        return px >= -83 && px <= -73 && pz >= -48 && pz <= -38;
      // sunsetS71
      case 11:
        return px >= -73 && px <= -63 && pz >= -48 && pz <= -38;
      // sunsetS72
      case 12:
        return px >= -63 && px <= -53 && pz >= -48 && pz <= -38;
      // sunsetS73
      // South Wing Level 2
      case 13:
        return px >= -93 && px <= -83 && pz >= -58 && pz <= -38;
      // sunsetMBR (Men's Restroom)
      case 14:
        return px >= -83 && px <= -73 && pz >= -48 && pz <= -38;
      // sunsetS74
      case 15:
        return px >= -73 && px <= -63 && pz >= -48 && pz <= -38;
      // sunsetS75
      case 16:
        return px >= -63 && px <= -53 && pz >= -48 && pz <= -38;
      // sunsetS76
      default:
        return false;
    }
  };
  let isLobbyTvPlaying = false;
  let lobbyTvPlayToken = 0;
  const lastLobbyPlayerPos = new THREE.Vector3(-999, -999, -999);
  const isPlayerInLobbyGroundBounds = (pos) => {
    return !stagedElevator.isPlayerRiding && pos.y >= 0.5 && pos.y < 4.8 && pos.x >= -93.05 && pos.x <= -82.95 && pos.z >= -80.05 && pos.z <= -59;
  };
  const stopLobbyTv = () => {
    lobbyTvPlayToken++;
    isLobbyTvPlaying = false;
    try {
      lobbyTvVideo.pause();
      lobbyTvVideo.currentTime = 0;
    } catch (_) {
    }
    lobbyTvVideo.muted = true;
    if (tvScreenMesh.material !== tvBlackScreenMat) {
      tvScreenMesh.material = tvBlackScreenMat;
    }
  };
  const showLobbyTvVideoIfReady = () => {
    if (isLobbyTvPlaying && isPlayerInLobbyGroundBounds(lastLobbyPlayerPos) && lobbyTvVideo.readyState >= 2) {
      if (tvScreenMesh.material !== lobbyTvVideoMat) {
        tvScreenMesh.material = lobbyTvVideoMat;
      }
      lobbyTvVideoTex.needsUpdate = true;
    }
  };
  const onLobbyTvLoadedData = () => showLobbyTvVideoIfReady();
  const onLobbyTvTimeUpdate = () => showLobbyTvVideoIfReady();
  const onLobbyTvPlaying = () => {
    if (!isPlayerInLobbyGroundBounds(lastLobbyPlayerPos) || !isLobbyTvPlaying) {
      stopLobbyTv();
    } else {
      showLobbyTvVideoIfReady();
    }
  };
  const onLobbyTvError = () => {
    if (isLobbyTvPlaying) {
      stopLobbyTv();
    }
  };
  const onLobbyTvEnded = () => {
    stopLobbyTv();
  };
  lobbyTvVideo.addEventListener("loadeddata", onLobbyTvLoadedData);
  lobbyTvVideo.addEventListener("timeupdate", onLobbyTvTimeUpdate);
  lobbyTvVideo.addEventListener("playing", onLobbyTvPlaying);
  lobbyTvVideo.addEventListener("ended", onLobbyTvEnded);
  lobbyTvVideo.addEventListener("error", onLobbyTvError);
  const toggleLobbyTv = () => {
    if (!isPlayerInLobbyGroundBounds(lastLobbyPlayerPos)) return;
    if (isLobbyTvPlaying && !lobbyTvVideo.paused) {
      stopLobbyTv();
      return;
    }
    isLobbyTvPlaying = true;
    lobbyTvVideo.muted = false;
    const token = ++lobbyTvPlayToken;
    showLobbyTvVideoIfReady();
    lobbyTvVideo.play().then(() => {
      if (token !== lobbyTvPlayToken || !isPlayerInLobbyGroundBounds(lastLobbyPlayerPos)) {
        stopLobbyTv();
        return;
      }
      showLobbyTvVideoIfReady();
    }).catch((err) => {
      if (token !== lobbyTvPlayToken) return;
      console.warn("Lobby TV playback error:", err);
      stopLobbyTv();
    });
  };
  const handleClick = (clickedObject) => {
    if (doNotPressBtn?.handleClick(clickedObject)) return true;
    if (stagedElevator.handleClick(clickedObject)) return true;
    if (lobbyRestroomWall.handleClick(clickedObject)) return true;
    let tvCheck = clickedObject;
    while (tvCheck && tvCheck !== boutiqueGroup) {
      if (tvCheck === lobbyTvGroup || tvCheck.userData?.isLobbyTv) {
        toggleLobbyTv();
        return true;
      }
      tvCheck = tvCheck.parent;
    }
    let regCheck = clickedObject;
    while (regCheck && regCheck !== boutiqueGroup) {
      if (regCheck.userData?.isCashRegister) {
        playCashRegisterChaching();
        return true;
      }
      regCheck = regCheck.parent;
    }
    if (suiteInteriorGroups.get(1)?.visible && sunsetLobby.handleClick(clickedObject)) return true;
    if (suiteInteriorGroups.get(10)?.visible && plushiePalace.handleClick(clickedObject)) return true;
    let curr = clickedObject;
    while (curr && curr !== boutiqueGroup) {
      if (curr.userData?.jukeboxButtonIndex !== void 0) {
        dinerJukebox.pressButton(curr.userData.jukeboxButtonIndex);
        return true;
      }
      if (curr.userData?.isDinerCookline) {
        toggleCooklineSizzle();
        return true;
      }
      if (curr.userData?.isShaggyShearsRadio) {
        options?.onToggleShaggyShearsRadio?.();
        return true;
      }
      if (curr.userData?.isCandyStoreRadio || curr.userData?.isDelyriaRadio || curr.userData?.isCandyRadio || curr.userData?.isDinerRadio) {
        (options?.onToggleCandyStoreRadio || options?.onToggleDinerRadio)?.();
        return true;
      }
      if (curr.name?.startsWith("DinerSaloonDoors_East") || curr.parent?.name?.startsWith("DinerSaloonDoors_East")) {
        saloonEastSwingVel += 8;
        return true;
      }
      if (curr.name?.startsWith("DinerSaloonDoors_South") || curr.parent?.name?.startsWith("DinerSaloonDoors_South")) {
        saloonSouthSwingVel += 8;
        return true;
      }
      curr = curr.parent;
    }
    return false;
  };
  let animTime = 0;
  let wasInLobbyGround = false;
  let wasInDinerGround = false;
  const enforceRoomAudioBounds = (cameraPos) => {
    lastLobbyPlayerPos.copy(cameraPos);
    const isInLobbyGround = isPlayerInLobbyGroundBounds(cameraPos);
    if (wasInLobbyGround && !isInLobbyGround) {
      sunsetLobby.stopPiano();
      stopCashRegisterChaching();
      stopLobbyTv();
    }
    wasInLobbyGround = isInLobbyGround;
    if (!isInLobbyGround || !suiteInteriorGroups.get(1)?.visible) {
      sunsetLobby.stopPiano();
      if (isLobbyTvPlaying || !lobbyTvVideo.paused || lobbyTvVideo.currentTime > 0) {
        stopLobbyTv();
      }
    }
    const isInDinerGround = !stagedElevator.isPlayerRiding && cameraPos.y >= 0.5 && cameraPos.y < 4.8 && cameraPos.x >= -93.05 && cameraPos.x <= -82.95 && cameraPos.z >= -59 && cameraPos.z <= -38;
    if (wasInDinerGround && !isInDinerGround) {
      stopSizzle();
      stopCashRegisterChaching();
      dinerJukebox.stopAudio();
    }
    wasInDinerGround = isInDinerGround;
    if ((!isInDinerGround || !suiteInteriorGroups.get(9)?.visible) && (isSizzlePlaying || !sizzleAudio.paused)) {
      stopSizzle();
    }
    if (!isInDinerGround || !suiteInteriorGroups.get(9)?.visible) {
      dinerJukebox.stopAudio();
    }
  };
  const updateDoors = (cameraPos, delta = 0.016) => {
    animTime += delta;
    lobbyFurniture.update?.(0.016);
    if (suiteInteriorGroups.get(12)?.visible) {
      animatedLavaBlobs.forEach((blob) => {
        blob.mesh.position.y += blob.dir * blob.speedY * 0.016;
        const safeSpan = Math.max(0.12, 0.65 - blob.radius * 2);
        if (blob.dir > 0 && blob.mesh.position.y >= blob.maxY) {
          blob.mesh.position.y = blob.maxY;
          blob.dir = -1;
          blob.targetX = blob.colCenterX + (Math.random() - 0.5) * safeSpan;
          blob.targetZ = blob.colCenterZ + (Math.random() - 0.5) * safeSpan;
        } else if (blob.dir < 0 && blob.mesh.position.y <= blob.minY) {
          blob.mesh.position.y = blob.minY;
          blob.dir = 1;
          blob.targetX = blob.colCenterX + (Math.random() - 0.5) * safeSpan;
          blob.targetZ = blob.colCenterZ + (Math.random() - 0.5) * safeSpan;
        }
        blob.curX = THREE.MathUtils.lerp(blob.curX, blob.targetX, 0.012);
        blob.curZ = THREE.MathUtils.lerp(blob.curZ, blob.targetZ, 0.012);
        const cycleProgress = (blob.mesh.position.y - blob.minY) / (blob.maxY - blob.minY);
        const stretch = Math.sin(cycleProgress * Math.PI) * 0.32 * blob.dir;
        const pulse = Math.sin(animTime * 2.5 + blob.phase) * 0.08;
        const sy = Math.max(0.03, (1 + stretch + pulse) * blob.radius);
        const sx = Math.max(0.03, (1 - stretch * 0.5 + pulse * 0.5) * blob.radius);
        const sz = Math.max(0.03, (1 - stretch * 0.5 - pulse * 0.5) * blob.radius);
        blob.mesh.scale.set(sx, sy, sz);
        const waveX = Math.sin(animTime * 1.1 + blob.phase) * 0.05;
        const waveZ = Math.cos(animTime * 1.3 + blob.phase) * 0.05;
        blob.mesh.position.x = THREE.MathUtils.clamp(blob.curX + waveX, blob.colCenterX - 0.35, blob.colCenterX + 0.35);
        blob.mesh.position.z = THREE.MathUtils.clamp(blob.curZ + waveZ, blob.colCenterZ - 0.35, blob.colCenterZ + 0.35);
        blob.mesh.rotation.y += 8e-3;
      });
      animatedPeaceSigns.forEach((ps) => {
        ps.group.position.y += ps.dir * ps.speedY * 0.016;
        const safeSpan = Math.max(0.12, 0.6 - ps.radius * 2);
        if (ps.dir > 0 && ps.group.position.y >= ps.maxY) {
          ps.group.position.y = ps.maxY;
          ps.dir = -1;
          ps.targetX = ps.colCenterX + (Math.random() - 0.5) * safeSpan;
          ps.targetZ = ps.colCenterZ + (Math.random() - 0.5) * safeSpan;
        } else if (ps.dir < 0 && ps.group.position.y <= ps.minY) {
          ps.group.position.y = ps.minY;
          ps.dir = 1;
          ps.targetX = ps.colCenterX + (Math.random() - 0.5) * safeSpan;
          ps.targetZ = ps.colCenterZ + (Math.random() - 0.5) * safeSpan;
        }
        ps.curX = THREE.MathUtils.lerp(ps.curX, ps.targetX, 0.01);
        ps.curZ = THREE.MathUtils.lerp(ps.curZ, ps.targetZ, 0.01);
        const waveX = Math.sin(animTime * 0.9 + ps.phase) * 0.04;
        const waveZ = Math.cos(animTime * 1.1 + ps.phase) * 0.04;
        ps.group.position.x = THREE.MathUtils.clamp(ps.curX + waveX, ps.colCenterX - 0.35, ps.colCenterX + 0.35);
        ps.group.position.z = THREE.MathUtils.clamp(ps.curZ + waveZ, ps.colCenterZ - 0.35, ps.colCenterZ + 0.35);
        ps.group.rotation.x += ps.rotSpeedX;
        ps.group.rotation.y += ps.rotSpeedY;
        ps.group.rotation.z += ps.rotSpeedZ;
      });
    }
    const isL1 = cameraPos.y >= 0.5 && cameraPos.y <= 4.5;
    const isL2 = cameraPos.y >= 6.5 && cameraPos.y <= 10.5;
    doorControllers.forEach((ctrl) => {
      const isTargetFloor = ctrl.doorY === 0 && isL1 || ctrl.doorY === 6 && isL2;
      if (!isTargetFloor) {
        if (ctrl.isOpen) {
          ctrl.isOpen = false;
          ctrl.targetOffset = 0;
        }
      } else {
        let inApproach = false;
        const perpDist = ctrl.facingDir === "E" ? Math.abs(cameraPos.x - ctrl.doorX) : Math.abs(cameraPos.z - ctrl.doorZ);
        const acrossDist = ctrl.facingDir === "E" ? Math.abs(cameraPos.z - ctrl.doorZ) : Math.abs(cameraPos.x - ctrl.doorX);
        inApproach = perpDist <= 2.5 && acrossDist <= 2.2;
        const inThreshold = perpDist <= 1.2 && acrossDist <= 2;
        if (inApproach || inThreshold) {
          if (!ctrl.isOpen) {
            ctrl.isOpen = true;
            ctrl.targetOffset = leafW + 0.1;
          }
          ctrl.openTimer = 2;
        } else if (ctrl.isOpen) {
          ctrl.openTimer = (ctrl.openTimer ?? 2) - delta;
          if (ctrl.openTimer <= 0) {
            ctrl.isOpen = false;
            ctrl.targetOffset = 0;
            ctrl.openTimer = 0;
          }
        }
      }
      const isDoorPhysicallyOpen = ctrl.isOpen || Math.abs(ctrl.leafL.position.x - -leafW / 2) > 0.02 || Math.abs(ctrl.leafR.position.x - leafW / 2) > 0.02;
      const roomGroup = suiteInteriorGroups.get(ctrl.id);
      const sLight = suiteLights.get(ctrl.id);
      let shouldBeActive = isDoorPhysicallyOpen || isPlayerInSuiteRoomOrDoorway(ctrl, cameraPos);
      if (ctrl.id === 5 || ctrl.id === 13) {
        const isPlayerInsideFloor2 = cameraPos.y >= 5.9 && cameraPos.y < 12 && cameraPos.x <= -83 && cameraPos.x >= -93 && cameraPos.z >= -80 && cameraPos.z <= -38;
        shouldBeActive = isPlayerInsideFloor2 || isDoorPhysicallyOpen;
      }
      if (ctrl.id === 1) {
        const isElevatorFloor1 = stagedElevator.currentFloor === 1 && (stagedElevator.doorsOpen || stagedElevator.isMoving || stagedElevator.isPlayerInside(cameraPos));
        shouldBeActive = isDoorPhysicallyOpen || isPlayerInSuiteRoomOrDoorway(ctrl, cameraPos) || isElevatorFloor1;
      }
      if (ctrl.id === 9) {
        shouldBeActive = isDoorPhysicallyOpen || isPlayerInSuiteRoomOrDoorway(ctrl, cameraPos);
      }
      if (roomGroup && roomGroup.visible !== shouldBeActive) {
        roomGroup.visible = shouldBeActive;
      }
      if (sLight && sLight.visible !== shouldBeActive) {
        sLight.visible = shouldBeActive;
      }
      const curL = ctrl.leafL.position.x;
      const targetL = -leafW / 2 - ctrl.targetOffset;
      ctrl.leafL.position.x = THREE.MathUtils.lerp(curL, targetL, 0.12);
      const curR = ctrl.leafR.position.x;
      const targetR = leafW / 2 + ctrl.targetOffset;
      ctrl.leafR.position.x = THREE.MathUtils.lerp(curR, targetR, 0.12);
    });
    const r5 = suiteInteriorGroups.get(5);
    const r13 = suiteInteriorGroups.get(13);
    if (r5 && r13) {
      r13.visible = r5.visible;
    }
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    if (lobbyRestroomWall.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (ladiesBathroom.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (gentsBathroom.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (sunsetLobby.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (restroomDividingWall.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (stagedElevator.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    const inLobby = candidatePos.x >= -93 && candidatePos.x <= -83 && candidatePos.z >= -80 && candidatePos.z <= -60;
    const inRoom4 = candidatePos.x >= -63 && candidatePos.x <= -53 && candidatePos.z >= -80 && candidatePos.z <= -70;
    if (curPos.y < 4 && inRoom4) {
      if (shaggyShearsRoom.loaded) {
        if (shaggyShearsRoom.checkCollision(candidatePos, curPos, playerRadius)) {
          return true;
        }
      } else if (lobbyFurniture.checkCollision(candidatePos, playerRadius)) {
        return true;
      }
    } else if (curPos.y < 4 && inLobby) {
      if (lobbyFurniture.checkCollision(candidatePos, playerRadius)) {
        return true;
      }
    }
    if (curPos.y < 4 && candidatePos.x >= -93 && candidatePos.x < -83 && candidatePos.z >= -59 && candidatePos.z <= -38.12) {
      if (dinerDining.checkCollision(candidatePos, curPos, playerRadius)) {
        return true;
      }
    }
    if (plushiePalace.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (Math.min(curPos.y, candidatePos.y) < 6) {
      const crossingL1EastWall = curPos.x >= -83 && candidatePos.x < -83 + playerRadius || curPos.x <= -83 && candidatePos.x > -83 - playerRadius;
      if (crossingL1EastWall && candidatePos.z >= -60 - playerRadius && candidatePos.z <= -58 + playerRadius) {
        return true;
      }
    }
    if (Math.min(curPos.y, candidatePos.y) < 5.9) {
      const inDividingSpanX = candidatePos.x >= -93 - playerRadius && candidatePos.x <= -83.16 + playerRadius;
      if (inDividingSpanX) {
        const crossingDividingWall = curPos.z < -59 && candidatePos.z >= -59 - playerRadius || curPos.z >= -59 && candidatePos.z < -59 + playerRadius;
        if (crossingDividingWall) {
          return true;
        }
      }
    }
    if (Math.min(curPos.y, candidatePos.y) < 5.9) {
      const inKitchenSpanX = candidatePos.x >= -93 - playerRadius && candidatePos.x <= -83.16 + playerRadius;
      if (inKitchenSpanX) {
        const crossingKitchenPartition = curPos.z < -40.6 && candidatePos.z >= -40.6 - playerRadius || curPos.z >= -40.6 && candidatePos.z < -40.6 + playerRadius;
        if (crossingKitchenPartition) {
          const inDoorway = candidatePos.x >= -90.66 + playerRadius && candidatePos.x <= -88.86 - playerRadius;
          const underHeader = Math.max(curPos.y, candidatePos.y) <= 3;
          if (!inDoorway || !underHeader) {
            return true;
          }
        }
      }
      if (candidatePos.x >= -87.82 - playerRadius && candidatePos.x <= -85.02 + playerRadius && candidatePos.z >= -40.877 - playerRadius && candidatePos.z <= -40.317 + playerRadius) {
        return true;
      }
    }
    if (candidatePos.z < -80 + playerRadius && candidatePos.x >= -93 - playerRadius && candidatePos.x <= -53 + playerRadius) {
      return true;
    }
    if (candidatePos.x < -93 + playerRadius && candidatePos.z >= -80 - playerRadius && candidatePos.z <= -60 + playerRadius) {
      return true;
    }
    if (Math.min(curPos.y, candidatePos.y) < 12) {
      const movingWestE4 = candidatePos.x < curPos.x;
      const movingEastE4 = candidatePos.x > curPos.x;
      const crossingEastWall = movingWestE4 && curPos.x >= -83 && candidatePos.x < -83 + playerRadius || movingEastE4 && curPos.x <= -83 && candidatePos.x > -83 - playerRadius;
      if (crossingEastWall && candidatePos.z >= -80 && candidatePos.z <= -60) {
        const isL2 = curPos.y > 4;
        if (isL2) {
          if (candidatePos.z < -61) {
            return true;
          }
        } else {
          const targetDoor = doorControllers.find((d) => d.id === 1);
          const inDoorOpening = Math.abs(candidatePos.z - -65) <= leafW - 0.05;
          const isPassable = targetDoor && (targetDoor.isOpen || Math.abs(targetDoor.leafL.position.x - -leafW / 2) > 0.3);
          if (!isPassable || !inDoorOpening) {
            return true;
          }
        }
      }
    }
    const crossingR4East = curPos.x >= -53 && candidatePos.x < -53 + playerRadius || curPos.x < -53 && candidatePos.x > -53 - playerRadius;
    if (crossingR4East && candidatePos.z >= -80 && candidatePos.z <= -70) {
      return true;
    }
    if (Math.min(curPos.y, candidatePos.y) < 12) {
      const dividers = [-73, -63];
      for (const divX of dividers) {
        const movingEastDiv = candidatePos.x > curPos.x;
        const movingWestDiv = candidatePos.x < curPos.x;
        const crossingDiv = movingEastDiv && curPos.x <= divX && candidatePos.x > divX - playerRadius || movingWestDiv && curPos.x >= divX && candidatePos.x < divX + playerRadius;
        if (crossingDiv && candidatePos.z >= -80 && candidatePos.z <= -70) {
          return true;
        }
      }
    }
    if (Math.min(curPos.y, candidatePos.y) < 12) {
      const r3UDesk = suiteInteriorGroups.get(3)?.userData?.delyriaUDesk;
      if (r3UDesk && candidatePos.x >= -73 && candidatePos.x <= -63 && candidatePos.z >= -80 && candidatePos.z <= -70) {
        if (r3UDesk.checkCollision(candidatePos, playerRadius)) {
          return true;
        }
      }
      const movingNorthR234 = candidatePos.z < curPos.z;
      const movingSouthR234 = candidatePos.z > curPos.z;
      const crossingSouthWallRooms234 = movingNorthR234 && curPos.z >= -70 && candidatePos.z < -70 + playerRadius || movingSouthR234 && curPos.z <= -70 && candidatePos.z > -70 - playerRadius;
      if (crossingSouthWallRooms234 && candidatePos.x >= -83 && candidatePos.x <= -53) {
        const isL2 = curPos.y > 4;
        const targetY = isL2 ? 6 : 0;
        let inAnyDoor = false;
        doorControllers.forEach((ctrl) => {
          if (ctrl.facingDir === "S" && ctrl.doorY === targetY && (ctrl.isOpen || Math.abs(ctrl.leafL.position.x - -leafW / 2) > 0.3) && Math.abs(candidatePos.x - ctrl.doorX) <= leafW - 0.05) {
            inAnyDoor = true;
          }
        });
        if (!inAnyDoor) {
          return true;
        }
      }
    }
    if (Math.min(curPos.y, candidatePos.y) < 12) {
      const isL2 = curPos.y > 4;
      if (isL2) {
        const movingWestE9 = candidatePos.x < curPos.x;
        const movingEastE9 = candidatePos.x > curPos.x;
        const crossingEastWallS5 = movingWestE9 && curPos.x >= -83 && candidatePos.x < -83 + playerRadius || movingEastE9 && curPos.x <= -83 && candidatePos.x > -83 - playerRadius;
        if (crossingEastWallS5 && candidatePos.z >= -58 && candidatePos.z <= -48) {
          if (candidatePos.z > -57) {
            return true;
          }
        }
      } else {
        const movingWestE9 = candidatePos.x < curPos.x;
        const movingEastE9 = candidatePos.x > curPos.x;
        const crossingEastWallDiner = movingWestE9 && curPos.x >= -83 && candidatePos.x < -83 + playerRadius || movingEastE9 && curPos.x <= -83 && candidatePos.x > -83 - playerRadius;
        if (crossingEastWallDiner && candidatePos.z >= -59 && candidatePos.z <= -38.12) {
          const targetDoor = doorControllers.find((d) => d.id === 9);
          const inDoorOpening = Math.abs(candidatePos.z - -53) <= leafW - 0.05;
          const isPassable = targetDoor && (targetDoor.isOpen || Math.abs(targetDoor.leafL.position.x - -leafW / 2) > 0.3);
          if (!isPassable || !inDoorOpening) {
            return true;
          }
        }
      }
    }
    const crossingR8East = curPos.x >= -53 && candidatePos.x < -53 + playerRadius || curPos.x < -53 && candidatePos.x > -53 - playerRadius;
    if (crossingR8East && candidatePos.z >= -48 && candidatePos.z <= -38) {
      return true;
    }
    const crossingEastTerm = curPos.x >= -53 && candidatePos.x < -53 + playerRadius || curPos.x < -53 && candidatePos.x > -53 - playerRadius;
    if (crossingEastTerm) {
      const inNTerm = candidatePos.z >= -70 - playerRadius && candidatePos.z <= -67 + playerRadius;
      const inSTerm = candidatePos.z >= -51 - playerRadius && candidatePos.z <= -48 + playerRadius;
      if (inNTerm || inSTerm) return true;
    }
    if (Math.min(curPos.y, candidatePos.y) < 12) {
      const mirroredDividers = [-83, -73, -63];
      for (const divX of mirroredDividers) {
        const movingEastMDiv = candidatePos.x > curPos.x;
        const movingWestMDiv = candidatePos.x < curPos.x;
        const crossingDiv = movingEastMDiv && curPos.x <= divX && candidatePos.x > divX - playerRadius || movingWestMDiv && curPos.x >= divX && candidatePos.x < divX + playerRadius;
        if (crossingDiv && candidatePos.z >= -48 && candidatePos.z <= -38) {
          return true;
        }
      }
    }
    if (Math.min(curPos.y, candidatePos.y) < 12) {
      const movingSouthR678 = candidatePos.z > curPos.z;
      const movingNorthR678 = candidatePos.z < curPos.z;
      const crossingNorthWallRooms678 = movingSouthR678 && curPos.z <= -48 && candidatePos.z > -48 - playerRadius || movingNorthR678 && curPos.z >= -48 && candidatePos.z < -48 + playerRadius;
      if (crossingNorthWallRooms678 && candidatePos.x >= -83 && candidatePos.x <= -53) {
        const isL2 = curPos.y > 4;
        const targetY = isL2 ? 6 : 0;
        let inAnyDoor = false;
        doorControllers.forEach((ctrl) => {
          if (ctrl.facingDir === "N" && ctrl.doorY === targetY && (ctrl.isOpen || Math.abs(ctrl.leafL.position.x - -leafW / 2) > 0.3) && Math.abs(candidatePos.x - ctrl.doorX) <= leafW - 0.05) {
            inAnyDoor = true;
          }
        });
        if (!inAnyDoor) {
          return true;
        }
      }
    }
    if (candidatePos.y < 6) {
      if (candidatePos.x >= -62.99 - playerRadius && candidatePos.x <= -61.99 + playerRadius && candidatePos.z >= -47.84 - playerRadius && candidatePos.z <= -46.84 + playerRadius) {
        return true;
      }
      if (candidatePos.x >= -54.03 - playerRadius && candidatePos.x <= -53.03 + playerRadius && candidatePos.z >= -47.84 - playerRadius && candidatePos.z <= -46.84 + playerRadius) {
        return true;
      }
    }
    if (curPos.y > 4 && curPos.y < 12) {
      if (candidatePos.x > -53.2 - playerRadius) {
        const inNorthExt = candidatePos.z >= -70 - playerRadius && candidatePos.z <= -67 + playerRadius;
        const inSouthExt = candidatePos.z >= -51 - playerRadius && candidatePos.z <= -48 + playerRadius;
        if (inNorthExt || inSouthExt) return true;
      }
      if (candidatePos.z > -67.2 - playerRadius && candidatePos.z < -66.8 && candidatePos.x >= -80.2 - playerRadius && candidatePos.x <= -53 + playerRadius) {
        return true;
      }
      if (candidatePos.z < -50.8 + playerRadius && candidatePos.z > -51.2 && candidatePos.x >= -80.2 - playerRadius && candidatePos.x <= -53 + playerRadius) {
        return true;
      }
      if (candidatePos.x > -80.2 - playerRadius && candidatePos.x < -79.8 && candidatePos.z >= -67.2 && candidatePos.z <= -50.8) {
        return true;
      }
    }
    return false;
  };
  const robotWallGroup = suiteInteriorGroups.get(2);
  if (robotWallGroup) {
    const robotWallTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/reggies-robots/textures/regwallpaper.jpg");
    robotWallTex.wrapS = THREE.RepeatWrapping;
    robotWallTex.wrapT = THREE.ClampToEdgeWrapping;
    robotWallTex.repeat.set(2, 1);
    robotWallTex.colorSpace = THREE.SRGBColorSpace;
    robotWallTex.anisotropy = 8;
    const robotWallMat = new THREE.MeshBasicMaterial({ map: robotWallTex, side: THREE.FrontSide, fog: false });
    const bounds = new THREE.Box3(), vertex = new THREE.Vector3();
    const west = -82.995, east = -73.005, north = -79.99, south = -70.16;
    robotWallGroup.updateWorldMatrix(true, true);
    robotWallGroup.traverse((object) => {
      const mesh = object;
      if (!mesh.isMesh || mesh.material !== hotelWallMat || mesh.geometry.type !== "PlaneGeometry") return;
      bounds.setFromObject(mesh);
      const flatX = bounds.max.x - bounds.min.x < 1e-3, flatZ = bounds.max.z - bounds.min.z < 1e-3;
      if (bounds.max.y - bounds.min.y < 1.9 || !flatX && !flatZ) return;
      const x = (bounds.min.x + bounds.max.x) / 2, z = (bounds.min.z + bounds.max.z) / 2;
      const face = flatZ && Math.abs(z - north) < 0.03 ? "N" : flatZ && Math.abs(z - south) < 0.03 ? "S" : flatX && Math.abs(x - west) < 0.03 ? "W" : flatX && Math.abs(x - east) < 0.03 ? "E" : null;
      if (!face) return;
      const position = mesh.geometry.getAttribute("position"), uv = mesh.geometry.getAttribute("uv");
      for (let i = 0; i < position.count; i++) {
        vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
        const u = face === "N" ? (vertex.x - west) / (east - west) : face === "E" ? 1 + (vertex.z - north) / (south - north) : face === "S" ? 2 + (east - vertex.x) / (east - west) : 3 + (south - vertex.z) / (south - north);
        uv.setXY(i, u, vertex.y / 6);
      }
      uv.needsUpdate = true;
      mesh.material = robotWallMat;
      mesh.userData.robotWallpaperFace = face;
    });
  }
  const arcadeWallGroup = suiteInteriorGroups.get(11);
  if (arcadeWallGroup) {
    const bounds = new THREE.Box3(), vertex = new THREE.Vector3();
    const west = -72.995, east = -63.005, north = -47.84, south = -38;
    arcadeWallGroup.updateWorldMatrix(true, true);
    arcadeWallGroup.traverse((object) => {
      const mesh = object;
      if (!mesh.isMesh || mesh.material !== arcadeWallMat || mesh.geometry.type !== "PlaneGeometry") return;
      bounds.setFromObject(mesh);
      const flatX = bounds.max.x - bounds.min.x < 1e-3, flatZ = bounds.max.z - bounds.min.z < 1e-3;
      if (bounds.max.y - bounds.min.y < 1.9 || !flatX && !flatZ) return;
      const x = (bounds.min.x + bounds.max.x) / 2, z = (bounds.min.z + bounds.max.z) / 2;
      const face = flatZ && Math.abs(z - north) < 0.03 ? "N" : flatZ && Math.abs(z - south) < 0.03 ? "S" : flatX && Math.abs(x - west) < 0.03 ? "W" : flatX && Math.abs(x - east) < 0.03 ? "E" : null;
      if (!face) return;
      const position = mesh.geometry.getAttribute("position"), uv = mesh.geometry.getAttribute("uv");
      for (let i = 0; i < position.count; i++) {
        vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
        const u = face === "N" ? (vertex.x - west) / (east - west) : face === "E" ? 1 + (vertex.z - north) / (south - north) : face === "S" ? 2 + (east - vertex.x) / (east - west) : 3 + (south - vertex.z) / (south - north);
        uv.setXY(i, u, vertex.y / 6);
      }
      uv.needsUpdate = true;
      mesh.userData.arcadeWallpaperFace = face;
    });
  }
  const UPSTAIRS_HOTEL_ROOM_BOUNDS = [
    { id: 6, west: -82.995, east: -73.005, north: -79.99, south: -70.16, mat: room74WallMat },
    { id: 7, west: -72.995, east: -63.005, north: -79.99, south: -70.16, mat: room75WallMat },
    { id: 8, west: -62.995, east: -53.01, north: -79.99, south: -70.16, mat: hotelWallMat },
    { id: 14, west: -82.995, east: -73.005, north: -47.84, south: -38, mat: hotelWallMat },
    { id: 15, west: -72.995, east: -63.005, north: -47.84, south: -38, mat: hotelWallMat },
    { id: 16, west: -62.995, east: -53.01, north: -47.84, south: -38, mat: hotelWallMat }
  ];
  {
    const bounds = new THREE.Box3(), vertex = new THREE.Vector3();
    for (const roomCfg of UPSTAIRS_HOTEL_ROOM_BOUNDS) {
      const roomGrp = suiteInteriorGroups.get(roomCfg.id);
      if (!roomGrp) continue;
      const { west, east, north, south, mat } = roomCfg;
      roomGrp.updateWorldMatrix(true, true);
      roomGrp.traverse((object) => {
        const mesh = object;
        if (!mesh.isMesh || mesh.material !== mat) return;
        bounds.setFromObject(mesh);
        const flatX = bounds.max.x - bounds.min.x < 1e-3;
        const flatZ = bounds.max.z - bounds.min.z < 1e-3;
        if (bounds.max.y - bounds.min.y < 1.9 || !flatX && !flatZ) return;
        const x = (bounds.min.x + bounds.max.x) / 2;
        const z = (bounds.min.z + bounds.max.z) / 2;
        const face = flatZ && Math.abs(z - north) < 0.03 ? "N" : flatZ && Math.abs(z - south) < 0.03 ? "S" : flatX && Math.abs(x - west) < 0.03 ? "W" : flatX && Math.abs(x - east) < 0.03 ? "E" : null;
        if (!face) return;
        const position = mesh.geometry.getAttribute("position");
        const uv = mesh.geometry.getAttribute("uv");
        if (!position || !uv) return;
        for (let i = 0; i < position.count; i++) {
          vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
          const u = face === "N" ? (vertex.x - west) / (east - west) * 2 : face === "E" ? 2 + (vertex.z - north) / (south - north) * 2 : face === "S" ? 4 + (east - vertex.x) / (east - west) * 2 : 6 + (south - vertex.z) / (south - north) * 2;
          const v = (vertex.y - 6) / 6;
          uv.setXY(i, u, v);
        }
        uv.needsUpdate = true;
      });
    }
  }
  const shaggyShearsRoom = createShaggyShearsRoomLoader(
    suiteInteriorGroups.get(4),
    (loaded, info) => {
      lobbyFurniture.loungeGroup.visible = !loaded;
      if (room4OldFloor) room4OldFloor.visible = !(loaded && !!info?.hasFloor);
      if (room4OldNorthWall) room4OldNorthWall.visible = !(loaded && !!info?.hasNorthWall);
      if (room4OldEastWall) room4OldEastWall.visible = !(loaded && !!info?.hasEastWall);
      if (room4OldWestWall) room4OldWestWall.visible = !(loaded && !!info?.hasWestWall);
      const hideNWETrims = loaded && !!info?.hasNorthWall && !!info?.hasEastWall && !!info?.hasWestWall;
      room4OldNWETrims.forEach((m) => {
        m.visible = !hideNWETrims;
      });
      const hideCeil = loaded && !!info?.hasCeiling;
      if (room4OldCeil) room4OldCeil.visible = !hideCeil;
      const hideSouth = loaded && !!info?.hasSouthWall;
      room4OldSouthWalls.forEach((m) => {
        m.visible = true;
      });
      room4OldSouthTrims.forEach((m) => {
        m.visible = !hideSouth;
      });
    }
  );
  const stagedElevator = createTripleElevator(textureLoader, {
    hotelWallMat
  });
  boutiqueGroup.add(stagedElevator.group);
  const update = (delta, cameraPos, dayFactor = 1) => {
    updateDoors(cameraPos, delta);
    shaggyShearsRoom.update(delta, cameraPos);
    const isNight = dayFactor < 0.5;
    if (dinerWindowNight !== isNight) {
      dinerWindowNight = isNight;
      scenicWindow?.userData.setNight(isNight);
    }
    scenicWindow?.userData.update(delta);
    enforceRoomAudioBounds(cameraPos);
    if (suiteInteriorGroups.get(1)?.visible) {
      lobbyRestroomWall.update(delta, cameraPos);
      ladiesBathroom.update(delta, cameraPos);
      gentsBathroom.update(delta, cameraPos);
      if (!stagedElevator.isPlayerRiding && cameraPos.y < 4.8) {
        sunsetLobby.update(delta, cameraPos);
      }
      if (isLobbyTvPlaying) {
        showLobbyTvVideoIfReady();
      }
    }
    if (suiteInteriorGroups.get(3)?.visible) {
      doNotPressBtn?.update(delta);
      const isMalfunctioning = !!doNotPressBtn?.isMalfunctionActive;
      const r3NorthScreen = suiteInteriorGroups.get(3)?.userData?.r3NorthScreen;
      const r3WestScreen = suiteInteriorGroups.get(3)?.userData?.r3WestScreen;
      const r3EastScreen = suiteInteriorGroups.get(3)?.userData?.r3EastScreen;
      const r3UDesk = suiteInteriorGroups.get(3)?.userData?.delyriaUDesk;
      r3UDesk?.update?.(delta, isMalfunctioning);
      if (!isMalfunctioning) {
        if (r3NorthScreen && r3NorthScreen.visible) r3NorthScreen.visible = false;
        if (r3WestScreen && r3WestScreen.visible) r3WestScreen.visible = false;
        if (r3EastScreen && r3EastScreen.visible) r3EastScreen.visible = false;
        if (!rickRollVideo.paused || rickRollVideo.currentTime > 0) {
          try {
            rickRollVideo.pause();
            rickRollVideo.currentTime = 0;
          } catch (_) {
          }
        }
        const swSlab = suiteInteriorGroups.get(3)?.userData?.swSlabMesh;
        const seSlab = suiteInteriorGroups.get(3)?.userData?.seSlabMesh;
        const nwSlab = suiteInteriorGroups.get(3)?.userData?.nwSlabMesh;
        const neSlab = suiteInteriorGroups.get(3)?.userData?.neSlabMesh;
        if (swSlab && seSlab) {
          swSlab.position.z = -74.5;
          seSlab.position.z = -74.5;
        }
        if (nwSlab && neSlab) {
          nwSlab.position.x = -70;
          neSlab.position.x = -66;
        }
      } else {
        if (r3NorthScreen && !r3NorthScreen.visible) r3NorthScreen.visible = true;
        if (r3WestScreen && !r3WestScreen.visible) r3WestScreen.visible = true;
        if (r3EastScreen && !r3EastScreen.visible) r3EastScreen.visible = true;
        if (rickRollVideo.ended) {
          try {
            rickRollVideo.currentTime = 0;
          } catch (_) {
          }
        }
        if (rickRollVideo.paused && !rickRollPlayPending) {
          rickRollPlayPending = true;
          rickRollVideo.play().catch((err) => {
            console.warn("Rickroll video play error:", err);
          }).finally(() => {
            rickRollPlayPending = false;
          });
        }
        if (rickRollVideo.readyState >= 2) {
          rickRollVideoTex.needsUpdate = true;
        }
        const cosmicBounce = suiteInteriorGroups.get(3)?.userData?.cosmicBounce;
        cosmicBounce?.update?.(delta);
        dancingBanana?.update(performance.now() * 1e-3);
        dancingPickle?.update(performance.now() * 1e-3);
        room3WallTex.offset.x = room3WallTex.offset.x - 0.01 * delta;
        room3CeilTex.rotation = 0;
        const floorOffsetZ = Math.sin(animTime * 1.1424) * 0.4;
        const floorOffsetX = Math.sin(animTime * 1.1424) * 0.4;
        const swSlab = suiteInteriorGroups.get(3)?.userData?.swSlabMesh;
        const seSlab = suiteInteriorGroups.get(3)?.userData?.seSlabMesh;
        const nwSlab = suiteInteriorGroups.get(3)?.userData?.nwSlabMesh;
        const neSlab = suiteInteriorGroups.get(3)?.userData?.neSlabMesh;
        if (swSlab && seSlab) {
          swSlab.position.z = -74.5 + floorOffsetZ;
          seSlab.position.z = -74.5 - floorOffsetZ;
        }
        if (nwSlab && neSlab) {
          nwSlab.position.x = -70 + floorOffsetX;
          neSlab.position.x = -66 - floorOffsetX;
        }
        const r3GlitterObj = suiteInteriorGroups.get(3)?.getObjectByName("DiscoGlitterRain");
        if (r3GlitterObj?.userData?.glitterSystem) {
          r3GlitterObj.userData.glitterSystem.update(delta, performance.now() * 1e-3);
        }
        const saturnLightObj = suiteInteriorGroups.get(3)?.userData?.saturnLight;
        if (saturnLightObj?.userData?.rotatingPivot) {
          saturnLightObj.userData.rotatingPivot.rotation.y += delta * 0.2;
        }
        const kineticTiles = suiteInteriorGroups.get(3)?.userData?.r3KineticTiles;
        if (kineticTiles) {
          kineticTiles.forEach((tile) => {
            tile.mesh.rotation.y += tile.dir * 0.75 * delta;
          });
        }
        const meltingDrips = suiteInteriorGroups.get(3)?.userData?.meltingDrips;
        meltingDrips?.update?.(delta);
      }
    }
    if (suiteInteriorGroups.get(9)?.visible) {
      dinerFan.update(delta * 60);
      dinerJukebox.update(delta);
      if (saloonEastLeftWing && saloonEastRightWing) {
        const distDoorX = Math.abs(cameraPos.x - -85.5);
        const distDoorZ = Math.abs(cameraPos.z - -49.21);
        const onDinerLevel = cameraPos.y >= 0.5 && cameraPos.y <= 3.5;
        let targetAngle = 0;
        if (onDinerLevel && distDoorZ <= 1.2 && distDoorX <= 1.6) {
          targetAngle = cameraPos.x < -85.5 ? 1.35 : -1.35;
        }
        const springK = 28;
        const damping = 5.2;
        const force = -springK * (saloonEastSwingAngle - targetAngle) - damping * saloonEastSwingVel;
        saloonEastSwingVel += force * delta;
        saloonEastSwingAngle += saloonEastSwingVel * delta;
        saloonEastLeftWing.rotation.y = -saloonEastSwingAngle;
        saloonEastRightWing.rotation.y = saloonEastSwingAngle;
      }
      if (saloonSouthLeftWing && saloonSouthRightWing) {
        const distDoorX = Math.abs(cameraPos.x - -89.78);
        const distDoorZ = Math.abs(cameraPos.z - -42.98);
        const onDinerLevel = cameraPos.y >= 0.5 && cameraPos.y <= 3.5;
        let targetAngle = 0;
        if (onDinerLevel && distDoorX <= 1.2 && distDoorZ <= 1.6) {
          targetAngle = cameraPos.z < -42.98 ? 1.35 : -1.35;
        }
        const springK = 28;
        const damping = 5.2;
        const force = -springK * (saloonSouthSwingAngle - targetAngle) - damping * saloonSouthSwingVel;
        saloonSouthSwingVel += force * delta;
        saloonSouthSwingAngle += saloonSouthSwingVel * delta;
        saloonSouthLeftWing.rotation.y = -saloonSouthSwingAngle;
        saloonSouthRightWing.rotation.y = saloonSouthSwingAngle;
      }
    }
    stagedElevator.update(delta, cameraPos);
    if (suiteInteriorGroups.get(10)?.visible) {
      plushiePalace.update(delta, cameraPos);
      plushieClouds.update(delta);
    }
  };
  const isPlayerInGroundFloor = (pos) => {
    const isGroundY = pos.y < 5.9;
    const inLobbyDinerSpan = pos.x >= -93.5 && pos.x <= -82.5 && pos.z >= -80.5 && pos.z <= -37.5;
    return isGroundY && inLobbyDinerSpan;
  };
  const getRoom3CarrierDelta = (playerPos, dt) => {
    if (!doNotPressBtn?.isMalfunctionActive) return { dx: 0, dz: 0 };
    const isGrounded = Math.abs(playerPos.y - 2.0055) <= 0.06;
    const inRoom3X = playerPos.x >= -71.7 && playerPos.x <= -64.3;
    const inRoom3Z = playerPos.z >= -78.65 && playerPos.z <= -70.2;
    if (!isGrounded || !inRoom3X || !inRoom3Z) return { dx: 0, dz: 0 };
    const DISC_R = 0.67;
    const discZs = [-70.7975, -72.2325, -73.6675, -75.1025, -76.5375, -77.9725];
    const onDisc = discZs.some((dz2) => Math.hypot(playerPos.x - -68, playerPos.z - dz2) <= DISC_R);
    if (onDisc) return { dx: 0, dz: 0 };
    const deltaZ_mesh = Math.sin((animTime + dt) * 1.1424) * 0.4 - Math.sin(animTime * 1.1424) * 0.4;
    const deltaX_mesh = Math.sin((animTime + dt) * 1.1424) * 0.4 - Math.sin(animTime * 1.1424) * 0.4;
    const Z_SPLIT = -74.385;
    const X_SEAM = -68;
    const W_R = 0.35;
    let w_south = 0;
    const dz_split = playerPos.z - Z_SPLIT;
    if (dz_split >= W_R) {
      w_south = 1;
    } else if (dz_split <= -W_R) {
      w_south = 0;
    } else {
      const tz = (dz_split / W_R + 1) * 0.5;
      w_south = tz * tz * (3 - 2 * tz);
    }
    const w_north = 1 - w_south;
    let w_east = 0;
    const dx_seam = playerPos.x - X_SEAM;
    if (dx_seam >= W_R) {
      w_east = 1;
    } else if (dx_seam <= -W_R) {
      w_east = 0;
    } else {
      const tx = (dx_seam / W_R + 1) * 0.5;
      w_east = tx * tx * (3 - 2 * tx);
    }
    const w_west = 1 - w_east;
    const lateralFactor = w_west - w_east;
    const dx = w_north * lateralFactor * deltaX_mesh;
    const dz = w_south * lateralFactor * deltaZ_mesh;
    return { dx, dz };
  };
  const getRoom3CarrierDeltaZ = (playerPos, dt) => {
    return getRoom3CarrierDelta(playerPos, dt).dz;
  };
  const resetDoNotPressButton = () => {
    room3ButtonEffects.visible = false;
    const glitterObj = suiteInteriorGroups.get(3)?.getObjectByName("DiscoGlitterRain");
    if (glitterObj) glitterObj.visible = false;
    doNotPressBtn?.reset();
    const r3NorthScreen = suiteInteriorGroups.get(3)?.userData?.r3NorthScreen;
    const r3WestScreen = suiteInteriorGroups.get(3)?.userData?.r3WestScreen;
    const r3EastScreen = suiteInteriorGroups.get(3)?.userData?.r3EastScreen;
    if (r3NorthScreen) r3NorthScreen.visible = false;
    if (r3WestScreen) r3WestScreen.visible = false;
    if (r3EastScreen) r3EastScreen.visible = false;
    const r3UDesk = suiteInteriorGroups.get(3)?.userData?.delyriaUDesk;
    r3UDesk?.resetCashiers?.();
    if (!rickRollVideo.paused || rickRollVideo.currentTime > 0) {
      try {
        rickRollVideo.pause();
        rickRollVideo.currentTime = 0;
      } catch (_) {
      }
    }
    const swSlab = suiteInteriorGroups.get(3)?.userData?.swSlabMesh;
    const seSlab = suiteInteriorGroups.get(3)?.userData?.seSlabMesh;
    const nwSlab = suiteInteriorGroups.get(3)?.userData?.nwSlabMesh;
    const neSlab = suiteInteriorGroups.get(3)?.userData?.neSlabMesh;
    if (swSlab && seSlab) {
      swSlab.position.z = -74.5;
      seSlab.position.z = -74.5;
    }
    if (nwSlab && neSlab) {
      nwSlab.position.x = -70;
      neSlab.position.x = -66;
    }
  };
  const resetRoom3FloorSlabsIfIdle = () => {
    if (doNotPressBtn?.isMalfunctionActive) return;
    const swSlab = suiteInteriorGroups.get(3)?.userData?.swSlabMesh;
    const seSlab = suiteInteriorGroups.get(3)?.userData?.seSlabMesh;
    const nwSlab = suiteInteriorGroups.get(3)?.userData?.nwSlabMesh;
    const neSlab = suiteInteriorGroups.get(3)?.userData?.neSlabMesh;
    if (swSlab && seSlab) {
      swSlab.position.z = -74.5;
      seSlab.position.z = -74.5;
    }
    if (nwSlab && neSlab) {
      nwSlab.position.x = -70;
      neSlab.position.x = -66;
    }
  };
  const deactivateGreenButton = () => {
    doNotPressBtn?.deactivateGreen();
  };
  const deactivateYellowButton = () => {
    doNotPressBtn?.deactivateYellow();
  };
  const deactivateRedButton = () => {
    doNotPressBtn?.deactivateRed();
    resetRoom3FloorSlabsIfIdle();
  };
  const stopLobbyPiano = () => {
    sunsetLobby.stopPiano();
  };
  const dispose = () => {
    shaggyShearsRoom.dispose();
    proceduralUnregisters.forEach((unreg) => unreg());
    proceduralUnregisters.length = 0;
    boutiqueGroup.removeFromParent();
    const r3UserData = suiteInteriorGroups.get(3)?.userData;
    if (r3UserData?.southMovingFloorMat) {
      r3UserData.southMovingFloorMat.dispose();
    }
    if (r3UserData?.nwMovingFloorMat) {
      r3UserData.nwMovingFloorMat.dispose();
    }
    if (r3UserData?.neMovingFloorMat) {
      r3UserData.neMovingFloorMat.dispose();
    }
    if (r3UserData?.r3SubfloorGeo) {
      r3UserData.r3SubfloorGeo.dispose();
    }
    if (r3UserData?.r3OverlayGeo) {
      r3UserData.r3OverlayGeo.dispose();
    }
    if (r3UserData?.swSlabGeo) {
      r3UserData.swSlabGeo.dispose();
    }
    if (r3UserData?.seSlabGeo) {
      r3UserData.seSlabGeo.dispose();
    }
    if (r3UserData?.nwSlabGeo) {
      r3UserData.nwSlabGeo.dispose();
    }
    if (r3UserData?.neSlabGeo) {
      r3UserData.neSlabGeo.dispose();
    }
    catwalkLatticeOut.dispose();
    catwalkLatticeIn.dispose();
    restroomDividingWall.dispose();
    lobbyCrown.dispose();
    lobbySkirting.dispose();
    lobbyRestroomWall.dispose();
    ladiesBathroom.dispose();
    gentsBathroom.dispose();
    sunsetLobby.dispose();
    try {
      rickRollVideo.pause();
      rickRollVideo.src = "";
      rickRollVideo.load();
    } catch (_) {
    }
    rickRollVideoTex.dispose();
    rickRollVideoMat.dispose();
    stopLobbyTv();
    lobbyTvVideo.removeEventListener("loadeddata", onLobbyTvLoadedData);
    lobbyTvVideo.removeEventListener("timeupdate", onLobbyTvTimeUpdate);
    lobbyTvVideo.removeEventListener("playing", onLobbyTvPlaying);
    lobbyTvVideo.removeEventListener("ended", onLobbyTvEnded);
    lobbyTvVideo.removeEventListener("error", onLobbyTvError);
    try {
      lobbyTvVideo.src = "";
      lobbyTvVideo.load();
    } catch (_) {
    }
    lobbyTvVideoTex.dispose();
    lobbyTvVideoMat.dispose();
    stopSizzle();
    sizzleAudio.removeEventListener("ended", onSizzleEnded);
    sizzleAudio.removeEventListener("error", onSizzleError);
    try {
      sizzleAudio.src = "";
      sizzleAudio.load();
    } catch (_) {
    }
    dinerFan.dispose();
    dinerDining.dispose();
    dinerJukebox.dispose();
    plushiePalace.dispose();
    plushieClouds.dispose();
    dinerSaloonDoorsEast.userData?.dispose?.();
    dinerSaloonDoorsSouth.userData?.dispose?.();
    releaseSaloonDoorMaterialAccess();
    const r3UDesk = suiteInteriorGroups.get(3)?.userData?.delyriaUDesk;
    r3UDesk?.dispose();
    const cosmicBounce = suiteInteriorGroups.get(3)?.userData?.cosmicBounce;
    cosmicBounce?.dispose?.();
    const meltingDrips = suiteInteriorGroups.get(3)?.userData?.meltingDrips;
    meltingDrips?.dispose?.();
    dancingBanana?.dispose();
    dancingBanana = null;
    dancingPickle?.dispose();
    dancingPickle = null;
    doNotPressBtn?.dispose();
    doNotPressBtn = null;
    const sharedSet = /* @__PURE__ */ new Set([
      sharedMaterials.ext12mBrickMat,
      sharedMaterials.casingWoodMat,
      sharedMaterials.roofDeckMat,
      darkGoldTrimMat,
      champagneGoldTrimMat,
      champagneDomeMat
    ]);
    boutiqueGroup.traverse((obj) => {
      if (obj.isMesh) {
        const mesh = obj;
        if (mesh.geometry) {
          mesh.geometry.dispose();
        }
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            if (!sharedSet.has(m)) {
              const matWithTexture = m;
              if (matWithTexture.map) matWithTexture.map.dispose();
              m.dispose();
            }
          });
        }
      }
    });
    room4WallTex.dispose();
    room4WallMat.dispose();
    room3WallTex.dispose();
    room3WallMat.dispose();
    room3CeilTex.dispose();
    room3CeilMat.dispose();
    room3FloorLogoTex.dispose();
    room3FloorLogoMat.dispose();
    room3FloorStarTex.dispose();
    room3FloorStarMat.dispose();
    lobbyWallTex.dispose();
    lobbyWallMat.dispose();
    suite76DoorTex.dispose();
    hotelLobbyDoorTex.dispose();
    dinerDoorDisposed = true;
    dinerDoorTex.dispose();
    dinerDoorMat.dispose();
    dinerInnerDoorDisposed = true;
    dinerInnerDoorTex.dispose();
    dinerInnerDoorMat.dispose();
    dinerFloorTex.dispose();
    dinerFloorMat.dispose();
    dinerWallDisposed = true;
    dinerWallTex.dispose();
    dinerWallMat.dispose();
    dinerWindowDisposed = true;
    scenicWindow?.userData.dispose();
    funkyFindsDoorTex.dispose();
    funkyFindsDoorMat.dispose();
    funkyFindsWallTex.dispose();
    funkyFindsWallMat.dispose();
    arcadeDoorTex.dispose();
    arcadeDoorMat.dispose();
    arcadeWallTex.dispose();
    arcadeWallMat.dispose();
    plushiePalaceDoorTex.dispose();
    plushiePalaceDoorMat.dispose();
    plushieInsideDoorDisposed = true;
    plushiePalaceInsideDoorTex.dispose();
    plushiePalaceInsideDoorMat.dispose();
    arcadeFloorTex.dispose();
    arcadeFloorMat.dispose();
    retroRoadCarpetTex.dispose();
    retroRoadCarpetMat.dispose();
    delyriaDelightsDoorTex.dispose();
    delyriaDelightsDoorMat.dispose();
    shaggyShearsDoorTex.dispose();
    shaggyShearsDoorMat.dispose();
    reggysRobotsDoorTex.dispose();
    reggysRobotsDoorMat.dispose();
    hotelYellowShagTex.dispose();
    room10CloudRoofTex.dispose();
    room10CloudRoofMat.dispose();
    room10FloorTex.dispose();
    room10FloorMat.dispose();
    room10WallTex.dispose();
    room10WallMat.dispose();
    plushieTrimTex.dispose();
    plushieTrimMat.dispose();
    room7174Tex.dispose();
    room7275Tex.dispose();
    hotelWallTex.dispose();
    room74WallTex.dispose();
    room74WallMat.dispose();
    room74CarpetTex.dispose();
    room74CarpetMat.dispose();
    room75WallTex.dispose();
    room75WallMat.dispose();
    herringboneAlleyTex.dispose();
    plaqueMatCache.forEach((mat) => {
      if (mat.map) mat.map.dispose();
      mat.dispose();
    });
    plaqueMatCache.clear();
  };
  return {
    group: boutiqueGroup,
    update,
    checkCollision,
    handleClick,
    lobbyFurniture,
    tripleElevator: stagedElevator,
    stagedElevator,
    isPlayerInGroundFloor,
    getRoom3CarrierDelta,
    getRoom3CarrierDeltaZ,
    resetDoNotPressButton,
    deactivateGreenButton,
    deactivateYellowButton,
    deactivateRedButton,
    stopLobbyPiano,
    pressClawButton: (clickedObject) => !!suiteInteriorGroups.get(10)?.visible && plushiePalace.pressClawButton(clickedObject),
    releaseClawButtons: () => {
      plushiePalace.releaseClawButtons();
    },
    enforceRoomAudioBounds,
    dispose
  };
}

// firehouseStation.ts
export function createFirehouseStation({ THREE, WINDOW_WIDTH, WINDOW_HEIGHT, pebbledLongLeatherMat, createDoorCasingMesh, darkGoldTrimMat, texturedBlackBasicMat, theaterPrivacyGlassMat, winOuterGoldFrameGeo, winBlackFrameAndCrossGeo, windowMullionBlackMat, createMiteredPictureFrameGeometry, createWindowMullionCrossGeometry, createCanteenKitchen }, textureLoader, options) {
  const stationGroup = new THREE.Group();
  stationGroup.name = "FirehouseStation15x20";
  const localGeos = [];
  const localMats = [];
  const localTextures = [];
  const X_MIN = -35.04;
  const INT_WALL_X = -34.96;
  const X_MAX = -15;
  const X_MID = -25;
  const Z_NORTH = -20.04;
  const Z_NORTH_INT = -19.96;
  const Z_NORTH_CAVITY = -20;
  const CASING_DEPTH_NORTH = 0.16;
  const Z_SOUTH = -5;
  const FLOOR_Y = 5e-3;
  const LEVEL2_Y = 6.005;
  const CEIL_Y = 12;
  const ROOF_Y = 12.02;
  const POLE_X = -17.5;
  const POLE_Z = -7.5;
  const POLE_HOLE_R = 0.8;
  const POLE_TOP_Y = LEVEL2_Y + 2.5;
  const POLE_BOTTOM_Y = FLOOR_Y;
  const POLE_TOTAL_H = POLE_TOP_Y - POLE_BOTTOM_Y;
  const POLE_RADIUS = 0.04;
  const WIN_W = WINDOW_WIDTH;
  const WIN_H = WINDOW_HEIGHT;
  const WIN_HALF_W = WIN_W / 2;
  const WIN_HALF_H = WIN_H / 2;
  const WIN_SILL_Y = 2.825 - WIN_HALF_H;
  const WIN_TOP_Y = 2.825 + WIN_HALF_H;
  const brickMat = options.extBrickMat || (() => {
    const tex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/citybricks.jpg");
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, fog: false });
    localMats.push(m);
    return m;
  })();
  const garageRollerDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/fire-station/textures/garage-roller-door.jpg";
  const garageRollerDoorTex = textureLoader.load(garageRollerDoorTexUrl);
  garageRollerDoorTex.colorSpace = THREE.SRGBColorSpace;
  garageRollerDoorTex.wrapS = THREE.ClampToEdgeWrapping;
  garageRollerDoorTex.wrapT = THREE.ClampToEdgeWrapping;
  localTextures.push(garageRollerDoorTex);
  const garageRollerDoorMat = new THREE.MeshBasicMaterial({
    map: garageRollerDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMats.push(garageRollerDoorMat);
  const frontDoorTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/fire-station/textures/front-door.jpg"
  );
  frontDoorTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(frontDoorTex);
  const frontDoorMat = new THREE.MeshBasicMaterial({
    map: frontDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMats.push(frontDoorMat);
  const garageFloorTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/concrete-floor.jpg"
  );
  garageFloorTex.wrapS = THREE.RepeatWrapping;
  garageFloorTex.wrapT = THREE.RepeatWrapping;
  garageFloorTex.repeat.set(4, 2);
  garageFloorTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(garageFloorTex);
  const garageFloorMat = new THREE.MeshBasicMaterial({
    map: garageFloorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMats.push(garageFloorMat);
  const woodFloorTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/black-parquet.png"
  );
  woodFloorTex.wrapS = THREE.RepeatWrapping;
  woodFloorTex.wrapT = THREE.RepeatWrapping;
  woodFloorTex.repeat.set(5, 3);
  woodFloorTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(woodFloorTex);
  const woodFloorMat = new THREE.MeshBasicMaterial({
    map: woodFloorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMats.push(woodFloorMat);
  const ceilingMat = new THREE.MeshBasicMaterial({
    map: woodFloorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMats.push(ceilingMat);
  const herringboneTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/herringbone.jpg"
  );
  herringboneTex.wrapS = THREE.RepeatWrapping;
  herringboneTex.wrapT = THREE.RepeatWrapping;
  herringboneTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(herringboneTex);
  const herringboneMat = new THREE.MeshBasicMaterial({
    map: herringboneTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMats.push(herringboneMat);
  const createContinuousHerringbonePlane = (w, d, cx, cz, elevY = 5e-3) => {
    const geo = new THREE.PlaneGeometry(w, d);
    localGeos.push(geo);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wz = cz - pos.getY(i);
        uv.setXY(i, (wx + 93) / 7.5, (wz + 38) / 7.5);
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, herringboneMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(cx, elevY, cz);
    return mesh;
  };
  const applyWallBrickUvs = (geo, cx, cy, cz, isXLongitudinal) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wy = cy + pos.getY(i);
        const wz = cz + pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        let u = (wx + 93) / 12;
        if (nx > 0.5) {
          u = (wz + 80) / 12;
        }
        const v = wy / 12;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const walkwayMesh = createContinuousHerringbonePlane(20, 5, -25, -2.5, 5e-3);
  stationGroup.add(walkwayMesh);
  const room10x20FloorGeo = new THREE.PlaneGeometry(20, 10);
  localGeos.push(room10x20FloorGeo);
  const room10x20Floor = new THREE.Mesh(room10x20FloorGeo, woodFloorMat);
  room10x20Floor.rotation.x = -Math.PI / 2;
  room10x20Floor.position.set(-25, FLOOR_Y, -10);
  stationGroup.add(room10x20Floor);
  const garageFloorGeo = new THREE.PlaneGeometry(20, 5);
  localGeos.push(garageFloorGeo);
  const garageFloor = new THREE.Mesh(garageFloorGeo, garageFloorMat);
  garageFloor.rotation.x = -Math.PI / 2;
  garageFloor.position.set(-25, FLOOR_Y, -17.5);
  stationGroup.add(garageFloor);
  const NORMAL_DOOR_CX = -33;
  const NORMAL_DOOR_W = 2;
  const NORMAL_DOOR_H = 3.2;
  const GARAGE_DOOR_1_CX = -27.5;
  const GARAGE_DOOR_2_CX = -20;
  const GARAGE_DOOR_W = 6;
  const GARAGE_DOOR_H = 4;
  const OFF_X_MIN = -25;
  const OFF_X_MAX = -15;
  const OFF_Z_NORTH = -20;
  const OFF_Z_SOUTH = -12.5;
  const OFF_D = 7.5;
  const OFF_DOOR_W = 2;
  const OFF_DOOR_H = 3.2;
  const OFF_DOOR_CX = -20;
  function createWallRect(w, h, cx, cy, cz, rotY, mat, isBrick, isXLongitudinal) {
    const geo = new THREE.PlaneGeometry(w, h);
    localGeos.push(geo);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const lx = pos.getX(i);
        const ly = pos.getY(i);
        if (isBrick) {
          if (isXLongitudinal) {
            const worldX = cx + (rotY === Math.PI ? -lx : lx);
            const worldY = cy + ly;
            uv.setXY(i, (worldX + 93) / 12, worldY / 12);
          } else {
            const worldZ = cz + (rotY === -Math.PI / 2 ? lx : -lx);
            const worldY = cy + ly;
            uv.setXY(i, (worldZ + 80) / 12, worldY / 12);
          }
        } else {
          const u = (lx + w / 2) / w;
          const v = (ly + h / 2) / h;
          uv.setXY(i, u, v);
        }
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, cy, cz);
    mesh.rotation.y = rotY;
    stationGroup.add(mesh);
    return mesh;
  }
  createWallRect(1, 6, -34.5, 3, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(NORMAL_DOOR_W, 6 - NORMAL_DOOR_H, NORMAL_DOOR_CX, NORMAL_DOOR_H + (6 - NORMAL_DOOR_H) / 2, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(1.5, 6, -31.25, 3, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(GARAGE_DOOR_W, 2, GARAGE_DOOR_1_CX, 5, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(1.5, 6, -23.75, 3, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(GARAGE_DOOR_W, 2, GARAGE_DOOR_2_CX, 5, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(2, 6, -16, 3, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(1, 6, -34.5, 3, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(NORMAL_DOOR_W, 6 - NORMAL_DOOR_H, NORMAL_DOOR_CX, NORMAL_DOOR_H + (6 - NORMAL_DOOR_H) / 2, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(1.5, 6, -31.25, 3, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(GARAGE_DOOR_W, 2, GARAGE_DOOR_1_CX, 5, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(1.5, 6, -23.75, 3, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(GARAGE_DOOR_W, 2, GARAGE_DOOR_2_CX, 5, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(2, 6, -16, 3, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  const N_HEIGHT_SEGMENTS = 50;
  const DOOR_HEIGHT_SPEC = GARAGE_DOOR_H;
  const DOOR_WIDTH_SPEC = GARAGE_DOOR_W;
  const DOOR_Z = Z_NORTH_CAVITY;
  const AXLE_Z = -19.55;
  const AXLE_Y = DOOR_HEIGHT_SPEC + 0.45;
  const R_0 = 0.18;
  const TRANSITION_LEN = 0.45;
  const SPIRAL_K = 0.022 / (2 * Math.PI);
  const TOTAL_TRAVEL = DOOR_HEIGHT_SPEC + 0.45;
  const axleDrumGeo = new THREE.CylinderGeometry(0.16, 0.16, DOOR_WIDTH_SPEC + 0.1, 32);
  axleDrumGeo.rotateZ(Math.PI / 2);
  localGeos.push(axleDrumGeo);
  const axleDrumMat = new THREE.MeshStandardMaterial({ color: "#272a30", roughness: 0.4, metalness: 0.8 });
  localMats.push(axleDrumMat);
  const BRACKET_DEPTH = 0.47;
  const BRACKET_CZ = (Z_NORTH_INT + (AXLE_Z + 0.18)) / 2;
  const bracketGeo = new THREE.BoxGeometry(0.06, 0.46, BRACKET_DEPTH);
  localGeos.push(bracketGeo);
  const createCoilingDoor = (doorCx, namePrefix) => {
    const geoExt = new THREE.PlaneGeometry(DOOR_WIDTH_SPEC, DOOR_HEIGHT_SPEC, 1, N_HEIGHT_SEGMENTS);
    localGeos.push(geoExt);
    const uvExt = geoExt.attributes.uv;
    if (uvExt) {
      for (let j = 0; j <= N_HEIGHT_SEGMENTS; j++) {
        const v = j / N_HEIGHT_SEGMENTS;
        const rowIdx = (N_HEIGHT_SEGMENTS - j) * 2;
        uvExt.setXY(rowIdx, 1, v);
        uvExt.setXY(rowIdx + 1, 0, v);
      }
      uvExt.needsUpdate = true;
    }
    const meshExt = new THREE.Mesh(geoExt, garageRollerDoorMat);
    meshExt.name = `${namePrefix}MeshExt`;
    meshExt.userData = { isGarageDoor: true, isFirehouseGarageDoor: true, doorCx };
    stationGroup.add(meshExt);
    const geoInt = new THREE.PlaneGeometry(DOOR_WIDTH_SPEC, DOOR_HEIGHT_SPEC, 1, N_HEIGHT_SEGMENTS);
    localGeos.push(geoInt);
    const uvInt = geoInt.attributes.uv;
    if (uvInt) {
      for (let j = 0; j <= N_HEIGHT_SEGMENTS; j++) {
        const v = j / N_HEIGHT_SEGMENTS;
        const rowIdx = (N_HEIGHT_SEGMENTS - j) * 2;
        uvInt.setXY(rowIdx, 0, v);
        uvInt.setXY(rowIdx + 1, 1, v);
      }
      uvInt.needsUpdate = true;
    }
    const meshInt = new THREE.Mesh(geoInt, garageRollerDoorMat);
    meshInt.name = `${namePrefix}MeshInt`;
    meshInt.userData = { isGarageDoor: true, isFirehouseGarageDoor: true, doorCx };
    stationGroup.add(meshInt);
    const casing = createDoorCasingMesh(
      DOOR_WIDTH_SPEC,
      DOOR_HEIGHT_SPEC,
      0.14,
      CASING_DEPTH_NORTH,
      darkGoldTrimMat,
      5e-3
    );
    casing.name = `${namePrefix}Casing`;
    casing.position.set(doorCx, 0, Z_NORTH_CAVITY);
    casing.rotation.y = Math.PI / 2;
    stationGroup.add(casing);
    const drumMesh = new THREE.Mesh(axleDrumGeo, axleDrumMat);
    drumMesh.position.set(doorCx, AXLE_Y, AXLE_Z);
    stationGroup.add(drumMesh);
    const bL = new THREE.Mesh(bracketGeo, darkGoldTrimMat);
    bL.position.set(doorCx - DOOR_WIDTH_SPEC / 2 - 0.04, AXLE_Y, BRACKET_CZ);
    stationGroup.add(bL);
    const bR = new THREE.Mesh(bracketGeo, darkGoldTrimMat);
    bR.position.set(doorCx + DOOR_WIDTH_SPEC / 2 + 0.04, AXLE_Y, BRACKET_CZ);
    stationGroup.add(bR);
    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(DOOR_WIDTH_SPEC + 0.4, DOOR_HEIGHT_SPEC + 0.4, 0.4),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
    );
    hitBox.position.set(doorCx, DOOR_HEIGHT_SPEC / 2, Z_NORTH_CAVITY);
    hitBox.userData = { isGarageDoor: true, isFirehouseGarageDoor: true, doorCx };
    stationGroup.add(hitBox);
    const updateVertices = (progress) => {
      const travelDist = progress * TOTAL_TRAVEL;
      const posAttrExt = geoExt.attributes.position;
      const posAttrInt = geoInt.attributes.position;
      if (!posAttrExt || !posAttrInt) return;
      for (let j = 0; j <= N_HEIGHT_SEGMENTS; j++) {
        const sInit = j / N_HEIGHT_SEGMENTS * DOOR_HEIGHT_SPEC;
        const s = sInit + travelDist;
        let posZ = DOOR_Z;
        let posY = s;
        if (s > DOOR_HEIGHT_SPEC) {
          const over = s - DOOR_HEIGHT_SPEC;
          if (over <= TRANSITION_LEN) {
            const t = over / TRANSITION_LEN;
            const easeT = t * t * (3 - 2 * t);
            posZ = THREE.MathUtils.lerp(DOOR_Z, AXLE_Z - R_0, easeT);
            posY = DOOR_HEIGHT_SPEC + (AXLE_Y - DOOR_HEIGHT_SPEC) * easeT;
          } else {
            const arcLen = over - TRANSITION_LEN;
            let alpha = 0;
            if (SPIRAL_K > 0) {
              alpha = (-R_0 + Math.sqrt(R_0 * R_0 + 2 * SPIRAL_K * arcLen)) / SPIRAL_K;
            } else {
              alpha = arcLen / R_0;
            }
            const r = R_0 + SPIRAL_K * alpha;
            posZ = AXLE_Z - r * Math.cos(alpha);
            posY = AXLE_Y + r * Math.sin(alpha);
          }
        }
        const vertexRowIdx = (N_HEIGHT_SEGMENTS - j) * 2;
        posAttrExt.setXYZ(vertexRowIdx, doorCx - DOOR_WIDTH_SPEC / 2, posY, posZ - 5e-3);
        posAttrExt.setXYZ(vertexRowIdx + 1, doorCx + DOOR_WIDTH_SPEC / 2, posY, posZ - 5e-3);
        posAttrInt.setXYZ(vertexRowIdx, doorCx - DOOR_WIDTH_SPEC / 2, posY, posZ + 5e-3);
        posAttrInt.setXYZ(vertexRowIdx + 1, doorCx + DOOR_WIDTH_SPEC / 2, posY, posZ + 5e-3);
      }
      posAttrExt.needsUpdate = true;
      posAttrInt.needsUpdate = true;
      geoExt.computeVertexNormals();
      geoInt.computeVertexNormals();
    };
    updateVertices(0);
    return {
      geoExt,
      geoInt,
      mesh: meshExt,
      meshInt,
      casing,
      drumMesh,
      hitBox,
      updateVertices
    };
  };
  const door1 = createCoilingDoor(GARAGE_DOOR_1_CX, "FirehouseGarageDoor1_WestBay");
  const door2 = createCoilingDoor(GARAGE_DOOR_2_CX, "FirehouseGarageDoor2_EastBay");
  const normalDoorCasing = createDoorCasingMesh(
    NORMAL_DOOR_W,
    NORMAL_DOOR_H,
    0.14,
    CASING_DEPTH_NORTH,
    darkGoldTrimMat,
    5e-3
  );
  normalDoorCasing.name = "FirehouseNormalDoorCasing";
  normalDoorCasing.position.set(NORMAL_DOOR_CX, 0, Z_NORTH_CAVITY);
  normalDoorCasing.rotation.y = Math.PI / 2;
  stationGroup.add(normalDoorCasing);
  const normalDoorLeafW = NORMAL_DOOR_W / 2;
  const normalDoorLeafH = NORMAL_DOOR_H;
  const normalDoorLeafThick = 0.035;
  const createNormalDoorLeaf = (isWestLeaf) => {
    const leafGeo = new THREE.BoxGeometry(normalDoorLeafW, normalDoorLeafH, normalDoorLeafThick);
    localGeos.push(leafGeo);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const px = lPos.getX(i);
        const py = lPos.getY(i);
        const nz = lNorm.getZ(i);
        const normX = (px + normalDoorLeafW / 2) / normalDoorLeafW;
        const v = (py + normalDoorLeafH / 2) / normalDoorLeafH;
        if (nz < -0.5) {
          const u = isWestLeaf ? 0.5 + (1 - normX) * 0.5 : (1 - normX) * 0.5;
          lUv.setXY(i, u, v);
        } else if (nz > 0.5) {
          const u = isWestLeaf ? normX * 0.5 : 0.5 + normX * 0.5;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      frontDoorMat,
      // +Z interior face
      frontDoorMat
      // -Z street face
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafMesh.userData = { isNormalFrontDoor: true, isFirehouseFrontDoor: true };
    return leafMesh;
  };
  const normalDoorPivotL = new THREE.Group();
  normalDoorPivotL.position.set(NORMAL_DOOR_CX - normalDoorLeafW / 2, normalDoorLeafH / 2, Z_NORTH_CAVITY);
  const normalDoorMeshL = createNormalDoorLeaf(true);
  normalDoorPivotL.add(normalDoorMeshL);
  stationGroup.add(normalDoorPivotL);
  const normalDoorPivotR = new THREE.Group();
  normalDoorPivotR.position.set(NORMAL_DOOR_CX + normalDoorLeafW / 2, normalDoorLeafH / 2, Z_NORTH_CAVITY);
  const normalDoorMeshR = createNormalDoorLeaf(false);
  normalDoorPivotR.add(normalDoorMeshR);
  stationGroup.add(normalDoorPivotR);
  const normalDoorHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(NORMAL_DOOR_W + 0.2, NORMAL_DOOR_H + 0.2, 0.4),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  normalDoorHitbox.position.set(NORMAL_DOOR_CX, NORMAL_DOOR_H / 2, Z_NORTH_CAVITY);
  normalDoorHitbox.userData = { isNormalFrontDoor: true, isFirehouseFrontDoor: true };
  stationGroup.add(normalDoorHitbox);
  const W_G_FLANK1_L = -16 - WIN_HALF_W - -20;
  const W_G_FLANK1_CZ = (-20 + (-16 - WIN_HALF_W)) / 2;
  const W_G_PIER_L = -9 - WIN_HALF_W - (-16 + WIN_HALF_W);
  const W_G_PIER_CZ = -12.5;
  const W_G_FLANK2_L = -5 - (-9 + WIN_HALF_W);
  const W_G_FLANK2_CZ = (-9 + WIN_HALF_W + -5) / 2;
  const W_G_BTM_H = WIN_SILL_Y;
  const W_G_TOP_H = 6 - WIN_TOP_Y;
  const W_G_BTM_CY = W_G_BTM_H / 2;
  const W_G_TOP_CY = (WIN_TOP_Y + 6) / 2;
  createWallRect(W_G_FLANK1_L, 6, X_MIN, 3, W_G_FLANK1_CZ, -Math.PI / 2, brickMat, true, false);
  createWallRect(W_G_FLANK1_L, 6, INT_WALL_X, 3, W_G_FLANK1_CZ, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, W_G_BTM_H, X_MIN, W_G_BTM_CY, -16, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, W_G_BTM_H, INT_WALL_X, W_G_BTM_CY, -16, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, W_G_TOP_H, X_MIN, W_G_TOP_CY, -16, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, W_G_TOP_H, INT_WALL_X, W_G_TOP_CY, -16, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(W_G_PIER_L, 6, X_MIN, 3, W_G_PIER_CZ, -Math.PI / 2, brickMat, true, false);
  createWallRect(W_G_PIER_L, 6, INT_WALL_X, 3, W_G_PIER_CZ, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, W_G_BTM_H, X_MIN, W_G_BTM_CY, -9, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, W_G_BTM_H, INT_WALL_X, W_G_BTM_CY, -9, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, W_G_TOP_H, X_MIN, W_G_TOP_CY, -9, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, W_G_TOP_H, INT_WALL_X, W_G_TOP_CY, -9, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(W_G_FLANK2_L, 6, X_MIN, 3, W_G_FLANK2_CZ, -Math.PI / 2, brickMat, true, false);
  createWallRect(W_G_FLANK2_L, 6, INT_WALL_X, 3, W_G_FLANK2_CZ, Math.PI / 2, pebbledLongLeatherMat, false, false);
  const eWallGroundExtGeo = new THREE.PlaneGeometry(15, 6);
  applyWallBrickUvs(eWallGroundExtGeo, -14.96, 3, -12.5, false);
  localGeos.push(eWallGroundExtGeo);
  const eWallGroundExt = new THREE.Mesh(eWallGroundExtGeo, brickMat);
  eWallGroundExt.position.set(-14.96, 3, -12.5);
  eWallGroundExt.rotation.y = Math.PI / 2;
  stationGroup.add(eWallGroundExt);
  const eWallGroundIntGeo = new THREE.PlaneGeometry(15, 6);
  applyWallBrickUvs(eWallGroundIntGeo, -15.04, 3, -12.5, false);
  localGeos.push(eWallGroundIntGeo);
  const eWallGroundInt = new THREE.Mesh(eWallGroundIntGeo, pebbledLongLeatherMat);
  eWallGroundInt.position.set(-15.04, 3, -12.5);
  eWallGroundInt.rotation.y = -Math.PI / 2;
  stationGroup.add(eWallGroundInt);
  const sWallGroundExtGeo = new THREE.PlaneGeometry(20, 6);
  applyWallBrickUvs(sWallGroundExtGeo, -25, 3, -4.96, true);
  localGeos.push(sWallGroundExtGeo);
  const sWallGroundExt = new THREE.Mesh(sWallGroundExtGeo, brickMat);
  sWallGroundExt.position.set(-25, 3, -4.96);
  sWallGroundExt.rotation.y = 0;
  stationGroup.add(sWallGroundExt);
  const sWallGroundIntGeo = new THREE.PlaneGeometry(20, 6);
  applyWallBrickUvs(sWallGroundIntGeo, -25, 3, -5.04, true);
  localGeos.push(sWallGroundIntGeo);
  const sWallGroundInt = new THREE.Mesh(sWallGroundIntGeo, pebbledLongLeatherMat);
  sWallGroundInt.position.set(-25, 3, -5.04);
  sWallGroundInt.rotation.y = Math.PI;
  stationGroup.add(sWallGroundInt);
  const STAIR_X_START = -32.2;
  const FLIGHT1_STEPS = 12;
  const FLIGHT2_STEPS = 12;
  const STEP_RUN = 0.4;
  const STEP_RISE = 0.25;
  const STAIR_WIDTH_Z = 1.5;
  const STAIR_CZ = -5.9;
  const FLIGHT1_LEN_X = FLIGHT1_STEPS * STEP_RUN;
  const LANDING_X_START = STAIR_X_START + FLIGHT1_LEN_X;
  const LANDING_LEN_X = 1.6;
  const LANDING_X_END = LANDING_X_START + LANDING_LEN_X;
  const LANDING_CX = (LANDING_X_START + LANDING_X_END) / 2;
  const LANDING_Y = FLOOR_Y + FLIGHT1_STEPS * STEP_RISE;
  const FLIGHT2_X_START = LANDING_X_END;
  const FLIGHT2_LEN_X = FLIGHT2_STEPS * STEP_RUN;
  const STAIR_X_END = FLIGHT2_X_START + FLIGHT2_LEN_X;
  const stairsAssembly = new THREE.Group();
  stairsAssembly.name = "InteriorWestToEastStaircase";
  for (let s = 0; s < FLIGHT1_STEPS; s++) {
    const stepX = STAIR_X_START + (s + 0.5) * STEP_RUN;
    const stepTopY = FLOOR_Y + (s + 1) * STEP_RISE;
    const stepGeo = new THREE.BoxGeometry(STEP_RUN, STEP_RISE, STAIR_WIDTH_Z);
    localGeos.push(stepGeo);
    const stepMesh = new THREE.Mesh(stepGeo, [
      darkGoldTrimMat,
      // +X (Riser facing East)
      texturedBlackBasicMat,
      // -X (Abuts next step, zero z-fighting)
      woodFloorMat,
      // +Y (Tread walking surface)
      texturedBlackBasicMat,
      // -Y (Bottom)
      darkGoldTrimMat,
      // +Z (South side)
      darkGoldTrimMat
      // -Z (North side)
    ]);
    stepMesh.position.set(stepX, stepTopY - STEP_RISE / 2, STAIR_CZ);
    stairsAssembly.add(stepMesh);
  }
  const landingSlabGeo = new THREE.BoxGeometry(LANDING_LEN_X, STEP_RISE, STAIR_WIDTH_Z);
  localGeos.push(landingSlabGeo);
  const landingSlabMesh = new THREE.Mesh(landingSlabGeo, [
    darkGoldTrimMat,
    // +X (Riser under step 13)
    texturedBlackBasicMat,
    // -X (Abuts step 12)
    woodFloorMat,
    // +Y (Landing walking surface)
    texturedBlackBasicMat,
    // -Y (Bottom)
    darkGoldTrimMat,
    // +Z (South side)
    darkGoldTrimMat
    // -Z (North side)
  ]);
  landingSlabMesh.position.set(LANDING_CX, LANDING_Y - STEP_RISE / 2, STAIR_CZ);
  stairsAssembly.add(landingSlabMesh);
  const underLandingH = LANDING_Y - STEP_RISE - FLOOR_Y;
  const underLandingZ = STAIR_CZ - STAIR_WIDTH_Z / 2 + 0.04;
  const underPostGeo = new THREE.BoxGeometry(0.08, underLandingH, 0.08);
  localGeos.push(underPostGeo);
  [-27.36, -25.84].forEach((postX) => {
    const post = new THREE.Mesh(underPostGeo, darkGoldTrimMat);
    post.position.set(postX, FLOOR_Y + underLandingH / 2, underLandingZ);
    stairsAssembly.add(post);
  });
  for (let s = 0; s < FLIGHT2_STEPS; s++) {
    const stepX = FLIGHT2_X_START + (s + 0.5) * STEP_RUN;
    const stepTopY = LANDING_Y + (s + 1) * STEP_RISE;
    const stepGeo = new THREE.BoxGeometry(STEP_RUN, STEP_RISE, STAIR_WIDTH_Z);
    localGeos.push(stepGeo);
    const stepMesh = new THREE.Mesh(stepGeo, [
      darkGoldTrimMat,
      // +X (Riser facing East)
      texturedBlackBasicMat,
      // -X (Abuts previous step)
      woodFloorMat,
      // +Y (Tread walking surface)
      texturedBlackBasicMat,
      // -Y (Bottom)
      darkGoldTrimMat,
      // +Z (South side)
      darkGoldTrimMat
      // -Z (North side)
    ]);
    stepMesh.position.set(stepX, stepTopY - STEP_RISE / 2, STAIR_CZ);
    stairsAssembly.add(stepMesh);
  }
  const railStartZ = STAIR_CZ - STAIR_WIDTH_Z / 2 + 0.04;
  const HANDRAIL_H = 0.9;
  const railP0 = new THREE.Vector3(STAIR_X_START, FLOOR_Y + HANDRAIL_H, railStartZ);
  const railP1 = new THREE.Vector3(LANDING_X_START, LANDING_Y + HANDRAIL_H, railStartZ);
  const railP2 = new THREE.Vector3(LANDING_X_END, LANDING_Y + HANDRAIL_H, railStartZ);
  const railP3 = new THREE.Vector3(STAIR_X_END, LEVEL2_Y + HANDRAIL_H, railStartZ);
  const railGeo1 = new THREE.TubeGeometry(new THREE.LineCurve3(railP0, railP1), 16, 0.025, 8, false);
  localGeos.push(railGeo1);
  stairsAssembly.add(new THREE.Mesh(railGeo1, darkGoldTrimMat));
  const railGeoLanding = new THREE.TubeGeometry(new THREE.LineCurve3(railP1, railP2), 8, 0.025, 8, false);
  localGeos.push(railGeoLanding);
  stairsAssembly.add(new THREE.Mesh(railGeoLanding, darkGoldTrimMat));
  const railGeo2 = new THREE.TubeGeometry(new THREE.LineCurve3(railP2, railP3), 16, 0.025, 8, false);
  localGeos.push(railGeo2);
  stairsAssembly.add(new THREE.Mesh(railGeo2, darkGoldTrimMat));
  const jointGeo = new THREE.SphereGeometry(0.032, 12, 12);
  localGeos.push(jointGeo);
  [railP0, railP1, railP2, railP3].forEach((pt) => {
    const jointMesh = new THREE.Mesh(jointGeo, darkGoldTrimMat);
    jointMesh.position.copy(pt);
    stairsAssembly.add(jointMesh);
  });
  const newelPostConfigs = [
    { x: STAIR_X_START, topY: FLOOR_Y + HANDRAIL_H, btmY: FLOOR_Y },
    { x: STAIR_X_START + 6 * STEP_RUN, topY: FLOOR_Y + 6 * STEP_RISE + HANDRAIL_H, btmY: FLOOR_Y + 6 * STEP_RISE },
    { x: LANDING_X_START, topY: LANDING_Y + HANDRAIL_H, btmY: LANDING_Y },
    { x: LANDING_X_END, topY: LANDING_Y + HANDRAIL_H, btmY: LANDING_Y },
    { x: FLIGHT2_X_START + 6 * STEP_RUN, topY: LANDING_Y + 6 * STEP_RISE + HANDRAIL_H, btmY: LANDING_Y + 6 * STEP_RISE },
    { x: STAIR_X_END, topY: LEVEL2_Y + HANDRAIL_H, btmY: LEVEL2_Y }
  ];
  newelPostConfigs.forEach(({ x, topY, btmY }) => {
    const pH = topY - btmY;
    const pGeo = new THREE.BoxGeometry(0.04, pH, 0.04);
    localGeos.push(pGeo);
    const pMesh = new THREE.Mesh(pGeo, darkGoldTrimMat);
    pMesh.position.set(x, btmY + pH / 2, railStartZ);
    stairsAssembly.add(pMesh);
  });
  for (let s = 1; s < FLIGHT1_STEPS; s++) {
    const bx = STAIR_X_START + s * STEP_RUN;
    const bBtmY = FLOOR_Y + s * STEP_RISE;
    const bTopY = bBtmY + HANDRAIL_H;
    const bGeo = new THREE.BoxGeometry(0.02, bTopY - bBtmY, 0.02);
    localGeos.push(bGeo);
    const bMesh = new THREE.Mesh(bGeo, darkGoldTrimMat);
    bMesh.position.set(bx, (bBtmY + bTopY) / 2, railStartZ);
    stairsAssembly.add(bMesh);
  }
  for (let s = 1; s < FLIGHT2_STEPS; s++) {
    const bx = FLIGHT2_X_START + s * STEP_RUN;
    const bBtmY = LANDING_Y + s * STEP_RISE;
    const bTopY = bBtmY + HANDRAIL_H;
    const bGeo = new THREE.BoxGeometry(0.02, bTopY - bBtmY, 0.02);
    localGeos.push(bGeo);
    const bMesh = new THREE.Mesh(bGeo, darkGoldTrimMat);
    bMesh.position.set(bx, (bBtmY + bTopY) / 2, railStartZ);
    stairsAssembly.add(bMesh);
  }
  const underStairsGroup = new THREE.Group();
  underStairsGroup.name = "UnderStairsStorageNetwork";
  const CUBBY_FACE_Z = -6.65;
  const CUBBY_DEPTH = 1.4;
  const CUBBY_BACK_Z = CUBBY_FACE_Z + CUBBY_DEPTH / 2;
  const CUBBY_REAR_WALL_Z = CUBBY_FACE_Z + CUBBY_DEPTH;
  const cubbyWoodMat = texturedBlackBasicMat;
  const cubbyShelfMat = woodFloorMat;
  const underBackWallGeo = new THREE.BoxGeometry(11.2, 5.8, 0.04);
  localGeos.push(underBackWallGeo);
  const underBackWall = new THREE.Mesh(underBackWallGeo, cubbyWoodMat);
  underBackWall.position.set((STAIR_X_START + STAIR_X_END) / 2, FLOOR_Y + 2.9, CUBBY_REAR_WALL_Z);
  underStairsGroup.add(underBackWall);
  const CUBBY_SPECS = [
    { id: 1, x0: -32.1, x1: -30.95, topY: 1.05, title: "MEDIC & TRAUMA" },
    { id: 2, x0: -30.95, x1: -29.8, topY: 1.62, title: "BREACH & FORCIBLE" },
    { id: 3, x0: -29.8, x1: -28.6, topY: 2.22, title: "SCBA & RESPIRATOR" },
    { id: 4, x0: -28.6, x1: -27.4, topY: 2.75, title: "RESCUE & CUTTING" }
  ];
  CUBBY_SPECS.forEach((spec, idx) => {
    const wX = spec.x1 - spec.x0;
    const cx = (spec.x0 + spec.x1) / 2;
    const hY = Math.max(0.04, (spec.x0 - STAIR_X_START) * STEP_RISE / STEP_RUN + STEP_RISE - 0.58);
    const btmShelfGeo = new THREE.BoxGeometry(wX, 0.04, CUBBY_DEPTH);
    localGeos.push(btmShelfGeo);
    const btmShelf = new THREE.Mesh(btmShelfGeo, cubbyShelfMat);
    btmShelf.position.set(cx, FLOOR_Y + 0.02, CUBBY_BACK_Z);
    underStairsGroup.add(btmShelf);
    const divGeo = new THREE.BoxGeometry(0.04, hY, CUBBY_DEPTH);
    localGeos.push(divGeo);
    const divL = new THREE.Mesh(divGeo, cubbyWoodMat);
    divL.position.set(spec.x0 + 0.02, FLOOR_Y + hY / 2, CUBBY_BACK_Z);
    underStairsGroup.add(divL);
  });
  const endDiv4 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.75, CUBBY_DEPTH), cubbyWoodMat);
  endDiv4.position.set(-27.4, FLOOR_Y + 2.75 / 2, CUBBY_BACK_Z);
  underStairsGroup.add(endDiv4);
  const cubby1Props = new THREE.Group();
  cubby1Props.name = "Cubby1_MedicGear";
  cubby1Props.position.set(-29.15, FLOOR_Y + 0.04, CUBBY_FACE_Z + 0.14);
  const bagRedMat = new THREE.MeshStandardMaterial({ color: "#dc2626", roughness: 0.65, metalness: 0.1 });
  const bagBlackMat = new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.75 });
  const bagYellowMat = new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.4 });
  const whiteCrossMat = new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide });
  localMats.push(bagRedMat, bagBlackMat, bagYellowMat, whiteCrossMat);
  const medicBagBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.26), bagRedMat);
  medicBagBody.position.set(-0.16, 0.11, 0);
  cubby1Props.add(medicBagBody);
  const rStripe1 = new THREE.Mesh(new THREE.BoxGeometry(0.384, 0.024, 0.264), bagYellowMat);
  rStripe1.position.set(-0.16, 0.12, 0);
  cubby1Props.add(rStripe1);
  const bagHandle = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.012, 8, 16, Math.PI), bagBlackMat);
  bagHandle.position.set(-0.16, 0.22, 0);
  cubby1Props.add(bagHandle);
  const pouchL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.16, 0.2), bagBlackMat);
  pouchL.position.set(-0.16 - 0.2, 0.1, 0);
  cubby1Props.add(pouchL);
  const pouchR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.16, 0.2), bagBlackMat);
  pouchR.position.set(-0.16 + 0.2, 0.1, 0);
  cubby1Props.add(pouchR);
  const crossH = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.03), whiteCrossMat);
  crossH.position.set(-0.16, 0.12, -0.132);
  crossH.rotation.y = Math.PI;
  cubby1Props.add(crossH);
  const crossV = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.09), whiteCrossMat);
  crossV.position.set(-0.16, 0.12, -0.132);
  crossV.rotation.y = Math.PI;
  cubby1Props.add(crossV);
  const firstAidBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.16, 0.14),
    new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.35, metalness: 0.6 })
  );
  firstAidBox.position.set(0.2, 0.08, -0.02);
  firstAidBox.rotation.y = -0.15;
  cubby1Props.add(firstAidBox);
  const faCrossH = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.02), new THREE.MeshBasicMaterial({ color: "#dc2626" }));
  faCrossH.position.set(0.2, 0.08, -0.092);
  faCrossH.rotation.y = Math.PI - 0.15;
  cubby1Props.add(faCrossH);
  const faCrossV = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.06), new THREE.MeshBasicMaterial({ color: "#dc2626" }));
  faCrossV.position.set(0.2, 0.08, -0.092);
  faCrossV.rotation.y = Math.PI - 0.15;
  cubby1Props.add(faCrossV);
  const bandageRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16), new THREE.MeshStandardMaterial({ color: "#fef3c7", roughness: 0.9 }));
  bandageRoll.position.set(0.18, 0.035, -0.05);
  bandageRoll.rotation.z = Math.PI / 2;
  cubby1Props.add(bandageRoll);
  underStairsGroup.add(cubby1Props);
  const cubby2Props = new THREE.Group();
  cubby2Props.name = "Cubby2_FireTools";
  cubby2Props.position.set(-30.375, FLOOR_Y + 0.04, CUBBY_FACE_Z + 0.45);
  const forgedSteelMat = new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.35, metalness: 0.85 });
  const axeRedMat = new THREE.MeshStandardMaterial({ color: "#b91c1c", roughness: 0.4, metalness: 0.3 });
  const woodHandleMat = new THREE.MeshStandardMaterial({ color: "#d97706", roughness: 0.65 });
  localMats.push(forgedSteelMat, axeRedMat, woodHandleMat);
  const axeGroup = new THREE.Group();
  axeGroup.position.set(-0.25, 0, 0.1);
  axeGroup.rotation.z = 0.08;
  const axeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.85, 12), woodHandleMat);
  axeHandle.position.y = 0.425;
  axeGroup.add(axeHandle);
  const axeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.035), axeRedMat);
  axeBlade.position.set(-0.04, 0.8, 0);
  axeGroup.add(axeBlade);
  const axePick = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.1, 4), forgedSteelMat);
  axePick.rotation.z = Math.PI / 2;
  axePick.position.set(0.08, 0.8, 0);
  axeGroup.add(axePick);
  cubby2Props.add(axeGroup);
  const halliganGroup = new THREE.Group();
  halliganGroup.position.set(-0.08, 0, 0.1);
  halliganGroup.rotation.z = -0.06;
  const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 8), forgedSteelMat);
  hBar.position.y = 0.45;
  halliganGroup.add(hBar);
  const hFork = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.08, 0.025), forgedSteelMat);
  hFork.position.set(0, 0.04, 0);
  halliganGroup.add(hFork);
  const hPike = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.12, 6), forgedSteelMat);
  hPike.position.set(0.03, 0.88, 0);
  hPike.rotation.z = -Math.PI / 3;
  halliganGroup.add(hPike);
  cubby2Props.add(halliganGroup);
  const wrench = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.45, 0.06), axeRedMat);
  wrench.position.set(0.1, 0.225, 0.05);
  wrench.rotation.z = 0.15;
  cubby2Props.add(wrench);
  const lanternGroup = new THREE.Group();
  lanternGroup.position.set(0.26, 0, -0.05);
  const lanternBody = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.12), new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.4 }));
  lanternBody.position.y = 0.09;
  lanternGroup.add(lanternBody);
  const lHandle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.01, 6, 16, Math.PI), forgedSteelMat);
  lHandle.position.set(0, 0.18, 0);
  lanternGroup.add(lHandle);
  const lHead = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 16), forgedSteelMat);
  lHead.rotation.x = Math.PI / 2;
  lHead.position.set(0, 0.12, -0.07);
  lanternGroup.add(lHead);
  const lLens = new THREE.Mesh(new THREE.CircleGeometry(0.042, 16), new THREE.MeshBasicMaterial({ color: "#fef08a" }));
  lLens.position.set(0, 0.12, -0.102);
  lLens.rotation.y = Math.PI;
  lanternGroup.add(lLens);
  cubby2Props.add(lanternGroup);
  underStairsGroup.add(cubby2Props);
  const cubby3Props = new THREE.Group();
  cubby3Props.name = "Cubby3_SCBAGear";
  cubby3Props.position.set(-29.2, FLOOR_Y + 0.04, CUBBY_FACE_Z + 0.45);
  const tankYellowMat = new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.35, metalness: 0.4 });
  const tankValveMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.2, metalness: 0.9 });
  localMats.push(tankYellowMat, tankValveMat);
  [-0.18, 0].forEach((tx) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(tx, 0, 0.05);
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.55, 20), tankYellowMat);
    bottle.position.y = 0.32;
    tGroup.add(bottle);
    const domeTop = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), tankYellowMat);
    domeTop.position.y = 0.595;
    tGroup.add(domeTop);
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.06, 12), tankValveMat);
    valve.position.y = 0.69;
    tGroup.add(valve);
    const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.015, 12), darkGoldTrimMat);
    gauge.rotation.x = Math.PI / 2;
    gauge.position.set(0, 0.69, -0.025);
    tGroup.add(gauge);
    cubby3Props.add(tGroup);
  });
  const tbGroup = new THREE.Group();
  tbGroup.position.set(0.24, 0, 0);
  const tbMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.34), new THREE.MeshStandardMaterial({ color: "#b91c1c", roughness: 0.5 }));
  tbMesh.position.y = 0.08;
  tbGroup.add(tbMesh);
  const tbHandle = new THREE.Mesh(new THREE.CylinderGeometry(8e-3, 8e-3, 0.14, 8), tankValveMat);
  tbHandle.rotation.z = Math.PI / 2;
  tbHandle.position.set(0, 0.175, 0);
  tbGroup.add(tbHandle);
  cubby3Props.add(tbGroup);
  underStairsGroup.add(cubby3Props);
  const cubby4Props = new THREE.Group();
  cubby4Props.name = "Cubby4_RescueGear";
  cubby4Props.position.set(-28, FLOOR_Y + 0.04, CUBBY_FACE_Z + 0.45);
  const extGroup = new THREE.Group();
  extGroup.position.set(-0.25, 0, 0.05);
  const extCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.48, 20), axeRedMat);
  extCyl.position.y = 0.26;
  extGroup.add(extCyl);
  const extDome = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), axeRedMat);
  extDome.position.y = 0.5;
  extGroup.add(extDome);
  const extValve = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 0.08), forgedSteelMat);
  extValve.position.set(0, 0.56, 0);
  extGroup.add(extValve);
  const extHose = new THREE.Mesh(new THREE.CylinderGeometry(9e-3, 9e-3, 0.38, 8), texturedBlackBasicMat);
  extHose.position.set(0.08, 0.36, 0);
  extGroup.add(extHose);
  cubby4Props.add(extGroup);
  const ropeGroup = new THREE.Group();
  ropeGroup.position.set(0.04, 0, 0.08);
  const ropeMat = new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.95 });
  localMats.push(ropeMat);
  for (let r = 0; r < 4; r++) {
    const rCoil = new THREE.Mesh(new THREE.TorusGeometry(0.14 - r * 0.015, 0.035, 12, 24), ropeMat);
    rCoil.rotation.x = Math.PI / 2;
    rCoil.position.y = 0.04 + r * 0.045;
    ropeGroup.add(rCoil);
  }
  const carabiner = new THREE.Mesh(new THREE.TorusGeometry(0.035, 6e-3, 8, 16), forgedSteelMat);
  carabiner.position.set(0.1, 0.22, 0.08);
  ropeGroup.add(carabiner);
  cubby4Props.add(ropeGroup);
  const boltCutters = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.75, 0.04), axeRedMat);
  boltCutters.position.set(0.28, 0.36, 0.12);
  boltCutters.rotation.z = -0.12;
  cubby4Props.add(boltCutters);
  underStairsGroup.add(cubby4Props);
  const ladderBayGroup = new THREE.Group();
  ladderBayGroup.name = "CentralLanding_LaddersBay";
  const LADDER_BAY_CX = -26.6;
  const extLadderGroup = new THREE.Group();
  extLadderGroup.name = "TripleExtensionLadder";
  extLadderGroup.position.set(LADDER_BAY_CX - 0.32, FLOOR_Y + 0.02, CUBBY_FACE_Z + 0.3);
  extLadderGroup.rotation.x = -0.09;
  extLadderGroup.rotation.y = 0.04;
  const aluMat = new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.25, metalness: 0.9 });
  const aluDarkMat = new THREE.MeshStandardMaterial({ color: "#64748b", roughness: 0.4, metalness: 0.75 });
  localMats.push(aluMat, aluDarkMat);
  const LADDER_LEN = 2.45;
  const BASE_W = 0.46;
  const MID_W = 0.41;
  const TOP_W = 0.36;
  const buildLadderSection = (secW, len, zOffset, mat) => {
    const sGroup = new THREE.Group();
    sGroup.position.z = zOffset;
    [-secW / 2, secW / 2].forEach((rx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.035, len, 0.06), mat);
      rail.position.set(rx, len / 2, 0);
      sGroup.add(rail);
    });
    const numRungs = 9;
    const rStep = (len - 0.3) / (numRungs - 1);
    for (let i = 0; i < numRungs; i++) {
      const ry = 0.15 + i * rStep;
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, secW - 0.03, 12), aluMat);
      rung.rotation.z = Math.PI / 2;
      rung.position.set(0, ry, 0);
      sGroup.add(rung);
    }
    return sGroup;
  };
  const baseSection = buildLadderSection(BASE_W, LADDER_LEN, 0, aluDarkMat);
  extLadderGroup.add(baseSection);
  [-BASE_W / 2, BASE_W / 2].forEach((sx) => {
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.08), texturedBlackBasicMat);
    shoe.position.set(sx, 0.02, 0);
    extLadderGroup.add(shoe);
  });
  const midSection = buildLadderSection(MID_W, LADDER_LEN, 0.045, aluMat);
  midSection.position.y = 0.05;
  extLadderGroup.add(midSection);
  const topSection = buildLadderSection(TOP_W, LADDER_LEN, 0.09, aluMat);
  topSection.position.y = 0.1;
  extLadderGroup.add(topSection);
  const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.015, 16), darkGoldTrimMat);
  pulley.rotation.z = Math.PI / 2;
  pulley.position.set(0, LADDER_LEN - 0.15, 0.045);
  extLadderGroup.add(pulley);
  const halyard = new THREE.Mesh(new THREE.CylinderGeometry(4e-3, 4e-3, LADDER_LEN - 0.3, 6), new THREE.MeshStandardMaterial({ color: "#fef3c7" }));
  halyard.position.set(0, (LADDER_LEN - 0.3) / 2 + 0.1, 0.05);
  extLadderGroup.add(halyard);
  ladderBayGroup.add(extLadderGroup);
  const stepLadderGroup = new THREE.Group();
  stepLadderGroup.name = "FoldedStepladder";
  stepLadderGroup.position.set(LADDER_BAY_CX + 0.35, FLOOR_Y + 0.02, CUBBY_FACE_Z + 0.32);
  stepLadderGroup.rotation.x = -0.08;
  stepLadderGroup.rotation.y = -0.05;
  const fiberglassMat = new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.35, metalness: 0.15 });
  localMats.push(fiberglassMat);
  const SL_H = 1.95;
  const SL_TOP_W = 0.35;
  const SL_BTM_W = 0.58;
  const taper = Math.atan2((SL_BTM_W - SL_TOP_W) / 2, SL_H);
  const railLength = SL_H / Math.cos(taper);
  for (const side of [-1, 1]) {
    for (const depth of [0, 0.055]) {
      const rail = gearPart(stepLadderGroup, new THREE.BoxGeometry(0.035, railLength, 0.055), depth === 0 ? fiberglassMat : aluDarkMat, side * (SL_BTM_W + SL_TOP_W) / 4, SL_H / 2, depth);
      rail.rotation.z = side * taper;
    }
  }
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(SL_TOP_W + 0.06, 0.06, 0.16), texturedBlackBasicMat);
  topCap.position.set(0, SL_H, 0.025);
  stepLadderGroup.add(topCap);
  for (let st = 1; st <= 5; st++) {
    const y = SL_H * st / 6;
    const span = THREE.MathUtils.lerp(SL_BTM_W, SL_TOP_W, y / SL_H);
    gearPart(stepLadderGroup, new THREE.BoxGeometry(span, 0.03, 0.085), aluMat, 0, y, 0);
  }
  [-1, 1].forEach((dir) => {
    const spreader = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.28, 0.04), forgedSteelMat);
    spreader.position.set(dir * 0.24, SL_H * 0.45, 0.03);
    stepLadderGroup.add(spreader);
  });
  ladderBayGroup.add(stepLadderGroup);
  underStairsGroup.add(ladderBayGroup);
  const lockersGroup = new THREE.Group();
  lockersGroup.name = "UpperFlight_TurnoutGearLockers";
  const NUM_LOCKERS = 4;
  const LOCKER_W = 1.2;
  const turnout = new THREE.MeshStandardMaterial({ color: 11835239, roughness: 0.93 });
  const stripe = new THREE.MeshBasicMaterial({ color: 14867557 });
  const rubber = new THREE.MeshStandardMaterial({ color: 3422008, roughness: 0.8 });
  const shell = new THREE.MeshStandardMaterial({ color: 16043064, roughness: 0.38 });
  localMats.push(turnout, stripe, rubber, shell);
  function gearPart(parent, geo, mat, x, y, z) {
    localGeos.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function stockLocker(parent) {
    const z = CUBBY_DEPTH * 0.5;
    const box = (w, h, d, m, x, y, depth) => gearPart(parent, new THREE.BoxGeometry(w, h, d), m, x, y, depth);
    for (const side of [-1, 1]) {
      const x = side * 0.135;
      box(0.2, 0.13, 0.33, rubber, x, 0.53, z - 0.11);
      gearPart(parent, new THREE.CylinderGeometry(0.095, 0.082, 0.27, 12), rubber, x, 0.69, z - 0.04);
      gearPart(parent, new THREE.CylinderGeometry(0.098, 0.098, 0.027, 12), stripe, x, 0.79, z - 0.04);
    }
    const torso = gearPart(parent, new THREE.CylinderGeometry(0.19, 0.24, 0.68, 12), turnout, 0, 1.47, z);
    torso.scale.z = 0.6;
    for (const y of [1.22, 1.57]) gearPart(parent, new THREE.CylinderGeometry(y < 1.3 ? 0.239 : 0.215, y < 1.3 ? 0.24 : 0.218, 0.045, 12), stripe, 0, y, z).scale.z = 0.61;
    box(0.023, 0.64, 0.018, rubber, 0, 1.47, z - 0.135);
    for (const side of [-1, 1]) {
      const sleeve = gearPart(parent, new THREE.CylinderGeometry(0.094, 0.073, 0.49, 10), turnout, side * 0.224, 1.53, z);
      sleeve.rotation.z = side * 0.27;
      gearPart(parent, new THREE.CylinderGeometry(0.079, 0.077, 0.055, 10), stripe, side * 0.268, 1.37, z).rotation.z = side * 0.27;
    }
    box(0.035, 0.16, 0.04, forgedSteelMat, 0, 1.88, z);
    gearPart(parent, new THREE.CylinderGeometry(0.19, 0.2, 0.027, 24), shell, 0, 2.14, z - 0.14).scale.z = 1.18;
    gearPart(parent, new THREE.SphereGeometry(0.161, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), shell, 0, 2.15, z - 0.14).scale.set(1, 0.96, 1.12);
    box(0.085, 0.055, 0.016, forgedSteelMat, 0, 2.205, z - 0.309);
  }
  for (let l = 0; l < NUM_LOCKERS; l++) {
    const lX0 = -25.8 + l * LOCKER_W;
    const lX1 = lX0 + LOCKER_W;
    const lCX = (lX0 + lX1) / 2;
    const slopeY0 = LANDING_Y + l * 3 * STEP_RISE;
    const slopeY1 = LANDING_Y + (l + 1) * 3 * STEP_RISE;
    const lockerTopY = (slopeY0 + slopeY1) / 2;
    const lockerH = lockerTopY - FLOOR_Y;
    const singleLocker = new THREE.Group();
    singleLocker.name = `TurnoutGearLocker_0${l + 1}`;
    singleLocker.position.set(lCX, FLOOR_Y, CUBBY_FACE_Z);
    const lDivGeo = new THREE.BoxGeometry(0.05, lockerH, CUBBY_DEPTH);
    localGeos.push(lDivGeo);
    const divLeft = new THREE.Mesh(lDivGeo, cubbyWoodMat);
    divLeft.position.set(-LOCKER_W / 2 + 0.025, lockerH / 2, CUBBY_DEPTH / 2);
    singleLocker.add(divLeft);
    const bootBenchGeo = new THREE.BoxGeometry(LOCKER_W - 0.06, 0.05, CUBBY_DEPTH - 0.08);
    localGeos.push(bootBenchGeo);
    const bootBench = new THREE.Mesh(bootBenchGeo, [
      darkGoldTrimMat,
      darkGoldTrimMat,
      cubbyShelfMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat
    ]);
    bootBench.position.set(0, 0.44, CUBBY_DEPTH / 2);
    singleLocker.add(bootBench);
    const benchRiser = new THREE.Mesh(new THREE.BoxGeometry(LOCKER_W - 0.06, 0.04, 0.04), darkGoldTrimMat);
    benchRiser.position.set(0, 0.02, 0.1);
    singleLocker.add(benchRiser);
    const helmetShelfGeo = new THREE.BoxGeometry(LOCKER_W - 0.06, 0.04, CUBBY_DEPTH - 0.12);
    localGeos.push(helmetShelfGeo);
    const helmetShelf = new THREE.Mesh(helmetShelfGeo, [
      darkGoldTrimMat,
      darkGoldTrimMat,
      cubbyShelfMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat
    ]);
    helmetShelf.position.set(0, 2.1, CUBBY_DEPTH / 2);
    singleLocker.add(helmetShelf);
    const hangerBarGeo = new THREE.CylinderGeometry(0.016, 0.016, LOCKER_W - 0.06, 16);
    localGeos.push(hangerBarGeo);
    hangerBarGeo.rotateZ(Math.PI / 2);
    const hangerBar = new THREE.Mesh(hangerBarGeo, darkGoldTrimMat);
    hangerBar.position.set(0, 1.95, CUBBY_DEPTH * 0.5);
    singleLocker.add(hangerBar);
    [-0.3, 0, 0.3].forEach((hx) => {
      const hookBack = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.015), darkGoldTrimMat);
      hookBack.position.set(hx, 1.8, CUBBY_DEPTH - 0.02);
      singleLocker.add(hookBack);
      const hookProng = new THREE.Mesh(new THREE.CylinderGeometry(6e-3, 6e-3, 0.08, 8), darkGoldTrimMat);
      hookProng.rotation.x = -Math.PI / 3;
      hookProng.position.set(hx, 1.77, CUBBY_DEPTH - 0.05);
      singleLocker.add(hookProng);
    });
    stockLocker(singleLocker);
    lockersGroup.add(singleLocker);
  }
  const endDivLocker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 5.75, CUBBY_DEPTH), cubbyWoodMat);
  endDivLocker.position.set(-21 + 0.025, FLOOR_Y + 5.75 / 2, CUBBY_BACK_Z);
  lockersGroup.add(endDivLocker);
  underStairsGroup.add(lockersGroup);
  const edge = new THREE.Shape();
  const fasciaHeight = 0.58;
  const floorIntersectionX = STAIR_X_START + (fasciaHeight - STEP_RISE) * STEP_RUN / STEP_RISE;
  const upper = [
    [STAIR_X_START, FLOOR_Y + STEP_RISE],
    [floorIntersectionX, FLOOR_Y + fasciaHeight],
    [LANDING_X_START, LANDING_Y + STEP_RISE],
    [LANDING_X_END, LANDING_Y + STEP_RISE],
    [STAIR_X_END, LEVEL2_Y + STEP_RISE]
  ];
  upper.forEach(([x, y], i) => {
    if (i === 0) edge.moveTo(x, y);
    else edge.lineTo(x, y);
  });
  for (const [x, y] of [...upper].reverse()) edge.lineTo(x, Math.max(FLOOR_Y, y - fasciaHeight));
  edge.closePath();
  const cheek = new THREE.ExtrudeGeometry(edge, { depth: 0.065, bevelEnabled: false });
  localGeos.push(cheek);
  const fascia = new THREE.Mesh(cheek, cubbyWoodMat);
  fascia.name = "Fitted stair cabinet fascia";
  fascia.position.z = CUBBY_FACE_Z - 0.072;
  underStairsGroup.add(fascia);
  for (let i = 0; i < upper.length - 1; i++) {
    const [x0, y0] = upper[i], [x1, y1] = upper[i + 1];
    const liner = new THREE.Shape();
    const a = Math.max(FLOOR_Y, y0 - fasciaHeight), b = Math.max(FLOOR_Y, y1 - fasciaHeight);
    liner.moveTo(x0, a);
    liner.lineTo(x1, b);
    liner.lineTo(x1, b + 0.045);
    liner.lineTo(x0, a + 0.045);
    liner.closePath();
    const geometry = new THREE.ExtrudeGeometry(liner, { depth: STAIR_WIDTH_Z + 7e-3, bevelEnabled: false });
    localGeos.push(geometry);
    const underside = new THREE.Mesh(geometry, cubbyWoodMat);
    underside.position.z = CUBBY_FACE_Z - 7e-3;
    underStairsGroup.add(underside);
  }
  stationGroup.add(underStairsGroup);
  stationGroup.add(stairsAssembly);
  const HOLE_X_MIN = -34;
  const HOLE_X_MAX = -21;
  const HOLE_Z_NORTH = -6.75;
  const HOLE_Z_SOUTH = Z_SOUTH;
  const uFloorShape = new THREE.Shape();
  uFloorShape.moveTo(-10, -7.5);
  uFloorShape.lineTo(-9, -7.5);
  uFloorShape.lineTo(-9, -5.75);
  uFloorShape.lineTo(4, -5.75);
  uFloorShape.lineTo(4, -7.5);
  uFloorShape.lineTo(10, -7.5);
  uFloorShape.lineTo(10, 7.5);
  uFloorShape.lineTo(-10, 7.5);
  uFloorShape.closePath();
  const poleHole = new THREE.Path();
  const poleHoleSegs = 32;
  for (let i = 0; i <= poleHoleSegs; i++) {
    const theta = (1 - i / poleHoleSegs) * Math.PI * 2;
    const hx = POLE_X - X_MID + Math.cos(theta) * POLE_HOLE_R;
    const hy = -12.5 - POLE_Z + Math.sin(theta) * POLE_HOLE_R;
    if (i === 0) poleHole.moveTo(hx, hy);
    else poleHole.lineTo(hx, hy);
  }
  poleHole.closePath();
  uFloorShape.holes = [poleHole];
  const uFloorGeo = new THREE.ShapeGeometry(uFloorShape, 32);
  localGeos.push(uFloorGeo);
  const ufPos = uFloorGeo.attributes.position;
  const ufUv = uFloorGeo.attributes.uv;
  if (ufPos && ufUv) {
    for (let i = 0; i < ufPos.count; i++) {
      const lx = ufPos.getX(i);
      const ly = ufPos.getY(i);
      const wx = X_MID + lx;
      const wz = -12.5 - ly;
      ufUv.setXY(i, (wx + 35) / 20, (wz + 20) / 15);
    }
    ufUv.needsUpdate = true;
  }
  const uFloorMesh = new THREE.Mesh(uFloorGeo, woodFloorMat);
  uFloorMesh.name = "FirehouseSecondFloor_SinglePieceGeo";
  uFloorMesh.rotation.x = -Math.PI / 2;
  uFloorMesh.position.set(X_MID, LEVEL2_Y, -12.5);
  stationGroup.add(uFloorMesh);
  const gCeilGeo = uFloorGeo.clone();
  localGeos.push(gCeilGeo);
  const gIndices = gCeilGeo.index;
  if (gIndices) {
    const arr = gIndices.array;
    for (let i = 0; i < arr.length; i += 3) {
      const tmp = arr[i + 1];
      arr[i + 1] = arr[i + 2];
      arr[i + 2] = tmp;
    }
    gIndices.needsUpdate = true;
  }
  gCeilGeo.computeVertexNormals();
  const gCeilMesh = new THREE.Mesh(gCeilGeo, ceilingMat);
  gCeilMesh.name = "FirehouseGroundCeiling_SinglePieceGeo";
  gCeilMesh.rotation.x = -Math.PI / 2;
  gCeilMesh.position.set(X_MID, 5.9, -12.5);
  stationGroup.add(gCeilMesh);
  const poleSlabCollarGeo = new THREE.CylinderGeometry(POLE_HOLE_R, POLE_HOLE_R, 0.105, 32, 1, true);
  localGeos.push(poleSlabCollarGeo);
  const poleSlabCollar = new THREE.Mesh(poleSlabCollarGeo, darkGoldTrimMat);
  poleSlabCollar.name = "FirePoleHoleSlabLining";
  poleSlabCollar.position.set(POLE_X, 5.9525, POLE_Z);
  stationGroup.add(poleSlabCollar);
  const lipNGeo = new THREE.BoxGeometry(13, 0.105, 0.04);
  localGeos.push(lipNGeo);
  const lipN = new THREE.Mesh(lipNGeo, darkGoldTrimMat);
  lipN.position.set(-27.5, 5.9525, HOLE_Z_NORTH + 0.02);
  stationGroup.add(lipN);
  const lipWGeo = new THREE.BoxGeometry(0.04, 0.105, 1.75);
  localGeos.push(lipWGeo);
  const lipW = new THREE.Mesh(lipWGeo, darkGoldTrimMat);
  lipW.position.set(HOLE_X_MIN + 0.02, 5.9525, -5.875);
  stationGroup.add(lipW);
  const stairHoleRailing = new THREE.Group();
  stairHoleRailing.position.set(0, LEVEL2_Y, 0);
  const holeRailN = new THREE.Mesh(new THREE.BoxGeometry(13, 0.04, 0.04), darkGoldTrimMat);
  holeRailN.position.set(-27.5, 0.9, HOLE_Z_NORTH);
  stairHoleRailing.add(holeRailN);
  const holeRailW = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 1.75), darkGoldTrimMat);
  holeRailW.position.set(HOLE_X_MIN, 0.9, -5.875);
  stairHoleRailing.add(holeRailW);
  for (let b = 0; b <= 26; b++) {
    const bx = HOLE_X_MIN + b * 0.5;
    const baluster = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.9, 0.025), darkGoldTrimMat);
    baluster.position.set(bx, 0.45, HOLE_Z_NORTH);
    stairHoleRailing.add(baluster);
  }
  for (let b = 0; b <= 3; b++) {
    const bz = HOLE_Z_NORTH + b * 0.55;
    const baluster = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.9, 0.025), darkGoldTrimMat);
    baluster.position.set(HOLE_X_MIN, 0.45, bz);
    stairHoleRailing.add(baluster);
  }
  stationGroup.add(stairHoleRailing);
  const poleFloorRimGeo = new THREE.TorusGeometry(POLE_HOLE_R, 0.025, 12, 48);
  poleFloorRimGeo.rotateX(Math.PI / 2);
  localGeos.push(poleFloorRimGeo);
  const poleFloorRim = new THREE.Mesh(poleFloorRimGeo, darkGoldTrimMat);
  poleFloorRim.position.set(POLE_X, LEVEL2_Y + 5e-3, POLE_Z);
  stationGroup.add(poleFloorRim);
  const poleCeilRimGeo = new THREE.TorusGeometry(POLE_HOLE_R, 0.025, 12, 48);
  poleCeilRimGeo.rotateX(Math.PI / 2);
  localGeos.push(poleCeilRimGeo);
  const poleCeilRim = new THREE.Mesh(poleCeilRimGeo, darkGoldTrimMat);
  poleCeilRim.position.set(POLE_X, 5.9, POLE_Z);
  stationGroup.add(poleCeilRim);
  const poleGeo = new THREE.CylinderGeometry(POLE_RADIUS, POLE_RADIUS, POLE_TOTAL_H, 32);
  localGeos.push(poleGeo);
  const poleMesh = new THREE.Mesh(poleGeo, darkGoldTrimMat);
  poleMesh.name = "FirePole_Gold";
  poleMesh.position.set(POLE_X, (POLE_TOP_Y + POLE_BOTTOM_Y) / 2, POLE_Z);
  poleMesh.userData = { isFirePole: true, isStudioClickable: true };
  stationGroup.add(poleMesh);
  const poleTopFinialGeo = new THREE.SphereGeometry(0.065, 20, 16);
  localGeos.push(poleTopFinialGeo);
  const poleTopFinial = new THREE.Mesh(poleTopFinialGeo, darkGoldTrimMat);
  poleTopFinial.position.set(POLE_X, POLE_TOP_Y + 0.04, POLE_Z);
  stationGroup.add(poleTopFinial);
  const landingPadGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.024, 32);
  localGeos.push(landingPadGeo);
  const landingPad = new THREE.Mesh(landingPadGeo, texturedBlackBasicMat);
  landingPad.position.set(POLE_X, FLOOR_Y + 0.012, POLE_Z);
  stationGroup.add(landingPad);
  const landingPadRingGeo = new THREE.TorusGeometry(0.55, 0.015, 10, 32);
  landingPadRingGeo.rotateX(Math.PI / 2);
  localGeos.push(landingPadRingGeo);
  const landingPadRing = new THREE.Mesh(landingPadRingGeo, darkGoldTrimMat);
  landingPadRing.position.set(POLE_X, FLOOR_Y + 0.024, POLE_Z);
  stationGroup.add(landingPadRing);
  const btmCollarGeo = new THREE.CylinderGeometry(0.07, 0.11, 0.035, 24);
  localGeos.push(btmCollarGeo);
  const btmCollar = new THREE.Mesh(btmCollarGeo, darkGoldTrimMat);
  btmCollar.position.set(POLE_X, FLOOR_Y + 0.024 + 0.0175, POLE_Z);
  stationGroup.add(btmCollar);
  const upperCeilGeo = new THREE.PlaneGeometry(20, 15);
  localGeos.push(upperCeilGeo);
  const upperCeilMat = new THREE.MeshBasicMaterial({
    map: woodFloorTex,
    side: THREE.FrontSide,
    // ONLY faces down (-Y) into second floor!
    fog: false
  });
  localMats.push(upperCeilMat);
  const upperCeil = new THREE.Mesh(upperCeilGeo, upperCeilMat);
  upperCeil.rotation.x = Math.PI / 2;
  upperCeil.position.set(-25, 11.99, -12.5);
  stationGroup.add(upperCeil);
  const roofDeckGeo = new THREE.PlaneGeometry(20, 15);
  localGeos.push(roofDeckGeo);
  const roofDeckMat = new THREE.MeshStandardMaterial({
    color: "#1c2026",
    roughness: 0.85,
    metalness: 0.1,
    side: THREE.FrontSide,
    // ONLY faces up (+Y) into sky!
    fog: false
  });
  localMats.push(roofDeckMat);
  const roofDeck = new THREE.Mesh(roofDeckGeo, roofDeckMat);
  roofDeck.rotation.x = -Math.PI / 2;
  roofDeck.position.set(-25, ROOF_Y, -12.5);
  stationGroup.add(roofDeck);
  const WIN_Y = 8.825;
  const UP_WIN_SILL_Y = WIN_Y - WIN_HALF_H;
  const UP_WIN_TOP_Y = WIN_Y + WIN_HALF_H;
  const BTM_SPANDREL_H = UP_WIN_SILL_Y - 6;
  const TOP_SPANDREL_H = CEIL_Y - UP_WIN_TOP_Y;
  const BTM_SPANDREL_CY = 6 + BTM_SPANDREL_H / 2;
  const TOP_SPANDREL_CY = UP_WIN_TOP_Y + TOP_SPANDREL_H / 2;
  const winGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  localGeos.push(winGlassGeo);
  const interiorNeutralGlassMat = new THREE.MeshStandardMaterial({
    color: "#1e293b",
    transparent: true,
    opacity: 0.45,
    roughness: 0.15,
    metalness: 0.1,
    depthWrite: false,
    side: THREE.FrontSide
  });
  localMats.push(interiorNeutralGlassMat);
  const buildWindow = (wx, wy, wz, facing) => {
    const winGroup = new THREE.Group();
    winGroup.name = `StandardWindow_${wx.toFixed(2)}_${wy.toFixed(2)}_${wz.toFixed(2)}_${facing}`;
    winGroup.position.set(wx, wy, wz);
    if (facing === "N") {
      winGroup.rotation.y = 0;
    } else if (facing === "S") {
      winGroup.rotation.y = Math.PI;
    } else if (facing === "W") {
      winGroup.rotation.y = Math.PI / 2;
    } else if (facing === "E") {
      winGroup.rotation.y = -Math.PI / 2;
    }
    const extGlass = new THREE.Mesh(winGlassGeo, theaterPrivacyGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(winGlassGeo, interiorNeutralGlassMat);
    intGlass.position.set(0, 0, 8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    const outerGoldFrame = new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat);
    winGroup.add(outerGoldFrame);
    const innerBlackFrame = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, 1e-3);
    winGroup.add(innerBlackFrame);
    return winGroup;
  };
  const N_FLANK1_W = -29 - WIN_HALF_W - -35;
  const N_FLANK1_CX = (-35 + (-29 - WIN_HALF_W)) / 2;
  const N_PIER_W = -21 - WIN_HALF_W - (-29 + WIN_HALF_W);
  const N_PIER_CX = -25;
  const N_FLANK2_W = -15 - (-21 + WIN_HALF_W);
  const N_FLANK2_CX = (-21 + WIN_HALF_W + -15) / 2;
  createWallRect(N_FLANK1_W, 6, N_FLANK1_CX, 9, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -29, BTM_SPANDREL_CY, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -29, TOP_SPANDREL_CY, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(N_PIER_W, 6, N_PIER_CX, 9, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -21, BTM_SPANDREL_CY, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -21, TOP_SPANDREL_CY, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(N_FLANK2_W, 6, N_FLANK2_CX, 9, Z_NORTH, Math.PI, brickMat, true, true);
  createWallRect(N_FLANK1_W, 6, N_FLANK1_CX, 9, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -29, BTM_SPANDREL_CY, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -29, TOP_SPANDREL_CY, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(N_PIER_W, 6, N_PIER_CX, 9, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -21, BTM_SPANDREL_CY, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -21, TOP_SPANDREL_CY, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  createWallRect(N_FLANK2_W, 6, N_FLANK2_CX, 9, Z_NORTH_INT, 0, pebbledLongLeatherMat, false, true);
  stationGroup.add(buildWindow(-29, WIN_Y, -20, "N"));
  stationGroup.add(buildWindow(-21, WIN_Y, -20, "N"));
  const S_Z_EXT = -4.96;
  const S_Z_INT = -5.04;
  createWallRect(N_FLANK1_W, 6, N_FLANK1_CX, 9, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -29, BTM_SPANDREL_CY, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -29, TOP_SPANDREL_CY, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(N_PIER_W, 6, N_PIER_CX, 9, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -21, BTM_SPANDREL_CY, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -21, TOP_SPANDREL_CY, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(N_FLANK2_W, 6, N_FLANK2_CX, 9, S_Z_EXT, 0, brickMat, true, true);
  createWallRect(N_FLANK1_W, 6, N_FLANK1_CX, 9, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -29, BTM_SPANDREL_CY, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -29, TOP_SPANDREL_CY, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  createWallRect(N_PIER_W, 6, N_PIER_CX, 9, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, BTM_SPANDREL_H, -21, BTM_SPANDREL_CY, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  createWallRect(WIN_W, TOP_SPANDREL_H, -21, TOP_SPANDREL_CY, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  createWallRect(N_FLANK2_W, 6, N_FLANK2_CX, 9, S_Z_INT, Math.PI, pebbledLongLeatherMat, false, true);
  stationGroup.add(buildWindow(-29, WIN_Y, -5, "S"));
  stationGroup.add(buildWindow(-21, WIN_Y, -5, "S"));
  const W_FLANK1_L = -16 - WIN_HALF_W - -20;
  const W_FLANK1_CZ = (-20 + (-16 - WIN_HALF_W)) / 2;
  const W_PIER_L = -9 - WIN_HALF_W - (-16 + WIN_HALF_W);
  const W_PIER_CZ = -12.5;
  const W_FLANK2_L = -5 - (-9 + WIN_HALF_W);
  const W_FLANK2_CZ = (-9 + WIN_HALF_W + -5) / 2;
  createWallRect(W_FLANK1_L, 6, X_MIN, 9, W_FLANK1_CZ, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, X_MIN, BTM_SPANDREL_CY, -16, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, X_MIN, TOP_SPANDREL_CY, -16, -Math.PI / 2, brickMat, true, false);
  createWallRect(W_PIER_L, 6, X_MIN, 9, W_PIER_CZ, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, X_MIN, BTM_SPANDREL_CY, -9, -Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, X_MIN, TOP_SPANDREL_CY, -9, -Math.PI / 2, brickMat, true, false);
  createWallRect(W_FLANK2_L, 6, X_MIN, 9, W_FLANK2_CZ, -Math.PI / 2, brickMat, true, false);
  createWallRect(W_FLANK1_L, 6, INT_WALL_X, 9, W_FLANK1_CZ, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, INT_WALL_X, BTM_SPANDREL_CY, -16, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, INT_WALL_X, TOP_SPANDREL_CY, -16, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(W_PIER_L, 6, INT_WALL_X, 9, W_PIER_CZ, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, INT_WALL_X, BTM_SPANDREL_CY, -9, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, INT_WALL_X, TOP_SPANDREL_CY, -9, Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(W_FLANK2_L, 6, INT_WALL_X, 9, W_FLANK2_CZ, Math.PI / 2, pebbledLongLeatherMat, false, false);
  stationGroup.add(buildWindow(-35, WIN_Y, -16, "W"));
  stationGroup.add(buildWindow(-35, WIN_Y, -9, "W"));
  stationGroup.add(buildWindow(-35, 2.825, -16, "W"));
  stationGroup.add(buildWindow(-35, 2.825, -9, "W"));
  const upWinOuterGoldFrameGeo = createMiteredPictureFrameGeometry(
    WINDOW_WIDTH + 2 * 0.07,
    WINDOW_HEIGHT + 2 * 0.07,
    0.07,
    0.04
  );
  localGeos.push(upWinOuterGoldFrameGeo);
  const upWinInnerBlackFrameGeo = createMiteredPictureFrameGeometry(
    WINDOW_WIDTH,
    WINDOW_HEIGHT,
    0.07,
    0.035
  );
  localGeos.push(upWinInnerBlackFrameGeo);
  const upWinMullionGeo = createWindowMullionCrossGeometry(
    WINDOW_WIDTH,
    WINDOW_HEIGHT,
    0.05,
    0.03
  );
  localGeos.push(upWinMullionGeo);
  const upWinGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  localGeos.push(upWinGlassGeo);
  const buildExteriorFakeWindow = (wx, wy, wz, facing) => {
    const winGroup = new THREE.Group();
    winGroup.name = `ExteriorFakeWindow_${wx}_${wy}_${wz}_${facing}`;
    winGroup.position.set(wx, wy, wz);
    if (facing === "W") {
      winGroup.rotation.y = Math.PI / 2;
    } else if (facing === "N") {
      winGroup.rotation.y = 0;
    } else if (facing === "S") {
      winGroup.rotation.y = Math.PI;
    } else if (facing === "E") {
      winGroup.rotation.y = -Math.PI / 2;
    }
    const extGlass = new THREE.Mesh(upWinGlassGeo, theaterPrivacyGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -5e-3);
    winGroup.add(extGlass);
    const innerBlackFrame = new THREE.Mesh(upWinInnerBlackFrameGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, -0.0175);
    winGroup.add(innerBlackFrame);
    const mullion = new THREE.Mesh(upWinMullionGeo, windowMullionBlackMat);
    mullion.position.set(0, 0, -0.015);
    winGroup.add(mullion);
    const outerGoldFrame = new THREE.Mesh(upWinOuterGoldFrameGeo, darkGoldTrimMat);
    outerGoldFrame.position.set(0, 0, -0.02);
    winGroup.add(outerGoldFrame);
    return winGroup;
  };
  stationGroup.add(buildExteriorFakeWindow(-29, 2.825, S_Z_EXT, "S"));
  const E_X_EXT = -14.96;
  const E_X_INT = -15.04;
  createWallRect(W_FLANK1_L, 6, E_X_EXT, 9, W_FLANK1_CZ, Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, E_X_EXT, BTM_SPANDREL_CY, -16, Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, E_X_EXT, TOP_SPANDREL_CY, -16, Math.PI / 2, brickMat, true, false);
  createWallRect(W_PIER_L, 6, E_X_EXT, 9, W_PIER_CZ, Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, E_X_EXT, BTM_SPANDREL_CY, -9, Math.PI / 2, brickMat, true, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, E_X_EXT, TOP_SPANDREL_CY, -9, Math.PI / 2, brickMat, true, false);
  createWallRect(W_FLANK2_L, 6, E_X_EXT, 9, W_FLANK2_CZ, Math.PI / 2, brickMat, true, false);
  createWallRect(W_FLANK1_L, 6, E_X_INT, 9, W_FLANK1_CZ, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, E_X_INT, BTM_SPANDREL_CY, -16, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, E_X_INT, TOP_SPANDREL_CY, -16, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(W_PIER_L, 6, E_X_INT, 9, W_PIER_CZ, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, BTM_SPANDREL_H, E_X_INT, BTM_SPANDREL_CY, -9, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(WIN_W, TOP_SPANDREL_H, E_X_INT, TOP_SPANDREL_CY, -9, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  createWallRect(W_FLANK2_L, 6, E_X_INT, 9, W_FLANK2_CZ, -Math.PI / 2, pebbledLongLeatherMat, false, false);
  stationGroup.add(buildWindow(-15, WIN_Y, -16, "E"));
  stationGroup.add(buildWindow(-15, WIN_Y, -9, "E"));
  const applyCornerColumnUvs = (geo) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        if (ny > 0.5) {
          uv.setXY(i, 0.5, 0.5);
        } else {
          const u = nx > 0.5 ? (pos.getZ(i) + 0.14) / 0.28 : (pos.getX(i) + 0.14) / 0.28;
          uv.setXY(i, Math.max(0, Math.min(1, u)), y / 2);
        }
      }
      uv.needsUpdate = true;
    }
  };
  const createSolidCornerColumn = (cx, cz, ptsXZ) => {
    const shape = new THREE.Shape();
    shape.moveTo(ptsXZ[0][0], -ptsXZ[0][1]);
    for (let i = 1; i < ptsXZ.length; i++) {
      shape.lineTo(ptsXZ[i][0], -ptsXZ[i][1]);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 12.02,
      bevelEnabled: false
    });
    geo.rotateX(-Math.PI / 2);
    geo.computeVertexNormals();
    applyCornerColumnUvs(geo);
    localGeos.push(geo);
    const mesh = new THREE.Mesh(geo, darkGoldTrimMat);
    mesh.position.set(cx, 0, cz);
    mesh.name = "FirehouseSolidCornerColumn";
    stationGroup.add(mesh);
    return mesh;
  };
  createSolidCornerColumn(-35, -20, [
    [0.14, 0],
    [0.14, -0.14],
    [-0.14, -0.14],
    [-0.14, 0.14],
    [0, 0.14],
    [0, 0]
  ]);
  createSolidCornerColumn(-15, -20, [
    [-0.14, 0],
    [-0.14, -0.14],
    [0.14, -0.14],
    [0.14, 0.14],
    [0, 0.14],
    [0, 0]
  ]);
  createSolidCornerColumn(-35, -5, [
    [0.14, 0],
    [0.14, 0.14],
    [-0.14, 0.14],
    [-0.14, -0.14],
    [0, -0.14],
    [0, 0]
  ]);
  createSolidCornerColumn(-15, -5, [
    [-0.14, 0],
    [-0.14, 0.14],
    [0.14, 0.14],
    [0.14, -0.14],
    [0, -0.14],
    [0, 0]
  ]);
  const roomLight1 = new THREE.PointLight("#fef08a", 2.2, 20);
  roomLight1.position.set(-25, 4.5, -10);
  stationGroup.add(roomLight1);
  const garageLight = new THREE.PointLight("#fef08a", 2.2, 20);
  garageLight.position.set(-25, 4.5, -17.5);
  stationGroup.add(garageLight);
  const upLight1 = new THREE.PointLight("#fef08a", 2, 18);
  upLight1.position.set(-29, 10, -12.5);
  stationGroup.add(upLight1);
  const upLight2 = new THREE.PointLight("#fef08a", 2, 18);
  upLight2.position.set(-25, 10, -8.75);
  stationGroup.add(upLight2);
  let isGarageDoor1Open = false;
  let garageDoor1Progress = 0;
  let garageDoor1Timer = 0;
  let isGarageDoor2Open = false;
  let garageDoor2Progress = 0;
  let garageDoor2Timer = 0;
  let isNormalDoorOpen = false;
  let normalDoorProgress = 0;
  let normalDoorTimer = 0;
  let isOfficeDoorOpen = false;
  let officeDoorProgress = 0;
  let officeDoorTimer = 0;
  let officeDoorPivotL;
  let officeDoorPivotR;
  let officeDoorCasing;
  let officeDoorHitbox;
  const officeGroup = new THREE.Group();
  officeGroup.name = "FirehouseUpstairsNEOffice2x2";
  const offWestWallGeo = new THREE.BoxGeometry(0.08, 5.985, OFF_D);
  localGeos.push(offWestWallGeo);
  const offWestWall = new THREE.Mesh(offWestWallGeo, pebbledLongLeatherMat);
  offWestWall.position.set(OFF_X_MIN, LEVEL2_Y + 5.985 / 2, (OFF_Z_NORTH + OFF_Z_SOUTH) / 2);
  officeGroup.add(offWestWall);
  const offSouthFlankGeo = new THREE.BoxGeometry(4, 5.985, 0.08);
  localGeos.push(offSouthFlankGeo);
  const offSouthFlank = new THREE.Mesh(offSouthFlankGeo, pebbledLongLeatherMat);
  offSouthFlank.position.set(-23, LEVEL2_Y + 5.985 / 2, OFF_Z_SOUTH);
  officeGroup.add(offSouthFlank);
  const offSouthRightGeo = new THREE.BoxGeometry(4, 5.985, 0.08);
  localGeos.push(offSouthRightGeo);
  const offSouthRight = new THREE.Mesh(offSouthRightGeo, pebbledLongLeatherMat);
  offSouthRight.position.set(-17, LEVEL2_Y + 5.985 / 2, OFF_Z_SOUTH);
  officeGroup.add(offSouthRight);
  const offHeaderH = 5.985 - OFF_DOOR_H;
  const offSouthHeaderGeo = new THREE.BoxGeometry(OFF_DOOR_W, offHeaderH, 0.08);
  localGeos.push(offSouthHeaderGeo);
  const offSouthHeader = new THREE.Mesh(offSouthHeaderGeo, pebbledLongLeatherMat);
  offSouthHeader.position.set(OFF_DOOR_CX, LEVEL2_Y + OFF_DOOR_H + offHeaderH / 2, OFF_Z_SOUTH);
  officeGroup.add(offSouthHeader);
  officeDoorCasing = createDoorCasingMesh(
    OFF_DOOR_W,
    OFF_DOOR_H,
    0.08,
    CASING_DEPTH_NORTH,
    darkGoldTrimMat,
    5e-3
  );
  officeDoorCasing.name = "FirehouseOfficeDoorCasing";
  officeDoorCasing.position.set(OFF_DOOR_CX, LEVEL2_Y, OFF_Z_SOUTH);
  officeDoorCasing.rotation.y = Math.PI / 2;
  officeGroup.add(officeDoorCasing);
  const offDoorLeafW = OFF_DOOR_W / 2;
  const offDoorLeafH = OFF_DOOR_H;
  const offDoorLeafThick = 0.035;
  const createOfficeDoorLeaf = (isWestLeaf) => {
    const leafGeo = new THREE.BoxGeometry(offDoorLeafW, offDoorLeafH, offDoorLeafThick);
    localGeos.push(leafGeo);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const px = lPos.getX(i);
        const py = lPos.getY(i);
        const nz = lNorm.getZ(i);
        const normX = (px + offDoorLeafW / 2) / offDoorLeafW;
        const v = (py + offDoorLeafH / 2) / offDoorLeafH;
        if (nz > 0.5) {
          const u = isWestLeaf ? normX * 0.5 : 0.5 + normX * 0.5;
          lUv.setXY(i, u, v);
        } else if (nz < -0.5) {
          const u = isWestLeaf ? 0.5 + (1 - normX) * 0.5 : (1 - normX) * 0.5;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      frontDoorMat,
      // +Z South face (facing room)
      frontDoorMat
      // -Z North face (facing office)
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafMesh.userData = { isOfficeDoor: true, isFirehouseOfficeDoor: true };
    return leafMesh;
  };
  officeDoorPivotL = new THREE.Group();
  officeDoorPivotL.name = "FirehouseOfficeDoorPivotL";
  officeDoorPivotL.position.set(OFF_DOOR_CX - offDoorLeafW / 2, LEVEL2_Y + offDoorLeafH / 2, OFF_Z_SOUTH);
  const officeDoorMeshL = createOfficeDoorLeaf(true);
  officeDoorPivotL.add(officeDoorMeshL);
  officeGroup.add(officeDoorPivotL);
  officeDoorPivotR = new THREE.Group();
  officeDoorPivotR.name = "FirehouseOfficeDoorPivotR";
  officeDoorPivotR.position.set(OFF_DOOR_CX + offDoorLeafW / 2, LEVEL2_Y + offDoorLeafH / 2, OFF_Z_SOUTH);
  const officeDoorMeshR = createOfficeDoorLeaf(false);
  officeDoorPivotR.add(officeDoorMeshR);
  officeGroup.add(officeDoorPivotR);
  officeDoorHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(OFF_DOOR_W + 0.2, OFF_DOOR_H + 0.2, 0.4),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  officeDoorHitbox.position.set(OFF_DOOR_CX, LEVEL2_Y + OFF_DOOR_H / 2, OFF_Z_SOUTH);
  officeDoorHitbox.userData = { isOfficeDoor: true, isFirehouseOfficeDoor: true };
  officeGroup.add(officeDoorHitbox);
  const officeLight = new THREE.PointLight("#fef08a", 2.2, 14);
  officeLight.position.set((OFF_X_MIN + OFF_X_MAX) / 2, 11.5, (OFF_Z_NORTH + OFF_Z_SOUTH) / 2);
  officeGroup.add(officeLight);
  stationGroup.add(officeGroup);
  const canteenKitchen = createCanteenKitchen({
    level2Y: LEVEL2_Y,
    roomXMin: -35,
    roomXMax: -25,
    roomZNorth: -20,
    roomZSouth: -12.5
  });
  stationGroup.add(canteenKitchen.group);
  const lastPlayerPos = new THREE.Vector3(-999, -999, -999);
  let slide = null;
  const canUseFirehousePole = (p) => {
    const onLevel2 = Math.abs(p.y - (LEVEL2_Y + 2)) < 0.6;
    const nearPole = Math.hypot(p.x - POLE_X, p.z - POLE_Z) < 1.4;
    return onLevel2 && nearPole;
  };
  const firehousePolePose = (start, seconds) => {
    const smooth = (u) => {
      u = Math.max(0, Math.min(1, u));
      return u * u * (3 - 2 * u);
    };
    const northwest = -3 * Math.PI / 4;
    const startAngle = Math.atan2(start.z - POLE_Z, start.x - POLE_X);
    const angleDelta = Math.atan2(Math.sin(northwest - startAngle), Math.cos(northwest - startAngle));
    const entryAngle = startAngle + angleDelta;
    const startRadius = Math.max(0.12, Math.hypot(start.x - POLE_X, start.z - POLE_Z));
    const orbitRadius = 0.42;
    const initialYaw = start.yaw ?? 0, initialPitch = start.pitch ?? 0;
    const inwardYaw = Math.PI / 2 - entryAngle;
    const entryYaw = initialYaw + Math.atan2(Math.sin(inwardYaw - initialYaw), Math.cos(inwardYaw - initialYaw));
    let angle, radius, y, yaw, pitch;
    if (seconds < 0.45) {
      const u = smooth(seconds / 0.45);
      angle = startAngle + angleDelta * u;
      radius = startRadius + (orbitRadius - startRadius) * u;
      y = start.y;
      yaw = initialYaw + (entryYaw - initialYaw) * u;
      pitch = initialPitch * (1 - u);
    } else if (seconds < 2.85) {
      const u = smooth((seconds - 0.45) / 2.4);
      angle = entryAngle + Math.PI * 2 * u;
      radius = orbitRadius;
      y = start.y + (FLOOR_Y + 2 - start.y) * u;
      yaw = entryYaw - Math.PI * 2 * u;
      pitch = 0;
    } else {
      const u = smooth((seconds - 2.85) / 0.55);
      angle = entryAngle + Math.PI * 2;
      radius = orbitRadius + (1.1 - orbitRadius) * u;
      y = FLOOR_Y + 2;
      yaw = entryYaw - Math.PI * 2 + Math.PI * u;
      pitch = 0;
    }
    return { x: POLE_X + Math.cos(angle) * radius, y, z: POLE_Z + Math.sin(angle) * radius, yaw, pitch };
  };
  const canSlide = (p) => !slide && canUseFirehousePole(p);
  const startSlide = (p) => {
    if (!canSlide(p)) return false;
    slide = { start: { x: p.x, y: p.y, z: p.z }, last: { x: p.x, y: p.y, z: p.z }, t: 0 };
    return true;
  };
  const advanceSlide = (p, dt, flying = false, view) => {
    if (!slide) return false;
    if (flying || Math.hypot(p.x - slide.last.x, p.y - slide.last.y, p.z - slide.last.z) > 1.5) {
      slide = null;
      return false;
    }
    if (slide.start.yaw === void 0 && view) {
      slide.start.yaw = view.yaw;
      slide.start.pitch = view.pitch;
    }
    slide.t += Math.min(0.05, Math.max(0, dt));
    const pose = firehousePolePose(slide.start, slide.t);
    p.set(pose.x, pose.y, pose.z);
    view?.set(pose.yaw, pose.pitch);
    slide.last = { x: pose.x, y: pose.y, z: pose.z };
    if (slide.t >= 3.4) {
      slide = null;
    }
    return true;
  };
  let fireFleet = null;
  let fleetDisposed = false;
  const loadFireFleet = async () => {
    try {
      const response = await fetch("https://raw.githubusercontent.com/regtable/assets/main/retro-road/fire-station/fleet/fleet-manifest.json?t=" + Date.now());
      if (!response.ok) throw new Error("Fire fleet manifest " + response.status);
      const manifest = await response.json();
      const fleetModule = await import(
        /* @vite-ignore */
        manifest.moduleUrl
      );
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const loaded = await fleetModule.createFleet(stationGroup, new GLTFLoader());
      if (fleetDisposed) loaded.dispose();
      else fireFleet = loaded;
    } catch (error) {
      console.error("Fire fleet failed to load", error);
    }
  };
  void loadFireFleet();
  const update = (delta, playerPos, muted = true) => {
    fireFleet?.update(delta, [garageDoor1Progress, garageDoor2Progress], playerPos, muted);
    lastPlayerPos.copy(playerPos);
    if (!slide && canUseFirehousePole(playerPos)) {
      const distToPole = Math.hypot(playerPos.x - POLE_X, playerPos.z - POLE_Z);
      if (distToPole < POLE_HOLE_R * 0.85) {
        startSlide(playerPos);
      }
    }
    const distToGarage1Z = Math.abs(playerPos.z - Z_NORTH);
    const distToGarage1X = Math.abs(playerPos.x - GARAGE_DOOR_1_CX);
    const nearGarage1 = distToGarage1Z <= 2.8 && distToGarage1X <= 2.5 && playerPos.y < 5.5;
    if (nearGarage1 || fireFleet?.needsDoor(0)) {
      if (!isGarageDoor1Open) isGarageDoor1Open = true;
      garageDoor1Timer = 2;
    } else if (isGarageDoor1Open) {
      garageDoor1Timer -= delta;
      if (garageDoor1Timer <= 0) {
        isGarageDoor1Open = false;
        garageDoor1Timer = 0;
      }
    }
    const targetGarage1Progress = isGarageDoor1Open ? 1 : 0;
    if (Math.abs(garageDoor1Progress - targetGarage1Progress) > 5e-4) {
      garageDoor1Progress = THREE.MathUtils.lerp(garageDoor1Progress, targetGarage1Progress, Math.min(1, delta * 4));
      door1.updateVertices(garageDoor1Progress);
    }
    const distToGarage2Z = Math.abs(playerPos.z - Z_NORTH);
    const distToGarage2X = Math.abs(playerPos.x - GARAGE_DOOR_2_CX);
    const nearGarage2 = distToGarage2Z <= 2.8 && distToGarage2X <= 2.5 && playerPos.y < 5.5;
    if (nearGarage2 || fireFleet?.needsDoor(1)) {
      if (!isGarageDoor2Open) isGarageDoor2Open = true;
      garageDoor2Timer = 2;
    } else if (isGarageDoor2Open) {
      garageDoor2Timer -= delta;
      if (garageDoor2Timer <= 0) {
        isGarageDoor2Open = false;
        garageDoor2Timer = 0;
      }
    }
    const targetGarage2Progress = isGarageDoor2Open ? 1 : 0;
    if (Math.abs(garageDoor2Progress - targetGarage2Progress) > 5e-4) {
      garageDoor2Progress = THREE.MathUtils.lerp(garageDoor2Progress, targetGarage2Progress, Math.min(1, delta * 4));
      door2.updateVertices(garageDoor2Progress);
    }
    const distToNormalDoorZ = Math.abs(playerPos.z - Z_NORTH);
    const distToNormalDoorX = Math.abs(playerPos.x - NORMAL_DOOR_CX);
    const nearNormalDoor = distToNormalDoorZ <= 2.8 && distToNormalDoorX <= 1.8 && playerPos.y < 5.5;
    if (nearNormalDoor) {
      if (!isNormalDoorOpen) isNormalDoorOpen = true;
      normalDoorTimer = 2;
    } else if (isNormalDoorOpen) {
      normalDoorTimer -= delta;
      if (normalDoorTimer <= 0) {
        isNormalDoorOpen = false;
        normalDoorTimer = 0;
      }
    }
    const targetNormalProgress = isNormalDoorOpen ? 1 : 0;
    if (Math.abs(normalDoorProgress - targetNormalProgress) > 5e-4) {
      normalDoorProgress = THREE.MathUtils.lerp(normalDoorProgress, targetNormalProgress, Math.min(1, delta * 6));
      const slideDist = normalDoorProgress * (normalDoorLeafW + 0.1);
      normalDoorPivotL.position.x = NORMAL_DOOR_CX - normalDoorLeafW / 2 - slideDist;
      normalDoorPivotR.position.x = NORMAL_DOOR_CX + normalDoorLeafW / 2 + slideDist;
    }
    canteenKitchen.update(delta);
    const onFloor2 = playerPos.y >= 5.5 && playerPos.y <= 11.8;
    const distToOfficeDoorZ = Math.abs(playerPos.z - OFF_Z_SOUTH);
    const distToOfficeDoorX = Math.abs(playerPos.x - OFF_DOOR_CX);
    const nearOfficeDoor = onFloor2 && distToOfficeDoorZ <= 2.8 && distToOfficeDoorX <= 2.2;
    if (nearOfficeDoor) {
      if (!isOfficeDoorOpen) isOfficeDoorOpen = true;
      officeDoorTimer = 2;
    } else if (isOfficeDoorOpen) {
      officeDoorTimer -= delta;
      if (officeDoorTimer <= 0) {
        isOfficeDoorOpen = false;
        officeDoorTimer = 0;
      }
    }
    const targetOfficeProgress = isOfficeDoorOpen ? 1 : 0;
    if (Math.abs(officeDoorProgress - targetOfficeProgress) > 5e-4) {
      officeDoorProgress = THREE.MathUtils.lerp(officeDoorProgress, targetOfficeProgress, Math.min(1, delta * 6));
      const slideDist = officeDoorProgress * (offDoorLeafW + 0.05);
      officeDoorPivotL.position.x = OFF_DOOR_CX - offDoorLeafW / 2 - slideDist;
      officeDoorPivotR.position.x = OFF_DOOR_CX + offDoorLeafW / 2 + slideDist;
    }
  };
  const handleClick = (clickedObject) => {
    if (canteenKitchen.handleClick(clickedObject)) return true;
    let curr = clickedObject;
    while (curr && curr !== stationGroup) {
      if (curr.name === "FirePole_Gold" || curr.userData?.isFirePole) {
        if (canSlide(lastPlayerPos)) {
          return startSlide(lastPlayerPos);
        }
      }
      if (curr === officeDoorCasing || curr === officeDoorHitbox || curr === officeDoorPivotL || curr === officeDoorPivotR || curr.userData?.isOfficeDoor || curr.userData?.isFirehouseOfficeDoor) {
        isOfficeDoorOpen = !isOfficeDoorOpen;
        officeDoorTimer = isOfficeDoorOpen ? 6 : 0;
        return true;
      }
      if (curr === normalDoorCasing || curr === normalDoorHitbox || curr === normalDoorPivotL || curr === normalDoorPivotR || curr.userData?.isNormalFrontDoor || curr.userData?.isFirehouseFrontDoor) {
        isNormalDoorOpen = !isNormalDoorOpen;
        normalDoorTimer = isNormalDoorOpen ? 6 : 0;
        return true;
      }
      if (curr === door1.casing || curr === door1.mesh || curr === door1.hitBox || curr === door1.drumMesh || curr.userData?.isFirehouseGarageDoor && curr.userData?.doorCx === GARAGE_DOOR_1_CX) {
        isGarageDoor1Open = !isGarageDoor1Open;
        garageDoor1Timer = isGarageDoor1Open ? 6 : 0;
        return true;
      }
      if (curr === door2.casing || curr === door2.mesh || curr === door2.hitBox || curr === door2.drumMesh || curr.userData?.isFirehouseGarageDoor && curr.userData?.doorCx === GARAGE_DOOR_2_CX) {
        isGarageDoor2Open = !isGarageDoor2Open;
        garageDoor2Timer = isGarageDoor2Open ? 6 : 0;
        return true;
      }
      if (curr.userData?.isGarageDoor || curr.userData?.isFirehouseGarageDoor) {
        if (Math.abs(lastPlayerPos.x - GARAGE_DOOR_1_CX) < Math.abs(lastPlayerPos.x - GARAGE_DOOR_2_CX)) {
          isGarageDoor1Open = !isGarageDoor1Open;
          garageDoor1Timer = isGarageDoor1Open ? 6 : 0;
        } else {
          isGarageDoor2Open = !isGarageDoor2Open;
          garageDoor2Timer = isGarageDoor2Open ? 6 : 0;
        }
        return true;
      }
      curr = curr.parent;
    }
    return false;
  };
  const surface = (pos, feet, playerRadius = 0.35) => {
    const canteenSurf = canteenKitchen.surface(pos, feet, playerRadius);
    if (canteenSurf !== null) return canteenSurf;
    const x = pos.x;
    const z = pos.z;
    if (x < X_MIN - 0.5 || x > X_MAX + 0.5 || z < Z_NORTH - 0.5 || z > Z_SOUTH + 0.5) {
      return null;
    }
    if (x >= X_MIN + playerRadius && x <= X_MAX - playerRadius && z >= Z_NORTH + playerRadius && z <= Z_SOUTH - playerRadius) {
      if (Math.abs(feet - ROOF_Y) < 1) {
        return ROOF_Y;
      }
    }
    const inStairsX = x >= STAIR_X_START - 0.25 && x <= STAIR_X_END + 0.25;
    const inStairsZ = z >= -6.75 && z <= -5;
    if (inStairsX && inStairsZ) {
      let stairSurf;
      if (x <= STAIR_X_START) {
        stairSurf = FLOOR_Y;
      } else if (x >= STAIR_X_END) {
        stairSurf = LEVEL2_Y;
      } else if (x >= LANDING_X_START && x <= LANDING_X_END) {
        stairSurf = LANDING_Y;
      } else if (x < LANDING_X_START) {
        const stepIdx = Math.min(FLIGHT1_STEPS - 1, Math.floor((x - STAIR_X_START) / STEP_RUN));
        stairSurf = FLOOR_Y + (stepIdx + 1) * STEP_RISE;
      } else {
        const stepIdx = Math.min(FLIGHT2_STEPS - 1, Math.floor((x - LANDING_X_END) / STEP_RUN));
        stairSurf = LANDING_Y + (stepIdx + 1) * STEP_RISE;
      }
      if (Math.abs(feet - stairSurf) <= 0.85 || feet >= stairSurf - 0.3 && feet <= stairSurf + 0.5) {
        return stairSurf;
      }
    }
    if (x >= X_MIN + playerRadius && x <= X_MAX - playerRadius && z >= Z_NORTH + playerRadius && z <= Z_SOUTH - playerRadius) {
      const inStairHole = x >= HOLE_X_MIN && x <= HOLE_X_MAX && z >= HOLE_Z_NORTH && z <= HOLE_Z_SOUTH;
      const inPoleHole = Math.hypot(x - POLE_X, z - POLE_Z) < POLE_HOLE_R - 0.05;
      if (!inStairHole && !inPoleHole && Math.abs(feet - LEVEL2_Y) < 1.2) {
        return LEVEL2_Y;
      }
    }
    return null;
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    if (slide) return false;
    const inFirehouseZone = curPos.x >= X_MIN - 1 && curPos.x <= X_MAX + 1 && curPos.z >= Z_NORTH - 1 && curPos.z <= Z_SOUTH + 1 || candidatePos.x >= X_MIN - 1 && candidatePos.x <= X_MAX + 1 && candidatePos.z >= Z_NORTH - 1 && candidatePos.z <= Z_SOUTH + 1;
    if (!inFirehouseZone) return false;
    if (canteenKitchen.checkCollision(candidatePos, curPos, playerRadius)) return true;
    const r = playerRadius;
    const p1x = curPos.x;
    const p1z = curPos.z;
    const p2x = candidatePos.x;
    const p2z = candidatePos.z;
    const feet = Math.min(candidatePos.y, curPos.y) - 2;
    if (feet >= 11.5) {
      if (p2x < X_MIN + r || p2x > X_MAX - r || p2z < Z_NORTH + r || p2z > Z_SOUTH - r) {
        return true;
      }
      return false;
    }
    const inStairZoneX = p2x >= HOLE_X_MIN - 0.2 && p2x <= HOLE_X_MAX + 0.2;
    const inStairZoneZ = p2z >= HOLE_Z_NORTH - 0.2 && p2z <= HOLE_Z_SOUTH + 0.2;
    const onStairTransition = inStairZoneX && inStairZoneZ && feet >= 0 && feet <= 6.5;
    if (feet >= 5.5 && feet < 11.5) {
      if (p2x < X_MIN + r || p2x > X_MAX - r || p2z < Z_NORTH + r || p2z > Z_SOUTH - r) {
        return true;
      }
      const inOffWestZ = p2z >= OFF_Z_NORTH - r && p2z <= OFF_Z_SOUTH + r;
      if (inOffWestZ) {
        const crossingWest = curPos.x < OFF_X_MIN && p2x >= OFF_X_MIN - r || curPos.x >= OFF_X_MIN && p2x < OFF_X_MIN + r;
        if (crossingWest || Math.abs(p2x - OFF_X_MIN) <= 0.04 + r) {
          return true;
        }
      }
      const inOffSouthX = p2x >= OFF_X_MIN - r && p2x <= OFF_X_MAX + r;
      if (inOffSouthX) {
        const crossingSouth = curPos.z < OFF_Z_SOUTH && p2z >= OFF_Z_SOUTH - r || curPos.z >= OFF_Z_SOUTH && p2z < OFF_Z_SOUTH + r;
        if (crossingSouth || Math.abs(p2z - OFF_Z_SOUTH) <= 0.04 + r) {
          const inDoorway = p2x >= OFF_DOOR_CX - OFF_DOOR_W / 2 + r && p2x <= OFF_DOOR_CX + OFF_DOOR_W / 2 - r;
          const canPass = isOfficeDoorOpen || officeDoorProgress > 0.6;
          if (!inDoorway || !canPass) {
            return true;
          }
        }
      }
      if (!onStairTransition) {
        const inHoleSpanX = p2x >= HOLE_X_MIN - r && p2x <= HOLE_X_MAX + r;
        if (inHoleSpanX && p1z <= HOLE_Z_NORTH && p2z > HOLE_Z_NORTH - r) {
          return true;
        }
        const inHoleSpanZ = p2z >= HOLE_Z_NORTH - r && p2z <= HOLE_Z_SOUTH + r;
        if (inHoleSpanZ && p1x <= HOLE_X_MIN && p2x > HOLE_X_MIN - r) {
          return true;
        }
      }
      return false;
    }
    if (feet < 5.5) {
      const inNorthZ = p2z >= Z_NORTH - 0.15 - r && p2z <= Z_NORTH_INT + 0.15 + r;
      if (inNorthZ && p2x >= X_MIN - r && p2x <= X_MAX + r) {
        const inNormalDoor = p2x >= NORMAL_DOOR_CX - NORMAL_DOOR_W / 2 + r && p2x <= NORMAL_DOOR_CX + NORMAL_DOOR_W / 2 - r;
        const isNormalDoorPassable = isNormalDoorOpen || normalDoorProgress > 0.6;
        if (inNormalDoor && isNormalDoorPassable) {
        } else {
          const inDoor1 = p2x >= GARAGE_DOOR_1_CX - GARAGE_DOOR_W / 2 + r && p2x <= GARAGE_DOOR_1_CX + GARAGE_DOOR_W / 2 - r;
          const isDoor1Passable = isGarageDoor1Open || garageDoor1Progress > 0.6;
          if (inDoor1 && isDoor1Passable) {
          } else {
            const inDoor2 = p2x >= GARAGE_DOOR_2_CX - GARAGE_DOOR_W / 2 + r && p2x <= GARAGE_DOOR_2_CX + GARAGE_DOOR_W / 2 - r;
            const isDoor2Passable = isGarageDoor2Open || garageDoor2Progress > 0.6;
            if (inDoor2 && isDoor2Passable) {
            } else {
              return true;
            }
          }
        }
      }
      const inWestX = p2x >= X_MIN - 0.15 - r && p2x <= X_MIN + 0.15 + r;
      if (inWestX && p2z >= Z_NORTH - r && p2z <= Z_SOUTH + r) {
        return true;
      }
      if (p2x >= X_MIN - r && p2x <= X_MAX + r) {
        if (Math.abs(p2z - Z_SOUTH) <= 0.15 + r) {
          return true;
        }
      }
      if (p2z >= Z_NORTH - r && p2z <= Z_SOUTH + r) {
        if (Math.abs(p2x - X_MAX) <= 0.15 + r) {
          return true;
        }
      }
    }
    return false;
  };
  const dispose = () => {
    fleetDisposed = true;
    fireFleet?.dispose();
    canteenKitchen.dispose();
    stationGroup.removeFromParent();
    localGeos.forEach((g) => g.dispose());
    localMats.forEach((m) => m.dispose());
    localTextures.forEach((t) => t.dispose());
  };
  return {
    group: stationGroup,
    update,
    checkCollision,
    surface,
    handleClick,
    canSlide,
    startSlide,
    advanceSlide,
    dispose,
    get isFrontDoorOpen() {
      return isNormalDoorOpen;
    },
    get isGarageDoorOpen() {
      return isGarageDoor1Open || isGarageDoor2Open;
    },
    get isGarageDoor1Open() {
      return isGarageDoor1Open;
    },
    get isGarageDoor2Open() {
      return isGarageDoor2Open;
    },
    get isOfficeDoorOpen() {
      return isOfficeDoorOpen;
    },
    get isOven1Open() {
      return canteenKitchen.isOven1Open;
    },
    get isOven2Open() {
      return canteenKitchen.isOven2Open;
    },
    get isCupboardOpen() {
      return canteenKitchen.isCupboardOpen;
    }
  };
}

// musicStore.ts
export function createMusicStore({ THREE, WINDOW_WIDTH, WINDOW_HEIGHT, theaterPrivacyGlassMat, winOuterGoldFrameGeo, darkGoldTrimMat, winBlackFrameAndCrossGeo, windowMullionBlackMat, createMiteredPictureFrameGeometry, createWindowMullionCrossGeometry, GLTFLoader, syncBayWindowBounds, createMusicStoreStudio, createStudioStations, createRecordingBooths, createCircularElevator, lightGoldTrimMat, buildMiteredPrismBeam, texturedBlackBasicMat, createMerchantCounter, INSTRUMENT_BY_GEAR, registerProceduralCanvas, createCashRegister, createDoorCasingMesh, checkBayWindowsCollision, playCashRegisterChaching }, textureLoader, sharedMaterials, options) {
  const storeGroup = new THREE.Group();
  storeGroup.name = "MusicStore";
  const doorWestExtTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vintage-vinyls-door.png"
  );
  doorWestExtTex.colorSpace = THREE.SRGBColorSpace;
  const doorWestExtMat = new THREE.MeshBasicMaterial({
    map: doorWestExtTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const brickMat = sharedMaterials.ext12mBrickMat || new THREE.MeshBasicMaterial({ color: "#7f1d1d", side: THREE.FrontSide, fog: false });
  const doubleSideBrickMat = new THREE.MeshBasicMaterial({
    map: brickMat.map,
    side: THREE.DoubleSide,
    fog: false
  });
  const wallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vinyl-waveform-wall.png";
  const wallTex = textureLoader.load(wallTexUrl);
  wallTex.wrapS = THREE.RepeatWrapping;
  wallTex.wrapT = THREE.ClampToEdgeWrapping;
  wallTex.colorSpace = THREE.SRGBColorSpace;
  const musicWallMat = new THREE.MeshBasicMaterial({
    map: wallTex,
    side: THREE.FrontSide,
    fog: false
  });
  const defaultFloorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/black-parquet.png";
  const defaultFloorTex = textureLoader.load(defaultFloorTexUrl);
  defaultFloorTex.wrapS = THREE.RepeatWrapping;
  defaultFloorTex.wrapT = THREE.RepeatWrapping;
  defaultFloorTex.repeat.set(5, 5);
  defaultFloorTex.colorSpace = THREE.SRGBColorSpace;
  const musicFloorMat = sharedMaterials.floorMat || new THREE.MeshBasicMaterial({
    map: defaultFloorTex,
    fog: false,
    side: THREE.FrontSide
  });
  const defaultCeilTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/black-parquet.png";
  const defaultCeilTex = textureLoader.load(defaultCeilTexUrl);
  defaultCeilTex.wrapS = THREE.RepeatWrapping;
  defaultCeilTex.wrapT = THREE.RepeatWrapping;
  defaultCeilTex.repeat.set(5, 5);
  defaultCeilTex.generateMipmaps = true;
  defaultCeilTex.minFilter = THREE.LinearMipmapLinearFilter;
  defaultCeilTex.magFilter = THREE.LinearFilter;
  defaultCeilTex.anisotropy = 16;
  defaultCeilTex.colorSpace = THREE.SRGBColorSpace;
  const musicCeilMat = sharedMaterials.ceilingMat || new THREE.MeshBasicMaterial({
    map: defaultCeilTex,
    side: THREE.FrontSide,
    fog: false
  });
  const interiorNeutralGlassMat = new THREE.MeshStandardMaterial({
    color: "#f1f5f9",
    transparent: true,
    opacity: 0.12,
    roughness: 0.05,
    metalness: 0.1,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const DOOR_CENTER_Z = 30;
  const DOOR_CENTER_X = -35.04;
  const INT_WALL_X = -34.96;
  const CASING_CENTER_X = -35;
  const POCKET_X = -35;
  const CASING_DEPTH = 0.16;
  const OPENING_W = 4;
  const OPENING_H = 4;
  const leafW = OPENING_W / 2;
  const leafH = OPENING_H;
  const leafThick = 0.035;
  const winGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  const WINDOW_X = -35;
  const buildWindow = (wz, wy) => {
    const winGroup = new THREE.Group();
    winGroup.position.set(WINDOW_X, wy, wz);
    winGroup.rotation.y = Math.PI / 2;
    const extGlass = new THREE.Mesh(winGlassGeo, theaterPrivacyGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(winGlassGeo, interiorNeutralGlassMat);
    intGlass.position.set(0, 0, 8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    const outerGoldFrame = new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat);
    winGroup.add(outerGoldFrame);
    const innerBlackFrame = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, 1e-3);
    winGroup.add(innerBlackFrame);
    return winGroup;
  };
  const facadeGroup = new THREE.Group();
  facadeGroup.name = "MusicStoreWestFacade";
  facadeGroup.visible = options.facadeVisible ?? true;
  const interiorGroup = new THREE.Group();
  interiorGroup.name = "MusicStoreInterior";
  const westSections = [
    { zStart: 20, zEnd: 22.938, yStart: 0, yEnd: 12 },
    { zStart: 22.938, zEnd: 25.062, yStart: 0, yEnd: 7.798 },
    { zStart: 22.938, zEnd: 25.062, yStart: 9.852, yEnd: 12 },
    { zStart: 25.062, zEnd: 28, yStart: 0, yEnd: 12 },
    { zStart: 28, zEnd: 32, yStart: 4, yEnd: 12 },
    { zStart: 32, zEnd: 34.938, yStart: 0, yEnd: 12 },
    { zStart: 34.938, zEnd: 37.062, yStart: 0, yEnd: 7.798 },
    { zStart: 34.938, zEnd: 37.062, yStart: 9.852, yEnd: 12 },
    { zStart: 37.062, zEnd: 40, yStart: 0, yEnd: 12 }
  ];
  westSections.forEach(({ zStart, zEnd, yStart, yEnd }) => {
    const len = zEnd - zStart;
    const h = yEnd - yStart;
    const midZ = (zStart + zEnd) / 2;
    const midY = (yStart + yEnd) / 2;
    const extGeo = new THREE.PlaneGeometry(len, h);
    const extPos = extGeo.attributes.position;
    const extUv = extGeo.attributes.uv;
    if (extPos && extUv) {
      for (let i = 0; i < extPos.count; i++) {
        const worldZ = midZ + extPos.getX(i);
        const worldY = midY + extPos.getY(i);
        extUv.setXY(i, (worldZ + 254.7) / 12, worldY / 12);
      }
      extUv.needsUpdate = true;
    }
    const extMesh = new THREE.Mesh(extGeo, doubleSideBrickMat);
    extMesh.position.set(DOOR_CENTER_X, midY, midZ);
    extMesh.rotation.y = -Math.PI / 2;
    facadeGroup.add(extMesh);
    const intYEnd = Math.min(6, yEnd);
    if (yStart < 6 && intYEnd > yStart) {
      const intH = intYEnd - yStart;
      const intMidY = (yStart + intYEnd) / 2;
      const intGeo = new THREE.PlaneGeometry(len, intH);
      const intPos = intGeo.attributes.position;
      const intUv = intGeo.attributes.uv;
      if (intPos && intUv) {
        for (let i = 0; i < intPos.count; i++) {
          const worldZ = midZ - intPos.getX(i);
          const worldY = intMidY + intPos.getY(i);
          const u = (40 - worldZ) / 20 * 2;
          const v = worldY / 6;
          intUv.setXY(i, u, v);
        }
        intUv.needsUpdate = true;
      }
      const intMesh = new THREE.Mesh(intGeo, musicWallMat);
      intMesh.position.set(INT_WALL_X, intMidY, midZ);
      intMesh.rotation.y = Math.PI / 2;
      interiorGroup.add(intMesh);
    }
  });
  const westWindowZs = [24, 36];
  const westWindowYs = [8.825];
  westWindowYs.forEach((wy) => {
    westWindowZs.forEach((wz) => {
      facadeGroup.add(buildWindow(wz, wy));
    });
  });
  const fakeWinOuterW = WINDOW_WIDTH + 2 * 0.07;
  const fakeWinOuterH = WINDOW_HEIGHT + 2 * 0.07;
  const fakeWinOuterGoldFrameGeo = createMiteredPictureFrameGeometry(
    fakeWinOuterW,
    fakeWinOuterH,
    0.07,
    0.04
  );
  const fakeWinInnerBlackFrameGeo = createMiteredPictureFrameGeometry(
    WINDOW_WIDTH,
    WINDOW_HEIGHT,
    0.07,
    0.035
  );
  const fakeWinMullionGeo = createWindowMullionCrossGeometry(
    WINDOW_WIDTH,
    WINDOW_HEIGHT,
    0.05,
    0.03
  );
  const fakeWinGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  const buildExteriorFakeWindow = (wx, wy, wz) => {
    const winGroup = new THREE.Group();
    winGroup.name = `ExteriorFakeWindow_${wx}_${wy}_${wz}`;
    winGroup.position.set(wx, wy, wz);
    winGroup.rotation.y = Math.PI / 2;
    const extGlass = new THREE.Mesh(fakeWinGlassGeo, theaterPrivacyGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -5e-3);
    winGroup.add(extGlass);
    const innerBlackFrame = new THREE.Mesh(fakeWinInnerBlackFrameGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, -0.0175);
    winGroup.add(innerBlackFrame);
    const mullion = new THREE.Mesh(fakeWinMullionGeo, windowMullionBlackMat);
    mullion.position.set(0, 0, -0.015);
    winGroup.add(mullion);
    const outerGoldFrame = new THREE.Mesh(fakeWinOuterGoldFrameGeo, darkGoldTrimMat);
    outerGoldFrame.position.set(0, 0, -0.02);
    winGroup.add(outerGoldFrame);
    return winGroup;
  };
  facadeGroup.add(buildExteriorFakeWindow(DOOR_CENTER_X, 8.825, DOOR_CENTER_Z));
  const BAY_WINDOWS_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/fixtures/bay_windows.glb";
  const gltfLoader = new GLTFLoader();
  gltfLoader.load(
    BAY_WINDOWS_URL,
    (gltf) => {
      const bayWindows = gltf.scene;
      bayWindows.name = "MusicStoreBayWindows";
      bayWindows.position.set(-35.04, 0, 30);
      bayWindows.rotation.set(0, 0, 0);
      bayWindows.traverse((child) => {
        const mesh = child;
        if (mesh.isMesh) {
          mesh.castShadow = false;
          mesh.receiveShadow = true;
          if (mesh.material) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat) => {
              const std = mat;
              if (std && std.map) {
                std.map.colorSpace = THREE.SRGBColorSpace;
              }
            });
          }
        }
      });
      facadeGroup.add(bayWindows);
      bayWindows.updateMatrixWorld(true);
      const bNorth = new THREE.Box3();
      const bSouth = new THREE.Box3();
      bayWindows.traverse((child) => {
        const mesh = child;
        if (mesh.isMesh) {
          const b = new THREE.Box3().setFromObject(mesh);
          if (!b.isEmpty()) {
            const c = b.getCenter(new THREE.Vector3());
            if (c.z < 30) bNorth.union(b);
            else bSouth.union(b);
          }
        }
      });
      if (!bNorth.isEmpty()) {
        syncBayWindowBounds("north", bNorth.min.x, bNorth.min.z, bNorth.max.z);
      }
      if (!bSouth.isEmpty()) {
        syncBayWindowBounds("south", bSouth.min.x, bSouth.min.z, bSouth.max.z);
      }
    },
    void 0,
    (err) => {
      console.warn("Failed to load bay_windows.glb:", err);
    }
  );
  const eastExtGeo = new THREE.PlaneGeometry(20, 12);
  const eePos = eastExtGeo.attributes.position;
  const eeUv = eastExtGeo.attributes.uv;
  if (eePos && eeUv) {
    for (let i = 0; i < eePos.count; i++) {
      const worldZ = 30 - eePos.getX(i);
      const worldY = eePos.getY(i) + 6;
      eeUv.setXY(i, (worldZ + 60) / 12, worldY / 12);
    }
    eeUv.needsUpdate = true;
  }
  const eastExtWall = new THREE.Mesh(eastExtGeo, brickMat);
  eastExtWall.position.set(-15, 6, 30);
  eastExtWall.rotation.y = Math.PI / 2;
  facadeGroup.add(eastExtWall);
  const roomSpanX = -15 - INT_WALL_X;
  const roomCenterX = (INT_WALL_X + -15) / 2;
  const northIntGeo = new THREE.PlaneGeometry(roomSpanX, 6);
  const nipPos = northIntGeo.attributes.position;
  const nipUv = northIntGeo.attributes.uv;
  if (nipPos && nipUv) {
    for (let i = 0; i < nipPos.count; i++) {
      const lx = nipPos.getX(i);
      const ly = nipPos.getY(i);
      const u = (lx + roomSpanX / 2) / roomSpanX * 2;
      const v = (ly + 3) / 6;
      nipUv.setXY(i, u, v);
    }
    nipUv.needsUpdate = true;
  }
  const northIntWall = new THREE.Mesh(northIntGeo, musicWallMat);
  northIntWall.position.set(roomCenterX, 3, 20.01);
  northIntWall.rotation.y = 0;
  interiorGroup.add(northIntWall);
  const eastIntGeo = new THREE.PlaneGeometry(20, 6);
  const eipPos = eastIntGeo.attributes.position;
  const eipUv = eastIntGeo.attributes.uv;
  if (eipPos && eipUv) {
    for (let i = 0; i < eipPos.count; i++) {
      const lz = eipPos.getX(i);
      const ly = eipPos.getY(i);
      const u = (lz + 10) / 20 * 2;
      const v = (ly + 3) / 6;
      eipUv.setXY(i, u, v);
    }
    eipUv.needsUpdate = true;
  }
  const eastIntWall = new THREE.Mesh(eastIntGeo, musicWallMat);
  eastIntWall.position.set(-15.005, 3, 30);
  eastIntWall.rotation.y = -Math.PI / 2;
  interiorGroup.add(eastIntWall);
  const southIntGeo = new THREE.PlaneGeometry(roomSpanX, 6);
  const sipPos = southIntGeo.attributes.position;
  const sipUv = southIntGeo.attributes.uv;
  if (sipPos && sipUv) {
    for (let i = 0; i < sipPos.count; i++) {
      const lx = sipPos.getX(i);
      const ly = sipPos.getY(i);
      const u = (roomSpanX / 2 - lx) / roomSpanX * 2;
      const v = (ly + 3) / 6;
      sipUv.setXY(i, u, v);
    }
    sipUv.needsUpdate = true;
  }
  const southIntWall = new THREE.Mesh(southIntGeo, musicWallMat);
  southIntWall.position.set(roomCenterX, 3, 40);
  southIntWall.rotation.y = Math.PI;
  interiorGroup.add(southIntWall);
  const floorGeo = new THREE.PlaneGeometry(20, 20);
  const floorMesh = new THREE.Mesh(floorGeo, musicFloorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(-25, 5e-3, 30);
  interiorGroup.add(floorMesh);
  const cashierRunnerTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/blackpebble.jpeg";
  const cashierRunnerTex = textureLoader.load(cashierRunnerTexUrl);
  cashierRunnerTex.wrapS = THREE.RepeatWrapping;
  cashierRunnerTex.wrapT = THREE.RepeatWrapping;
  cashierRunnerTex.repeat.set(2, 1);
  cashierRunnerTex.colorSpace = THREE.SRGBColorSpace;
  const cashierRunnerMat = new THREE.MeshBasicMaterial({
    map: cashierRunnerTex,
    side: THREE.FrontSide,
    fog: false
  });
  const MAT_INNER_W = 2;
  const MAT_INNER_D = 0.9;
  const MAT_BORDER = 0.035;
  const MAT_DEPTH = 0.01;
  const matInnerGeo = new THREE.PlaneGeometry(MAT_INNER_W, MAT_INNER_D);
  const matFrameGeo = createMiteredPictureFrameGeometry(MAT_INNER_W, MAT_INNER_D, MAT_BORDER, MAT_DEPTH);
  const cashierMatPositions = [
    { name: "NorthCashierMat", x: -33.51, z: 21.575 },
    { name: "SouthCashierMat", x: -33.51, z: 38.425 }
  ];
  cashierMatPositions.forEach((pos) => {
    const innerMesh = new THREE.Mesh(matInnerGeo, cashierRunnerMat);
    innerMesh.rotation.x = -Math.PI / 2;
    innerMesh.position.set(pos.x, 7e-3, pos.z);
    innerMesh.renderOrder = 2;
    innerMesh.name = pos.name;
    interiorGroup.add(innerMesh);
    const frameMesh = new THREE.Mesh(matFrameGeo, darkGoldTrimMat);
    frameMesh.rotation.x = -Math.PI / 2;
    frameMesh.position.set(pos.x, 8e-3, pos.z);
    frameMesh.renderOrder = 3;
    frameMesh.name = `${pos.name}_GoldFrame`;
    interiorGroup.add(frameMesh);
  });
  const ceilShape = new THREE.Shape();
  ceilShape.moveTo(-10, -10);
  ceilShape.lineTo(10, -10);
  ceilShape.lineTo(10, 10);
  ceilShape.lineTo(-10, 10);
  ceilShape.closePath();
  const ceilHole = new THREE.Path();
  ceilHole.absarc(0, 0, 1.53, 0, Math.PI * 2, true);
  ceilShape.holes.push(ceilHole);
  const secondFloorCeilGeo = new THREE.ShapeGeometry(ceilShape);
  const cpPos = secondFloorCeilGeo.attributes.position;
  const cpUv = secondFloorCeilGeo.attributes.uv;
  if (cpPos && cpUv) {
    for (let i = 0; i < cpPos.count; i++) {
      const lx = cpPos.getX(i);
      const ly = cpPos.getY(i);
      cpUv.setXY(i, (lx + 10) / 20, (ly + 10) / 20);
    }
    cpUv.needsUpdate = true;
  }
  const secondFloorCeilingMesh = new THREE.Mesh(secondFloorCeilGeo, musicCeilMat);
  secondFloorCeilingMesh.rotation.x = Math.PI / 2;
  secondFloorCeilingMesh.position.set(-25, 5.9, 30);
  interiorGroup.add(secondFloorCeilingMesh);
  const studio = createMusicStoreStudio(textureLoader, {
    wallMat: musicWallMat,
    floorMat: musicFloorMat,
    ceilMat: musicCeilMat
  });
  studio.group.visible = false;
  storeGroup.add(studio.group);
  const studioStations = createStudioStations(textureLoader);
  studio.group.add(studioStations.group);
  const recordingBooths = createRecordingBooths(textureLoader, {
    wallMat: musicWallMat
  });
  studio.group.add(recordingBooths.group);
  const secondFloorMesh = studio.floorMesh;
  const ceilingMesh = studio.ceilingMesh;
  const circularElevator = createCircularElevator(textureLoader, {
    finishes: {
      floorTexture: defaultFloorTex,
      shaftWallTexture: wallTex
    }
  });
  storeGroup.add(circularElevator.group);
  const applyContinuousRailUvs = (geo, length, height, thick, isLongitudinalInX) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = Math.abs(norm.getY(i));
        let u = 0;
        let v = (y + height / 2) / height;
        if (isLongitudinalInX) {
          u = (x + length / 2) / 2;
          if (ny > 0.5) {
            v = (z + thick / 2) / thick;
          }
        } else {
          u = (z + length / 2) / 2;
          if (ny > 0.5) {
            v = (x + thick / 2) / thick;
          }
        }
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyHorizontalTrimUvs = (geo, length, height, thick, isLongitudinalInX) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = Math.abs(norm.getY(i));
        let u = (y + height / 2) / height;
        let v = isLongitudinalInX ? (x + length / 2) / 2 : (z + length / 2) / 2;
        if (ny > 0.5) {
          u = isLongitudinalInX ? (z + thick / 2) / thick : (x + thick / 2) / thick;
          v = isLongitudinalInX ? (x + length / 2) / 2 : (z + length / 2) / 2;
        }
        uv.setXY(i, Math.max(0, Math.min(1, u)), v);
      }
      uv.needsUpdate = true;
    }
  };
  const applyVerticalUprightUvs = (geo, w, h, d) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        if (nz > 0.5) {
          const u = (x + w / 2) / w;
          const v = y + 2.2 - 0.225;
          uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        } else if (nx > 0.5) {
          const u = (z + d / 2) / d;
          const v = y + 2.2 - 0.225;
          uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        } else if (ny > 0.5) {
          const u = (x + w / 2) / w;
          const v = (z + d / 2) / d;
          uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        }
      }
      uv.needsUpdate = true;
    }
  };
  const applyVerticalTrimUvs = (geo, w, h, d) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        let u = 0.5;
        const v = (y + h / 2) / 2;
        if (ny > 0.5) {
          u = (x + w / 2) / w;
        } else if (nz > 0.5) {
          u = (x + w / 2) / w;
        } else if (nx > 0.5) {
          u = (z + d / 2) / d;
        }
        uv.setXY(i, Math.max(0, Math.min(1, u)), v);
      }
      uv.needsUpdate = true;
    }
  };
  const createTrimBeam = (w, d, cx, cy, cz, isX) => {
    const geo = new THREE.BoxGeometry(w, 0.2, d);
    applyHorizontalTrimUvs(geo, isX ? w : d, 0.2, isX ? d : w, isX);
    const m = new THREE.Mesh(geo, lightGoldTrimMat);
    m.position.set(cx, cy, cz);
    interiorGroup.add(m);
    return m;
  };
  const MS1_T = 0.035;
  const ms1_xW = -34.96;
  const ms1_xE = -15.005;
  const ms1_zN = 20.01;
  const ms1_zS = 40;
  interiorGroup.add(buildMiteredPrismBeam([ms1_xW, ms1_zN], [ms1_xE, ms1_zN], [ms1_xW + MS1_T, ms1_zN + MS1_T], [ms1_xE - MS1_T, ms1_zN + MS1_T], 5.7, 5.9, [0, 1], lightGoldTrimMat));
  interiorGroup.add(buildMiteredPrismBeam([ms1_xE, ms1_zN], [ms1_xE, ms1_zS], [ms1_xE - MS1_T, ms1_zN + MS1_T], [ms1_xE - MS1_T, ms1_zS - MS1_T], 5.7, 5.9, [-1, 0], lightGoldTrimMat));
  interiorGroup.add(buildMiteredPrismBeam([ms1_xW, ms1_zS], [ms1_xE, ms1_zS], [ms1_xW + MS1_T, ms1_zS - MS1_T], [ms1_xE - MS1_T, ms1_zS - MS1_T], 5.7, 5.9, [0, -1], lightGoldTrimMat));
  interiorGroup.add(buildMiteredPrismBeam([ms1_xW, ms1_zN], [ms1_xW, ms1_zS], [ms1_xW + MS1_T, ms1_zN + MS1_T], [ms1_xW + MS1_T, ms1_zS - MS1_T], 5.7, 5.9, [1, 0], lightGoldTrimMat));
  createTrimBeam(0.04, 7.06, -34.94, 0.105, 24.33, false);
  createTrimBeam(0.04, 7.06, -34.94, 0.105, 35.67, false);
  createTrimBeam(1.19, 0.04, -31.465, 0.105, 20.03, true);
  createTrimBeam(1.19, 0.04, -31.465, 0.105, 39.98, true);
  const cabParquetMat = texturedBlackBasicMat;
  const cabHorizParquetMat = texturedBlackBasicMat;
  const cashierBackboardMat = texturedBlackBasicMat;
  const cabSlotBackMat = texturedBlackBasicMat;
  const cabinetLpInteractiveMeshes = [];
  const merchantCounter = createMerchantCounter(textureLoader, () => options.onOpenNicheDesk?.(), () => options.onOpenPosterPress?.());
  interiorGroup.add(merchantCounter.group);
  const recordCabinetGroup = new THREE.Group();
  recordCabinetGroup.name = "RecordCabinetGroup";
  const bins = options.bins || [];
  if (bins.length > 0) {
    const CAB_DEPTH = 0.75;
    const BAY_WIDTH = 1.46;
    const LP_SIZE = 0.82;
    const BANNER_H = 0.9;
    const singleUprightGeo = new THREE.BoxGeometry(0.1, 3.9, 0.765);
    applyVerticalUprightUvs(singleUprightGeo, 0.1, 3.9, 0.765);
    const eraPlaceholderBannerCache = /* @__PURE__ */ new Map();
    const getEraPlaceholderBannerMat = (label, color) => {
      const key = `${label}_${color || ""}`;
      if (eraPlaceholderBannerCache.has(key)) {
        return eraPlaceholderBannerCache.get(key);
      }
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 340;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = color ? "#09090c" : "#060608";
        ctx.fillRect(0, 0, 512, 340);
        ctx.fillStyle = color ? "rgba(10,10,14,0.85)" : "#0c0c0f";
        ctx.fillRect(10, 10, 492, 320);
        ctx.strokeStyle = color || "rgba(217, 200, 162, 0.40)";
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, 476, 304);
        const textGrad = ctx.createLinearGradient(0, 140, 0, 200);
        textGrad.addColorStop(0, "#e5c158");
        textGrad.addColorStop(0.35, "#c6923b");
        textGrad.addColorStop(0.7, "#855b24");
        textGrad.addColorStop(1, "#3d2812");
        ctx.fillStyle = textGrad;
        const fontSize = label.length > 14 ? 34 : label.length > 9 ? 44 : 56;
        ctx.font = `900 ${fontSize}px 'Cinzel', serif, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 256, 170);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: false });
      eraPlaceholderBannerCache.set(key, mat);
      return mat;
    };
    const eraPlaceholderLpCache = /* @__PURE__ */ new Map();
    const getEraPlaceholderLpMat = (label, color) => {
      const key = `${label}_${color || ""}`;
      if (eraPlaceholderLpCache.has(key)) return eraPlaceholderLpCache.get(key);
      const cCanvas = document.createElement("canvas");
      cCanvas.width = 256;
      cCanvas.height = 256;
      const cCtx = cCanvas.getContext("2d");
      if (cCtx) {
        cCtx.fillStyle = color || "#121214";
        cCtx.fillRect(0, 0, 256, 256);
        cCtx.fillStyle = "rgba(0,0,0,0.60)";
        cCtx.beginPath();
        cCtx.arc(128, 128, 75, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.fillStyle = color || "#27272a";
        cCtx.beginPath();
        cCtx.arc(128, 128, 28, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.fillStyle = "#ffffff";
        cCtx.font = "bold 18px monospace";
        cCtx.textAlign = "center";
        cCtx.fillText(label, 128, 218, 220);
      }
      const cTex = new THREE.CanvasTexture(cCanvas);
      cTex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({ map: cTex, fog: false });
      eraPlaceholderLpCache.set(key, mat);
      return mat;
    };
    const buildEraBay = (topSpec, btmSpec, isWestEndBay = false, bayIndex = 1, customBayWidth, isSouthWall = false) => {
      const bayGroup = new THREE.Group();
      bayGroup.userData = { isEraBay: true, bayIndex };
      const currentBayWidth = customBayWidth !== void 0 ? customBayWidth : BAY_WIDTH;
      const currentInnerW = currentBayWidth - 0.08;
      const currentHalfW = currentBayWidth / 2;
      const artW = currentInnerW * (484 / 512);
      const artH = BANNER_H * (312 / 340);
      const frameBorderThick = 0.028;
      const frameDepth = 0.012;
      const Z_BOX_BACKING = CAB_DEPTH - 0.04;
      const Z_MARGIN_PLATE = CAB_DEPTH - 0.02;
      const Z_ARTWORK = CAB_DEPTH - 2e-3;
      const Z_FRAME_CENTER = CAB_DEPTH + 4e-3;
      const backingWidth = isWestEndBay ? currentBayWidth - 0.04 : currentBayWidth;
      const backingCenterX = isWestEndBay ? isSouthWall ? -0.02 : 0.02 : 0;
      const slotGeo = new THREE.BoxGeometry(backingWidth, 0.94, 0.02);
      const bottomCavity = new THREE.Mesh(slotGeo, cabSlotBackMat);
      bottomCavity.position.set(backingCenterX, 0.725, Z_BOX_BACKING);
      bayGroup.add(bottomCavity);
      const bottomMarginMesh = new THREE.Mesh(new THREE.PlaneGeometry(backingWidth, 0.94), darkMarginMat);
      bottomMarginMesh.position.set(backingCenterX, 0.725, Z_MARGIN_PLATE);
      bayGroup.add(bottomMarginMesh);
      let bottomCoverMat;
      if (btmSpec.kind === "bin") {
        const assets = categoryAssetMap.get(btmSpec.bin.id);
        bottomCoverMat = assets?.coverMat || cabParquetMat;
      } else {
        bottomCoverMat = getEraPlaceholderLpMat(btmSpec.label, btmSpec.color);
      }
      const bottomLp = new THREE.Mesh(lpDiscGeo, bottomCoverMat);
      bottomLp.position.set(0, 0.725, Z_ARTWORK);
      if (btmSpec.kind === "bin") {
        bottomLp.userData = { binData: btmSpec.bin };
        cabinetLpInteractiveMeshes.push({ mesh: bottomLp, binData: btmSpec.bin });
      } else {
        bottomLp.userData = { isPlaceholder: true, slotNum: btmSpec.slotNum };
      }
      bayGroup.add(bottomLp);
      const lpFrameGeo = createMiteredPictureFrameGeometry(LP_SIZE, LP_SIZE, frameBorderThick, frameDepth);
      const bottomLpFrame = new THREE.Mesh(lpFrameGeo, lightGoldTrimMat);
      bottomLpFrame.position.set(0, 0.725, Z_FRAME_CENTER);
      if (btmSpec.kind === "bin") {
        bottomLpFrame.userData = { binData: btmSpec.bin };
        cabinetLpInteractiveMeshes.push({ mesh: bottomLpFrame, binData: btmSpec.bin });
      }
      bayGroup.add(bottomLpFrame);
      const midBacking = new THREE.Mesh(slotGeo, cabSlotBackMat);
      midBacking.position.set(backingCenterX, 1.725, Z_BOX_BACKING);
      bayGroup.add(midBacking);
      const midMarginMesh = new THREE.Mesh(new THREE.PlaneGeometry(backingWidth, BANNER_H), darkMarginMat);
      midMarginMesh.position.set(backingCenterX, 1.725, Z_MARGIN_PLATE);
      bayGroup.add(midMarginMesh);
      let midBannerMat;
      if (btmSpec.kind === "bin") {
        const assets = categoryAssetMap.get(btmSpec.bin.id);
        midBannerMat = assets?.bannerMat || cabParquetMat;
      } else {
        midBannerMat = getEraPlaceholderBannerMat(btmSpec.label, btmSpec.color);
      }
      const midBanner = new THREE.Mesh(new THREE.PlaneGeometry(artW, artH), midBannerMat);
      midBanner.position.set(0, 1.725, Z_ARTWORK);
      if (btmSpec.kind === "bin") {
        midBanner.userData = { binData: btmSpec.bin };
      } else {
        midBanner.userData = { isPlaceholder: true, slotNum: btmSpec.slotNum };
      }
      bayGroup.add(midBanner);
      const midFrameGeo = createMiteredPictureFrameGeometry(artW, artH, frameBorderThick, frameDepth);
      const midFrameMesh = new THREE.Mesh(midFrameGeo, lightGoldTrimMat);
      midFrameMesh.position.set(0, 1.725, Z_FRAME_CENTER);
      bayGroup.add(midFrameMesh);
      const topCavity = new THREE.Mesh(slotGeo, cabSlotBackMat);
      topCavity.position.set(backingCenterX, 2.725, Z_BOX_BACKING);
      bayGroup.add(topCavity);
      const topMarginMesh = new THREE.Mesh(new THREE.PlaneGeometry(backingWidth, 0.94), darkMarginMat);
      topMarginMesh.position.set(backingCenterX, 2.725, Z_MARGIN_PLATE);
      bayGroup.add(topMarginMesh);
      let topCoverMat;
      if (topSpec.kind === "bin") {
        const assets = categoryAssetMap.get(topSpec.bin.id);
        topCoverMat = assets?.coverMat || cabParquetMat;
      } else {
        topCoverMat = getEraPlaceholderLpMat(topSpec.label, topSpec.color);
      }
      const topLp = new THREE.Mesh(lpDiscGeo, topCoverMat);
      topLp.position.set(0, 2.725, Z_ARTWORK);
      if (topSpec.kind === "bin") {
        topLp.userData = { binData: topSpec.bin };
        cabinetLpInteractiveMeshes.push({ mesh: topLp, binData: topSpec.bin });
      } else {
        topLp.userData = { isPlaceholder: true, slotNum: topSpec.slotNum };
      }
      bayGroup.add(topLp);
      const topLpFrame = new THREE.Mesh(lpFrameGeo, lightGoldTrimMat);
      topLpFrame.position.set(0, 2.725, Z_FRAME_CENTER);
      if (topSpec.kind === "bin") {
        topLpFrame.userData = { binData: topSpec.bin };
        cabinetLpInteractiveMeshes.push({ mesh: topLpFrame, binData: topSpec.bin });
      }
      bayGroup.add(topLpFrame);
      const bannerBackingGeo = new THREE.BoxGeometry(backingWidth, BANNER_H, 0.02);
      const bannerBacking = new THREE.Mesh(bannerBackingGeo, cabSlotBackMat);
      bannerBacking.position.set(backingCenterX, 3.7, Z_BOX_BACKING);
      bayGroup.add(bannerBacking);
      const darkMarginMesh = new THREE.Mesh(new THREE.PlaneGeometry(backingWidth, BANNER_H), darkMarginMat);
      darkMarginMesh.position.set(backingCenterX, 3.7, Z_MARGIN_PLATE);
      bayGroup.add(darkMarginMesh);
      let topBannerMat;
      if (topSpec.kind === "bin") {
        const assets = categoryAssetMap.get(topSpec.bin.id);
        topBannerMat = assets?.bannerMat || cabParquetMat;
      } else {
        topBannerMat = getEraPlaceholderBannerMat(topSpec.label, topSpec.color);
      }
      const bannerMesh = new THREE.Mesh(new THREE.PlaneGeometry(artW, artH), topBannerMat);
      bannerMesh.position.set(0, 3.7, Z_ARTWORK);
      if (topSpec.kind === "bin") {
        bannerMesh.userData = { binData: topSpec.bin };
      } else {
        bannerMesh.userData = { isPlaceholder: true, slotNum: topSpec.slotNum };
      }
      bayGroup.add(bannerMesh);
      const topFrameGeo = createMiteredPictureFrameGeometry(artW, artH, frameBorderThick, frameDepth);
      const topFrameMesh = new THREE.Mesh(topFrameGeo, lightGoldTrimMat);
      topFrameMesh.position.set(0, 3.7, Z_FRAME_CENTER);
      bayGroup.add(topFrameMesh);
      if (isWestEndBay) {
        const endPieceGeo = new THREE.BoxGeometry(0.04, 4.2, 0.76);
        applyVerticalTrimUvs(endPieceGeo, 0.04, 4.2, 0.76);
        const endDivider = new THREE.Mesh(endPieceGeo, lightGoldTrimMat);
        const endPosX = isSouthWall ? currentHalfW - 0.02 : -currentHalfW + 0.02;
        endDivider.position.set(endPosX, 2.1, 0.37);
        bayGroup.add(endDivider);
      }
      return bayGroup;
    };
    const darkMarginMat = texturedBlackBasicMat;
    const lpDiscGeo = new THREE.PlaneGeometry(LP_SIZE, LP_SIZE);
    const categoryAssetMap = /* @__PURE__ */ new Map();
    bins.forEach((bin) => {
      const binColor = bin.color;
      const cCanvas = document.createElement("canvas");
      cCanvas.width = 256;
      cCanvas.height = 256;
      const cCtx = cCanvas.getContext("2d");
      if (cCtx) {
        const grad = cCtx.createLinearGradient(0, 0, 256, 256);
        grad.addColorStop(0, binColor);
        grad.addColorStop(1, "#18181b");
        cCtx.fillStyle = grad;
        cCtx.fillRect(0, 0, 256, 256);
        cCtx.fillStyle = "rgba(0,0,0,0.45)";
        cCtx.beginPath();
        cCtx.arc(128, 128, 75, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.fillStyle = binColor;
        cCtx.beginPath();
        cCtx.arc(128, 128, 28, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.fillStyle = "#ffffff";
        cCtx.font = "bold 16px sans-serif";
        cCtx.textAlign = "center";
        cCtx.fillText(bin.name.toUpperCase(), 128, 218, 220);
      }
      const cTex = new THREE.CanvasTexture(cCanvas);
      cTex.colorSpace = THREE.SRGBColorSpace;
      const cMat = new THREE.MeshBasicMaterial({ map: cTex, side: THREE.DoubleSide, fog: false });
      let bMat = cMat;
      if (bin.bannerImageUrl) {
        const bTex = textureLoader.load(bin.bannerImageUrl);
        bTex.colorSpace = THREE.SRGBColorSpace;
        bMat = new THREE.MeshBasicMaterial({ map: bTex, side: THREE.DoubleSide, fog: false });
      }
      categoryAssetMap.set(bin.id, { coverMat: cMat, bannerMat: bMat });
    });
    const studioGear = new THREE.Group();
    studioGear.name = "Studio | relocated gear 01-20";
    studioGear.position.set(-21.67, 7.205, 20.04);
    studio.group.add(studioGear);
    const instrumentByGear = INSTRUMENT_BY_GEAR;
    const gearWidth = 12.8, gearBayWidth = gearWidth / 10;
    const gearRailThickness = 0.03, gearUprightWidth = 0.045;
    const gearRailHeights = [0.025, 0.955, 1.715, 2.645, 3.405];
    const addGearFrame = (name, w, h, d, x, y, z, vertical) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      if (vertical) applyVerticalTrimUvs(geo, w, h, d);
      else applyHorizontalTrimUvs(geo, w, h, d, true);
      const part = new THREE.Mesh(geo, lightGoldTrimMat);
      part.name = name;
      part.position.set(x, y, z);
      studioGear.add(part);
    };
    for (const y of gearRailHeights) addGearFrame("Studio gear | horizontal rail", gearWidth, gearRailThickness, 0.76, 0, y, 0.38, false);
    for (let c = 0; c <= 10; c++) {
      const x = c === 0 ? -gearWidth / 2 + gearUprightWidth / 2 : c === 10 ? gearWidth / 2 - gearUprightWidth / 2 : -gearWidth / 2 + c * gearBayWidth;
      for (let r = 0; r < gearRailHeights.length - 1; r++) {
        const bottom = gearRailHeights[r] + gearRailThickness / 2;
        const top = gearRailHeights[r + 1] - gearRailThickness / 2;
        addGearFrame("Studio gear | fitted upright", gearUprightWidth, top - bottom, 0.76, x, (top + bottom) / 2, 0.38, true);
      }
    }
    for (let i = 0; i < 10; i++) {
      const bay = new THREE.Group();
      bay.name = "Studio gear bay " + (i + 1);
      bay.position.x = -gearWidth / 2 + (i + 0.5) * gearBayWidth;
      studioGear.add(bay);
      const backing = new THREE.Mesh(new THREE.BoxGeometry(gearBayWidth - gearUprightWidth, 3.35, 0.025), cabSlotBackMat);
      backing.position.set(0, 1.715, 0.715);
      bay.add(backing);
      for (const [crateIndex, coverY, bannerY] of [[45 + i * 2, 0.49, 1.335], [44 + i * 2, 2.18, 3.025]]) {
        const bin = bins.find((b) => b.crateIndex === crateIndex);
        if (!bin) continue;
        const assets = categoryAssetMap.get(bin.id);
        const coverSize = 0.82;
        const cover = new THREE.Mesh(new THREE.PlaneGeometry(coverSize, coverSize), assets?.coverMat || cabParquetMat);
        cover.name = "Studio gear | square album";
        cover.position.set(0, coverY, 0.748);
        cover.userData = { binData: bin };
        bay.add(cover);
        cabinetLpInteractiveMeshes.push({ mesh: cover, binData: bin });
        const border = 0.022, depth = 0.012;
        for (const sign of [-1, 1]) {
          const hg = new THREE.BoxGeometry(coverSize + border * 2, border, depth);
          applyHorizontalTrimUvs(hg, coverSize + border * 2, border, depth, true);
          const rail = new THREE.Mesh(hg, lightGoldTrimMat);
          rail.position.set(0, coverY + sign * (coverSize + border) / 2, 0.754);
          bay.add(rail);
          const vg = new THREE.BoxGeometry(border, coverSize, depth);
          applyVerticalTrimUvs(vg, border, coverSize, depth);
          const upright = new THREE.Mesh(vg, lightGoldTrimMat);
          upright.position.set(sign * (coverSize + border) / 2, coverY, 0.754);
          bay.add(upright);
        }
        const banner = new THREE.Mesh(new THREE.PlaneGeometry(gearBayWidth - 0.12, (gearBayWidth - 0.12) * 9 / 16), assets?.bannerMat || cabParquetMat);
        banner.name = "Studio gear | instrument banner";
        banner.position.set(0, bannerY, 0.748);
        bay.add(banner);
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#17150d";
          ctx.fillRect(0, 0, 512, 64);
          ctx.fillStyle = "#e5c158";
          ctx.font = "bold 36px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("SELECT STEM", 256, 45);
        }
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        const button = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.095), new THREE.MeshBasicMaterial({ map: texture, fog: false }));
        button.position.set(0, bannerY - 0.24, 0.785);
        button.userData = { isStudioClickable: true, studioTarget: "instrument", instrumentId: instrumentByGear[bin.id] };
        bay.add(button);
        studioStations.registerInstrumentDisplay(instrumentByGear[bin.id], button);
      }
    }
    const bin_shoegaze = bins.find((b) => b.id === "genre_shoegaze");
    const bin_ambient = bins.find((b) => b.id === "genre_ambient");
    const bin_punk = bins.find((b) => b.id === "genre_punk");
    const bin_grunge = bins.find((b) => b.id === "genre_grunge");
    const bin_dnb = bins.find((b) => b.id === "genre_dnb");
    const bin_dubstep = bins.find((b) => b.id === "genre_dubstep");
    const bin_lofi = bins.find((b) => b.id === "genre_lofi");
    const bin_triphop = bins.find((b) => b.id === "genre_trip-hop");
    const bin_synthwave = bins.find((b) => b.id === "genre_synthwave");
    const bin_vaporwave = bins.find((b) => b.id === "genre_vaporwave");
    const bin_hiphop = bins.find((b) => b.id === "genre_hiphop");
    const bin_afrobeat = bins.find((b) => b.id === "genre_afrobeat");
    const bin_metal = bins.find((b) => b.id === "genre_metal");
    const bin_industrial = bins.find((b) => b.id === "genre_industrial");
    const bin_funk = bins.find((b) => b.id === "genre_funk");
    const bin_disco = bins.find((b) => b.id === "genre_disco");
    const bin_house = bins.find((b) => b.id === "genre_house");
    const bin_techno = bins.find((b) => b.id === "genre_techno");
    const bin_reggaeton = bins.find((b) => b.id === "genre_reggaeton");
    const bin_ska = bins.find((b) => b.id === "genre_ska");
    const bin_emo = bins.find((b) => b.id === "genre_emo");
    const bin_postrock = bins.find((b) => b.id === "genre_postrock");
    const bin_jazz = bins.find((b) => b.id === "genre_jazz");
    const bin_country = bins.find((b) => b.id === "genre_country");
    const bin_chiptune = bins.find((b) => b.id === "genre_chiptune");
    const bin_dark_kpop = bins.find((b) => b.id === "genre_dark_kpop");
    const bin_folk_bluegrass = bins.find((b) => b.id === "genre_folk_bluegrass");
    const bin_classical_fantasy = bins.find((b) => b.id === "genre_classical_fantasy");
    const EAST_GENRE_BAY_SPECS = [
      // Bay 11 (Slots 21 & 22): Shoegaze + Ska & Reggae
      { top: { kind: "bin", bin: bin_shoegaze }, btm: { kind: "bin", bin: bin_ska } },
      // Bay 12 (Slots 23 & 24): Punk + Dubstep
      { top: { kind: "bin", bin: bin_punk }, btm: { kind: "bin", bin: bin_dubstep } },
      // Bay 13 (Slots 25 & 26): Vaporwave + Synthwave / Outrun
      { top: { kind: "bin", bin: bin_vaporwave }, btm: { kind: "bin", bin: bin_synthwave } },
      // Bay 14 (Slots 27 & 28): Funk & Soul + Trip-Hop
      { top: { kind: "bin", bin: bin_funk }, btm: { kind: "bin", bin: bin_triphop } },
      // Bay 15 (Slots 29 & 30): Reggaeton + Afrobeats
      { top: { kind: "bin", bin: bin_reggaeton }, btm: { kind: "bin", bin: bin_afrobeat } },
      // Bay 16 (Slots 31 & 32): Jazz & Fusion + Dark K-Pop
      { top: { kind: "bin", bin: bin_jazz }, btm: { kind: "bin", bin: bin_dark_kpop } },
      // Bay 17 (Slots 33 & 34): Ambient + Techno
      { top: { kind: "bin", bin: bin_ambient }, btm: { kind: "bin", bin: bin_techno } },
      // Bay 18 (Slots 35 & 36): Hip-Hop Classics + Disco
      { top: { kind: "bin", bin: bin_hiphop }, btm: { kind: "bin", bin: bin_disco } },
      // Bay 19 (Slots 37 & 38): Drum & Bass + Heavy Metal & Thrash
      { top: { kind: "bin", bin: bin_dnb }, btm: { kind: "bin", bin: bin_metal } },
      // Bay 20 (Slots 39 & 40): Emo & Math Rock + Folk & Bluegrass
      { top: { kind: "bin", bin: bin_emo }, btm: { kind: "bin", bin: bin_folk_bluegrass } },
      // Bay 21 (Slots 41 & 42): 90s Grunge + House Music
      { top: { kind: "bin", bin: bin_grunge }, btm: { kind: "bin", bin: bin_house } },
      // Bay 22 (Slots 43 & 44): Post-Rock + Outlaw Country
      { top: { kind: "bin", bin: bin_postrock }, btm: { kind: "bin", bin: bin_country } }
    ];
    const EAST_BAY_WIDTH = 1.455;
    for (let b = 0; b < 12; b++) {
      const bayZ = 21.27 + (b + 0.5) * EAST_BAY_WIDTH;
      const spec = EAST_GENRE_BAY_SPECS[b];
      const bay = buildEraBay(spec.top, spec.btm, false, 11 + b, EAST_BAY_WIDTH);
      bay.position.set(-15.02, 0, bayZ);
      bay.rotation.y = -Math.PI / 2;
      recordCabinetGroup.add(bay);
    }
    const bin_1800s = bins.find((b) => b.id === "era_1800s");
    const bin_1900s = bins.find((b) => b.id === "era_1900s");
    const bin_1910s = bins.find((b) => b.id === "era_1910s");
    const bin_1920s = bins.find((b) => b.id === "era_1920s");
    const bin_1930s = bins.find((b) => b.id === "era_1930s");
    const bin_1940s = bins.find((b) => b.id === "era_1940s");
    const bin_1950s = bins.find((b) => b.id === "era_1950s");
    const bin_1960s = bins.find((b) => b.id === "era_1960s");
    const bin_1970s = bins.find((b) => b.id === "era_1970s");
    const bin_80s = bins.find((b) => b.id === "era_80s");
    const bin_90s = bins.find((b) => b.id === "era_90s");
    const bin_2000s = bins.find((b) => b.id === "era_2000s");
    const bin_2010s = bins.find((b) => b.id === "era_2010s");
    const bin_2020s = bins.find((b) => b.id === "era_2020s");
    const bin_future = bins.find((b) => b.id === "era_future");
    const bin_hyperpop = bins.find((b) => b.id === "genre_hyperpop");
    const NORTH_ERA_BAY_SPECS = [
      // Bay 1 (NW Corner): 1800s + 1900s
      { top: { kind: "bin", bin: bin_1800s }, btm: { kind: "bin", bin: bin_1900s } },
      // Bay 2: 1910s + 1920s
      { top: { kind: "bin", bin: bin_1910s }, btm: { kind: "bin", bin: bin_1920s } },
      // Bay 3: 1930s + 1940s
      { top: { kind: "bin", bin: bin_1930s }, btm: { kind: "bin", bin: bin_1940s } },
      // Bay 4: 1950s + 1960s
      { top: { kind: "bin", bin: bin_1950s }, btm: { kind: "bin", bin: bin_1960s } },
      // Bay 5: 1970s + 1980s Vault
      { top: { kind: "bin", bin: bin_1970s }, btm: { kind: "bin", bin: bin_80s } },
      // Bay 6: 1990s Underground + 2000s Naughties
      { top: { kind: "bin", bin: bin_90s }, btm: { kind: "bin", bin: bin_2000s } },
      // Bay 7: 2010s Digital + 2020s Modern
      { top: { kind: "bin", bin: bin_2010s }, btm: { kind: "bin", bin: bin_2020s } },
      // Bay 8: Future Sounds + Hyperpop Glitch
      { top: { kind: "bin", bin: bin_future }, btm: { kind: "bin", bin: bin_hyperpop } },
      // Bay 9: Lo-Fi Beats + Industrial Rock
      { top: { kind: "bin", bin: bin_lofi }, btm: { kind: "bin", bin: bin_industrial } },
      // Bay 10 (NE Corner): Classical Fantasy + Chiptune
      { top: { kind: "bin", bin: bin_classical_fantasy }, btm: { kind: "bin", bin: bin_chiptune } }
    ];
    for (let b = 0; b < 10; b++) {
      const bayX = -30.87 + (b + 0.5) * BAY_WIDTH;
      const isWestEnd = b === 0;
      const spec = NORTH_ERA_BAY_SPECS[b];
      const bay = buildEraBay(spec.top, spec.btm, isWestEnd, b + 1);
      bay.position.set(bayX, 0, 20.02);
      bay.rotation.y = 0;
      recordCabinetGroup.add(bay);
    }
    const addUpright = (cx, cy, cz, rotY) => {
      const mesh = new THREE.Mesh(singleUprightGeo, cabParquetMat);
      mesh.position.set(cx, cy, cz);
      mesh.rotation.y = rotY;
      recordCabinetGroup.add(mesh);
      return mesh;
    };
    for (let i = 0; i < 11; i++) {
      const bZ = 21.27 + (i + 1) * EAST_BAY_WIDTH;
      addUpright(-15.4025, 2.2, bZ, -Math.PI / 2);
    }
    for (let i = 0; i < 9; i++) {
      const bX = -30.87 + (i + 1) * BAY_WIDTH;
      addUpright(bX, 2.2, 20.4025, 0);
    }
    const createContinuousBaseboard = (w, d, cx, cz, isX) => {
      const geo = new THREE.BoxGeometry(w, 0.2, d);
      applyHorizontalTrimUvs(geo, isX ? w : d, 0.2, isX ? d : w, isX);
      const mesh = new THREE.Mesh(geo, lightGoldTrimMat);
      mesh.position.set(cx, 0.1, cz);
      recordCabinetGroup.add(mesh);
      return mesh;
    };
    createContinuousBaseboard(15.825, 0.72, -22.9175, 20.37, true);
    createContinuousBaseboard(0.725, 18.54, -15.3675, 30, false);
    const createContinuousRail = (w, d, cx, cy, cz, isX) => {
      const geo = new THREE.BoxGeometry(w, 0.05, d);
      applyContinuousRailUvs(geo, isX ? w : d, 0.05, isX ? d : w, isX);
      const mesh = new THREE.Mesh(geo, cabHorizParquetMat);
      mesh.position.set(cx, cy, cz);
      recordCabinetGroup.add(mesh);
      return mesh;
    };
    createContinuousRail(15.04, 0.77, -23.31, 0.225, 20.405, true);
    createContinuousRail(0.77, 19.96, -15.405, 0.225, 30, false);
    createContinuousRail(15.04, 0.77, -23.31, 4.175, 20.405, true);
    createContinuousRail(0.77, 19.96, -15.405, 4.175, 30, false);
    [1.225, 2.225, 3.225].forEach((ry) => {
      createContinuousRail(14.56, 0.77, -23.55, ry, 20.405, true);
      createContinuousRail(0.77, 17.46, -15.405, ry, 30, false);
    });
    const createContinuousCornice = (w, d, cx, cy, cz, isX) => {
      const geo = new THREE.BoxGeometry(w, 0.1, d);
      applyHorizontalTrimUvs(geo, isX ? w : d, 0.1, isX ? d : w, isX);
      const mesh = new THREE.Mesh(geo, lightGoldTrimMat);
      mesh.position.set(cx, cy, cz);
      recordCabinetGroup.add(mesh);
      return mesh;
    };
    createContinuousCornice(15.865, 0.76, -22.9375, 4.25, 20.39, true);
    createContinuousCornice(0.765, 18.46, -15.3875, 4.25, 30, false);
    interiorGroup.add(recordCabinetGroup);
  }
  const createCornerAssembly = (body) => {
    const group = new THREE.Group();
    const h = 3.9;
    const cy = 2.2;
    const geoNS = new THREE.BoxGeometry(body.armNS.w, h, body.armNS.d);
    applyVerticalTrimUvs(geoNS, body.armNS.w, h, body.armNS.d);
    const meshNS = new THREE.Mesh(geoNS, lightGoldTrimMat);
    meshNS.position.set(body.armNS.cx, cy, body.armNS.cz);
    group.add(meshNS);
    const geoEW = new THREE.BoxGeometry(body.armEW.w, h, body.armEW.d);
    applyVerticalTrimUvs(geoEW, body.armEW.w, h, body.armEW.d);
    const meshEW = new THREE.Mesh(geoEW, lightGoldTrimMat);
    meshEW.position.set(body.armEW.cx, cy, body.armEW.cz);
    group.add(meshEW);
    const geoInfill = new THREE.BoxGeometry(body.infill.w, h, body.infill.d);
    applyVerticalTrimUvs(geoInfill, body.infill.w, h, body.infill.d);
    const meshInfill = new THREE.Mesh(geoInfill, lightGoldTrimMat);
    meshInfill.position.set(body.infill.cx, cy, body.infill.cz);
    group.add(meshInfill);
    return group;
  };
  const seCornerPillar = createCornerAssembly({
    armNS: { w: 0.5, d: 0.76, cx: -16.02, cz: 39.61 },
    armEW: { w: 0.76, d: 0.5, cx: -15.39, cz: 38.98 },
    infill: { w: 0.76, d: 0.76, cx: -15.39, cz: 39.61 }
  });
  interiorGroup.add(seCornerPillar);
  const neCornerPillar = createCornerAssembly({
    armNS: { w: 0.5, d: 0.76, cx: -16.02, cz: 20.39 },
    armEW: { w: 0.76, d: 0.5, cx: -15.39, cz: 21.02 },
    infill: { w: 0.76, d: 0.76, cx: -15.39, cz: 20.39 }
  });
  interiorGroup.add(neCornerPillar);
  const cashDeskWidth = 2.9;
  const cashDeskDepth = 0.78;
  const cashDeskCenterX = -33.51;
  const northDeskCenterZ = 20.02 + cashDeskDepth / 2;
  const northCashDesk = new THREE.Group();
  northCashDesk.position.set(cashDeskCenterX, 0, northDeskCenterZ);
  const innerW = 2.82;
  const stileW = 0.04;
  const sideStileGeo = new THREE.BoxGeometry(stileW, 4.2, cashDeskDepth);
  applyVerticalTrimUvs(sideStileGeo, stileW, 4.2, cashDeskDepth);
  const leftStile = new THREE.Mesh(sideStileGeo, lightGoldTrimMat);
  leftStile.position.set(-cashDeskWidth / 2 + stileW / 2, 2.1, 0);
  northCashDesk.add(leftStile);
  const rightStile = new THREE.Mesh(sideStileGeo, lightGoldTrimMat);
  rightStile.position.set(cashDeskWidth / 2 - stileW / 2, 2.1, 0);
  northCashDesk.add(rightStile);
  const createWrappedCabinetPanels = (w, d, deskType) => {
    const group = new THREE.Group();
    const panelWidth = w;
    const panelDepth = d - 0.04;
    const panelHeight = 1.05;
    const yCenter = 0.535;
    const coreMesh = new THREE.Mesh(
      new THREE.BoxGeometry(panelWidth, panelHeight, panelDepth),
      texturedBlackBasicMat
    );
    coreMesh.position.set(0, yCenter, 0);
    group.add(coreMesh);
    const frontLeatherMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(panelWidth, panelHeight - 0.02),
      texturedBlackBasicMat
    );
    frontLeatherMesh.position.set(0, yCenter, panelDepth / 2 + 2e-3);
    group.add(frontLeatherMesh);
    const BTM_TRIM_H = 0.2;
    const TOP_TRIM_H = 0.1;
    const createDeskTrimBand = (posY, height, depthThick = 0.016, offsetZ = 8e-3) => {
      const bandGeo = new THREE.BoxGeometry(panelWidth, height, depthThick);
      const bPos = bandGeo.attributes.position;
      const bNorm = bandGeo.attributes.normal;
      const bUv = bandGeo.attributes.uv;
      if (bPos && bNorm && bUv) {
        for (let i = 0; i < bPos.count; i++) {
          const y = bPos.getY(i);
          const x = bPos.getX(i);
          const z = bPos.getZ(i);
          const ny = Math.abs(bNorm.getY(i));
          let u = (y + height / 2) / height;
          if (ny > 0.5) {
            u = (z + depthThick / 2) / depthThick;
          }
          const v = (x + panelWidth / 2) / 2;
          bUv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        }
        bUv.needsUpdate = true;
      }
      const bandMesh = new THREE.Mesh(bandGeo, lightGoldTrimMat);
      bandMesh.position.set(0, posY, panelDepth / 2 + offsetZ);
      return bandMesh;
    };
    group.add(createDeskTrimBand(BTM_TRIM_H / 2, BTM_TRIM_H, 0.016, 8e-3));
    group.add(createDeskTrimBand(1.075 - TOP_TRIM_H / 2, TOP_TRIM_H, 0.024, 8e-3));
    const signW = 2.2;
    const signH = 0.46;
    const signY = (BTM_TRIM_H + (1.075 - TOP_TRIM_H)) / 2;
    const signZ = panelDepth / 2 + 0.012;
    const signBacking = new THREE.Mesh(
      new THREE.PlaneGeometry(signW - 0.01, signH - 0.01),
      texturedBlackBasicMat
    );
    signBacking.position.set(0, signY, signZ);
    group.add(signBacking);
    const signFrameGeo = createMiteredPictureFrameGeometry(signW, signH, 0.028, 0.016);
    const signFrame = new THREE.Mesh(signFrameGeo, lightGoldTrimMat);
    signFrame.position.set(0, signY, signZ + 6e-3);
    group.add(signFrame);
    const signTitle = deskType === "vinyl" ? "&#9733;  CUSTOM VINYLS  &#9733;" : "&#9733;  CUSTOM PRINTS  &#9733;";
    const signCanvas = document.createElement("canvas");
    signCanvas.width = 2048;
    signCanvas.height = 448;
    const sCtx = signCanvas.getContext("2d");
    if (sCtx) {
      sCtx.clearRect(0, 0, 2048, 448);
      sCtx.imageSmoothingEnabled = true;
      sCtx.imageSmoothingQuality = "high";
      sCtx.shadowColor = "rgba(0, 0, 0, 0.95)";
      sCtx.shadowBlur = 16;
      sCtx.shadowOffsetX = 3;
      sCtx.shadowOffsetY = 6;
      const textGrad = sCtx.createLinearGradient(0, 100, 0, 340);
      textGrad.addColorStop(0, "#e5c158");
      textGrad.addColorStop(0.35, "#c6923b");
      textGrad.addColorStop(0.7, "#855b24");
      textGrad.addColorStop(1, "#3d2812");
      sCtx.fillStyle = textGrad;
      sCtx.font = "900 135px 'Cinzel', 'Times New Roman', Georgia, serif";
      sCtx.textAlign = "center";
      sCtx.textBaseline = "middle";
      sCtx.fillText(signTitle, 1024, 224);
      sCtx.shadowColor = "transparent";
      sCtx.strokeStyle = "#1c1007";
      sCtx.lineWidth = 4;
      sCtx.strokeText(signTitle, 1024, 224);
    }
    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    registerProceduralCanvas("musicStore", `desk-sign-${deskType}`, deskType === "vinyl" ? "Custom Vinyls Sign" : "Custom Prints Sign", signCanvas);
    const signTextMat = new THREE.MeshBasicMaterial({
      map: signTex,
      transparent: true,
      side: THREE.DoubleSide,
      fog: false
    });
    const signTextPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(signW, signH),
      signTextMat
    );
    signTextPlane.position.set(0, signY, signZ + 3e-3);
    group.add(signTextPlane);
    return group;
  };
  northCashDesk.add(createWrappedCabinetPanels(innerW, cashDeskDepth, "vinyl"));
  const topGeo = new THREE.BoxGeometry(innerW, 0.05, cashDeskDepth);
  const topMesh = new THREE.Mesh(topGeo, texturedBlackBasicMat);
  topMesh.position.set(0, 1.1, 0);
  northCashDesk.add(topMesh);
  const backWallGeo = new THREE.BoxGeometry(cashDeskWidth, 3.075, 0.02);
  const backWallMesh = new THREE.Mesh(backWallGeo, cashierBackboardMat);
  backWallMesh.position.set(0, 2.6625, -cashDeskDepth / 2 + 0.01);
  northCashDesk.add(backWallMesh);
  const soffitMesh = new THREE.Mesh(new THREE.PlaneGeometry(cashDeskWidth, cashDeskDepth), lightGoldTrimMat);
  soffitMesh.rotation.x = Math.PI / 2;
  soffitMesh.position.set(0, 4.195, 0);
  northCashDesk.add(soffitMesh);
  const corniceGeo = new THREE.BoxGeometry(cashDeskWidth, 0.1, cashDeskDepth);
  applyHorizontalTrimUvs(corniceGeo, cashDeskWidth, 0.1, cashDeskDepth, true);
  const corniceMesh = new THREE.Mesh(corniceGeo, lightGoldTrimMat);
  corniceMesh.position.set(0, 4.25, 0);
  northCashDesk.add(corniceMesh);
  const northRegister = createCashRegister({
    position: [1.08, 1.118, 0],
    rotationY: Math.PI,
    // Rotated 180- so keys face clerk behind the desk
    targetSize: 0.46
  });
  northCashDesk.add(northRegister.group);
  const clerkTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vinyl-clerk.png");
  clerkTex.colorSpace = THREE.SRGBColorSpace;
  const clerkMat = new THREE.MeshBasicMaterial({ map: clerkTex, transparent: true, fog: false });
  const northClerkMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.22), clerkMat);
  northClerkMesh.position.set(0, 1.72, -cashDeskDepth / 2 + 0.05);
  northCashDesk.add(northClerkMesh);
  const goldAwardTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vintage-vinyls-gold-record.png");
  goldAwardTex.colorSpace = THREE.SRGBColorSpace;
  const goldAwardMat = new THREE.MeshBasicMaterial({ map: goldAwardTex, fog: false });
  const goldAwardGeo = new THREE.PlaneGeometry(0.85, 1.15);
  const goldAwardMesh = new THREE.Mesh(goldAwardGeo, goldAwardMat);
  goldAwardMesh.position.set(0, 3.3, -cashDeskDepth / 2 + 0.025);
  goldAwardMesh.rotation.y = 0;
  northCashDesk.add(goldAwardMesh);
  const goldAwardFrameGeo = createMiteredPictureFrameGeometry(0.85, 1.15, 0.025, 0.012);
  const goldAwardFrameMesh = new THREE.Mesh(goldAwardFrameGeo, lightGoldTrimMat);
  goldAwardFrameMesh.position.set(0, 3.3, -cashDeskDepth / 2 + 0.032);
  goldAwardFrameMesh.rotation.y = 0;
  northCashDesk.add(goldAwardFrameMesh);
  interiorGroup.add(northCashDesk);
  const southDeskCenterZ = 39.98 - cashDeskDepth / 2;
  const southCashDesk = new THREE.Group();
  southCashDesk.position.set(cashDeskCenterX, 0, southDeskCenterZ);
  southCashDesk.rotation.y = Math.PI;
  const southLeftStile = new THREE.Mesh(sideStileGeo, lightGoldTrimMat);
  southLeftStile.position.set(-cashDeskWidth / 2 + stileW / 2, 2.1, 0);
  southCashDesk.add(southLeftStile);
  const southRightStile = new THREE.Mesh(sideStileGeo, lightGoldTrimMat);
  southRightStile.position.set(cashDeskWidth / 2 - stileW / 2, 2.1, 0);
  southCashDesk.add(southRightStile);
  southCashDesk.add(createWrappedCabinetPanels(innerW, cashDeskDepth, "poster"));
  const southTopMesh = new THREE.Mesh(topGeo, texturedBlackBasicMat);
  southTopMesh.position.set(0, 1.1, 0);
  southCashDesk.add(southTopMesh);
  const southBackWall = new THREE.Mesh(backWallGeo, cashierBackboardMat);
  southBackWall.position.set(0, 2.6625, -cashDeskDepth / 2 + 0.01);
  southCashDesk.add(southBackWall);
  const southSoffit = new THREE.Mesh(new THREE.PlaneGeometry(cashDeskWidth, cashDeskDepth), lightGoldTrimMat);
  southSoffit.rotation.x = Math.PI / 2;
  southSoffit.position.set(0, 4.195, 0);
  southCashDesk.add(southSoffit);
  const southCorniceMesh = new THREE.Mesh(corniceGeo, lightGoldTrimMat);
  southCorniceMesh.position.set(0, 4.25, 0);
  southCashDesk.add(southCorniceMesh);
  const southRegister = createCashRegister({
    position: [-1.08, 1.118, 0],
    rotationY: Math.PI,
    // In rotated desk space (Math.PI), Math.PI sets world orientation to 0 (keypad faces South toward clerk!)
    targetSize: 0.46
  });
  southCashDesk.add(southRegister.group);
  const pressPosterTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/record-store/crates/26.jpg";
  const pressPosterTex = textureLoader.load(pressPosterTexUrl);
  pressPosterTex.colorSpace = THREE.SRGBColorSpace;
  const pressPosterMat = new THREE.MeshBasicMaterial({ map: pressPosterTex, side: THREE.DoubleSide, fog: false });
  const pressPlateCanvas = document.createElement("canvas");
  pressPlateCanvas.width = 256;
  pressPlateCanvas.height = 64;
  const plCtx = pressPlateCanvas.getContext("2d");
  if (plCtx) {
    const plateGrad = plCtx.createLinearGradient(0, 0, 256, 0);
    plateGrad.addColorStop(0, "#141416");
    plateGrad.addColorStop(0.25, "#8a7b60");
    plateGrad.addColorStop(0.5, "#d9c8a2");
    plateGrad.addColorStop(0.75, "#8a7b60");
    plateGrad.addColorStop(1, "#141416");
    plCtx.fillStyle = plateGrad;
    plCtx.fillRect(0, 0, 256, 64);
    plCtx.strokeStyle = "#08080a";
    plCtx.lineWidth = 3;
    plCtx.strokeRect(3, 3, 250, 58);
    plCtx.fillStyle = "#08080a";
    plCtx.font = "bold 15px serif";
    plCtx.textAlign = "center";
    plCtx.textBaseline = "middle";
    plCtx.fillText("&#9733; CUSTOM PRINTS &#9733;", 128, 22);
    plCtx.font = "bold 12px monospace";
    plCtx.fillText("CYLINDER PROOF PRESS", 128, 44);
  }
  const pressPlateTex = new THREE.CanvasTexture(pressPlateCanvas);
  pressPlateTex.colorSpace = THREE.SRGBColorSpace;
  registerProceduralCanvas("musicStore", "press-plate", "Proof Press Plate", pressPlateCanvas);
  const pressPlateMat = new THREE.MeshStandardMaterial({ map: pressPlateTex, metalness: 0.85, roughness: 0.25 });
  const pressIronMat = lightGoldTrimMat;
  const pressDarkSteelMat = new THREE.MeshStandardMaterial({ color: "#272a30", roughness: 0.4, metalness: 0.85 });
  const pressSteelMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.22, metalness: 0.92 });
  const pressChromeMat = new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.12, metalness: 0.98 });
  const pressInkRollMat = new THREE.MeshStandardMaterial({ color: "#090d16", roughness: 0.25, metalness: 0.2 });
  const pressBrassMat = lightGoldTrimMat;
  const createPrintingPress = () => {
    const pressGroup = new THREE.Group();
    pressGroup.position.set(1.14, 1.15, 0.08);
    pressGroup.rotation.y = -Math.PI / 2;
    pressGroup.scale.set(0.8, 0.8, 0.8);
    const baseRailL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.54), pressIronMat);
    baseRailL.position.set(-0.38, 0.04, 0);
    pressGroup.add(baseRailL);
    const baseRailR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.54), pressIronMat);
    baseRailR.position.set(0.38, 0.04, 0);
    pressGroup.add(baseRailR);
    const crossBarFront = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), pressIronMat);
    crossBarFront.position.set(0, 0.04, 0.23);
    pressGroup.add(crossBarFront);
    const crossBarBack = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), pressIronMat);
    crossBarBack.position.set(0, 0.04, -0.23);
    pressGroup.add(crossBarBack);
    [[-0.38, -0.23], [0.38, -0.23], [-0.38, 0.23], [0.38, 0.23]].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.02, 16), pressDarkSteelMat);
      foot.position.set(fx, 0.01, fz);
      pressGroup.add(foot);
    });
    const sideCastingGeo = new THREE.BoxGeometry(0.06, 0.38, 0.52);
    const sideCastingL = new THREE.Mesh(sideCastingGeo, pressIronMat);
    sideCastingL.position.set(-0.38, 0.23, 0);
    pressGroup.add(sideCastingL);
    const sideCastingR = new THREE.Mesh(sideCastingGeo, pressIronMat);
    sideCastingR.position.set(0.38, 0.23, 0);
    pressGroup.add(sideCastingR);
    const bedPlate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.5), pressSteelMat);
    bedPlate.position.set(0, 0.18, 0);
    pressGroup.add(bedPlate);
    const rackL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.015, 0.5), pressBrassMat);
    rackL.position.set(-0.335, 0.205, 0);
    pressGroup.add(rackL);
    const rackR = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.015, 0.5), pressBrassMat);
    rackR.position.set(0.335, 0.205, 0);
    pressGroup.add(rackR);
    const cylinderMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.65, 32), pressSteelMat);
    cylinderMesh.rotation.z = Math.PI / 2;
    cylinderMesh.position.set(0, 0.31, -0.02);
    pressGroup.add(cylinderMesh);
    const axleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 16), pressSteelMat);
    axleShaft.rotation.z = Math.PI / 2;
    axleShaft.position.set(0, 0.31, -0.02);
    pressGroup.add(axleShaft);
    [-0.38, 0.38].forEach((bx) => {
      const bearingBlock = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.1), pressDarkSteelMat);
      bearingBlock.position.set(bx, 0.33, -0.02);
      pressGroup.add(bearingBlock);
      const oilCup = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.012, 0.03, 12), pressBrassMat);
      oilCup.position.set(bx, 0.405, -0.02);
      pressGroup.add(oilCup);
      const screwShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.06, 12), pressChromeMat);
      screwShaft.position.set(bx, 0.44, -0.02);
      pressGroup.add(screwShaft);
      const tBar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.02), pressChromeMat);
      tBar.position.set(bx, 0.47, -0.02);
      pressGroup.add(tBar);
    });
    [-0.36, 0.36].forEach((rx) => {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.14), pressIronMat);
      bracket.position.set(rx, 0.32, -0.16);
      pressGroup.add(bracket);
    });
    const inkRoller1 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.63, 24), pressInkRollMat);
    inkRoller1.rotation.z = Math.PI / 2;
    inkRoller1.position.set(0, 0.28, -0.14);
    pressGroup.add(inkRoller1);
    const inkRoller2 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.63, 24), pressInkRollMat);
    inkRoller2.rotation.z = Math.PI / 2;
    inkRoller2.position.set(0, 0.34, -0.19);
    pressGroup.add(inkRoller2);
    const distribDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.63, 24), pressSteelMat);
    distribDrum.rotation.z = Math.PI / 2;
    distribDrum.position.set(0, 0.38, -0.14);
    pressGroup.add(distribDrum);
    const inkTrough = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.06, 0.06), pressDarkSteelMat);
    inkTrough.position.set(0, 0.36, -0.23);
    pressGroup.add(inkTrough);
    const wetInk = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.015, 0.04), pressInkRollMat);
    wetInk.position.set(0, 0.385, -0.23);
    pressGroup.add(wetInk);
    const flywheelGroup = new THREE.Group();
    flywheelGroup.position.set(0.44, 0.31, -0.02);
    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.016, 16, 32), cabParquetMat);
    wheelRim.rotation.y = Math.PI / 2;
    flywheelGroup.add(wheelRim);
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 16), pressBrassMat);
    wheelHub.rotation.z = Math.PI / 2;
    flywheelGroup.add(wheelHub);
    for (let s = 0; s < 6; s++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(9e-3, 9e-3, 0.33, 8), cabParquetMat);
      const ang = s * Math.PI / 3;
      spoke.position.set(0, Math.sin(ang) * 0.08, Math.cos(ang) * 0.08);
      spoke.rotation.x = ang;
      flywheelGroup.add(spoke);
    }
    const crankPin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 12), pressChromeMat);
    crankPin.rotation.z = Math.PI / 2;
    crankPin.position.set(0.045, 0.13, 0);
    flywheelGroup.add(crankPin);
    const crankHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.07, 12), cabParquetMat);
    crankHandle.rotation.z = Math.PI / 2;
    crankHandle.position.set(0.055, 0.13, 0);
    flywheelGroup.add(crankHandle);
    const bullGear = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.025, 24), pressBrassMat);
    bullGear.rotation.z = Math.PI / 2;
    bullGear.position.set(-0.025, 0, 0);
    flywheelGroup.add(bullGear);
    pressGroup.add(flywheelGroup);
    const feedBoard = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.018, 0.15), cabParquetMat);
    feedBoard.position.set(0, 0.33, -0.22);
    feedBoard.rotation.x = -0.25;
    pressGroup.add(feedBoard);
    const paperStack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.025, 0.13), new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.9 }));
    paperStack.position.set(0, 0.345, -0.22);
    paperStack.rotation.x = -0.25;
    pressGroup.add(paperStack);
    const deliveryTray = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.22), pressSteelMat);
    deliveryTray.position.set(0, 0.205, 0.13);
    deliveryTray.rotation.x = 0.08;
    pressGroup.add(deliveryTray);
    const printedPoster = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.26), pressPosterMat);
    printedPoster.rotation.x = -Math.PI / 2 + 0.08;
    printedPoster.position.set(0, 0.215, 0.13);
    printedPoster.renderOrder = 2;
    pressGroup.add(printedPoster);
    const brassPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.05), pressPlateMat);
    brassPlate.position.set(0, 0.04, 0.261);
    pressGroup.add(brassPlate);
    const inkTin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.065, 16), pressDarkSteelMat);
    inkTin.position.set(-0.46, 0.032, 0.16);
    pressGroup.add(inkTin);
    const inkTinLid = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.015, 16), pressBrassMat);
    inkTinLid.position.set(-0.43, 0.01, 0.24);
    inkTinLid.rotation.z = 0.2;
    pressGroup.add(inkTinLid);
    const brayerRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.1, 16), pressInkRollMat);
    brayerRoller.rotation.z = Math.PI / 2;
    brayerRoller.position.set(-0.46, 0.018, 0.04);
    pressGroup.add(brayerRoller);
    const brayerHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.08, 12), cabParquetMat);
    brayerHandle.rotation.x = Math.PI / 2;
    brayerHandle.position.set(-0.46, 0.018, -0.04);
    pressGroup.add(brayerHandle);
    return pressGroup;
  };
  southCashDesk.add(createPrintingPress());
  const posterClerkTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/poster-clerk.png");
  posterClerkTex.colorSpace = THREE.SRGBColorSpace;
  const posterClerkMat = new THREE.MeshBasicMaterial({ map: posterClerkTex, transparent: true, fog: false });
  const southClerkMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.22), posterClerkMat);
  southClerkMesh.position.set(0, 1.72, -cashDeskDepth / 2 + 0.05);
  southCashDesk.add(southClerkMesh);
  const masterPrinterTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vintage-vinyls-master-printer.png");
  masterPrinterTex.colorSpace = THREE.SRGBColorSpace;
  const masterPrinterMat = new THREE.MeshBasicMaterial({ map: masterPrinterTex, fog: false });
  const masterPrinterMesh = new THREE.Mesh(goldAwardGeo, masterPrinterMat);
  masterPrinterMesh.position.set(0, 3.3, -cashDeskDepth / 2 + 0.025);
  masterPrinterMesh.rotation.y = 0;
  southCashDesk.add(masterPrinterMesh);
  const masterPrinterFrameMesh = new THREE.Mesh(goldAwardFrameGeo, lightGoldTrimMat);
  masterPrinterFrameMesh.position.set(0, 3.3, -cashDeskDepth / 2 + 0.032);
  masterPrinterFrameMesh.rotation.y = 0;
  southCashDesk.add(masterPrinterFrameMesh);
  interiorGroup.add(southCashDesk);
  storeGroup.add(facadeGroup);
  interiorGroup.visible = false;
  storeGroup.add(interiorGroup);
  const createPocketDoorLeaf = (isNorthLeaf) => {
    const leafGroup = new THREE.Group();
    const leafGeo = new THREE.BoxGeometry(leafThick, leafH, leafW);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const pz = lPos.getZ(i);
        const py = lPos.getY(i);
        const nx = lNorm.getX(i);
        const v = (py + leafH / 2) / leafH;
        if (nx < -0.5) {
          const normZ = (pz + leafW / 2) / leafW;
          const u = isNorthLeaf ? normZ * 0.5 : 0.5 + normZ * 0.5;
          lUv.setXY(i, u, v);
        } else if (nx > 0.5) {
          const normZ = (pz + leafW / 2) / leafW;
          const u = isNorthLeaf ? 0.5 + (1 - normZ) * 0.5 : (1 - normZ) * 0.5;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      doorWestExtMat,
      // +X face (matching outside door, reads left-to-right from inside)
      doorWestExtMat,
      // -X face (outside door)
      darkGoldTrimMat,
      // +Y top edge
      darkGoldTrimMat,
      // -Y bottom edge
      darkGoldTrimMat,
      // +Z stile
      darkGoldTrimMat
      // -Z stile
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafGroup.add(leafMesh);
    return leafGroup;
  };
  const doorCasingMesh = createDoorCasingMesh(OPENING_W, OPENING_H, 0.14, CASING_DEPTH, darkGoldTrimMat);
  doorCasingMesh.name = "MusicStoreDoorCasing";
  doorCasingMesh.position.set(CASING_CENTER_X, 0, DOOR_CENTER_Z);
  storeGroup.add(doorCasingMesh);
  const doorPivotL = new THREE.Group();
  doorPivotL.position.set(POCKET_X, leafH / 2, DOOR_CENTER_Z - leafW / 2);
  const doorMeshL = createPocketDoorLeaf(true);
  doorPivotL.add(doorMeshL);
  storeGroup.add(doorPivotL);
  const doorPivotR = new THREE.Group();
  doorPivotR.position.set(POCKET_X, leafH / 2, DOOR_CENTER_Z + leafW / 2);
  const doorMeshR = createPocketDoorLeaf(false);
  doorPivotR.add(doorMeshR);
  storeGroup.add(doorPivotR);
  let isDoorOpen = false;
  let targetSlideOffset = 0;
  let doorOpenTimer = 0;
  const update = (delta, playerPos, onRotatePlayer) => {
    const onStreetFloor = playerPos.y >= 0.5 && playerPos.y <= 3.5;
    const inApproach = onStreetFloor && Math.abs(playerPos.x - POCKET_X) <= 2.5 && Math.abs(playerPos.z - DOOR_CENTER_Z) <= 2.2;
    const inThreshold = onStreetFloor && Math.abs(playerPos.x - POCKET_X) <= 1.2 && Math.abs(playerPos.z - DOOR_CENTER_Z) <= 2;
    if (inApproach || inThreshold) {
      if (!isDoorOpen) {
        isDoorOpen = true;
        targetSlideOffset = leafW + 0.1;
      }
      doorOpenTimer = 2;
    } else if (isDoorOpen) {
      doorOpenTimer -= delta;
      if (doorOpenTimer <= 0) {
        isDoorOpen = false;
        targetSlideOffset = 0;
        doorOpenTimer = 0;
      }
    }
    const targetZ_L = DOOR_CENTER_Z - leafW / 2 - targetSlideOffset;
    doorPivotL.position.z = THREE.MathUtils.lerp(doorPivotL.position.z, targetZ_L, 0.12);
    const targetZ_R = DOOR_CENTER_Z + leafW / 2 + targetSlideOffset;
    doorPivotR.position.z = THREE.MathUtils.lerp(doorPivotR.position.z, targetZ_R, 0.12);
    studio.update?.(delta, playerPos);
    recordingBooths.update(delta, playerPos);
    circularElevator.update(delta, playerPos, onRotatePlayer);
    const insideGround = isPlayerInside(playerPos);
    const physicallyOpen = isDoorOpen || Math.abs(doorPivotL.position.z - (DOOR_CENTER_Z - leafW / 2)) > 0.02;
    const shouldGroundBeActive = insideGround || physicallyOpen || circularElevator.currentFloor === 1 && circularElevator.doorsOpen;
    if (interiorGroup.visible !== shouldGroundBeActive) {
      interiorGroup.visible = shouldGroundBeActive;
    }
    const insideStudio = isPlayerInsideStudio(playerPos);
    const shouldStudioBeActive = shouldGroundBeActive || insideStudio || circularElevator.currentFloor === 2 && (circularElevator.doorsOpen || circularElevator.isMoving);
    if (studio.group.visible !== shouldStudioBeActive) {
      studio.group.visible = shouldStudioBeActive;
    }
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    if (recordingBooths.checkCollision(candidatePos, curPos, playerRadius)) return true;
    if (studio.checkCollision?.(candidatePos, curPos, playerRadius)) return true;
    if (merchantCounter.checkCollision(candidatePos, curPos, playerRadius)) return true;
    if (studioStations.checkCollision(candidatePos, curPos, playerRadius)) return true;
    if (circularElevator.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    const bayHit = checkBayWindowsCollision(candidatePos.x, candidatePos.z, candidatePos.y, playerRadius);
    if (bayHit.colliding) {
      return true;
    }
    const crossingMusicStoreWest = curPos.x < DOOR_CENTER_X && candidatePos.x >= DOOR_CENTER_X - playerRadius || curPos.x >= DOOR_CENTER_X && candidatePos.x < DOOR_CENTER_X + playerRadius;
    if (crossingMusicStoreWest && candidatePos.z >= 20 - playerRadius && candidatePos.z <= 40 + playerRadius) {
      if (curPos.y >= 5.5 || candidatePos.y >= 5.5) {
        return true;
      }
      const inDoor = candidatePos.z >= 28 && candidatePos.z <= 32;
      if (!isDoorOpen || !inDoor) return true;
    }
    const isGroundFloor = Math.min(candidatePos.y, curPos.y) < 5.5;
    if (isGroundFloor) {
      const cx = candidatePos.x;
      const cz = candidatePos.z;
      if (cx >= -34.96 - playerRadius && cx <= -32.06 + playerRadius && cz >= 20 - playerRadius && cz <= 20.81 + playerRadius) {
        return true;
      }
      if (cx >= -30.87 - playerRadius && cx <= -15 + playerRadius && cz >= 20 - playerRadius && cz <= 20.81 + playerRadius) {
        return true;
      }
      if (cx >= -34.96 - playerRadius && cx <= -32.06 + playerRadius && cz >= 39.19 - playerRadius && cz <= 40 + playerRadius) {
        return true;
      }
      if (cx >= -15.81 - playerRadius && cx <= -15 + playerRadius && cz >= 20.81 - playerRadius && cz <= 39.19 + playerRadius) {
        return true;
      }
    }
    return false;
  };
  const isPlayerInside = (pos) => {
    return pos.x >= -35.5 && pos.x <= -14.5 && pos.z >= 19.5 && pos.z <= 40.5 && pos.y < 5.5;
  };
  const isPlayerInsideStudio = (pos) => {
    return pos.x >= -35.5 && pos.x <= -14.5 && pos.z >= 19.5 && pos.z <= 40.5 && pos.y >= 5.5 && pos.y < 12;
  };
  const handleLpClick = (clickedObject) => {
    let curr = clickedObject;
    while (curr && curr !== storeGroup) {
      const matchedLp = cabinetLpInteractiveMeshes.find((lp) => lp.mesh === curr);
      if (matchedLp) {
        options.onSelectBin?.(matchedLp.binData);
        return true;
      }
      curr = curr.parent;
    }
    return false;
  };
  const handleClick = (clickedObject) => {
    let cashierNode = clickedObject;
    while (cashierNode && cashierNode !== storeGroup) {
      if (cashierNode.userData?.isCashRegister) {
        playCashRegisterChaching();
        return true;
      }
      if (cashierNode === northCashDesk) {
        options.onOpenNicheDesk?.();
        return true;
      }
      if (cashierNode === southCashDesk) {
        options.onOpenPosterPress?.();
        return true;
      }
      cashierNode = cashierNode.parent;
    }
    if (circularElevator.handleClick(clickedObject)) {
      return true;
    }
    if (recordingBooths.handleClick(clickedObject)) {
      return true;
    }
    if (studio.handleClick?.(clickedObject)) {
      return true;
    }
    const studioClick = studioStations.handleClick(clickedObject);
    if (studioClick) {
      if (studioClick.type === "instrument") options.onOpenStudioModal?.("generate", studioClick.value);
      else options.onOpenStudioModal?.(studioClick.value);
      return true;
    }
    return false;
  };
  return {
    group: storeGroup,
    interiorGroup,
    circularElevator,
    studio,
    studioStations,
    recordingBooths,
    facadeGroup,
    cabinetGroup: recordCabinetGroup,
    cabinetLpInteractiveMeshes,
    floorMesh,
    ceilingMesh,
    secondFloorMesh,
    secondFloorCeilingMesh,
    doorPivotL,
    doorPivotR,
    update,
    checkCollision,
    handleClick,
    handleLpClick,
    isPlayerInside,
    isPlayerInStudio: isPlayerInsideStudio,
    disposeExtras: () => {
      merchantCounter.dispose();
    },
    get isDoorOpen() {
      return isDoorOpen;
    }
  };
}

// delyriaUDesk.ts
export function createDelyriaUDesk({ THREE, darkGoldTrimMat, pebbledLongLeatherMat }) {
  const group = new THREE.Group();
  group.name = "DelyriaDelightsUDesk";
  const localGeos = [];
  const deskStarsTex = new THREE.TextureLoader().load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/desk-stars.png"
  );
  deskStarsTex.wrapS = THREE.RepeatWrapping;
  deskStarsTex.wrapT = THREE.RepeatWrapping;
  deskStarsTex.colorSpace = THREE.SRGBColorSpace;
  const deskStarsMat = new THREE.MeshBasicMaterial({
    map: deskStarsTex,
    side: THREE.FrontSide,
    fog: false
  });
  const X_W_WALL = -72.995;
  const X_E_WALL = -63.005;
  const Z_N_WALL = -79.99;
  const Z_S_WALL = -70.16;
  const X_W_BACK = -73.05;
  const X_E_BACK = -62.95;
  const Z_N_BACK = -80.05;
  const COUNTER_DEPTH = 1.3;
  const X_W_IN = X_W_WALL + COUNTER_DEPTH;
  const X_E_IN = X_E_WALL - COUNTER_DEPTH;
  const Z_N_IN = Z_N_WALL + COUNTER_DEPTH;
  const FLOOR_Y = 5e-3;
  const TOP_Y = 1;
  const APRON_H = 0.09;
  const APRON_Y0 = TOP_Y - APRON_H;
  const BASEBOARD_H = 0.2;
  const BASEBOARD_Y1 = FLOOR_Y + BASEBOARD_H;
  const RIM_W = 0.05;
  const TRIM_T = 0.035;
  const X_W_PAD_OUT = X_W_WALL + RIM_W;
  const X_W_PAD_IN = X_W_IN - RIM_W;
  const X_E_PAD_IN = X_E_IN + RIM_W;
  const X_E_PAD_OUT = X_E_WALL - RIM_W;
  const Z_N_PAD_OUT = Z_N_WALL + RIM_W;
  const Z_N_PAD_IN = Z_N_IN - RIM_W;
  const Z_S_PAD = Z_S_WALL - RIM_W;
  const Z_SPLIT = -74.45;
  const WEST_INNER_LEN = Z_S_WALL - Z_N_IN;
  const NORTH_INNER_LEN = X_E_IN - X_W_IN;
  const EAST_INNER_LEN = WEST_INNER_LEN;
  const S_WEST_START = 0;
  const S_NORTH_START = S_WEST_START + WEST_INNER_LEN;
  const S_EAST_START = S_NORTH_START + NORTH_INNER_LEN;
  const S_EAST_END = S_EAST_START + EAST_INNER_LEN;
  const WALL_SCALE_U = 10;
  const WALL_SCALE_V = 6;
  const V0 = 0;
  const V1 = (APRON_Y0 - FLOOR_Y) / WALL_SCALE_V;
  const U_W_START = S_WEST_START / WALL_SCALE_U;
  const U_W_END = S_NORTH_START / WALL_SCALE_U;
  const U_N_START = U_W_END;
  const U_N_END = S_EAST_START / WALL_SCALE_U;
  const U_E_START = U_N_END;
  const U_E_END = S_EAST_END / WALL_SCALE_U;
  function addQuad(positions, normals, uvs, indices, p0, p1, p2, p3, norm, uv0, uv1, uv2, uv3) {
    const base = positions.length / 3;
    const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
    const bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
    let nx = ay * bz - az * by;
    let ny = az * bx - ax * bz;
    let nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    const dot = nx * norm[0] + ny * norm[1] + nz * norm[2];
    let v0 = p0, v1 = p1, v2 = p2, v3 = p3;
    let u0 = uv0, u1 = uv1, u2 = uv2, u3 = uv3;
    if (dot < 0) {
      v1 = p3;
      v3 = p1;
      u1 = uv3;
      u3 = uv1;
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    positions.push(...v0, ...v1, ...v2, ...v0, ...v2, ...v3);
    normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
    uvs.push(...u0, ...u1, ...u2, ...u0, ...u2, ...u3);
    indices.push(base, base + 1, base + 2, base + 3, base + 4, base + 5);
  }
  const buildDeskStarsBaseGeo = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = FLOOR_Y;
    const y1 = APRON_Y0;
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [X_W_IN, y0, Z_S_WALL],
      [X_W_IN, y0, Z_N_IN],
      [X_W_IN, y1, Z_N_IN],
      [X_W_IN, y1, Z_S_WALL],
      [1, 0, 0],
      [U_W_START, V0],
      [U_W_END, V0],
      [U_W_END, V1],
      [U_W_START, V1]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [X_W_IN, y0, Z_N_IN],
      [X_E_IN, y0, Z_N_IN],
      [X_E_IN, y1, Z_N_IN],
      [X_W_IN, y1, Z_N_IN],
      [0, 0, 1],
      [U_N_START, V0],
      [U_N_END, V0],
      [U_N_END, V1],
      [U_N_START, V1]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [X_E_IN, y0, Z_N_IN],
      [X_E_IN, y0, Z_S_WALL],
      [X_E_IN, y1, Z_S_WALL],
      [X_E_IN, y1, Z_N_IN],
      [-1, 0, 0],
      [U_E_START, V0],
      [U_E_END, V0],
      [U_E_END, V1],
      [U_E_START, V1]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const deskStarsBaseGeo = buildDeskStarsBaseGeo();
  localGeos.push(deskStarsBaseGeo);
  const deskStarsBaseMesh = new THREE.Mesh(deskStarsBaseGeo, deskStarsMat);
  group.add(deskStarsBaseMesh);
  const underBaseMat = new THREE.MeshBasicMaterial({ color: "#0a0a0c" });
  const buildUnderStructureGeo = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = FLOOR_Y;
    const y1 = APRON_Y0;
    addQuad(pos, norm, uvs, idx, [X_W_BACK, y1, Z_S_WALL], [X_W_IN, y1, Z_S_WALL], [X_W_IN, y1, Z_N_IN], [X_W_BACK, y1, Z_N_IN], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_W_BACK, y0, Z_S_WALL], [X_W_BACK, y0, Z_N_IN], [X_W_IN, y0, Z_N_IN], [X_W_IN, y0, Z_S_WALL], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_W_BACK, y0, Z_N_IN], [X_W_BACK, y1, Z_N_IN], [X_W_IN, y1, Z_N_IN], [X_W_IN, y0, Z_N_IN], [0, 0, -1], [0, 0], [0, 1], [1, 1], [1, 0]);
    addQuad(pos, norm, uvs, idx, [X_W_IN, y1, Z_N_BACK], [X_E_IN, y1, Z_N_BACK], [X_E_IN, y1, Z_N_IN], [X_W_IN, y1, Z_N_IN], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_W_IN, y0, Z_N_BACK], [X_W_IN, y0, Z_N_IN], [X_E_IN, y0, Z_N_IN], [X_E_IN, y0, Z_N_BACK], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_E_IN, y1, Z_S_WALL], [X_E_BACK, y1, Z_S_WALL], [X_E_BACK, y1, Z_N_IN], [X_E_IN, y1, Z_N_IN], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_E_IN, y0, Z_S_WALL], [X_E_IN, y0, Z_N_IN], [X_E_BACK, y0, Z_N_IN], [X_E_BACK, y0, Z_S_WALL], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_E_IN, y0, Z_N_IN], [X_E_IN, y1, Z_N_IN], [X_E_BACK, y1, Z_N_IN], [X_E_BACK, y0, Z_N_IN], [0, 0, -1], [0, 0], [0, 1], [1, 1], [1, 0]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const underStructureGeo = buildUnderStructureGeo();
  localGeos.push(underStructureGeo);
  group.add(new THREE.Mesh(underStructureGeo, underBaseMat));
  const buildMiteredGoldApronAndRim = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = APRON_Y0;
    const y1 = TOP_Y;
    const P0 = [X_W_IN, Z_S_WALL];
    const P1 = [X_W_IN, Z_N_IN];
    const P2 = [X_E_IN, Z_N_IN];
    const P3 = [X_E_IN, Z_S_WALL];
    const Q0 = [X_W_PAD_IN, Z_S_WALL];
    const Q1 = [X_W_PAD_IN, Z_N_PAD_IN];
    const Q2 = [X_E_PAD_IN, Z_N_PAD_IN];
    const Q3 = [X_E_PAD_IN, Z_S_WALL];
    const V_W0 = [X_W_WALL, Z_S_WALL];
    const V_W1 = [X_W_WALL, Z_N_WALL];
    const V_W2 = [X_E_WALL, Z_N_WALL];
    const V_W3 = [X_E_WALL, Z_S_WALL];
    const W0 = [X_W_BACK, Z_S_WALL];
    const W1 = [X_W_BACK, Z_N_BACK];
    const W2 = [X_E_BACK, Z_N_BACK];
    const W3 = [X_E_BACK, Z_S_WALL];
    const R0 = [X_W_PAD_OUT, Z_S_WALL];
    const R1 = [X_W_PAD_OUT, Z_N_PAD_OUT];
    const R2 = [X_E_PAD_OUT, Z_N_PAD_OUT];
    const R3 = [X_E_PAD_OUT, Z_S_WALL];
    const vWestLen = WEST_INNER_LEN / 2;
    const vNorthLen = NORTH_INNER_LEN / 2;
    const vOuterWestLen = Math.abs(Z_N_WALL - Z_S_WALL) / 2;
    const vOuterNorthLen = Math.abs(X_E_WALL - X_W_WALL) / 2;
    addQuad(pos, norm, uvs, idx, [P0[0], y0, P0[1]], [P1[0], y0, P1[1]], [P1[0], y1, P1[1]], [P0[0], y1, P0[1]], [1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [P2[0], y0, P2[1]], [P2[0], y1, P2[1]], [P1[0], y1, P1[1]], [0, 0, 1], [0.05, 0], [0.05, vNorthLen], [0.95, vNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [P3[0], y0, P3[1]], [P3[0], y1, P3[1]], [P2[0], y1, P2[1]], [-1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P0[0], y1, P0[1]], [Q0[0], y1, Q0[1]], [Q1[0], y1, Q1[1]], [P1[0], y1, P1[1]], [0, 1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P1[0], y1, P1[1]], [Q1[0], y1, Q1[1]], [Q2[0], y1, Q2[1]], [P2[0], y1, P2[1]], [0, 1, 0], [0.1, 0], [0.9, 0], [0.9, vNorthLen], [0.1, vNorthLen]);
    addQuad(pos, norm, uvs, idx, [P2[0], y1, P2[1]], [Q2[0], y1, Q2[1]], [Q3[0], y1, Q3[1]], [P3[0], y1, P3[1]], [0, 1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [Q1[0], y0, Q1[1]], [Q0[0], y0, Q0[1]], [P0[0], y0, P0[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [Q2[0], y0, Q2[1]], [Q1[0], y0, Q1[1]], [P1[0], y0, P1[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vNorthLen], [0.1, vNorthLen]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, P3[1]], [Q3[0], y0, Q3[1]], [Q2[0], y0, Q2[1]], [P2[0], y0, P2[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [Q1[0], y0, Q1[1]], [Q0[0], y0, Q0[1]], [Q0[0], y1, Q0[1]], [Q1[0], y1, Q1[1]], [-1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [Q2[0], y0, Q2[1]], [Q1[0], y0, Q1[1]], [Q1[0], y1, Q1[1]], [Q2[0], y1, Q2[1]], [0, 0, -1], [0.05, 0], [0.05, vNorthLen], [0.95, vNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [Q3[0], y0, Q3[1]], [Q2[0], y0, Q2[1]], [Q2[0], y1, Q2[1]], [Q3[0], y1, Q3[1]], [1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [R0[0], y1, R0[1]], [V_W0[0], y1, V_W0[1]], [V_W1[0], y1, V_W1[1]], [R1[0], y1, R1[1]], [0, 1, 0], [0.9, 0], [0.1, 0], [0.1, vOuterWestLen], [0.9, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [R1[0], y1, R1[1]], [V_W1[0], y1, V_W1[1]], [V_W2[0], y1, V_W2[1]], [R2[0], y1, R2[1]], [0, 1, 0], [0.9, 0], [0.1, 0], [0.1, vOuterNorthLen], [0.9, vOuterNorthLen]);
    addQuad(pos, norm, uvs, idx, [R2[0], y1, R2[1]], [V_W2[0], y1, V_W2[1]], [V_W3[0], y1, V_W3[1]], [R3[0], y1, R3[1]], [0, 1, 0], [0.9, 0], [0.1, 0], [0.1, vOuterWestLen], [0.9, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [V_W0[0], y1, V_W0[1]], [W0[0], y1, W0[1]], [W1[0], y1, W1[1]], [V_W1[0], y1, V_W1[1]], [0, 1, 0], [0.1, 0], [0.1, 0], [0.1, vOuterWestLen], [0.1, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [V_W1[0], y1, V_W1[1]], [W1[0], y1, W1[1]], [W2[0], y1, W2[1]], [V_W2[0], y1, V_W2[1]], [0, 1, 0], [0.1, 0], [0.1, 0], [0.1, vOuterNorthLen], [0.1, vOuterNorthLen]);
    addQuad(pos, norm, uvs, idx, [V_W2[0], y1, V_W2[1]], [W2[0], y1, W2[1]], [W3[0], y1, W3[1]], [V_W3[0], y1, V_W3[1]], [0, 1, 0], [0.1, 0], [0.1, 0], [0.1, vOuterWestLen], [0.1, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [R0[0], y0, R0[1]], [R1[0], y0, R1[1]], [R1[0], y1, R1[1]], [R0[0], y1, R0[1]], [1, 0, 0], [0.05, 0], [0.05, vOuterWestLen], [0.95, vOuterWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [R1[0], y0, R1[1]], [R2[0], y0, R2[1]], [R2[0], y1, R2[1]], [R1[0], y1, R1[1]], [0, 0, 1], [0.05, 0], [0.05, vOuterNorthLen], [0.95, vOuterNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [R2[0], y0, R2[1]], [R3[0], y0, R3[1]], [R3[0], y1, R3[1]], [R2[0], y1, R2[1]], [-1, 0, 0], [0.05, 0], [0.05, vOuterWestLen], [0.95, vOuterWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [W0[0], y1, Z_S_WALL], [P0[0], y1, Z_S_WALL], [P0[0], y1, Z_S_WALL - 0.05], [W0[0], y1, Z_S_WALL - 0.05], [0, 1, 0], [0, 0.1], [1.3, 0.1], [1.3, 0.9], [0, 0.9]);
    addQuad(pos, norm, uvs, idx, [W0[0], y0, Z_S_WALL], [P0[0], y0, Z_S_WALL], [P0[0], y1, Z_S_WALL], [W0[0], y1, Z_S_WALL], [0, 0, 1], [0, 0], [1.3, 0], [1.3, 0.9], [0, 0.9]);
    addQuad(pos, norm, uvs, idx, [P3[0], y1, Z_S_WALL], [W3[0], y1, Z_S_WALL], [W3[0], y1, Z_S_WALL - 0.05], [P3[0], y1, Z_S_WALL - 0.05], [0, 1, 0], [0, 0.1], [1.3, 0.1], [1.3, 0.9], [0, 0.9]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, Z_S_WALL], [W3[0], y0, Z_S_WALL], [P3[0], y1, Z_S_WALL], [W3[0], y1, Z_S_WALL], [0, 0, 1], [0, 0], [1.3, 0], [1.3, 0.9], [0, 0.9]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const miteredApronGeo = buildMiteredGoldApronAndRim();
  localGeos.push(miteredApronGeo);
  group.add(new THREE.Mesh(miteredApronGeo, darkGoldTrimMat));
  const DISCO_TEX_URLS = ["a", "b", "c"].map(
    (id) => `https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/disco-${id}.png`
  );
  const discoTextures = DISCO_TEX_URLS.map((url) => {
    const tex = new THREE.TextureLoader().load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  });
  const discoMaterials = discoTextures.map((tex) => {
    return new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.FrontSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
      fog: false
    });
  });
  const panelsDef = [
    // 1. West South Panel (from Z_SPLIT to Z_S_PAD)
    { x0: X_W_PAD_OUT, x1: X_W_PAD_IN, z0: Z_SPLIT, z1: Z_S_PAD, uvType: "WEST" },
    // 2. West North Panel (from Z_N_IN to Z_SPLIT - seamless waterfall meeting corner pillar)
    { x0: X_W_PAD_OUT, x1: X_W_PAD_IN, z0: Z_N_IN, z1: Z_SPLIT, uvType: "WEST" },
    // 3. North Center Panel (snapped flush between pillar faces to eliminate 5cm overlap)
    { x0: X_W_IN, x1: X_E_IN, z0: Z_N_PAD_OUT, z1: Z_N_PAD_IN, uvType: "NORTH_CENTER" },
    // 4. East North Panel (from Z_N_IN to Z_SPLIT - seamless waterfall meeting corner pillar)
    { x0: X_E_PAD_IN, x1: X_E_PAD_OUT, z0: Z_N_IN, z1: Z_SPLIT, uvType: "EAST" },
    // 5. East South Panel (from Z_SPLIT to Z_S_PAD)
    { x0: X_E_PAD_IN, x1: X_E_PAD_OUT, z0: Z_SPLIT, z1: Z_S_PAD, uvType: "EAST" }
  ];
  const makePanelGeo = (def) => {
    const geo = new THREE.BufferGeometry();
    const y = TOP_Y + 1e-3;
    const positions = [
      def.x0,
      y,
      def.z0,
      def.x1,
      y,
      def.z0,
      def.x1,
      y,
      def.z1,
      def.x0,
      y,
      def.z1
    ];
    const normals = [
      0,
      1,
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      0,
      1,
      0
    ];
    let uvs;
    if (def.uvType === "WEST") {
      const v0 = def.z0 === Z_N_IN ? 0 : 3.5;
      const v1 = def.z1 === Z_S_PAD ? 7 : 3.5;
      uvs = [
        0,
        v0,
        // (x0, z0)
        1,
        v0,
        // (x1, z0)
        1,
        v1,
        // (x1, z1)
        0,
        v1
        // (x0, z1)
      ];
    } else if (def.uvType === "EAST") {
      const v0 = def.z0 === Z_N_IN ? 0 : 3.5;
      const v1 = def.z1 === Z_S_PAD ? 7 : 3.5;
      uvs = [
        1,
        v0,
        // (x0, z0)
        0,
        v0,
        // (x1, z0)
        0,
        v1,
        // (x1, z1)
        1,
        v1
        // (x0, z1)
      ];
    } else if (def.uvType === "NORTH_CENTER") {
      const uSpan = 6;
      uvs = [
        0,
        0,
        uSpan,
        0,
        uSpan,
        1,
        0,
        1
      ];
    } else if (def.uvType === "NW_CORNER") {
      uvs = [
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        1
      ];
    } else {
      uvs = [
        1,
        0,
        0,
        0,
        0,
        1,
        1,
        1
      ];
    }
    const indices = [0, 3, 2, 0, 2, 1];
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    localGeos.push(geo);
    return geo;
  };
  const floorPanels = [];
  panelsDef.forEach((pDef, pIdx) => {
    const pGeo = makePanelGeo(pDef);
    const pMat = discoMaterials[pIdx % discoMaterials.length] ?? discoMaterials[0];
    if (pMat) {
      const pMesh = new THREE.Mesh(pGeo, pMat);
      pMesh.name = `DelyriaDiscoCounterPanel_${pIdx + 1}`;
      group.add(pMesh);
      floorPanels.push(pMesh);
    }
  });
  const CEIL_TOP_Y = 5.9;
  const CEIL_COUNTER_Y = 4.9;
  const CEIL_APRON_H = 0.09;
  const CEIL_APRON_Y1 = CEIL_COUNTER_Y + CEIL_APRON_H;
  const CEIL_TRIM_H = 0.2;
  const CEIL_TRIM_Y0 = CEIL_TOP_Y - CEIL_TRIM_H;
  const buildUpperDeskStarsGeo = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = CEIL_APRON_Y1;
    const y1 = CEIL_TRIM_Y0;
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [X_W_IN, y0, Z_S_WALL],
      [X_W_IN, y0, Z_N_IN],
      [X_W_IN, y1, Z_N_IN],
      [X_W_IN, y1, Z_S_WALL],
      [1, 0, 0],
      [U_W_START, V0],
      [U_W_END, V0],
      [U_W_END, V1],
      [U_W_START, V1]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [X_W_IN, y0, Z_N_IN],
      [X_E_IN, y0, Z_N_IN],
      [X_E_IN, y1, Z_N_IN],
      [X_W_IN, y1, Z_N_IN],
      [0, 0, 1],
      [U_N_START, V0],
      [U_N_END, V0],
      [U_N_END, V1],
      [U_N_START, V1]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [X_E_IN, y0, Z_N_IN],
      [X_E_IN, y0, Z_S_WALL],
      [X_E_IN, y1, Z_S_WALL],
      [X_E_IN, y1, Z_N_IN],
      [-1, 0, 0],
      [U_E_START, V0],
      [U_E_END, V0],
      [U_E_END, V1],
      [U_E_START, V1]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const upperDeskStarsGeo = buildUpperDeskStarsGeo();
  localGeos.push(upperDeskStarsGeo);
  group.add(new THREE.Mesh(upperDeskStarsGeo, deskStarsMat));
  const buildUpperUnderStructureGeo = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = CEIL_APRON_Y1;
    const y1 = CEIL_TOP_Y;
    addQuad(pos, norm, uvs, idx, [X_W_BACK, y1, Z_N_IN], [X_W_IN, y1, Z_N_IN], [X_W_IN, y1, Z_S_WALL], [X_W_BACK, y1, Z_S_WALL], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_W_BACK, y0, Z_S_WALL], [X_W_IN, y0, Z_S_WALL], [X_W_IN, y0, Z_N_IN], [X_W_BACK, y0, Z_N_IN], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_W_BACK, y0, Z_N_IN], [X_W_BACK, y1, Z_N_IN], [X_W_IN, y1, Z_N_IN], [X_W_IN, y0, Z_N_IN], [0, 0, -1], [0, 0], [0, 1], [1, 1], [1, 0]);
    addQuad(pos, norm, uvs, idx, [X_W_IN, y1, Z_N_IN], [X_E_IN, y1, Z_N_IN], [X_E_IN, y1, Z_N_BACK], [X_W_IN, y1, Z_N_BACK], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_W_IN, y0, Z_N_BACK], [X_E_IN, y0, Z_N_BACK], [X_E_IN, y0, Z_N_IN], [X_W_IN, y0, Z_N_IN], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_E_IN, y1, Z_N_IN], [X_E_BACK, y1, Z_N_IN], [X_E_BACK, y1, Z_S_WALL], [X_E_IN, y1, Z_S_WALL], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_E_IN, y0, Z_S_WALL], [X_E_BACK, y0, Z_S_WALL], [X_E_BACK, y0, Z_N_IN], [X_E_IN, y0, Z_N_IN], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
    addQuad(pos, norm, uvs, idx, [X_E_IN, y0, Z_N_IN], [X_E_IN, y1, Z_N_IN], [X_E_BACK, y1, Z_N_IN], [X_E_BACK, y0, Z_N_IN], [0, 0, -1], [0, 0], [0, 1], [1, 1], [1, 0]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const upperUnderStructureGeo = buildUpperUnderStructureGeo();
  localGeos.push(upperUnderStructureGeo);
  group.add(new THREE.Mesh(upperUnderStructureGeo, underBaseMat));
  const buildUpperMiteredTrimGeo = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = CEIL_TRIM_Y0;
    const y1 = CEIL_TOP_Y;
    const P0 = [X_W_IN, Z_S_WALL];
    const P1 = [X_W_IN, Z_N_IN];
    const P2 = [X_E_IN, Z_N_IN];
    const P3 = [X_E_IN, Z_S_WALL];
    const Q0 = [X_W_IN + TRIM_T, Z_S_WALL - TRIM_T];
    const Q1 = [X_W_IN + TRIM_T, Z_N_IN + TRIM_T];
    const Q2 = [X_E_IN - TRIM_T, Z_N_IN + TRIM_T];
    const Q3 = [X_E_IN - TRIM_T, Z_S_WALL - TRIM_T];
    const vWestLen = WEST_INNER_LEN / 2;
    const vNorthLen = NORTH_INNER_LEN / 2;
    addQuad(pos, norm, uvs, idx, [Q0[0], y0, Q0[1]], [Q1[0], y0, Q1[1]], [Q1[0], y1, Q1[1]], [Q0[0], y1, Q0[1]], [1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [Q1[0], y0, Q1[1]], [Q2[0], y0, Q2[1]], [Q2[0], y1, Q2[1]], [Q1[0], y1, Q1[1]], [0, 0, 1], [0.05, 0], [0.05, vNorthLen], [0.95, vNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [Q2[0], y0, Q2[1]], [Q3[0], y0, Q3[1]], [Q3[0], y1, Q3[1]], [Q2[0], y1, Q2[1]], [-1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P0[0], y0, P0[1]], [Q0[0], y0, Q0[1]], [Q1[0], y0, Q1[1]], [P1[0], y0, P1[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [Q1[0], y0, Q1[1]], [Q2[0], y0, Q2[1]], [P2[0], y0, P2[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vNorthLen], [0.1, vNorthLen]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [Q2[0], y0, Q2[1]], [Q3[0], y0, Q3[1]], [P3[0], y0, P3[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P1[0], y1, P1[1]], [Q1[0], y1, Q1[1]], [Q0[0], y1, Q0[1]], [P0[0], y1, P0[1]], [0, 1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P2[0], y1, P2[1]], [Q2[0], y1, Q2[1]], [Q1[0], y1, Q1[1]], [P1[0], y1, P1[1]], [0, 1, 0], [0.1, 0], [0.9, 0], [0.9, vNorthLen], [0.1, vNorthLen]);
    addQuad(pos, norm, uvs, idx, [P3[0], y1, P3[1]], [Q3[0], y1, Q3[1]], [Q2[0], y1, Q2[1]], [P2[0], y1, P2[1]], [0, 1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [P0[0], y0, P0[1]], [P0[0], y1, P0[1]], [P1[0], y1, P1[1]], [-1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [P1[0], y0, P1[1]], [P1[0], y1, P1[1]], [P2[0], y1, P2[1]], [0, 0, -1], [0.05, 0], [0.05, vNorthLen], [0.95, vNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, P3[1]], [P2[0], y0, P2[1]], [P2[0], y1, P2[1]], [P3[0], y1, P3[1]], [1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P0[0], y0, P0[1]], [Q0[0], y0, Q0[1]], [Q0[0], y1, Q0[1]], [P0[0], y1, P0[1]], [0.7071, 0, 0.7071], [0.1, 0.1], [0.9, 0.1], [0.9, 0.9], [0.1, 0.9]);
    addQuad(pos, norm, uvs, idx, [Q3[0], y0, Q3[1]], [P3[0], y0, P3[1]], [P3[0], y1, P3[1]], [Q3[0], y1, Q3[1]], [-0.7071, 0, 0.7071], [0.1, 0.1], [0.9, 0.1], [0.9, 0.9], [0.1, 0.9]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const upperTrimGeo = buildUpperMiteredTrimGeo();
  localGeos.push(upperTrimGeo);
  group.add(new THREE.Mesh(upperTrimGeo, darkGoldTrimMat));
  const buildUpperMiteredApronAndRim = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = CEIL_COUNTER_Y;
    const y1 = CEIL_APRON_Y1;
    const P0 = [X_W_IN, Z_S_WALL];
    const P1 = [X_W_IN, Z_N_IN];
    const P2 = [X_E_IN, Z_N_IN];
    const P3 = [X_E_IN, Z_S_WALL];
    const Q0 = [X_W_PAD_IN, Z_S_WALL];
    const Q1 = [X_W_PAD_IN, Z_N_PAD_IN];
    const Q2 = [X_E_PAD_IN, Z_N_PAD_IN];
    const Q3 = [X_E_PAD_IN, Z_S_WALL];
    const V_W0 = [X_W_WALL, Z_S_WALL];
    const V_W1 = [X_W_WALL, Z_N_WALL];
    const V_W2 = [X_E_WALL, Z_N_WALL];
    const V_W3 = [X_E_WALL, Z_S_WALL];
    const W0 = [X_W_BACK, Z_S_WALL];
    const W1 = [X_W_BACK, Z_N_BACK];
    const W2 = [X_E_BACK, Z_N_BACK];
    const W3 = [X_E_BACK, Z_S_WALL];
    const R0 = [X_W_PAD_OUT, Z_S_WALL];
    const R1 = [X_W_PAD_OUT, Z_N_PAD_OUT];
    const R2 = [X_E_PAD_OUT, Z_N_PAD_OUT];
    const R3 = [X_E_PAD_OUT, Z_S_WALL];
    const vWestLen = WEST_INNER_LEN / 2;
    const vNorthLen = NORTH_INNER_LEN / 2;
    const vOuterWestLen = Math.abs(Z_N_WALL - Z_S_WALL) / 2;
    const vOuterNorthLen = Math.abs(X_E_WALL - X_W_WALL) / 2;
    addQuad(pos, norm, uvs, idx, [P0[0], y0, P0[1]], [P1[0], y0, P1[1]], [P1[0], y1, P1[1]], [P0[0], y1, P0[1]], [1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [P2[0], y0, P2[1]], [P2[0], y1, P2[1]], [P1[0], y1, P1[1]], [0, 0, 1], [0.05, 0], [0.05, vNorthLen], [0.95, vNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [P3[0], y0, P3[1]], [P3[0], y1, P3[1]], [P2[0], y1, P2[1]], [-1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P0[0], y0, P0[1]], [Q0[0], y0, Q0[1]], [Q1[0], y0, Q1[1]], [P1[0], y0, P1[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [Q1[0], y0, Q1[1]], [Q2[0], y0, Q2[1]], [P2[0], y0, P2[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vNorthLen], [0.1, vNorthLen]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [Q2[0], y0, Q2[1]], [Q3[0], y0, Q3[1]], [P3[0], y0, P3[1]], [0, -1, 0], [0.1, 0], [0.9, 0], [0.9, vWestLen], [0.1, vWestLen]);
    addQuad(pos, norm, uvs, idx, [R0[0], y0, R0[1]], [V_W0[0], y0, V_W0[1]], [V_W1[0], y0, V_W1[1]], [R1[0], y0, R1[1]], [0, -1, 0], [0.9, 0], [0.1, 0], [0.1, vOuterWestLen], [0.9, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [R1[0], y0, R1[1]], [V_W1[0], y0, V_W1[1]], [V_W2[0], y0, V_W2[1]], [R2[0], y0, R2[1]], [0, -1, 0], [0.9, 0], [0.1, 0], [0.1, vOuterNorthLen], [0.9, vOuterNorthLen]);
    addQuad(pos, norm, uvs, idx, [R2[0], y0, R2[1]], [V_W2[0], y0, V_W2[1]], [V_W3[0], y0, V_W3[1]], [R3[0], y0, R3[1]], [0, -1, 0], [0.9, 0], [0.1, 0], [0.1, vOuterWestLen], [0.9, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [V_W0[0], y0, V_W0[1]], [W0[0], y0, W0[1]], [W1[0], y0, W1[1]], [V_W1[0], y0, V_W1[1]], [0, -1, 0], [0.1, 0], [0.1, 0], [0.1, vOuterWestLen], [0.1, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [V_W1[0], y0, V_W1[1]], [W1[0], y0, W1[1]], [W2[0], y0, W2[1]], [V_W2[0], y0, V_W2[1]], [0, -1, 0], [0.1, 0], [0.1, 0], [0.1, vOuterNorthLen], [0.1, vOuterNorthLen]);
    addQuad(pos, norm, uvs, idx, [V_W2[0], y0, V_W2[1]], [W2[0], y0, W2[1]], [W3[0], y0, W3[1]], [V_W3[0], y0, V_W3[1]], [0, -1, 0], [0.1, 0], [0.1, 0], [0.1, vOuterWestLen], [0.1, vOuterWestLen]);
    addQuad(pos, norm, uvs, idx, [W0[0], y0, Z_S_WALL], [P0[0], y0, Z_S_WALL], [P0[0], y0, Z_S_WALL - 0.05], [W0[0], y0, Z_S_WALL - 0.05], [0, -1, 0], [0, 0.1], [1.3, 0.1], [1.3, 0.9], [0, 0.9]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, Z_S_WALL], [W3[0], y0, Z_S_WALL], [P3[0], y0, Z_S_WALL - 0.05], [W3[0], y0, Z_S_WALL - 0.05], [0, -1, 0], [0, 0.1], [1.3, 0.1], [1.3, 0.9], [0, 0.9]);
    addQuad(pos, norm, uvs, idx, [W0[0], y0, Z_S_WALL], [P0[0], y0, Z_S_WALL], [P0[0], y1, Z_S_WALL], [W0[0], y1, Z_S_WALL], [0, 0, 1], [0, 0], [1.3, 0], [1.3, 0.9], [0, 0.9]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, Z_S_WALL], [W3[0], y0, Z_S_WALL], [P3[0], y1, Z_S_WALL], [P3[0], y1, Z_S_WALL], [0, 0, 1], [0, 0], [1.3, 0], [1.3, 0.9], [0, 0.9]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const upperApronGeo = buildUpperMiteredApronAndRim();
  localGeos.push(upperApronGeo);
  group.add(new THREE.Mesh(upperApronGeo, darkGoldTrimMat));
  const makeCeilingPanelGeo = (def) => {
    const geo = new THREE.BufferGeometry();
    const y = CEIL_COUNTER_Y - 1e-3;
    const positions = [
      def.x0,
      y,
      def.z0,
      def.x1,
      y,
      def.z0,
      def.x1,
      y,
      def.z1,
      def.x0,
      y,
      def.z1
    ];
    const normals = [
      0,
      -1,
      0,
      0,
      -1,
      0,
      0,
      -1,
      0,
      0,
      -1,
      0
    ];
    let uvs;
    if (def.uvType === "WEST") {
      const v0 = def.z0 === Z_N_IN ? 0 : 3.5;
      const v1 = def.z1 === Z_S_PAD ? 7 : 3.5;
      uvs = [
        0,
        v0,
        1,
        v0,
        1,
        v1,
        0,
        v1
      ];
    } else if (def.uvType === "EAST") {
      const v0 = def.z0 === Z_N_IN ? 0 : 3.5;
      const v1 = def.z1 === Z_S_PAD ? 7 : 3.5;
      uvs = [
        1,
        v0,
        0,
        v0,
        0,
        v1,
        1,
        v1
      ];
    } else if (def.uvType === "NORTH_CENTER") {
      const uSpan = 6;
      uvs = [
        0,
        0,
        uSpan,
        0,
        uSpan,
        1,
        0,
        1
      ];
    } else if (def.uvType === "NW_CORNER") {
      uvs = [
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        1
      ];
    } else {
      uvs = [
        1,
        0,
        0,
        0,
        0,
        1,
        1,
        1
      ];
    }
    const indices = [0, 1, 2, 0, 2, 3];
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    localGeos.push(geo);
    return geo;
  };
  const ceilingPanels = [];
  panelsDef.forEach((pDef, pIdx) => {
    const pGeo = makeCeilingPanelGeo(pDef);
    const pMat = discoMaterials[pIdx % discoMaterials.length] ?? discoMaterials[0];
    if (pMat) {
      const pMesh = new THREE.Mesh(pGeo, pMat);
      pMesh.name = `DelyriaDiscoCeilingPanel_${pIdx + 1}`;
      group.add(pMesh);
      ceilingPanels.push(pMesh);
    }
  });
  const CAB_PROTRUDE_D = RIM_W;
  const CAB_FRONT_Z = Z_S_WALL - CAB_PROTRUDE_D;
  const CAB_PAD_Y0 = TOP_Y + 1e-3;
  const CAB_PAD_Y1 = CEIL_COUNTER_Y - 1e-3;
  const buildVerticalWallCabinetGoldFrameGeo = (outerX0, outerX1, padX0, padX1, isWestWing) => {
    const pos = [], norm = [], uvs = [], idx = [];
    const zBack = Z_S_WALL;
    const zFront = CAB_FRONT_Z;
    const yBtm = TOP_Y;
    const yTop = CEIL_COUNTER_Y;
    const vLen = (yTop - yBtm) / 2;
    const stOuter0 = isWestWing ? outerX0 : padX1;
    const stOuter1 = isWestWing ? padX0 : outerX1;
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [stOuter1, yBtm, zFront],
      [stOuter0, yBtm, zFront],
      [stOuter0, yTop, zFront],
      [stOuter1, yTop, zFront],
      [0, 0, -1],
      [0.05, 0],
      [0.95, 0],
      [0.95, vLen],
      [0.05, vLen]
    );
    const stInner0 = isWestWing ? padX1 : outerX0;
    const stInner1 = isWestWing ? outerX1 : padX0;
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [stInner1, yBtm, zFront],
      [stInner0, yBtm, zFront],
      [stInner0, yTop, zFront],
      [stInner1, yTop, zFront],
      [0, 0, -1],
      [0.05, 0],
      [0.95, 0],
      [0.95, vLen],
      [0.05, vLen]
    );
    if (isWestWing) {
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [outerX1, yBtm, zBack],
        [outerX1, yBtm, zFront],
        [outerX1, yTop, zFront],
        [outerX1, yTop, zBack],
        [1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
    } else {
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [outerX0, yBtm, zFront],
        [outerX0, yBtm, zBack],
        [outerX0, yTop, zBack],
        [outerX0, yTop, zFront],
        [-1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    localGeos.push(geo);
    return geo;
  };
  const makeVerticalWallDiscoPanelGeo = (padX0, padX1) => {
    const geo = new THREE.BufferGeometry();
    const z = CAB_FRONT_Z - 1e-3;
    const positions = [
      padX1,
      CAB_PAD_Y0,
      z,
      // 0: bottom-left
      padX0,
      CAB_PAD_Y0,
      z,
      // 1: bottom-right
      padX0,
      CAB_PAD_Y1,
      z,
      // 2: top-right
      padX1,
      CAB_PAD_Y1,
      z
      // 3: top-left
    ];
    const normals = [
      0,
      0,
      -1,
      0,
      0,
      -1,
      0,
      0,
      -1,
      0,
      0,
      -1
    ];
    const uvs = [
      1,
      0,
      0,
      0,
      0,
      3.25,
      1,
      3.25
    ];
    const indices = [0, 1, 2, 0, 2, 3];
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    localGeos.push(geo);
    return geo;
  };
  const westFrameGeo = buildVerticalWallCabinetGoldFrameGeo(
    X_W_WALL,
    X_W_IN,
    X_W_PAD_OUT,
    X_W_PAD_IN,
    true
  );
  const westFrameMesh = new THREE.Mesh(westFrameGeo, darkGoldTrimMat);
  westFrameMesh.name = "DelyriaDiscoSouthWallCabinet_West";
  group.add(westFrameMesh);
  const westPanelGeo = makeVerticalWallDiscoPanelGeo(X_W_PAD_OUT, X_W_PAD_IN);
  const westPanelMat = discoMaterials[0] ?? discoMaterials[0];
  const westWallMesh = new THREE.Mesh(westPanelGeo, westPanelMat);
  westWallMesh.name = "DelyriaDiscoSouthWallPanel_West";
  group.add(westWallMesh);
  const eastFrameGeo = buildVerticalWallCabinetGoldFrameGeo(
    X_E_IN,
    X_E_WALL,
    X_E_PAD_IN,
    X_E_PAD_OUT,
    false
  );
  const eastFrameMesh = new THREE.Mesh(eastFrameGeo, darkGoldTrimMat);
  eastFrameMesh.name = "DelyriaDiscoSouthWallCabinet_East";
  group.add(eastFrameMesh);
  const eastPanelGeo = makeVerticalWallDiscoPanelGeo(X_E_PAD_IN, X_E_PAD_OUT);
  const eastPanelMat = discoMaterials[1] ?? discoMaterials[0];
  const eastWallMesh = new THREE.Mesh(eastPanelGeo, eastPanelMat);
  eastWallMesh.name = "DelyriaDiscoSouthWallPanel_East";
  group.add(eastWallMesh);
  const buildCornerSquareBox = (xMin, xMax, zMin, zMax, isWestCorner, name) => {
    const boxGroup = new THREE.Group();
    boxGroup.name = name;
    const y0 = TOP_Y;
    const y1 = CEIL_COUNTER_Y;
    const boxH = y1 - y0;
    const RECESSED = 0.01;
    let bodyX0, bodyX1;
    if (isWestCorner) {
      bodyX0 = xMin - 0.05;
      bodyX1 = xMax - RECESSED;
    } else {
      bodyX0 = xMin + RECESSED;
      bodyX1 = xMax + 0.05;
    }
    const bodyZ0 = zMin - 0.05;
    const bodyZ1 = zMax - RECESSED;
    const fullW = bodyX1 - bodyX0;
    const fullD = bodyZ1 - bodyZ0;
    const bodyCX = (bodyX0 + bodyX1) / 2;
    const bodyCZ = (bodyZ0 + bodyZ1) / 2;
    const bodyGeo = new THREE.BoxGeometry(fullW, boxH, fullD);
    localGeos.push(bodyGeo);
    const bodyMesh = new THREE.Mesh(bodyGeo, pebbledLongLeatherMat);
    bodyMesh.position.set(bodyCX, y0 + boxH / 2, bodyCZ);
    boxGroup.add(bodyMesh);
    const stilesGeo = buildCornerPillarStilesGeo(isWestCorner);
    localGeos.push(stilesGeo);
    const stilesMesh = new THREE.Mesh(stilesGeo, darkGoldTrimMat);
    stilesMesh.name = `${name}_VerticalGoldStiles`;
    boxGroup.add(stilesMesh);
    return boxGroup;
  };
  const buildCornerPillarStilesGeo = (isWest) => {
    const pos = [], norm = [], uvs = [], idx = [];
    const yBtm = TOP_Y;
    const yTop = CEIL_COUNTER_Y;
    const vLen = (yTop - yBtm) / 2;
    if (isWest) {
      const stOut_x0 = X_W_WALL;
      const stOut_x1 = X_W_PAD_OUT;
      const zFace = Z_N_IN;
      const zStileFront = zFace;
      const zBack = Z_N_WALL;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [stOut_x0, yBtm, zStileFront],
        [stOut_x1, yBtm, zStileFront],
        [stOut_x1, yTop, zStileFront],
        [stOut_x0, yTop, zStileFront],
        [0, 0, 1],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [stOut_x1, yBtm, zStileFront],
        [stOut_x1, yBtm, zFace],
        [stOut_x1, yTop, zFace],
        [stOut_x1, yTop, zStileFront],
        [1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [stOut_x0, yBtm, zBack],
        [stOut_x0, yBtm, zStileFront],
        [stOut_x0, yTop, zStileFront],
        [stOut_x0, yTop, zBack],
        [-1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      const stEastNorth_z0 = Z_N_WALL;
      const stEastNorth_z1 = Z_N_PAD_OUT;
      const xFaceEast = X_W_IN;
      const xStileFrontEast = xFaceEast;
      const xBackWest = X_W_WALL;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xStileFrontEast, yBtm, stEastNorth_z1],
        [xStileFrontEast, yBtm, stEastNorth_z0],
        [xStileFrontEast, yTop, stEastNorth_z0],
        [xStileFrontEast, yTop, stEastNorth_z1],
        [1, 0, 0],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xFaceEast, yBtm, stEastNorth_z1],
        [xStileFrontEast, yBtm, stEastNorth_z1],
        [xStileFrontEast, yTop, stEastNorth_z1],
        [xFaceEast, yTop, stEastNorth_z1],
        [0, 0, 1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xBackWest, yBtm, stEastNorth_z0],
        [xStileFrontEast, yBtm, stEastNorth_z0],
        [xStileFrontEast, yTop, stEastNorth_z0],
        [xBackWest, yTop, stEastNorth_z0],
        [0, 0, -1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      const cornerX_innerPocket = X_W_PAD_IN;
      const cornerX_apex = xStileFrontEast;
      const cornerX_panelEdge = X_W_IN;
      const cornerZ_innerPocket = Z_N_PAD_IN;
      const cornerZ_apex = zStileFront;
      const cornerZ_panelEdge = Z_N_IN;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_innerPocket, yBtm, cornerZ_panelEdge],
        [cornerX_innerPocket, yBtm, cornerZ_apex],
        [cornerX_innerPocket, yTop, cornerZ_apex],
        [cornerX_innerPocket, yTop, cornerZ_panelEdge],
        [-1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_innerPocket, yBtm, cornerZ_apex],
        [cornerX_apex, yBtm, cornerZ_apex],
        [cornerX_apex, yTop, cornerZ_apex],
        [cornerX_innerPocket, yTop, cornerZ_apex],
        [0, 0, 1],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_apex, yBtm, cornerZ_apex],
        [cornerX_apex, yBtm, cornerZ_innerPocket],
        [cornerX_apex, yTop, cornerZ_innerPocket],
        [cornerX_apex, yTop, cornerZ_apex],
        [1, 0, 0],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_apex, yBtm, cornerZ_innerPocket],
        [cornerX_panelEdge, yBtm, cornerZ_innerPocket],
        [cornerX_panelEdge, yTop, cornerZ_innerPocket],
        [cornerX_apex, yTop, cornerZ_innerPocket],
        [0, 0, -1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_panelEdge, yBtm, cornerZ_panelEdge],
        [cornerX_innerPocket, yBtm, cornerZ_panelEdge],
        [cornerX_innerPocket, yTop, cornerZ_panelEdge],
        [cornerX_panelEdge, yTop, cornerZ_panelEdge],
        [0, 0, -1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_panelEdge, yBtm, cornerZ_innerPocket],
        [cornerX_panelEdge, yBtm, cornerZ_panelEdge],
        [cornerX_panelEdge, yTop, cornerZ_panelEdge],
        [cornerX_panelEdge, yTop, cornerZ_innerPocket],
        [-1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
    } else {
      const stOut_x0 = X_E_PAD_OUT;
      const stOut_x1 = X_E_WALL;
      const zFace = Z_N_IN;
      const zStileFront = zFace;
      const zBack = Z_N_WALL;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [stOut_x0, yBtm, zStileFront],
        [stOut_x1, yBtm, zStileFront],
        [stOut_x1, yTop, zStileFront],
        [stOut_x0, yTop, zStileFront],
        [0, 0, 1],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [stOut_x0, yBtm, zFace],
        [stOut_x0, yBtm, zStileFront],
        [stOut_x0, yTop, zStileFront],
        [stOut_x0, yTop, zFace],
        [-1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [stOut_x1, yBtm, zStileFront],
        [stOut_x1, yBtm, zBack],
        [stOut_x1, yTop, zBack],
        [stOut_x1, yTop, zStileFront],
        [1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      const stWestNorth_z0 = Z_N_WALL;
      const stWestNorth_z1 = Z_N_PAD_OUT;
      const xFaceWest = X_E_IN;
      const xStileFrontWest = xFaceWest;
      const xBackEast = X_E_WALL;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xStileFrontWest, yBtm, stWestNorth_z0],
        [xStileFrontWest, yBtm, stWestNorth_z1],
        [xStileFrontWest, yTop, stWestNorth_z1],
        [xStileFrontWest, yTop, stWestNorth_z0],
        [-1, 0, 0],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xStileFrontWest, yBtm, stWestNorth_z1],
        [xFaceWest, yBtm, stWestNorth_z1],
        [xFaceWest, yTop, stWestNorth_z1],
        [xStileFrontWest, yTop, stWestNorth_z1],
        [0, 0, 1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xStileFrontWest, yBtm, stWestNorth_z0],
        [xBackEast, yBtm, stWestNorth_z0],
        [xBackEast, yTop, stWestNorth_z0],
        [xStileFrontWest, yTop, stWestNorth_z0],
        [0, 0, -1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      const cornerX_innerPocket = X_E_PAD_IN;
      const cornerX_apex = xStileFrontWest;
      const cornerX_panelEdge = X_E_IN;
      const cornerZ_innerPocket = Z_N_PAD_IN;
      const cornerZ_apex = zStileFront;
      const cornerZ_panelEdge = Z_N_IN;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_innerPocket, yBtm, cornerZ_apex],
        [cornerX_innerPocket, yBtm, cornerZ_panelEdge],
        [cornerX_innerPocket, yTop, cornerZ_panelEdge],
        [cornerX_innerPocket, yTop, cornerZ_apex],
        [1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_apex, yBtm, cornerZ_apex],
        [cornerX_innerPocket, yBtm, cornerZ_apex],
        [cornerX_innerPocket, yTop, cornerZ_apex],
        [cornerX_apex, yTop, cornerZ_apex],
        [0, 0, 1],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_apex, yBtm, cornerZ_innerPocket],
        [cornerX_apex, yBtm, cornerZ_apex],
        [cornerX_apex, yTop, cornerZ_apex],
        [cornerX_apex, yTop, cornerZ_innerPocket],
        [-1, 0, 0],
        [0.05, 0],
        [0.95, 0],
        [0.95, vLen],
        [0.05, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_panelEdge, yBtm, cornerZ_innerPocket],
        [cornerX_apex, yBtm, cornerZ_innerPocket],
        [cornerX_apex, yTop, cornerZ_innerPocket],
        [cornerX_panelEdge, yTop, cornerZ_innerPocket],
        [0, 0, -1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_innerPocket, yBtm, cornerZ_panelEdge],
        [cornerX_panelEdge, yBtm, cornerZ_panelEdge],
        [cornerX_panelEdge, yTop, cornerZ_panelEdge],
        [cornerX_innerPocket, yTop, cornerZ_panelEdge],
        [0, 0, -1],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [cornerX_panelEdge, yBtm, cornerZ_panelEdge],
        [cornerX_panelEdge, yBtm, cornerZ_innerPocket],
        [cornerX_panelEdge, yTop, cornerZ_innerPocket],
        [cornerX_panelEdge, yTop, cornerZ_panelEdge],
        [1, 0, 0],
        [0.1, 0],
        [0.9, 0],
        [0.9, vLen],
        [0.1, vLen]
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const nwCornerBox = buildCornerSquareBox(
    X_W_WALL,
    X_W_IN,
    Z_N_WALL,
    Z_N_IN,
    true,
    "DelyriaDiscoNWCornerSquareBox"
  );
  group.add(nwCornerBox);
  const neCornerBox = buildCornerSquareBox(
    X_E_IN,
    X_E_WALL,
    Z_N_WALL,
    Z_N_IN,
    false,
    "DelyriaDiscoNECornerSquareBox"
  );
  group.add(neCornerBox);
  const makeCornerPanelMesh = (orientation, name) => {
    const pos = [], norm = [], uvs = [], idx = [];
    const yBtm = CAB_PAD_Y0;
    const yTop = CAB_PAD_Y1;
    const vSpan = 3.25;
    const OFFSET = 3e-3;
    if (orientation === "NW_SOUTH") {
      const x0 = X_W_PAD_OUT;
      const x1 = X_W_PAD_IN;
      const zSouth = Z_N_IN + OFFSET;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [x0, yBtm, zSouth],
        [x1, yBtm, zSouth],
        [x1, yTop, zSouth],
        [x0, yTop, zSouth],
        [0, 0, 1],
        [0, 0],
        [1, 0],
        [1, vSpan],
        [0, vSpan]
      );
    } else if (orientation === "NW_EAST") {
      const xEast = X_W_IN + OFFSET;
      const z0 = Z_N_PAD_OUT;
      const z1 = Z_N_PAD_IN;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xEast, yBtm, z1],
        [xEast, yBtm, z0],
        [xEast, yTop, z0],
        [xEast, yTop, z1],
        [1, 0, 0],
        [0, 0],
        [1, 0],
        [1, vSpan],
        [0, vSpan]
      );
    } else if (orientation === "NE_SOUTH") {
      const x0 = X_E_PAD_IN;
      const x1 = X_E_PAD_OUT;
      const zSouth = Z_N_IN + OFFSET;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [x0, yBtm, zSouth],
        [x1, yBtm, zSouth],
        [x1, yTop, zSouth],
        [x0, yTop, zSouth],
        [0, 0, 1],
        [0, 0],
        [1, 0],
        [1, vSpan],
        [0, vSpan]
      );
    } else {
      const xWest = X_E_IN - OFFSET;
      const z0 = Z_N_PAD_OUT;
      const z1 = Z_N_PAD_IN;
      addQuad(
        pos,
        norm,
        uvs,
        idx,
        [xWest, yBtm, z0],
        [xWest, yBtm, z1],
        [xWest, yTop, z1],
        [xWest, yTop, z0],
        [-1, 0, 0],
        [1, 0],
        [0, 0],
        [0, vSpan],
        [1, vSpan]
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    localGeos.push(geo);
    const mMat = discoMaterials[0] ?? discoMaterials[0];
    const m = new THREE.Mesh(geo, mMat);
    m.name = name;
    m.renderOrder = 2;
    return m;
  };
  const nwCornerSouthMesh = makeCornerPanelMesh("NW_SOUTH", "DelyriaDiscoNWCorner_VerticalPanel_South");
  group.add(nwCornerSouthMesh);
  const nwCornerEastMesh = makeCornerPanelMesh("NW_EAST", "DelyriaDiscoNWCorner_VerticalPanel_East");
  group.add(nwCornerEastMesh);
  const neCornerSouthMesh = makeCornerPanelMesh("NE_SOUTH", "DelyriaDiscoNECorner_VerticalPanel_South");
  group.add(neCornerSouthMesh);
  const neCornerWestMesh = makeCornerPanelMesh("NE_WEST", "DelyriaDiscoNECorner_VerticalPanel_West");
  group.add(neCornerWestMesh);
  const chaseCircuit = [
    floorPanels[0],
    // 1. Floor West South
    floorPanels[1],
    // 2. Floor West North
    nwCornerSouthMesh,
    // 3. NW Column South Face
    nwCornerEastMesh,
    // 4. NW Column East Face (facing North counter)
    floorPanels[2],
    // 5. Floor North Center (Continuous disco lights across the North!)
    neCornerWestMesh,
    // 6. NE Column West Face (facing North counter)
    neCornerSouthMesh,
    // 7. NE Column South Face
    floorPanels[3],
    // 8. Floor East North
    floorPanels[4],
    // 9. Floor East South
    eastWallMesh,
    // 10. UP East South Wall Cabinet
    ceilingPanels[4],
    // 11. Ceiling East South
    ceilingPanels[3],
    // 12. Ceiling East North
    ceilingPanels[2],
    // 13. Ceiling North Center
    ceilingPanels[1],
    // 14. Ceiling West North
    ceilingPanels[0],
    // 15. Ceiling West South
    westWallMesh
    // 16. DOWN West South Wall Cabinet -> loops to Floor West South!
  ];
  const buildMiteredBaseboardGeo = () => {
    const pos = [], norm = [], uvs = [], idx = [];
    const y0 = FLOOR_Y;
    const y1 = BASEBOARD_Y1;
    const P0 = [X_W_IN, Z_S_WALL];
    const P1 = [X_W_IN, Z_N_IN];
    const P2 = [X_E_IN, Z_N_IN];
    const P3 = [X_E_IN, Z_S_WALL];
    const Q0 = [X_W_IN + TRIM_T, Z_S_WALL - TRIM_T];
    const Q1 = [X_W_IN + TRIM_T, Z_N_IN + TRIM_T];
    const Q2 = [X_E_IN - TRIM_T, Z_N_IN + TRIM_T];
    const Q3 = [X_E_IN - TRIM_T, Z_S_WALL - TRIM_T];
    const vWestLen = WEST_INNER_LEN / 2;
    const vNorthLen = NORTH_INNER_LEN / 2;
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [Q0[0], y0, Q0[1]],
      [Q1[0], y0, Q1[1]],
      [Q1[0], y1, Q1[1]],
      [Q0[0], y1, Q0[1]],
      [1, 0, 0],
      [0.05, 0],
      [0.05, vWestLen],
      [0.95, vWestLen],
      [0.95, 0]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [Q1[0], y0, Q1[1]],
      [Q2[0], y0, Q2[1]],
      [Q2[0], y1, Q2[1]],
      [Q1[0], y1, Q1[1]],
      [0, 0, 1],
      [0.05, 0],
      [0.05, vNorthLen],
      [0.95, vNorthLen],
      [0.95, 0]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [Q2[0], y0, Q2[1]],
      [Q3[0], y0, Q3[1]],
      [Q3[0], y1, Q3[1]],
      [Q2[0], y1, Q2[1]],
      [-1, 0, 0],
      [0.05, 0],
      [0.05, vWestLen],
      [0.95, vWestLen],
      [0.95, 0]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [P0[0], y1, P0[1]],
      [P1[0], y1, P1[1]],
      [Q1[0], y1, Q1[1]],
      [Q0[0], y1, Q0[1]],
      [0, 1, 0],
      [0.1, 0],
      [0.1, vWestLen],
      [0.9, vWestLen],
      [0.9, 0]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [P1[0], y1, P1[1]],
      [P2[0], y1, P2[1]],
      [Q2[0], y1, Q2[1]],
      [Q1[0], y1, Q1[1]],
      [0, 1, 0],
      [0.1, 0],
      [0.1, vNorthLen],
      [0.9, vNorthLen],
      [0.9, 0]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [P2[0], y1, P2[1]],
      [P3[0], y1, P3[1]],
      [Q3[0], y1, Q3[1]],
      [Q2[0], y1, Q2[1]],
      [0, 1, 0],
      [0.1, 0],
      [0.1, vWestLen],
      [0.9, vWestLen],
      [0.9, 0]
    );
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [P0[0], y0, P0[1]], [Q0[0], y0, Q0[1]], [Q1[0], y0, Q1[1]], [0, -1, 0], [0.1, 0], [0.1, vWestLen], [0.9, vWestLen], [0.9, 0]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [P1[0], y0, P1[1]], [Q1[0], y0, Q1[1]], [Q2[0], y0, Q2[1]], [0, -1, 0], [0.1, 0], [0.1, vNorthLen], [0.9, vNorthLen], [0.9, 0]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, P3[1]], [P2[0], y0, P2[1]], [Q2[0], y0, Q2[1]], [Q3[0], y0, Q3[1]], [0, -1, 0], [0.1, 0], [0.1, vWestLen], [0.9, vWestLen], [0.9, 0]);
    addQuad(pos, norm, uvs, idx, [P1[0], y0, P1[1]], [P0[0], y0, P0[1]], [P0[0], y1, P0[1]], [P1[0], y1, P1[1]], [-1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P2[0], y0, P2[1]], [P1[0], y0, P1[1]], [P1[0], y1, P1[1]], [P2[0], y1, P2[1]], [0, 0, -1], [0.05, 0], [0.05, vNorthLen], [0.95, vNorthLen], [0.95, 0]);
    addQuad(pos, norm, uvs, idx, [P3[0], y0, P3[1]], [P2[0], y0, P2[1]], [P2[0], y1, P2[1]], [P3[0], y1, P3[1]], [1, 0, 0], [0.05, 0], [0.05, vWestLen], [0.95, vWestLen], [0.95, 0]);
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [P0[0], y0, P0[1]],
      [Q0[0], y0, Q0[1]],
      [Q0[0], y1, Q0[1]],
      [P0[0], y1, P0[1]],
      [0.7071, 0, 0.7071],
      [0.1, 0.1],
      [0.9, 0.1],
      [0.9, 0.9],
      [0.1, 0.9]
    );
    addQuad(
      pos,
      norm,
      uvs,
      idx,
      [Q3[0], y0, Q3[1]],
      [P3[0], y0, P3[1]],
      [P3[0], y1, P3[1]],
      [Q3[0], y1, Q3[1]],
      [-0.7071, 0, 0.7071],
      [0.1, 0.1],
      [0.9, 0.1],
      [0.9, 0.9],
      [0.1, 0.9]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
  };
  const baseboardGeo = buildMiteredBaseboardGeo();
  localGeos.push(baseboardGeo);
  group.add(new THREE.Mesh(baseboardGeo, darkGoldTrimMat));
  const TL_TEX_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/tl.png";
  const TC_TEX_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/tc.png";
  const TR_TEX_URL = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/delyria-delights/textures/tr.png";
  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin("anonymous");
  const singleCashierH = 1.45;
  const cashierPlaneGeo = new THREE.PlaneGeometry(singleCashierH, singleCashierH);
  localGeos.push(cashierPlaneGeo);
  const loadTrueAlphaCashier = (url, meshes) => {
    const tex = texLoader.load(url, (loadedTex) => {
      const img = loadedTex.image;
      if (img && img.width && img.height) {
        const aspect = img.width / img.height;
        meshes.forEach((m) => {
          m.scale.x = aspect;
        });
      }
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    return { tex, mat };
  };
  const tripleBasePos = new THREE.Vector3(-68, TOP_Y + singleCashierH / 2 - 5e-3, -79.95);
  const tripleCashierGroup = new THREE.Group();
  tripleCashierGroup.name = "DelyriaDelightsTripleCashier";
  tripleCashierGroup.position.copy(tripleBasePos);
  tripleCashierGroup.visible = false;
  group.add(tripleCashierGroup);
  const tripleLeftMesh = new THREE.Mesh(cashierPlaneGeo);
  tripleLeftMesh.name = "DelyriaTripleCashier_Left";
  tripleLeftMesh.position.set(-0.9, 0, -4e-3);
  const tripleCenterMesh = new THREE.Mesh(cashierPlaneGeo);
  tripleCenterMesh.name = "DelyriaTripleCashier_Center";
  tripleCenterMesh.position.set(0, 0, 0);
  const tripleRightMesh = new THREE.Mesh(cashierPlaneGeo);
  tripleRightMesh.name = "DelyriaTripleCashier_Right";
  tripleRightMesh.position.set(0.9, 0, -4e-3);
  tripleCashierGroup.add(tripleLeftMesh, tripleCenterMesh, tripleRightMesh);
  const singleCashierSpecs = [
    {
      name: "DelyriaSingleCashier_West",
      url: TL_TEX_URL,
      tripleMesh: tripleLeftMesh,
      basePos: new THREE.Vector3(-72.95, TOP_Y + singleCashierH / 2 - 5e-3, -74.425),
      rotY: Math.PI / 2,
      isNorth: false
    },
    {
      name: "DelyriaSingleCashier_North",
      url: TC_TEX_URL,
      tripleMesh: tripleCenterMesh,
      basePos: new THREE.Vector3(-68, TOP_Y + singleCashierH / 2 - 5e-3, -79.95),
      rotY: 0,
      isNorth: true
    },
    {
      name: "DelyriaSingleCashier_East",
      url: TR_TEX_URL,
      tripleMesh: tripleRightMesh,
      basePos: new THREE.Vector3(-63.05, TOP_Y + singleCashierH / 2 - 5e-3, -74.425),
      rotY: -Math.PI / 2,
      isNorth: false
    }
  ];
  const singleCashierEntries = singleCashierSpecs.map((spec) => {
    const singleMesh = new THREE.Mesh(cashierPlaneGeo);
    singleMesh.name = spec.name;
    singleMesh.position.copy(spec.basePos);
    singleMesh.rotation.y = spec.rotY;
    singleMesh.visible = true;
    group.add(singleMesh);
    const { tex, mat } = loadTrueAlphaCashier(spec.url, [singleMesh, spec.tripleMesh]);
    singleMesh.material = mat;
    spec.tripleMesh.material = mat;
    return {
      mesh: singleMesh,
      tripleMesh: spec.tripleMesh,
      mat,
      tex,
      basePos: spec.basePos,
      rotY: spec.rotY,
      isNorth: spec.isNorth
    };
  });
  const singleNorthEntry = singleCashierEntries.find((e) => e.isNorth);
  let discoPulseTimer = 0;
  let discoStep = 0;
  let glitchMode = "normal";
  let glitchTimer = 0;
  const GLITCH_DURATION = 0.85;
  const setTripleTint = (hex) => {
    singleCashierEntries.forEach((entry) => {
      entry.mat.color.setHex(hex);
    });
  };
  const setGlitchIdleNormal = () => {
    glitchMode = "normal";
    glitchTimer = 0;
    tripleCashierGroup.visible = false;
    tripleCashierGroup.position.copy(tripleBasePos);
    setTripleTint(16777215);
    singleCashierEntries.forEach((entry) => {
      entry.mesh.visible = true;
      entry.mesh.position.copy(entry.basePos);
    });
  };
  const updateCashierGlitch = (delta, isMalfunctioning) => {
    if (isMalfunctioning && (glitchMode === "normal" || glitchMode === "exiting")) {
      glitchMode = "entering";
      glitchTimer = 0;
    } else if (!isMalfunctioning && (glitchMode === "active" || glitchMode === "entering")) {
      glitchMode = "exiting";
      glitchTimer = 0;
    }
    if (glitchMode === "normal") {
      tripleCashierGroup.visible = false;
      singleNorthEntry.mesh.visible = true;
      return;
    }
    if (glitchMode === "active") {
      tripleCashierGroup.visible = true;
      tripleCashierGroup.position.copy(tripleBasePos);
      setTripleTint(16777215);
      singleNorthEntry.mesh.visible = false;
      return;
    }
    glitchTimer += delta;
    const progress = Math.min(1, glitchTimer / GLITCH_DURATION);
    const t = glitchTimer;
    if (glitchMode === "entering") {
      const wave = Math.sin(t * 58) + Math.cos(t * 97) * 0.6;
      const showTriple = wave > 1 - progress * 2.2;
      tripleCashierGroup.visible = showTriple;
      singleNorthEntry.mesh.visible = !showTriple;
      if (showTriple) {
        const jx = Math.sin(t * 113) * 0.035 * (1 - progress);
        const jy = Math.cos(t * 89) * 0.02 * (1 - progress);
        tripleCashierGroup.position.set(tripleBasePos.x + jx, tripleBasePos.y + jy, tripleBasePos.z);
        const flash = Math.sin(t * 73);
        if (flash > 0.7) setTripleTint(6809849);
        else if (flash < -0.7) setTripleTint(16020150);
        else setTripleTint(16777215);
      } else {
        tripleCashierGroup.position.copy(tripleBasePos);
        setTripleTint(16777215);
      }
      if (progress >= 1) {
        glitchMode = "active";
        tripleCashierGroup.visible = true;
        tripleCashierGroup.position.copy(tripleBasePos);
        setTripleTint(16777215);
        singleNorthEntry.mesh.visible = false;
      }
    } else if (glitchMode === "exiting") {
      const wave = Math.sin(t * 63) + Math.cos(t * 103) * 0.6;
      const showTriple = wave > progress * 2.2 - 1;
      tripleCashierGroup.visible = showTriple;
      singleNorthEntry.mesh.visible = !showTriple;
      if (showTriple) {
        const jx = Math.sin(t * 121) * 0.035 * progress;
        const jy = Math.cos(t * 95) * 0.02 * progress;
        tripleCashierGroup.position.set(tripleBasePos.x + jx, tripleBasePos.y + jy, tripleBasePos.z);
        const flash = Math.sin(t * 79);
        if (flash > 0.68) setTripleTint(6809849);
        else if (flash < -0.68) setTripleTint(16020150);
        else setTripleTint(16777215);
      } else {
        tripleCashierGroup.position.copy(tripleBasePos);
        setTripleTint(16777215);
      }
      if (progress >= 1) {
        setGlitchIdleNormal();
      }
    }
  };
  const updateDiscoLights = (delta) => {
    discoPulseTimer += delta;
    if (discoPulseTimer >= 0.48) {
      discoPulseTimer = 0;
      discoStep = (discoStep + 1) % chaseCircuit.length;
      for (let i = 0; i < chaseCircuit.length; i++) {
        const panel = chaseCircuit[i];
        const matIdx = (i - discoStep + chaseCircuit.length * 10) % discoMaterials.length;
        const mat = discoMaterials[matIdx];
        if (panel && mat) {
          panel.material = mat;
        }
      }
    }
  };
  const update = (delta, isMalfunctioning = true) => {
    updateCashierGlitch(delta, isMalfunctioning);
    if (isMalfunctioning) {
      deskStarsTex.offset.x = deskStarsTex.offset.x + 0.01 * delta;
      updateDiscoLights(delta);
    }
  };
  const checkCollision = (candidatePos, playerRadius) => {
    if (candidatePos.y > 2.5) return false;
    const r = playerRadius;
    const px = candidatePos.x;
    const pz = candidatePos.z;
    if (px >= X_W_WALL - r && px <= X_W_IN + r && pz >= Z_N_WALL - r && pz <= Z_S_WALL + r) {
      return true;
    }
    if (px >= X_E_IN - r && px <= X_E_WALL + r && pz >= Z_N_WALL - r && pz <= Z_S_WALL + r) {
      return true;
    }
    if (px >= X_W_WALL - r && px <= X_E_WALL + r && pz >= Z_N_WALL - r && pz <= Z_N_IN + r) {
      return true;
    }
    return false;
  };
  const dispose = () => {
    group.removeFromParent();
    localGeos.forEach((g) => g.dispose());
    deskStarsTex.dispose();
    deskStarsMat.dispose();
    discoTextures.forEach((t) => t.dispose());
    discoMaterials.forEach((m) => m.dispose());
    singleCashierEntries.forEach((entry) => {
      entry.tex.dispose();
      entry.mat.dispose();
    });
  };
  return {
    group,
    checkCollision,
    update,
    updateDiscoLights,
    resetCashiers: setGlitchIdleNormal,
    dispose
  };
}

// circularElevator.ts
export function createCircularElevator({ THREE, registerProceduralCanvas, DOOR_LEAF_H, THETA_WEST, LEAF_ARC, DOOR_BOTTOM_AIR_GAP, lightGoldTrimMat, HALF_DOOR_ARC, DOOR_ARC_ANGLE, R_CAB_GLASS, R_LANDING, texturedBlackBasicMat, createMiteredPictureFrameGeometry, CALL_BTN_IDLE_GOLD, R_BASE_RING, BASE_RING_TUBE, CALL_BTN_ACTIVE_GREEN }, textureLoader, optionsOrFloorTex) {
  const options = optionsOrFloorTex instanceof THREE.Texture ? { finishes: { floorTexture: optionsOrFloorTex } } : optionsOrFloorTex || {};
  const elevatorGroup = new THREE.Group();
  elevatorGroup.name = "CircularArtDecoElevator";
  const ELEV_CX = -25;
  const ELEV_CZ = 30;
  elevatorGroup.position.set(ELEV_CX, 0, ELEV_CZ);
  const BASE_STEP_H = 0.06;
  const TRAVEL_DIST = 6;
  const FLOOR_1_Y = BASE_STEP_H;
  const FLOOR_2_Y = TRAVEL_DIST + BASE_STEP_H;
  const R_OUTER = 1.5;
  const R_INNER = 1.45;
  const R_CAB = 1.4;
  const cabMandalaCeilTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/elevator-ceiling.png";
  const cabMandalaCeilTex = textureLoader.load(cabMandalaCeilTexUrl);
  cabMandalaCeilTex.colorSpace = THREE.SRGBColorSpace;
  cabMandalaCeilTex.wrapS = THREE.ClampToEdgeWrapping;
  cabMandalaCeilTex.wrapT = THREE.ClampToEdgeWrapping;
  cabMandalaCeilTex.generateMipmaps = true;
  cabMandalaCeilTex.minFilter = THREE.LinearMipmapLinearFilter;
  cabMandalaCeilTex.magFilter = THREE.LinearFilter;
  cabMandalaCeilTex.anisotropy = 16;
  const sunburstCeilingMat = new THREE.MeshBasicMaterial({
    map: cabMandalaCeilTex,
    side: THREE.FrontSide,
    fog: false
  });
  const shaftWallTex = options.finishes?.shaftWallTexture || (() => {
    const tex = textureLoader.load(
      "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vinyl-waveform-wall.png"
    );
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  })();
  const shaftWallMat = options.finishes?.shaftWallMaterial || new THREE.MeshBasicMaterial({
    map: shaftWallTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const shaftGlassMat = new THREE.MeshPhysicalMaterial({
    color: "#f8fafc",
    opacity: 0.22,
    transparent: true,
    roughness: 0.05,
    metalness: 0.1,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const darkParquetTex = options.finishes?.floorTexture || textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/black-parquet.png"
  );
  darkParquetTex.wrapS = THREE.RepeatWrapping;
  darkParquetTex.wrapT = THREE.RepeatWrapping;
  darkParquetTex.colorSpace = THREE.SRGBColorSpace;
  const circularParquetMat = options.finishes?.floorMaterial || new THREE.MeshBasicMaterial({
    map: darkParquetTex,
    side: THREE.FrontSide,
    fog: false
  });
  const vintageVinylFloorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/elevator-floor.png";
  const vintageVinylFloorTex = textureLoader.load(vintageVinylFloorTexUrl);
  vintageVinylFloorTex.colorSpace = THREE.SRGBColorSpace;
  vintageVinylFloorTex.wrapS = THREE.ClampToEdgeWrapping;
  vintageVinylFloorTex.wrapT = THREE.ClampToEdgeWrapping;
  vintageVinylFloorTex.generateMipmaps = true;
  vintageVinylFloorTex.minFilter = THREE.LinearMipmapLinearFilter;
  vintageVinylFloorTex.magFilter = THREE.LinearFilter;
  vintageVinylFloorTex.anisotropy = 16;
  const mandalaFloorMat = new THREE.MeshBasicMaterial({
    map: vintageVinylFloorTex,
    side: THREE.FrontSide,
    depthWrite: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    fog: false
  });
  const createArtDecoButtonMat = (numStr, isLit) => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      const cx = 256;
      const cy = 256;
      const r = 246;
      const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, r);
      if (isLit) {
        bg.addColorStop(0, "#2a1e0b");
        bg.addColorStop(0.5, "#1f1506");
        bg.addColorStop(0.85, "#140c03");
        bg.addColorStop(1, "#080401");
      } else {
        bg.addColorStop(0, "#181410");
        bg.addColorStop(0.5, "#120e0a");
        bg.addColorStop(0.85, "#0c0805");
        bg.addColorStop(1, "#050302");
      }
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isLit ? "#fef08a" : "#b88232";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = isLit ? "rgba(254, 240, 138, 0.85)" : "rgba(202, 138, 4, 0.50)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 26, 0, Math.PI * 2);
      ctx.stroke();
      for (let t = 0; t < 12; t++) {
        const ang = t / 12 * Math.PI * 2;
        ctx.strokeStyle = isLit ? "#fde047" : "#855b24";
        ctx.lineWidth = t % 3 === 0 ? 5 : 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * (r - 42), cy + Math.sin(ang) * (r - 42));
        ctx.lineTo(cx + Math.cos(ang) * (r - 26), cy + Math.sin(ang) * (r - 26));
        ctx.stroke();
      }
      ctx.shadowColor = isLit ? "rgba(254, 240, 138, 0.9)" : "rgba(0, 0, 0, 0.9)";
      ctx.shadowBlur = isLit ? 22 : 8;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 4;
      const numGrad = ctx.createLinearGradient(0, cy - 110, 0, cy + 50);
      if (isLit) {
        numGrad.addColorStop(0, "#ffffff");
        numGrad.addColorStop(0.3, "#fffbeb");
        numGrad.addColorStop(0.7, "#fde68a");
        numGrad.addColorStop(1, "#f59e0b");
      } else {
        numGrad.addColorStop(0, "#fde68a");
        numGrad.addColorStop(0.5, "#d4af37");
        numGrad.addColorStop(1, "#855b24");
      }
      ctx.fillStyle = numGrad;
      ctx.font = "900 190px 'Cinzel', 'Times New Roman', serif, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(numStr, cx, cy + 14);
      if (isLit) {
        ctx.fillStyle = "#22c55e";
        ctx.shadowColor = "#4ade80";
        ctx.shadowBlur = 12;
      } else {
        ctx.fillStyle = "#451a03";
        ctx.shadowColor = "transparent";
      }
      ctx.beginPath();
      ctx.arc(cx, cy - 148, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: false });
  };
  const btnMat1On = createArtDecoButtonMat("1", true);
  const btnMat1Off = createArtDecoButtonMat("1", false);
  const btnMat2On = createArtDecoButtonMat("2", true);
  const btnMat2Off = createArtDecoButtonMat("2", false);
  function createSubliminalStudioSignTexture(floorNum) {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 560;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 1024, 560);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#0c0a08";
      ctx.fillRect(0, 0, 1024, 560);
      ctx.fillStyle = "#c6923b";
      ctx.font = "bold 44px 'Cinzel', serif, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const headerText = floorNum === 1 ? "&#9650;  UPPER LEVEL  &#9650;" : "&#9660;  LOWER LEVEL  &#9660;";
      ctx.fillText(headerText, 512, 100);
      const line1Text = floorNum === 1 ? "SUBLIMINAL" : "VINTAGE";
      const line2Text = floorNum === 1 ? "SOUNDS" : "VINYLS";
      const textGrad = ctx.createLinearGradient(0, 160, 0, 480);
      textGrad.addColorStop(0, "#e5c158");
      textGrad.addColorStop(0.35, "#c6923b");
      textGrad.addColorStop(0.7, "#855b24");
      textGrad.addColorStop(1, "#3d2812");
      ctx.fillStyle = textGrad;
      ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 6;
      const fontSize = floorNum === 1 ? 125 : 128;
      ctx.font = `900 ${fontSize}px 'Cinzel', 'Times New Roman', Georgia, serif`;
      ctx.fillText(line1Text, 512, 245);
      ctx.fillText(line2Text, 512, 395);
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#1c1007";
      ctx.lineWidth = 4;
      ctx.strokeText(line1Text, 512, 245);
      ctx.strokeText(line2Text, 512, 395);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    registerProceduralCanvas(
      floorNum === 1 ? "musicStore" : "recordingStudio",
      `circular-elev-sign-f${floorNum}`,
      floorNum === 1 ? "Subliminal Sounds Elevator Sign" : "Vintage Vinyls Elevator Sign",
      canvas
    );
    return tex;
  }
  function createCallButtonFaceTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 260;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 1024, 260);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#0c0a08";
      ctx.fillRect(0, 0, 1024, 260);
      const makeGoldGrad = (y0, y1) => {
        const g = ctx.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, "#e5c158");
        g.addColorStop(0.35, "#c6923b");
        g.addColorStop(0.7, "#855b24");
        g.addColorStop(1, "#3d2812");
        return g;
      };
      const cy = 130;
      const starGrad = makeGoldGrad(cy - 48, cy + 48);
      const drawStar = (cx, cy2, r) => {
        ctx.save();
        ctx.fillStyle = starGrad;
        ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 4;
        ctx.beginPath();
        let rot = -Math.PI / 2;
        const step = Math.PI / 5;
        ctx.moveTo(cx, cy2 - r);
        for (let i = 0; i < 5; i++) {
          ctx.lineTo(cx + Math.cos(rot) * r, cy2 + Math.sin(rot) * r);
          rot += step;
          ctx.lineTo(cx + Math.cos(rot) * (r * 0.42), cy2 + Math.sin(rot) * (r * 0.42));
          rot += step;
        }
        ctx.closePath();
        ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "#1c1007";
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.restore();
      };
      drawStar(200, cy, 46);
      drawStar(824, cy, 46);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    return tex;
  }
  const callBtnFaceTex = createCallButtonFaceTexture();
  function applyCurvedHorizontalTrimUvs(geo) {
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        const origU = uv.getX(i);
        const origV = uv.getY(i);
        uv.setXY(i, origV, origU * 4);
      }
      uv.needsUpdate = true;
    }
  }
  function applyContinuousRingUvs(geo) {
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        const origU = uv.getX(i);
        const origV = uv.getY(i);
        uv.setXY(i, origV, origU * 8);
      }
      uv.needsUpdate = true;
    }
  }
  function applyStileVerticalUvs(geo, w, h, d) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        let u = 0.5;
        const v = (y + h / 2) / 2;
        if (ny > 0.5) {
          u = (x + w / 2) / w;
        } else if (nx > 0.5) {
          u = (z + d / 2) / d;
        } else if (nz > 0.5) {
          u = (x + w / 2) / w;
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
  }
  const createLandingDoors = (radius, floorNum) => {
    const pivotNorth = new THREE.Group();
    pivotNorth.name = `Floor${floorNum}LandingDoorPivotNorth`;
    const pivotSouth = new THREE.Group();
    pivotSouth.name = `Floor${floorNum}LandingDoorPivotSouth`;
    const northLeafGeo2 = new THREE.CylinderGeometry(
      radius,
      radius,
      DOOR_LEAF_H,
      24,
      1,
      true,
      THETA_WEST - LEAF_ARC,
      LEAF_ARC
    );
    const northDoorMesh2 = new THREE.Mesh(northLeafGeo2, shaftGlassMat);
    northDoorMesh2.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2;
    northDoorMesh2.userData = { isCircularLandingDoorLeaf: true, floor: floorNum };
    pivotNorth.add(northDoorMesh2);
    const northPoleGeo2 = new THREE.CylinderGeometry(0.022, 0.022, DOOR_LEAF_H, 16);
    applyStileVerticalUvs(northPoleGeo2, 0.044, DOOR_LEAF_H, 0.044);
    const northPole2 = new THREE.Mesh(northPoleGeo2, lightGoldTrimMat);
    northPole2.position.set(-radius, DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2, -0.015);
    northPole2.userData = { isCircularLandingDoorLeaf: true, floor: floorNum };
    pivotNorth.add(northPole2);
    const northRailTop2 = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.015, radius - 0.015, 0.035, 24, 1, true, THETA_WEST - LEAF_ARC, LEAF_ARC),
      lightGoldTrimMat
    );
    northRailTop2.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H - 0.0175;
    pivotNorth.add(northRailTop2);
    const northRailBtm2 = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.015, radius - 0.015, 0.03, 24, 1, true, THETA_WEST - LEAF_ARC, LEAF_ARC),
      lightGoldTrimMat
    );
    northRailBtm2.position.y = DOOR_BOTTOM_AIR_GAP + 0.015;
    pivotNorth.add(northRailBtm2);
    const southLeafGeo2 = new THREE.CylinderGeometry(
      radius,
      radius,
      DOOR_LEAF_H,
      24,
      1,
      true,
      THETA_WEST,
      LEAF_ARC
    );
    const southDoorMesh2 = new THREE.Mesh(southLeafGeo2, shaftGlassMat);
    southDoorMesh2.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2;
    southDoorMesh2.userData = { isCircularLandingDoorLeaf: true, floor: floorNum };
    pivotSouth.add(southDoorMesh2);
    const southPoleGeo2 = new THREE.CylinderGeometry(0.022, 0.022, DOOR_LEAF_H, 16);
    applyStileVerticalUvs(southPoleGeo2, 0.044, DOOR_LEAF_H, 0.044);
    const southPole2 = new THREE.Mesh(southPoleGeo2, lightGoldTrimMat);
    southPole2.position.set(-radius, DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2, 0.015);
    southPole2.userData = { isCircularLandingDoorLeaf: true, floor: floorNum };
    pivotSouth.add(southPole2);
    const southRailTop2 = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.015, radius - 0.015, 0.035, 24, 1, true, THETA_WEST, LEAF_ARC),
      lightGoldTrimMat
    );
    southRailTop2.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H - 0.0175;
    pivotSouth.add(southRailTop2);
    const southRailBtm2 = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.015, radius - 0.015, 0.03, 24, 1, true, THETA_WEST, LEAF_ARC),
      lightGoldTrimMat
    );
    southRailBtm2.position.y = DOOR_BOTTOM_AIR_GAP + 0.015;
    pivotSouth.add(southRailBtm2);
    const trackGeo = new THREE.CylinderGeometry(
      radius + 0.018,
      radius - 0.018,
      0.035,
      32,
      1,
      true,
      THETA_WEST - HALF_DOOR_ARC,
      DOOR_ARC_ANGLE
    );
    applyCurvedHorizontalTrimUvs(trackGeo);
    const trackMesh = new THREE.Mesh(trackGeo, lightGoldTrimMat);
    trackMesh.position.y = 3.17;
    const sillGeo = new THREE.CylinderGeometry(
      radius + 0.018,
      radius - 0.018,
      0.01,
      32,
      1,
      true,
      THETA_WEST - HALF_DOOR_ARC,
      DOOR_ARC_ANGLE
    );
    applyCurvedHorizontalTrimUvs(sillGeo);
    const sillMesh = new THREE.Mesh(sillGeo, lightGoldTrimMat);
    sillMesh.position.y = 5e-3;
    return {
      pivotNorth,
      pivotSouth,
      trackMesh,
      sillMesh,
      northDoorMesh: northDoorMesh2,
      southDoorMesh: southDoorMesh2,
      northPole: northPole2,
      southPole: southPole2
    };
  };
  const outerShaftGroup = new THREE.Group();
  outerShaftGroup.name = "StationaryOuterHoistway";
  const solidStepGeoL1 = buildHardEdgeAnnularSlab(
    R_CAB_GLASS,
    1.62,
    0,
    0.06,
    Math.PI - HALF_DOOR_ARC,
    DOOR_ARC_ANGLE,
    12,
    R_OUTER - 0.01,
    true
  );
  const solidStepMeshL1 = new THREE.Mesh(solidStepGeoL1, [circularParquetMat, lightGoldTrimMat]);
  solidStepMeshL1.name = "Floor1SolidLandingStep";
  outerShaftGroup.add(solidStepMeshL1);
  const solidCurbGeoL1 = buildHardEdgeAnnularSlab(
    R_OUTER - 0.01,
    1.62,
    0,
    0.06,
    Math.PI + HALF_DOOR_ARC,
    Math.PI * 2 - DOOR_ARC_ANGLE,
    60,
    null,
    false
  );
  const solidCurbMeshL1 = new THREE.Mesh(solidCurbGeoL1, lightGoldTrimMat);
  solidCurbMeshL1.name = "Floor1SolidPerimeterCurb";
  outerShaftGroup.add(solidCurbMeshL1);
  const createLandingPortal = (floorBaseY, floorNumber) => {
    const portalGroup = new THREE.Group();
    portalGroup.name = `PortalFloor${floorNumber}`;
    portalGroup.position.y = floorBaseY;
    const doors = createLandingDoors(R_LANDING, floorNumber);
    portalGroup.add(doors.pivotNorth);
    portalGroup.add(doors.pivotSouth);
    portalGroup.add(doors.trackMesh);
    portalGroup.add(doors.sillMesh);
    const zJamb = Math.sin(HALF_DOOR_ARC) * R_OUTER;
    const xJamb = -Math.cos(HALF_DOOR_ARC) * R_OUTER;
    const POLE_R = 0.09;
    const COL_H = 3.17;
    const halfColShape = new THREE.Shape();
    halfColShape.absarc(0, 0, POLE_R, -Math.PI / 2, Math.PI / 2, false);
    halfColShape.closePath();
    const halfColGeo = new THREE.ExtrudeGeometry(halfColShape, {
      depth: COL_H,
      bevelEnabled: false,
      curveSegments: 24
    });
    halfColGeo.rotateX(-Math.PI / 2);
    const hcPos = halfColGeo.attributes.position;
    const hcNorm = halfColGeo.attributes.normal;
    const hcUv = halfColGeo.attributes.uv;
    if (hcPos && hcNorm && hcUv) {
      for (let i = 0; i < hcPos.count; i++) {
        const x = hcPos.getX(i);
        const y = hcPos.getY(i);
        const z = hcPos.getZ(i);
        const ny = Math.abs(hcNorm.getY(i));
        const nx = hcNorm.getX(i);
        if (ny > 0.5) {
          hcUv.setXY(i, 0.5, 0.5);
        } else if (nx < -0.5) {
          const u = (z + POLE_R) / (2 * POLE_R);
          const v = y / 2;
          hcUv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        } else {
          const ang = Math.atan2(z, x);
          const u = 0.5 + ang / Math.PI;
          const v = y / 2;
          hcUv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        }
      }
      hcUv.needsUpdate = true;
    }
    const halfDomeGeo = new THREE.SphereGeometry(POLE_R, 24, 16, -Math.PI / 2, Math.PI, 0, Math.PI / 2);
    halfDomeGeo.rotateY(Math.PI);
    const hdPos = halfDomeGeo.attributes.position;
    const hdUv = halfDomeGeo.attributes.uv;
    if (hdPos && hdUv) {
      for (let i = 0; i < hdPos.count; i++) {
        const x = hdPos.getX(i);
        const y = hdPos.getY(i);
        const z = hdPos.getZ(i);
        if (x <= 5e-3) {
          const u = (z + POLE_R) / (2 * POLE_R);
          const v = y / POLE_R;
          hdUv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        }
      }
      hdUv.needsUpdate = true;
    }
    [-zJamb, zJamb].forEach((jz) => {
      const pillarGroup = new THREE.Group();
      pillarGroup.position.set(xJamb, 0, jz);
      const angOutward = Math.atan2(jz, xJamb);
      pillarGroup.rotation.y = -angOutward;
      const halfColMesh = new THREE.Mesh(halfColGeo, lightGoldTrimMat);
      pillarGroup.add(halfColMesh);
      const halfDomeMesh = new THREE.Mesh(halfDomeGeo, lightGoldTrimMat);
      halfDomeMesh.position.y = COL_H;
      pillarGroup.add(halfDomeMesh);
      portalGroup.add(pillarGroup);
    });
    const upperBandH = 1.01;
    const upperBandCenterY = 3.675;
    const upperBandGeo = new THREE.CylinderGeometry(
      R_OUTER + 0.02,
      R_OUTER + 0.02,
      upperBandH,
      64,
      1,
      true
    );
    applyCurvedHorizontalTrimUvs(upperBandGeo);
    const upperBandMesh = new THREE.Mesh(upperBandGeo, lightGoldTrimMat);
    upperBandMesh.position.y = upperBandCenterY;
    portalGroup.add(upperBandMesh);
    const bottomTorusGeo = new THREE.TorusGeometry(R_OUTER + 0.02, 0.025, 12, 64);
    applyContinuousRingUvs(bottomTorusGeo);
    const bottomTorusMesh = new THREE.Mesh(bottomTorusGeo, lightGoldTrimMat);
    bottomTorusMesh.rotation.x = Math.PI / 2;
    bottomTorusMesh.position.y = 3.17;
    portalGroup.add(bottomTorusMesh);
    const topTorusGeo = new THREE.TorusGeometry(R_OUTER + 0.02, 0.025, 12, 64);
    applyContinuousRingUvs(topTorusGeo);
    const topTorusMesh = new THREE.Mesh(topTorusGeo, lightGoldTrimMat);
    topTorusMesh.rotation.x = Math.PI / 2;
    topTorusMesh.position.y = 4.18;
    portalGroup.add(topTorusMesh);
    const callPillarGroup = new THREE.Group();
    callPillarGroup.name = `CallPillarFloor${floorNumber}`;
    callPillarGroup.position.set(xJamb - 0.15, 0, zJamb + 0.28);
    callPillarGroup.rotation.y = -Math.PI / 2;
    const TOTAL_W = 0.42;
    const DEPTH = 0.04;
    const BORDER = 0.022;
    const FRAME_D = 0.016;
    const innerW = TOTAL_W - 2 * BORDER;
    const TOP_H = 0.25;
    const innerH_top = TOP_H - 2 * BORDER;
    const BTM_H = 0.14;
    const innerH_btm = BTM_H - 2 * BORDER;
    const Y_SEAM = 1.42;
    const topCenterY = Y_SEAM + TOP_H / 2;
    const btmCenterY = Y_SEAM - BTM_H / 2;
    const Y_BOTTOM = Y_SEAM - BTM_H;
    const postHeight = Y_BOTTOM - 0.02;
    const postRadius = 0.018;
    const baseCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.06, 0.025, 20),
      lightGoldTrimMat
    );
    baseCollar.position.y = 0.0125;
    callPillarGroup.add(baseCollar);
    const postGeo = new THREE.CylinderGeometry(postRadius, postRadius, postHeight, 20);
    applyStileVerticalUvs(postGeo, postRadius * 2, postHeight, postRadius * 2);
    const postMesh = new THREE.Mesh(postGeo, lightGoldTrimMat);
    postMesh.position.set(0, 0.02 + postHeight / 2, 0);
    callPillarGroup.add(postMesh);
    const topCollarGeo = new THREE.BoxGeometry(0.044, 0.014, 0.036);
    applyStileVerticalUvs(topCollarGeo, 0.044, 0.014, 0.036);
    const topCollar = new THREE.Mesh(topCollarGeo, lightGoldTrimMat);
    topCollar.position.set(0, Y_BOTTOM - 7e-3, 0);
    callPillarGroup.add(topCollar);
    const TOTAL_H = TOP_H + BTM_H;
    const housingCenterY = Y_SEAM - BTM_H / 2 + TOP_H / 2;
    const housingBoxGeo2 = new THREE.BoxGeometry(TOTAL_W, TOTAL_H, DEPTH);
    const hbPos2 = housingBoxGeo2.attributes.position;
    const hbNorm2 = housingBoxGeo2.attributes.normal;
    const hbUv2 = housingBoxGeo2.attributes.uv;
    if (hbPos2 && hbNorm2 && hbUv2) {
      for (let i = 0; i < hbPos2.count; i++) {
        const x = hbPos2.getX(i);
        const y = hbPos2.getY(i);
        const z = hbPos2.getZ(i);
        const nx = Math.abs(hbNorm2.getX(i));
        const ny = Math.abs(hbNorm2.getY(i));
        if (nx > 0.5) {
          hbUv2.setXY(i, (z + DEPTH / 2) / DEPTH, (y + TOTAL_H / 2) / TOTAL_H);
        } else if (ny > 0.5) {
          hbUv2.setXY(i, (x + TOTAL_W / 2) / TOTAL_W, (z + DEPTH / 2) / DEPTH);
        } else {
          hbUv2.setXY(i, (x + TOTAL_W / 2) / TOTAL_W, (y + TOTAL_H / 2) / TOTAL_H);
        }
      }
      hbUv2.needsUpdate = true;
    }
    const housingBox2 = new THREE.Mesh(housingBoxGeo2, texturedBlackBasicMat);
    housingBox2.position.set(0, housingCenterY, 0);
    callPillarGroup.add(housingBox2);
    const btmFrameGeo = createMiteredPictureFrameGeometry(innerW, innerH_btm, BORDER, FRAME_D);
    const btmFrame = new THREE.Mesh(btmFrameGeo, lightGoldTrimMat);
    btmFrame.position.set(0, btmCenterY, DEPTH / 2 + FRAME_D / 2);
    callPillarGroup.add(btmFrame);
    const btmBacking = new THREE.Mesh(
      new THREE.PlaneGeometry(innerW, innerH_btm),
      texturedBlackBasicMat
    );
    btmBacking.position.set(0, btmCenterY, DEPTH / 2 + 1e-3);
    callPillarGroup.add(btmBacking);
    const btmFaceMat = new THREE.MeshBasicMaterial({
      map: callBtnFaceTex,
      transparent: true,
      side: THREE.FrontSide,
      fog: false
    });
    const btmFacePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(innerW, innerH_btm),
      btmFaceMat
    );
    btmFacePlane.position.set(0, btmCenterY, DEPTH / 2 + 3e-3);
    callPillarGroup.add(btmFacePlane);
    const btnRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.016, 24),
      lightGoldTrimMat
    );
    btnRim.rotation.x = Math.PI / 2;
    btnRim.position.set(0, btmCenterY, DEPTH / 2 + 8e-3);
    btnRim.userData = { isCircularElevatorCall: true, targetFloor: floorNumber };
    callPillarGroup.add(btnRim);
    const callJewelMat = new THREE.MeshBasicMaterial({ color: CALL_BTN_IDLE_GOLD, fog: false });
    const callJewel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.022, 24),
      callJewelMat
    );
    callJewel.rotation.x = Math.PI / 2;
    callJewel.position.set(0, btmCenterY, DEPTH / 2 + 0.014);
    callJewel.userData = { isCircularElevatorCall: true, targetFloor: floorNumber };
    callPillarGroup.add(callJewel);
    const topFrameGeo = createMiteredPictureFrameGeometry(innerW, innerH_top, BORDER, FRAME_D);
    const topFrame = new THREE.Mesh(topFrameGeo, lightGoldTrimMat);
    topFrame.position.set(0, topCenterY, DEPTH / 2 + FRAME_D / 2);
    callPillarGroup.add(topFrame);
    const topBacking = new THREE.Mesh(
      new THREE.PlaneGeometry(innerW, innerH_top),
      texturedBlackBasicMat
    );
    topBacking.position.set(0, topCenterY, DEPTH / 2 + 1e-3);
    callPillarGroup.add(topBacking);
    const topSignTex = createSubliminalStudioSignTexture(floorNumber);
    const topSignMat = new THREE.MeshBasicMaterial({
      map: topSignTex,
      transparent: true,
      side: THREE.FrontSide,
      fog: false
    });
    const topSignPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(innerW, innerH_top),
      topSignMat
    );
    topSignPlane.position.set(0, topCenterY, DEPTH / 2 + 3e-3);
    callPillarGroup.add(topSignPlane);
    const callHitbox = new THREE.Mesh(
      new THREE.BoxGeometry(TOTAL_W + 0.08, TOP_H + BTM_H + 0.08, 0.25),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    callHitbox.position.set(0, Y_SEAM, 0.04);
    callHitbox.userData = { isCircularElevatorCall: true, targetFloor: floorNumber };
    callPillarGroup.add(callHitbox);
    portalGroup.add(callPillarGroup);
    return {
      portalGroup,
      callJewelMat,
      pivotNorth: doors.pivotNorth,
      pivotSouth: doors.pivotSouth,
      northDoorMesh: doors.northDoorMesh,
      southDoorMesh: doors.southDoorMesh,
      northPole: doors.northPole,
      southPole: doors.southPole
    };
  };
  const portalL1 = createLandingPortal(BASE_STEP_H, 1);
  outerShaftGroup.add(portalL1.portalGroup);
  const portalL2 = createLandingPortal(TRAVEL_DIST + BASE_STEP_H, 2);
  outerShaftGroup.add(portalL2.portalGroup);
  const outerWainscotH = 1.09;
  const outerWainscotGeo = new THREE.CylinderGeometry(
    R_OUTER,
    R_OUTER,
    outerWainscotH,
    48,
    1,
    true,
    THETA_WEST + HALF_DOOR_ARC,
    Math.PI * 2 - DOOR_ARC_ANGLE
  );
  applyCurvedHorizontalTrimUvs(outerWainscotGeo);
  const outerWainscotL1 = new THREE.Mesh(outerWainscotGeo, lightGoldTrimMat);
  outerWainscotL1.position.y = 0.06 + outerWainscotH / 2;
  outerShaftGroup.add(outerWainscotL1);
  const lowerGlassH = 2.08;
  const lowerGlassGeo = new THREE.CylinderGeometry(
    R_OUTER,
    R_OUTER,
    lowerGlassH,
    48,
    1,
    true,
    THETA_WEST + HALF_DOOR_ARC,
    Math.PI * 2 - DOOR_ARC_ANGLE
  );
  const lowerGlassMesh = new THREE.Mesh(lowerGlassGeo, shaftGlassMat);
  lowerGlassMesh.position.y = 1.15 + lowerGlassH / 2;
  outerShaftGroup.add(lowerGlassMesh);
  const wallpaperBandH = 0.96;
  const wallpaperBandGeo = new THREE.CylinderGeometry(R_OUTER, R_OUTER, wallpaperBandH, 48, 1, true);
  const wbUv = wallpaperBandGeo.attributes.uv;
  if (wbUv) {
    const circumference = 2 * Math.PI * R_OUTER;
    const imageAspect = 1406 / 766;
    const unscaledHeight = circumference / imageAspect;
    const vSpan = wallpaperBandH / unscaledHeight;
    const vMin = 0.5 - vSpan / 2;
    const vMax = 0.5 + vSpan / 2;
    const uOffset = 0.75;
    for (let i = 0; i < wbUv.count; i++) {
      const uNative = wbUv.getX(i);
      const vNative = wbUv.getY(i);
      const uAligned = uNative + uOffset;
      const vProportional = vMin + vNative * (vMax - vMin);
      wbUv.setXY(i, uAligned, vProportional);
    }
    wbUv.needsUpdate = true;
  }
  const wallpaperBandL1 = new THREE.Mesh(wallpaperBandGeo, shaftWallMat);
  wallpaperBandL1.position.y = 4.24 + wallpaperBandH / 2;
  outerShaftGroup.add(wallpaperBandL1);
  const topBandH = 0.86;
  const topBandGeo = new THREE.CylinderGeometry(
    R_OUTER + 0.02,
    R_OUTER + 0.02,
    topBandH,
    64,
    1,
    true
  );
  applyCurvedHorizontalTrimUvs(topBandGeo);
  const topBandL1 = new THREE.Mesh(topBandGeo, lightGoldTrimMat);
  topBandL1.name = "ElevatorTopGoldBand_L1";
  topBandL1.position.y = 5.2 + topBandH / 2;
  outerShaftGroup.add(topBandL1);
  const topBandTorusGeo = new THREE.TorusGeometry(R_OUTER + 0.02, 0.025, 12, 64);
  applyContinuousRingUvs(topBandTorusGeo);
  const topBandBtmTorusL1 = new THREE.Mesh(topBandTorusGeo, lightGoldTrimMat);
  topBandBtmTorusL1.rotation.x = Math.PI / 2;
  topBandBtmTorusL1.position.y = 5.2;
  outerShaftGroup.add(topBandBtmTorusL1);
  function buildHardEdgeAnnularSlab(rIn, rOut, yBtm, yTop, thetaStart, thetaSpan, segments, endCapMaxR = null, hasMaterialGroups = false) {
    const pos = [];
    const norm = [];
    const uv = [];
    const topIndices = [];
    const otherIndices = [];
    const addQuad = (p0, p1, p2, p3, nx, ny, nz, isTop) => {
      const base = pos.length / 3;
      pos.push(p0[0], p0[1], p0[2]);
      pos.push(p1[0], p1[1], p1[2]);
      pos.push(p2[0], p2[1], p2[2]);
      pos.push(p3[0], p3[1], p3[2]);
      norm.push(nx, ny, nz);
      norm.push(nx, ny, nz);
      norm.push(nx, ny, nz);
      norm.push(nx, ny, nz);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      const target = isTop ? topIndices : otherIndices;
      target.push(base, base + 1, base + 2);
      target.push(base, base + 2, base + 3);
    };
    for (let i = 0; i < segments; i++) {
      const a0 = thetaStart + i / segments * thetaSpan;
      const a1 = thetaStart + (i + 1) / segments * thetaSpan;
      const c0 = Math.cos(a0);
      const s0 = Math.sin(a0);
      const c1 = Math.cos(a1);
      const s1 = Math.sin(a1);
      const midA = (a0 + a1) / 2;
      const cm = Math.cos(midA);
      const sm = Math.sin(midA);
      const v0 = [rIn * c0, yBtm, rIn * s0];
      const v1 = [rIn * c0, yTop, rIn * s0];
      const v2 = [rOut * c0, yBtm, rOut * s0];
      const v3 = [rOut * c0, yTop, rOut * s0];
      const v0n = [rIn * c1, yBtm, rIn * s1];
      const v1n = [rIn * c1, yTop, rIn * s1];
      const v2n = [rOut * c1, yBtm, rOut * s1];
      const v3n = [rOut * c1, yTop, rOut * s1];
      addQuad(v1, v1n, v3n, v3, 0, 1, 0, true);
      addQuad(v0, v2, v2n, v0n, 0, -1, 0, false);
      addQuad(v2, v3, v3n, v2n, cm, 0, sm, false);
      addQuad(v0, v0n, v1n, v1, -cm, 0, -sm, false);
    }
    if (endCapMaxR !== null && endCapMaxR > rIn) {
      const cs = Math.cos(thetaStart);
      const ss = Math.sin(thetaStart);
      const e0s = [rIn * cs, yBtm, rIn * ss];
      const e1s = [rIn * cs, yTop, rIn * ss];
      const e2s = [endCapMaxR * cs, yBtm, endCapMaxR * ss];
      const e3s = [endCapMaxR * cs, yTop, endCapMaxR * ss];
      addQuad(e0s, e1s, e3s, e2s, ss, 0, -cs, false);
      const ce = Math.cos(thetaStart + thetaSpan);
      const se = Math.sin(thetaStart + thetaSpan);
      const e0e = [rIn * ce, yBtm, rIn * se];
      const e1e = [rIn * ce, yTop, rIn * se];
      const e2e = [endCapMaxR * ce, yBtm, endCapMaxR * se];
      const e3e = [endCapMaxR * ce, yTop, endCapMaxR * se];
      addQuad(e0e, e2e, e3e, e1e, -se, 0, ce, false);
    }
    const allIndices = [...topIndices, ...otherIndices];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(allIndices);
    if (hasMaterialGroups) {
      geo.addGroup(0, topIndices.length, 0);
      geo.addGroup(topIndices.length, otherIndices.length, 1);
    }
    return geo;
  }
  const solidStepGeo = buildHardEdgeAnnularSlab(
    R_CAB_GLASS,
    1.62,
    6.01,
    6.06,
    Math.PI - HALF_DOOR_ARC,
    DOOR_ARC_ANGLE,
    12,
    R_OUTER - 0.01,
    true
  );
  const solidStepMesh = new THREE.Mesh(solidStepGeo, [circularParquetMat, lightGoldTrimMat]);
  solidStepMesh.name = "Floor2SolidLandingStep";
  outerShaftGroup.add(solidStepMesh);
  const solidCurbGeo = buildHardEdgeAnnularSlab(
    R_OUTER - 0.01,
    1.62,
    6.01,
    6.06,
    Math.PI + HALF_DOOR_ARC,
    Math.PI * 2 - DOOR_ARC_ANGLE,
    60,
    null,
    false
  );
  const solidCurbMesh = new THREE.Mesh(solidCurbGeo, lightGoldTrimMat);
  solidCurbMesh.name = "Floor2SolidPerimeterCurb";
  outerShaftGroup.add(solidCurbMesh);
  const outerWainscotL2Geo = new THREE.CylinderGeometry(
    R_OUTER,
    R_OUTER,
    outerWainscotH,
    48,
    1,
    true,
    THETA_WEST + HALF_DOOR_ARC,
    Math.PI * 2 - DOOR_ARC_ANGLE
  );
  applyCurvedHorizontalTrimUvs(outerWainscotL2Geo);
  const outerWainscotL2 = new THREE.Mesh(outerWainscotL2Geo, lightGoldTrimMat);
  outerWainscotL2.position.y = 6.06 + outerWainscotH / 2;
  outerShaftGroup.add(outerWainscotL2);
  const upperGlassMesh = new THREE.Mesh(lowerGlassGeo, shaftGlassMat);
  upperGlassMesh.position.y = 6 + 1.15 + lowerGlassH / 2;
  outerShaftGroup.add(upperGlassMesh);
  const wallpaperBandL2 = new THREE.Mesh(wallpaperBandGeo, shaftWallMat);
  wallpaperBandL2.position.y = 6 + 4.24 + wallpaperBandH / 2;
  outerShaftGroup.add(wallpaperBandL2);
  const topBandL2 = new THREE.Mesh(topBandGeo, lightGoldTrimMat);
  topBandL2.name = "ElevatorTopGoldBand_L2";
  topBandL2.position.y = 6 + 5.2 + topBandH / 2;
  outerShaftGroup.add(topBandL2);
  const topBandBtmTorusL2 = new THREE.Mesh(topBandTorusGeo, lightGoldTrimMat);
  topBandBtmTorusL2.rotation.x = Math.PI / 2;
  topBandBtmTorusL2.position.y = 11.2;
  outerShaftGroup.add(topBandBtmTorusL2);
  const topBandTopTorusL2 = new THREE.Mesh(topBandTorusGeo, lightGoldTrimMat);
  topBandTopTorusL2.rotation.x = Math.PI / 2;
  topBandTopTorusL2.position.y = 12;
  outerShaftGroup.add(topBandTopTorusL2);
  elevatorGroup.add(outerShaftGroup);
  const cabGroup = new THREE.Group();
  cabGroup.name = "MovingInnerElevatorCab";
  cabGroup.position.y = BASE_STEP_H;
  const R_CAB_FLOOR = R_CAB_GLASS;
  const cabFloorGeo = new THREE.CircleGeometry(R_CAB_FLOOR, 64);
  const cfpPos = cabFloorGeo.attributes.position;
  const cfpUv = cabFloorGeo.attributes.uv;
  if (cfpPos && cfpUv) {
    const GOLD_RING_ALIGN = 0.84;
    for (let i = 0; i < cfpPos.count; i++) {
      const lx = cfpPos.getX(i);
      const ly = cfpPos.getY(i);
      const v = 0.5 + lx / (2 * R_CAB_FLOOR) * GOLD_RING_ALIGN;
      const u = 0.5 + -ly / (2 * R_CAB_FLOOR) * GOLD_RING_ALIGN;
      cfpUv.setXY(i, u, v);
    }
    cfpUv.needsUpdate = true;
  }
  const cabFloorMesh = new THREE.Mesh(cabFloorGeo, mandalaFloorMat);
  cabFloorMesh.rotation.x = -Math.PI / 2;
  cabFloorMesh.position.y = 4e-3;
  cabFloorMesh.renderOrder = 3;
  const cabUnderFloorGeo = new THREE.CircleGeometry(R_CAB_FLOOR, 64);
  const cufPos = cabUnderFloorGeo.attributes.position;
  const cufUv = cabUnderFloorGeo.attributes.uv;
  if (cufPos && cufUv) {
    for (let i = 0; i < cufPos.count; i++) {
      const px = cufPos.getX(i);
      const py = cufPos.getY(i);
      cufUv.setXY(i, (px + R_CAB_FLOOR) / (2 * R_CAB_FLOOR), (py + R_CAB_FLOOR) / (2 * R_CAB_FLOOR));
    }
    cufUv.needsUpdate = true;
  }
  const cabUnderFloorMesh = new THREE.Mesh(cabUnderFloorGeo, lightGoldTrimMat);
  cabUnderFloorMesh.name = "MovingCabMetalUnderFloorPlate";
  cabUnderFloorMesh.rotation.x = Math.PI / 2;
  cabUnderFloorMesh.position.y = 0;
  const floorTurntableGroup = new THREE.Group();
  floorTurntableGroup.name = "FloorTurntableRecord";
  floorTurntableGroup.position.set(0, 0, 0);
  floorTurntableGroup.add(cabFloorMesh);
  floorTurntableGroup.add(cabUnderFloorMesh);
  cabGroup.add(floorTurntableGroup);
  const cabBaseRing = new THREE.Mesh(
    new THREE.TorusGeometry(R_BASE_RING, BASE_RING_TUBE, 12, 48),
    lightGoldTrimMat
  );
  applyContinuousRingUvs(cabBaseRing.geometry);
  cabBaseRing.rotation.x = Math.PI / 2;
  cabBaseRing.position.y = BASE_RING_TUBE;
  cabGroup.add(cabBaseRing);
  const CAB_TRIM_ARC = HALF_DOOR_ARC;
  const CAB_WALL_ARC_LEN = Math.PI * 2 - CAB_TRIM_ARC * 2;
  const CAB_CEIL_Y = 3.25;
  const CAB_GLASS_TOP_Y = 3.16;
  const CAB_GLASS_H = CAB_GLASS_TOP_Y - BASE_RING_TUBE;
  const cabGlassGeo = new THREE.CylinderGeometry(
    R_CAB_GLASS,
    R_CAB_GLASS,
    CAB_GLASS_H,
    48,
    1,
    true,
    THETA_WEST + CAB_TRIM_ARC,
    CAB_WALL_ARC_LEN
  );
  const cabGlassMesh = new THREE.Mesh(cabGlassGeo, shaftGlassMat);
  cabGlassMesh.position.y = BASE_RING_TUBE + CAB_GLASS_H / 2;
  cabGroup.add(cabGlassMesh);
  const cabCeilGeo = new THREE.CircleGeometry(R_CAB_GLASS, 64);
  const ccpPos = cabCeilGeo.attributes.position;
  const ccpUv = cabCeilGeo.attributes.uv;
  if (ccpPos && ccpUv) {
    for (let i = 0; i < ccpPos.count; i++) {
      const lx = ccpPos.getX(i);
      const ly = ccpPos.getY(i);
      const v = (lx + R_CAB_GLASS) / (2 * R_CAB_GLASS);
      const u = (ly + R_CAB_GLASS) / (2 * R_CAB_GLASS);
      ccpUv.setXY(i, u, v);
    }
    ccpUv.needsUpdate = true;
  }
  const cabCeilMesh = new THREE.Mesh(cabCeilGeo, sunburstCeilingMat);
  cabCeilMesh.rotation.x = Math.PI / 2;
  cabCeilMesh.position.y = CAB_CEIL_Y - 4e-3;
  cabGroup.add(cabCeilMesh);
  const CROWN_TOP_Y = 3.7;
  const CROWN_BOTTOM_Y = 3.16;
  const CROWN_H = CROWN_TOP_Y - CROWN_BOTTOM_Y;
  const CROWN_CENTER_Y = CROWN_BOTTOM_Y + CROWN_H / 2;
  const cabCrownGeo = new THREE.CylinderGeometry(
    R_CAB_GLASS,
    R_CAB_GLASS,
    CROWN_H,
    64,
    1,
    true
    // openEnded: true - vertical fascia cylinder only!
  );
  applyCurvedHorizontalTrimUvs(cabCrownGeo);
  const cabCrownMesh = new THREE.Mesh(cabCrownGeo, lightGoldTrimMat);
  cabCrownMesh.name = "MovingCabMetalCrownFascia";
  cabCrownMesh.position.y = CROWN_CENTER_Y;
  cabGroup.add(cabCrownMesh);
  const cabCrownTopGeo = new THREE.CircleGeometry(R_CAB_GLASS, 64);
  const cctPos = cabCrownTopGeo.attributes.position;
  const cctUv = cabCrownTopGeo.attributes.uv;
  if (cctPos && cctUv) {
    for (let i = 0; i < cctPos.count; i++) {
      const px = cctPos.getX(i);
      const py = cctPos.getY(i);
      cctUv.setXY(i, (px + R_CAB_GLASS) / (2 * R_CAB_GLASS), (py + R_CAB_GLASS) / (2 * R_CAB_GLASS));
    }
    cctUv.needsUpdate = true;
  }
  const cabCrownTopMesh = new THREE.Mesh(cabCrownTopGeo, lightGoldTrimMat);
  cabCrownTopMesh.name = "MovingCabCrownTopPlate";
  cabCrownTopMesh.rotation.x = -Math.PI / 2;
  cabCrownTopMesh.position.y = CROWN_TOP_Y;
  cabGroup.add(cabCrownTopMesh);
  const cabPointLight = new THREE.PointLight("#fffdfa", 1.9, 6.5);
  cabPointLight.position.set(0, CAB_CEIL_Y - 0.2, 0);
  cabGroup.add(cabPointLight);
  const eastPanelGroup = new THREE.Group();
  eastPanelGroup.name = "InteriorKeypadPillar";
  eastPanelGroup.position.set(R_CAB_GLASS - 0.15, 0, 0);
  eastPanelGroup.rotation.y = -Math.PI / 2;
  const P_HOUSING_W = 0.22;
  const P_HOUSING_H = 0.48;
  const P_HOUSING_D = 0.045;
  const pHousingCenterY = 1.48;
  const pYBottom = pHousingCenterY - P_HOUSING_H / 2;
  const pPostHeight = pYBottom - 0.02;
  const pPostRadius = 0.02;
  const pedBaseCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.06, 0.025, 20),
    lightGoldTrimMat
  );
  pedBaseCollar.position.y = 0.0125;
  eastPanelGroup.add(pedBaseCollar);
  const pedPostGeo = new THREE.CylinderGeometry(pPostRadius, pPostRadius, pPostHeight, 20);
  applyStileVerticalUvs(pedPostGeo, pPostRadius * 2, pPostHeight, pPostRadius * 2);
  const pedPost = new THREE.Mesh(pedPostGeo, lightGoldTrimMat);
  pedPost.position.set(0, 0.02 + pPostHeight / 2, 0);
  eastPanelGroup.add(pedPost);
  const pedTopCollar = new THREE.Mesh(
    new THREE.BoxGeometry(0.044, 0.014, 0.036),
    lightGoldTrimMat
  );
  pedTopCollar.position.set(0, pYBottom - 7e-3, 0);
  eastPanelGroup.add(pedTopCollar);
  const housingBoxGeo = new THREE.BoxGeometry(P_HOUSING_W, P_HOUSING_H, P_HOUSING_D);
  const hbPos = housingBoxGeo.attributes.position;
  const hbNorm = housingBoxGeo.attributes.normal;
  const hbUv = housingBoxGeo.attributes.uv;
  if (hbPos && hbNorm && hbUv) {
    for (let i = 0; i < hbPos.count; i++) {
      const x = hbPos.getX(i);
      const y = hbPos.getY(i);
      const z = hbPos.getZ(i);
      const nx = Math.abs(hbNorm.getX(i));
      const ny = Math.abs(hbNorm.getY(i));
      if (nx > 0.5) {
        hbUv.setXY(i, (z + P_HOUSING_D / 2) / P_HOUSING_D, (y + P_HOUSING_H / 2) / P_HOUSING_H);
      } else if (ny > 0.5) {
        hbUv.setXY(i, (x + P_HOUSING_W / 2) / P_HOUSING_W, (z + P_HOUSING_D / 2) / P_HOUSING_D);
      } else {
        hbUv.setXY(i, (x + P_HOUSING_W / 2) / P_HOUSING_W, (y + P_HOUSING_H / 2) / P_HOUSING_H);
      }
    }
    hbUv.needsUpdate = true;
  }
  const housingBox = new THREE.Mesh(housingBoxGeo, texturedBlackBasicMat);
  housingBox.position.set(0, pHousingCenterY, 0);
  eastPanelGroup.add(housingBox);
  const P_FACE_W = 0.2;
  const P_FACE_H = 0.46;
  const P_FACE_D = 0.01;
  const pFaceZ = P_HOUSING_D / 2 + P_FACE_D / 2;
  const faceplateGeo = new THREE.BoxGeometry(P_FACE_W, P_FACE_H, P_FACE_D);
  applyStileVerticalUvs(faceplateGeo, P_FACE_W, P_FACE_H, P_FACE_D);
  const faceplate = new THREE.Mesh(faceplateGeo, lightGoldTrimMat);
  faceplate.position.set(0, pHousingCenterY, pFaceZ);
  eastPanelGroup.add(faceplate);
  const midDividerRib = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 8e-3, 8e-3),
    texturedBlackBasicMat
  );
  midDividerRib.position.set(0, pHousingCenterY, pFaceZ + P_FACE_D / 2 + 4e-3);
  eastPanelGroup.add(midDividerRib);
  const topAccentRib = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 6e-3, 8e-3),
    texturedBlackBasicMat
  );
  topAccentRib.position.set(0, pHousingCenterY + P_FACE_H / 2 - 0.025, pFaceZ + P_FACE_D / 2 + 4e-3);
  eastPanelGroup.add(topAccentRib);
  const btmAccentRib = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 6e-3, 8e-3),
    texturedBlackBasicMat
  );
  btmAccentRib.position.set(0, pHousingCenterY - P_FACE_H / 2 + 0.025, pFaceZ + P_FACE_D / 2 + 4e-3);
  eastPanelGroup.add(btmAccentRib);
  const BTN_RADIUS = 0.048;
  const btnCircleGeo = new THREE.CircleGeometry(BTN_RADIUS, 32);
  const bezelRingGeo = new THREE.TorusGeometry(BTN_RADIUS + 6e-3, 8e-3, 8, 32);
  const btn2Y = pHousingCenterY + 0.095;
  const btnZ = pFaceZ + P_FACE_D / 2 + 3e-3;
  const btn2Mesh = new THREE.Mesh(btnCircleGeo, btnMat2Off);
  btn2Mesh.position.set(0, btn2Y, btnZ);
  btn2Mesh.userData = { isCircularElevatorBtn: true, targetFloor: 2 };
  eastPanelGroup.add(btn2Mesh);
  const bezel2 = new THREE.Mesh(bezelRingGeo, lightGoldTrimMat);
  bezel2.position.set(0, btn2Y, btnZ - 1e-3);
  eastPanelGroup.add(bezel2);
  const btn2Hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.16, 0.1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  btn2Hitbox.position.set(0, btn2Y, btnZ + 0.02);
  btn2Hitbox.userData = { isCircularElevatorBtn: true, targetFloor: 2 };
  eastPanelGroup.add(btn2Hitbox);
  const btn1Y = pHousingCenterY - 0.095;
  const btn1Mesh = new THREE.Mesh(btnCircleGeo, btnMat1On);
  btn1Mesh.position.set(0, btn1Y, btnZ);
  btn1Mesh.userData = { isCircularElevatorBtn: true, targetFloor: 1 };
  eastPanelGroup.add(btn1Mesh);
  const bezel1 = new THREE.Mesh(bezelRingGeo, lightGoldTrimMat);
  bezel1.position.set(0, btn1Y, btnZ - 1e-3);
  eastPanelGroup.add(bezel1);
  const btn1Hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.16, 0.1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  btn1Hitbox.position.set(0, btn1Y, btnZ + 0.02);
  btn1Hitbox.userData = { isCircularElevatorBtn: true, targetFloor: 1 };
  eastPanelGroup.add(btn1Hitbox);
  cabGroup.add(eastPanelGroup);
  const doorPivotNorth = new THREE.Group();
  doorPivotNorth.name = "DoorPivotNorth";
  const doorPivotSouth = new THREE.Group();
  doorPivotSouth.name = "DoorPivotSouth";
  const northLeafGeo = new THREE.CylinderGeometry(
    R_CAB_GLASS,
    R_CAB_GLASS,
    DOOR_LEAF_H,
    24,
    1,
    true,
    THETA_WEST - LEAF_ARC,
    LEAF_ARC
  );
  const northDoorMesh = new THREE.Mesh(northLeafGeo, shaftGlassMat);
  northDoorMesh.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2;
  northDoorMesh.userData = { isCircularDoorLeaf: true };
  doorPivotNorth.add(northDoorMesh);
  const northPoleGeo = new THREE.CylinderGeometry(0.022, 0.022, DOOR_LEAF_H, 16);
  applyStileVerticalUvs(northPoleGeo, 0.044, DOOR_LEAF_H, 0.044);
  const northPole = new THREE.Mesh(northPoleGeo, lightGoldTrimMat);
  northPole.position.set(-R_CAB_GLASS, DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2, -0.015);
  northPole.userData = { isCircularDoorLeaf: true };
  doorPivotNorth.add(northPole);
  const northRailTop = new THREE.Mesh(
    new THREE.CylinderGeometry(R_CAB_GLASS + 0.015, R_CAB_GLASS - 0.015, 0.035, 24, 1, true, THETA_WEST - LEAF_ARC, LEAF_ARC),
    lightGoldTrimMat
  );
  northRailTop.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H - 0.0175;
  doorPivotNorth.add(northRailTop);
  const northRailBtm = new THREE.Mesh(
    new THREE.CylinderGeometry(R_CAB_GLASS + 0.015, R_CAB_GLASS - 0.015, 0.03, 24, 1, true, THETA_WEST - LEAF_ARC, LEAF_ARC),
    lightGoldTrimMat
  );
  northRailBtm.position.y = DOOR_BOTTOM_AIR_GAP + 0.015;
  doorPivotNorth.add(northRailBtm);
  const southLeafGeo = new THREE.CylinderGeometry(
    R_CAB_GLASS,
    R_CAB_GLASS,
    DOOR_LEAF_H,
    24,
    1,
    true,
    THETA_WEST,
    LEAF_ARC
  );
  const southDoorMesh = new THREE.Mesh(southLeafGeo, shaftGlassMat);
  southDoorMesh.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2;
  southDoorMesh.userData = { isCircularDoorLeaf: true };
  doorPivotSouth.add(southDoorMesh);
  const southPoleGeo = new THREE.CylinderGeometry(0.022, 0.022, DOOR_LEAF_H, 16);
  applyStileVerticalUvs(southPoleGeo, 0.044, DOOR_LEAF_H, 0.044);
  const southPole = new THREE.Mesh(southPoleGeo, lightGoldTrimMat);
  southPole.position.set(-R_CAB_GLASS, DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H / 2, 0.015);
  southPole.userData = { isCircularDoorLeaf: true };
  doorPivotSouth.add(southPole);
  const southRailTop = new THREE.Mesh(
    new THREE.CylinderGeometry(R_CAB_GLASS + 0.015, R_CAB_GLASS - 0.015, 0.035, 24, 1, true, THETA_WEST, LEAF_ARC),
    lightGoldTrimMat
  );
  southRailTop.position.y = DOOR_BOTTOM_AIR_GAP + DOOR_LEAF_H - 0.0175;
  doorPivotSouth.add(southRailTop);
  const southRailBtm = new THREE.Mesh(
    new THREE.CylinderGeometry(R_CAB_GLASS + 0.015, R_CAB_GLASS - 0.015, 0.03, 24, 1, true, THETA_WEST, LEAF_ARC),
    lightGoldTrimMat
  );
  southRailBtm.position.y = DOOR_BOTTOM_AIR_GAP + 0.015;
  doorPivotSouth.add(southRailBtm);
  cabGroup.add(doorPivotNorth);
  cabGroup.add(doorPivotSouth);
  elevatorGroup.add(cabGroup);
  let currentFloor = 1;
  let cabY = BASE_STEP_H;
  let isMoving = false;
  let movingDirection = null;
  let pendingTargetFloor = null;
  let currentFloorAngle = 0;
  let callFloor1Active = false;
  let callFloor2Active = false;
  let playerWasInside = false;
  let riderOffsetY = 2;
  let doorState = "closed";
  let doorProgress = 0;
  let doorHoldTimer = 0;
  const VERTICAL_SPEED = 2;
  const DOOR_SPEED = 1.8;
  const isPlayerInsideCab = (pos) => {
    const distToCenter = Math.hypot(pos.x - ELEV_CX, pos.z - ELEV_CZ);
    const inY = Math.abs(pos.y - (cabY + 2)) <= 1.5;
    return distToCenter <= R_INNER && inY;
  };
  const update = (delta, playerPos, onRotatePlayer) => {
    const playerInCab = isPlayerInsideCab(playerPos);
    const isAtFloor1 = Math.abs(cabY - FLOOR_1_Y) < 0.01;
    const isAtFloor2 = Math.abs(cabY - FLOOR_2_Y) < 0.01;
    const isStationaryAtLanding = (isAtFloor1 || isAtFloor2) && !isMoving;
    if (callFloor1Active && currentFloor === 1 && (doorState === "open" || doorProgress > 0.6)) {
      portalL1.callJewelMat.color.set(CALL_BTN_IDLE_GOLD);
      callFloor1Active = false;
    }
    if (callFloor2Active && currentFloor === 2 && (doorState === "open" || doorProgress > 0.6)) {
      portalL2.callJewelMat.color.set(CALL_BTN_IDLE_GOLD);
      callFloor2Active = false;
    }
    const inDoorway = Math.hypot(playerPos.x - (ELEV_CX - R_OUTER), playerPos.z - ELEV_CZ) <= 1.2;
    const inThreshold = inDoorway && isStationaryAtLanding;
    if (inThreshold && doorState === "closing" && pendingTargetFloor === null) {
      doorState = "opening";
      doorHoldTimer = 0;
    }
    const holdDoors = (playerInCab || inDoorway) && pendingTargetFloor === null && isStationaryAtLanding;
    if (doorState === "opening") {
      if (isStationaryAtLanding) {
        doorProgress += DOOR_SPEED * delta;
        if (doorProgress >= 1) {
          doorProgress = 1;
          doorState = "open";
          doorHoldTimer = 0;
        }
      } else {
        doorState = "closing";
      }
    } else if (doorState === "closing") {
      doorProgress -= DOOR_SPEED * delta;
      if (doorProgress <= 0) {
        doorProgress = 0;
        doorState = "closed";
        doorHoldTimer = 0;
        if (pendingTargetFloor !== null && !isMoving) {
          isMoving = true;
          playerWasInside = isPlayerInsideCab(playerPos);
          if (playerWasInside) {
            riderOffsetY = playerPos.y - cabY;
          }
          movingDirection = pendingTargetFloor === 2 ? "up" : "down";
        }
      }
    } else if (doorState === "closed") {
      doorProgress = 0;
      if (pendingTargetFloor !== null && !isMoving) {
        isMoving = true;
        playerWasInside = isPlayerInsideCab(playerPos);
        if (playerWasInside) {
          riderOffsetY = playerPos.y - cabY;
        }
        movingDirection = pendingTargetFloor === 2 ? "up" : "down";
      }
    } else if (doorState === "open") {
      if (holdDoors) {
        doorHoldTimer = 0;
      } else {
        doorHoldTimer += delta;
        if (doorHoldTimer >= 2) {
          doorState = "closing";
          doorHoldTimer = 0;
        }
      }
    }
    if (isMoving) {
      doorProgress = 0;
      doorState = "closed";
    }
    const slideAngle = doorProgress * (LEAF_ARC + 0.04);
    doorPivotNorth.rotation.y = -slideAngle;
    doorPivotSouth.rotation.y = slideAngle;
    const isAlignedAtFloor1 = isAtFloor1 && !isMoving && currentFloor === 1;
    const isAlignedAtFloor2 = isAtFloor2 && !isMoving && currentFloor === 2;
    if (isAlignedAtFloor1) {
      portalL1.pivotNorth.rotation.y = -slideAngle;
      portalL1.pivotSouth.rotation.y = slideAngle;
    } else {
      portalL1.pivotNorth.rotation.y = 0;
      portalL1.pivotSouth.rotation.y = 0;
    }
    if (isAlignedAtFloor2) {
      portalL2.pivotNorth.rotation.y = -slideAngle;
      portalL2.pivotSouth.rotation.y = slideAngle;
    } else {
      portalL2.pivotNorth.rotation.y = 0;
      portalL2.pivotSouth.rotation.y = 0;
    }
    if (isMoving) {
      const step = VERTICAL_SPEED * delta;
      if (movingDirection === "up") {
        cabY += step;
        if (playerWasInside) playerPos.y = cabY + riderOffsetY;
        if (cabY >= FLOOR_2_Y || Math.abs(cabY - FLOOR_2_Y) < 0.01) {
          cabY = FLOOR_2_Y;
          if (playerWasInside) playerPos.y = FLOOR_2_Y + riderOffsetY;
          isMoving = false;
          movingDirection = null;
          playerWasInside = false;
          currentFloor = 2;
          btn1Mesh.material = btnMat1Off;
          btn2Mesh.material = btnMat2On;
          pendingTargetFloor = null;
          doorState = "opening";
          doorHoldTimer = 0;
        }
      } else if (movingDirection === "down") {
        cabY -= step;
        if (playerWasInside) playerPos.y = cabY + riderOffsetY;
        if (cabY <= FLOOR_1_Y || Math.abs(cabY - FLOOR_1_Y) < 0.01) {
          cabY = FLOOR_1_Y;
          if (playerWasInside) playerPos.y = FLOOR_1_Y + riderOffsetY;
          isMoving = false;
          movingDirection = null;
          playerWasInside = false;
          currentFloor = 1;
          btn1Mesh.material = btnMat1On;
          btn2Mesh.material = btnMat2Off;
          pendingTargetFloor = null;
          doorState = "opening";
          doorHoldTimer = 0;
        }
      }
      cabGroup.position.y = cabY;
    }
    const travelFrac = THREE.MathUtils.clamp((cabY - FLOOR_1_Y) / TRAVEL_DIST, 0, 1);
    const smoothT = travelFrac * travelFrac * (3 - 2 * travelFrac);
    const targetFloorAngle = smoothT * Math.PI;
    const yawDelta = targetFloorAngle - currentFloorAngle;
    if (Math.abs(yawDelta) > 1e-5) {
      floorTurntableGroup.rotation.y = targetFloorAngle;
      currentFloorAngle = targetFloorAngle;
      if (playerWasInside) {
        const relX = playerPos.x - ELEV_CX;
        const relZ = playerPos.z - ELEV_CZ;
        const cos = Math.cos(yawDelta);
        const sin = Math.sin(yawDelta);
        playerPos.x = ELEV_CX + (relX * cos - relZ * sin);
        playerPos.z = ELEV_CZ + (relX * sin + relZ * cos);
        onRotatePlayer?.(yawDelta);
      }
    }
  };
  const handleClick = (clickedObject) => {
    let curr = clickedObject;
    let targetFloor = null;
    let isDoorToggle = false;
    let isOuterCall = false;
    const isAtFloor1 = Math.abs(cabY - FLOOR_1_Y) < 0.01;
    const isAtFloor2 = Math.abs(cabY - FLOOR_2_Y) < 0.01;
    const isStationaryAtLanding = (isAtFloor1 || isAtFloor2) && !isMoving;
    while (curr && curr !== elevatorGroup) {
      if (curr.userData?.isCircularElevatorCall) {
        targetFloor = curr.userData.targetFloor;
        isOuterCall = true;
        break;
      }
      if (curr.userData?.isCircularElevatorBtn) {
        targetFloor = curr.userData.targetFloor;
        break;
      }
      if (curr.userData?.isCircularDoorToggle) {
        isDoorToggle = true;
        break;
      }
      curr = curr.parent;
    }
    if (!targetFloor && !isDoorToggle) return false;
    if (isDoorToggle) {
      if (!isStationaryAtLanding || pendingTargetFloor !== null) {
        return true;
      }
      if (doorState === "open" || doorState === "opening") {
        doorState = "closing";
      } else {
        doorState = "opening";
        doorHoldTimer = 0;
      }
      return true;
    }
    if (isOuterCall && targetFloor) {
      if (isMoving) return true;
      if (targetFloor === 1) {
        portalL1.callJewelMat.color.set(CALL_BTN_ACTIVE_GREEN);
        callFloor1Active = true;
      } else {
        portalL2.callJewelMat.color.set(CALL_BTN_ACTIVE_GREEN);
        callFloor2Active = true;
      }
      if (targetFloor === currentFloor && isStationaryAtLanding) {
        if (doorState === "closed" || doorState === "closing") {
          doorState = "opening";
          doorHoldTimer = 0;
        }
      } else {
        pendingTargetFloor = targetFloor;
        if (doorState !== "closed") {
          doorState = "closing";
        }
      }
      return true;
    }
    if (targetFloor) {
      if (isMoving) return true;
      if (targetFloor === currentFloor) {
        if (isStationaryAtLanding) {
          if (doorState === "closed" || doorState === "closing") {
            doorState = "opening";
            doorHoldTimer = 0;
          }
        }
        return true;
      }
      pendingTargetFloor = targetFloor;
      if (targetFloor === 2) {
        btn1Mesh.material = btnMat1Off;
        btn2Mesh.material = btnMat2On;
      } else {
        btn1Mesh.material = btnMat1On;
        btn2Mesh.material = btnMat2Off;
      }
      if (doorState !== "closed") {
        doorState = "closing";
      }
      return true;
    }
    return false;
  };
  const DOOR_HALF_CHORD = Math.sin(HALF_DOOR_ARC) * R_OUTER;
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    const curDist = Math.hypot(curPos.x - ELEV_CX, curPos.z - ELEV_CZ);
    const candDist = Math.hypot(candidatePos.x - ELEV_CX, candidatePos.z - ELEV_CZ);
    const inside = curDist < R_CAB - 0.1;
    if (inside) {
      if (candDist > R_CAB - playerRadius) {
        const isWestExit = candidatePos.x < ELEV_CX - R_CAB * 0.7 && Math.abs(candidatePos.z - ELEV_CZ) <= DOOR_HALF_CHORD - 0.1;
        if (doorProgress > 0.4 && isWestExit && !isMoving) {
          return false;
        }
        return true;
      }
      return false;
    } else {
      if (candDist < R_OUTER + playerRadius) {
        const isWestEntry = candidatePos.x < ELEV_CX - R_OUTER * 0.7 && Math.abs(candidatePos.z - ELEV_CZ) <= DOOR_HALF_CHORD - 0.1;
        const playerFloor = curPos.y >= 5 ? 2 : 1;
        const canEnterAtLanding = currentFloor === playerFloor && doorProgress > 0.4 && isWestEntry && !isMoving;
        if (canEnterAtLanding) {
          return false;
        }
        return true;
      }
    }
    return false;
  };
  return {
    group: elevatorGroup,
    outerShaftGroup,
    cabGroup,
    update,
    checkCollision,
    handleClick,
    isPlayerInsideCab,
    get currentFloor() {
      return currentFloor;
    },
    get isMoving() {
      return isMoving;
    },
    get isPlayerRiding() {
      return isMoving && playerWasInside;
    },
    get doorsOpen() {
      return doorState === "open" || doorProgress > 0.1;
    },
    get cabY() {
      return cabY;
    }
  };
}

// aquarium.ts
export function createAquarium({ THREE, registerProceduralCanvas }, options) {
  const tankSystemGroup = new THREE.Group();
  const initPos = options.position || new THREE.Vector3(16.5, 0, -78.1);
  tankSystemGroup.position.copy(initPos);
  const barWoodMat = new THREE.MeshStandardMaterial({
    color: "#2b1408",
    roughness: 0.35,
    metalness: 0.15
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: "#eab308",
    roughness: 0.2,
    metalness: 0.85
  });
  const marbleCounterMat = new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.15,
    metalness: 0.3
  });
  const aquaGlassMat = new THREE.MeshPhysicalMaterial({
    color: "#e0f2fe",
    transmission: 0.92,
    opacity: 0.95,
    transparent: true,
    roughness: 0.05,
    metalness: 0.1,
    ior: 1.333,
    depthWrite: false
  });
  const sandMat = new THREE.MeshStandardMaterial({
    color: "#fef08a",
    roughness: 0.85
  });
  const rockSlateMat = new THREE.MeshStandardMaterial({
    color: "#1e293b",
    roughness: 0.9,
    metalness: 0.1
  });
  const rockAccentMat = new THREE.MeshStandardMaterial({
    color: "#334155",
    roughness: 0.8,
    metalness: 0.15
  });
  const plantMat = new THREE.MeshStandardMaterial({
    color: "#15803d",
    roughness: 0.4,
    metalness: 0.1,
    side: THREE.DoubleSide
  });
  const plantBrightMat = new THREE.MeshStandardMaterial({
    color: "#4ade80",
    roughness: 0.35,
    side: THREE.DoubleSide
  });
  const neonBlueMat = new THREE.MeshStandardMaterial({
    color: "#00f0ff",
    emissive: "#00f0ff",
    emissiveIntensity: 0.8,
    roughness: 0.2,
    metalness: 0.8
  });
  const neonRedMat = new THREE.MeshStandardMaterial({
    color: "#ef4444",
    roughness: 0.3,
    metalness: 0.5
  });
  const finClearMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide
  });
  const coralPinkMat = new THREE.MeshStandardMaterial({
    color: "#ec4899",
    roughness: 0.7,
    metalness: 0.15
  });
  const coralMagentaMat = new THREE.MeshStandardMaterial({
    color: "#d946ef",
    roughness: 0.65,
    metalness: 0.15
  });
  const coralPurpleMat = new THREE.MeshStandardMaterial({
    color: "#a855f7",
    roughness: 0.75,
    metalness: 0.15
  });
  const coralCyanPlateMat = new THREE.MeshStandardMaterial({
    color: "#06b6d4",
    roughness: 0.55,
    metalness: 0.2,
    side: THREE.DoubleSide
  });
  const coralLimeMat = new THREE.MeshStandardMaterial({
    color: "#84cc16",
    roughness: 0.65,
    metalness: 0.1,
    side: THREE.DoubleSide
  });
  const starfishOrangeMat = new THREE.MeshStandardMaterial({
    color: "#f97316",
    roughness: 0.8,
    metalness: 0.05
  });
  const starfishPinkMat = new THREE.MeshStandardMaterial({
    color: "#fb7185",
    roughness: 0.8,
    metalness: 0.05
  });
  const starfishPurpleMat = new THREE.MeshStandardMaterial({
    color: "#8b5cf6",
    roughness: 0.8,
    metalness: 0.05
  });
  const crabShellMat = new THREE.MeshStandardMaterial({
    color: "#dc2626",
    roughness: 0.45,
    metalness: 0.3
  });
  const crabLegMat = new THREE.MeshStandardMaterial({
    color: "#ea580c",
    roughness: 0.4,
    metalness: 0.25
  });
  const crayfishBlueMat = new THREE.MeshStandardMaterial({
    color: "#2563eb",
    roughness: 0.4,
    metalness: 0.35
  });
  const crayfishRedMat = new THREE.MeshStandardMaterial({
    color: "#991b1b",
    roughness: 0.4,
    metalness: 0.35
  });
  const turtleShellMat = new THREE.MeshStandardMaterial({
    color: "#166534",
    roughness: 0.5,
    metalness: 0.2
  });
  const turtleAmberShellMat = new THREE.MeshStandardMaterial({
    color: "#b45309",
    roughness: 0.45,
    metalness: 0.25
  });
  const turtleSkinMat = new THREE.MeshStandardMaterial({
    color: "#4ade80",
    roughness: 0.6,
    metalness: 0.1
  });
  const turtlePlastronMat = new THREE.MeshStandardMaterial({
    color: "#fef08a",
    roughness: 0.65,
    metalness: 0.05
  });
  const redRotalaMat = new THREE.MeshStandardMaterial({
    color: "#ef4444",
    roughness: 0.45,
    metalness: 0.1,
    side: THREE.DoubleSide
  });
  const swordPlantMat = new THREE.MeshStandardMaterial({
    color: "#16a34a",
    roughness: 0.4,
    metalness: 0.1,
    side: THREE.DoubleSide
  });
  const mossBallMat = new THREE.MeshStandardMaterial({
    color: "#14532d",
    roughness: 0.95,
    metalness: 0
  });
  const barbGoldMat = new THREE.MeshStandardMaterial({
    color: "#f59e0b",
    emissive: "#d97706",
    emissiveIntensity: 0.3,
    roughness: 0.25,
    metalness: 0.5
  });
  const barbStripeMat = new THREE.MeshStandardMaterial({
    color: "#18181b",
    roughness: 0.6,
    metalness: 0.2
  });
  const barbScarletFinMat = new THREE.MeshStandardMaterial({
    color: "#ea580c",
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide
  });
  const harlequinRubyMat = new THREE.MeshStandardMaterial({
    color: "#f43f5e",
    emissive: "#e11d48",
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.6
  });
  const harlequinBlackPatchMat = new THREE.MeshStandardMaterial({
    color: "#030712",
    roughness: 0.5,
    metalness: 0.3
  });
  const harlequinRoseFinMat = new THREE.MeshStandardMaterial({
    color: "#fda4af",
    transparent: true,
    opacity: 0.75,
    roughness: 0.25,
    side: THREE.DoubleSide
  });
  const angelGoldMat = new THREE.MeshStandardMaterial({
    color: "#fbbf24",
    roughness: 0.25,
    metalness: 0.5
  });
  const angelStripeMat = new THREE.MeshStandardMaterial({
    color: "#18181b",
    roughness: 0.5,
    metalness: 0.2
  });
  const monsterSkinMat = new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.45,
    metalness: 0.7
  });
  const monsterArmorMat = new THREE.MeshStandardMaterial({
    color: "#1e293b",
    roughness: 0.35,
    metalness: 0.85
  });
  const monsterEyeMat = new THREE.MeshStandardMaterial({
    color: "#330005",
    emissive: "#220005",
    emissiveIntensity: 0.05,
    roughness: 0.1
  });
  const monsterTeethMat = new THREE.MeshStandardMaterial({
    color: "#f8fafc",
    roughness: 0.2,
    metalness: 0.1
  });
  const TANK_W = 19.6;
  const TANK_D = 2.8;
  const TANK_H = 2.4;
  const TANK_BASE_Y = 0.85;
  const barGroup = new THREE.Group();
  const barPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W, 0.15, TANK_D),
    barWoodMat
  );
  barPlinth.position.set(0, 0.075, 0);
  barGroup.add(barPlinth);
  const barBody = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W, TANK_BASE_Y - 0.15, TANK_D),
    barWoodMat
  );
  barBody.position.set(0, (TANK_BASE_Y - 0.15) / 2 + 0.15, 0);
  barGroup.add(barBody);
  const numFlutes = 76;
  const fluteStep = (TANK_W - 0.6) / numFlutes;
  for (let i = 0; i <= numFlutes; i++) {
    const fx = -(TANK_W - 0.6) / 2 + i * fluteStep;
    const flute = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, TANK_BASE_Y - 0.2, 8),
      brassMat
    );
    flute.position.set(fx, (TANK_BASE_Y - 0.2) / 2 + 0.15, TANK_D / 2 + 0.01);
    barGroup.add(flute);
  }
  const counterTop = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W + 0.04, 0.08, TANK_D + 0.12),
    marbleCounterMat
  );
  counterTop.position.set(0, TANK_BASE_Y - 0.04, 0.06);
  barGroup.add(counterTop);
  tankSystemGroup.add(barGroup);
  const tankGroup = new THREE.Group();
  tankGroup.position.set(0, TANK_BASE_Y, 0);
  const tankBaseRim = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W + 0.08, 0.08, TANK_D + 0.08),
    brassMat
  );
  tankBaseRim.position.y = 0.04;
  tankGroup.add(tankBaseRim);
  const canopyHood = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W + 0.1, 0.22, TANK_D + 0.1),
    barWoodMat
  );
  canopyHood.position.y = TANK_H + 0.11;
  tankGroup.add(canopyHood);
  const canopyRim = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W + 0.14, 0.05, TANK_D + 0.14),
    brassMat
  );
  canopyRim.position.y = TANK_H + 0.22;
  tankGroup.add(canopyRim);
  const tankPillarGeo = new THREE.BoxGeometry(0.08, TANK_H, 0.08);
  const halfW = TANK_W / 2;
  [-halfW, -halfW * 0.6, -halfW * 0.2, halfW * 0.2, halfW * 0.6, halfW].forEach((px) => {
    const pillar = new THREE.Mesh(tankPillarGeo, brassMat);
    pillar.position.set(px, TANK_H / 2, TANK_D / 2);
    tankGroup.add(pillar);
  });
  [-halfW, halfW].forEach((px) => {
    const pillar = new THREE.Mesh(tankPillarGeo, brassMat);
    pillar.position.set(px, TANK_H / 2, -TANK_D / 2);
    tankGroup.add(pillar);
  });
  const frontGlassGeo = new THREE.PlaneGeometry(TANK_W, TANK_H);
  const frontGlassMesh = new THREE.Mesh(frontGlassGeo, aquaGlassMat);
  frontGlassMesh.position.set(0, TANK_H / 2, TANK_D / 2);
  frontGlassMesh.name = "AquariumFrontGlass";
  tankGroup.add(frontGlassMesh);
  const oceanCanvas = document.createElement("canvas");
  oceanCanvas.width = 2048;
  oceanCanvas.height = 1024;
  const oCtx = oceanCanvas.getContext("2d");
  if (oCtx) {
    const vGrad = oCtx.createLinearGradient(0, 0, 0, 1024);
    vGrad.addColorStop(0, "#38bdf8");
    vGrad.addColorStop(0.18, "#0284c7");
    vGrad.addColorStop(0.42, "#0369a1");
    vGrad.addColorStop(0.7, "#075985");
    vGrad.addColorStop(0.9, "#082f49");
    vGrad.addColorStop(1, "#04192b");
    oCtx.fillStyle = vGrad;
    oCtx.fillRect(0, 0, 2048, 1024);
    oCtx.save();
    for (let r = 0; r < 24; r++) {
      const startX = 80 + r * 85 + Math.sin(r * 1.5) * 40;
      const angle = 0.18 + r % 5 * 0.04;
      const beamW = 40 + r % 4 * 25;
      const rayGrad = oCtx.createLinearGradient(startX, 0, startX + Math.sin(angle) * 900, 900);
      rayGrad.addColorStop(0, "rgba(224, 242, 254, 0.40)");
      rayGrad.addColorStop(0.25, "rgba(186, 230, 253, 0.22)");
      rayGrad.addColorStop(0.6, "rgba(56, 189, 248, 0.10)");
      rayGrad.addColorStop(1, "rgba(2, 132, 199, 0.0)");
      oCtx.fillStyle = rayGrad;
      oCtx.beginPath();
      oCtx.moveTo(startX - beamW / 2, 0);
      oCtx.lineTo(startX + beamW / 2, 0);
      oCtx.lineTo(startX + beamW * 1.8 + Math.tan(angle) * 900, 900);
      oCtx.lineTo(startX - beamW * 0.8 + Math.tan(angle) * 900, 900);
      oCtx.closePath();
      oCtx.fill();
    }
    oCtx.restore();
    oCtx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let c = 0; c < 35; c++) {
      oCtx.beginPath();
      const cx = c / 35 * 2048;
      const cy = 60 + Math.sin(c * 0.8) * 40;
      oCtx.ellipse(cx, cy, 70, 22, 0.2, 0, Math.PI * 2);
      oCtx.fill();
    }
    oCtx.fillStyle = "rgba(3, 30, 50, 0.45)";
    for (let k = 0; k < 18; k++) {
      const rx = k * 120 + 30;
      const rh = 160 + k % 5 * 45;
      oCtx.beginPath();
      oCtx.ellipse(rx, 1024, 90, rh, 0, Math.PI, 0);
      oCtx.fill();
    }
    oCtx.fillStyle = "rgba(2, 20, 36, 0.65)";
    for (let k = 0; k < 28; k++) {
      const rx = k * 76 + 20;
      const rh = 90 + k % 4 * 55;
      oCtx.beginPath();
      oCtx.ellipse(rx, 1024, 55, rh, 0, Math.PI, 0);
      oCtx.fill();
    }
    for (let p = 0; p < 180; p++) {
      const px = Math.random() * 2048;
      const py = Math.random() * 950;
      const pr = 1 + Math.random() * 2.5;
      const pAlpha = 0.2 + Math.random() * 0.55;
      oCtx.fillStyle = `rgba(186, 230, 253, ${pAlpha})`;
      oCtx.beginPath();
      oCtx.arc(px, py, pr, 0, Math.PI * 2);
      oCtx.fill();
    }
  }
  const oceanBackdropTex = new THREE.CanvasTexture(oceanCanvas);
  registerProceduralCanvas("aquarium", "ocean-backdrop", "Ocean Backdrop", oceanCanvas);
  oceanBackdropTex.colorSpace = THREE.SRGBColorSpace;
  oceanBackdropTex.wrapS = THREE.ClampToEdgeWrapping;
  oceanBackdropTex.wrapT = THREE.ClampToEdgeWrapping;
  const rearBackingMat = new THREE.MeshBasicMaterial({
    map: oceanBackdropTex,
    fog: false,
    side: THREE.DoubleSide
  });
  const rearBacking = new THREE.Mesh(frontGlassGeo, rearBackingMat);
  rearBacking.position.set(0, TANK_H / 2, -TANK_D / 2 + 0.01);
  tankGroup.add(rearBacking);
  const sideGlassGeo = new THREE.PlaneGeometry(TANK_D, TANK_H);
  const leftGlass = new THREE.Mesh(sideGlassGeo, rearBackingMat);
  leftGlass.position.set(-TANK_W / 2 + 0.01, TANK_H / 2, 0);
  leftGlass.rotation.y = Math.PI / 2;
  tankGroup.add(leftGlass);
  const rightGlass = new THREE.Mesh(sideGlassGeo, rearBackingMat);
  rightGlass.position.set(TANK_W / 2 - 0.01, TANK_H / 2, 0);
  rightGlass.rotation.y = -Math.PI / 2;
  tankGroup.add(rightGlass);
  const sandMesh = new THREE.Mesh(
    new THREE.BoxGeometry(TANK_W - 0.04, 0.14, TANK_D - 0.04),
    sandMat
  );
  sandMesh.position.set(0, 0.07, 0);
  tankGroup.add(sandMesh);
  const waterSurfaceMat = new THREE.MeshStandardMaterial({
    color: "#38bdf8",
    roughness: 0.1,
    metalness: 0.3,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide
  });
  const waterSurface = new THREE.Mesh(
    new THREE.PlaneGeometry(TANK_W - 0.04, TANK_D - 0.04),
    waterSurfaceMat
  );
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.set(0, TANK_H - 0.08, 0);
  tankGroup.add(waterSurface);
  const lightColors = ["#38bdf8", "#00f0ff", "#38bdf8", "#00f0ff"];
  const lightXPos = [-6.5, -2.2, 2.2, 6.5];
  lightXPos.forEach((lx, idx) => {
    const aLight = new THREE.PointLight(lightColors[idx], 3, 9);
    aLight.position.set(lx, TANK_H - 0.15, 0);
    tankGroup.add(aLight);
  });
  const deepBlueLight = new THREE.PointLight("#0284c7", 2.8, 12);
  deepBlueLight.position.set(0, TANK_H / 2, -0.6);
  tankGroup.add(deepBlueLight);
  const monsterTerrorLight = new THREE.PointLight("#ef4444", 0, 16);
  monsterTerrorLight.position.set(-6.5, 1.2, 0);
  tankGroup.add(monsterTerrorLight);
  const caveGroup = new THREE.Group();
  caveGroup.position.set(-6.8, 0.14, -0.2);
  const caveArchLeft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7, 1), rockSlateMat);
  caveArchLeft.scale.set(1.2, 1.4, 0.9);
  caveArchLeft.position.set(-0.85, 0.55, -0.1);
  caveGroup.add(caveArchLeft);
  const caveArchRight = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), rockSlateMat);
  caveArchRight.scale.set(1, 1.3, 0.9);
  caveArchRight.position.set(0.75, 0.5, 0.1);
  caveGroup.add(caveArchRight);
  const caveRoof = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 1), rockAccentMat);
  caveRoof.scale.set(1.6, 0.85, 1.1);
  caveRoof.position.set(0, 1.05, 0);
  caveGroup.add(caveRoof);
  const caveFrontCurtain = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 1), rockSlateMat);
  caveFrontCurtain.scale.set(1.1, 1.2, 0.7);
  caveFrontCurtain.position.set(0.1, 0.48, 0.45);
  caveGroup.add(caveFrontCurtain);
  const caveInteriorDark = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.9, 1),
    new THREE.MeshBasicMaterial({ color: "#010409" })
  );
  caveInteriorDark.position.set(-0.25, 0.48, -0.2);
  caveGroup.add(caveInteriorDark);
  tankGroup.add(caveGroup);
  const reefClusters = [
    { x: -2.8, y: 0.45, z: -0.35, r: 0.6, s: [1.2, 1, 0.8] },
    { x: 1.5, y: 0.5, z: 0.25, r: 0.65, s: [0.9, 1.3, 0.8] },
    { x: 5.5, y: 0.42, z: -0.3, r: 0.55, s: [1.1, 0.9, 0.7] },
    { x: 8.2, y: 0.6, z: 0.15, r: 0.7, s: [0.85, 1.4, 0.8] },
    { x: -0.5, y: 0.25, z: 0.4, r: 0.35, s: [1, 0.8, 0.8] },
    { x: 2, y: 0.22, z: 0.45, r: 0.3, s: [1, 0.8, 0.8] }
  ];
  reefClusters.forEach(({ x, y, z, r, s }) => {
    const rMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), rockSlateMat);
    rMesh.scale.set(s[0], s[1], s[2]);
    rMesh.position.set(x, y, z);
    tankGroup.add(rMesh);
  });
  const createPinkCoralMound = (cx, cy, cz, radius) => {
    const moundGroup = new THREE.Group();
    moundGroup.position.set(cx, cy, cz);
    const baseMound = new THREE.Mesh(new THREE.DodecahedronGeometry(radius, 2), coralPinkMat);
    baseMound.scale.set(1.2, 0.9, 1.1);
    moundGroup.add(baseMound);
    for (let b = 0; b < 7; b++) {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.38, 8, 8), coralMagentaMat);
      const kAngle = b / 7 * Math.PI * 2;
      knob.position.set(
        Math.cos(kAngle) * radius * 0.65,
        radius * 0.45 + b % 2 * 0.08,
        Math.sin(kAngle) * radius * 0.55
      );
      moundGroup.add(knob);
    }
    tankGroup.add(moundGroup);
  };
  createPinkCoralMound(-4.8, 0.36, -0.15, 0.42);
  createPinkCoralMound(0.2, 0.32, 0.35, 0.36);
  createPinkCoralMound(4.6, 0.38, -0.1, 0.46);
  createPinkCoralMound(7.6, 0.4, 0.2, 0.38);
  const createBranchingStaghorn = (cx, cy, cz, mat, scale) => {
    const coralGroup = new THREE.Group();
    coralGroup.position.set(cx, cy, cz);
    coralGroup.scale.set(scale, scale, scale);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.38, 8), mat);
    trunk.position.y = 0.19;
    coralGroup.add(trunk);
    const branchConfigs = [
      { len: 0.32, rz: 0.45, rx: 0.2, y: 0.25, x: 0.08, z: 0.04 },
      { len: 0.36, rz: -0.5, rx: -0.15, y: 0.22, x: -0.09, z: -0.03 },
      { len: 0.28, rz: 0.15, rx: -0.45, y: 0.28, x: 0.02, z: -0.08 },
      { len: 0.3, rz: -0.2, rx: 0.4, y: 0.3, x: -0.03, z: 0.09 },
      { len: 0.24, rz: 0.65, rx: -0.3, y: 0.36, x: 0.12, z: -0.06 },
      { len: 0.22, rz: -0.6, rx: 0.35, y: 0.38, x: -0.14, z: 0.08 }
    ];
    branchConfigs.forEach(({ len, rz, rx, y, x, z }) => {
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.035, len, 6), mat);
      branch.position.set(x, y + len / 2, z);
      branch.rotation.set(rx, 0, rz);
      coralGroup.add(branch);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), mat);
      tip.position.set(x + Math.sin(rz) * len * 0.5, y + len, z - Math.sin(rx) * len * 0.5);
      coralGroup.add(tip);
    });
    tankGroup.add(coralGroup);
  };
  createBranchingStaghorn(-3.5, 0.14, 0.25, coralPurpleMat, 1.25);
  createBranchingStaghorn(-1.8, 0.14, -0.3, coralPurpleMat, 1.1);
  createBranchingStaghorn(2.6, 0.14, -0.25, coralPurpleMat, 1.3);
  createBranchingStaghorn(6.2, 0.14, 0.3, coralMagentaMat, 1.15);
  const createTablePlateCoral = (cx, cy, cz, mat) => {
    const tableGroup = new THREE.Group();
    tableGroup.position.set(cx, cy, cz);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.45, 8), rockSlateMat);
    stem.position.y = 0.225;
    tableGroup.add(stem);
    const plateTiers = [
      { r: 0.38, y: 0.32, rx: 0.12, rz: -0.08 },
      { r: 0.48, y: 0.44, rx: -0.08, rz: 0.1 },
      { r: 0.32, y: 0.54, rx: 0.15, rz: 0.05 }
    ];
    plateTiers.forEach(({ r, y, rx, rz }) => {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.95, 0.03, 16), mat);
      plate.position.set(0, y, 0);
      plate.rotation.set(rx, 0, rz);
      tableGroup.add(plate);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(r, 0.015, 6, 16), mat);
      lip.position.set(0, y + 0.01, 0);
      lip.rotation.set(Math.PI / 2 + rx, 0, rz);
      tableGroup.add(lip);
    });
    tankGroup.add(tableGroup);
  };
  createTablePlateCoral(-2.5, 0.14, 0.35, coralCyanPlateMat);
  createTablePlateCoral(3.5, 0.14, -0.35, coralLimeMat);
  createTablePlateCoral(8.5, 0.14, -0.2, coralCyanPlateMat);
  const createAmazonSword = (cx, cz) => {
    const sGroup = new THREE.Group();
    sGroup.position.set(cx, 0.14, cz);
    for (let l = 0; l < 9; l++) {
      const leafH = 0.85 + Math.random() * 0.45;
      const leafW = 0.08 + Math.random() * 0.03;
      const leafGeo = new THREE.PlaneGeometry(leafW, leafH, 1, 4);
      const leafMesh = new THREE.Mesh(leafGeo, swordPlantMat);
      const angle = l / 9 * Math.PI * 2;
      leafMesh.position.set(Math.cos(angle) * 0.08, leafH / 2, Math.sin(angle) * 0.08);
      leafMesh.rotation.set(0.25 + Math.random() * 0.15, angle, 0);
      sGroup.add(leafMesh);
    }
    tankGroup.add(sGroup);
  };
  createAmazonSword(-6.2, 0.35);
  createAmazonSword(-0.8, -0.35);
  createAmazonSword(4.2, 0.35);
  const createRotalaPatch = (cx, cz, count) => {
    const rGroup = new THREE.Group();
    rGroup.position.set(cx, 0.14, cz);
    for (let r = 0; r < count; r++) {
      const stemH = 0.65 + Math.random() * 0.5;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(8e-3, 0.012, stemH, 4), redRotalaMat);
      stem.position.set((Math.random() - 0.5) * 0.35, stemH / 2, (Math.random() - 0.5) * 0.3);
      stem.rotation.z = (Math.random() - 0.5) * 0.2;
      rGroup.add(stem);
    }
    tankGroup.add(rGroup);
  };
  createRotalaPatch(-3.8, -0.25, 22);
  createRotalaPatch(2.2, 0.3, 20);
  createRotalaPatch(7.2, -0.2, 24);
  [
    { x: -5, z: 0.55, r: 0.14 },
    { x: -1.5, z: 0.6, r: 0.18 },
    { x: 0.8, z: 0.5, r: 0.12 },
    { x: 3.2, z: 0.65, r: 0.16 },
    { x: 6.8, z: 0.55, r: 0.15 }
  ].forEach(({ x, z, r }) => {
    const moss = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 2), mossBallMat);
    moss.scale.set(1.1, 0.85, 1);
    moss.position.set(x, 0.14 + r * 0.8, z);
    tankGroup.add(moss);
  });
  const animatedPlantRibbons = [];
  const createPlantCluster = (cx, cz, count, maxH) => {
    const cluster = new THREE.Group();
    cluster.position.set(cx, 0.14, cz);
    for (let p = 0; p < count; p++) {
      const pHeight = maxH * (0.65 + Math.random() * 0.35);
      const leafGeo = new THREE.PlaneGeometry(0.05, pHeight, 1, 5);
      const leafMesh = new THREE.Mesh(leafGeo, Math.random() > 0.4 ? plantMat : plantBrightMat);
      leafMesh.position.set(
        (Math.random() - 0.5) * 0.45,
        pHeight / 2,
        (Math.random() - 0.5) * 0.35
      );
      leafMesh.rotation.y = Math.random() * Math.PI;
      cluster.add(leafMesh);
      animatedPlantRibbons.push({
        mesh: leafMesh,
        baseY: leafMesh.position.y,
        phase: Math.random() * Math.PI * 2
      });
    }
    tankGroup.add(cluster);
  };
  createPlantCluster(-8.5, 0.2, 16, 1.6);
  createPlantCluster(-4.5, -0.2, 18, 1.75);
  createPlantCluster(-1, 0.3, 14, 1.5);
  createPlantCluster(3, -0.25, 20, 1.8);
  createPlantCluster(6.8, 0.2, 16, 1.65);
  createPlantCluster(9.2, -0.2, 18, 1.7);
  const BUBBLE_COUNT = 60;
  const bubbleGeo = new THREE.SphereGeometry(0.015, 8, 8);
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: "#e0f2fe",
    roughness: 0.1,
    transmission: 0.85,
    transparent: true,
    opacity: 0.75
  });
  const bubbles = [];
  const bubbleSources = [-7.8, -3.2, 2.5, 7.5];
  for (let b = 0; b < BUBBLE_COUNT; b++) {
    const srcX = bubbleSources[b % bubbleSources.length];
    const bMesh = new THREE.Mesh(bubbleGeo, bubbleMat);
    const bScale = 0.5 + Math.random() * 1.5;
    bMesh.scale.set(bScale, bScale, bScale);
    bMesh.position.set(
      srcX + (Math.random() - 0.5) * 0.2,
      0.15 + Math.random() * (TANK_H - 0.3),
      -0.4 + (Math.random() - 0.5) * 0.25
    );
    tankGroup.add(bMesh);
    bubbles.push({
      mesh: bMesh,
      speedY: 0.45 + Math.random() * 0.55,
      baseX: srcX,
      baseZ: -0.4
    });
  }
  const createStarfish = (cx, cy, cz, mat, rotX, rotY, rotZ, scale) => {
    const sGroup = new THREE.Group();
    sGroup.position.set(cx, cy, cz);
    sGroup.rotation.set(rotX, rotY, rotZ);
    sGroup.scale.set(scale, scale, scale);
    const centerDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.02, 10), mat);
    sGroup.add(centerDisc);
    for (let r = 0; r < 5; r++) {
      const angle = r / 5 * Math.PI * 2;
      const arm = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.14, 6), mat);
      arm.rotation.z = -Math.PI / 2;
      arm.rotation.y = angle;
      arm.position.set(Math.cos(angle) * 0.08, 0, Math.sin(angle) * 0.08);
      sGroup.add(arm);
    }
    tankGroup.add(sGroup);
  };
  createStarfish(-5.2, 0.16, 0.65, starfishOrangeMat, 0, 0.4, 0, 1.1);
  createStarfish(-2.2, 0.16, 0.7, starfishPinkMat, 0, -0.6, 0, 0.95);
  createStarfish(0.8, 0.16, 0.55, starfishPurpleMat, 0, 1.2, 0, 1.2);
  createStarfish(3.5, 0.16, 0.65, starfishOrangeMat, 0, -0.2, 0, 1);
  createStarfish(6.8, 0.16, 0.58, starfishPinkMat, 0, 0.8, 0, 1.15);
  const createGlassStarfish = (gx, gy, mat, scale, twistAngle) => {
    const sGroup = new THREE.Group();
    sGroup.position.set(gx, gy, TANK_D / 2 - 0.012);
    sGroup.rotation.z = twistAngle;
    sGroup.scale.set(scale, scale, scale);
    const centerDiscGeo = new THREE.CylinderGeometry(0.04, 0.048, 0.016, 12);
    centerDiscGeo.rotateX(Math.PI / 2);
    const centerDisc = new THREE.Mesh(centerDiscGeo, mat);
    sGroup.add(centerDisc);
    const suctionRing = new THREE.Mesh(
      new THREE.RingGeometry(0.012, 0.026, 12),
      new THREE.MeshBasicMaterial({ color: "#fef08a", side: THREE.DoubleSide })
    );
    suctionRing.position.set(0, 0, 9e-3);
    sGroup.add(suctionRing);
    for (let r = 0; r < 5; r++) {
      const armAngle = r / 5 * Math.PI * 2;
      const armGeo = new THREE.ConeGeometry(0.03, 0.16, 8);
      armGeo.rotateZ(-Math.PI / 2);
      armGeo.rotateZ(armAngle);
      const armMesh = new THREE.Mesh(armGeo, mat);
      const armDist = 0.09;
      armMesh.position.set(
        Math.cos(armAngle) * armDist,
        Math.sin(armAngle) * armDist,
        0
      );
      sGroup.add(armMesh);
      for (let dot = 1; dot <= 3; dot++) {
        const dotDist = 0.04 + dot * 0.035;
        const tubeDot = new THREE.Mesh(
          new THREE.CircleGeometry(55e-4, 6),
          new THREE.MeshBasicMaterial({ color: "#fffbeb", side: THREE.DoubleSide })
        );
        tubeDot.position.set(
          Math.cos(armAngle) * dotDist,
          Math.sin(armAngle) * dotDist,
          9e-3
        );
        sGroup.add(tubeDot);
      }
    }
    tankGroup.add(sGroup);
  };
  createGlassStarfish(-5.8, 0.85, starfishOrangeMat, 1.15, 0.35);
  createGlassStarfish(-3.8, 1.25, starfishPinkMat, 1.05, -0.4);
  createGlassStarfish(-1.5, 0.65, starfishPurpleMat, 1.2, 0.75);
  createGlassStarfish(0.8, 1.4, starfishOrangeMat, 1.1, -0.2);
  createGlassStarfish(2.8, 0.9, starfishPinkMat, 1, 0.45);
  createGlassStarfish(5.2, 1.15, starfishPurpleMat, 1.25, -0.6);
  createGlassStarfish(7.5, 0.75, starfishOrangeMat, 1.1, 0.15);
  const animatedCrabs = [];
  const createLittleCrab = (initX, initZ, minX, maxX, colorMat) => {
    const cGroup = new THREE.Group();
    cGroup.position.set(initX, 0.15, initZ);
    cGroup.scale.set(0.28, 0.28, 0.28);
    const carapace = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.09), colorMat);
    cGroup.add(carapace);
    [-0.035, 0.035].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), monsterTeethMat);
      eye.position.set(ex, 0.032, 0.045);
      cGroup.add(eye);
    });
    const clawPivotL = new THREE.Group();
    clawPivotL.position.set(-0.065, 0.01, 0.04);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.02, 0.05), crabLegMat);
    armL.position.set(-0.02, 0, 0.025);
    clawPivotL.add(armL);
    const pincerL = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 6), colorMat);
    pincerL.rotation.x = Math.PI / 2;
    pincerL.position.set(-0.035, 0, 0.065);
    clawPivotL.add(pincerL);
    cGroup.add(clawPivotL);
    const clawPivotR = new THREE.Group();
    clawPivotR.position.set(0.065, 0.01, 0.04);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.02, 0.05), crabLegMat);
    armR.position.set(0.02, 0, 0.025);
    clawPivotR.add(armR);
    const pincerR = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 6), colorMat);
    pincerR.rotation.x = Math.PI / 2;
    pincerR.position.set(0.035, 0, 0.065);
    clawPivotR.add(pincerR);
    cGroup.add(clawPivotR);
    for (let leg = 0; leg < 3; leg++) {
      const legGeo = new THREE.CylinderGeometry(7e-3, 5e-3, 0.07, 4);
      const lL = new THREE.Mesh(legGeo, crabLegMat);
      lL.rotation.z = Math.PI / 3;
      lL.position.set(-0.075, -0.01, -0.025 + leg * 0.025);
      cGroup.add(lL);
      const lR = new THREE.Mesh(legGeo, crabLegMat);
      lR.rotation.z = -Math.PI / 3;
      lR.position.set(0.075, -0.01, -0.025 + leg * 0.025);
      cGroup.add(lR);
    }
    tankGroup.add(cGroup);
    return {
      group: cGroup,
      clawL: clawPivotL,
      clawR: clawPivotR,
      minX,
      maxX,
      speed: 0.12 + Math.random() * 0.08,
      dir: Math.random() > 0.5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      baseZ: initZ
    };
  };
  animatedCrabs.push(createLittleCrab(-4.2, 0.5, -5.5, -3, crabShellMat));
  animatedCrabs.push(createLittleCrab(0.5, 0.6, -0.8, 1.8, crabShellMat));
  animatedCrabs.push(createLittleCrab(5.5, 0.45, 4.2, 7, crabShellMat));
  const animatedCrayfish = [];
  const createLittleCrayfish = (initX, initZ, minX, maxX, colorMat) => {
    const cfGroup = new THREE.Group();
    cfGroup.position.set(initX, 0.15, initZ);
    cfGroup.scale.set(0.32, 0.32, 0.32);
    const carapace = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.14, 8), colorMat);
    carapace.rotation.x = Math.PI / 2;
    cfGroup.add(carapace);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.07);
    const tailSeg = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), colorMat);
    tailSeg.rotation.x = -Math.PI / 2;
    tailSeg.position.set(0, 0, -0.06);
    tailPivot.add(tailSeg);
    const fanGeo = new THREE.PlaneGeometry(0.09, 0.06);
    const fanMesh = new THREE.Mesh(fanGeo, colorMat);
    fanMesh.rotation.x = -Math.PI / 2;
    fanMesh.position.set(0, 0, -0.12);
    tailPivot.add(fanMesh);
    cfGroup.add(tailPivot);
    [-0.015, 0.015].forEach((ax, idx) => {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(3e-3, 1e-3, 0.22, 4), colorMat);
      ant.position.set(ax, 0.015, 0.15);
      ant.rotation.x = Math.PI / 3;
      ant.rotation.y = idx === 0 ? -0.25 : 0.25;
      cfGroup.add(ant);
    });
    const clawPivotL = new THREE.Group();
    clawPivotL.position.set(-0.04, 0.01, 0.06);
    const pincerL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.09), colorMat);
    pincerL.position.set(-0.02, 0, 0.05);
    clawPivotL.add(pincerL);
    cfGroup.add(clawPivotL);
    const clawPivotR = new THREE.Group();
    clawPivotR.position.set(0.04, 0.01, 0.06);
    const pincerR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.09), colorMat);
    pincerR.position.set(0.02, 0, 0.05);
    clawPivotR.add(pincerR);
    cfGroup.add(clawPivotR);
    tankGroup.add(cfGroup);
    return {
      group: cfGroup,
      clawL: clawPivotL,
      clawR: clawPivotR,
      tailFan: tailPivot,
      minX,
      maxX,
      speed: 0.1 + Math.random() * 0.06,
      dir: Math.random() > 0.5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      baseZ: initZ
    };
  };
  animatedCrayfish.push(createLittleCrayfish(-2, 0.35, -3.2, -0.8, crayfishBlueMat));
  animatedCrayfish.push(createLittleCrayfish(3, 0.4, 1.8, 4.5, crayfishRedMat));
  const shrimpMat = new THREE.MeshPhysicalMaterial({
    color: "#f43f5e",
    transmission: 0.85,
    opacity: 0.9,
    transparent: true,
    roughness: 0.2,
    ior: 1.35
  });
  const animatedShrimps = [];
  const createLittleShrimp = (initX, initY, minX, maxX) => {
    const sGroup = new THREE.Group();
    const initZ = (Math.random() - 0.5) * 0.8;
    sGroup.position.set(initX, initY, initZ);
    sGroup.scale.set(0.25, 0.25, 0.25);
    const bodyGeo = new THREE.CylinderGeometry(0.025, 0.035, 0.12, 6);
    bodyGeo.rotateX(Math.PI / 2.5);
    const bodyMesh = new THREE.Mesh(bodyGeo, shrimpMat);
    sGroup.add(bodyMesh);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, -0.01, -0.06);
    const tailSeg = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.1, 6), shrimpMat);
    tailSeg.rotation.x = -Math.PI / 3;
    tailSeg.position.set(0, -0.02, -0.04);
    tailPivot.add(tailSeg);
    sGroup.add(tailPivot);
    [-0.01, 0.01].forEach((ax) => {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(1e-3, 5e-4, 0.28, 4), shrimpMat);
      ant.position.set(ax, 0.02, 0.12);
      ant.rotation.x = Math.PI / 4;
      sGroup.add(ant);
    });
    tankGroup.add(sGroup);
    return {
      group: sGroup,
      tailFan: tailPivot,
      minX,
      maxX,
      speed: 0.15 + Math.random() * 0.1,
      dir: Math.random() > 0.5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      baseY: initY,
      baseZ: initZ
    };
  };
  animatedShrimps.push(createLittleShrimp(-6, 0.45, -7.5, -4.8));
  animatedShrimps.push(createLittleShrimp(-1.5, 0.55, -2.8, -0.2));
  animatedShrimps.push(createLittleShrimp(4.5, 0.6, 3.2, 5.8));
  animatedShrimps.push(createLittleShrimp(7.2, 0.52, 6, 8.4));
  const animatedTurtles = [];
  const createSwimmingTurtle = (centerX, baseY, baseZ, amplitudeX, speed, shellMat, scale) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(centerX, baseY, baseZ);
    tGroup.scale.set(scale, scale, scale);
    const carapaceGeo = new THREE.SphereGeometry(0.24, 16, 12);
    carapaceGeo.scale(1, 0.48, 1.25);
    const carapace = new THREE.Mesh(carapaceGeo, shellMat);
    tGroup.add(carapace);
    const plastronGeo = new THREE.SphereGeometry(0.22, 16, 12);
    plastronGeo.scale(0.95, 0.18, 1.15);
    const plastron = new THREE.Mesh(plastronGeo, turtlePlastronMat);
    plastron.position.y = -0.06;
    tGroup.add(plastron);
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.02, 0.3);
    const headMesh = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.14, 10), turtleSkinMat);
    headMesh.rotation.x = Math.PI / 2;
    headPivot.add(headMesh);
    [-0.045, 0.045].forEach((hx) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 6, 6), monsterTeethMat);
      eye.position.set(hx, 0.02, 0.04);
      headPivot.add(eye);
    });
    tGroup.add(headPivot);
    const createFrontFlipper = (isLeft) => {
      const fPivot = new THREE.Group();
      fPivot.position.set(isLeft ? -0.18 : 0.18, -0.02, 0.16);
      const flipperShape = new THREE.Shape();
      flipperShape.moveTo(0, 0);
      flipperShape.lineTo(isLeft ? -0.32 : 0.32, 0.08);
      flipperShape.lineTo(isLeft ? -0.42 : 0.42, -0.06);
      flipperShape.lineTo(isLeft ? -0.18 : 0.18, -0.14);
      flipperShape.closePath();
      const fMesh = new THREE.Mesh(new THREE.ShapeGeometry(flipperShape), turtleSkinMat);
      fMesh.rotation.x = Math.PI / 2;
      fPivot.add(fMesh);
      return fPivot;
    };
    const flipperFL = createFrontFlipper(true);
    tGroup.add(flipperFL);
    const flipperFR = createFrontFlipper(false);
    tGroup.add(flipperFR);
    const createRearFlipper = (isLeft) => {
      const rPivot = new THREE.Group();
      rPivot.position.set(isLeft ? -0.12 : 0.12, -0.04, -0.24);
      const rMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.16), turtleSkinMat);
      rMesh.rotation.x = Math.PI / 2;
      rMesh.rotation.z = isLeft ? 0.35 : -0.35;
      rPivot.add(rMesh);
      return rPivot;
    };
    const flipperBL = createRearFlipper(true);
    tGroup.add(flipperBL);
    const flipperBR = createRearFlipper(false);
    tGroup.add(flipperBR);
    tankGroup.add(tGroup);
    return {
      group: tGroup,
      flipperFL,
      flipperFR,
      flipperBL,
      flipperBR,
      head: headPivot,
      pos: new THREE.Vector3(centerX, baseY, baseZ),
      speed,
      phase: Math.random() * Math.PI * 2,
      amplitudeX,
      centerX,
      swimFreq: 2.2 + Math.random() * 0.6
    };
  };
  animatedTurtles.push(createSwimmingTurtle(-3.5, 1.45, 0.1, 4.2, 0.22, turtleShellMat, 0.85));
  animatedTurtles.push(createSwimmingTurtle(4.2, 1.05, -0.15, 3.8, 0.25, turtleAmberShellMat, 0.9));
  const createNeonTetraMesh = () => {
    const fGroup = new THREE.Group();
    const bodyGeo = new THREE.ConeGeometry(0.035, 0.16, 12);
    bodyGeo.rotateX(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, neonBlueMat);
    fGroup.add(bodyMesh);
    const stripeGeo = new THREE.BoxGeometry(0.015, 0.012, 0.12);
    const stripeMesh = new THREE.Mesh(stripeGeo, neonBlueMat);
    stripeMesh.position.set(0, 0.012, 0);
    fGroup.add(stripeMesh);
    const bellyGeo = new THREE.BoxGeometry(0.018, 0.014, 0.08);
    const bellyMesh = new THREE.Mesh(bellyGeo, neonRedMat);
    bellyMesh.position.set(0, -0.012, -0.02);
    fGroup.add(bellyMesh);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.08);
    const caudalFinGeo = new THREE.BufferGeometry();
    const cVertices = new Float32Array([
      0,
      0,
      0,
      0,
      0.045,
      -0.065,
      0,
      -0.045,
      -0.065
    ]);
    caudalFinGeo.setAttribute("position", new THREE.BufferAttribute(cVertices, 3));
    caudalFinGeo.computeVertexNormals();
    const caudalFin = new THREE.Mesh(caudalFinGeo, neonRedMat);
    tailPivot.add(caudalFin);
    fGroup.add(tailPivot);
    const pecGeo = new THREE.PlaneGeometry(0.025, 0.035);
    const pecL = new THREE.Mesh(pecGeo, finClearMat);
    pecL.position.set(-0.03, -0.01, 0.02);
    pecL.rotation.y = -0.4;
    fGroup.add(pecL);
    const pecR = new THREE.Mesh(pecGeo, finClearMat);
    pecR.position.set(0.03, -0.01, 0.02);
    pecR.rotation.y = 0.4;
    fGroup.add(pecR);
    const dorsalFin = new THREE.Mesh(new THREE.PlaneGeometry(0.025, 0.04), finClearMat);
    dorsalFin.position.set(0, 0.045, -0.02);
    dorsalFin.rotation.x = -0.2;
    fGroup.add(dorsalFin);
    return { group: fGroup, tail: tailPivot, pecL, pecR };
  };
  const createAngelfishMesh = () => {
    const fGroup = new THREE.Group();
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(0, 0.12);
    bodyShape.lineTo(0.12, 0);
    bodyShape.lineTo(0, -0.12);
    bodyShape.lineTo(-0.14, 0);
    bodyShape.closePath();
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01 });
    bodyGeo.rotateY(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, angelGoldMat);
    fGroup.add(bodyMesh);
    [-0.03, 0.04].forEach((bz) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.018), angelStripeMat);
      bar.position.set(0, 0, bz);
      fGroup.add(bar);
    });
    const dorsalShape = new THREE.Shape();
    dorsalShape.moveTo(0, 0);
    dorsalShape.lineTo(0.02, 0.28);
    dorsalShape.lineTo(-0.06, 0);
    dorsalShape.closePath();
    const dorsalMesh = new THREE.Mesh(new THREE.ShapeGeometry(dorsalShape), angelGoldMat);
    dorsalMesh.rotation.y = Math.PI / 2;
    dorsalMesh.position.set(0, 0.1, 0.02);
    fGroup.add(dorsalMesh);
    const ventralShape = new THREE.Shape();
    ventralShape.moveTo(0, 0);
    ventralShape.lineTo(0.01, -0.32);
    ventralShape.lineTo(-0.04, 0);
    ventralShape.closePath();
    const ventralMesh = new THREE.Mesh(new THREE.ShapeGeometry(ventralShape), angelGoldMat);
    ventralMesh.rotation.y = Math.PI / 2;
    ventralMesh.position.set(0, -0.1, 0.02);
    fGroup.add(ventralMesh);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.14);
    const tailFinGeo = new THREE.BufferGeometry();
    const tVerts = new Float32Array([
      0,
      0,
      0,
      0,
      0.12,
      -0.16,
      0,
      -0.12,
      -0.16
    ]);
    tailFinGeo.setAttribute("position", new THREE.BufferAttribute(tVerts, 3));
    tailFinGeo.computeVertexNormals();
    const tailFin = new THREE.Mesh(tailFinGeo, angelGoldMat);
    tailPivot.add(tailFin);
    fGroup.add(tailPivot);
    const pecGeo = new THREE.PlaneGeometry(0.04, 0.08);
    const pecL = new THREE.Mesh(pecGeo, finClearMat);
    pecL.position.set(-0.025, -0.02, 0.04);
    pecL.rotation.y = -0.5;
    fGroup.add(pecL);
    const pecR = new THREE.Mesh(pecGeo, finClearMat);
    pecR.position.set(0.025, -0.02, 0.04);
    pecR.rotation.y = 0.5;
    fGroup.add(pecR);
    fGroup.scale.set(0.85, 0.85, 0.85);
    return { group: fGroup, tail: tailPivot, pecL, pecR };
  };
  const createTigerBarbMesh = () => {
    const fGroup = new THREE.Group();
    const barbShape = new THREE.Shape();
    barbShape.moveTo(0.08, 0);
    barbShape.lineTo(0.015, 0.052);
    barbShape.lineTo(-0.065, 0.018);
    barbShape.lineTo(-0.065, -0.018);
    barbShape.lineTo(0.015, -0.052);
    barbShape.closePath();
    const barbGeo = new THREE.ExtrudeGeometry(barbShape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 8e-3,
      bevelSize: 8e-3,
      bevelSegments: 2
    });
    barbGeo.rotateY(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(barbGeo, barbGoldMat);
    fGroup.add(bodyMesh);
    const stripeConfigs = [
      { z: 0.045, h: 0.085, w: 0.014 },
      { z: 5e-3, h: 0.11, w: 0.016 },
      { z: -0.035, h: 0.065, w: 0.014 }
    ];
    stripeConfigs.forEach(({ z, h, w }) => {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.038, h, w), barbStripeMat);
      stripe.position.set(0, 0, z);
      fGroup.add(stripe);
    });
    const dorsalShape = new THREE.Shape();
    dorsalShape.moveTo(0, 0);
    dorsalShape.lineTo(0.015, 0.075);
    dorsalShape.lineTo(-0.035, 0);
    dorsalShape.closePath();
    const dorsal = new THREE.Mesh(new THREE.ShapeGeometry(dorsalShape), barbScarletFinMat);
    dorsal.rotation.y = Math.PI / 2;
    dorsal.position.set(0, 0.048, 0.01);
    fGroup.add(dorsal);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.07);
    const tailFinGeo = new THREE.BufferGeometry();
    const tVerts = new Float32Array([
      0,
      0,
      0,
      0,
      0.055,
      -0.075,
      0,
      -0.055,
      -0.075,
      0,
      0.015,
      -0.035
    ]);
    const indices = [0, 1, 3, 0, 3, 2];
    tailFinGeo.setIndex(indices);
    tailFinGeo.setAttribute("position", new THREE.BufferAttribute(tVerts, 3));
    tailFinGeo.computeVertexNormals();
    const tailFin = new THREE.Mesh(tailFinGeo, barbScarletFinMat);
    tailPivot.add(tailFin);
    fGroup.add(tailPivot);
    const pecGeo = new THREE.PlaneGeometry(0.028, 0.045);
    const pecL = new THREE.Mesh(pecGeo, barbScarletFinMat);
    pecL.position.set(-0.025, -0.02, 0.025);
    pecL.rotation.y = -0.45;
    fGroup.add(pecL);
    const pecR = new THREE.Mesh(pecGeo, barbScarletFinMat);
    pecR.position.set(0.025, -0.02, 0.025);
    pecR.rotation.y = 0.45;
    fGroup.add(pecR);
    fGroup.scale.set(0.95, 0.95, 0.95);
    return { group: fGroup, tail: tailPivot, pecL, pecR };
  };
  const createHarlequinTetraMesh = () => {
    const fGroup = new THREE.Group();
    const hShape = new THREE.Shape();
    hShape.moveTo(0.075, 0);
    hShape.lineTo(0.025, 0.046);
    hShape.lineTo(-0.065, 0.012);
    hShape.lineTo(-0.065, -0.012);
    hShape.lineTo(0.02, -0.036);
    hShape.closePath();
    const hGeo = new THREE.ExtrudeGeometry(hShape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 6e-3,
      bevelSize: 6e-3,
      bevelSegments: 2
    });
    hGeo.rotateY(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(hGeo, harlequinRubyMat);
    fGroup.add(bodyMesh);
    const patchShape = new THREE.Shape();
    patchShape.moveTo(0, 0.025);
    patchShape.lineTo(-0.055, 0.01);
    patchShape.lineTo(-0.055, -0.01);
    patchShape.lineTo(0, -0.022);
    patchShape.closePath();
    const patchGeo = new THREE.ShapeGeometry(patchShape);
    const patchL = new THREE.Mesh(patchGeo, harlequinBlackPatchMat);
    patchL.rotation.y = Math.PI / 2;
    patchL.position.set(-0.013, 0, 0);
    fGroup.add(patchL);
    const patchR = new THREE.Mesh(patchGeo, harlequinBlackPatchMat);
    patchR.rotation.y = -Math.PI / 2;
    patchR.position.set(0.013, 0, 0);
    fGroup.add(patchR);
    const dorsal = new THREE.Mesh(new THREE.PlaneGeometry(0.028, 0.045), harlequinRoseFinMat);
    dorsal.position.set(0, 0.045, 0.01);
    dorsal.rotation.x = -0.3;
    fGroup.add(dorsal);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.07);
    const tailFinGeo = new THREE.BufferGeometry();
    const tVerts = new Float32Array([
      0,
      0,
      0,
      0,
      0.048,
      -0.065,
      0,
      -0.048,
      -0.065
    ]);
    tailFinGeo.setAttribute("position", new THREE.BufferAttribute(tVerts, 3));
    tailFinGeo.computeVertexNormals();
    const tailFin = new THREE.Mesh(tailFinGeo, harlequinRoseFinMat);
    tailPivot.add(tailFin);
    fGroup.add(tailPivot);
    const pecGeo = new THREE.PlaneGeometry(0.022, 0.038);
    const pecL = new THREE.Mesh(pecGeo, harlequinRoseFinMat);
    pecL.position.set(-0.02, -0.015, 0.02);
    pecL.rotation.y = -0.4;
    fGroup.add(pecL);
    const pecR = new THREE.Mesh(pecGeo, harlequinRoseFinMat);
    pecR.position.set(0.02, -0.015, 0.02);
    pecR.rotation.y = 0.4;
    fGroup.add(pecR);
    fGroup.scale.set(0.9, 0.9, 0.9);
    return { group: fGroup, tail: tailPivot, pecL, pecR };
  };
  const createMonsterFishMesh = () => {
    const mGroup = new THREE.Group();
    const headGeo = new THREE.ConeGeometry(0.24, 0.5, 8);
    headGeo.rotateX(Math.PI / 2);
    const headMesh = new THREE.Mesh(headGeo, monsterArmorMat);
    headMesh.position.set(0, 0, 0.28);
    mGroup.add(headMesh);
    const cranialPlates = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.4), monsterArmorMat);
    cranialPlates.position.set(0, 0.06, 0.15);
    mGroup.add(cranialPlates);
    const eyeGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const eyeL = new THREE.Mesh(eyeGeo, monsterEyeMat);
    eyeL.position.set(-0.16, 0.06, 0.36);
    mGroup.add(eyeL);
    const eyeR = new THREE.Mesh(eyeGeo, monsterEyeMat);
    eyeR.position.set(0.16, 0.06, 0.36);
    mGroup.add(eyeR);
    const jawPivot = new THREE.Group();
    jawPivot.position.set(0, -0.08, 0.24);
    const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.34), monsterArmorMat);
    lowerJaw.position.set(0, 0, 0.15);
    jawPivot.add(lowerJaw);
    for (let t = 0; t < 6; t++) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.07, 6), monsterTeethMat);
      tooth.position.set(-0.1 + t * 0.04, 0.06, 0.06 + t * 0.03);
      jawPivot.add(tooth);
    }
    mGroup.add(jawPivot);
    const torsoGeo = new THREE.CylinderGeometry(0.22, 0.15, 0.65, 12);
    torsoGeo.rotateX(Math.PI / 2);
    const torsoMesh = new THREE.Mesh(torsoGeo, monsterSkinMat);
    torsoMesh.position.set(0, 0, -0.25);
    mGroup.add(torsoMesh);
    for (let d = 0; d < 5; d++) {
      const spine = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.18 - d * 0.02, 6), monsterArmorMat);
      spine.position.set(0, 0.22, 0.1 - d * 0.14);
      spine.rotation.x = -0.3;
      mGroup.add(spine);
    }
    const tailPivot1 = new THREE.Group();
    tailPivot1.position.set(0, 0, -0.58);
    const tailSeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.1, 0.45, 10), monsterSkinMat);
    tailSeg1.rotation.x = Math.PI / 2;
    tailSeg1.position.set(0, 0, -0.225);
    tailPivot1.add(tailSeg1);
    const tailPivot2 = new THREE.Group();
    tailPivot2.position.set(0, 0, -0.45);
    const tailSeg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.055, 0.35, 10), monsterSkinMat);
    tailSeg2.rotation.x = Math.PI / 2;
    tailSeg2.position.set(0, 0, -0.175);
    tailPivot2.add(tailSeg2);
    const finBase = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.18), monsterArmorMat);
    finBase.position.set(0, 0, -0.28);
    tailPivot2.add(finBase);
    const caudalShape = new THREE.Shape();
    caudalShape.moveTo(0, 0.07);
    caudalShape.lineTo(0.14, 0.28);
    caudalShape.lineTo(0.42, 0.46);
    caudalShape.quadraticCurveTo(0.24, 0.05, 0.16, 0);
    caudalShape.quadraticCurveTo(0.25, -0.18, 0.36, -0.38);
    caudalShape.lineTo(0.14, -0.22);
    caudalShape.lineTo(0, -0.07);
    caudalShape.closePath();
    const caudalExtrudeGeo = new THREE.ExtrudeGeometry(caudalShape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 8e-3,
      bevelSize: 8e-3,
      bevelSegments: 2
    });
    caudalExtrudeGeo.translate(0, 0, -0.012);
    const monsterFinMat = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      roughness: 0.35,
      metalness: 0.85,
      side: THREE.DoubleSide
    });
    const caudalFinMesh = new THREE.Mesh(caudalExtrudeGeo, monsterFinMat);
    caudalFinMesh.rotation.y = Math.PI / 2;
    caudalFinMesh.position.set(0, 0, -0.35);
    tailPivot2.add(caudalFinMesh);
    const spineMat = monsterArmorMat;
    const ray1 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.45, 6), spineMat);
    ray1.rotation.z = Math.PI / 4;
    ray1.position.set(0, 0.2, -0.52);
    tailPivot2.add(ray1);
    const ray2 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.38, 6), spineMat);
    ray2.rotation.z = -Math.PI / 4;
    ray2.position.set(0, -0.16, -0.48);
    tailPivot2.add(ray2);
    tailPivot1.add(tailPivot2);
    mGroup.add(tailPivot1);
    const pecWingGeo = new THREE.PlaneGeometry(0.38, 0.18);
    const pecL = new THREE.Mesh(pecWingGeo, monsterArmorMat);
    pecL.position.set(-0.24, -0.06, 0.12);
    pecL.rotation.y = -0.6;
    mGroup.add(pecL);
    const pecR = new THREE.Mesh(pecWingGeo, monsterArmorMat);
    pecR.position.set(0.24, -0.06, 0.12);
    pecR.rotation.y = 0.6;
    mGroup.add(pecR);
    mGroup.scale.set(0.95, 0.95, 0.95);
    return {
      group: mGroup,
      tail1: tailPivot1,
      tail2: tailPivot2,
      jaw: jawPivot,
      pecL,
      pecR
    };
  };
  const boidList = [];
  const TANK_MIN_X = -9.2;
  const TANK_MAX_X = 9.2;
  const TANK_MIN_Y = 0.28;
  const TANK_MAX_Y = 2.1;
  const TANK_MIN_Z = -1.05;
  const TANK_MAX_Z = 1.05;
  const NEON_COUNT = 20;
  for (let i = 0; i < NEON_COUNT; i++) {
    const fishData = createNeonTetraMesh();
    tankGroup.add(fishData.group);
    const initPos2 = new THREE.Vector3(
      -5.5 + Math.random() * 2.5,
      1.15 + Math.random() * 0.6,
      (Math.random() - 0.5) * 1.2
    );
    const initVel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.8,
      (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.4
    ).normalize().multiplyScalar(0.9);
    boidList.push({
      mesh: fishData.group,
      tailMesh: fishData.tail,
      pecLeft: fishData.pecL,
      pecRight: fishData.pecR,
      pos: initPos2,
      vel: initVel,
      acc: new THREE.Vector3(),
      species: "neon",
      maxSpeed: 0.9,
      maxForce: 0.12,
      scale: 1,
      swimFreq: 9.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      targetHideSpot: new THREE.Vector3(-4.5, 0.4, 0),
      isHiding: false
    });
  }
  const BARB_COUNT = 20;
  for (let i = 0; i < BARB_COUNT; i++) {
    const fishData = createTigerBarbMesh();
    tankGroup.add(fishData.group);
    const initPos2 = new THREE.Vector3(
      -0.8 + Math.random() * 2.5,
      0.8 + Math.random() * 0.6,
      (Math.random() - 0.5) * 1.2
    );
    const initVel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.85,
      (Math.random() - 0.5) * 0.25,
      (Math.random() - 0.5) * 0.4
    ).normalize().multiplyScalar(0.95);
    boidList.push({
      mesh: fishData.group,
      tailMesh: fishData.tail,
      pecLeft: fishData.pecL,
      pecRight: fishData.pecR,
      pos: initPos2,
      vel: initVel,
      acc: new THREE.Vector3(),
      species: "barb",
      maxSpeed: 1.05,
      maxForce: 0.12,
      scale: 1,
      swimFreq: 8.5 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      targetHideSpot: new THREE.Vector3(0.5, 0.45, 0),
      isHiding: false
    });
  }
  const HARLEQUIN_COUNT = 20;
  for (let i = 0; i < HARLEQUIN_COUNT; i++) {
    const fishData = createHarlequinTetraMesh();
    tankGroup.add(fishData.group);
    const initPos2 = new THREE.Vector3(
      4.2 + Math.random() * 2.5,
      1.2 + Math.random() * 0.6,
      (Math.random() - 0.5) * 1.2
    );
    const initVel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.75,
      (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.35
    ).normalize().multiplyScalar(0.85);
    boidList.push({
      mesh: fishData.group,
      tailMesh: fishData.tail,
      pecLeft: fishData.pecL,
      pecRight: fishData.pecR,
      pos: initPos2,
      vel: initVel,
      acc: new THREE.Vector3(),
      species: "harlequin",
      maxSpeed: 0.95,
      maxForce: 0.11,
      scale: 1,
      swimFreq: 7.5 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      targetHideSpot: new THREE.Vector3(5.5, 0.4, 0),
      isHiding: false
    });
  }
  const AVOIDER_COUNT = 12;
  for (let i = 0; i < AVOIDER_COUNT; i++) {
    const fishData = createAngelfishMesh();
    tankGroup.add(fishData.group);
    const initPos2 = new THREE.Vector3(
      -8 + i / 11 * 16,
      0.8 + Math.random() * 0.9,
      (Math.random() - 0.5) * 1.4
    );
    const initVel = new THREE.Vector3(
      (Math.random() - 0.5) * 0.5,
      (Math.random() - 0.5) * 0.15,
      (Math.random() - 0.5) * 0.35
    ).normalize().multiplyScalar(0.5);
    boidList.push({
      mesh: fishData.group,
      tailMesh: fishData.tail,
      pecLeft: fishData.pecL,
      pecRight: fishData.pecR,
      pos: initPos2,
      vel: initVel,
      acc: new THREE.Vector3(),
      species: "avoider",
      maxSpeed: 0.6,
      maxForce: 0.06,
      scale: 1,
      swimFreq: 4.5 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      targetHideSpot: new THREE.Vector3(0, 0.5, 0),
      isHiding: false
    });
  }
  const monsterData = createMonsterFishMesh();
  tankGroup.add(monsterData.group);
  const CAVE_REST_POS = new THREE.Vector3(-6.9, 0.55, -0.25);
  const CAVE_MOUTH_POS = new THREE.Vector3(-5.2, 0.8, 0.15);
  const monsterPos = CAVE_REST_POS.clone();
  monsterData.group.position.copy(monsterPos);
  monsterData.group.rotation.y = -Math.PI * 0.38;
  monsterData.tail1.rotation.y = 0.65;
  monsterData.tail2.rotation.y = 0.55;
  const rockColliders = [
    { center: new THREE.Vector3(-7.65, 0.55, -0.3), radius: 0.7 },
    { center: new THREE.Vector3(-6.7, 0.48, 0.25), radius: 0.6 },
    { center: new THREE.Vector3(-6.05, 0.5, -0.1), radius: 0.65 },
    { center: new THREE.Vector3(-6.8, 1.05, -0.2), radius: 0.85 },
    { center: new THREE.Vector3(-2.8, 0.45, -0.35), radius: 0.6 },
    { center: new THREE.Vector3(1.5, 0.5, 0.25), radius: 0.65 },
    { center: new THREE.Vector3(5.5, 0.42, -0.3), radius: 0.55 },
    { center: new THREE.Vector3(8.2, 0.6, 0.15), radius: 0.7 }
  ];
  let tapCount = 0;
  let lastTapTime = 0;
  let isMonsterActive = false;
  let monsterStateTime = 0;
  const TERROR_DURATION = 30;
  const rippleMat = new THREE.MeshBasicMaterial({
    color: "#38bdf8",
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const rippleMesh = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.11, 24), rippleMat);
  rippleMesh.position.set(0, 1.2, TANK_D / 2 + 0.01);
  tankGroup.add(rippleMesh);
  let rippleAlpha = 0;
  let rippleScale = 1;
  const triggerTapVisual = () => {
    rippleAlpha = 1;
    rippleScale = 0.5;
  };
  const onGlassTap = () => {
    const now = performance.now();
    if (now - lastTapTime > 3500) {
      tapCount = 0;
    }
    tapCount++;
    lastTapTime = now;
    triggerTapVisual();
    if (tapCount === 1) {
      monsterEyeMat.color.set("#880011");
      monsterEyeMat.emissive.set("#660011");
      monsterEyeMat.emissiveIntensity = 0.5;
    } else if (tapCount === 2) {
      monsterEyeMat.color.set("#dd1122");
      monsterEyeMat.emissive.set("#cc1122");
      monsterEyeMat.emissiveIntensity = 1.5;
    } else if (tapCount >= 3) {
      tapCount = 0;
      if (!isMonsterActive) {
        isMonsterActive = true;
        monsterStateTime = 0;
        monsterEyeMat.color.set("#ff0033");
        monsterEyeMat.emissive.set("#ff0022");
        monsterEyeMat.emissiveIntensity = 5;
        boidList.forEach((boid) => {
          boid.isHiding = false;
        });
      }
      return { tapsCount: 3, isAwakened: true };
    }
    return { tapsCount: tapCount, isAwakened: false };
  };
  tankSystemGroup.add(tankGroup);
  const steerVec = new THREE.Vector3();
  const diffVec = new THREE.Vector3();
  const update = (delta, now, playerPos) => {
    if (playerPos) {
      const halfW2 = TANK_W / 2;
      const halfD = TANK_D / 2;
      const dx = Math.max(0, Math.abs(playerPos.x - tankSystemGroup.position.x) - halfW2);
      const dz = Math.max(0, Math.abs(playerPos.z - tankSystemGroup.position.z) - halfD);
      const distToTank = Math.hypot(dx, dz);
      const isNearby = distToTank <= 5;
      if (tankSystemGroup.visible !== isNearby) {
        tankSystemGroup.visible = isNearby;
      }
      if (!isNearby) {
        return;
      }
    }
    const timeSec = now * 1e-3;
    bubbles.forEach((b) => {
      b.mesh.position.y += b.speedY * delta;
      b.mesh.position.x = b.baseX + Math.sin(timeSec * 3 + b.mesh.position.y * 4) * 0.05;
      b.mesh.position.z = b.baseZ + Math.cos(timeSec * 2.5 + b.mesh.position.y * 4) * 0.05;
      if (b.mesh.position.y > TANK_H - 0.08) {
        b.mesh.position.y = 0.15;
      }
    });
    animatedPlantRibbons.forEach((p) => {
      const wave = Math.sin(timeSec * 1.8 + p.phase) * 0.09;
      p.mesh.rotation.z = wave;
    });
    animatedCrabs.forEach((crab) => {
      crab.group.position.x += crab.speed * crab.dir * delta;
      if (crab.group.position.x > crab.maxX) {
        crab.group.position.x = crab.maxX;
        crab.dir = -1;
      } else if (crab.group.position.x < crab.minX) {
        crab.group.position.x = crab.minX;
        crab.dir = 1;
      }
      crab.group.rotation.y = crab.dir > 0 ? 0.35 : -0.35;
      const clawBob = Math.sin(timeSec * 3.5 + crab.phase) * 0.22;
      crab.clawL.rotation.x = clawBob;
      crab.clawR.rotation.x = -clawBob;
    });
    animatedCrayfish.forEach((cf) => {
      cf.group.position.x += cf.speed * cf.dir * delta;
      if (cf.group.position.x > cf.maxX) {
        cf.group.position.x = cf.maxX;
        cf.dir = -1;
      } else if (cf.group.position.x < cf.minX) {
        cf.group.position.x = cf.minX;
        cf.dir = 1;
      }
      cf.group.rotation.y = cf.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      cf.tailFan.rotation.x = -0.15 + Math.sin(timeSec * 4 + cf.phase) * 0.12;
      cf.clawL.rotation.y = Math.sin(timeSec * 2.5 + cf.phase) * 0.18;
      cf.clawR.rotation.y = -Math.sin(timeSec * 2.5 + cf.phase) * 0.18;
    });
    animatedShrimps.forEach((shrimp) => {
      shrimp.group.position.x += shrimp.speed * shrimp.dir * delta;
      shrimp.group.position.y = shrimp.baseY + Math.sin(timeSec * 3 + shrimp.phase) * 0.08;
      shrimp.group.position.z = shrimp.baseZ + Math.cos(timeSec * 2.2 + shrimp.phase) * 0.06;
      if (shrimp.group.position.x > shrimp.maxX) {
        shrimp.group.position.x = shrimp.maxX;
        shrimp.dir = -1;
      } else if (shrimp.group.position.x < shrimp.minX) {
        shrimp.group.position.x = shrimp.minX;
        shrimp.dir = 1;
      }
      shrimp.group.rotation.y = shrimp.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      shrimp.tailFan.rotation.x = -0.2 + Math.sin(timeSec * 6 + shrimp.phase) * 0.25;
    });
    animatedTurtles.forEach((turtle) => {
      const tProgress = timeSec * turtle.speed + turtle.phase;
      const targetX = turtle.centerX + Math.sin(tProgress) * turtle.amplitudeX;
      const targetY = turtle.pos.y + Math.sin(tProgress * 1.8) * 0.28;
      const targetZ = turtle.pos.z + Math.cos(tProgress * 1.2) * 0.35;
      const prevX = turtle.group.position.x;
      const prevZ = turtle.group.position.z;
      turtle.group.position.set(targetX, targetY, targetZ);
      const dx = targetX - prevX;
      const dz = targetZ - prevZ;
      if (Math.hypot(dx, dz) > 1e-3) {
        const heading = Math.atan2(-dx, -dz) + Math.PI;
        turtle.group.rotation.y = THREE.MathUtils.lerp(turtle.group.rotation.y, heading, 0.08);
      }
      turtle.group.rotation.z = Math.sin(tProgress * 2) * 0.1;
      turtle.group.rotation.x = -Math.cos(tProgress * 1.8) * 0.08;
      const stroke = Math.sin(timeSec * turtle.swimFreq + turtle.phase);
      turtle.flipperFL.rotation.z = stroke * 0.45;
      turtle.flipperFR.rotation.z = -stroke * 0.45;
      turtle.flipperFL.rotation.x = stroke * 0.2;
      turtle.flipperFR.rotation.x = stroke * 0.2;
      turtle.flipperBL.rotation.z = -stroke * 0.2;
      turtle.flipperBR.rotation.z = stroke * 0.2;
      turtle.head.rotation.y = Math.sin(timeSec * 1.5 + turtle.phase) * 0.15;
    });
    if (rippleAlpha > 0.01) {
      rippleAlpha -= delta * 2.5;
      rippleScale += delta * 3.5;
      rippleMat.opacity = Math.max(0, rippleAlpha);
      rippleMesh.scale.set(rippleScale, rippleScale, 1);
    }
    if (isMonsterActive) {
      monsterStateTime += delta;
      const t = monsterStateTime;
      monsterTerrorLight.intensity = THREE.MathUtils.lerp(
        monsterTerrorLight.intensity,
        2.5 + Math.sin(timeSec * 8) * 0.9,
        0.1
      );
      if (t < 2.8) {
        const burstT = t / 2.8;
        if (burstT < 0.5) {
          monsterPos.lerpVectors(CAVE_REST_POS, CAVE_MOUTH_POS, burstT * 2);
          monsterData.group.rotation.y = THREE.MathUtils.lerp(-Math.PI * 0.38, 0.45, burstT * 2);
        } else {
          monsterPos.lerpVectors(CAVE_MOUTH_POS, new THREE.Vector3(-3.2, 1.2, 0), (burstT - 0.5) * 2);
          monsterData.group.rotation.y = THREE.MathUtils.lerp(0.45, 1.2, (burstT - 0.5) * 2);
        }
        monsterData.jaw.rotation.x = Math.sin(t * 14) * 0.45;
      } else if (t < TERROR_DURATION - 3.5) {
        const patrolX = Math.sin(t * 0.45) * 7.2;
        const patrolY = 1.2 + Math.cos(t * 1.1) * 0.45;
        const patrolZ = Math.sin(t * 0.85) * 0.55;
        const targetPos = new THREE.Vector3(patrolX, patrolY, patrolZ);
        monsterPos.lerp(targetPos, delta * 2.2);
        diffVec.subVectors(targetPos, monsterPos);
        if (diffVec.lengthSq() > 1e-3) {
          const targetRotY = Math.atan2(-diffVec.x, -diffVec.z) + Math.PI;
          monsterData.group.rotation.y = THREE.MathUtils.lerp(monsterData.group.rotation.y, targetRotY, 0.08);
        }
        monsterData.jaw.rotation.x = Math.max(0, Math.sin(t * 6) * 0.35);
      } else if (t < TERROR_DURATION) {
        const returnT = (t - (TERROR_DURATION - 3.5)) / 3.5;
        if (returnT < 0.6) {
          monsterPos.lerp(CAVE_MOUTH_POS, returnT / 0.6);
        } else {
          monsterPos.lerpVectors(CAVE_MOUTH_POS, CAVE_REST_POS, (returnT - 0.6) / 0.4);
          monsterData.group.rotation.y = THREE.MathUtils.lerp(
            monsterData.group.rotation.y,
            -Math.PI * 0.38,
            0.1
          );
        }
        monsterData.jaw.rotation.x = 0;
      } else {
        isMonsterActive = false;
        monsterStateTime = 0;
        monsterPos.copy(CAVE_REST_POS);
        monsterData.group.position.copy(CAVE_REST_POS);
        monsterData.group.rotation.y = -Math.PI * 0.38;
        monsterTerrorLight.intensity = 0;
        monsterEyeMat.color.set("#330005");
        monsterEyeMat.emissive.set("#220005");
        monsterEyeMat.emissiveIntensity = 0.05;
        boidList.forEach((boid) => {
          boid.isHiding = false;
          boid.maxSpeed = boid.species !== "avoider" ? 1.05 : 0.6;
        });
      }
      const tailSwing1 = Math.sin(t * 10) * 0.35;
      const tailSwing2 = Math.sin(t * 10 - 0.5) * 0.45;
      monsterData.tail1.rotation.y = tailSwing1;
      monsterData.tail2.rotation.y = tailSwing2;
      monsterData.pecL.rotation.z = Math.sin(t * 8) * 0.3;
      monsterData.pecR.rotation.z = -Math.sin(t * 8) * 0.3;
      monsterData.group.position.copy(monsterPos);
    } else {
      monsterPos.copy(CAVE_REST_POS);
      monsterData.group.position.copy(CAVE_REST_POS);
      monsterData.group.rotation.y = -Math.PI * 0.38;
      monsterData.tail1.rotation.y = 0.65 + Math.sin(timeSec * 1.2) * 0.04;
      monsterData.tail2.rotation.y = 0.55 + Math.sin(timeSec * 1.2 - 0.3) * 0.06;
      monsterData.jaw.rotation.x = 0;
      if (now - lastTapTime > 3500) {
        monsterEyeMat.color.set("#330005");
        monsterEyeMat.emissive.set("#220005");
        monsterEyeMat.emissiveIntensity = 0.05;
      }
    }
    for (let i = 0; i < boidList.length; i++) {
      const boid = boidList[i];
      boid.acc.set(0, 0, 0);
      for (let r = 0; r < rockColliders.length; r++) {
        const rock = rockColliders[r];
        const distToRock = boid.pos.distanceTo(rock.center);
        const avoidDist = rock.radius + (boid.species !== "avoider" ? 0.15 : 0.25);
        if (distToRock < avoidDist + 0.35 && distToRock > 1e-3) {
          diffVec.subVectors(boid.pos, rock.center).normalize();
          const avoidForce = (avoidDist + 0.35 - distToRock) * 3.5;
          boid.acc.addScaledVector(diffVec, avoidForce);
        }
      }
      if (!isMonsterActive && boid.pos.x < -5.5 && boid.pos.y < 1.3 && boid.pos.z < 0.2) {
        boid.acc.x += 2;
        boid.acc.z += 1.2;
      }
      if (isMonsterActive) {
        diffVec.subVectors(boid.pos, monsterPos);
        const distToMonster = diffVec.length();
        if (distToMonster < 1.5 && distToMonster > 0.01) {
          diffVec.normalize().multiplyScalar((1.5 - distToMonster) * 1.8);
          boid.acc.add(diffVec);
        }
      }
      if (boid.isHiding) {
        boid.vel.multiplyScalar(0.95);
      } else {
        const isSchooler = boid.species !== "avoider";
        if (isSchooler) {
          let neighborCount = 0;
          const centerOfMass = new THREE.Vector3();
          const avgVelocity = new THREE.Vector3();
          const separationForce = new THREE.Vector3();
          for (let j = 0; j < boidList.length; j++) {
            if (i === j) continue;
            const other = boidList[j];
            const d = boid.pos.distanceTo(other.pos);
            const isSameSpecies = other.species === boid.species;
            if (isSameSpecies) {
              if (d < 1.8) {
                centerOfMass.add(other.pos);
                avgVelocity.add(other.vel);
                neighborCount++;
              }
              if (d < 0.24 && d > 1e-3) {
                diffVec.subVectors(boid.pos, other.pos).normalize().divideScalar(d);
                separationForce.add(diffVec);
              }
            } else {
              if (d < 2.2 && d > 1e-3) {
                diffVec.subVectors(boid.pos, other.pos).normalize();
                const repelStrength = (2.2 - d) * 1.8;
                separationForce.addScaledVector(diffVec, repelStrength);
              }
            }
          }
          if (neighborCount > 0) {
            centerOfMass.divideScalar(neighborCount);
            diffVec.subVectors(centerOfMass, boid.pos);
            diffVec.setLength(boid.maxSpeed);
            steerVec.subVectors(diffVec, boid.vel).clampLength(0, boid.maxForce * 1.4);
            boid.acc.add(steerVec);
            avgVelocity.divideScalar(neighborCount);
            avgVelocity.setLength(boid.maxSpeed);
            steerVec.subVectors(avgVelocity, boid.vel).clampLength(0, boid.maxForce * 1.2);
            boid.acc.add(steerVec);
          }
          separationForce.clampLength(0, boid.maxForce * 2.8);
          boid.acc.add(separationForce);
          let homeX = 0;
          let homeY = 1;
          if (boid.species === "neon") {
            homeX = -4.5;
            homeY = 1.35;
          } else if (boid.species === "barb") {
            homeX = 0.2;
            homeY = 0.95;
          } else if (boid.species === "harlequin") {
            homeX = 5.2;
            homeY = 1.4;
          }
          const distFromHomeX = Math.abs(boid.pos.x - homeX);
          if (distFromHomeX > 2.2) {
            boid.acc.x += Math.sign(homeX - boid.pos.x) * 0.55;
          }
          const distFromHomeY = Math.abs(boid.pos.y - homeY);
          if (distFromHomeY > 0.5) {
            boid.acc.y += Math.sign(homeY - boid.pos.y) * 0.4;
          }
        } else {
          const avoidForce = new THREE.Vector3();
          for (let j = 0; j < boidList.length; j++) {
            if (i === j) continue;
            const other = boidList[j];
            const d = boid.pos.distanceTo(other.pos);
            if (d < 1.1 && d > 1e-3) {
              diffVec.subVectors(boid.pos, other.pos).normalize().divideScalar(d);
              avoidForce.add(diffVec);
            }
          }
          avoidForce.clampLength(0, boid.maxForce * 1.6);
          boid.acc.add(avoidForce);
          const wander = new THREE.Vector3(
            Math.sin(timeSec * 0.5 + boid.phase) * 0.14,
            Math.cos(timeSec * 0.7 + boid.phase) * 0.06,
            Math.sin(timeSec * 0.6 + boid.phase * 2) * 0.12
          );
          boid.acc.add(wander);
        }
        const marginX = 0.5;
        const marginZ = 0.35;
        const marginY = 0.3;
        const pushForce = 0.35;
        if (boid.pos.x < TANK_MIN_X + marginX) boid.acc.x += pushForce;
        if (boid.pos.x > TANK_MAX_X - marginX) boid.acc.x -= pushForce;
        if (boid.pos.y < TANK_MIN_Y + marginY) boid.acc.y += pushForce;
        if (boid.pos.y > TANK_MAX_Y - marginY) boid.acc.y -= pushForce;
        if (boid.pos.z < TANK_MIN_Z + marginZ) boid.acc.z += pushForce;
        if (boid.pos.z > TANK_MAX_Z - marginZ) boid.acc.z -= pushForce;
      }
      boid.vel.addScaledVector(boid.acc, delta);
      boid.vel.clampLength(0.05, boid.maxSpeed);
      boid.pos.addScaledVector(boid.vel, delta);
      for (let r = 0; r < rockColliders.length; r++) {
        const rock = rockColliders[r];
        const dist = boid.pos.distanceTo(rock.center);
        const minDist = rock.radius + (boid.species !== "avoider" ? 0.04 : 0.08);
        if (dist < minDist && dist > 1e-4) {
          diffVec.subVectors(boid.pos, rock.center).normalize();
          boid.pos.copy(rock.center).addScaledVector(diffVec, minDist);
          const dot = boid.vel.dot(diffVec);
          if (dot < 0) {
            boid.vel.addScaledVector(diffVec, -dot * 1.4);
          }
        }
      }
      boid.pos.x = THREE.MathUtils.clamp(boid.pos.x, TANK_MIN_X, TANK_MAX_X);
      boid.pos.y = THREE.MathUtils.clamp(boid.pos.y, TANK_MIN_Y, TANK_MAX_Y);
      boid.pos.z = THREE.MathUtils.clamp(boid.pos.z, TANK_MIN_Z, TANK_MAX_Z);
      boid.mesh.position.copy(boid.pos);
      if (boid.vel.lengthSq() > 1e-3) {
        const headingY = Math.atan2(-boid.vel.x, -boid.vel.z) + Math.PI;
        const pitchX = Math.asin(THREE.MathUtils.clamp(boid.vel.y / boid.vel.length(), -0.6, 0.6));
        boid.mesh.rotation.y = THREE.MathUtils.lerp(boid.mesh.rotation.y, headingY, 0.15);
        boid.mesh.rotation.x = THREE.MathUtils.lerp(boid.mesh.rotation.x, -pitchX, 0.15);
      }
      const curSpeed = boid.vel.length();
      const wagFreq = boid.swimFreq * (curSpeed / boid.maxSpeed);
      const wagAngle = Math.sin(timeSec * wagFreq + boid.phase) * (boid.species !== "avoider" ? 0.45 : 0.3);
      boid.tailMesh.rotation.y = wagAngle;
      boid.pecLeft.rotation.z = Math.sin(timeSec * wagFreq * 0.8) * 0.25;
      boid.pecRight.rotation.z = -Math.sin(timeSec * wagFreq * 0.8) * 0.25;
    }
  };
  const isColliding = (targetX, targetZ, playerRadius) => {
    const cx = tankSystemGroup.position.x;
    const cz = tankSystemGroup.position.z;
    const halfW2 = TANK_W / 2;
    const halfD = TANK_D / 2;
    if (targetX >= cx - halfW2 - playerRadius && targetX <= cx + halfW2 + playerRadius && targetZ >= cz - halfD - playerRadius && targetZ <= cz + halfD + playerRadius) {
      return true;
    }
    return false;
  };
  return {
    group: tankSystemGroup,
    glassMesh: frontGlassMesh,
    onGlassTap,
    update,
    isColliding
  };
}

// tripleElevator.ts
export function createTripleElevator({ THREE, texturedBlackBasicMat, createDoorCasingMesh, darkGoldTrimMat, createMiteredPictureFrameGeometry, champagneGoldTrimMat, pebbledLongLeatherMat, champagneDomeMat, buildMiteredPrismBeam }, textureLoader, options) {
  const elevatorGroup = new THREE.Group();
  elevatorGroup.name = "TripleElevator_NW";
  const ELEV_CX = -88;
  const SHAFT_CZ = -76.5;
  const CAB_W = 2.96;
  const CAB_D = 1.96;
  const CAB_H = 3.6;
  const SHAFT_W = 3.08;
  const SHAFT_D = 2.12;
  const halfShaftW = SHAFT_W / 2;
  const halfShaftD = SHAFT_D / 2;
  const frontZ = halfShaftD;
  const backZ = -halfShaftD;
  const SHAFT_BACK_Z = SHAFT_CZ + backZ;
  const SHAFT_FRONT_Z = SHAFT_CZ + frontZ;
  const WALL_T = 0.08;
  const SIDE_WALL_D = SHAFT_D;
  const INNER_SPAN_W = SHAFT_W - 2 * WALL_T;
  const DOOR_W = 1.8;
  const DOOR_H = 3.2;
  const DOOR_LEAF_W = 0.92;
  const DOOR_LEAF_H = 3.2;
  const DOOR_LEAF_D = 0.04;
  const FLOOR_1_Y = 0;
  const FLOOR_2_Y = 6;
  const FLOOR_3_Y = 12.015;
  const SHAFT_TOP_Y = 16.5;
  elevatorGroup.position.set(ELEV_CX, 0, SHAFT_CZ);
  const texturedBlackMat = texturedBlackBasicMat;
  const extBrickTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/citybricks.jpg"
  );
  extBrickTex.wrapS = THREE.RepeatWrapping;
  extBrickTex.wrapT = THREE.RepeatWrapping;
  extBrickTex.colorSpace = THREE.SRGBColorSpace;
  const extBrickMat = new THREE.MeshBasicMaterial({ map: extBrickTex, side: THREE.DoubleSide, fog: false });
  const hotelWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/fluted-wallpaper.jpg";
  const hotelWallTex = textureLoader.load(hotelWallTexUrl);
  hotelWallTex.wrapS = THREE.RepeatWrapping;
  hotelWallTex.wrapT = THREE.ClampToEdgeWrapping;
  hotelWallTex.colorSpace = THREE.SRGBColorSpace;
  const hotelWallMat = options?.hotelWallMat || new THREE.MeshBasicMaterial({ map: hotelWallTex, side: THREE.FrontSide, fog: false });
  const lobbyWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/lobbywallpaper2.png";
  const lobbyWallTex = textureLoader.load(lobbyWallTexUrl);
  lobbyWallTex.wrapS = THREE.RepeatWrapping;
  lobbyWallTex.wrapT = THREE.ClampToEdgeWrapping;
  lobbyWallTex.colorSpace = THREE.SRGBColorSpace;
  const lobbyWallMat = new THREE.MeshBasicMaterial({ map: lobbyWallTex, side: THREE.FrontSide, fog: false });
  const cabWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/elevatorwallpaper.jpg";
  const cabWallTex = textureLoader.load(cabWallTexUrl);
  cabWallTex.wrapS = THREE.RepeatWrapping;
  cabWallTex.wrapT = THREE.ClampToEdgeWrapping;
  cabWallTex.colorSpace = THREE.SRGBColorSpace;
  const cabWallMat = new THREE.MeshBasicMaterial({ map: cabWallTex, fog: false });
  function applyCabWallUvs(geo, wallW, wallH, wallD, insideFace, yBaseInCab = 0, fullCabH = CAB_H, uScale = 1) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (!pos || !norm || !uv) return;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const ly = pos.getY(i);
      const lz = pos.getZ(i);
      const nx = norm.getX(i);
      const nz = norm.getZ(i);
      let isTargetFace = false;
      let horizDist = 0;
      let horizSpan = 1;
      if (insideFace === "+Z" && nz > 0.5) {
        isTargetFace = true;
        horizDist = lx + wallW / 2;
        horizSpan = wallW;
      } else if (insideFace === "+X" && nx > 0.5) {
        isTargetFace = true;
        horizDist = lz + wallD / 2;
        horizSpan = wallD;
      } else if (insideFace === "-X" && nx < -0.5) {
        isTargetFace = true;
        horizDist = wallD / 2 - lz;
        horizSpan = wallD;
      }
      if (isTargetFace) {
        const u = horizDist / horizSpan * uScale;
        const cabY2 = yBaseInCab + (ly + wallH / 2);
        const v = Math.max(0, Math.min(1, cabY2 / fullCabH));
        uv.setXY(i, u, v);
      }
    }
    uv.needsUpdate = true;
  }
  function buildMiteredPrismGeo(p0, p1, q0, q1, y0, y1, isCrown = false) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const V0 = [p0[0], y0, p0[1]];
    const V1 = [p1[0], y0, p1[1]];
    const V2 = [q0[0], y0, q0[1]];
    const V3 = [q1[0], y0, q1[1]];
    const V4 = [p0[0], y1, p0[1]];
    const V5 = [p1[0], y1, p1[1]];
    const V6 = [q0[0], y1, q0[1]];
    const V7 = [q1[0], y1, q1[1]];
    const addQuad = (a, b, c, d, norm, uvA, uvB, uvC, uvD) => {
      const base = positions.length / 3;
      positions.push(...a, ...b, ...c, ...d);
      normals.push(...norm, ...norm, ...norm, ...norm);
      uvs.push(...uvA, ...uvB, ...uvC, ...uvD);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };
    const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const uLen = len / 2;
    const toInnerX = q0[0] - p0[0];
    const toInnerZ = q0[1] - p0[1];
    const innerDist = Math.hypot(toInnerX, toInnerZ) || 1;
    const fnX = toInnerX / innerDist;
    const fnZ = toInnerZ / innerDist;
    addQuad(
      V2,
      V3,
      V7,
      V6,
      [fnX, 0, fnZ],
      [0, 0],
      [uLen, 0],
      [uLen, 1],
      [0, 1]
    );
    addQuad(
      V6,
      V7,
      V5,
      V4,
      [0, 1, 0],
      [0.5, 1],
      [0.5, 1],
      [0.5, 0],
      [0.5, 0]
    );
    addQuad(
      V0,
      V1,
      V3,
      V2,
      [0, -1, 0],
      [0, 0],
      [uLen, 0],
      [uLen, 1],
      [0, 1]
    );
    addQuad(
      V1,
      V0,
      V4,
      V5,
      [-fnX, 0, -fnZ],
      [uLen, 0],
      [0, 0],
      [0, 1],
      [uLen, 1]
    );
    const m0x = -(p0[0] - q0[0]);
    const m0z = -(p0[1] - q0[1]);
    const m0Len = Math.hypot(m0x, m0z) || 1;
    addQuad(
      V0,
      V2,
      V6,
      V4,
      [-m0x / m0Len, 0, -m0z / m0Len],
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    );
    const m1x = p1[0] - q1[0];
    const m1z = p1[1] - q1[1];
    const m1Len = Math.hypot(m1x, m1z) || 1;
    addQuad(
      V3,
      V1,
      V5,
      V7,
      [m1x / m1Len, 0, m1z / m1Len],
      [1, 0],
      [0, 0],
      [0, 1],
      [1, 1]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }
  function applySouthWallPieceUvs(geo, pieceW, pieceH, centerCabX, baseCabY, wallTotalW = CAB_W, cabTotalH = CAB_H) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (!pos || !norm || !uv) return;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const ly = pos.getY(i);
      const nz = norm.getZ(i);
      if (nz < -0.5) {
        const xInCab = centerCabX + lx;
        const u = (wallTotalW / 2 - xInCab) / wallTotalW;
        const yInCab = baseCabY + (ly + pieceH / 2);
        const v = Math.max(0, Math.min(1, yInCab / cabTotalH));
        uv.setXY(i, Math.max(0, Math.min(1, u)), v);
      }
    }
    uv.needsUpdate = true;
  }
  const allDoorGeos = [];
  const getDoorAspect = () => {
    const img = elevDoorTex.image;
    if (img && "width" in img && "height" in img && typeof img.width === "number" && typeof img.height === "number" && img.height > 0) {
      return img.width / img.height;
    }
    return 1;
  };
  const applyLeafUvs = (geo, isWestLeaf, leafH = DOOR_LEAF_H) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (!pos || !norm || !uv) return;
    const imgAspect = getDoorAspect();
    const halfW = DOOR_LEAF_W / 2;
    const uPerMeter = 1 / (DOOR_H * imgAspect);
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const nz = norm.getZ(i);
      const v = (py + leafH / 2) / leafH;
      const distFromSeam = isWestLeaf ? halfW - px : px + halfW;
      if (nz > 0.5) {
        const u = isWestLeaf ? 0.5 - distFromSeam * uPerMeter : 0.5 + distFromSeam * uPerMeter;
        uv.setXY(i, u, v);
      } else if (nz < -0.5) {
        const u = isWestLeaf ? 0.5 + distFromSeam * uPerMeter : 0.5 - distFromSeam * uPerMeter;
        uv.setXY(i, u, v);
      }
    }
    uv.needsUpdate = true;
  };
  const elevDoorTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/lobbyelevator.jpg",
    () => {
      allDoorGeos.forEach(({ geo, isWest, leafH }) => applyLeafUvs(geo, isWest, leafH));
    }
  );
  elevDoorTex.colorSpace = THREE.SRGBColorSpace;
  const doorWestClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 88.9);
  const doorEastClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), -87.1);
  const elevDoorWestSlideMat = new THREE.MeshBasicMaterial({
    map: elevDoorTex,
    side: THREE.DoubleSide,
    clippingPlanes: [doorWestClipPlane],
    clipShadows: true,
    fog: false
  });
  const elevDoorEastSlideMat = new THREE.MeshBasicMaterial({
    map: elevDoorTex,
    side: THREE.DoubleSide,
    clippingPlanes: [doorEastClipPlane],
    clipShadows: true,
    fog: false
  });
  const edgeWestMat = texturedBlackMat.clone();
  edgeWestMat.clippingPlanes = [doorWestClipPlane];
  edgeWestMat.clipShadows = true;
  const edgeEastMat = texturedBlackMat.clone();
  edgeEastMat.clippingPlanes = [doorEastClipPlane];
  edgeEastMat.clipShadows = true;
  const doorMatsL = [
    edgeWestMat,
    edgeWestMat,
    edgeWestMat,
    edgeWestMat,
    elevDoorWestSlideMat,
    elevDoorWestSlideMat
  ];
  const doorMatsR = [
    edgeEastMat,
    edgeEastMat,
    edgeEastMat,
    edgeEastMat,
    elevDoorEastSlideMat,
    elevDoorEastSlideMat
  ];
  function applyMasterBrickUvs(geo, cx, cy, cz) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wy = cy + pos.getY(i);
        const wz = cz + pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        let horiz = (wx + 93) / 12;
        if (nx > 0.5) {
          horiz = (wz + 80) / 12;
        }
        const vert = wy / 12;
        uv.setXY(i, horiz, vert);
      }
      uv.needsUpdate = true;
    }
  }
  function applyTowerWallpaperUvs(geo, cx, cy, cz, isXFacing) {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wy = cy + pos.getY(i);
        const wz = cz + pos.getZ(i);
        const u = isXFacing ? (wz - -80) / 10 * 2 : (wx - -93) / 10 * 2;
        const v = wy % 6 / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
  }
  function applyElevatorDoorWallUvs(geo, pieceCenterX, pieceCenterY) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (!pos || !norm || !uv) return;
    for (let i = 0; i < pos.count; i++) {
      const nz = norm.getZ(i);
      if (nz > 0.5) {
        const worldX = ELEV_CX + pieceCenterX + pos.getX(i);
        const worldY = pieceCenterY + pos.getY(i);
        const u = 6.625 + (worldX - -88) / 9.83 * 2;
        const v = worldY / 6;
        uv.setXY(i, u, v);
      }
    }
    uv.needsUpdate = true;
  }
  function applyElevatorSideWallUvs(geo, isWest, wallD = 2.12, wallH = 6, totalWidth = 3.08) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (!pos || !norm || !uv) return;
    for (let i = 0; i < pos.count; i++) {
      const nx = norm.getX(i);
      const nz = norm.getZ(i);
      const targetNx = isWest ? -1 : 1;
      if (Math.abs(nx - targetNx) < 0.1) {
        const z = pos.getZ(i);
        const y = pos.getY(i);
        const u = (z + wallD / 2) / wallD;
        const v = (y + wallH / 2) / wallH;
        uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
      } else if (nz > 0.5) {
        const pieceCenterX = isWest ? -totalWidth / 2 + 0.04 : totalWidth / 2 - 0.04;
        const worldX = ELEV_CX + pieceCenterX + pos.getX(i);
        const worldY = pos.getY(i) + wallH / 2;
        const u = 6.625 + (worldX - -88) / 9.83 * 2;
        const v = worldY / 6;
        uv.setXY(i, u, v);
      } else if (nz < -0.5) {
        const pieceCenterX = isWest ? -totalWidth / 2 + 0.04 : totalWidth / 2 - 0.04;
        const x = pieceCenterX + pos.getX(i);
        const y = pos.getY(i) + wallH / 2;
        const u = (x + totalWidth / 2) / totalWidth;
        const v = y / wallH;
        uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
      }
    }
    uv.needsUpdate = true;
  }
  function applyElevatorBackWallUvs(geo, wallW = 2.92, wallH = 6, totalWidth = 3.08) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (!pos || !norm || !uv) return;
    for (let i = 0; i < pos.count; i++) {
      const nz = norm.getZ(i);
      if (nz < -0.5) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const u = (x + totalWidth / 2) / totalWidth;
        const v = (y + wallH / 2) / wallH;
        uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
      }
    }
    uv.needsUpdate = true;
  }
  const callPlateTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/callbutton.png");
  callPlateTex.colorSpace = THREE.SRGBColorSpace;
  callPlateTex.generateMipmaps = true;
  callPlateTex.minFilter = THREE.LinearMipmapLinearFilter;
  callPlateTex.magFilter = THREE.LinearFilter;
  callPlateTex.anisotropy = 8;
  const callPlateFaceMat = new THREE.MeshBasicMaterial({ map: callPlateTex, side: THREE.FrontSide, fog: false });
  function applyTowerTrimUvs(geo, w, h, d, isXLongitudinal = true) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        let u = (y + h / 2) / h;
        let v = isXLongitudinal ? (x + w / 2) / 2 : (z + d / 2) / 2;
        if (ny > 0.5) {
          u = 0.5;
          v = isXLongitudinal ? (x + w / 2) / 2 : (z + d / 2) / 2;
        } else if (isXLongitudinal) {
          if (nz > 0.5) {
            u = (y + h / 2) / h;
            v = (x + w / 2) / 2;
          } else if (nx > 0.5) {
            u = (y + h / 2) / h;
            v = (z + d / 2) / d;
          }
        } else {
          if (nx > 0.5) {
            u = (y + h / 2) / h;
            v = (z + d / 2) / 2;
          } else if (nz > 0.5) {
            u = (y + h / 2) / h;
            v = (x + w / 2) / w;
          }
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
  }
  function applyRoofCapCopingUvs(geo, w, h, d) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const nx = Math.abs(norm.getX(i));
        const ny = Math.abs(norm.getY(i));
        const nz = Math.abs(norm.getZ(i));
        if (ny > 0.5) {
          uv.setXY(i, (x + w / 2) / w, (z + d / 2) / d);
        } else if (nz > 0.5) {
          const u = (y + h / 2) / h;
          const v = (x + w / 2) / 2;
          uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        } else if (nx > 0.5) {
          const u = (y + h / 2) / h;
          const v = (z + d / 2) / 2;
          uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
        }
      }
      uv.needsUpdate = true;
    }
  }
  const createArtDecoDialMat = (numStr, isLit) => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      const cx = 256, cy = 256, r = 246;
      const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, r);
      if (isLit) {
        bg.addColorStop(0, "#2a1e0b");
        bg.addColorStop(0.5, "#1f1506");
        bg.addColorStop(0.85, "#140c03");
        bg.addColorStop(1, "#080401");
      } else {
        bg.addColorStop(0, "#181410");
        bg.addColorStop(0.5, "#120e0a");
        bg.addColorStop(0.85, "#0c0805");
        bg.addColorStop(1, "#050302");
      }
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isLit ? "#fef08a" : "#b88232";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = isLit ? "rgba(254, 240, 138, 0.85)" : "rgba(202, 138, 4, 0.50)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 26, 0, Math.PI * 2);
      ctx.stroke();
      for (let t2 = 0; t2 < 12; t2++) {
        const ang = t2 / 12 * Math.PI * 2;
        ctx.strokeStyle = isLit ? "#fde047" : "#855b24";
        ctx.lineWidth = t2 % 3 === 0 ? 5 : 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * (r - 42), cy + Math.sin(ang) * (r - 42));
        ctx.lineTo(cx + Math.cos(ang) * (r - 26), cy + Math.sin(ang) * (r - 26));
        ctx.stroke();
      }
      ctx.shadowColor = isLit ? "rgba(254, 240, 138, 0.9)" : "rgba(0, 0, 0, 0.9)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 4;
      const numGrad = ctx.createLinearGradient(0, cy - 110, 0, cy + 50);
      if (isLit) {
        numGrad.addColorStop(0, "#ffffff");
        numGrad.addColorStop(0.3, "#fffbeb");
        numGrad.addColorStop(0.7, "#fde68a");
        numGrad.addColorStop(1, "#f59e0b");
      } else {
        numGrad.addColorStop(0, "#fde68a");
        numGrad.addColorStop(0.5, "#d4af37");
        numGrad.addColorStop(1, "#855b24");
      }
      ctx.fillStyle = numGrad;
      ctx.font = "900 190px 'Cinzel', 'Times New Roman', serif, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(numStr, cx, cy + 14);
      if (isLit) {
        ctx.fillStyle = "#22c55e";
        ctx.shadowColor = "#4ade80";
        ctx.shadowBlur = 12;
      } else {
        ctx.fillStyle = "#451a03";
        ctx.shadowColor = "transparent";
      }
      ctx.beginPath();
      ctx.arc(cx, cy - 148, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: t, side: THREE.FrontSide, fog: false });
  };
  const dialMat1On = createArtDecoDialMat("1", true);
  const dialMat1Off = createArtDecoDialMat("1", false);
  const dialMat2On = createArtDecoDialMat("2", true);
  const dialMat2Off = createArtDecoDialMat("2", false);
  const dialMat3On = createArtDecoDialMat("3", true);
  const dialMat3Off = createArtDecoDialMat("3", false);
  const cabPlaqueTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/hotel-lobby/textures/triplecallbutton.png");
  cabPlaqueTex.colorSpace = THREE.SRGBColorSpace;
  cabPlaqueTex.generateMipmaps = true;
  cabPlaqueTex.minFilter = THREE.LinearMipmapLinearFilter;
  cabPlaqueTex.magFilter = THREE.LinearFilter;
  cabPlaqueTex.anisotropy = 8;
  const cabPlaqueMat = new THREE.MeshBasicMaterial({ map: cabPlaqueTex, side: THREE.FrontSide, fog: false });
  const shaftGroup = new THREE.Group();
  shaftGroup.name = "ShaftStructure";
  const casingMesh = createDoorCasingMesh(DOOR_W, DOOR_H, 0.14, 0.04, darkGoldTrimMat, 5e-3);
  casingMesh.rotation.y = -Math.PI / 2;
  const buildLeafGeometry = (isWestLeaf, leafH = DOOR_LEAF_H) => {
    const geo = new THREE.BoxGeometry(DOOR_LEAF_W, leafH, DOOR_LEAF_D);
    applyLeafUvs(geo, isWestLeaf, leafH);
    allDoorGeos.push({ geo, isWest: isWestLeaf, leafH });
    return geo;
  };
  const landings = [];
  const createFloorLanding = (floorNum, baseY) => {
    const isRoof = floorNum === 3;
    const floorH = isRoof ? SHAFT_TOP_Y - FLOOR_3_Y : 6;
    const flankW = (INNER_SPAN_W - DOOR_W) / 2;
    const flankDist = DOOR_W / 2 + flankW / 2;
    const spandrelH = floorH - DOOR_H;
    const isBrickFace = floorNum >= 2;
    const isLobby = floorNum === 1;
    const outsideFaceMat = isBrickFace ? extBrickMat : isLobby ? lobbyWallMat : hotelWallMat;
    const wFlankMats = [
      texturedBlackMat,
      // +X face (left doorway jamb): PURE BLACK
      texturedBlackMat,
      // -X face (butts into west wall)
      texturedBlackMat,
      // +Y face: PURE BLACK (never wallpaper on top of wall!)
      texturedBlackMat,
      // -Y face
      outsideFaceMat,
      // +Z face (outside room wall)
      texturedBlackMat
      // -Z face (inside shaft)
    ];
    const wFlankGeo = new THREE.BoxGeometry(flankW, floorH, WALL_T);
    if (isBrickFace) {
      applyMasterBrickUvs(wFlankGeo, ELEV_CX - flankDist, baseY + floorH / 2, SHAFT_CZ + frontZ - WALL_T / 2);
    } else if (isLobby) {
      applyElevatorDoorWallUvs(wFlankGeo, -flankDist, floorH / 2);
    } else {
      applyTowerWallpaperUvs(wFlankGeo, ELEV_CX - flankDist, baseY + floorH / 2, SHAFT_CZ + frontZ - WALL_T / 2, false);
    }
    const wFlank = new THREE.Mesh(wFlankGeo, wFlankMats);
    wFlank.position.set(-flankDist, baseY + floorH / 2, frontZ - WALL_T / 2);
    shaftGroup.add(wFlank);
    const eFlankMats = [
      texturedBlackMat,
      // +X face (butts into east wall)
      texturedBlackMat,
      // -X face (right doorway jamb): PURE BLACK
      texturedBlackMat,
      // +Y face: PURE BLACK (never wallpaper on top of wall!)
      texturedBlackMat,
      // -Y face
      outsideFaceMat,
      // +Z face (outside room wall)
      texturedBlackMat
      // -Z face (inside shaft)
    ];
    const eFlankGeo = new THREE.BoxGeometry(flankW, floorH, WALL_T);
    if (isBrickFace) {
      applyMasterBrickUvs(eFlankGeo, ELEV_CX + flankDist, baseY + floorH / 2, SHAFT_CZ + frontZ - WALL_T / 2);
    } else if (isLobby) {
      applyElevatorDoorWallUvs(eFlankGeo, flankDist, floorH / 2);
    } else {
      applyTowerWallpaperUvs(eFlankGeo, ELEV_CX + flankDist, baseY + floorH / 2, SHAFT_CZ + frontZ - WALL_T / 2, false);
    }
    const eFlank = new THREE.Mesh(eFlankGeo, eFlankMats);
    eFlank.position.set(flankDist, baseY + floorH / 2, frontZ - WALL_T / 2);
    shaftGroup.add(eFlank);
    const spandrelMats = [
      texturedBlackMat,
      // +X face
      texturedBlackMat,
      // -X face
      texturedBlackMat,
      // +Y face: PURE BLACK (never wallpaper on top of wall!)
      texturedBlackMat,
      // -Y face (doorway header soffit): PURE BLACK
      outsideFaceMat,
      // +Z face (outside room wall above door)
      texturedBlackMat
      // -Z face (inside shaft)
    ];
    const spandrelGeo = new THREE.BoxGeometry(DOOR_W, spandrelH, WALL_T);
    if (isBrickFace) {
      applyMasterBrickUvs(spandrelGeo, ELEV_CX, baseY + DOOR_H + spandrelH / 2, SHAFT_CZ + frontZ - WALL_T / 2);
    } else if (isLobby) {
      applyElevatorDoorWallUvs(spandrelGeo, 0, DOOR_H + spandrelH / 2);
    } else {
      applyTowerWallpaperUvs(spandrelGeo, ELEV_CX, baseY + DOOR_H + spandrelH / 2, SHAFT_CZ + frontZ - WALL_T / 2, false);
    }
    const spandrel = new THREE.Mesh(spandrelGeo, spandrelMats);
    spandrel.position.set(0, baseY + DOOR_H + spandrelH / 2, frontZ - WALL_T / 2);
    shaftGroup.add(spandrel);
    const casing = casingMesh.clone();
    casing.position.set(0, baseY, frontZ + 0.02);
    shaftGroup.add(casing);
    const SILL_DEPTH = 0.1;
    const SILL_CENTER_Z = 1.01;
    const landingSillGeo = new THREE.BoxGeometry(DOOR_W, 0.012, SILL_DEPTH);
    applyTowerTrimUvs(landingSillGeo, DOOR_W, 0.012, SILL_DEPTH, true);
    const landingSill = new THREE.Mesh(landingSillGeo, darkGoldTrimMat);
    landingSill.name = `StationaryGoldSill_F${floorNum}`;
    landingSill.position.set(0, baseY + 6e-3, SILL_CENTER_Z);
    shaftGroup.add(landingSill);
    const LANDING_DOOR_LEAF_H = 3.19;
    const pivotL = new THREE.Group();
    pivotL.position.set(-DOOR_LEAF_W / 2, baseY + 8e-3 + LANDING_DOOR_LEAF_H / 2, 1.02);
    const pivotR = new THREE.Group();
    pivotR.position.set(DOOR_LEAF_W / 2, baseY + 8e-3 + LANDING_DOOR_LEAF_H / 2, 1.02);
    const leafL = new THREE.Mesh(buildLeafGeometry(true, LANDING_DOOR_LEAF_H), doorMatsL);
    pivotL.add(leafL);
    const leafR = new THREE.Mesh(buildLeafGeometry(false, LANDING_DOOR_LEAF_H), doorMatsR);
    pivotR.add(leafR);
    shaftGroup.add(pivotL);
    shaftGroup.add(pivotR);
    const callGroup = new THREE.Group();
    callGroup.name = `TripleElevatorCallPlate_F${floorNum}`;
    const TOTAL_W = 0.36;
    const TOTAL_H = 0.42;
    const BASE_D = 0.024;
    const BORDER = 0.028;
    const FRAME_D = 0.02;
    const innerW = TOTAL_W - 2 * BORDER;
    const innerH = TOTAL_H - 2 * BORDER;
    const plateBox = new THREE.Mesh(
      new THREE.BoxGeometry(TOTAL_W, TOTAL_H, BASE_D),
      texturedBlackBasicMat
    );
    plateBox.position.set(0, 0, BASE_D / 2);
    plateBox.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(plateBox);
    const frameGeo = createMiteredPictureFrameGeometry(innerW, innerH, BORDER, FRAME_D);
    const frameMesh = new THREE.Mesh(frameGeo, darkGoldTrimMat);
    frameMesh.position.set(0, 0, BASE_D + FRAME_D / 2);
    frameMesh.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(frameMesh);
    const plateFace = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerH), callPlateFaceMat);
    plateFace.position.set(0, 0, BASE_D + 2e-3);
    plateFace.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(plateFace);
    const callJewelMat = new THREE.MeshBasicMaterial({ color: "#d97706", fog: false });
    const btnY = -0.025;
    const btnZ2 = BASE_D + FRAME_D + 4e-3;
    const btnBezel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.054, 0.016, 32),
      darkGoldTrimMat
    );
    btnBezel.rotation.x = Math.PI / 2;
    btnBezel.position.set(0, btnY, btnZ2);
    btnBezel.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(btnBezel);
    const btnRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 6e-3, 8, 32),
      champagneGoldTrimMat
    );
    btnRing.position.set(0, btnY, btnZ2 + 8e-3);
    btnRing.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(btnRing);
    const callJewel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.034, 0.024, 32),
      callJewelMat
    );
    callJewel.rotation.x = Math.PI / 2;
    callJewel.position.set(0, btnY, btnZ2 + 0.012);
    callJewel.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(callJewel);
    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(TOTAL_W + 0.06, TOTAL_H + 0.06, 0.15),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hitbox.position.set(0, 0, BASE_D + 0.04);
    hitbox.userData = { isTripleElevatorCall: true, targetFloor: floorNum };
    callGroup.add(hitbox);
    const callX = floorNum === 1 ? 1.555 : 1.29;
    callGroup.position.set(callX, baseY + 1.5, frontZ + 2e-3);
    shaftGroup.add(callGroup);
    return {
      floorNumber: floorNum,
      baseY,
      doorPivotL: pivotL,
      doorPivotR: pivotR,
      callJewelMat
    };
  };
  landings.push(createFloorLanding(1, FLOOR_1_Y));
  landings.push(createFloorLanding(2, FLOOR_2_Y));
  landings.push(createFloorLanding(3, FLOOR_3_Y));
  const backWallL1Geo = new THREE.BoxGeometry(INNER_SPAN_W, 6, WALL_T);
  applyElevatorBackWallUvs(backWallL1Geo);
  const backWallL1 = new THREE.Mesh(backWallL1Geo, [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    // +Z inside face
    pebbledLongLeatherMat
    // -Z outside face (long pebble texture!)
  ]);
  backWallL1.position.set(0, 3, backZ + WALL_T / 2);
  shaftGroup.add(backWallL1);
  const backWallL2Geo = new THREE.BoxGeometry(INNER_SPAN_W, 6.02, WALL_T);
  applyMasterBrickUvs(backWallL2Geo, ELEV_CX, 9.01, SHAFT_CZ + backZ + WALL_T / 2);
  const backWallL2 = new THREE.Mesh(backWallL2Geo, [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    // +Z inside face
    extBrickMat
    // -Z outside face (Master Brick!)
  ]);
  backWallL2.position.set(0, 9.01, backZ + WALL_T / 2);
  shaftGroup.add(backWallL2);
  const roofH = SHAFT_TOP_Y - FLOOR_3_Y + 0.02;
  const backWallRoofGeo = new THREE.BoxGeometry(INNER_SPAN_W, roofH, WALL_T);
  applyMasterBrickUvs(backWallRoofGeo, ELEV_CX, FLOOR_3_Y - 0.02 + roofH / 2, SHAFT_CZ + backZ + WALL_T / 2);
  const backWallRoofMats = [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    // +Z inside face
    extBrickMat
    // -Z outside face
  ];
  const backWallRoof = new THREE.Mesh(backWallRoofGeo, backWallRoofMats);
  backWallRoof.position.set(0, FLOOR_3_Y - 0.02 + roofH / 2, backZ + WALL_T / 2);
  shaftGroup.add(backWallRoof);
  const westWallL1Geo = new THREE.BoxGeometry(WALL_T, 6, SIDE_WALL_D);
  applyElevatorSideWallUvs(westWallL1Geo, true);
  const westWallL1 = new THREE.Mesh(westWallL1Geo, [
    texturedBlackMat,
    // +X inside face
    pebbledLongLeatherMat,
    // -X outside face (faces Men's bathroom! stays pebble!)
    texturedBlackMat,
    // +Y
    texturedBlackMat,
    // -Y
    lobbyWallMat,
    // +Z outside South corner face (faces Lobby!)
    pebbledLongLeatherMat
    // -Z outside North corner face (faces rear!)
  ]);
  westWallL1.position.set(-halfShaftW + WALL_T / 2, 3, 0);
  shaftGroup.add(westWallL1);
  const westWallL2Geo = new THREE.BoxGeometry(WALL_T, 6.02, SIDE_WALL_D);
  applyMasterBrickUvs(westWallL2Geo, ELEV_CX - halfShaftW + WALL_T / 2, 9.01, SHAFT_CZ);
  const westWallL2 = new THREE.Mesh(westWallL2Geo, [
    texturedBlackMat,
    // +X inside face
    extBrickMat,
    // -X outside face (Master Brick!)
    texturedBlackMat,
    // +Y
    texturedBlackMat,
    // -Y
    extBrickMat,
    // +Z outside South corner face
    extBrickMat
    // -Z outside North corner face
  ]);
  westWallL2.position.set(-halfShaftW + WALL_T / 2, 9.01, 0);
  shaftGroup.add(westWallL2);
  const westWallRoofGeo = new THREE.BoxGeometry(WALL_T, roofH, SIDE_WALL_D);
  applyMasterBrickUvs(westWallRoofGeo, ELEV_CX - halfShaftW + WALL_T / 2, FLOOR_3_Y - 0.02 + roofH / 2, SHAFT_CZ);
  const westWallRoofMats = [
    texturedBlackMat,
    // +X inside face
    extBrickMat,
    // -X outside face
    texturedBlackMat,
    // +Y
    texturedBlackMat,
    // -Y
    extBrickMat,
    // +Z outside South corner face: BRICK (replaces black strip!)
    extBrickMat
    // -Z outside North corner face
  ];
  const westWallRoof = new THREE.Mesh(westWallRoofGeo, westWallRoofMats);
  westWallRoof.position.set(-halfShaftW + WALL_T / 2, FLOOR_3_Y - 0.02 + roofH / 2, 0);
  shaftGroup.add(westWallRoof);
  const eastWallL1Geo = new THREE.BoxGeometry(WALL_T, 6, SIDE_WALL_D);
  applyElevatorSideWallUvs(eastWallL1Geo, false);
  const eastWallL1 = new THREE.Mesh(eastWallL1Geo, [
    pebbledLongLeatherMat,
    // +X outside face (faces Women's bathroom! stays pebble!)
    texturedBlackMat,
    // -X inside face
    texturedBlackMat,
    // +Y
    texturedBlackMat,
    // -Y
    lobbyWallMat,
    // +Z outside South corner face (faces Lobby!)
    pebbledLongLeatherMat
    // -Z outside North corner face (faces rear!)
  ]);
  eastWallL1.position.set(halfShaftW - WALL_T / 2, 3, 0);
  shaftGroup.add(eastWallL1);
  const eastWallL2Geo = new THREE.BoxGeometry(WALL_T, 6.02, SIDE_WALL_D);
  applyMasterBrickUvs(eastWallL2Geo, ELEV_CX + halfShaftW - WALL_T / 2, 9.01, SHAFT_CZ);
  const eastWallL2 = new THREE.Mesh(eastWallL2Geo, [
    extBrickMat,
    // +X outside face (Master Brick!)
    texturedBlackMat,
    // -X inside face
    texturedBlackMat,
    // +Y
    texturedBlackMat,
    // -Y
    extBrickMat,
    // +Z outside South corner face
    extBrickMat
    // -Z outside North corner face
  ]);
  eastWallL2.position.set(halfShaftW - WALL_T / 2, 9.01, 0);
  shaftGroup.add(eastWallL2);
  const eastWallRoofGeo = new THREE.BoxGeometry(WALL_T, roofH, SIDE_WALL_D);
  applyMasterBrickUvs(eastWallRoofGeo, ELEV_CX + halfShaftW - WALL_T / 2, FLOOR_3_Y - 0.02 + roofH / 2, SHAFT_CZ);
  const eastWallRoofMats = [
    extBrickMat,
    // +X outside face
    texturedBlackMat,
    // -X inside face
    texturedBlackMat,
    // +Y
    texturedBlackMat,
    // -Y
    extBrickMat,
    // +Z outside South corner face: BRICK (replaces black strip!)
    extBrickMat
    // -Z outside North corner face
  ];
  const eastWallRoof = new THREE.Mesh(eastWallRoofGeo, eastWallRoofMats);
  eastWallRoof.position.set(halfShaftW - WALL_T / 2, FLOOR_3_Y - 0.02 + roofH / 2, 0);
  shaftGroup.add(eastWallRoof);
  const roofCapMats = [
    darkGoldTrimMat,
    darkGoldTrimMat,
    darkGoldTrimMat,
    // +Y top
    texturedBlackMat,
    // -Y inside ceiling facing down into shaft
    darkGoldTrimMat,
    darkGoldTrimMat
  ];
  const roofCapGeo = new THREE.BoxGeometry(SHAFT_W + 0.16, 0.12, SHAFT_D + 0.16);
  applyRoofCapCopingUvs(roofCapGeo, SHAFT_W + 0.16, 0.12, SHAFT_D + 0.16);
  const roofCap = new THREE.Mesh(roofCapGeo, roofCapMats);
  roofCap.position.set(0, SHAFT_TOP_Y + 0.06, 0);
  shaftGroup.add(roofCap);
  elevatorGroup.add(shaftGroup);
  const cabGroup = new THREE.Group();
  cabGroup.name = "TripleElevatorCab";
  cabGroup.position.set(0, FLOOR_1_Y, 0);
  const cabFloorGeo = new THREE.BoxGeometry(CAB_W, 0.04, CAB_D);
  const cfpPos = cabFloorGeo.attributes.position;
  const cfpNorm = cabFloorGeo.attributes.normal;
  const cfpUv = cabFloorGeo.attributes.uv;
  if (cfpPos && cfpNorm && cfpUv) {
    for (let i = 0; i < cfpPos.count; i++) {
      if (cfpNorm.getY(i) > 0.5) {
        const x = cfpPos.getX(i);
        const z = cfpPos.getZ(i);
        cfpUv.setXY(i, (x + CAB_W / 2) / CAB_W, (z + CAB_D / 2) / CAB_D);
      }
    }
    cfpUv.needsUpdate = true;
  }
  const cabFloor = new THREE.Mesh(cabFloorGeo, pebbledLongLeatherMat);
  cabFloor.position.set(0, -0.015, 0);
  cabFloor.renderOrder = 2;
  cabGroup.add(cabFloor);
  const cabCeilGeo = new THREE.BoxGeometry(CAB_W, 0.06, CAB_D);
  const cabCeil = new THREE.Mesh(cabCeilGeo, texturedBlackMat);
  cabCeil.position.set(0, CAB_H + 0.03, 0);
  cabGroup.add(cabCeil);
  const cabDomeGroup = new THREE.Group();
  cabDomeGroup.position.set(0, CAB_H, 0);
  cabDomeGroup.scale.set(0.95, 0.9, 0.95);
  const outerBezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.02, 36, 1, false),
    darkGoldTrimMat
  );
  outerBezel.position.y = -0.01;
  cabDomeGroup.add(outerBezel);
  const innerBezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.38, 0.025, 36, 1, false),
    darkGoldTrimMat
  );
  innerBezel.position.y = -0.015;
  cabDomeGroup.add(innerBezel);
  const domeGlassGeo = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, Math.PI - 0.285, 0.285);
  const dgPos = domeGlassGeo.attributes.position;
  const dgUv = domeGlassGeo.attributes.uv;
  if (dgPos && dgUv) {
    for (let i = 0; i < dgPos.count; i++) {
      const px = dgPos.getX(i);
      const pz = dgPos.getZ(i);
      dgUv.setXY(i, (px + 0.38) / 0.76, (pz + 0.38) / 0.76);
    }
    dgUv.needsUpdate = true;
  }
  const domeGlass = new THREE.Mesh(domeGlassGeo, champagneDomeMat);
  domeGlass.position.y = 1.155;
  cabDomeGroup.add(domeGlass);
  const cabPointLight = new THREE.PointLight("#fcd34d", 0.45, 5);
  cabPointLight.position.set(0, -0.18, 0);
  cabDomeGroup.add(cabPointLight);
  cabGroup.add(cabDomeGroup);
  const cabBackWallGeo = new THREE.BoxGeometry(CAB_W, CAB_H, 0.08);
  applyCabWallUvs(cabBackWallGeo, CAB_W, CAB_H, 0.08, "+Z", 0, CAB_H, 1);
  const cabBackWall = new THREE.Mesh(cabBackWallGeo, [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    cabWallMat,
    // +Z inside face: Two-tone leather & gold fluted wallpaper
    texturedBlackMat
    // -Z outside face
  ]);
  cabBackWall.position.set(0, CAB_H / 2, -CAB_D / 2 + 0.04);
  cabGroup.add(cabBackWall);
  const cabWestWallGeo = new THREE.BoxGeometry(0.08, CAB_H, CAB_D);
  applyCabWallUvs(cabWestWallGeo, 0.08, CAB_H, CAB_D, "+X", 0, CAB_H, 1);
  const cabWestWall = new THREE.Mesh(cabWestWallGeo, [
    cabWallMat,
    // +X inside face: Two-tone leather & gold fluted wallpaper
    texturedBlackMat,
    // -X outside face
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat
  ]);
  cabWestWall.position.set(-CAB_W / 2 + 0.04, CAB_H / 2, 0);
  cabGroup.add(cabWestWall);
  const cabEastWallGeo = new THREE.BoxGeometry(0.08, CAB_H, CAB_D);
  applyCabWallUvs(cabEastWallGeo, 0.08, CAB_H, CAB_D, "-X", 0, CAB_H, 1);
  const cabEastWall = new THREE.Mesh(cabEastWallGeo, [
    texturedBlackMat,
    // +X outside face
    cabWallMat,
    // -X inside face: Two-tone leather & gold fluted wallpaper
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat
  ]);
  cabEastWall.position.set(CAB_W / 2 - 0.04, CAB_H / 2, 0);
  cabGroup.add(cabEastWall);
  const cabFrontFlankW = (CAB_W - DOOR_W) / 2;
  const cabFrontFlankLGeo = new THREE.BoxGeometry(cabFrontFlankW, CAB_H, 0.08);
  applySouthWallPieceUvs(cabFrontFlankLGeo, cabFrontFlankW, CAB_H, -DOOR_W / 2 - cabFrontFlankW / 2, 0);
  const cabFrontFlankL = new THREE.Mesh(cabFrontFlankLGeo, [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    // +Z outside face
    cabWallMat
    // -Z inside face: Continuous two-tone texture
  ]);
  cabFrontFlankL.position.set(-DOOR_W / 2 - cabFrontFlankW / 2, CAB_H / 2, CAB_D / 2 - 0.04);
  cabGroup.add(cabFrontFlankL);
  const cabFrontFlankRGeo = new THREE.BoxGeometry(cabFrontFlankW, CAB_H, 0.08);
  applySouthWallPieceUvs(cabFrontFlankRGeo, cabFrontFlankW, CAB_H, DOOR_W / 2 + cabFrontFlankW / 2, 0);
  const cabFrontFlankR = new THREE.Mesh(cabFrontFlankRGeo, [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    // +Z outside face
    cabWallMat
    // -Z inside face: Continuous two-tone texture
  ]);
  cabFrontFlankR.position.set(DOOR_W / 2 + cabFrontFlankW / 2, CAB_H / 2, CAB_D / 2 - 0.04);
  cabGroup.add(cabFrontFlankR);
  const cabFrontHeaderH = CAB_H - DOOR_H;
  const cabFrontHeaderGeo = new THREE.BoxGeometry(DOOR_W, cabFrontHeaderH, 0.08);
  applySouthWallPieceUvs(cabFrontHeaderGeo, DOOR_W, cabFrontHeaderH, 0, DOOR_H);
  const cabFrontHeader = new THREE.Mesh(cabFrontHeaderGeo, [
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    texturedBlackMat,
    // +Z outside face
    cabWallMat
    // -Z inside face: Seamless continuation of fluted golden wallpaper
  ]);
  cabFrontHeader.position.set(0, DOOR_H + cabFrontHeaderH / 2, CAB_D / 2 - 0.04);
  cabGroup.add(cabFrontHeader);
  const topY0 = 3.55;
  const topY1 = 3.6;
  const topD = 0.035;
  const northCrownGeo = buildMiteredPrismGeo(
    [-1.4, -0.9],
    [1.4, -0.9],
    [-1.4 + topD, -0.9 + topD],
    [1.4 - topD, -0.9 + topD],
    topY0,
    topY1,
    true
  );
  cabGroup.add(new THREE.Mesh(northCrownGeo, darkGoldTrimMat));
  const eastCrownGeo = buildMiteredPrismGeo(
    [1.4, -0.9],
    [1.4, 0.9],
    [1.4 - topD, -0.9 + topD],
    [1.4 - topD, 0.9 - topD],
    topY0,
    topY1,
    true
  );
  cabGroup.add(new THREE.Mesh(eastCrownGeo, darkGoldTrimMat));
  const southCrownGeo = buildMiteredPrismGeo(
    [1.4, 0.9],
    [-1.4, 0.9],
    [1.4 - topD, 0.9 - topD],
    [-1.4 + topD, 0.9 - topD],
    topY0,
    topY1,
    true
  );
  cabGroup.add(new THREE.Mesh(southCrownGeo, darkGoldTrimMat));
  const westCrownGeo = buildMiteredPrismGeo(
    [-1.4, 0.9],
    [-1.4, -0.9],
    [-1.4 + topD, 0.9 - topD],
    [-1.4 + topD, -0.9 + topD],
    topY0,
    topY1,
    true
  );
  cabGroup.add(new THREE.Mesh(westCrownGeo, darkGoldTrimMat));
  const btmY0 = 0;
  const btmY1 = 0.06;
  const btmD = 0.03;
  const northBaseGeo = buildMiteredPrismGeo(
    [-1.4, -0.9],
    [1.4, -0.9],
    [-1.4 + btmD, -0.9 + btmD],
    [1.4 - btmD, -0.9 + btmD],
    btmY0,
    btmY1,
    false
  );
  cabGroup.add(new THREE.Mesh(northBaseGeo, darkGoldTrimMat));
  const westBaseGeo = buildMiteredPrismGeo(
    [-1.4, 0.9],
    [-1.4, -0.9],
    [-1.4 + btmD, 0.9 - btmD],
    [-1.4 + btmD, -0.9 + btmD],
    btmY0,
    btmY1,
    false
  );
  cabGroup.add(new THREE.Mesh(westBaseGeo, darkGoldTrimMat));
  const eastBaseGeo = buildMiteredPrismGeo(
    [1.4, -0.9],
    [1.4, 0.9],
    [1.4 - btmD, -0.9 + btmD],
    [1.4 - btmD, 0.9 - btmD],
    btmY0,
    btmY1,
    false
  );
  cabGroup.add(new THREE.Mesh(eastBaseGeo, darkGoldTrimMat));
  const southBaseLGeo = buildMiteredPrismGeo(
    [-1.04, 0.9],
    [-1.4, 0.9],
    [-1.04, 0.9 - btmD],
    [-1.4 + btmD, 0.9 - btmD],
    btmY0,
    btmY1,
    false
  );
  cabGroup.add(new THREE.Mesh(southBaseLGeo, darkGoldTrimMat));
  const southBaseRGeo = buildMiteredPrismGeo(
    [1.4, 0.9],
    [1.04, 0.9],
    [1.4 - btmD, 0.9 - btmD],
    [1.04, 0.9 - btmD],
    btmY0,
    btmY1,
    false
  );
  cabGroup.add(new THREE.Mesh(southBaseRGeo, darkGoldTrimMat));
  const cabPanel = new THREE.Group();
  cabPanel.name = "CabControlPanel";
  const P_W = 0.4;
  const P_H = 0.58;
  const P_D = 0.035;
  cabPanel.position.set(1.4 - P_D / 2, 1.62, 0);
  cabPanel.rotation.y = -Math.PI / 2;
  const pBox = new THREE.Mesh(new THREE.BoxGeometry(P_W, P_H, P_D), texturedBlackBasicMat);
  cabPanel.add(pBox);
  const pFrame = new THREE.Mesh(createMiteredPictureFrameGeometry(P_W, P_H, 0.022, 0.016), darkGoldTrimMat);
  pFrame.position.z = P_D / 2 + 8e-3;
  cabPanel.add(pFrame);
  const pFacePlane = new THREE.Mesh(new THREE.PlaneGeometry(P_W - 0.044, P_H - 0.044), cabPlaqueMat);
  pFacePlane.position.z = P_D / 2 + 2e-3;
  cabPanel.add(pFacePlane);
  const BTN_R = 0.042;
  const btnGeo = new THREE.CircleGeometry(BTN_R, 32);
  const bzGeo = new THREE.TorusGeometry(BTN_R + 6e-3, 7e-3, 8, 32);
  const btnZ = P_D / 2 + 0.012;
  const btnX = -0.105;
  const btn3 = new THREE.Mesh(btnGeo, dialMat3Off);
  btn3.position.set(btnX, 0.15, btnZ);
  btn3.userData = { isTripleCabBtn: true, targetFloor: 3 };
  cabPanel.add(btn3);
  const bz3 = new THREE.Mesh(bzGeo, champagneGoldTrimMat);
  bz3.position.set(btnX, 0.15, btnZ - 1e-3);
  cabPanel.add(bz3);
  const btn3Hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.14, 0.1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  btn3Hitbox.position.set(0, 0.15, btnZ + 0.02);
  btn3Hitbox.userData = { isTripleCabBtn: true, targetFloor: 3 };
  cabPanel.add(btn3Hitbox);
  const btn2 = new THREE.Mesh(btnGeo, dialMat2Off);
  btn2.position.set(btnX, 0, btnZ);
  btn2.userData = { isTripleCabBtn: true, targetFloor: 2 };
  cabPanel.add(btn2);
  const bz2 = new THREE.Mesh(bzGeo, champagneGoldTrimMat);
  bz2.position.set(btnX, 0, btnZ - 1e-3);
  cabPanel.add(bz2);
  const btn2Hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.14, 0.1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  btn2Hitbox.position.set(0, 0, btnZ + 0.02);
  btn2Hitbox.userData = { isTripleCabBtn: true, targetFloor: 2 };
  cabPanel.add(btn2Hitbox);
  const btn1 = new THREE.Mesh(btnGeo, dialMat1On);
  btn1.position.set(btnX, -0.15, btnZ);
  btn1.userData = { isTripleCabBtn: true, targetFloor: 1 };
  cabPanel.add(btn1);
  const bz1 = new THREE.Mesh(bzGeo, champagneGoldTrimMat);
  bz1.position.set(btnX, -0.15, btnZ - 1e-3);
  cabPanel.add(bz1);
  const btn1Hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.14, 0.1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  btn1Hitbox.position.set(0, -0.15, btnZ + 0.02);
  btn1Hitbox.userData = { isTripleCabBtn: true, targetFloor: 1 };
  cabPanel.add(btn1Hitbox);
  cabGroup.add(cabPanel);
  const cabDoorCasing = createDoorCasingMesh(DOOR_W, DOOR_H, 0.14, 0.04, darkGoldTrimMat, 5e-3);
  cabDoorCasing.name = "TripleElevatorCabDoorCasing_Interior";
  cabDoorCasing.rotation.y = Math.PI / 2;
  cabDoorCasing.position.set(0, 0, 0.88);
  cabGroup.add(cabDoorCasing);
  const CAB_DOOR_LEAF_H = 3.19;
  const cabDoorPivotL = new THREE.Group();
  cabDoorPivotL.position.set(-DOOR_LEAF_W / 2, 8e-3 + CAB_DOOR_LEAF_H / 2, 0.94);
  const cabDoorPivotR = new THREE.Group();
  cabDoorPivotR.position.set(DOOR_LEAF_W / 2, 8e-3 + CAB_DOOR_LEAF_H / 2, 0.94);
  const cabLeafL = new THREE.Mesh(buildLeafGeometry(true), doorMatsL);
  cabDoorPivotL.add(cabLeafL);
  const cabLeafR = new THREE.Mesh(buildLeafGeometry(false), doorMatsR);
  cabDoorPivotR.add(cabLeafR);
  cabGroup.add(cabDoorPivotL);
  cabGroup.add(cabDoorPivotR);
  elevatorGroup.add(cabGroup);
  let currentFloor = 1;
  let cabY = FLOOR_1_Y;
  let isMoving = false;
  let targetTravelY = FLOOR_1_Y;
  let pendingFloor = null;
  let playerWasInside = false;
  let riderOffsetY = 2;
  let doorState = "closed";
  let doorProgress = 0;
  let doorTimer = 0;
  const SPEED_Y = 2.4;
  const DOOR_SPEED = 1.8;
  const isPlayerInsideCab = (pos) => {
    const inX = Math.abs(pos.x - ELEV_CX) <= CAB_W / 2;
    const inZ = Math.abs(pos.z - SHAFT_CZ) <= CAB_D / 2;
    const inY = Math.abs(pos.y - (cabY + 2)) <= 2.5;
    return inX && inZ && inY;
  };
  const isPlayerInside = isPlayerInsideCab;
  const getFloorY = (fl) => {
    if (fl === 1) return FLOOR_1_Y;
    if (fl === 2) return FLOOR_2_Y;
    return FLOOR_3_Y;
  };
  const update = (delta, playerPos) => {
    const playerInCab = isPlayerInsideCab(playerPos);
    const landing = landings.find((l) => l.floorNumber === currentFloor);
    if (landing && (doorState === "open" || doorProgress > 0.5)) {
      landing.callJewelMat.color.set("#d97706");
    }
    const nearDoorway = Math.abs(playerPos.x - ELEV_CX) <= DOOR_W / 2 + 0.5 && playerPos.z >= SHAFT_FRONT_Z - 0.6 && playerPos.z <= SHAFT_FRONT_Z + 2;
    const inThreshold = Math.abs(playerPos.x - ELEV_CX) <= DOOR_W / 2 + 0.1 && Math.abs(playerPos.z - SHAFT_FRONT_Z) <= 1;
    if ((inThreshold || nearDoorway || playerInCab) && doorState === "closing" && pendingFloor === null) {
      doorState = "opening";
      doorTimer = 0;
    }
    if (doorState === "opening") {
      doorProgress += DOOR_SPEED * delta;
      if (doorProgress >= 1) {
        doorProgress = 1;
        doorState = "open";
        doorTimer = 0;
      }
    } else if (doorState === "closing") {
      doorProgress -= DOOR_SPEED * delta;
      if (doorProgress <= 0) {
        doorProgress = 0;
        doorState = "closed";
        doorTimer = 0;
        if (pendingFloor !== null && !isMoving) {
          isMoving = true;
          playerWasInside = isPlayerInsideCab(playerPos);
          if (playerWasInside) {
            riderOffsetY = playerPos.y - cabY;
          }
          targetTravelY = getFloorY(pendingFloor);
        }
      }
    } else if (doorState === "closed") {
      doorProgress = 0;
      if (pendingFloor !== null && !isMoving) {
        isMoving = true;
        playerWasInside = isPlayerInsideCab(playerPos);
        if (playerWasInside) {
          riderOffsetY = playerPos.y - cabY;
        }
        targetTravelY = getFloorY(pendingFloor);
      }
    } else if (doorState === "open") {
      const holdPassage = (playerInCab || nearDoorway || inThreshold) && pendingFloor === null;
      if (holdPassage) {
        doorTimer = 0;
      } else {
        doorTimer += delta;
        if (doorTimer >= 3.5) {
          doorState = "closing";
          doorTimer = 0;
        }
      }
    }
    const slideDist = doorProgress * 1.15;
    cabDoorPivotL.position.x = -DOOR_LEAF_W / 2 - slideDist;
    cabDoorPivotR.position.x = DOOR_LEAF_W / 2 + slideDist;
    landings.forEach((ld) => {
      if (ld.floorNumber === currentFloor && !isMoving) {
        ld.doorPivotL.position.x = -DOOR_LEAF_W / 2 - slideDist;
        ld.doorPivotR.position.x = DOOR_LEAF_W / 2 + slideDist;
      } else {
        ld.doorPivotL.position.x = -DOOR_LEAF_W / 2;
        ld.doorPivotR.position.x = DOOR_LEAF_W / 2;
      }
    });
    if (isMoving) {
      const dir = Math.sign(targetTravelY - cabY);
      const step = dir * SPEED_Y * delta;
      cabY += step;
      if (playerWasInside) {
        playerPos.y = cabY + riderOffsetY;
      }
      if (dir > 0 && cabY >= targetTravelY || dir < 0 && cabY <= targetTravelY) {
        cabY = targetTravelY;
        if (playerWasInside) {
          playerPos.y = targetTravelY + riderOffsetY;
        }
        isMoving = false;
        playerWasInside = false;
        currentFloor = pendingFloor;
        pendingFloor = null;
        btn1.material = currentFloor === 1 ? dialMat1On : dialMat1Off;
        btn2.material = currentFloor === 2 ? dialMat2On : dialMat2Off;
        btn3.material = currentFloor === 3 ? dialMat3On : dialMat3Off;
        doorState = "opening";
        doorTimer = 0;
      }
      cabGroup.position.y = cabY;
    }
  };
  const handleClick = (clickedObject) => {
    let curr = clickedObject;
    let targetFloor = null;
    let isCall = false;
    let isCab = false;
    while (curr && curr !== elevatorGroup) {
      if (curr.userData?.isTripleElevatorCall) {
        targetFloor = curr.userData.targetFloor;
        isCall = true;
        break;
      }
      if (curr.userData?.isTripleCabBtn) {
        targetFloor = curr.userData.targetFloor;
        isCab = true;
        break;
      }
      curr = curr.parent;
    }
    if (!targetFloor || isMoving) return false;
    if (isCall) {
      const ld = landings.find((l) => l.floorNumber === targetFloor);
      if (ld) ld.callJewelMat.color.set("#22c55e");
      if (targetFloor === currentFloor) {
        doorState = "opening";
        doorTimer = 0;
      } else {
        pendingFloor = targetFloor;
        if (doorState !== "closed") {
          doorState = "closing";
        }
      }
      return true;
    }
    if (isCab) {
      if (targetFloor === currentFloor) {
        doorState = "opening";
        doorTimer = 0;
      } else {
        pendingFloor = targetFloor;
        btn1.material = targetFloor === 1 ? dialMat1On : dialMat1Off;
        btn2.material = targetFloor === 2 ? dialMat2On : dialMat2Off;
        btn3.material = targetFloor === 3 ? dialMat3On : dialMat3Off;
        if (doorState !== "closed") {
          doorState = "closing";
        }
      }
      return true;
    }
    return false;
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    const x = candidatePos.x;
    const z = candidatePos.z;
    const inShaftX = x >= ELEV_CX - halfShaftW - playerRadius && x <= ELEV_CX + halfShaftW + playerRadius;
    const inShaftZ = z >= SHAFT_BACK_Z - playerRadius && z <= SHAFT_FRONT_Z + playerRadius;
    if (!inShaftX || !inShaftZ) return false;
    const doorsOpen = doorProgress > 0.4 && !isMoving;
    const inDoorwayX = Math.abs(x - ELEV_CX) <= DOOR_W / 2 - 0.05;
    if (doorsOpen && inDoorwayX && z >= SHAFT_FRONT_Z - playerRadius) {
      return false;
    }
    if (isPlayerInsideCab(curPos)) {
      if (x < ELEV_CX - CAB_W / 2 + playerRadius) return true;
      if (x > ELEV_CX + CAB_W / 2 - playerRadius) return true;
      if (z < SHAFT_CZ - CAB_D / 2 + playerRadius) return true;
      if (z > SHAFT_CZ + CAB_D / 2 - playerRadius) {
        if (!doorsOpen || !inDoorwayX) return true;
      }
      return false;
    }
    if (z <= SHAFT_BACK_Z + playerRadius) return true;
    if (x <= ELEV_CX - halfShaftW + playerRadius || x >= ELEV_CX + halfShaftW - playerRadius) return true;
    if (z <= SHAFT_FRONT_Z + playerRadius) {
      if (!doorsOpen || !inDoorwayX) return true;
    }
    return false;
  };
  const T = 0.035;
  const xW = -halfShaftW;
  const xE = halfShaftW;
  const zN = backZ;
  const zS = frontZ;
  const jambW = -1.04;
  const jambE = 1.04;
  const addShaftMiteredTrim = (y0, y1, isBase) => {
    const isFloor1Crown = y0 < 6 && !isBase;
    if (isFloor1Crown) {
      shaftGroup.add(buildMiteredPrismBeam([xW, zN], [-0.04, zN], [xW - T, zN - T], [-0.04 - T, zN - T], y0, y1, [0, -1], darkGoldTrimMat));
      shaftGroup.add(buildMiteredPrismBeam([0.04, zN], [xE, zN], [0.04 + T, zN - T], [xE + T, zN - T], y0, y1, [0, -1], darkGoldTrimMat));
    } else {
      shaftGroup.add(buildMiteredPrismBeam([xW, zN], [xE, zN], [xW - T, zN - T], [xE + T, zN - T], y0, y1, [0, -1], darkGoldTrimMat));
    }
    if (isFloor1Crown) {
      const zBathFront = 0.98;
      shaftGroup.add(buildMiteredPrismBeam([xW, zN], [xW, zBathFront], [xW - T, zN - T], [xW - T, zBathFront - T], y0, y1, [-1, 0], darkGoldTrimMat));
      shaftGroup.add(buildMiteredPrismBeam([xE, zN], [xE, zBathFront], [xE + T, zN - T], [xE + T, zBathFront - T], y0, y1, [1, 0], darkGoldTrimMat));
      shaftGroup.add(buildMiteredPrismBeam([xW, zS], [xE, zS], [xW, zS + T], [xE, zS + T], y0, y1, [0, 1], darkGoldTrimMat));
    } else {
      shaftGroup.add(buildMiteredPrismBeam([xW, zN], [xW, zS], [xW - T, zN - T], [xW - T, zS + T], y0, y1, [-1, 0], darkGoldTrimMat));
      shaftGroup.add(buildMiteredPrismBeam([xE, zN], [xE, zS], [xE + T, zN - T], [xE + T, zS + T], y0, y1, [1, 0], darkGoldTrimMat));
      if (isBase) {
        shaftGroup.add(buildMiteredPrismBeam([xW, zS], [jambW, zS], [xW - T, zS + T], [jambW, zS + T], y0, y1, [0, 1], darkGoldTrimMat));
        shaftGroup.add(buildMiteredPrismBeam([jambE, zS], [xE, zS], [jambE, zS + T], [xE + T, zS + T], y0, y1, [0, 1], darkGoldTrimMat));
      } else {
        shaftGroup.add(buildMiteredPrismBeam([xW, zS], [xE, zS], [xW - T, zS + T], [xE + T, zS + T], y0, y1, [0, 1], darkGoldTrimMat));
      }
    }
  };
  addShaftMiteredTrim(6.005, 6.205, true);
  addShaftMiteredTrim(11.8, 12, false);
  return {
    group: elevatorGroup,
    cabGroup,
    update,
    checkCollision,
    handleClick,
    isPlayerInsideCab,
    isPlayerInside,
    get currentFloor() {
      return currentFloor;
    },
    get isMoving() {
      return isMoving;
    },
    get isPlayerRiding() {
      return isMoving && playerWasInside;
    },
    get doorsOpen() {
      return doorState === "open" || doorProgress > 0.1;
    },
    get cabY() {
      return cabY;
    }
  };
}

// canteenKitchen.ts
export function createCanteenKitchen({ THREE, registerProceduralCanvas, pebbledLongLeatherMat, createDoorCasingMesh, darkGoldTrimMat, texturedBlackBasicMat }, options) {
  const group = new THREE.Group();
  group.name = "FireStation_CanteenKitchen_NWRoom";
  const localGeos = [];
  const localMats = [];
  const localTextures = [];
  const proceduralUnregisters = [];
  const LEVEL2_Y = options.level2Y ?? 6.005;
  const ROOM_X_MIN = options.roomXMin ?? -35;
  const ROOM_X_MAX = options.roomXMax ?? -25;
  const ROOM_Z_NORTH = options.roomZNorth ?? -20;
  const ROOM_Z_SOUTH = options.roomZSouth ?? -12.5;
  const ROOM_W = ROOM_X_MAX - ROOM_X_MIN;
  const ROOM_CX = (ROOM_X_MIN + ROOM_X_MAX) / 2;
  const WIN_CX = -29;
  const stainlessTex = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, "#94a3b8");
      grad.addColorStop(0.2, "#cbd5e1");
      grad.addColorStop(0.5, "#e2e8f0");
      grad.addColorStop(0.8, "#cbd5e1");
      grad.addColorStop(1, "#94a3b8");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2e3; i++) {
        const y = Math.random() * 512;
        const x = Math.random() * 512;
        const len = 30 + Math.random() * 120;
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.08)" : "rgba(30,41,59,0.08)";
        ctx.fillRect(x, y, len, 1.5);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    proceduralUnregisters.push(
      registerProceduralCanvas("firehouse", "stainless", "Brushed Stainless", canvas)
    );
    return tex;
  })();
  const stainlessMat = new THREE.MeshStandardMaterial({
    map: stainlessTex,
    roughness: 0.25,
    metalness: 0.85,
    side: THREE.DoubleSide
  });
  localMats.push(stainlessMat);
  const porcelainEnamelMat = new THREE.MeshStandardMaterial({
    color: "#0b1220",
    roughness: 0.35,
    metalness: 0.4,
    side: THREE.DoubleSide
  });
  localMats.push(porcelainEnamelMat);
  const broilElementMat = new THREE.MeshStandardMaterial({
    color: "#ea580c",
    emissive: "#c2410c",
    emissiveIntensity: 0.9,
    roughness: 0.35,
    metalness: 0.7
  });
  localMats.push(broilElementMat);
  const convectionFanTex = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(256, 256, 230, 0, Math.PI * 2);
      ctx.stroke();
      for (let r = 50; r <= 200; r += 32) {
        ctx.strokeStyle = "rgba(203, 213, 225, 0.45)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(256, 256, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let b = 0; b < 12; b++) {
        const ang = b / 12 * Math.PI * 2;
        ctx.strokeStyle = "rgba(241, 245, 249, 0.75)";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(256 + Math.cos(ang) * 45, 256 + Math.sin(ang) * 45);
        ctx.lineTo(256 + Math.cos(ang + 0.35) * 205, 256 + Math.sin(ang + 0.35) * 205);
        ctx.stroke();
      }
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(256, 256, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath();
      ctx.arc(256, 256, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    proceduralUnregisters.push(
      registerProceduralCanvas("firehouse", "convection-fan", "Convection Fan Vent", canvas)
    );
    return tex;
  })();
  const convectionFanMat = new THREE.MeshBasicMaterial({
    map: convectionFanTex,
    side: THREE.FrontSide,
    fog: false
  });
  localMats.push(convectionFanMat);
  const lasagnaTex = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 260);
      grad.addColorStop(0, "#fde047");
      grad.addColorStop(0.35, "#ca8a04");
      grad.addColorStop(0.7, "#a16207");
      grad.addColorStop(0.9, "#854d0e");
      grad.addColorStop(1, "#7f1d1d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 45; i++) {
        const sx = 40 + Math.random() * 432;
        const sy = 40 + Math.random() * 432;
        const sr = 12 + Math.random() * 26;
        const sGrad = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
        sGrad.addColorStop(0, "#b91c1c");
        sGrad.addColorStop(0.6, "#991b1b");
        sGrad.addColorStop(1, "rgba(127, 29, 29, 0)");
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 65; i++) {
        const bx = 30 + Math.random() * 452;
        const by = 30 + Math.random() * 452;
        const br = 6 + Math.random() * 16;
        ctx.fillStyle = "rgba(84, 48, 7, 0.75)";
        ctx.beginPath();
        ctx.ellipse(bx, by, br, br * 0.7, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 180; i++) {
        const hx = 25 + Math.random() * 462;
        const hy = 25 + Math.random() * 462;
        ctx.fillStyle = "#15803d";
        ctx.fillRect(hx, hy, 2 + Math.random() * 3, 2 + Math.random() * 3);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    proceduralUnregisters.push(
      registerProceduralCanvas("firehouse", "baked-lasagna", "Baked Lasagna", canvas)
    );
    return tex;
  })();
  const lasagnaMat = new THREE.MeshStandardMaterial({
    map: lasagnaTex,
    roughness: 0.45,
    metalness: 0.15
  });
  localMats.push(lasagnaMat);
  const applePieTex = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#9a3412";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 80; i++) {
        const ax = Math.random() * 512;
        const ay = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.4 ? "#c2410c" : "#7c2d12";
        ctx.beginPath();
        ctx.arc(ax, ay, 10 + Math.random() * 16, 0, Math.PI * 2);
        ctx.fill();
      }
      const stripW = 34;
      const spacing = 72;
      ctx.fillStyle = "#d4a373";
      for (let x = 40; x < 480; x += spacing) {
        ctx.fillRect(x, 0, stripW, 512);
        ctx.fillStyle = "#b07d4b";
        ctx.fillRect(x + 2, 0, 5, 512);
        ctx.fillStyle = "#d4a373";
      }
      for (let y = 40; y < 480; y += spacing) {
        ctx.fillRect(0, y, 512, stripW);
        ctx.fillStyle = "#b07d4b";
        ctx.fillRect(0, y + 2, 512, 5);
        ctx.fillStyle = "#d4a373";
      }
      for (let i = 0; i < 60; i++) {
        const gx = Math.random() * 512;
        const gy = Math.random() * 512;
        ctx.fillStyle = "rgba(254, 240, 138, 0.40)";
        ctx.fillRect(gx, gy, 12, 8);
      }
      ctx.strokeStyle = "#854d0e";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(256, 256, 235, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#e5b977";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(256, 256, 235, 0, Math.PI * 2);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    proceduralUnregisters.push(
      registerProceduralCanvas("firehouse", "apple-pie", "Dutch Apple Pie", canvas)
    );
    return tex;
  })();
  const applePieMat = new THREE.MeshStandardMaterial({
    map: applePieTex,
    roughness: 0.5,
    metalness: 0.1
  });
  localMats.push(applePieMat);
  const cherryPieTex = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const crustGrad = ctx.createRadialGradient(256, 256, 40, 256, 256, 245);
      crustGrad.addColorStop(0, "#fde68a");
      crustGrad.addColorStop(0.4, "#d4a373");
      crustGrad.addColorStop(0.85, "#b07d4b");
      crustGrad.addColorStop(1, "#854d0e");
      ctx.fillStyle = crustGrad;
      ctx.beginPath();
      ctx.arc(256, 256, 245, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#713f12";
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.arc(256, 256, 236, 0, Math.PI * 2);
      ctx.stroke();
      ctx.save();
      ctx.translate(256, 256);
      for (let s = 0; s < 5; s++) {
        ctx.rotate(Math.PI * 2 / 5);
        ctx.fillStyle = "#881337";
        ctx.beginPath();
        ctx.ellipse(0, 75, 14, 45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e11d48";
        ctx.beginPath();
        ctx.ellipse(0, 75, 8, 35, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      for (let i = 0; i < 140; i++) {
        const sx = 50 + Math.random() * 412;
        const sy = 50 + Math.random() * 412;
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        ctx.fillRect(sx, sy, 3, 3);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    proceduralUnregisters.push(
      registerProceduralCanvas("firehouse", "cherry-pie", "Cherry Berry Pie", canvas)
    );
    return tex;
  })();
  const cherryPieMat = new THREE.MeshStandardMaterial({
    map: cherryPieTex,
    roughness: 0.45,
    metalness: 0.15
  });
  localMats.push(cherryPieMat);
  const biscuitsSheetTex = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(0, 0, 512, 512);
      const cols = [80, 197, 314, 432];
      const rows = [145, 367];
      cols.forEach((bx) => {
        rows.forEach((by) => {
          const bGrad = ctx.createRadialGradient(bx, by, 8, bx, by, 48);
          bGrad.addColorStop(0, "#fef3c7");
          bGrad.addColorStop(0.45, "#d97706");
          bGrad.addColorStop(0.85, "#b45309");
          bGrad.addColorStop(1, "#78350f");
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.arc(bx, by, 48, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(120, 53, 15, 0.65)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(bx - 25, by - 10);
          ctx.lineTo(bx + 10, by - 14);
          ctx.lineTo(bx + 28, by + 5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(bx - 12, by + 18);
          ctx.lineTo(bx + 18, by + 15);
          ctx.stroke();
        });
      });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    proceduralUnregisters.push(
      registerProceduralCanvas("firehouse", "biscuits", "Buttermilk Biscuits", canvas)
    );
    return tex;
  })();
  const biscuitsSheetMat = new THREE.MeshStandardMaterial({
    map: biscuitsSheetTex,
    roughness: 0.4,
    metalness: 0.35
  });
  localMats.push(biscuitsSheetMat);
  const chromeWireMat = new THREE.MeshStandardMaterial({
    color: "#f1f5f9",
    roughness: 0.15,
    metalness: 0.95
  });
  localMats.push(chromeWireMat);
  const createWireOvenRack = (w, d) => {
    const rGroup = new THREE.Group();
    rGroup.name = "WireOvenRack";
    const FRAME_R = 4e-3;
    const WIRE_R = 2e-3;
    const fNorth = new THREE.Mesh(new THREE.CylinderGeometry(FRAME_R, FRAME_R, w, 8), chromeWireMat);
    fNorth.rotation.z = Math.PI / 2;
    fNorth.position.set(0, 0, -d / 2);
    rGroup.add(fNorth);
    const fSouth = new THREE.Mesh(new THREE.CylinderGeometry(FRAME_R, FRAME_R, w, 8), chromeWireMat);
    fSouth.rotation.z = Math.PI / 2;
    fSouth.position.set(0, 0, d / 2);
    rGroup.add(fSouth);
    const fWest = new THREE.Mesh(new THREE.CylinderGeometry(FRAME_R, FRAME_R, d, 8), chromeWireMat);
    fWest.rotation.x = Math.PI / 2;
    fWest.position.set(-w / 2, 0, 0);
    rGroup.add(fWest);
    const fEast = new THREE.Mesh(new THREE.CylinderGeometry(FRAME_R, FRAME_R, d, 8), chromeWireMat);
    fEast.rotation.x = Math.PI / 2;
    fEast.position.set(w / 2, 0, 0);
    rGroup.add(fEast);
    [-d / 6, d / 6].forEach((cz) => {
      const brace = new THREE.Mesh(new THREE.CylinderGeometry(FRAME_R, FRAME_R, w, 8), chromeWireMat);
      brace.rotation.z = Math.PI / 2;
      brace.position.set(0, -3e-3, cz);
      rGroup.add(brace);
    });
    const numWires = 14;
    const wireStep = (w - 0.04) / (numWires - 1);
    for (let i = 0; i < numWires; i++) {
      const wx = -w / 2 + 0.02 + i * wireStep;
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(WIRE_R, WIRE_R, d - 0.01, 6), chromeWireMat);
      wire.rotation.x = Math.PI / 2;
      wire.position.set(wx, 2e-3, 0);
      rGroup.add(wire);
    }
    return rGroup;
  };
  const ovenBlackEnamelMat = new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.35,
    metalness: 0.65
  });
  localMats.push(ovenBlackEnamelMat);
  const ovenGlassMat = new THREE.MeshPhysicalMaterial({
    color: "#020617",
    transmission: 0.82,
    opacity: 0.85,
    transparent: true,
    roughness: 0.1,
    metalness: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  localMats.push(ovenGlassMat);
  const tableTopMat = new THREE.MeshStandardMaterial({
    color: "#27272a",
    roughness: 0.35,
    metalness: 0.3
  });
  localMats.push(tableTopMat);
  const stoolSeatMat = new THREE.MeshStandardMaterial({
    color: "#d97706",
    roughness: 0.45,
    metalness: 0.25
  });
  localMats.push(stoolSeatMat);
  const tPostSteelMat = new THREE.MeshStandardMaterial({
    color: "#475569",
    roughness: 0.35,
    metalness: 0.85
  });
  localMats.push(tPostSteelMat);
  const DOORWAY_W = 2;
  const DOORWAY_H = 3.2;
  const DOORWAY_CX = ROOM_CX;
  const southWallGroup = new THREE.Group();
  southWallGroup.name = "CanteenSouthPartitionWall";
  const buildPartitionBox = (w, h, d, cx, cy, cz) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    localGeos.push(geo);
    const mesh = new THREE.Mesh(geo, pebbledLongLeatherMat);
    mesh.position.set(cx, cy, cz);
    southWallGroup.add(mesh);
    return mesh;
  };
  const flankW = (ROOM_W - DOORWAY_W) / 2;
  const flankWestCX = ROOM_X_MIN + flankW / 2;
  const flankEastCX = ROOM_X_MAX - flankW / 2;
  const wallH = 5.985;
  const wallCY = LEVEL2_Y + wallH / 2;
  buildPartitionBox(flankW, wallH, 0.08, flankWestCX, wallCY, ROOM_Z_SOUTH);
  buildPartitionBox(flankW, wallH, 0.08, flankEastCX, wallCY, ROOM_Z_SOUTH);
  const headerH = wallH - DOORWAY_H;
  buildPartitionBox(DOORWAY_W, headerH, 0.08, DOORWAY_CX, LEVEL2_Y + DOORWAY_H + headerH / 2, ROOM_Z_SOUTH);
  const doorCasing = createDoorCasingMesh(DOORWAY_W, DOORWAY_H, 0.1, 0.14, darkGoldTrimMat, 5e-3);
  doorCasing.position.set(DOORWAY_CX, LEVEL2_Y, ROOM_Z_SOUTH);
  doorCasing.rotation.y = Math.PI / 2;
  southWallGroup.add(doorCasing);
  group.add(southWallGroup);
  const COUNTER_DEPTH = 0.8;
  const COUNTER_HEIGHT = 0.95;
  const UNIT_CZ = ROOM_Z_NORTH + COUNTER_DEPTH / 2;
  const unitsGroup = new THREE.Group();
  unitsGroup.name = "KitchenUnitsRun";
  const SINK_UNIT_W = 2.4;
  const sinkUnitGroup = new THREE.Group();
  sinkUnitGroup.name = "SinkUnitWithCutout";
  sinkUnitGroup.position.set(WIN_CX, LEVEL2_Y, UNIT_CZ);
  const chassisH = COUNTER_HEIGHT - 0.05;
  const FLANK_W = (SINK_UNIT_W - 1.16) / 2;
  const CUPBOARD_OPEN_W = 1.16;
  const BTM_PLINTH_H = 0.12;
  const TOP_APRON_H = 0.06;
  const leftFlank = new THREE.Mesh(
    new THREE.BoxGeometry(FLANK_W, chassisH, COUNTER_DEPTH),
    texturedBlackBasicMat
  );
  leftFlank.position.set(-SINK_UNIT_W / 2 + FLANK_W / 2, chassisH / 2, 0);
  sinkUnitGroup.add(leftFlank);
  const rightFlank = new THREE.Mesh(
    new THREE.BoxGeometry(FLANK_W, chassisH, COUNTER_DEPTH),
    texturedBlackBasicMat
  );
  rightFlank.position.set(SINK_UNIT_W / 2 - FLANK_W / 2, chassisH / 2, 0);
  sinkUnitGroup.add(rightFlank);
  const centerPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(CUPBOARD_OPEN_W, BTM_PLINTH_H, COUNTER_DEPTH),
    texturedBlackBasicMat
  );
  centerPlinth.position.set(0, BTM_PLINTH_H / 2, 0);
  sinkUnitGroup.add(centerPlinth);
  const centerApron = new THREE.Mesh(
    new THREE.BoxGeometry(CUPBOARD_OPEN_W, TOP_APRON_H, 0.06),
    texturedBlackBasicMat
  );
  centerApron.position.set(0, 0.84 + TOP_APRON_H / 2, COUNTER_DEPTH / 2 - 0.03);
  sinkUnitGroup.add(centerApron);
  const cupboardInteriorMat = new THREE.MeshStandardMaterial({
    color: "#f8fafc",
    roughness: 0.45,
    metalness: 0.1,
    side: THREE.DoubleSide
  });
  localMats.push(cupboardInteriorMat);
  const cupbFloor = new THREE.Mesh(
    new THREE.BoxGeometry(CUPBOARD_OPEN_W, 0.02, COUNTER_DEPTH - 0.04),
    cupboardInteriorMat
  );
  cupbFloor.position.set(0, BTM_PLINTH_H + 0.01, -0.01);
  sinkUnitGroup.add(cupbFloor);
  const cupbBack = new THREE.Mesh(
    new THREE.BoxGeometry(CUPBOARD_OPEN_W, 0.72, 0.03),
    cupboardInteriorMat
  );
  cupbBack.position.set(0, 0.12 + 0.36, -COUNTER_DEPTH / 2 + 0.015);
  sinkUnitGroup.add(cupbBack);
  [-CUPBOARD_OPEN_W / 2 + 0.01, CUPBOARD_OPEN_W / 2 - 0.01].forEach((px) => {
    const pWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.72, COUNTER_DEPTH - 0.04),
      cupboardInteriorMat
    );
    pWall.position.set(px, 0.12 + 0.36, -0.01);
    sinkUnitGroup.add(pWall);
  });
  const plumbingGroup = new THREE.Group();
  plumbingGroup.name = "CupboardSinkPlumbing";
  const pipeChromeMat = new THREE.MeshStandardMaterial({
    color: "#e2e8f0",
    roughness: 0.2,
    metalness: 0.92
  });
  localMats.push(pipeChromeMat);
  const brassValveMat = new THREE.MeshStandardMaterial({
    color: "#d97706",
    roughness: 0.35,
    metalness: 0.85
  });
  localMats.push(brassValveMat);
  [-0.25, 0.25].forEach((dx) => {
    const locknut = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.025, 16), darkGoldTrimMat);
    locknut.position.set(dx, 0.7075, 0);
    plumbingGroup.add(locknut);
    const tailpiece = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 16), pipeChromeMat);
    tailpiece.position.set(dx, 0.565, 0);
    plumbingGroup.add(tailpiece);
  });
  const wasteArm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 16), pipeChromeMat);
  wasteArm1.rotation.z = Math.PI / 2;
  wasteArm1.position.set(-0.125, 0.44, 0);
  plumbingGroup.add(wasteArm1);
  const wasteArm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 16), pipeChromeMat);
  wasteArm2.rotation.z = Math.PI / 2;
  wasteArm2.position.set(0.125, 0.44, 0);
  plumbingGroup.add(wasteArm2);
  const sTee = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), pipeChromeMat);
  sTee.position.set(0, 0.44, 0);
  plumbingGroup.add(sTee);
  const ptrapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.44, 0),
    new THREE.Vector3(0, 0.3, 0.06),
    new THREE.Vector3(0, 0.3, 0.12),
    new THREE.Vector3(0, 0.36, 0.08),
    new THREE.Vector3(0, 0.36, -0.36)
  ]);
  const ptrapGeo = new THREE.TubeGeometry(ptrapCurve, 24, 0.018, 12, false);
  localGeos.push(ptrapGeo);
  const ptrapMesh = new THREE.Mesh(ptrapGeo, pipeChromeMat);
  plumbingGroup.add(ptrapMesh);
  const escutcheon = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.012, 20), pipeChromeMat);
  escutcheon.rotation.x = Math.PI / 2;
  escutcheon.position.set(0, 0.36, -COUNTER_DEPTH / 2 + 0.032);
  plumbingGroup.add(escutcheon);
  [-0.14, 0.14].forEach((vx, vIdx) => {
    const valveGroup = new THREE.Group();
    valveGroup.position.set(vx, 0.28, -COUNTER_DEPTH / 2 + 0.035);
    const vNipple = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 12), pipeChromeMat);
    vNipple.rotation.x = Math.PI / 2;
    valveGroup.add(vNipple);
    const vBody = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), brassValveMat);
    valveGroup.add(vBody);
    const vHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 0.02), darkGoldTrimMat);
    vHandle.position.set(0, 0, 0.025);
    valveGroup.add(vHandle);
    const targetHandleX = vIdx === 0 ? -0.09 : 0.09;
    const riserCurve = new THREE.LineCurve3(
      new THREE.Vector3(vx, 0.3, -0.34),
      new THREE.Vector3(targetHandleX, 0.94, -0.32)
    );
    const riserGeo = new THREE.TubeGeometry(riserCurve, 12, 7e-3, 8, false);
    localGeos.push(riserGeo);
    const riserMesh = new THREE.Mesh(riserGeo, pipeChromeMat);
    plumbingGroup.add(riserMesh);
    plumbingGroup.add(valveGroup);
  });
  sinkUnitGroup.add(plumbingGroup);
  const suppliesGroup = new THREE.Group();
  suppliesGroup.name = "CupboardCleaningSupplies";
  const soapGroup = new THREE.Group();
  soapGroup.position.set(-0.36, 0.13, 0.14);
  const soapBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.038, 0.17, 16),
    new THREE.MeshStandardMaterial({ color: "#eab308", roughness: 0.4, metalness: 0.1 })
  );
  soapBody.position.y = 0.085;
  soapGroup.add(soapBody);
  const soapCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.016, 0.03, 12),
    new THREE.MeshStandardMaterial({ color: "#dc2626", roughness: 0.3 })
  );
  soapCap.position.y = 0.185;
  soapGroup.add(soapCap);
  suppliesGroup.add(soapGroup);
  const cleanserCan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 0.18, 16),
    new THREE.MeshStandardMaterial({ color: "#059669", roughness: 0.5, metalness: 0.3 })
  );
  cleanserCan.position.set(-0.24, 0.13 + 0.09, 0.16);
  suppliesGroup.add(cleanserCan);
  const cleanserTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.039, 0.039, 0.015, 16),
    new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.3, metalness: 0.8 })
  );
  cleanserTop.position.set(-0.24, 0.13 + 0.185, 0.16);
  suppliesGroup.add(cleanserTop);
  const spongeGroup = new THREE.Group();
  spongeGroup.position.set(-0.34, 0.13, 0.02);
  const spongeYellow = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.022, 0.07),
    new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.9 })
  );
  spongeYellow.position.y = 0.011;
  spongeGroup.add(spongeYellow);
  const spongeGreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 8e-3, 0.07),
    new THREE.MeshStandardMaterial({ color: "#15803d", roughness: 0.95 })
  );
  spongeGreen.position.y = 0.026;
  spongeGroup.add(spongeGreen);
  suppliesGroup.add(spongeGroup);
  const brushGroup = new THREE.Group();
  brushGroup.position.set(-0.16, 0.13, 0.05);
  const brushHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.014, 0.16, 12),
    new THREE.MeshStandardMaterial({ color: "#b45309", roughness: 0.6 })
  );
  brushHandle.rotation.x = Math.PI / 2;
  brushHandle.position.set(0, 0.02, 0);
  brushGroup.add(brushHandle);
  const brushHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.025, 16),
    new THREE.MeshStandardMaterial({ color: "#92400e", roughness: 0.6 })
  );
  brushHead.position.set(0, 0.025, 0.08);
  brushGroup.add(brushHead);
  const bristles = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.036, 0.03, 16),
    new THREE.MeshStandardMaterial({ color: "#fef3c7", roughness: 0.9 })
  );
  bristles.position.set(0, 0.05, 0.08);
  brushGroup.add(bristles);
  suppliesGroup.add(brushGroup);
  const bucketGroup = new THREE.Group();
  bucketGroup.position.set(0.32, 0.13, 0.08);
  const bucketMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.09, 0.2, 20),
    new THREE.MeshStandardMaterial({ color: "#dc2626", roughness: 0.4, metalness: 0.15 })
  );
  bucketMesh.position.y = 0.1;
  bucketGroup.add(bucketMesh);
  const bucketRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.12, 8e-3, 8, 20),
    new THREE.MeshStandardMaterial({ color: "#b91c1c", roughness: 0.4 })
  );
  bucketRim.rotation.x = Math.PI / 2;
  bucketRim.position.y = 0.2;
  bucketGroup.add(bucketRim);
  const bailCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.12, 0.2, 0),
    new THREE.Vector3(0, 0.36, 0),
    new THREE.Vector3(0.12, 0.2, 0)
  );
  const bailMesh = new THREE.Mesh(new THREE.TubeGeometry(bailCurve, 16, 4e-3, 6, false), pipeChromeMat);
  bucketGroup.add(bailMesh);
  suppliesGroup.add(bucketGroup);
  const towelsGroup = new THREE.Group();
  towelsGroup.position.set(0.32, 0.13, -0.16);
  const towelColors = ["#ffffff", "#fef2f2", "#ffffff"];
  towelColors.forEach((tCol, idx) => {
    const towel = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.022, 0.18),
      new THREE.MeshStandardMaterial({ color: tCol, roughness: 0.9 })
    );
    towel.position.y = 0.011 + idx * 0.024;
    towelsGroup.add(towel);
  });
  suppliesGroup.add(towelsGroup);
  sinkUnitGroup.add(suppliesGroup);
  const CUTOUT_W = 1;
  const CUTOUT_D = 0.52;
  const topSlabShape = new THREE.Shape();
  topSlabShape.moveTo(-SINK_UNIT_W / 2, -COUNTER_DEPTH / 2);
  topSlabShape.lineTo(SINK_UNIT_W / 2, -COUNTER_DEPTH / 2);
  topSlabShape.lineTo(SINK_UNIT_W / 2, COUNTER_DEPTH / 2);
  topSlabShape.lineTo(-SINK_UNIT_W / 2, COUNTER_DEPTH / 2);
  topSlabShape.closePath();
  const sinkHole = new THREE.Path();
  sinkHole.moveTo(-CUTOUT_W / 2, -CUTOUT_D / 2);
  sinkHole.lineTo(CUTOUT_W / 2, -CUTOUT_D / 2);
  sinkHole.lineTo(CUTOUT_W / 2, CUTOUT_D / 2);
  sinkHole.lineTo(-CUTOUT_W / 2, CUTOUT_D / 2);
  sinkHole.closePath();
  topSlabShape.holes = [sinkHole];
  const topSlabGeo = new THREE.ExtrudeGeometry(topSlabShape, { depth: 0.05, bevelEnabled: false });
  topSlabGeo.rotateX(Math.PI / 2);
  localGeos.push(topSlabGeo);
  const topSlabMesh = new THREE.Mesh(topSlabGeo, stainlessMat);
  topSlabMesh.position.y = COUNTER_HEIGHT;
  sinkUnitGroup.add(topSlabMesh);
  const BASIN_DEPTH = 0.22;
  const BASIN_FLOOR_Y = COUNTER_HEIGHT - BASIN_DEPTH;
  const BASIN_WALL_THICK = 0.016;
  const basinGroup = new THREE.Group();
  basinGroup.name = "RecessedSinkBasin";
  const basinFloorGeo = new THREE.BoxGeometry(CUTOUT_W - 0.01, 0.02, CUTOUT_D - 0.01);
  localGeos.push(basinFloorGeo);
  const basinFloor = new THREE.Mesh(basinFloorGeo, stainlessMat);
  basinFloor.position.set(0, BASIN_FLOOR_Y - 0.01, 0);
  basinGroup.add(basinFloor);
  const basinBackGeo = new THREE.BoxGeometry(CUTOUT_W, BASIN_DEPTH, BASIN_WALL_THICK);
  localGeos.push(basinBackGeo);
  const basinBack = new THREE.Mesh(basinBackGeo, stainlessMat);
  basinBack.position.set(0, BASIN_FLOOR_Y + BASIN_DEPTH / 2, -CUTOUT_D / 2 + BASIN_WALL_THICK / 2);
  basinGroup.add(basinBack);
  const basinFrontGeo = new THREE.BoxGeometry(CUTOUT_W, BASIN_DEPTH, BASIN_WALL_THICK);
  localGeos.push(basinFrontGeo);
  const basinFront = new THREE.Mesh(basinFrontGeo, stainlessMat);
  basinFront.position.set(0, BASIN_FLOOR_Y + BASIN_DEPTH / 2, CUTOUT_D / 2 - BASIN_WALL_THICK / 2);
  basinGroup.add(basinFront);
  const sideWallD = CUTOUT_D - 2 * BASIN_WALL_THICK;
  const basinLeftGeo = new THREE.BoxGeometry(BASIN_WALL_THICK, BASIN_DEPTH, sideWallD);
  localGeos.push(basinLeftGeo);
  const basinLeft = new THREE.Mesh(basinLeftGeo, stainlessMat);
  basinLeft.position.set(-CUTOUT_W / 2 + BASIN_WALL_THICK / 2, BASIN_FLOOR_Y + BASIN_DEPTH / 2, 0);
  basinGroup.add(basinLeft);
  const basinRightGeo = new THREE.BoxGeometry(BASIN_WALL_THICK, BASIN_DEPTH, sideWallD);
  localGeos.push(basinRightGeo);
  const basinRight = new THREE.Mesh(basinRightGeo, stainlessMat);
  basinRight.position.set(CUTOUT_W / 2 - BASIN_WALL_THICK / 2, BASIN_FLOOR_Y + BASIN_DEPTH / 2, 0);
  basinGroup.add(basinRight);
  const basinDividerGeo = new THREE.BoxGeometry(0.026, BASIN_DEPTH - 0.02, sideWallD);
  localGeos.push(basinDividerGeo);
  const basinDivider = new THREE.Mesh(basinDividerGeo, stainlessMat);
  basinDivider.position.set(0, BASIN_FLOOR_Y + (BASIN_DEPTH - 0.02) / 2, 0);
  basinGroup.add(basinDivider);
  [-0.25, 0.25].forEach((dx) => {
    const drainRim = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 6e-3, 20), darkGoldTrimMat);
    drainRim.position.set(dx, BASIN_FLOOR_Y + 3e-3, 0);
    basinGroup.add(drainRim);
    const drainHole = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 8e-3, 20), texturedBlackBasicMat);
    drainHole.position.set(dx, BASIN_FLOOR_Y + 4e-3, 0);
    basinGroup.add(drainHole);
    const strainerPlug = new THREE.Mesh(new THREE.CircleGeometry(0.022, 12), darkGoldTrimMat);
    strainerPlug.rotation.x = -Math.PI / 2;
    strainerPlug.position.set(dx, BASIN_FLOOR_Y + 5e-3, 0);
    basinGroup.add(strainerPlug);
  });
  sinkUnitGroup.add(basinGroup);
  const faucetGroup = new THREE.Group();
  faucetGroup.name = "GooseneckFaucet";
  faucetGroup.position.set(0, COUNTER_HEIGHT, -CUTOUT_D / 2 - 0.06);
  const faucetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.35, 0),
    new THREE.Vector3(0, 0.48, 0.12),
    new THREE.Vector3(0, 0.38, 0.22)
  ]);
  const faucetGeo = new THREE.TubeGeometry(faucetCurve, 20, 0.016, 12, false);
  localGeos.push(faucetGeo);
  const faucetMesh = new THREE.Mesh(faucetGeo, stainlessMat);
  faucetGroup.add(faucetMesh);
  [-0.09, 0.09].forEach((hx) => {
    const handleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.04, 12), darkGoldTrimMat);
    handleBase.position.set(hx, 0.02, 0);
    faucetGroup.add(handleBase);
    const handleLever = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.08), darkGoldTrimMat);
    handleLever.position.set(hx, 0.045, 0.02);
    faucetGroup.add(handleLever);
  });
  sinkUnitGroup.add(faucetGroup);
  const CUPBOARD_DOOR_W = 0.58;
  const CUPBOARD_DOOR_H = 0.72;
  const CUPBOARD_DOOR_THICK = 0.025;
  const CUPBOARD_Y = 0.12 + CUPBOARD_DOOR_H / 2;
  const CUPBOARD_FRONT_Z = COUNTER_DEPTH / 2 + 0.015;
  const cupboardDoorMat = new THREE.MeshStandardMaterial({
    color: "#1e293b",
    roughness: 0.4,
    metalness: 0.3
  });
  localMats.push(cupboardDoorMat);
  const cupboardPivotL = new THREE.Group();
  cupboardPivotL.name = "CupboardPivotLeft";
  cupboardPivotL.position.set(-CUPBOARD_DOOR_W, CUPBOARD_Y, CUPBOARD_FRONT_Z);
  const cDoorLGeo = new THREE.BoxGeometry(CUPBOARD_DOOR_W, CUPBOARD_DOOR_H, CUPBOARD_DOOR_THICK);
  localGeos.push(cDoorLGeo);
  const cDoorLMesh = new THREE.Mesh(cDoorLGeo, [
    darkGoldTrimMat,
    darkGoldTrimMat,
    darkGoldTrimMat,
    darkGoldTrimMat,
    cupboardDoorMat,
    cupboardDoorMat
  ]);
  cDoorLMesh.position.x = CUPBOARD_DOOR_W / 2;
  cDoorLMesh.userData = { isCupboardDoor: true };
  cupboardPivotL.add(cDoorLMesh);
  const cHandleL = new THREE.Mesh(new THREE.CylinderGeometry(8e-3, 8e-3, 0.14, 10), darkGoldTrimMat);
  cHandleL.position.set(CUPBOARD_DOOR_W - 0.05, 0.1, CUPBOARD_DOOR_THICK / 2 + 0.015);
  cupboardPivotL.add(cHandleL);
  sinkUnitGroup.add(cupboardPivotL);
  const cupboardPivotR = new THREE.Group();
  cupboardPivotR.name = "CupboardPivotRight";
  cupboardPivotR.position.set(CUPBOARD_DOOR_W, CUPBOARD_Y, CUPBOARD_FRONT_Z);
  const cDoorRGeo = new THREE.BoxGeometry(CUPBOARD_DOOR_W, CUPBOARD_DOOR_H, CUPBOARD_DOOR_THICK);
  localGeos.push(cDoorRGeo);
  const cDoorRMesh = new THREE.Mesh(cDoorRGeo, [
    darkGoldTrimMat,
    darkGoldTrimMat,
    darkGoldTrimMat,
    darkGoldTrimMat,
    cupboardDoorMat,
    cupboardDoorMat
  ]);
  cDoorRMesh.position.x = -CUPBOARD_DOOR_W / 2;
  cDoorRMesh.userData = { isCupboardDoor: true };
  cupboardPivotR.add(cDoorRMesh);
  const cHandleR = new THREE.Mesh(new THREE.CylinderGeometry(8e-3, 8e-3, 0.14, 10), darkGoldTrimMat);
  cHandleR.position.set(-CUPBOARD_DOOR_W + 0.05, 0.1, CUPBOARD_DOOR_THICK / 2 + 0.015);
  cupboardPivotR.add(cHandleR);
  sinkUnitGroup.add(cupboardPivotR);
  const cupboardHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(CUPBOARD_DOOR_W * 2 + 0.1, CUPBOARD_DOOR_H + 0.1, 0.3),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  cupboardHitbox.position.set(0, CUPBOARD_Y, CUPBOARD_FRONT_Z + 0.05);
  cupboardHitbox.userData = { isCupboardDoor: true };
  sinkUnitGroup.add(cupboardHitbox);
  unitsGroup.add(sinkUnitGroup);
  const OVEN_W = 0.9;
  const OVEN_D = COUNTER_DEPTH;
  const OVEN_H = COUNTER_HEIGHT;
  const OVEN_1_CX = WIN_CX - SINK_UNIT_W / 2 - OVEN_W / 2 - 0.02;
  const OVEN_2_CX = WIN_CX + SINK_UNIT_W / 2 + OVEN_W / 2 + 0.02;
  const buildOven = (cx, ovenId) => {
    const ovenGroup = new THREE.Group();
    ovenGroup.name = `CommercialOven_${ovenId}`;
    ovenGroup.position.set(cx, LEVEL2_Y, UNIT_CZ);
    const CAVITY_W = 0.78;
    const CAVITY_H = 0.58;
    const CAVITY_D = 0.72;
    const HINGE_Y = 0.12;
    const DOOR_PANEL_H = CAVITY_H;
    const DOOR_PANEL_W = OVEN_W - 0.04;
    const sideWallW = (OVEN_W - CAVITY_W) / 2;
    const shellH = OVEN_H - 0.05;
    const oSideL = new THREE.Mesh(
      new THREE.BoxGeometry(sideWallW, shellH, OVEN_D),
      ovenBlackEnamelMat
    );
    oSideL.position.set(-OVEN_W / 2 + sideWallW / 2, shellH / 2, 0);
    ovenGroup.add(oSideL);
    const oSideR = new THREE.Mesh(
      new THREE.BoxGeometry(sideWallW, shellH, OVEN_D),
      ovenBlackEnamelMat
    );
    oSideR.position.set(OVEN_W / 2 - sideWallW / 2, shellH / 2, 0);
    ovenGroup.add(oSideR);
    const oBtmPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(CAVITY_W, HINGE_Y, OVEN_D),
      ovenBlackEnamelMat
    );
    oBtmPlinth.position.set(0, HINGE_Y / 2, 0);
    ovenGroup.add(oBtmPlinth);
    const oTopHeader = new THREE.Mesh(
      new THREE.BoxGeometry(CAVITY_W, shellH - (HINGE_Y + CAVITY_H), OVEN_D),
      ovenBlackEnamelMat
    );
    oTopHeader.position.set(0, (HINGE_Y + CAVITY_H + shellH) / 2, 0);
    ovenGroup.add(oTopHeader);
    const oBackWall = new THREE.Mesh(
      new THREE.BoxGeometry(CAVITY_W, CAVITY_H, 0.06),
      ovenBlackEnamelMat
    );
    oBackWall.position.set(0, HINGE_Y + CAVITY_H / 2, -OVEN_D / 2 + 0.03);
    ovenGroup.add(oBackWall);
    const cooktop = new THREE.Mesh(new THREE.BoxGeometry(OVEN_W, 0.05, OVEN_D), stainlessMat);
    cooktop.position.y = OVEN_H - 0.025;
    ovenGroup.add(cooktop);
    [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.18], [0.24, 0.18]].forEach(([bx, bz]) => {
      const burnerGrate = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.02, 16), darkGoldTrimMat);
      burnerGrate.position.set(bx, OVEN_H + 0.01, bz);
      ovenGroup.add(burnerGrate);
      const burnerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.024, 12), texturedBlackBasicMat);
      burnerCap.position.set(bx, OVEN_H + 0.012, bz);
      ovenGroup.add(burnerCap);
    });
    const panelH = 0.1;
    const panelY = 0.84;
    const ctrlPanel = new THREE.Mesh(new THREE.BoxGeometry(OVEN_W, panelH, 0.02), stainlessMat);
    ctrlPanel.position.set(0, panelY, OVEN_D / 2 + 0.01);
    ovenGroup.add(ctrlPanel);
    [-0.3, -0.1, 0.1, 0.3].forEach((kx) => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.018, 16), darkGoldTrimMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, panelY, OVEN_D / 2 + 0.025);
      ovenGroup.add(knob);
    });
    const cavityGroup = new THREE.Group();
    cavityGroup.name = `OvenCavity_${ovenId}`;
    const cavFloor = new THREE.Mesh(
      new THREE.BoxGeometry(CAVITY_W, 0.015, CAVITY_D),
      porcelainEnamelMat
    );
    cavFloor.position.set(0, HINGE_Y + 75e-4, 0.02);
    cavityGroup.add(cavFloor);
    const cavCeil = new THREE.Mesh(
      new THREE.BoxGeometry(CAVITY_W, 0.015, CAVITY_D),
      porcelainEnamelMat
    );
    cavCeil.position.set(0, HINGE_Y + CAVITY_H - 75e-4, 0.02);
    cavityGroup.add(cavCeil);
    const cavBack = new THREE.Mesh(
      new THREE.PlaneGeometry(CAVITY_W, CAVITY_H),
      porcelainEnamelMat
    );
    cavBack.position.set(0, HINGE_Y + CAVITY_H / 2, -OVEN_D / 2 + 0.061);
    cavityGroup.add(cavBack);
    const fanGrillMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.32),
      convectionFanMat
    );
    fanGrillMesh.position.set(0, HINGE_Y + CAVITY_H / 2, -OVEN_D / 2 + 0.062);
    cavityGroup.add(fanGrillMesh);
    [-CAVITY_W / 2 + 5e-3, CAVITY_W / 2 - 5e-3].forEach((sx) => {
      const sWall = new THREE.Mesh(
        new THREE.PlaneGeometry(CAVITY_D, CAVITY_H),
        porcelainEnamelMat
      );
      sWall.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
      sWall.position.set(sx, HINGE_Y + CAVITY_H / 2, 0.02);
      cavityGroup.add(sWall);
      [0.24, 0.36, 0.48, 0.6].forEach((ry) => {
        const runner = new THREE.Mesh(
          new THREE.BoxGeometry(0.016, 0.012, CAVITY_D - 0.06),
          darkGoldTrimMat
        );
        runner.position.set(sx + (sx < 0 ? 8e-3 : -8e-3), ry, 0.02);
        cavityGroup.add(runner);
      });
    });
    const broilGroup = new THREE.Group();
    broilGroup.position.set(0, HINGE_Y + CAVITY_H - 0.035, 0.02);
    const bCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 0, -0.22),
      new THREE.Vector3(0.28, 0, -0.22),
      new THREE.Vector3(0.28, 0, -0.08),
      new THREE.Vector3(-0.28, 0, -0.08),
      new THREE.Vector3(-0.28, 0, 0.08),
      new THREE.Vector3(0.28, 0, 0.08),
      new THREE.Vector3(0.28, 0, 0.22),
      new THREE.Vector3(-0.28, 0, 0.22)
    ]);
    const broilMesh = new THREE.Mesh(
      new THREE.TubeGeometry(bCurve, 32, 6e-3, 8, false),
      broilElementMat
    );
    broilGroup.add(broilMesh);
    [-0.2, 0.2].forEach((bx) => {
      [-0.15, 0.15].forEach((bz) => {
        const bClip = new THREE.Mesh(new THREE.CylinderGeometry(3e-3, 3e-3, 0.035, 8), darkGoldTrimMat);
        bClip.position.set(bx, 0.018, bz);
        broilGroup.add(bClip);
      });
    });
    cavityGroup.add(broilGroup);
    const bulbGroup = new THREE.Group();
    bulbGroup.position.set(0.28, HINGE_Y + CAVITY_H - 0.08, -OVEN_D / 2 + 0.075);
    const bulbLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: "#fef08a", fog: false })
    );
    bulbLens.rotation.x = Math.PI / 2;
    bulbGroup.add(bulbLens);
    const bulbGuard = new THREE.Mesh(new THREE.TorusGeometry(0.03, 4e-3, 6, 16), darkGoldTrimMat);
    bulbGuard.position.z = 5e-3;
    bulbGroup.add(bulbGuard);
    cavityGroup.add(bulbGroup);
    const lowerRack = createWireOvenRack(0.74, 0.64);
    lowerRack.position.set(0, 0.245, 0.02);
    cavityGroup.add(lowerRack);
    const upperRack = createWireOvenRack(0.74, 0.64);
    upperRack.position.set(0, 0.485, 0.02);
    cavityGroup.add(upperRack);
    if (ovenId === 1) {
      const foodGroup = new THREE.Group();
      foodGroup.name = "BakedLasagnaRoastingPan";
      foodGroup.position.set(0, 0.255, 0.02);
      const panBase = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.065, 0.38), stainlessMat);
      panBase.position.y = 0.0325;
      foodGroup.add(panBase);
      [-0.275, 0.275].forEach((hx) => {
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.032, 5e-3, 6, 14, Math.PI), darkGoldTrimMat);
        handle.rotation.z = hx < 0 ? Math.PI / 2 : -Math.PI / 2;
        handle.position.set(hx, 0.045, 0);
        foodGroup.add(handle);
      });
      const lasagnaMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.51, 0.35), lasagnaMat);
      lasagnaMesh.rotation.x = -Math.PI / 2;
      lasagnaMesh.position.y = 0.068;
      foodGroup.add(lasagnaMesh);
      cavityGroup.add(foodGroup);
    } else {
      const lowerBakeryGroup = new THREE.Group();
      lowerBakeryGroup.name = "BakedPiesInOven";
      lowerBakeryGroup.position.set(0, 0.255, 0.02);
      const pie1Group = new THREE.Group();
      pie1Group.position.set(-0.17, 0, 0);
      const tin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.11, 0.038, 24), stainlessMat);
      tin1.position.y = 0.019;
      pie1Group.add(tin1);
      const tin1Rim = new THREE.Mesh(new THREE.TorusGeometry(0.135, 6e-3, 8, 24), darkGoldTrimMat);
      tin1Rim.rotation.x = Math.PI / 2;
      tin1Rim.position.y = 0.038;
      pie1Group.add(tin1Rim);
      const applePie = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), applePieMat);
      applePie.rotation.x = -Math.PI / 2;
      applePie.position.y = 0.04;
      pie1Group.add(applePie);
      lowerBakeryGroup.add(pie1Group);
      const pie2Group = new THREE.Group();
      pie2Group.position.set(0.17, 0, 0);
      const tin2 = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.11, 0.038, 24), stainlessMat);
      tin2.position.y = 0.019;
      pie2Group.add(tin2);
      const tin2Rim = new THREE.Mesh(new THREE.TorusGeometry(0.135, 6e-3, 8, 24), darkGoldTrimMat);
      tin2Rim.rotation.x = Math.PI / 2;
      tin2Rim.position.y = 0.038;
      pie2Group.add(tin2Rim);
      const cherryPie = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), cherryPieMat);
      cherryPie.rotation.x = -Math.PI / 2;
      cherryPie.position.y = 0.04;
      pie2Group.add(cherryPie);
      lowerBakeryGroup.add(pie2Group);
      cavityGroup.add(lowerBakeryGroup);
      const biscuitSheetGroup = new THREE.Group();
      biscuitSheetGroup.name = "BakingSheetWithBiscuits";
      biscuitSheetGroup.position.set(0, 0.495, 0.02);
      const sheetPan = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.018, 0.38), stainlessMat);
      sheetPan.position.y = 9e-3;
      biscuitSheetGroup.add(sheetPan);
      const biscuitsMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.35), biscuitsSheetMat);
      biscuitsMesh.rotation.x = -Math.PI / 2;
      biscuitsMesh.position.y = 0.02;
      biscuitSheetGroup.add(biscuitsMesh);
      cavityGroup.add(biscuitSheetGroup);
    }
    const ovenLight = new THREE.PointLight("#f59e0b", 0.8, 3.5);
    ovenLight.position.set(0, HINGE_Y + CAVITY_H - 0.1, 0);
    cavityGroup.add(ovenLight);
    ovenGroup.add(cavityGroup);
    const DOOR_PANEL_THICK = 0.045;
    const doorPivot = new THREE.Group();
    doorPivot.name = `OvenDoorPivot_${ovenId}`;
    doorPivot.position.set(0, HINGE_Y, OVEN_D / 2 + 0.015);
    const frameGeo = new THREE.BoxGeometry(DOOR_PANEL_W, DOOR_PANEL_H, DOOR_PANEL_THICK);
    localGeos.push(frameGeo);
    const frameMesh = new THREE.Mesh(frameGeo, ovenBlackEnamelMat);
    frameMesh.position.set(0, DOOR_PANEL_H / 2, DOOR_PANEL_THICK / 2);
    frameMesh.userData = { isOvenDoor: true, ovenId };
    doorPivot.add(frameMesh);
    const winGeo = new THREE.BoxGeometry(0.52, 0.32, DOOR_PANEL_THICK + 5e-3);
    localGeos.push(winGeo);
    const winMesh = new THREE.Mesh(winGeo, ovenGlassMat);
    winMesh.position.set(0, DOOR_PANEL_H / 2, DOOR_PANEL_THICK / 2);
    winMesh.userData = { isOvenDoor: true, ovenId };
    doorPivot.add(winMesh);
    const innerLiner = new THREE.Mesh(
      new THREE.PlaneGeometry(DOOR_PANEL_W - 0.04, DOOR_PANEL_H - 0.04),
      porcelainEnamelMat
    );
    innerLiner.position.set(0, DOOR_PANEL_H / 2, -1e-3);
    innerLiner.userData = { isOvenDoor: true, ovenId };
    doorPivot.add(innerLiner);
    const gasketGeo = new THREE.BoxGeometry(DOOR_PANEL_W - 0.06, DOOR_PANEL_H - 0.06, 8e-3);
    const gasket = new THREE.Mesh(gasketGeo, texturedBlackBasicMat);
    gasket.position.set(0, DOOR_PANEL_H / 2, -3e-3);
    gasket.userData = { isOvenDoor: true, ovenId };
    doorPivot.add(gasket);
    const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 16), darkGoldTrimMat);
    handleBar.rotation.z = Math.PI / 2;
    handleBar.position.set(0, DOOR_PANEL_H - 0.08, DOOR_PANEL_THICK + 0.035);
    handleBar.userData = { isOvenDoor: true, ovenId };
    doorPivot.add(handleBar);
    [-0.26, 0.26].forEach((hx) => {
      const standoff = new THREE.Mesh(new THREE.CylinderGeometry(8e-3, 8e-3, 0.035, 8), darkGoldTrimMat);
      standoff.rotation.x = Math.PI / 2;
      standoff.position.set(hx, DOOR_PANEL_H - 0.08, DOOR_PANEL_THICK + 0.018);
      standoff.userData = { isOvenDoor: true, ovenId };
      doorPivot.add(standoff);
    });
    ovenGroup.add(doorPivot);
    const ovenHitbox = new THREE.Mesh(
      new THREE.BoxGeometry(OVEN_W, DOOR_PANEL_H + 0.1, 0.3),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    ovenHitbox.position.set(0, HINGE_Y + DOOR_PANEL_H / 2, OVEN_D / 2 + 0.08);
    ovenHitbox.userData = { isOvenDoor: true, ovenId };
    ovenGroup.add(ovenHitbox);
    unitsGroup.add(ovenGroup);
    return { pivot: doorPivot, hitbox: ovenHitbox, light: ovenLight };
  };
  const oven1 = buildOven(OVEN_1_CX, 1);
  const oven2 = buildOven(OVEN_2_CX, 2);
  const PREP_W_WEST = OVEN_1_CX - OVEN_W / 2 - (ROOM_X_MIN + 0.1);
  const PREP_CX_WEST = (ROOM_X_MIN + 0.1 + (OVEN_1_CX - OVEN_W / 2)) / 2;
  const prepWest = new THREE.Mesh(new THREE.BoxGeometry(PREP_W_WEST, COUNTER_HEIGHT, COUNTER_DEPTH), stainlessMat);
  prepWest.position.set(PREP_CX_WEST, LEVEL2_Y + COUNTER_HEIGHT / 2, UNIT_CZ);
  unitsGroup.add(prepWest);
  const PREP_W_EAST = ROOM_X_MAX - 0.1 - (OVEN_2_CX + OVEN_W / 2);
  const PREP_CX_EAST = (OVEN_2_CX + OVEN_W / 2 + (ROOM_X_MAX - 0.1)) / 2;
  const prepEast = new THREE.Mesh(new THREE.BoxGeometry(PREP_W_EAST, COUNTER_HEIGHT, COUNTER_DEPTH), stainlessMat);
  prepEast.position.set(PREP_CX_EAST, LEVEL2_Y + COUNTER_HEIGHT / 2, UNIT_CZ);
  unitsGroup.add(prepEast);
  group.add(unitsGroup);
  const CANTEEN_DESK_L = 2.8;
  const CANTEEN_DESK_W = 0.76;
  const CANTEEN_DESK_H = 0.76;
  const CANTEEN_CZ = -16.2;
  const DESK_X_POSITIONS = [-33, -30, -27];
  const canteenGroup = new THREE.Group();
  canteenGroup.name = "CanteenDesksWithTPostSeating";
  DESK_X_POSITIONS.forEach((dx, dIdx) => {
    const tableGroup = new THREE.Group();
    tableGroup.name = `CanteenTable_${dIdx + 1}`;
    tableGroup.position.set(dx, LEVEL2_Y, CANTEEN_CZ);
    const tableGeo = new THREE.BoxGeometry(CANTEEN_DESK_W, 0.045, CANTEEN_DESK_L);
    localGeos.push(tableGeo);
    const tableMesh = new THREE.Mesh(tableGeo, [
      darkGoldTrimMat,
      darkGoldTrimMat,
      tableTopMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat
    ]);
    tableMesh.position.y = CANTEEN_DESK_H - 0.045 / 2;
    tableGroup.add(tableMesh);
    [-CANTEEN_DESK_L / 2 + 0.35, CANTEEN_DESK_L / 2 - 0.35].forEach((lz) => {
      const legPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.038, CANTEEN_DESK_H - 0.05, 16),
        tPostSteelMat
      );
      legPost.position.set(0, (CANTEEN_DESK_H - 0.05) / 2, lz);
      tableGroup.add(legPost);
      const crossFoot = new THREE.Mesh(
        new THREE.BoxGeometry(CANTEEN_DESK_W - 0.1, 0.035, 0.08),
        tPostSteelMat
      );
      crossFoot.position.set(0, 0.0175, lz);
      tableGroup.add(crossFoot);
    });
    const SEAT_OFFSET_X = CANTEEN_DESK_W / 2 + 0.28;
    const SEAT_H = 0.46;
    const STOOL_R = 0.16;
    const seatZOffsets = [-1.05, -0.35, 0.35, 1.05];
    [-SEAT_OFFSET_X, SEAT_OFFSET_X].forEach((sx) => {
      seatZOffsets.forEach((sz) => {
        const stoolGroup = new THREE.Group();
        stoolGroup.position.set(sx, 0, sz);
        const floorFlange = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.09, 0.018, 16),
          tPostSteelMat
        );
        floorFlange.position.y = 9e-3;
        stoolGroup.add(floorFlange);
        const postCol = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.024, SEAT_H - 0.04, 14),
          tPostSteelMat
        );
        postCol.position.y = (SEAT_H - 0.04) / 2;
        stoolGroup.add(postCol);
        const armLength = Math.abs(sx) - 0.05;
        const armDir = sx > 0 ? -1 : 1;
        const tArm = new THREE.Mesh(
          new THREE.CylinderGeometry(0.018, 0.018, armLength, 12),
          tPostSteelMat
        );
        tArm.rotation.z = Math.PI / 2;
        tArm.position.set(armDir * armLength / 2, 0.22, 0);
        stoolGroup.add(tArm);
        const seatPuck = new THREE.Mesh(
          new THREE.CylinderGeometry(STOOL_R, STOOL_R, 0.038, 24),
          stoolSeatMat
        );
        seatPuck.position.y = SEAT_H - 0.019;
        stoolGroup.add(seatPuck);
        const seatRim = new THREE.Mesh(
          new THREE.TorusGeometry(STOOL_R, 8e-3, 8, 24),
          darkGoldTrimMat
        );
        seatRim.rotation.x = Math.PI / 2;
        seatRim.position.y = SEAT_H - 0.019;
        stoolGroup.add(seatRim);
        tableGroup.add(stoolGroup);
      });
    });
    canteenGroup.add(tableGroup);
  });
  group.add(canteenGroup);
  const canteenLight1 = new THREE.PointLight("#fef08a", 2.2, 16);
  canteenLight1.position.set(-32, LEVEL2_Y + 4.8, CANTEEN_CZ);
  group.add(canteenLight1);
  const canteenLight2 = new THREE.PointLight("#fef08a", 2.2, 16);
  canteenLight2.position.set(-28, LEVEL2_Y + 4.8, CANTEEN_CZ);
  group.add(canteenLight2);
  let isOven1Open = false;
  let oven1Progress = 0;
  let isOven2Open = false;
  let oven2Progress = 0;
  let isCupboardOpen = false;
  let cupboardProgress = 0;
  const update = (delta) => {
    const step = Math.min(1, delta * 6);
    const targetOven1 = isOven1Open ? 1 : 0;
    oven1Progress = THREE.MathUtils.lerp(oven1Progress, targetOven1, step);
    oven1.pivot.rotation.x = oven1Progress * 1.4;
    oven1.light.intensity = 0.8 + oven1Progress * 1.6;
    const targetOven2 = isOven2Open ? 1 : 0;
    oven2Progress = THREE.MathUtils.lerp(oven2Progress, targetOven2, step);
    oven2.pivot.rotation.x = oven2Progress * 1.4;
    oven2.light.intensity = 0.8 + oven2Progress * 1.6;
    const targetCupboard = isCupboardOpen ? 1 : 0;
    cupboardProgress = THREE.MathUtils.lerp(cupboardProgress, targetCupboard, step);
    cupboardPivotL.rotation.y = -cupboardProgress * 1.7;
    cupboardPivotR.rotation.y = cupboardProgress * 1.7;
  };
  const handleClick = (clickedObject) => {
    let curr = clickedObject;
    while (curr && curr !== group) {
      if (curr.userData?.isOvenDoor) {
        if (curr.userData.ovenId === 1) {
          isOven1Open = !isOven1Open;
        } else if (curr.userData.ovenId === 2) {
          isOven2Open = !isOven2Open;
        }
        return true;
      }
      if (curr.userData?.isCupboardDoor) {
        isCupboardOpen = !isCupboardOpen;
        return true;
      }
      curr = curr.parent;
    }
    return false;
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    const feet = Math.min(candidatePos.y, curPos.y) - 2;
    if (feet < 5.5 || feet > 11.8) return false;
    const px = candidatePos.x;
    const pz = candidatePos.z;
    const r = playerRadius;
    const inSouthWallX = px >= ROOM_X_MIN - r && px <= ROOM_X_MAX + r;
    const crossingSouthWall = curPos.z < ROOM_Z_SOUTH && pz >= ROOM_Z_SOUTH - r || curPos.z >= ROOM_Z_SOUTH && pz <= ROOM_Z_SOUTH + r;
    if (inSouthWallX && crossingSouthWall) {
      const inDoorway = px >= DOORWAY_CX - DOORWAY_W / 2 + r && px <= DOORWAY_CX + DOORWAY_W / 2 - r;
      if (!inDoorway) return true;
    }
    if (pz <= ROOM_Z_NORTH + COUNTER_DEPTH + r && pz >= ROOM_Z_NORTH - r) {
      if (px >= ROOM_X_MIN - r && px <= ROOM_X_MAX + r) {
        return true;
      }
    }
    const TABLE_HALF_L = CANTEEN_DESK_L / 2;
    const TABLE_TOTAL_HALF_W = 0.7;
    for (let i = 0; i < DESK_X_POSITIONS.length; i++) {
      const dx = DESK_X_POSITIONS[i];
      if (Math.abs(px - dx) <= TABLE_TOTAL_HALF_W + r && Math.abs(pz - CANTEEN_CZ) <= TABLE_HALF_L + r) {
        return true;
      }
    }
    return false;
  };
  const surface = (pos, feet, playerRadius = 0.35) => {
    const inRoomX = pos.x >= ROOM_X_MIN + playerRadius && pos.x <= ROOM_X_MAX - playerRadius;
    const inRoomZ = pos.z >= ROOM_Z_NORTH + playerRadius && pos.z <= ROOM_Z_SOUTH - playerRadius;
    if (inRoomX && inRoomZ && Math.abs(feet - LEVEL2_Y) < 1) {
      return LEVEL2_Y;
    }
    return null;
  };
  const dispose = () => {
    proceduralUnregisters.forEach((u) => u());
    proceduralUnregisters.length = 0;
    group.removeFromParent();
    localGeos.forEach((g) => g.dispose());
    localMats.forEach((m) => m.dispose());
    localTextures.forEach((t) => t.dispose());
  };
  return {
    group,
    update,
    handleClick,
    checkCollision,
    surface,
    dispose,
    get isOven1Open() {
      return isOven1Open;
    },
    get isOven2Open() {
      return isOven2Open;
    },
    get isCupboardOpen() {
      return isCupboardOpen;
    }
  };
}

// policeStation.ts
export function createPoliceStation({ THREE, createCellBarWall, create2x1SeatingPlanterIsland, registerProceduralCanvas, createPoliceStationStairs, createDoorCasingMesh, darkGoldTrimMat, WINDOW_WIDTH, WINDOW_HEIGHT, winOuterGoldFrameGeo, winBlackFrameAndCrossGeo, windowMullionBlackMat }, textureLoader, sharedMaterials) {
  const stationGroup = new THREE.Group();
  stationGroup.name = "PoliceStation";
  const interiorGroup = new THREE.Group();
  interiorGroup.name = "PoliceStationInterior";
  interiorGroup.visible = false;
  const STA_X_MIN = -93;
  const STA_X_MAX = -66;
  const STA_W = 27;
  const STA_CX = -79.5;
  const STA_Z_SOUTH = -38;
  const STA_Z_NORTH = -14;
  const STA_D = 24;
  const STA_CZ = -26;
  const STA_H = 12;
  const DOOR_Z = -14;
  const OPENING_W = 4;
  const OPENING_H = 4;
  const wallTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/police-station/textures/wall.png";
  const wallTex = textureLoader.load(wallTexUrl);
  wallTex.wrapS = THREE.RepeatWrapping;
  wallTex.wrapT = THREE.RepeatWrapping;
  wallTex.colorSpace = THREE.SRGBColorSpace;
  const stationWallMat = new THREE.MeshBasicMaterial({ map: wallTex, side: THREE.FrontSide, fog: false });
  const cellBrickTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/citybricks.jpg");
  cellBrickTex.wrapS = THREE.RepeatWrapping;
  cellBrickTex.wrapT = THREE.RepeatWrapping;
  cellBrickTex.colorSpace = THREE.SRGBColorSpace;
  const cellBrickMat = new THREE.MeshBasicMaterial({ map: cellBrickTex, side: THREE.DoubleSide, fog: false });
  const ceilTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/police-station/textures/ceiling.jpg";
  const ceilTex = textureLoader.load(ceilTexUrl);
  ceilTex.wrapS = THREE.RepeatWrapping;
  ceilTex.wrapT = THREE.RepeatWrapping;
  ceilTex.repeat.set(2, 1);
  ceilTex.colorSpace = THREE.SRGBColorSpace;
  const stationCeilMat = new THREE.MeshBasicMaterial({ map: ceilTex, side: THREE.FrontSide, fog: false });
  const floorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/police-station/textures/floor.jpg";
  const floorTex = textureLoader.load(floorTexUrl);
  floorTex.wrapS = THREE.RepeatWrapping;
  floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(1, 1);
  floorTex.colorSpace = THREE.SRGBColorSpace;
  const stationFloorMat = new THREE.MeshBasicMaterial({
    map: floorTex,
    side: THREE.FrontSide,
    fog: false
  });
  const cellBarWall = createCellBarWall();
  const upperCellBarWall = createCellBarWall({
    position: [-88, 6, -26],
    cellNumberOffset: 4
  });
  const northIsland = create2x1SeatingPlanterIsland({
    position: [-65, 0, -21.995],
    islandWidth: 3.87,
    islandDepth: 2,
    side: "north",
    treePlacement: "outside"
  });
  stationGroup.add(northIsland);
  const southIsland = create2x1SeatingPlanterIsland({
    position: [-65, 0, -30.005],
    islandWidth: 3.87,
    islandDepth: 2,
    side: "south",
    treePlacement: "outside"
  });
  stationGroup.add(southIsland);
  const concreteFloorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/concrete-floor.jpg";
  const concreteFloorTex = textureLoader.load(concreteFloorTexUrl);
  concreteFloorTex.wrapS = THREE.RepeatWrapping;
  concreteFloorTex.wrapT = THREE.RepeatWrapping;
  concreteFloorTex.repeat.set(1, 1);
  concreteFloorTex.colorSpace = THREE.SRGBColorSpace;
  const jailCellFloorMat = new THREE.MeshBasicMaterial({
    map: concreteFloorTex,
    side: THREE.FrontSide,
    fog: false
  });
  const policeDoorTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/police-station/textures/police-door.png";
  const policeDoorTex = textureLoader.load(policeDoorTexUrl);
  policeDoorTex.colorSpace = THREE.SRGBColorSpace;
  const policeDoorMat = new THREE.MeshBasicMaterial({ map: policeDoorTex, side: THREE.DoubleSide, fog: false });
  const backlitWindowCanvas = document.createElement("canvas");
  backlitWindowCanvas.width = 512;
  backlitWindowCanvas.height = 512;
  const bwcCtx = backlitWindowCanvas.getContext("2d");
  if (bwcCtx) {
    const grad = bwcCtx.createRadialGradient(256, 230, 40, 256, 256, 360);
    grad.addColorStop(0, "#fde68a");
    grad.addColorStop(0.2, "#e6b052");
    grad.addColorStop(0.45, "#ad7b30");
    grad.addColorStop(0.72, "#785322");
    grad.addColorStop(0.88, "#4a3316");
    grad.addColorStop(1, "#2c1d0c");
    bwcCtx.fillStyle = grad;
    bwcCtx.fillRect(0, 0, 512, 512);
    const slatH = 12;
    const gapH = 6;
    for (let y = 10; y < 502; y += slatH + gapH) {
      bwcCtx.fillStyle = "rgba(44, 29, 12, 0.32)";
      bwcCtx.fillRect(0, y, 512, slatH);
      bwcCtx.fillStyle = "rgba(253, 230, 138, 0.28)";
      bwcCtx.fillRect(0, y + slatH, 512, gapH);
    }
    [140, 372].forEach((tapeX) => {
      bwcCtx.fillStyle = "rgba(50, 32, 14, 0.36)";
      bwcCtx.fillRect(tapeX - 10, 0, 20, 512);
      bwcCtx.fillStyle = "rgba(230, 176, 82, 0.22)";
      bwcCtx.fillRect(tapeX - 4, 0, 8, 512);
    });
    for (let i = 0; i < 6e3; i++) {
      const nx = Math.random() * 512;
      const ny = Math.random() * 512;
      const alpha = 0.02 + Math.random() * 0.04;
      bwcCtx.fillStyle = Math.random() > 0.5 ? `rgba(253, 230, 138, ${alpha})` : `rgba(44, 29, 12, ${alpha * 1.4})`;
      bwcCtx.fillRect(nx, ny, 2, 2);
    }
  }
  const backlitWindowTex = new THREE.CanvasTexture(backlitWindowCanvas);
  backlitWindowTex.colorSpace = THREE.SRGBColorSpace;
  registerProceduralCanvas("policeStation", "backlit-blinds", "Backlit Venetian Blinds", backlitWindowCanvas);
  const exteriorBacklitGlassMat = new THREE.MeshBasicMaterial({
    map: backlitWindowTex,
    side: THREE.FrontSide,
    fog: false
  });
  const interiorNeutralGlassMat = new THREE.MeshStandardMaterial({
    color: "#1e293b",
    transparent: true,
    opacity: 0.45,
    roughness: 0.15,
    metalness: 0.1,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const applyExtUv = (geo) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const worldX = pos.getX(i);
        const worldY = pos.getY(i);
        uv.setXY(i, (worldX + 93) / 12, worldY / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const northWallShape = new THREE.Shape();
  northWallShape.moveTo(-93, 0);
  northWallShape.lineTo(-66, 0);
  northWallShape.lineTo(-66, 12);
  northWallShape.lineTo(-93, 12);
  northWallShape.lineTo(-93, 0);
  const northWindowXs = [-77, -69];
  northWindowXs.forEach((wx) => {
    const holeL = new THREE.Path();
    holeL.moveTo(wx - 1.062, 1.798);
    holeL.lineTo(wx + 1.062, 1.798);
    holeL.lineTo(wx + 1.062, 3.852);
    holeL.lineTo(wx - 1.062, 3.852);
    holeL.lineTo(wx - 1.062, 1.798);
    northWallShape.holes.push(holeL);
    const holeU = new THREE.Path();
    holeU.moveTo(wx - 1.062, 7.798);
    holeU.lineTo(wx + 1.062, 7.798);
    holeU.lineTo(wx + 1.062, 9.852);
    holeU.lineTo(wx - 1.062, 9.852);
    holeU.lineTo(wx - 1.062, 7.798);
    northWallShape.holes.push(holeU);
  });
  const northExtGeo = new THREE.ShapeGeometry(northWallShape);
  applyExtUv(northExtGeo);
  const northExtWall = new THREE.Mesh(northExtGeo, sharedMaterials.ext12mBrickMat);
  northExtWall.position.set(0, 0, DOOR_Z);
  stationGroup.add(northExtWall);
  const applyEastBrickUvs = (geo, centerZ) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const localX = pos.getX(i);
        const worldZ = centerZ - localX;
        const worldY = pos.getY(i);
        uv.setXY(i, (worldZ + 80) / 12, worldY / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const EAST_EXT_BRICK_X = -65.96;
  const eastSouthExtShape = new THREE.Shape();
  eastSouthExtShape.moveTo(-5, 0);
  eastSouthExtShape.lineTo(5, 0);
  eastSouthExtShape.lineTo(5, 12);
  eastSouthExtShape.lineTo(-5, 12);
  eastSouthExtShape.lineTo(-5, 0);
  const esWindowLocalXs = [2.25, -2.25];
  esWindowLocalXs.forEach((lx) => {
    const esWinL = new THREE.Path();
    esWinL.moveTo(lx - 1.062, 1.798);
    esWinL.lineTo(lx - 1.062, 3.852);
    esWinL.lineTo(lx + 1.062, 3.852);
    esWinL.lineTo(lx + 1.062, 1.798);
    esWinL.lineTo(lx - 1.062, 1.798);
    eastSouthExtShape.holes.push(esWinL);
    const esWinU = new THREE.Path();
    esWinU.moveTo(lx - 1.062, 7.798);
    esWinU.lineTo(lx - 1.062, 9.852);
    esWinU.lineTo(lx + 1.062, 9.852);
    esWinU.lineTo(lx + 1.062, 7.798);
    esWinU.lineTo(lx - 1.062, 7.798);
    eastSouthExtShape.holes.push(esWinU);
  });
  const eastSouthExtGeo = new THREE.ShapeGeometry(eastSouthExtShape);
  applyEastBrickUvs(eastSouthExtGeo, -33);
  const eastSouthExtWall = new THREE.Mesh(eastSouthExtGeo, sharedMaterials.ext12mBrickMat);
  eastSouthExtWall.position.set(EAST_EXT_BRICK_X, 0, -33);
  eastSouthExtWall.rotation.y = Math.PI / 2;
  stationGroup.add(eastSouthExtWall);
  const eastNorthExtShape = new THREE.Shape();
  eastNorthExtShape.moveTo(-5, 0);
  eastNorthExtShape.lineTo(5, 0);
  eastNorthExtShape.lineTo(5, 12);
  eastNorthExtShape.lineTo(-5, 12);
  eastNorthExtShape.lineTo(-5, 0);
  const enWindowLocalXs = [2.25, -2.25];
  enWindowLocalXs.forEach((lx) => {
    const enWinL = new THREE.Path();
    enWinL.moveTo(lx - 1.062, 1.798);
    enWinL.lineTo(lx - 1.062, 3.852);
    enWinL.lineTo(lx + 1.062, 3.852);
    enWinL.lineTo(lx + 1.062, 1.798);
    enWinL.lineTo(lx - 1.062, 1.798);
    eastNorthExtShape.holes.push(enWinL);
    const enWinU = new THREE.Path();
    enWinU.moveTo(lx - 1.062, 7.798);
    enWinU.lineTo(lx - 1.062, 9.852);
    enWinU.lineTo(lx + 1.062, 9.852);
    enWinU.lineTo(lx + 1.062, 7.798);
    enWinU.lineTo(lx - 1.062, 7.798);
    eastNorthExtShape.holes.push(enWinU);
  });
  const eastNorthExtGeo = new THREE.ShapeGeometry(eastNorthExtShape);
  applyEastBrickUvs(eastNorthExtGeo, -19);
  const eastNorthExtWall = new THREE.Mesh(eastNorthExtGeo, sharedMaterials.ext12mBrickMat);
  eastNorthExtWall.position.set(EAST_EXT_BRICK_X, 0, -19);
  eastNorthExtWall.rotation.y = Math.PI / 2;
  stationGroup.add(eastNorthExtWall);
  const eastHeaderExtGeo = new THREE.PlaneGeometry(4, 7.25);
  const ehePos = eastHeaderExtGeo.attributes.position;
  const eheUv = eastHeaderExtGeo.attributes.uv;
  if (ehePos && eheUv) {
    for (let i = 0; i < ehePos.count; i++) {
      const worldZ = -26 - ehePos.getX(i);
      const worldY = 8.375 + ehePos.getY(i);
      eheUv.setXY(i, (worldZ + 80) / 12, worldY / 12);
    }
    eheUv.needsUpdate = true;
  }
  const eastHeaderExtWall = new THREE.Mesh(eastHeaderExtGeo, sharedMaterials.ext12mBrickMat);
  eastHeaderExtWall.position.set(EAST_EXT_BRICK_X, 8.375, -26);
  eastHeaderExtWall.rotation.y = Math.PI / 2;
  stationGroup.add(eastHeaderExtWall);
  const stairs = createPoliceStationStairs(textureLoader, { stepWidthZ: 4.07 });
  stationGroup.add(stairs.group);
  const CASING_DEPTH = 0.16;
  const POCKET_X = -66;
  const ENTRANCE_Z = -26;
  const leafW = OPENING_W / 2;
  const leafH = OPENING_H;
  const leafThick = 0.035;
  const doorCasingMesh = createDoorCasingMesh(
    OPENING_W,
    OPENING_H,
    0.14,
    CASING_DEPTH,
    darkGoldTrimMat,
    0.75
    // Drops stiles 0.75m below landing to reach the floor!
  );
  doorCasingMesh.name = "PoliceStationDoorCasing";
  doorCasingMesh.position.set(-66, 0.75, -26);
  stationGroup.add(doorCasingMesh);
  const createPocketDoorLeaf = (isNorthLeaf) => {
    const leafGeo = new THREE.BoxGeometry(leafThick, leafH, leafW);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const pz = lPos.getZ(i);
        const py = lPos.getY(i);
        const nx = lNorm.getX(i);
        const v = (py + leafH / 2) / leafH;
        if (nx > 0.5) {
          const normZ = (pz + leafW / 2) / leafW;
          const u = isNorthLeaf ? 1 - normZ * 0.5 : (1 - normZ) * 0.5;
          lUv.setXY(i, u, v);
        } else if (nx < -0.5) {
          const normZ = (pz + leafW / 2) / leafW;
          const u = isNorthLeaf ? normZ * 0.5 : 0.5 + normZ * 0.5;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      policeDoorMat,
      // +X face (exterior)
      policeDoorMat,
      // -X face (interior)
      darkGoldTrimMat,
      // +Y top edge
      darkGoldTrimMat,
      // -Y bottom edge
      darkGoldTrimMat,
      // +Z stile
      darkGoldTrimMat
      // -Z stile
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafMesh.userData = { isPoliceDoor: true };
    return leafMesh;
  };
  const doorPivotNorth = new THREE.Group();
  doorPivotNorth.name = "PoliceDoorPivotNorth";
  doorPivotNorth.position.set(POCKET_X, 0.75 + leafH / 2, ENTRANCE_Z - leafW / 2);
  const doorMeshNorth = createPocketDoorLeaf(true);
  doorPivotNorth.add(doorMeshNorth);
  stationGroup.add(doorPivotNorth);
  const doorPivotSouth = new THREE.Group();
  doorPivotSouth.name = "PoliceDoorPivotSouth";
  doorPivotSouth.position.set(POCKET_X, 0.75 + leafH / 2, ENTRANCE_Z + leafW / 2);
  const doorMeshSouth = createPocketDoorLeaf(false);
  doorPivotSouth.add(doorMeshSouth);
  stationGroup.add(doorPivotSouth);
  const WINDOW_Y = 2.825;
  const winGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  const buildNorthWindow = (wx, wy) => {
    const winGroup = new THREE.Group();
    winGroup.position.set(wx, wy, DOOR_Z);
    const extGlass = new THREE.Mesh(winGlassGeo, exteriorBacklitGlassMat);
    extGlass.position.set(0, 0, 8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(winGlassGeo, interiorNeutralGlassMat);
    intGlass.rotation.y = Math.PI;
    intGlass.position.set(0, 0, -8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    const outerGoldFrame = new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat);
    winGroup.add(outerGoldFrame);
    const innerBlackFrame = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, 1e-3);
    winGroup.add(innerBlackFrame);
    return winGroup;
  };
  const buildEastWindow = (wz, wy) => {
    const winGroup = new THREE.Group();
    winGroup.position.set(-66, wy, wz);
    winGroup.rotation.y = Math.PI / 2;
    const extGlass = new THREE.Mesh(winGlassGeo, exteriorBacklitGlassMat);
    extGlass.position.set(0, 0, 8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(winGlassGeo, interiorNeutralGlassMat);
    intGlass.rotation.y = Math.PI;
    intGlass.position.set(0, 0, -8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    const outerGoldFrame = new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat);
    winGroup.add(outerGoldFrame);
    const innerBlackFrame = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, 1e-3);
    winGroup.add(innerBlackFrame);
    return winGroup;
  };
  const windowsGroup = new THREE.Group();
  windowsGroup.name = "PoliceStationWindows";
  northWindowXs.forEach((wx) => {
    windowsGroup.add(buildNorthWindow(wx, WINDOW_Y));
    windowsGroup.add(buildNorthWindow(wx, 8.825));
  });
  [-35.25, -30.75, -21.25, -16.75].forEach((wz) => {
    windowsGroup.add(buildEastWindow(wz, WINDOW_Y));
    windowsGroup.add(buildEastWindow(wz, 8.825));
  });
  const cellCenterZs = [-35, -29, -23, -17];
  const buildBarredCellWindow = (wz, wy) => {
    const winGroup = new THREE.Group();
    winGroup.name = `BarredCellWindow_${wz}_${wy}`;
    winGroup.position.set(STA_X_MIN, wy, wz);
    winGroup.rotation.y = -Math.PI / 2;
    const extGlass = new THREE.Mesh(winGlassGeo, exteriorBacklitGlassMat);
    extGlass.position.set(0, 0, -8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(winGlassGeo, interiorNeutralGlassMat);
    intGlass.rotation.y = Math.PI;
    intGlass.position.set(0, 0, 8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    const outerGoldFrame = new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat);
    winGroup.add(outerGoldFrame);
    const innerBlackFrame = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlackFrame.position.set(0, 0, 1e-3);
    winGroup.add(innerBlackFrame);
    const numBars = 5;
    const barRadius = 0.018;
    const innerW = WINDOW_WIDTH - 0.14;
    const barH = WINDOW_HEIGHT;
    const barStep = innerW / (numBars + 1);
    for (let b = 1; b <= numBars; b++) {
      const bx = -innerW / 2 + b * barStep;
      const barGeo = new THREE.CylinderGeometry(barRadius, barRadius, barH, 16);
      const barMesh = new THREE.Mesh(barGeo, windowMullionBlackMat);
      barMesh.position.set(bx, 0, 0.02);
      winGroup.add(barMesh);
    }
    const crossBarW = WINDOW_WIDTH;
    const innerH = WINDOW_HEIGHT - 0.14;
    [-innerH / 3, innerH / 3].forEach((cy) => {
      const crossGeo = new THREE.BoxGeometry(crossBarW, 0.035, 0.025);
      const crossMesh = new THREE.Mesh(crossGeo, windowMullionBlackMat);
      crossMesh.position.set(0, cy, 0.02);
      winGroup.add(crossMesh);
    });
    return winGroup;
  };
  cellCenterZs.forEach((wz) => {
    interiorGroup.add(buildBarredCellWindow(wz, WINDOW_Y));
    interiorGroup.add(buildBarredCellWindow(wz, 8.825));
  });
  stationGroup.add(windowsGroup);
  interiorGroup.add(cellBarWall.rootGroup);
  interiorGroup.add(upperCellBarWall.rootGroup);
  const JAIL_FLOOR_W = 5;
  const JAIL_FLOOR_CX = -90.5;
  const jailFloorGeo = new THREE.PlaneGeometry(JAIL_FLOOR_W, STA_D);
  const jfPos = jailFloorGeo.attributes.position;
  const jfUv = jailFloorGeo.attributes.uv;
  if (jfPos && jfUv) {
    for (let i = 0; i < jfPos.count; i++) {
      const wx = JAIL_FLOOR_CX + jfPos.getX(i);
      const wz = STA_CZ - jfPos.getY(i);
      jfUv.setXY(i, (wx + 93) / 6, (wz + 38) / 6);
    }
    jfUv.needsUpdate = true;
  }
  const jailFloorMesh = new THREE.Mesh(jailFloorGeo, jailCellFloorMat);
  jailFloorMesh.name = "PoliceJailCellsFloor";
  jailFloorMesh.rotation.x = -Math.PI / 2;
  jailFloorMesh.position.set(JAIL_FLOOR_CX, 45e-4, STA_CZ);
  interiorGroup.add(jailFloorMesh);
  const cellRoofTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/police-station/textures/cell-roof.jpg";
  const cellRoofTex = textureLoader.load(cellRoofTexUrl);
  cellRoofTex.colorSpace = THREE.SRGBColorSpace;
  cellRoofTex.wrapS = THREE.ClampToEdgeWrapping;
  cellRoofTex.wrapT = THREE.ClampToEdgeWrapping;
  const cellRoofMat = new THREE.MeshBasicMaterial({
    map: cellRoofTex,
    side: THREE.FrontSide,
    fog: false
  });
  const cellCeilGeo = new THREE.PlaneGeometry(JAIL_FLOOR_W, 6);
  cellCenterZs.forEach((cz, idx) => {
    const ceilMeshL1 = new THREE.Mesh(cellCeilGeo, cellRoofMat);
    ceilMeshL1.name = `CellCeiling_L1_${idx + 1}`;
    ceilMeshL1.rotation.x = Math.PI / 2;
    ceilMeshL1.position.set(JAIL_FLOOR_CX, 5.9, cz);
    interiorGroup.add(ceilMeshL1);
  });
  cellCenterZs.forEach((cz, idx) => {
    const ceilMeshL2 = new THREE.Mesh(cellCeilGeo, cellRoofMat);
    ceilMeshL2.name = `CellCeiling_L2_${idx + 5}`;
    ceilMeshL2.rotation.x = Math.PI / 2;
    ceilMeshL2.position.set(JAIL_FLOOR_CX, 11.98, cz);
    interiorGroup.add(ceilMeshL2);
  });
  const applyCatwalkBeamUvs = (geo, widthX, heightY, depthZ, isLongitudinalInX) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = Math.abs(norm.getY(i));
        let u = 0.5;
        let v = 0;
        if (ny > 0.5) {
          if (isLongitudinalInX) {
            u = (z + depthZ / 2) / depthZ;
            v = (x + widthX / 2) / 2;
          } else {
            u = (x + widthX / 2) / widthX;
            v = (z + depthZ / 2) / 2;
          }
        } else if (isLongitudinalInX) {
          u = (y + heightY / 2) / heightY;
          v = (x + widthX / 2) / 2;
        } else {
          u = (y + heightY / 2) / heightY;
          v = (z + depthZ / 2) / 2;
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
  };
  const upperJailFloorGeo = new THREE.PlaneGeometry(JAIL_FLOOR_W, STA_D);
  const ujfPos = upperJailFloorGeo.attributes.position;
  const ujfUv = upperJailFloorGeo.attributes.uv;
  if (ujfPos && ujfUv) {
    for (let i = 0; i < ujfPos.count; i++) {
      const wx = JAIL_FLOOR_CX + ujfPos.getX(i);
      const wz = STA_CZ - ujfPos.getY(i);
      ujfUv.setXY(i, (wx + 93) / 6, (wz + 38) / 6);
    }
    ujfUv.needsUpdate = true;
  }
  const upperJailFloorMesh = new THREE.Mesh(upperJailFloorGeo, jailCellFloorMat);
  upperJailFloorMesh.name = "PoliceJailCellsFloor_Upper";
  upperJailFloorMesh.rotation.x = -Math.PI / 2;
  upperJailFloorMesh.position.set(JAIL_FLOOR_CX, 6.005, STA_CZ);
  interiorGroup.add(upperJailFloorMesh);
  const LANDING_W = 2.4;
  const LANDING_CX = -86.76;
  const CATWALK_LEN_Z = 23.99;
  const landingFloorGeo = new THREE.PlaneGeometry(LANDING_W, CATWALK_LEN_Z);
  const lfPos = landingFloorGeo.attributes.position;
  const lfUv = landingFloorGeo.attributes.uv;
  if (lfPos && lfUv) {
    for (let i = 0; i < lfPos.count; i++) {
      const wx = LANDING_CX + lfPos.getX(i);
      const wz = STA_CZ - lfPos.getY(i);
      lfUv.setXY(i, (wx + 93) / 6, (wz + 38) / 6);
    }
    lfUv.needsUpdate = true;
  }
  const landingFloorMesh = new THREE.Mesh(landingFloorGeo, jailCellFloorMat);
  landingFloorMesh.name = "PoliceCatwalkLanding_Upper";
  landingFloorMesh.rotation.x = -Math.PI / 2;
  landingFloorMesh.position.set(LANDING_CX, 6.005, STA_CZ);
  interiorGroup.add(landingFloorMesh);
  const landingCoreGeo = new THREE.BoxGeometry(LANDING_W, 0.08, CATWALK_LEN_Z);
  applyCatwalkBeamUvs(landingCoreGeo, LANDING_W, 0.08, CATWALK_LEN_Z, false);
  const landingCoreMesh = new THREE.Mesh(landingCoreGeo, darkGoldTrimMat);
  landingCoreMesh.name = "PoliceCatwalkCoreSlab";
  landingCoreMesh.position.set(LANDING_CX, 5.96, STA_CZ);
  interiorGroup.add(landingCoreMesh);
  const landingEdgeBeamGeo = new THREE.BoxGeometry(0.06, 0.16, CATWALK_LEN_Z);
  applyCatwalkBeamUvs(landingEdgeBeamGeo, 0.06, 0.16, CATWALK_LEN_Z, false);
  const landingEdgeBeam = new THREE.Mesh(landingEdgeBeamGeo, darkGoldTrimMat);
  landingEdgeBeam.name = "PoliceCatwalkFasciaPlate";
  landingEdgeBeam.position.set(-85.53, 6, STA_CZ);
  interiorGroup.add(landingEdgeBeam);
  const catwalkRailingGroup = new THREE.Group();
  catwalkRailingGroup.name = "PoliceCatwalkRailing";
  const topRailGeo = new THREE.BoxGeometry(0.04, 0.04, CATWALK_LEN_Z);
  applyCatwalkBeamUvs(topRailGeo, 0.04, 0.04, CATWALK_LEN_Z, false);
  const topRailMesh = new THREE.Mesh(topRailGeo, darkGoldTrimMat);
  topRailMesh.position.set(-85.53, 7.1, STA_CZ);
  catwalkRailingGroup.add(topRailMesh);
  const midRailGeo = new THREE.BoxGeometry(0.04, 0.04, CATWALK_LEN_Z);
  applyCatwalkBeamUvs(midRailGeo, 0.04, 0.04, CATWALK_LEN_Z, false);
  const midRailMesh = new THREE.Mesh(midRailGeo, darkGoldTrimMat);
  midRailMesh.position.set(-85.53, 6.59, STA_CZ);
  catwalkRailingGroup.add(midRailMesh);
  const btmRailGeo = new THREE.BoxGeometry(0.04, 0.04, CATWALK_LEN_Z);
  applyCatwalkBeamUvs(btmRailGeo, 0.04, 0.04, CATWALK_LEN_Z, false);
  const btmRailMesh = new THREE.Mesh(btmRailGeo, darkGoldTrimMat);
  btmRailMesh.position.set(-85.53, 6.1, STA_CZ);
  catwalkRailingGroup.add(btmRailMesh);
  const postGeo = new THREE.BoxGeometry(0.035, 1.02, 0.035);
  const numPosts = 15;
  const postZStart = -37.8;
  const postZEnd = -14.2;
  const pStep = (postZEnd - postZStart) / (numPosts - 1);
  for (let p = 0; p < numPosts; p++) {
    const pz = postZStart + p * pStep;
    const postMesh = new THREE.Mesh(postGeo, darkGoldTrimMat);
    postMesh.position.set(-85.53, 6.59, pz);
    catwalkRailingGroup.add(postMesh);
  }
  const endRailGeo = new THREE.BoxGeometry(2.43, 0.04, 0.04);
  applyCatwalkBeamUvs(endRailGeo, 2.43, 0.04, 0.04, true);
  const southEndTopRail = new THREE.Mesh(endRailGeo, darkGoldTrimMat);
  southEndTopRail.position.set(-86.745, 7.1, -37.95);
  catwalkRailingGroup.add(southEndTopRail);
  const southEndMidRail = new THREE.Mesh(endRailGeo, darkGoldTrimMat);
  southEndMidRail.position.set(-86.745, 6.59, -37.95);
  catwalkRailingGroup.add(southEndMidRail);
  const southEndBtmRail = new THREE.Mesh(endRailGeo, darkGoldTrimMat);
  southEndBtmRail.position.set(-86.745, 6.1, -37.95);
  catwalkRailingGroup.add(southEndBtmRail);
  const northEndTopRail = new THREE.Mesh(endRailGeo, darkGoldTrimMat);
  northEndTopRail.position.set(-86.745, 7.1, -14.05);
  catwalkRailingGroup.add(northEndTopRail);
  const northEndMidRail = new THREE.Mesh(endRailGeo, darkGoldTrimMat);
  northEndMidRail.position.set(-86.745, 6.59, -14.05);
  catwalkRailingGroup.add(northEndMidRail);
  const northEndBtmRail = new THREE.Mesh(endRailGeo, darkGoldTrimMat);
  northEndBtmRail.position.set(-86.745, 6.1, -14.05);
  catwalkRailingGroup.add(northEndBtmRail);
  interiorGroup.add(catwalkRailingGroup);
  const MAIN_FLOOR_W = 22;
  const MAIN_FLOOR_CX = -77;
  const mainFloorGeo = new THREE.PlaneGeometry(MAIN_FLOOR_W, STA_D);
  const mfPos = mainFloorGeo.attributes.position;
  const mfUv = mainFloorGeo.attributes.uv;
  if (mfPos && mfUv) {
    for (let i = 0; i < mfPos.count; i++) {
      const wx = MAIN_FLOOR_CX + mfPos.getX(i);
      const wz = STA_CZ - mfPos.getY(i);
      mfUv.setXY(i, (wx + 88) / 4, (wz + 38) / 4);
    }
    mfUv.needsUpdate = true;
  }
  const mainFloorMesh = new THREE.Mesh(mainFloorGeo, stationFloorMat);
  mainFloorMesh.name = "PoliceMainStationFloor";
  mainFloorMesh.rotation.x = -Math.PI / 2;
  mainFloorMesh.position.set(MAIN_FLOOR_CX, 45e-4, STA_CZ);
  interiorGroup.add(mainFloorMesh);
  const ceilGeo = new THREE.PlaneGeometry(STA_W, STA_D);
  const ceilMesh = new THREE.Mesh(ceilGeo, stationCeilMat);
  ceilMesh.rotation.x = Math.PI / 2;
  ceilMesh.position.set(STA_CX, STA_H, STA_CZ);
  interiorGroup.add(ceilMesh);
  const southCellBrickGeo = new THREE.PlaneGeometry(5, STA_H);
  const scbPos = southCellBrickGeo.attributes.position;
  const scbUv = southCellBrickGeo.attributes.uv;
  if (scbPos && scbUv) {
    for (let i = 0; i < scbPos.count; i++) {
      const worldX = -90.5 + scbPos.getX(i);
      const worldY = scbPos.getY(i) + 6;
      const u = (worldX + 93) / 12;
      scbUv.setXY(i, u, worldY / 12);
    }
    scbUv.needsUpdate = true;
  }
  const southCellBrickWall = new THREE.Mesh(southCellBrickGeo, cellBrickMat);
  southCellBrickWall.position.set(-90.5, 6, STA_Z_SOUTH);
  southCellBrickWall.rotation.y = 0;
  interiorGroup.add(southCellBrickWall);
  const southHallGeo = new THREE.PlaneGeometry(22, STA_H);
  const shPos = southHallGeo.attributes.position;
  const shUv = southHallGeo.attributes.uv;
  if (shPos && shUv) {
    for (let i = 0; i < shPos.count; i++) {
      const worldX = -77 + shPos.getX(i);
      const worldY = shPos.getY(i) + 6;
      shUv.setXY(i, (worldX + 88) / 12, worldY / 12);
    }
    shUv.needsUpdate = true;
  }
  const southHallWall = new THREE.Mesh(southHallGeo, stationWallMat);
  southHallWall.position.set(-77, 6, STA_Z_SOUTH);
  southHallWall.rotation.y = 0;
  interiorGroup.add(southHallWall);
  const westWallShape = new THREE.Shape();
  westWallShape.moveTo(-12, 0);
  westWallShape.lineTo(12, 0);
  westWallShape.lineTo(12, 12);
  westWallShape.lineTo(-12, 12);
  westWallShape.lineTo(-12, 0);
  const cellWindowLocalXs = [-9, -3, 3, 9];
  cellWindowLocalXs.forEach((lx) => {
    const holeL = new THREE.Path();
    holeL.moveTo(lx - 1.062, 1.798);
    holeL.lineTo(lx + 1.062, 1.798);
    holeL.lineTo(lx + 1.062, 3.852);
    holeL.lineTo(lx - 1.062, 3.852);
    holeL.lineTo(lx - 1.062, 1.798);
    westWallShape.holes.push(holeL);
    const holeU = new THREE.Path();
    holeU.moveTo(lx - 1.062, 7.798);
    holeU.lineTo(lx + 1.062, 7.798);
    holeU.lineTo(lx + 1.062, 9.852);
    holeU.lineTo(lx - 1.062, 9.852);
    holeU.lineTo(lx - 1.062, 7.798);
    westWallShape.holes.push(holeU);
  });
  const westIntGeo = new THREE.ShapeGeometry(westWallShape);
  const wiPos = westIntGeo.attributes.position;
  const wiUv = westIntGeo.attributes.uv;
  if (wiPos && wiUv) {
    for (let i = 0; i < wiPos.count; i++) {
      const worldZ = STA_CZ + wiPos.getX(i);
      const worldY = wiPos.getY(i);
      wiUv.setXY(i, (worldZ + 38) / 12, worldY / 12);
    }
    wiUv.needsUpdate = true;
  }
  const westIntWall = new THREE.Mesh(westIntGeo, cellBrickMat);
  westIntWall.position.set(STA_X_MIN + 0.02, 0, STA_CZ);
  westIntWall.rotation.y = Math.PI / 2;
  interiorGroup.add(westIntWall);
  const applyEastWallpaperUvs = (geo, centerZ) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const localX = pos.getX(i);
        const worldZ = centerZ + localX;
        const worldY = pos.getY(i);
        uv.setXY(i, (worldZ + 38) / 12, worldY / 12);
      }
      uv.needsUpdate = true;
    }
  };
  const EAST_INT_WALL_X = -66.04;
  const eastSouthIntShape = new THREE.Shape();
  eastSouthIntShape.moveTo(-5, 0);
  eastSouthIntShape.lineTo(5, 0);
  eastSouthIntShape.lineTo(5, 12);
  eastSouthIntShape.lineTo(-5, 12);
  eastSouthIntShape.lineTo(-5, 0);
  const isWindowLocalXs = [-2.25, 2.25];
  isWindowLocalXs.forEach((lx) => {
    const isWinL = new THREE.Path();
    isWinL.moveTo(lx - 1.062, 1.798);
    isWinL.lineTo(lx - 1.062, 3.852);
    isWinL.lineTo(lx + 1.062, 3.852);
    isWinL.lineTo(lx + 1.062, 1.798);
    isWinL.lineTo(lx - 1.062, 1.798);
    eastSouthIntShape.holes.push(isWinL);
    const isWinU = new THREE.Path();
    isWinU.moveTo(lx - 1.062, 7.798);
    isWinU.lineTo(lx - 1.062, 9.852);
    isWinU.lineTo(lx + 1.062, 9.852);
    isWinU.lineTo(lx + 1.062, 7.798);
    isWinU.lineTo(lx - 1.062, 7.798);
    eastSouthIntShape.holes.push(isWinU);
  });
  const eastSouthIntGeo = new THREE.ShapeGeometry(eastSouthIntShape);
  applyEastWallpaperUvs(eastSouthIntGeo, -33);
  const eastSouthIntWall = new THREE.Mesh(eastSouthIntGeo, stationWallMat);
  eastSouthIntWall.position.set(EAST_INT_WALL_X, 0, -33);
  eastSouthIntWall.rotation.y = -Math.PI / 2;
  interiorGroup.add(eastSouthIntWall);
  const eastNorthIntShape = new THREE.Shape();
  eastNorthIntShape.moveTo(-5, 0);
  eastNorthIntShape.lineTo(5, 0);
  eastNorthIntShape.lineTo(5, 12);
  eastNorthIntShape.lineTo(-5, 12);
  eastNorthIntShape.lineTo(-5, 0);
  const inWindowLocalXs = [-2.25, 2.25];
  inWindowLocalXs.forEach((lx) => {
    const inWinL = new THREE.Path();
    inWinL.moveTo(lx - 1.062, 1.798);
    inWinL.lineTo(lx - 1.062, 3.852);
    inWinL.lineTo(lx + 1.062, 3.852);
    inWinL.lineTo(lx + 1.062, 1.798);
    inWinL.lineTo(lx - 1.062, 1.798);
    eastNorthIntShape.holes.push(inWinL);
    const inWinU = new THREE.Path();
    inWinU.moveTo(lx - 1.062, 7.798);
    inWinU.lineTo(lx - 1.062, 9.852);
    inWinU.lineTo(lx + 1.062, 9.852);
    inWinU.lineTo(lx + 1.062, 7.798);
    inWinU.lineTo(lx - 1.062, 7.798);
    eastNorthIntShape.holes.push(inWinU);
  });
  const eastNorthIntGeo = new THREE.ShapeGeometry(eastNorthIntShape);
  applyEastWallpaperUvs(eastNorthIntGeo, -19);
  const eastNorthIntWall = new THREE.Mesh(eastNorthIntGeo, stationWallMat);
  eastNorthIntWall.position.set(EAST_INT_WALL_X, 0, -19);
  eastNorthIntWall.rotation.y = -Math.PI / 2;
  interiorGroup.add(eastNorthIntWall);
  const eastHeaderIntGeo = new THREE.PlaneGeometry(4, 7.25);
  const ehiPos = eastHeaderIntGeo.attributes.position;
  const ehiUv = eastHeaderIntGeo.attributes.uv;
  if (ehiPos && ehiUv) {
    for (let i = 0; i < ehiPos.count; i++) {
      const worldZ = -26 + ehiPos.getX(i);
      const worldY = 8.375 + ehiPos.getY(i);
      ehiUv.setXY(i, (worldZ + 38) / 12, worldY / 12);
    }
    ehiUv.needsUpdate = true;
  }
  const eastHeaderIntWall = new THREE.Mesh(eastHeaderIntGeo, stationWallMat);
  eastHeaderIntWall.position.set(EAST_INT_WALL_X, 8.375, -26);
  eastHeaderIntWall.rotation.y = -Math.PI / 2;
  interiorGroup.add(eastHeaderIntWall);
  const northCellBrickGeo = new THREE.PlaneGeometry(5, STA_H);
  const ncbPos = northCellBrickGeo.attributes.position;
  const ncbUv = northCellBrickGeo.attributes.uv;
  if (ncbPos && ncbUv) {
    for (let i = 0; i < ncbPos.count; i++) {
      const worldX = -90.5 - ncbPos.getX(i);
      const worldY = ncbPos.getY(i) + 6;
      ncbUv.setXY(i, (worldX + 93) / 12, worldY / 12);
    }
    ncbUv.needsUpdate = true;
  }
  const northCellBrickWall = new THREE.Mesh(northCellBrickGeo, cellBrickMat);
  northCellBrickWall.position.set(-90.5, 6, DOOR_Z - 0.01);
  northCellBrickWall.rotation.y = Math.PI;
  interiorGroup.add(northCellBrickWall);
  const northIntShape = new THREE.Shape();
  northIntShape.moveTo(-88, 0);
  northIntShape.lineTo(-66, 0);
  northIntShape.lineTo(-66, 12);
  northIntShape.lineTo(-88, 12);
  northIntShape.lineTo(-88, 0);
  northWindowXs.forEach((wx) => {
    const hL = new THREE.Path();
    hL.moveTo(wx - 1.062, 1.798);
    hL.lineTo(wx + 1.062, 1.798);
    hL.lineTo(wx + 1.062, 3.852);
    hL.lineTo(wx - 1.062, 3.852);
    hL.lineTo(wx - 1.062, 1.798);
    northIntShape.holes.push(hL);
    const hU = new THREE.Path();
    hU.moveTo(wx - 1.062, 7.798);
    hU.lineTo(wx + 1.062, 7.798);
    hU.lineTo(wx + 1.062, 9.852);
    hU.lineTo(wx - 1.062, 9.852);
    hU.lineTo(wx - 1.062, 7.798);
    northIntShape.holes.push(hU);
  });
  const northIntGeo = new THREE.ShapeGeometry(northIntShape);
  const nipPos = northIntGeo.attributes.position;
  const nipUv = northIntGeo.attributes.uv;
  if (nipPos && nipUv) {
    for (let i = 0; i < nipPos.count; i++) {
      const worldX = nipPos.getX(i);
      const worldY = nipPos.getY(i);
      nipUv.setXY(i, (worldX + 88) / 12, worldY / 12);
    }
    nipUv.needsUpdate = true;
  }
  const northIntWallMat = new THREE.MeshBasicMaterial({
    map: wallTex,
    side: THREE.BackSide,
    fog: false
  });
  const northIntWall = new THREE.Mesh(northIntGeo, northIntWallMat);
  northIntWall.position.set(0, 0, DOOR_Z - 0.01);
  interiorGroup.add(northIntWall);
  const lightWest = new THREE.PointLight("#fef08a", 1.8, 22);
  lightWest.position.set(-85, 9, STA_CZ);
  interiorGroup.add(lightWest);
  const lightEast = new THREE.PointLight("#fef08a", 1.8, 22);
  lightEast.position.set(-71, 9, STA_CZ);
  interiorGroup.add(lightEast);
  const prisonerTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/police-station/textures/prisoner.png";
  const prisonerTex = textureLoader.load(prisonerTexUrl);
  prisonerTex.colorSpace = THREE.SRGBColorSpace;
  if (typeof Image !== "undefined") {
    const pImg = new Image();
    pImg.crossOrigin = "anonymous";
    pImg.src = prisonerTexUrl;
    pImg.onload = () => {
      const pCanvas = document.createElement("canvas");
      pCanvas.width = pImg.width;
      pCanvas.height = pImg.height;
      const pCtx = pCanvas.getContext("2d");
      if (pCtx) {
        pCtx.drawImage(pImg, 0, 0);
        const imgData = pCtx.getImageData(0, 0, pCanvas.width, pCanvas.height);
        const data = imgData.data;
        if (data[0] > 230 && data[1] > 230 && data[2] > 230) {
          for (let i = 0; i < data.length; i += 4) {
            if (data[i] > 230 && data[i + 1] > 230 && data[i + 2] > 230) {
              data[i + 3] = 0;
            }
          }
          pCtx.putImageData(imgData, 0, 0);
          prisonerTex.image = pCanvas;
          prisonerTex.needsUpdate = true;
        }
      }
    };
  }
  const prisonerMat = new THREE.MeshBasicMaterial({
    map: prisonerTex,
    transparent: true,
    alphaTest: 0.15,
    side: THREE.DoubleSide,
    fog: false
  });
  const prisonerMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 2.25), prisonerMat);
  prisonerMesh.name = "PrisonerCellOne";
  prisonerMesh.position.set(-92.65, 1.125, -18.6);
  prisonerMesh.rotation.y = Math.PI / 2;
  interiorGroup.add(prisonerMesh);
  const TRIM_THICK = 0.04;
  const TRIM_H = 0.2;
  const BASE_Y = 5e-3 + TRIM_H / 2;
  const CROWN_Y = STA_H - TRIM_H / 2;
  const applyHorizontalTrimUvs = (geo, length, height, thick, isLongitudinalInX) => {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (pos && norm && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = Math.abs(norm.getY(i));
        let u = (y + height / 2) / height;
        let v = isLongitudinalInX ? (x + length / 2) / 2 : (z + length / 2) / 2;
        if (ny > 0.5) {
          u = isLongitudinalInX ? (z + thick / 2) / thick : (x + thick / 2) / thick;
          v = isLongitudinalInX ? (x + length / 2) / 2 : (z + length / 2) / 2;
        }
        uv.setXY(i, Math.max(0.01, Math.min(0.99, u)), v);
      }
      uv.needsUpdate = true;
    }
  };
  const createTrimBeam = (w, d, cx, cy, cz, isX) => {
    const geo = new THREE.BoxGeometry(w, TRIM_H, d);
    applyHorizontalTrimUvs(geo, isX ? w : d, TRIM_H, isX ? d : w, isX);
    const beamMesh = new THREE.Mesh(geo, darkGoldTrimMat);
    beamMesh.position.set(cx, cy, cz);
    interiorGroup.add(beamMesh);
  };
  createTrimBeam(26.86, TRIM_THICK, -79.51, BASE_Y, -37.98, true);
  createTrimBeam(26.86, TRIM_THICK, -79.51, BASE_Y, -14.03, true);
  createTrimBeam(TRIM_THICK, 23.99, -92.96, BASE_Y, -26.005, false);
  createTrimBeam(TRIM_THICK, 10, -66.06, BASE_Y, -33, false);
  createTrimBeam(TRIM_THICK, 9.99, -66.06, BASE_Y, -19.005, false);
  createTrimBeam(26.86, TRIM_THICK, -79.51, CROWN_Y, -37.98, true);
  createTrimBeam(26.86, TRIM_THICK, -79.51, CROWN_Y, -14.03, true);
  createTrimBeam(TRIM_THICK, 23.99, -92.96, CROWN_Y, -26.005, false);
  createTrimBeam(TRIM_THICK, 23.99, -66.06, CROWN_Y, -26.005, false);
  createTrimBeam(TRIM_THICK, 23.99, -92.96, 5.8, -26.005, false);
  createTrimBeam(TRIM_THICK, 23.99, -92.96, 6.105, -26.005, false);
  createTrimBeam(4.9, TRIM_THICK, -90.49, 5.8, -37.98, true);
  createTrimBeam(4.9, TRIM_THICK, -90.49, 6.105, -37.98, true);
  createTrimBeam(4.9, TRIM_THICK, -90.49, 5.8, -14.03, true);
  createTrimBeam(4.9, TRIM_THICK, -90.49, 6.105, -14.03, true);
  const partitionWallZs = [-32, -26, -20];
  partitionWallZs.forEach((pz) => {
    [-0.06, 0.06].forEach((zOff) => {
      createTrimBeam(4.9, TRIM_THICK, -90.49, BASE_Y, pz + zOff, true);
      createTrimBeam(4.9, TRIM_THICK, -90.49, 5.8, pz + zOff, true);
      createTrimBeam(4.9, TRIM_THICK, -90.49, 6.105, pz + zOff, true);
      createTrimBeam(4.9, TRIM_THICK, -90.49, CROWN_Y, pz + zOff, true);
    });
  });
  stationGroup.add(interiorGroup);
  const roofGeo = new THREE.PlaneGeometry(STA_W, STA_D);
  const rUv = roofGeo.attributes.uv;
  if (rUv) {
    for (let i = 0; i < rUv.count; i++) {
      rUv.setXY(i, rUv.getX(i) * (30 / 6), rUv.getY(i) * (20 / 6));
    }
    rUv.needsUpdate = true;
  }
  const roofDeck = new THREE.Mesh(roofGeo, sharedMaterials.roofDeckMat);
  roofDeck.rotation.x = -Math.PI / 2;
  roofDeck.position.set(STA_CX, 12.02, STA_CZ);
  stationGroup.add(roofDeck);
  let isDoorOpen = false;
  let targetDoorOffset = 0;
  let doorOpenTimer = 0;
  const isPlayerInside = (pos) => {
    const onStairs = pos.x >= -68 && pos.x <= -63.5 && pos.z >= -28.5 && pos.z <= -23.5;
    const insideRoom = pos.x >= STA_X_MIN && pos.x <= STA_X_MAX && pos.z >= STA_Z_SOUTH && pos.z <= STA_Z_NORTH;
    return (insideRoom || onStairs) && pos.y >= 0.5 && pos.y < 12;
  };
  const update = (delta, playerPos) => {
    const inside = isPlayerInside(playerPos);
    const onDoorFloor = playerPos.y >= 1.5 && playerPos.y <= 3.75;
    const inApproach = onDoorFloor && Math.abs(playerPos.x - -66) <= 2.5 && Math.abs(playerPos.z - -26) <= 2.2;
    const inThreshold = onDoorFloor && Math.abs(playerPos.x - -66) <= 1.2 && Math.abs(playerPos.z - -26) <= 2;
    if (inApproach || inThreshold) {
      if (!isDoorOpen) {
        isDoorOpen = true;
        targetDoorOffset = 2.1;
      }
      doorOpenTimer = 2;
    } else if (isDoorOpen) {
      doorOpenTimer -= delta;
      if (doorOpenTimer <= 0) {
        isDoorOpen = false;
        targetDoorOffset = 0;
        doorOpenTimer = 0;
      }
    }
    targetDoorOffset = isDoorOpen ? leafW + 0.1 : 0;
    doorPivotNorth.position.z = THREE.MathUtils.lerp(doorPivotNorth.position.z, -27 - targetDoorOffset, 0.12);
    doorPivotSouth.position.z = THREE.MathUtils.lerp(doorPivotSouth.position.z, -25 + targetDoorOffset, 0.12);
    cellBarWall.update(delta, playerPos);
    upperCellBarWall.update(delta, playerPos);
    const isDoorPhysicallyOpen = isDoorOpen || Math.abs(doorPivotNorth.position.z - -27) > 0.02;
    const shouldBeActive = inside || isDoorPhysicallyOpen;
    if (interiorGroup.visible !== shouldBeActive) {
      interiorGroup.visible = shouldBeActive;
    }
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    const playerFeet = Math.min(candidatePos.y, curPos.y) - 2;
    if (playerFeet >= 12) return false;
    const r = playerRadius;
    const p1x = curPos.x;
    const p1z = curPos.z;
    const p2x = candidatePos.x;
    const p2z = candidatePos.z;
    if (playerFeet < 2.5 && p2x >= -68 - r && p2x <= -64 + r) {
      if (p2z >= -28.14 - r && p2z <= -28 + r) return true;
      if (p2z >= -24 - r && p2z <= -23.86 + r) return true;
    }
    const inIslandsX = p2x >= -66 - r && p2x <= -64 + r;
    if (inIslandsX && playerFeet < 2.5) {
      if (p2z >= -23.93 - r && p2z <= -20.06 + r) {
        return true;
      }
      if (p2z >= -31.94 - r && p2z <= -28.07 + r) {
        return true;
      }
    }
    const wallX = -66;
    const wallHalfThick = 0.08;
    const doorZMin = -28;
    const doorZMax = -24;
    const zMin = STA_Z_SOUTH;
    const zMax = STA_Z_NORTH;
    if (cellBarWall.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    if (upperCellBarWall.checkCollision(candidatePos, curPos, playerRadius)) {
      return true;
    }
    const inCatwalkElevation = playerFeet >= 5.8 && playerFeet <= 7.3;
    if (inCatwalkElevation) {
      if (candidatePos.z >= STA_Z_SOUTH - r && candidatePos.z <= STA_Z_NORTH + r) {
        const crossingRailing = curPos.x <= -85.5 && candidatePos.x > -85.5 - r || curPos.x >= -85.5 && candidatePos.x < -85.5 + r;
        if (crossingRailing) {
          return true;
        }
      }
    }
    const isDoorPassable = isDoorOpen && Math.abs(doorPivotNorth.position.z - -27) > 0.6;
    const inWallBandX = p2x >= wallX - wallHalfThick - r && p2x <= wallX + wallHalfThick + r;
    const inWallSpanZ = p2z >= zMin - r && p2z <= zMax + r;
    if (inWallBandX && inWallSpanZ) {
      const inDoorway = p2z >= doorZMin + r && p2z <= doorZMax - r;
      if (!inDoorway || !isDoorPassable) {
        return true;
      }
    }
    const dx = p2x - p1x;
    if (Math.abs(dx) > 1e-6) {
      const crossing = p1x > wallX && p2x <= wallX + r || p1x < wallX && p2x >= wallX - r;
      if (crossing) {
        const t = (wallX - p1x) / dx;
        if (t >= 0 && t <= 1) {
          const zCross = p1z + t * (p2z - p1z);
          if (zCross >= zMin - r && zCross <= zMax + r) {
            const inDoorCross = zCross >= doorZMin + r && zCross <= doorZMax - r;
            if (!inDoorCross || !isDoorPassable) {
              return true;
            }
          }
        }
      }
    }
    if (p2x < STA_X_MIN + r) {
      return true;
    }
    if (p2z < STA_Z_SOUTH + r && p2x < wallX + r) {
      return true;
    }
    if (p2z > STA_Z_NORTH - r && p2x < wallX + r) {
      return true;
    }
    return false;
  };
  const surface = (pos, feet) => {
    if (pos.x >= -93 && pos.x <= -85.5 && pos.z >= -38 && pos.z <= -14) {
      if (Math.abs(feet - 6) <= 0.8) {
        return 6.005;
      }
    }
    return null;
  };
  return {
    group: stationGroup,
    interiorGroup,
    update,
    checkCollision,
    isPlayerInside,
    surface,
    get isDoorOpen() {
      return isDoorOpen;
    }
  };
}

// studio.ts
export function createMusicStoreStudio({ THREE, createStudioWrapAroundVideo, pebbledLongLeatherMat, STUDIO_WALL_REPEATS_U, darkGoldTrimMat, createMiteredPictureFrameGeometry, createDoorCasingMesh, createShopSign, champagneDomeMat, buildMiteredPrismBeam }, textureLoader, sharedMaterials) {
  const group = new THREE.Group();
  group.name = "MusicStoreStudio_SecondFloor";
  const localGeometries = [];
  const localTextures = [];
  const localMaterials = [];
  const wrapAroundVideo = createStudioWrapAroundVideo({
    position: new THREE.Vector3(-25, 0, 30),
    elevationY: 10.72,
    shaftRadius: 1.5
  });
  group.add(wrapAroundVideo.group);
  const INT_WALL_X = -34.96;
  const roomSpanX = -15 - INT_WALL_X;
  const roomCenterX = (INT_WALL_X + -15) / 2;
  const PART_X = -28.333;
  const PART_Z = 25;
  const WALL_THICK = 0.01;
  const halfThick = 5e-3;
  const partRoomGroup = new THREE.Group();
  partRoomGroup.name = "NortheastStudioPartitionRoom";
  group.add(partRoomGroup);
  const U_SCALE_METERS = 11.013;
  const FLOOR_Y = 6.005;
  const CEIL_Y = 12;
  const ROOM_H = CEIL_Y - FLOOR_Y;
  const wallMat = sharedMaterials?.wallMat || (() => {
    const tex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/vinyl-waveform-wall.png");
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 16;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: false });
    localMaterials.push(m);
    return m;
  })();
  const floorMat = sharedMaterials?.floorMat || (() => {
    const tex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/black-parquet.png");
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 5);
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: false });
    localMaterials.push(m);
    return m;
  })();
  const ceilMat = sharedMaterials?.ceilMat || (() => {
    const tex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/textures/black-parquet.png");
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 5);
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 16;
    tex.colorSpace = THREE.SRGBColorSpace;
    localTextures.push(tex);
    const m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: false });
    localMaterials.push(m);
    return m;
  })();
  const floorShape = new THREE.Shape();
  floorShape.moveTo(-10, -10);
  floorShape.lineTo(10, -10);
  floorShape.lineTo(10, 10);
  floorShape.lineTo(-10, 10);
  floorShape.closePath();
  const floorHole = new THREE.Path();
  floorHole.absarc(0, 0, 1.5, 0, Math.PI * 2, true);
  floorShape.holes.push(floorHole);
  const floorGeo = new THREE.ShapeGeometry(floorShape);
  localGeometries.push(floorGeo);
  const fpPos = floorGeo.attributes.position;
  const fpUv = floorGeo.attributes.uv;
  if (fpPos && fpUv) {
    for (let i = 0; i < fpPos.count; i++) {
      const lx = fpPos.getX(i);
      const ly = fpPos.getY(i);
      fpUv.setXY(i, (lx + 10) / 20, (ly + 10) / 20);
    }
    fpUv.needsUpdate = true;
  }
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(-25, 6.01, 30);
  floorMesh.renderOrder = 2;
  group.add(floorMesh);
  const ceilGeo = new THREE.PlaneGeometry(20, 20);
  localGeometries.push(ceilGeo);
  const cpPos = ceilGeo.attributes.position;
  const cpUv = ceilGeo.attributes.uv;
  if (cpPos && cpUv) {
    for (let i = 0; i < cpPos.count; i++) {
      const lx = cpPos.getX(i);
      const ly = cpPos.getY(i);
      cpUv.setXY(i, (lx + 10) / 20, (ly + 10) / 20);
    }
    cpUv.needsUpdate = true;
  }
  const ceilingMesh = new THREE.Mesh(ceilGeo, ceilMat);
  ceilingMesh.rotation.x = Math.PI / 2;
  ceilingMesh.position.set(-25, 12, 30);
  group.add(ceilingMesh);
  const corrNorthW = PART_X - INT_WALL_X;
  const corrNorthCX = (INT_WALL_X + PART_X) / 2;
  const corrNorthGeo = new THREE.PlaneGeometry(corrNorthW, 6);
  localGeometries.push(corrNorthGeo);
  const cnpPos = corrNorthGeo.attributes.position;
  const cnpUv = corrNorthGeo.attributes.uv;
  if (cnpPos && cnpUv) {
    for (let i = 0; i < cnpPos.count; i++) {
      const lx = cnpPos.getX(i);
      const ly = cnpPos.getY(i);
      const wx = corrNorthCX + lx;
      const u = (wx - INT_WALL_X) / 9.98;
      const v = (ly + 3) / 6;
      cnpUv.setXY(i, u, v);
    }
    cnpUv.needsUpdate = true;
  }
  const northWallMesh = new THREE.Mesh(corrNorthGeo, wallMat);
  northWallMesh.position.set(corrNorthCX, 9, 20.01);
  northWallMesh.rotation.y = 0;
  group.add(northWallMesh);
  const roomNorthW = -14.95 - PART_X;
  const roomNorthCX = (PART_X + -14.95) / 2;
  const roomNorthGeo = new THREE.PlaneGeometry(roomNorthW, 6);
  localGeometries.push(roomNorthGeo);
  const rnpPos = roomNorthGeo.attributes.position;
  const rnpUv = roomNorthGeo.attributes.uv;
  if (rnpPos && rnpUv) {
    for (let i = 0; i < rnpPos.count; i++) {
      const lx = rnpPos.getX(i);
      const ly = rnpPos.getY(i);
      const u = (lx + roomNorthW / 2) / roomNorthW * 2;
      const v = (ly + 3) / 6;
      rnpUv.setXY(i, u, v);
    }
    rnpUv.needsUpdate = true;
  }
  const roomNorthMesh = new THREE.Mesh(roomNorthGeo, pebbledLongLeatherMat);
  roomNorthMesh.position.set(roomNorthCX, 9, 20.01);
  roomNorthMesh.rotation.y = 0;
  partRoomGroup.add(roomNorthMesh);
  const southGeo = new THREE.PlaneGeometry(roomSpanX, 6);
  localGeometries.push(southGeo);
  const spPos = southGeo.attributes.position;
  const spUv = southGeo.attributes.uv;
  if (spPos && spUv) {
    for (let i = 0; i < spPos.count; i++) {
      const lx = spPos.getX(i);
      const ly = spPos.getY(i);
      const u = (roomSpanX / 2 - lx) / roomSpanX * STUDIO_WALL_REPEATS_U;
      const v = (ly + 3) / 6;
      spUv.setXY(i, u, v);
    }
    spUv.needsUpdate = true;
  }
  const southWallMesh = new THREE.Mesh(southGeo, wallMat);
  southWallMesh.position.set(roomCenterX, 9, 40);
  southWallMesh.rotation.y = Math.PI;
  group.add(southWallMesh);
  const westWallGroup = new THREE.Group();
  westWallGroup.name = "StudioWestWallGroup";
  const westStudioSections = [
    { zStart: 20, zEnd: 22.938, yStart: 6, yEnd: 12 },
    { zStart: 22.938, zEnd: 25.062, yStart: 6, yEnd: 7.798 },
    { zStart: 22.938, zEnd: 25.062, yStart: 9.852, yEnd: 12 },
    { zStart: 25.062, zEnd: 34.938, yStart: 6, yEnd: 12 },
    { zStart: 34.938, zEnd: 37.062, yStart: 6, yEnd: 7.798 },
    { zStart: 34.938, zEnd: 37.062, yStart: 9.852, yEnd: 12 },
    { zStart: 37.062, zEnd: 40, yStart: 6, yEnd: 12 }
  ];
  westStudioSections.forEach(({ zStart, zEnd, yStart, yEnd }) => {
    const len = zEnd - zStart;
    const h = yEnd - yStart;
    const midZ = (zStart + zEnd) / 2;
    const midY = (yStart + yEnd) / 2;
    const sGeo = new THREE.PlaneGeometry(len, h);
    localGeometries.push(sGeo);
    const pos = sGeo.attributes.position;
    const uv = sGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = midZ - pos.getX(i);
        const wy = midY + pos.getY(i);
        const u = 1 - (wz - 20.01) / 9.98;
        const v = (wy - 6) / 6;
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(sGeo, wallMat);
    mesh.position.set(INT_WALL_X, midY, midZ);
    mesh.rotation.y = Math.PI / 2;
    westWallGroup.add(mesh);
  });
  group.add(westWallGroup);
  const ST_T = 0.035;
  const st_xW = -34.96;
  const st_xE = -15.005;
  const st_zN = 20.01;
  const st_zS = 40;
  const DOOR_CENTER_Z = 22.5;
  const DOOR_W = 2;
  const DOOR_H = 3;
  const leafW = 2;
  const leafH = 3;
  const leafThick = 0.035;
  const southPartCenterX = (PART_X + st_xE) / 2;
  const buildSouthWallSegment = (wX, hY, cx, cy, isBoothSide = false) => {
    const geo = new THREE.BoxGeometry(wX, hY, WALL_THICK);
    localGeometries.push(geo);
    const p = geo.attributes.position;
    const n = geo.attributes.normal;
    const uv = geo.attributes.uv;
    if (p && n && uv) {
      for (let i = 0; i < p.count; i++) {
        const lx = p.getX(i);
        const ly = p.getY(i);
        const nz = n.getZ(i);
        const wx = cx + lx;
        const wy = cy + ly;
        if (nz > 0.5) {
          if (isBoothSide) {
            const u = (wx - -20) / 4.995;
            const v = (wy - FLOOR_Y) / ROOM_H;
            uv.setXY(i, u, v);
          } else {
            const distAlong = 11.617 + (wx - PART_X);
            const u = distAlong / U_SCALE_METERS;
            const v = (wy - FLOOR_Y) / ROOM_H;
            uv.setXY(i, u, v);
          }
        } else if (nz < -0.5) {
          const u = (wx - PART_X) / 13.328 * 2;
          const v = (wy - FLOOR_Y) / ROOM_H;
          uv.setXY(i, u, v);
        }
      }
      uv.needsUpdate = true;
    }
    const mats = [
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      isBoothSide ? pebbledLongLeatherMat : wallMat,
      // +Z face
      pebbledLongLeatherMat
      // -Z face
    ];
    const mesh = new THREE.Mesh(geo, mats);
    mesh.position.set(cx, cy, PART_Z);
    partRoomGroup.add(mesh);
    return mesh;
  };
  buildSouthWallSegment(0.833, 5.995, -27.9165, 9.0025);
  buildSouthWallSegment(6.8, 0.795, -24.1, 6.4025);
  buildSouthWallSegment(6.8, 2.9, -24.1, 10.55);
  buildSouthWallSegment(1.5, 5.995, -19.95, 9.0025);
  buildSouthWallSegment(3.2, 0.795, -17.6, 6.4025, true);
  buildSouthWallSegment(3.2, 2.9, -17.6, 10.55, true);
  buildSouthWallSegment(0.995, 5.995, -15.5025, 9.0025, true);
  const panGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(6.8, 2.3),
    new THREE.MeshPhysicalMaterial({
      color: "#f8fafc",
      transparent: true,
      opacity: 0.16,
      roughness: 0.04,
      metalness: 0.1,
      transmission: 0.92,
      ior: 1.45,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  panGlass.position.set(-24.1, 7.95, PART_Z);
  partRoomGroup.add(panGlass);
  const panFrameGeo = createMiteredPictureFrameGeometry(6.8, 2.3, 0.05, 0.03);
  localGeometries.push(panFrameGeo);
  const panFrameOutside = new THREE.Mesh(panFrameGeo, darkGoldTrimMat);
  panFrameOutside.position.set(-24.1, 7.95, PART_Z + halfThick + 0.015);
  partRoomGroup.add(panFrameOutside);
  const panFrameInside = new THREE.Mesh(panFrameGeo, darkGoldTrimMat);
  panFrameInside.rotation.y = Math.PI;
  panFrameInside.position.set(-24.1, 7.95, PART_Z - halfThick - 0.015);
  partRoomGroup.add(panFrameInside);
  const b1Glass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 2.3),
    new THREE.MeshPhysicalMaterial({
      color: "#f8fafc",
      transparent: true,
      opacity: 0.16,
      roughness: 0.04,
      metalness: 0.1,
      transmission: 0.92,
      ior: 1.45,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  b1Glass.position.set(-17.6, 7.95, PART_Z);
  partRoomGroup.add(b1Glass);
  const b1FrameGeo = createMiteredPictureFrameGeometry(3.2, 2.3, 0.05, 0.03);
  localGeometries.push(b1FrameGeo);
  const b1FrameSouth = new THREE.Mesh(b1FrameGeo, darkGoldTrimMat);
  b1FrameSouth.position.set(-17.6, 7.95, PART_Z + halfThick + 0.015);
  partRoomGroup.add(b1FrameSouth);
  const b1FrameNorth = new THREE.Mesh(b1FrameGeo, darkGoldTrimMat);
  b1FrameNorth.rotation.y = Math.PI;
  b1FrameNorth.position.set(-17.6, 7.95, PART_Z - halfThick - 0.015);
  partRoomGroup.add(b1FrameNorth);
  const AUX_DESK_W = 3.2;
  const AUX_DESK_D = 0.7;
  const AUX_DESK_H = 0.745;
  const AUX_DESK_CX = -17.6;
  const AUX_DESK_CZ = 24.6;
  const auxDeskGroup = new THREE.Group();
  auxDeskGroup.name = "ProducerAuxDeskAndMasteringConsole";
  auxDeskGroup.position.set(AUX_DESK_CX, FLOOR_Y, AUX_DESK_CZ);
  const AUX_RIM_W = 0.04;
  const AUX_SLAB_H = 0.05;
  const AUX_INNER_W = AUX_DESK_W - 2 * AUX_RIM_W;
  const AUX_INNER_D = AUX_DESK_D - 2 * AUX_RIM_W;
  const auxChassisH = AUX_DESK_H - AUX_SLAB_H;
  const auxChassisGeo = new THREE.BoxGeometry(AUX_DESK_W - 0.02, auxChassisH, AUX_DESK_D - 0.02);
  localGeometries.push(auxChassisGeo);
  const acPos = auxChassisGeo.attributes.position;
  const acNorm = auxChassisGeo.attributes.normal;
  const acUv = auxChassisGeo.attributes.uv;
  if (acPos && acNorm && acUv) {
    const acW = AUX_DESK_W - 0.02;
    const acD = AUX_DESK_D - 0.02;
    for (let j = 0; j < acPos.count; j++) {
      const lx = acPos.getX(j);
      const ly = acPos.getY(j);
      const lz = acPos.getZ(j);
      const nx = Math.abs(acNorm.getX(j));
      const ny = Math.abs(acNorm.getY(j));
      if (ny > 0.5) {
        acUv.setXY(j, (lz + acD / 2) / acD, (lx + acW / 2) / acW);
      } else if (nx > 0.5) {
        acUv.setXY(j, (ly + auxChassisH / 2) / auxChassisH, (lz + acD / 2) / acD);
      } else {
        acUv.setXY(j, (ly + auxChassisH / 2) / auxChassisH, (lx + acW / 2) / acW);
      }
    }
    acUv.needsUpdate = true;
  }
  const auxChassis = new THREE.Mesh(auxChassisGeo, pebbledLongLeatherMat);
  auxChassis.position.set(0, auxChassisH / 2, 0);
  auxDeskGroup.add(auxChassis);
  const auxRimGeo = createMiteredPictureFrameGeometry(AUX_INNER_W, AUX_INNER_D, AUX_RIM_W, AUX_SLAB_H);
  localGeometries.push(auxRimGeo);
  const auxRimMesh = new THREE.Mesh(auxRimGeo, darkGoldTrimMat);
  auxRimMesh.name = "AuxDeskMiteredGoldRimAndApron";
  auxRimMesh.rotation.x = -Math.PI / 2;
  auxRimMesh.position.set(0, AUX_DESK_H - AUX_SLAB_H / 2, 0);
  auxDeskGroup.add(auxRimMesh);
  const auxPebbleTopGeo = new THREE.BoxGeometry(AUX_INNER_W, 0.046, AUX_INNER_D);
  localGeometries.push(auxPebbleTopGeo);
  const aptPos = auxPebbleTopGeo.attributes.position;
  const aptNorm = auxPebbleTopGeo.attributes.normal;
  const aptUv = auxPebbleTopGeo.attributes.uv;
  if (aptPos && aptNorm && aptUv) {
    for (let j = 0; j < aptPos.count; j++) {
      if (aptNorm.getY(j) > 0.5) {
        aptUv.setXY(j, (aptPos.getZ(j) + AUX_INNER_D / 2) / AUX_INNER_D, (aptPos.getX(j) + AUX_INNER_W / 2) / AUX_INNER_W);
      }
    }
    aptUv.needsUpdate = true;
  }
  const auxPebbleTop = new THREE.Mesh(auxPebbleTopGeo, pebbledLongLeatherMat);
  auxPebbleTop.position.set(0, AUX_DESK_H - AUX_SLAB_H / 2 - 1e-3, 0);
  auxDeskGroup.add(auxPebbleTop);
  const CONSOLE_W = 1.4;
  const CONSOLE_D = 0.48;
  const yNorth = 0.03;
  const ySouth = 0.18;
  const wedgeDeskTopY = AUX_DESK_H;
  const masteringWedgeGroup = new THREE.Group();
  masteringWedgeGroup.name = "SlantedMasteringConsoleWedge";
  masteringWedgeGroup.position.set(0, wedgeDeskTopY, 0);
  const hwM = CONSOLE_W / 2;
  const zN = -CONSOLE_D / 2;
  const zS = CONSOLE_D / 2;
  const slopeLen = Math.hypot(CONSOLE_D, ySouth - yNorth);
  const slopeTheta = Math.atan2(ySouth - yNorth, CONSOLE_D);
  const chassisPositions = [];
  const chassisNormals = [];
  const chassisUvs = [];
  const chassisIndices = [];
  const addChassisQuad = (p0, p1, p2, p3, nx, ny, nz) => {
    const base = chassisPositions.length / 3;
    chassisPositions.push(...p0, ...p1, ...p2, ...p3);
    chassisNormals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
    const u0 = p0[1] / 0.2;
    const v0 = (p0[0] + hwM) / 1;
    const u1 = p1[1] / 0.2;
    const v1 = (p1[0] + hwM) / 1;
    const u2 = p2[1] / 0.2;
    const v2 = (p2[0] + hwM) / 1;
    const u3 = p3[1] / 0.2;
    const v3 = (p3[0] + hwM) / 1;
    chassisUvs.push(u0, v0, u1, v1, u2, v2, u3, v3);
    chassisIndices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  addChassisQuad([-hwM, 0, zN], [hwM, 0, zN], [hwM, 0, zS], [-hwM, 0, zS], 0, -1, 0);
  addChassisQuad([-hwM, 0, zN], [-hwM, yNorth, zN], [hwM, yNorth, zN], [hwM, 0, zN], 0, 0, -1);
  addChassisQuad([hwM, 0, zS], [hwM, ySouth, zS], [-hwM, ySouth, zS], [-hwM, 0, zS], 0, 0, 1);
  addChassisQuad([-hwM, 0, zS], [-hwM, ySouth, zS], [-hwM, yNorth, zN], [-hwM, 0, zN], -1, 0, 0);
  addChassisQuad([hwM, 0, zN], [hwM, yNorth, zN], [hwM, ySouth, zS], [hwM, 0, zS], 1, 0, 0);
  const wedgeChassisGeo = new THREE.BufferGeometry();
  localGeometries.push(wedgeChassisGeo);
  wedgeChassisGeo.setAttribute("position", new THREE.Float32BufferAttribute(chassisPositions, 3));
  wedgeChassisGeo.setAttribute("normal", new THREE.Float32BufferAttribute(chassisNormals, 3));
  wedgeChassisGeo.setAttribute("uv", new THREE.Float32BufferAttribute(chassisUvs, 2));
  wedgeChassisGeo.setIndex(chassisIndices);
  const wedgeChassis = new THREE.Mesh(wedgeChassisGeo, pebbledLongLeatherMat);
  masteringWedgeGroup.add(wedgeChassis);
  const masteringConsoleTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/studio/textures/mixing-desk.png";
  const masteringConsoleTex = textureLoader.load(masteringConsoleTexUrl);
  masteringConsoleTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(masteringConsoleTex);
  const masteringConsoleMat = new THREE.MeshBasicMaterial({
    map: masteringConsoleTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMaterials.push(masteringConsoleMat);
  const slopePositions = new Float32Array([
    hwM,
    yNorth + 3e-3,
    zN,
    // 0: East, North (bottom-left from observer view)
    hwM,
    ySouth + 3e-3,
    zS,
    // 1: East, South (top-left)
    -hwM,
    ySouth + 3e-3,
    zS,
    // 2: West, South (top-right)
    -hwM,
    yNorth + 3e-3,
    zN
    // 3: West, North (bottom-right)
  ]);
  const slopeNormY = Math.cos(slopeTheta);
  const slopeNormZ = -Math.sin(slopeTheta);
  const slopeNormals = new Float32Array([
    0,
    slopeNormY,
    slopeNormZ,
    0,
    slopeNormY,
    slopeNormZ,
    0,
    slopeNormY,
    slopeNormZ,
    0,
    slopeNormY,
    slopeNormZ
  ]);
  const slopeUvs = new Float32Array([
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    0
  ]);
  const slopeIndices = [0, 2, 1, 0, 3, 2];
  const slopeFaceGeo = new THREE.BufferGeometry();
  localGeometries.push(slopeFaceGeo);
  slopeFaceGeo.setAttribute("position", new THREE.Float32BufferAttribute(slopePositions, 3));
  slopeFaceGeo.setAttribute("normal", new THREE.Float32BufferAttribute(slopeNormals, 3));
  slopeFaceGeo.setAttribute("uv", new THREE.BufferAttribute(slopeUvs, 2));
  slopeFaceGeo.setIndex(slopeIndices);
  const slopeFaceMesh = new THREE.Mesh(slopeFaceGeo, masteringConsoleMat);
  slopeFaceMesh.name = "MasteringConsoleSlantedFace";
  masteringWedgeGroup.add(slopeFaceMesh);
  const mFrameBorder = 0.022;
  const mFrameDepth = 0.014;
  const mFrameGeo = createMiteredPictureFrameGeometry(CONSOLE_W, slopeLen, mFrameBorder, mFrameDepth);
  localGeometries.push(mFrameGeo);
  const mFrameMesh = new THREE.Mesh(mFrameGeo, darkGoldTrimMat);
  mFrameMesh.position.set(0, (yNorth + ySouth) / 2 + 0.01, 0);
  mFrameMesh.rotation.set(-Math.PI / 2 - slopeTheta, 0, Math.PI);
  masteringWedgeGroup.add(mFrameMesh);
  const mHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(CONSOLE_W, 0.35, CONSOLE_D + 0.1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  mHitbox.position.set(0, (yNorth + ySouth) / 2 + 0.1, 0);
  mHitbox.userData = { isStudioClickable: true, studioTarget: "station", stationType: "cover" };
  masteringWedgeGroup.add(mHitbox);
  auxDeskGroup.add(masteringWedgeGroup);
  const auxChair = new THREE.Group();
  for (let o = 0; o < 5; o++) {
    const t = o / 5 * Math.PI * 2;
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.025, 0.24), darkGoldTrimMat);
    r.position.set(Math.cos(t) * 0.12, 0.035, Math.sin(t) * 0.12);
    r.rotation.y = -t + Math.PI / 2;
    auxChair.add(r);
  }
  const auxPost = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.54, 12), darkGoldTrimMat);
  auxPost.position.y = 0.3;
  auxChair.add(auxPost);
  const auxFootRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 8, 24), darkGoldTrimMat);
  auxFootRing.rotation.x = Math.PI / 2;
  auxFootRing.position.y = 0.22;
  auxChair.add(auxFootRing);
  const auxSeat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.42), pebbledLongLeatherMat);
  auxSeat.position.y = 0.6;
  auxChair.add(auxSeat);
  const auxStem = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.36, 0.035), darkGoldTrimMat);
  auxStem.position.set(0, 0.78, -0.21);
  auxChair.add(auxStem);
  const auxBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.05), pebbledLongLeatherMat);
  auxBack.position.set(0, 0.88, -0.21);
  auxChair.add(auxBack);
  auxChair.position.set(0, 0, -0.68);
  auxChair.rotation.y = 0;
  auxDeskGroup.add(auxChair);
  const auxSpkrFrontTex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/studio/textures/speaker.png");
  auxSpkrFrontTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(auxSpkrFrontTex);
  const auxSpkrFrontMat = new THREE.MeshBasicMaterial({ map: auxSpkrFrontTex, fog: false });
  localMaterials.push(auxSpkrFrontMat);
  [-1.15, 1.15].forEach((spX, idx) => {
    const spW = 0.26, spH = 0.44, spD = 0.24;
    const spGroup = new THREE.Group();
    spGroup.name = idx === 0 ? "AuxDeskSpeaker_West" : "AuxDeskSpeaker_East";
    spGroup.position.set(spX, AUX_DESK_H + spH / 2, 0.06);
    const spBox = new THREE.Mesh(new THREE.BoxGeometry(spW, spH, spD), pebbledLongLeatherMat);
    spGroup.add(spBox);
    const spFront = new THREE.Mesh(new THREE.PlaneGeometry(spW - 0.02, spH - 0.02), auxSpkrFrontMat);
    spFront.position.set(0, 0, -spD / 2 - 1e-3);
    spFront.rotation.y = Math.PI;
    spGroup.add(spFront);
    auxDeskGroup.add(spGroup);
  });
  partRoomGroup.add(auxDeskGroup);
  const buildWestPartPanel = (zStart, zEnd, yBtm, yTop) => {
    const pLen = zEnd - zStart;
    const pH = yTop - yBtm;
    const pCZ = (zStart + zEnd) / 2;
    const pCY = (yBtm + yTop) / 2;
    const geoOut = new THREE.PlaneGeometry(pLen, pH);
    localGeometries.push(geoOut);
    const posOut = geoOut.attributes.position;
    const uvOut = geoOut.attributes.uv;
    if (posOut && uvOut) {
      for (let i = 0; i < posOut.count; i++) {
        const lz = pCZ + posOut.getX(i);
        const ly = pCY + posOut.getY(i);
        const s = 6.627 + (lz - 20.01);
        const u = s / 9.98;
        const v = (ly - 6) / 6;
        uvOut.setXY(i, u, v);
      }
      uvOut.needsUpdate = true;
    }
    const meshOut = new THREE.Mesh(geoOut, wallMat);
    meshOut.position.set(PART_X - 5e-3, pCY, pCZ);
    meshOut.rotation.y = -Math.PI / 2;
    partRoomGroup.add(meshOut);
    const geoIn = new THREE.PlaneGeometry(pLen, pH);
    localGeometries.push(geoIn);
    const posIn = geoIn.attributes.position;
    const uvIn = geoIn.attributes.uv;
    if (posIn && uvIn) {
      for (let i = 0; i < posIn.count; i++) {
        const lz = pCZ - posIn.getX(i);
        const ly = pCY + posIn.getY(i);
        const u = (lz - 20.01) / 4.99;
        const v = (ly - 6) / 6;
        uvIn.setXY(i, u, v);
      }
      uvIn.needsUpdate = true;
    }
    const meshIn = new THREE.Mesh(geoIn, pebbledLongLeatherMat);
    meshIn.position.set(PART_X + 5e-3, pCY, pCZ);
    meshIn.rotation.y = Math.PI / 2;
    partRoomGroup.add(meshIn);
  };
  buildWestPartPanel(19.96, 21.5, FLOOR_Y, CEIL_Y);
  buildWestPartPanel(21.5, 23.5, FLOOR_Y + DOOR_H, CEIL_Y);
  buildWestPartPanel(23.5, 25.02, FLOOR_Y, CEIL_Y);
  const WING_LEN = 0.12;
  const cb_wall_x = PART_X - halfThick;
  const cb_wall_z = PART_Z + halfThick;
  const cb_x0 = cb_wall_x - ST_T;
  const cb_x1 = cb_wall_x;
  const cb_x2 = cb_wall_x + WING_LEN;
  const cb_z0 = cb_wall_z - WING_LEN;
  const cb_z1 = cb_wall_z;
  const cb_z2 = cb_wall_z + ST_T;
  const cb_y0 = 6.205;
  const cb_y1 = 11.8;
  const createLCornerBeamGeometry = () => {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const addQuad = (v0, v1, v2, v3, norm, uv0, uv1, uv2, uv3) => {
      const baseIdx = positions.length / 3;
      positions.push(
        v0[0],
        v0[1],
        v0[2],
        v1[0],
        v1[1],
        v1[2],
        v2[0],
        v2[1],
        v2[2],
        v3[0],
        v3[1],
        v3[2]
      );
      normals.push(
        norm[0],
        norm[1],
        norm[2],
        norm[0],
        norm[1],
        norm[2],
        norm[0],
        norm[1],
        norm[2],
        norm[0],
        norm[1],
        norm[2]
      );
      uvs.push(
        uv0[0],
        uv0[1],
        uv1[0],
        uv1[1],
        uv2[0],
        uv2[1],
        uv3[0],
        uv3[1]
      );
      indices.push(baseIdx, baseIdx + 1, baseIdx + 2, baseIdx, baseIdx + 2, baseIdx + 3);
    };
    const vBtm = 0;
    const vTop = (cb_y1 - cb_y0) / 2;
    addQuad(
      [cb_x0, cb_y0, cb_z0],
      [cb_x0, cb_y0, cb_z2],
      [cb_x0, cb_y1, cb_z2],
      [cb_x0, cb_y1, cb_z0],
      [-1, 0, 0],
      [0.01, vBtm],
      [0.99, vBtm],
      [0.99, vTop],
      [0.01, vTop]
    );
    addQuad(
      [cb_x0, cb_y0, cb_z2],
      [cb_x2, cb_y0, cb_z2],
      [cb_x2, cb_y1, cb_z2],
      [cb_x0, cb_y1, cb_z2],
      [0, 0, 1],
      [0.01, vBtm],
      [0.99, vBtm],
      [0.99, vTop],
      [0.01, vTop]
    );
    addQuad(
      [cb_x1, cb_y0, cb_z0],
      [cb_x0, cb_y0, cb_z0],
      [cb_x0, cb_y1, cb_z0],
      [cb_x1, cb_y1, cb_z0],
      [0, 0, -1],
      [0.98, vBtm],
      [0.02, vBtm],
      [0.02, vTop],
      [0.98, vTop]
    );
    addQuad(
      [cb_x2, cb_y0, cb_z2],
      [cb_x2, cb_y0, cb_z1],
      [cb_x2, cb_y1, cb_z1],
      [cb_x2, cb_y1, cb_z2],
      [1, 0, 0],
      [0.98, vBtm],
      [0.02, vBtm],
      [0.02, vTop],
      [0.98, vTop]
    );
    addQuad(
      [cb_x1, cb_y0, cb_z1],
      [cb_x1, cb_y0, cb_z0],
      [cb_x1, cb_y1, cb_z0],
      [cb_x1, cb_y1, cb_z1],
      [1, 0, 0],
      [0.5, vBtm],
      [0.5, vBtm],
      [0.5, vTop],
      [0.5, vTop]
    );
    addQuad(
      [cb_x2, cb_y0, cb_z1],
      [cb_x1, cb_y0, cb_z1],
      [cb_x1, cb_y1, cb_z1],
      [cb_x2, cb_y1, cb_z1],
      [0, 0, -1],
      [0.5, vBtm],
      [0.5, vBtm],
      [0.5, vTop],
      [0.5, vTop]
    );
    addQuad(
      [cb_x0, cb_y0, cb_z0],
      [cb_x1, cb_y0, cb_z0],
      [cb_x1, cb_y0, cb_z1],
      [cb_x0, cb_y0, cb_z1],
      [0, -1, 0],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5]
    );
    addQuad(
      [cb_x0, cb_y0, cb_z1],
      [cb_x2, cb_y0, cb_z1],
      [cb_x2, cb_y0, cb_z2],
      [cb_x0, cb_y0, cb_z2],
      [0, -1, 0],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5]
    );
    addQuad(
      [cb_x0, cb_y1, cb_z1],
      [cb_x1, cb_y1, cb_z1],
      [cb_x1, cb_y1, cb_z0],
      [cb_x0, cb_y1, cb_z0],
      [0, 1, 0],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5]
    );
    addQuad(
      [cb_x0, cb_y1, cb_z2],
      [cb_x2, cb_y1, cb_z2],
      [cb_x2, cb_y1, cb_z1],
      [cb_x0, cb_y1, cb_z1],
      [0, 1, 0],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5],
      [0.5, 0.5]
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  };
  const cornerBeamGeo = createLCornerBeamGeometry();
  localGeometries.push(cornerBeamGeo);
  const cornerBeamMesh = new THREE.Mesh(cornerBeamGeo, darkGoldTrimMat);
  cornerBeamMesh.name = "StudioOutsideCornerBeam";
  partRoomGroup.add(cornerBeamMesh);
  const studioDoorCasing = createDoorCasingMesh(DOOR_W, DOOR_H, 0.12, 0.16, darkGoldTrimMat, 5e-3);
  studioDoorCasing.name = "StudioPartitionDoorCasing";
  studioDoorCasing.position.set(PART_X, FLOOR_Y, DOOR_CENTER_Z);
  studioDoorCasing.rotation.y = Math.PI;
  partRoomGroup.add(studioDoorCasing);
  const doorWestExtTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/musicshop/studio/textures/booth-door.png"
  );
  doorWestExtTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(doorWestExtTex);
  const studioDoorFaceMat = new THREE.MeshBasicMaterial({
    map: doorWestExtTex,
    side: THREE.DoubleSide,
    fog: false
  });
  localMaterials.push(studioDoorFaceMat);
  const buildDoorLeafMesh = () => {
    const leafGeo = new THREE.BoxGeometry(leafThick, leafH, leafW);
    localGeometries.push(leafGeo);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const pz = lPos.getZ(i);
        const py = lPos.getY(i);
        const nx = lNorm.getX(i);
        const v = (py + leafH / 2) / leafH;
        const fracZ = (pz + leafW / 2) / leafW;
        if (nx < -0.5) {
          lUv.setXY(i, fracZ, v);
        } else if (nx > 0.5) {
          lUv.setXY(i, fracZ, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const mats = [
      studioDoorFaceMat,
      studioDoorFaceMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat,
      darkGoldTrimMat
    ];
    const mesh = new THREE.Mesh(leafGeo, mats);
    mesh.userData = { isStudioPartitionDoor: true };
    return mesh;
  };
  const doorPivot = new THREE.Group();
  doorPivot.name = "StudioDoorPivot";
  doorPivot.position.set(PART_X, FLOOR_Y + leafH / 2, DOOR_CENTER_Z);
  const leafMesh = buildDoorLeafMesh();
  doorPivot.add(leafMesh);
  partRoomGroup.add(doorPivot);
  const doorClickHitbox = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, DOOR_H, DOOR_W),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  doorClickHitbox.position.set(PART_X, FLOOR_Y + DOOR_H / 2, DOOR_CENTER_Z);
  doorClickHitbox.userData = { isStudioPartitionDoor: true };
  partRoomGroup.add(doorClickHitbox);
  const roomEastLen = PART_Z - 19.95;
  const roomEastCZ = (19.95 + PART_Z) / 2;
  const roomEastGeo = new THREE.PlaneGeometry(roomEastLen, 6);
  localGeometries.push(roomEastGeo);
  const repPos = roomEastGeo.attributes.position;
  const repUv = roomEastGeo.attributes.uv;
  if (repPos && repUv) {
    for (let i = 0; i < repPos.count; i++) {
      const lz = repPos.getX(i);
      const ly = repPos.getY(i);
      const u = (lz + roomEastLen / 2) / roomEastLen;
      const v = (ly + 3) / 6;
      repUv.setXY(i, u, v);
    }
    repUv.needsUpdate = true;
  }
  const roomEastMesh = new THREE.Mesh(roomEastGeo, pebbledLongLeatherMat);
  roomEastMesh.position.set(-15.005, 9, roomEastCZ);
  roomEastMesh.rotation.y = -Math.PI / 2;
  partRoomGroup.add(roomEastMesh);
  const deedGroup = new THREE.Group();
  deedGroup.name = "ControlRoomFramedDeed";
  deedGroup.position.set(-15.01, 8.45, 23.46);
  deedGroup.rotation.y = -Math.PI / 2;
  const DEED_H = 1.15;
  const DEED_BORDER = 0.04;
  const DEED_FRAME_DEPTH = 0.03;
  let deedDisposed = false;
  let deedArtGeo = new THREE.PlaneGeometry(0.9, DEED_H);
  let deedBackGeo = new THREE.PlaneGeometry(0.9, DEED_H);
  let deedFrameGeo = createMiteredPictureFrameGeometry(0.9, DEED_H, DEED_BORDER, DEED_FRAME_DEPTH);
  const deedTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/refs/heads/main/retro-road/shared/textures/dd-deed.png",
    (loaded) => {
      if (deedDisposed) {
        loaded.dispose();
        return;
      }
      loaded.colorSpace = THREE.SRGBColorSpace;
      const img = loaded.image;
      if (img && img.width && img.height && img.height > 0) {
        const aspect = img.width / img.height;
        const w = DEED_H * aspect;
        const nextArtGeo = new THREE.PlaneGeometry(w, DEED_H);
        const nextBackGeo = new THREE.PlaneGeometry(w, DEED_H);
        const nextFrameGeo = createMiteredPictureFrameGeometry(w, DEED_H, DEED_BORDER, DEED_FRAME_DEPTH);
        deedArtMesh.geometry = nextArtGeo;
        deedBackMesh.geometry = nextBackGeo;
        deedFrameMesh.geometry = nextFrameGeo;
        deedArtGeo.dispose();
        deedBackGeo.dispose();
        deedFrameGeo.dispose();
        deedArtGeo = nextArtGeo;
        deedBackGeo = nextBackGeo;
        deedFrameGeo = nextFrameGeo;
      }
    }
  );
  deedTex.colorSpace = THREE.SRGBColorSpace;
  localTextures.push(deedTex);
  const deedMat = new THREE.MeshBasicMaterial({ map: deedTex, side: THREE.FrontSide, fog: false });
  localMaterials.push(deedMat);
  const deedBackMesh = new THREE.Mesh(deedBackGeo, pebbledLongLeatherMat);
  deedBackMesh.position.z = 2e-3;
  deedGroup.add(deedBackMesh);
  const deedArtMesh = new THREE.Mesh(deedArtGeo, deedMat);
  deedArtMesh.position.z = 0.012;
  deedGroup.add(deedArtMesh);
  const deedFrameMesh = new THREE.Mesh(deedFrameGeo, darkGoldTrimMat);
  deedFrameMesh.position.z = DEED_FRAME_DEPTH / 2;
  deedGroup.add(deedFrameMesh);
  partRoomGroup.add(deedGroup);
  const studioDoorSign = createShopSign({
    title: "RECORDING STUDIO",
    width: 1.8,
    height: 0.34,
    border: 0.035,
    depth: 0.025,
    position: [PART_X - 0.08 - 0.016, 9.35, DOOR_CENTER_Z],
    rotationY: -Math.PI / 2,
    frameMat: darkGoldTrimMat
  });
  partRoomGroup.add(studioDoorSign);
  const studioDomeGroup = new THREE.Group();
  studioDomeGroup.position.set(southPartCenterX, 12, DOOR_CENTER_Z);
  const outerBezelGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.02, 36, 1, false);
  outerBezelGeo.translate(0, -0.01, 0);
  const innerBezelGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.03, 36, 1, false);
  innerBezelGeo.translate(0, -0.015, 0);
  const outerBezel = new THREE.Mesh(outerBezelGeo, darkGoldTrimMat);
  const innerBezel = new THREE.Mesh(innerBezelGeo, darkGoldTrimMat);
  studioDomeGroup.add(outerBezel);
  studioDomeGroup.add(innerBezel);
  const domeGlassGeo = new THREE.SphereGeometry(1.6, 32, 16, 0, Math.PI * 2, Math.PI - 0.285, 0.285);
  const dgPos = domeGlassGeo.attributes.position;
  const dgUv = domeGlassGeo.attributes.uv;
  if (dgPos && dgUv) {
    for (let i = 0; i < dgPos.count; i++) {
      const px = dgPos.getX(i);
      const pz = dgPos.getZ(i);
      const u = (px + 0.48) / 0.96;
      const v = (pz + 0.48) / 0.96;
      dgUv.setXY(i, u, v);
    }
    dgUv.needsUpdate = true;
  }
  domeGlassGeo.translate(0, 1.535, 0);
  const domeGlass = new THREE.Mesh(domeGlassGeo, champagneDomeMat);
  studioDomeGroup.add(domeGlass);
  const studioPointLight = new THREE.PointLight("#fef08a", 2.2, 16);
  studioPointLight.position.set(0, -0.3, 0);
  studioDomeGroup.add(studioPointLight);
  studioDomeGroup.scale.set(1.1, 1, 1.1);
  partRoomGroup.add(studioDomeGroup);
  const in_zS = PART_Z - halfThick;
  const in_xW = PART_X + halfThick;
  const in_jambN = 21.36;
  const in_jambS = 23.64;
  partRoomGroup.add(buildMiteredPrismBeam([in_xW, st_zN], [st_xE, st_zN], [in_xW + ST_T, st_zN + ST_T], [st_xE - ST_T, st_zN + ST_T], 6.005, 6.205, [0, 1]));
  partRoomGroup.add(buildMiteredPrismBeam([in_xW, st_zN], [st_xE, st_zN], [in_xW + ST_T, st_zN + ST_T], [st_xE - ST_T, st_zN + ST_T], 11.8, 12, [0, 1]));
  partRoomGroup.add(buildMiteredPrismBeam([st_xE, st_zN], [st_xE, in_zS], [st_xE - ST_T, st_zN + ST_T], [st_xE - ST_T, in_zS - ST_T], 6.005, 6.205, [-1, 0]));
  partRoomGroup.add(buildMiteredPrismBeam([st_xE, st_zN], [st_xE, in_zS], [st_xE - ST_T, st_zN + ST_T], [st_xE - ST_T, in_zS - ST_T], 11.8, 12, [-1, 0]));
  partRoomGroup.add(buildMiteredPrismBeam([st_xE, in_zS], [in_xW, in_zS], [st_xE - ST_T, in_zS - ST_T], [in_xW + ST_T, in_zS - ST_T], 6.005, 6.205, [0, -1]));
  partRoomGroup.add(buildMiteredPrismBeam([st_xE, in_zS], [in_xW, in_zS], [st_xE - ST_T, in_zS - ST_T], [in_xW + ST_T, in_zS - ST_T], 11.8, 12, [0, -1]));
  partRoomGroup.add(buildMiteredPrismBeam([in_xW, st_zN], [in_xW, in_jambN], [in_xW + ST_T, st_zN + ST_T], [in_xW + ST_T, in_jambN], 6.005, 6.205, [1, 0]));
  partRoomGroup.add(buildMiteredPrismBeam([in_xW, in_jambS], [in_xW, in_zS], [in_xW + ST_T, in_jambS], [in_xW + ST_T, in_zS - ST_T], 6.005, 6.205, [1, 0]));
  partRoomGroup.add(buildMiteredPrismBeam([in_xW, st_zN], [in_xW, in_zS], [in_xW + ST_T, st_zN + ST_T], [in_xW + ST_T, in_zS - ST_T], 11.8, 12, [1, 0]));
  const out_zS = PART_Z + halfThick;
  const out_xW = PART_X - halfThick;
  group.add(buildMiteredPrismBeam([st_xW, st_zN], [out_xW, st_zN], [st_xW + ST_T, st_zN + ST_T], [out_xW, st_zN + ST_T], 6.005, 6.205, [0, 1]));
  group.add(buildMiteredPrismBeam([st_xW, st_zN], [out_xW, st_zN], [st_xW + ST_T, st_zN + ST_T], [out_xW, st_zN + ST_T], 11.8, 12, [0, 1]));
  group.add(buildMiteredPrismBeam([st_xW, st_zN], [st_xW, st_zS], [st_xW + ST_T, st_zN + ST_T], [st_xW + ST_T, st_zS - ST_T], 6.005, 6.205, [1, 0]));
  group.add(buildMiteredPrismBeam([st_xW, st_zN], [st_xW, st_zS], [st_xW + ST_T, st_zN + ST_T], [st_xW + ST_T, st_zS - ST_T], 11.8, 12, [1, 0]));
  group.add(buildMiteredPrismBeam([st_xW, st_zS], [st_xE, st_zS], [st_xW + ST_T, st_zS - ST_T], [st_xE - ST_T, st_zS - ST_T], 6.005, 6.205, [0, -1]));
  group.add(buildMiteredPrismBeam([st_xW, st_zS], [st_xE, st_zS], [st_xW + ST_T, st_zS - ST_T], [st_xE - ST_T, st_zS - ST_T], 11.8, 12, [0, -1]));
  group.add(buildMiteredPrismBeam([st_xE, out_zS], [st_xE, st_zS], [st_xE - ST_T, out_zS], [st_xE - ST_T, st_zS - ST_T], 6.005, 6.205, [-1, 0]));
  group.add(buildMiteredPrismBeam([st_xE, out_zS], [st_xE, st_zS], [st_xE - ST_T, out_zS], [st_xE - ST_T, st_zS - ST_T], 11.8, 12, [-1, 0]));
  group.add(buildMiteredPrismBeam([out_xW, out_zS], [st_xE, out_zS], [out_xW - ST_T, out_zS + ST_T], [st_xE - ST_T, out_zS + ST_T], 6.005, 6.205, [0, 1]));
  group.add(buildMiteredPrismBeam([out_xW, out_zS], [st_xE, out_zS], [out_xW - ST_T, out_zS + ST_T], [st_xE - ST_T, out_zS + ST_T], 11.8, 12, [0, 1]));
  group.add(buildMiteredPrismBeam([out_xW, st_zN], [out_xW, in_jambN], [out_xW - ST_T, st_zN + ST_T], [out_xW - ST_T, in_jambN], 6.005, 6.205, [-1, 0]));
  group.add(buildMiteredPrismBeam([out_xW, in_jambS], [out_xW, out_zS], [out_xW - ST_T, in_jambS], [out_xW - ST_T, out_zS + ST_T], 6.005, 6.205, [-1, 0]));
  group.add(buildMiteredPrismBeam([out_xW, st_zN], [out_xW, out_zS], [out_xW - ST_T, st_zN + ST_T], [out_xW - ST_T, out_zS + ST_T], 11.8, 12, [-1, 0]));
  let doorProgress = 0;
  let isDoorOpen = false;
  let doorHoldTimer = 0;
  const update = (delta, playerPos) => {
    wrapAroundVideo.update(delta);
    if (playerPos.y >= 6.5 && playerPos.y <= 10.5) {
      const distToDoorX = Math.abs(playerPos.x - PART_X);
      const distToDoorZ = Math.abs(playerPos.z - DOOR_CENTER_Z);
      const inApproach = distToDoorX <= 2.5 && distToDoorZ <= 2.2;
      const inThreshold = distToDoorX <= 1.2 && distToDoorZ <= 1.8;
      if (inApproach || inThreshold) {
        if (!isDoorOpen) isDoorOpen = true;
        doorHoldTimer = 2.2;
      } else if (isDoorOpen) {
        doorHoldTimer -= delta;
        if (doorHoldTimer <= 0) {
          isDoorOpen = false;
          doorHoldTimer = 0;
        }
      }
    } else {
      if (isDoorOpen) {
        isDoorOpen = false;
        doorHoldTimer = 0;
      }
    }
    const targetProgress = isDoorOpen ? 1 : 0;
    doorProgress = THREE.MathUtils.lerp(doorProgress, targetProgress, Math.min(1, delta * 6));
    const slideDist = doorProgress * 2.1;
    doorPivot.position.z = DOOR_CENTER_Z - slideDist;
    doorPivot.visible = doorProgress < 0.15;
  };
  const handleClick = (clickedObject) => {
    if (wrapAroundVideo.handleClick(clickedObject)) return true;
    let curr = clickedObject;
    while (curr && curr !== group) {
      if (curr.userData?.isStudioPartitionDoor) {
        isDoorOpen = !isDoorOpen;
        doorHoldTimer = isDoorOpen ? 5 : 0;
        return true;
      }
      curr = curr.parent;
    }
    return false;
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    const playerFeet = Math.min(candidatePos.y, curPos.y) - 2;
    const playerHead = Math.max(candidatePos.y, curPos.y);
    if (playerFeet >= 12 || playerHead <= 6.005) return false;
    const r = playerRadius;
    const candX = candidatePos.x;
    const candZ = candidatePos.z;
    const curZ = curPos.z;
    const curX = curPos.x;
    const inSouthWallX = candX >= PART_X - halfThick - r && candX <= st_xE + r;
    if (inSouthWallX) {
      const crossingSouthWall = curZ < PART_Z && candZ >= PART_Z - halfThick - r || curZ >= PART_Z && candZ <= PART_Z + halfThick + r;
      if (crossingSouthWall) return true;
    }
    const inWestWallZ = candZ >= st_zN - r && candZ <= PART_Z + halfThick + r;
    if (inWestWallZ) {
      const crossingWestWall = curX < PART_X && candX >= PART_X - halfThick - r || curX >= PART_X && candX <= PART_X + halfThick + r;
      if (crossingWestWall) {
        const inDoorwayZ = candZ >= 21.5 + r && candZ <= 23.5 - r;
        const isOpenEnough = doorProgress > 0.4;
        if (!inDoorwayZ || !isOpenEnough) {
          return true;
        }
      }
    }
    if (candX >= -19.2 - r && candX <= -16 + r && candZ >= 24.25 - r && candZ <= 25 + r) {
      return true;
    }
    return false;
  };
  const dispose = () => {
    deedDisposed = true;
    deedArtGeo.dispose();
    deedBackGeo.dispose();
    deedFrameGeo.dispose();
    wrapAroundVideo.dispose();
    group.removeFromParent();
    for (const g of localGeometries) g.dispose();
    for (const m of localMaterials) m.dispose();
    for (const t of localTextures) t.dispose();
  };
  return {
    group,
    floorMesh,
    ceilingMesh,
    northWallMesh,
    southWallMesh,
    eastWallMesh: roomEastMesh,
    westWallGroup,
    materials: {
      northWallMat: wallMat,
      southWallMat: wallMat,
      eastWallMat: wallMat,
      westWallMat: wallMat,
      floorMat,
      ceilMat
    },
    wrapAroundVideo,
    update,
    checkCollision,
    handleClick,
    dispose
  };
}

// hospital.ts
export function createHospital({ THREE, WINDOW_WIDTH, WINDOW_HEIGHT, theaterPrivacyGlassMat, interiorNeutralGlassMat, winOuterGoldFrameGeo, darkGoldTrimMat, winBlackFrameAndCrossGeo, windowMullionBlackMat, createMiteredPictureFrameGeometry, createWindowMullionCrossGeometry, createDoorCasingMesh }, textureLoader, sharedMaterials) {
  const hospitalGroup = new THREE.Group();
  hospitalGroup.name = "Hospital";
  const HOSPITAL_X_MIN = -93;
  const HOSPITAL_X_MAX = -53;
  const HOSPITAL_W = 40;
  const HOSPITAL_CX = -73;
  const HOSPITAL_Z_NORTH = 0;
  const HOSPITAL_Z_SOUTH = 40;
  const HOSPITAL_D = 40;
  const HOSPITAL_CZ = 20;
  const HOSPITAL_H = 12;
  const ENTRANCE_Z = 30;
  const OPENING_W = 4;
  const OPENING_H = 4;
  const CASING_DEPTH = 0.16;
  const leafW = OPENING_W / 2;
  const leafH = OPENING_H;
  const leafThick = 0.035;
  const POCKET_X = -53.04;
  const hospitalCeilTexUrl = "https://raw.githubusercontent.com/regtable/assets/refs/heads/main/retro-road/harmony-hospital/textures/hroof.jpg";
  const hospitalCeilTex = textureLoader.load(hospitalCeilTexUrl);
  hospitalCeilTex.wrapS = THREE.RepeatWrapping;
  hospitalCeilTex.wrapT = THREE.RepeatWrapping;
  hospitalCeilTex.repeat.set(1, 1);
  hospitalCeilTex.colorSpace = THREE.SRGBColorSpace;
  const hospitalCeilMat = new THREE.MeshBasicMaterial({
    map: hospitalCeilTex,
    fog: false,
    side: THREE.FrontSide
  });
  const hospitalWallTexUrl = "https://raw.githubusercontent.com/regtable/assets/refs/heads/main/retro-road/harmony-hospital/textures/hwall.png";
  const hospitalWallTex = textureLoader.load(hospitalWallTexUrl);
  hospitalWallTex.wrapS = THREE.RepeatWrapping;
  hospitalWallTex.wrapT = THREE.ClampToEdgeWrapping;
  hospitalWallTex.repeat.set(1, 1);
  hospitalWallTex.colorSpace = THREE.SRGBColorSpace;
  const unregisterHospitalWall = () => {
  };
  const hospitalWallMat = new THREE.MeshBasicMaterial({
    map: hospitalWallTex,
    side: THREE.FrontSide,
    fog: false
  });
  const hospitalDoorTex = textureLoader.load(
    "https://raw.githubusercontent.com/regtable/assets/main/retro-road/harmony-hospital/textures/hospital-door.png"
  );
  hospitalDoorTex.colorSpace = THREE.SRGBColorSpace;
  const hospitalDoorMat = new THREE.MeshBasicMaterial({
    map: hospitalDoorTex,
    side: THREE.DoubleSide,
    fog: false
  });
  const extBrickMat = sharedMaterials.ext12mBrickMat || (() => {
    const tex = textureLoader.load("https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/citybricks.jpg");
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: false });
  })();
  const addRecessedNorthBrickPanel = (w, h, cx, cy) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx - pos.getX(i);
        const wy = cy + pos.getY(i);
        uv.setXY(i, (wx + 93) / 12, wy / 12);
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, extBrickMat);
    mesh.name = "HospitalNorthRecessedBrickWall";
    mesh.position.set(cx, cy, 5.46);
    mesh.rotation.y = Math.PI;
    hospitalGroup.add(mesh);
  };
  addRecessedNorthBrickPanel(12, 6, -87, 3);
  addRecessedNorthBrickPanel(5, 1.98, -78.5, 5.01);
  addRecessedNorthBrickPanel(6, 6, -73, 3);
  addRecessedNorthBrickPanel(5, 1.98, -67.5, 5.01);
  addRecessedNorthBrickPanel(12, 6, -59, 3);
  const porchSoffitGeo = new THREE.PlaneGeometry(HOSPITAL_W, 5.5);
  {
    const pos = porchSoffitGeo.attributes.position;
    const uv = porchSoffitGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = HOSPITAL_CX + pos.getX(i);
        const wz = 2.75 + pos.getY(i);
        uv.setXY(i, (wx + 93) / 12, (wz + 80) / 12);
      }
      uv.needsUpdate = true;
    }
  }
  const porchSoffitMesh = new THREE.Mesh(porchSoffitGeo, extBrickMat);
  porchSoffitMesh.name = "HospitalNorthPorchSoffit";
  porchSoffitMesh.position.set(HOSPITAL_CX, 6, 2.75);
  porchSoffitMesh.rotation.x = Math.PI / 2;
  hospitalGroup.add(porchSoffitMesh);
  const upperWinGlassGeo = new THREE.PlaneGeometry(WINDOW_WIDTH, WINDOW_HEIGHT);
  const buildUpperNorthRealWindow = (wx) => {
    const winGroup = new THREE.Group();
    winGroup.name = `HospitalUpperNorthWindow_${wx}`;
    winGroup.position.set(wx, 8.825, 0);
    const extGlass = new THREE.Mesh(upperWinGlassGeo, theaterPrivacyGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -8e-3);
    winGroup.add(extGlass);
    const intGlass = new THREE.Mesh(upperWinGlassGeo, interiorNeutralGlassMat);
    intGlass.position.set(0, 0, 8e-3);
    intGlass.renderOrder = 1;
    winGroup.add(intGlass);
    winGroup.add(new THREE.Mesh(winOuterGoldFrameGeo, darkGoldTrimMat));
    const innerBlack = new THREE.Mesh(winBlackFrameAndCrossGeo, windowMullionBlackMat);
    innerBlack.position.set(0, 0, 1e-3);
    winGroup.add(innerBlack);
    hospitalGroup.add(winGroup);
  };
  [-83, -73, -63].forEach(buildUpperNorthRealWindow);
  const fakeWinOuterGoldFrameGeo = createMiteredPictureFrameGeometry(
    WINDOW_WIDTH + 2 * 0.07,
    WINDOW_HEIGHT + 2 * 0.07,
    0.07,
    0.04
  );
  const fakeWinInnerBlackFrameGeo = createMiteredPictureFrameGeometry(
    WINDOW_WIDTH,
    WINDOW_HEIGHT,
    0.07,
    0.035
  );
  const fakeWinMullionGeo = createWindowMullionCrossGeometry(
    WINDOW_WIDTH,
    WINDOW_HEIGHT,
    0.05,
    0.03
  );
  const buildUpperNorthFakeWindow = (wx) => {
    const winGroup = new THREE.Group();
    winGroup.name = `HospitalUpperNorthFakeWindow_${wx}`;
    winGroup.position.set(wx, 8.825, 0);
    const extGlass = new THREE.Mesh(upperWinGlassGeo, theaterPrivacyGlassMat);
    extGlass.rotation.y = Math.PI;
    extGlass.position.set(0, 0, -5e-3);
    winGroup.add(extGlass);
    const innerBlack = new THREE.Mesh(fakeWinInnerBlackFrameGeo, windowMullionBlackMat);
    innerBlack.position.set(0, 0, -0.0175);
    winGroup.add(innerBlack);
    const mullion = new THREE.Mesh(fakeWinMullionGeo, windowMullionBlackMat);
    mullion.position.set(0, 0, -0.015);
    winGroup.add(mullion);
    const outerGold = new THREE.Mesh(fakeWinOuterGoldFrameGeo, darkGoldTrimMat);
    outerGold.position.set(0, 0, -0.02);
    winGroup.add(outerGold);
    hospitalGroup.add(winGroup);
  };
  [-88, -78, -68, -58].forEach(buildUpperNorthFakeWindow);
  const interiorGroup = new THREE.Group();
  interiorGroup.name = "HospitalInterior";
  interiorGroup.visible = false;
  const TILE_GRID_STEP = 39.92 / 14;
  const floorTexUrl = `https://raw.githubusercontent.com/regtable/assets/main/retro-road/harmony-hospital/textures/hfloor.jpg?t=${Date.now()}`;
  const floorTex = textureLoader.load(floorTexUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
  });
  floorTex.wrapS = THREE.RepeatWrapping;
  floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(1, 1);
  floorTex.colorSpace = THREE.SRGBColorSpace;
  const hospitalFloorMat = new THREE.MeshBasicMaterial({
    map: floorTex,
    fog: false,
    side: THREE.FrontSide
  });
  const floorGeo = new THREE.PlaneGeometry(HOSPITAL_W, 34.5);
  {
    const pos = floorGeo.attributes.position;
    const uv = floorGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = HOSPITAL_CX + pos.getX(i);
        const wz = 22.75 - pos.getY(i);
        uv.setXY(i, (wx + 93) / TILE_GRID_STEP, (40 - wz) / TILE_GRID_STEP);
      }
      uv.needsUpdate = true;
    }
  }
  const floorMesh = new THREE.Mesh(floorGeo, hospitalFloorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(HOSPITAL_CX, 5e-3, 22.75);
  interiorGroup.add(floorMesh);
  const FLOOR_Y = 5e-3;
  const LEVEL2_Y = 6.005;
  const STEP_RUN = 0.4;
  const STEP_RISE = 0.25;
  const FLIGHT1_STEPS = 12;
  const FLIGHT2_STEPS = 12;
  const STAIR_X_START = -82;
  const LANDING_X_START = STAIR_X_START + FLIGHT1_STEPS * STEP_RUN;
  const LANDING_LEN_X = 2;
  const LANDING_X_END = LANDING_X_START + LANDING_LEN_X;
  const LANDING_CX = (LANDING_X_START + LANDING_X_END) / 2;
  const LANDING_Y = FLOOR_Y + FLIGHT1_STEPS * STEP_RISE;
  const FLIGHT2_X_START = LANDING_X_END;
  const STAIR_X_END = FLIGHT2_X_START + FLIGHT2_STEPS * STEP_RUN;
  const STAIR_Z_NORTH = 37.9;
  const STAIR_WIDTH_Z = 2.1;
  const STAIR_CZ = 38.95;
  const HOLE_X_MIN = STAIR_X_START;
  const HOLE_X_MAX = STAIR_X_END;
  const HOLE_Z_NORTH = STAIR_Z_NORTH;
  const HOLE_Z_SOUTH = HOSPITAL_Z_SOUTH;
  const uFloorShape = new THREE.Shape();
  uFloorShape.moveTo(-20, -20);
  uFloorShape.lineTo(HOLE_X_MIN - HOSPITAL_CX, -20);
  uFloorShape.lineTo(HOLE_X_MIN - HOSPITAL_CX, 20 - HOLE_Z_NORTH);
  uFloorShape.lineTo(HOLE_X_MAX - HOSPITAL_CX, 20 - HOLE_Z_NORTH);
  uFloorShape.lineTo(HOLE_X_MAX - HOSPITAL_CX, -20);
  uFloorShape.lineTo(20, -20);
  uFloorShape.lineTo(20, 20);
  uFloorShape.lineTo(-20, 20);
  uFloorShape.closePath();
  const uFloorGeo = new THREE.ShapeGeometry(uFloorShape);
  {
    const pos = uFloorGeo.attributes.position;
    const uv = uFloorGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = HOSPITAL_CX + pos.getX(i);
        const wz = HOSPITAL_CZ - pos.getY(i);
        uv.setXY(i, (wx + 93) / TILE_GRID_STEP, (40 - wz) / TILE_GRID_STEP);
      }
      uv.needsUpdate = true;
    }
  }
  const uFloorMesh = new THREE.Mesh(uFloorGeo, hospitalFloorMat);
  uFloorMesh.name = "HospitalSecondFloorSlab";
  uFloorMesh.rotation.x = -Math.PI / 2;
  uFloorMesh.position.set(HOSPITAL_CX, LEVEL2_Y, HOSPITAL_CZ);
  interiorGroup.add(uFloorMesh);
  const gCeilShape = new THREE.Shape();
  gCeilShape.moveTo(-20, -20);
  gCeilShape.lineTo(HOLE_X_MIN - HOSPITAL_CX, -20);
  gCeilShape.lineTo(HOLE_X_MIN - HOSPITAL_CX, 20 - HOLE_Z_NORTH);
  gCeilShape.lineTo(HOLE_X_MAX - HOSPITAL_CX, 20 - HOLE_Z_NORTH);
  gCeilShape.lineTo(HOLE_X_MAX - HOSPITAL_CX, -20);
  gCeilShape.lineTo(20, -20);
  gCeilShape.lineTo(20, 14.5);
  gCeilShape.lineTo(-20, 14.5);
  gCeilShape.closePath();
  const gCeilGeo = new THREE.ShapeGeometry(gCeilShape);
  {
    const pos = gCeilGeo.attributes.position;
    const uv = gCeilGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = HOSPITAL_CX + pos.getX(i);
        const wz = HOSPITAL_CZ - pos.getY(i);
        uv.setXY(i, (wx + 93) / TILE_GRID_STEP, (40 - wz) / TILE_GRID_STEP);
      }
      uv.needsUpdate = true;
    }
    const idx = gCeilGeo.index;
    if (idx) {
      const arr = idx.array;
      for (let i = 0; i < arr.length; i += 3) {
        const tmp = arr[i + 1];
        arr[i + 1] = arr[i + 2];
        arr[i + 2] = tmp;
      }
      idx.needsUpdate = true;
    }
    gCeilGeo.computeVertexNormals();
  }
  const gCeilMesh = new THREE.Mesh(gCeilGeo, hospitalCeilMat);
  gCeilMesh.name = "HospitalGroundCeilingSlab";
  gCeilMesh.rotation.x = -Math.PI / 2;
  gCeilMesh.position.set(HOSPITAL_CX, 5.9, HOSPITAL_CZ);
  interiorGroup.add(gCeilMesh);
  const stairWellLipN = new THREE.Mesh(new THREE.BoxGeometry(HOLE_X_MAX - HOLE_X_MIN, 0.105, 0.04), darkGoldTrimMat);
  stairWellLipN.position.set((HOLE_X_MIN + HOLE_X_MAX) / 2, 5.9525, HOLE_Z_NORTH + 0.02);
  interiorGroup.add(stairWellLipN);
  const stairWellLipW = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.105, HOLE_Z_SOUTH - HOLE_Z_NORTH), darkGoldTrimMat);
  stairWellLipW.position.set(HOLE_X_MIN + 0.02, 5.9525, (HOLE_Z_NORTH + HOLE_Z_SOUTH) / 2);
  interiorGroup.add(stairWellLipW);
  const stairGuardGroup = new THREE.Group();
  stairGuardGroup.position.set(0, LEVEL2_Y, 0);
  const guardRailN = new THREE.Mesh(new THREE.BoxGeometry(HOLE_X_MAX - HOLE_X_MIN, 0.04, 0.04), darkGoldTrimMat);
  guardRailN.position.set((HOLE_X_MIN + HOLE_X_MAX) / 2, 0.9, HOLE_Z_NORTH);
  stairGuardGroup.add(guardRailN);
  const guardRailW = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, HOLE_Z_SOUTH - HOLE_Z_NORTH), darkGoldTrimMat);
  guardRailW.position.set(HOLE_X_MIN, 0.9, (HOLE_Z_NORTH + HOLE_Z_SOUTH) / 2);
  stairGuardGroup.add(guardRailW);
  const balusterGeo = new THREE.BoxGeometry(0.025, 0.9, 0.025);
  for (let bx = HOLE_X_MIN; bx <= HOLE_X_MAX + 0.01; bx += 0.5) {
    const bal = new THREE.Mesh(balusterGeo, darkGoldTrimMat);
    bal.position.set(bx, 0.45, HOLE_Z_NORTH);
    stairGuardGroup.add(bal);
  }
  for (let bz = HOLE_Z_NORTH + 0.5; bz <= HOLE_Z_SOUTH - 0.05; bz += 0.5) {
    const bal = new THREE.Mesh(balusterGeo, darkGoldTrimMat);
    bal.position.set(HOLE_X_MIN, 0.45, bz);
    stairGuardGroup.add(bal);
  }
  interiorGroup.add(stairGuardGroup);
  const stairsGroup = new THREE.Group();
  stairsGroup.name = "HospitalInteriorStaircase";
  const stepMatArray = [
    darkGoldTrimMat,
    darkGoldTrimMat,
    hospitalFloorMat,
    darkGoldTrimMat,
    darkGoldTrimMat,
    darkGoldTrimMat
  ];
  for (let s = 0; s < FLIGHT1_STEPS; s++) {
    const stepX = STAIR_X_START + (s + 0.5) * STEP_RUN;
    const stepTopY = FLOOR_Y + (s + 1) * STEP_RISE;
    const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(STEP_RUN, STEP_RISE, STAIR_WIDTH_Z), stepMatArray);
    stepMesh.position.set(stepX, stepTopY - STEP_RISE / 2, STAIR_CZ);
    stairsGroup.add(stepMesh);
  }
  const landingMesh = new THREE.Mesh(new THREE.BoxGeometry(LANDING_LEN_X, STEP_RISE, STAIR_WIDTH_Z), stepMatArray);
  landingMesh.position.set(LANDING_CX, LANDING_Y - STEP_RISE / 2, STAIR_CZ);
  stairsGroup.add(landingMesh);
  const landingPostH = LANDING_Y - STEP_RISE - FLOOR_Y;
  const landingPostGeo = new THREE.BoxGeometry(0.08, landingPostH, 0.08);
  [-77.16, -75.24].forEach((px) => {
    const post = new THREE.Mesh(landingPostGeo, darkGoldTrimMat);
    post.position.set(px, FLOOR_Y + landingPostH / 2, STAIR_Z_NORTH + 0.04);
    stairsGroup.add(post);
  });
  for (let s = 0; s < FLIGHT2_STEPS; s++) {
    const stepX = FLIGHT2_X_START + (s + 0.5) * STEP_RUN;
    const stepTopY = LANDING_Y + (s + 1) * STEP_RISE;
    const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(STEP_RUN, STEP_RISE, STAIR_WIDTH_Z), stepMatArray);
    stepMesh.position.set(stepX, stepTopY - STEP_RISE / 2, STAIR_CZ);
    stairsGroup.add(stepMesh);
  }
  const RAIL_Z = STAIR_Z_NORTH + 0.04;
  const HANDRAIL_H = 0.9;
  const rP0 = new THREE.Vector3(STAIR_X_START, FLOOR_Y + HANDRAIL_H, RAIL_Z);
  const rP1 = new THREE.Vector3(LANDING_X_START, LANDING_Y + HANDRAIL_H, RAIL_Z);
  const rP2 = new THREE.Vector3(LANDING_X_END, LANDING_Y + HANDRAIL_H, RAIL_Z);
  const rP3 = new THREE.Vector3(STAIR_X_END, LEVEL2_Y + HANDRAIL_H, RAIL_Z);
  stairsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(rP0, rP1), 12, 0.025, 8, false), darkGoldTrimMat));
  stairsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(rP1, rP2), 6, 0.025, 8, false), darkGoldTrimMat));
  stairsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(rP2, rP3), 12, 0.025, 8, false), darkGoldTrimMat));
  const jointSphereGeo = new THREE.SphereGeometry(0.032, 10, 10);
  [rP0, rP1, rP2, rP3].forEach((pt) => {
    const j = new THREE.Mesh(jointSphereGeo, darkGoldTrimMat);
    j.position.copy(pt);
    stairsGroup.add(j);
  });
  for (let s = 0; s < FLIGHT1_STEPS; s++) {
    const bx = STAIR_X_START + s * STEP_RUN;
    const bY = FLOOR_Y + s * STEP_RISE;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.025, HANDRAIL_H, 0.025), darkGoldTrimMat);
    b.position.set(bx, bY + HANDRAIL_H / 2, RAIL_Z);
    stairsGroup.add(b);
  }
  for (let s = 0; s <= FLIGHT2_STEPS; s++) {
    const bx = FLIGHT2_X_START + s * STEP_RUN;
    const bY = LANDING_Y + s * STEP_RISE;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.025, HANDRAIL_H, 0.025), darkGoldTrimMat);
    b.position.set(bx, bY + HANDRAIL_H / 2, RAIL_Z);
    stairsGroup.add(b);
  }
  interiorGroup.add(stairsGroup);
  [
    [-83, 4.6, 15],
    [-63, 4.6, 15],
    [-83, 4.6, 30],
    [-63, 4.6, 30],
    [-83, 10.6, 10],
    [-63, 10.6, 10],
    [-83, 10.6, 28],
    [-63, 10.6, 28]
  ].forEach(([lx, ly, lz]) => {
    const pLight = new THREE.PointLight("#fef08a", 1.8, 28);
    pLight.position.set(lx, ly, lz);
    interiorGroup.add(pLight);
  });
  const ceilGeo = new THREE.PlaneGeometry(HOSPITAL_W, HOSPITAL_D);
  const cPos = ceilGeo.attributes.position;
  const cUv = ceilGeo.attributes.uv;
  if (cPos && cUv) {
    for (let i = 0; i < cPos.count; i++) {
      const wx = cPos.getX(i) + HOSPITAL_CX;
      const wz = cPos.getY(i) + HOSPITAL_CZ;
      cUv.setXY(i, (wx + 93) / TILE_GRID_STEP, (40 - wz) / TILE_GRID_STEP);
    }
    cUv.needsUpdate = true;
  }
  const ceilMesh = new THREE.Mesh(ceilGeo, hospitalCeilMat);
  ceilMesh.rotation.x = Math.PI / 2;
  ceilMesh.position.set(HOSPITAL_CX, HOSPITAL_H, HOSPITAL_CZ);
  interiorGroup.add(ceilMesh);
  const addInteriorUpperNorthPanel = (w, h, cx, cy) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wy = pos.getY(i) + cy;
        uv.setXY(i, (wx - -93) / 39.92 * 7, (wy - LEVEL2_Y) / (HOSPITAL_H - LEVEL2_Y));
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, hospitalWallMat);
    mesh.position.set(cx, cy, 0.08);
    interiorGroup.add(mesh);
  };
  addInteriorUpperNorthPanel(39.92, 1.793, -73.04, 6.9015);
  addInteriorUpperNorthPanel(39.92, 2.148, -73.04, 10.926);
  addInteriorUpperNorthPanel(8.938, 2.054, -88.531, 8.825);
  addInteriorUpperNorthPanel(7.876, 2.054, -78, 8.825);
  addInteriorUpperNorthPanel(7.876, 2.054, -68, 8.825);
  addInteriorUpperNorthPanel(8.858, 2.054, -57.509, 8.825);
  const addInteriorLowerNorthPanel = (w, h, cx, cy) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = cx + pos.getX(i);
        const wy = pos.getY(i) + cy;
        uv.setXY(i, (wx - -93) / 39.92 * 7, (wy - FLOOR_Y) / (5.9 - FLOOR_Y));
      }
      uv.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(geo, hospitalWallMat);
    mesh.name = "HospitalNorthRecessedInteriorWall";
    mesh.position.set(cx, cy, 5.54);
    interiorGroup.add(mesh);
  };
  addInteriorLowerNorthPanel(12, 5.895, -87, 2.9525);
  addInteriorLowerNorthPanel(5, 1.88, -78.5, 4.96);
  addInteriorLowerNorthPanel(6, 5.895, -73, 2.9525);
  addInteriorLowerNorthPanel(5, 1.88, -67.5, 4.96);
  addInteriorLowerNorthPanel(11.92, 5.895, -59.04, 2.9525);
  const westGroundGeo = new THREE.PlaneGeometry(34.46, 5.895);
  {
    const pos = westGroundGeo.attributes.position;
    const uv = westGroundGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = 22.77 - pos.getX(i);
        const wy = 2.9525 + pos.getY(i);
        uv.setXY(i, (40 - wz) / 34.46 * 6, (wy - FLOOR_Y) / (5.9 - FLOOR_Y));
      }
      uv.needsUpdate = true;
    }
  }
  const westGroundWallMesh = new THREE.Mesh(westGroundGeo, hospitalWallMat);
  westGroundWallMesh.position.set(HOSPITAL_X_MIN, 2.9525, 22.77);
  westGroundWallMesh.rotation.y = Math.PI / 2;
  interiorGroup.add(westGroundWallMesh);
  const westUpperGeo = new THREE.PlaneGeometry(39.92, 5.995);
  {
    const pos = westUpperGeo.attributes.position;
    const uv = westUpperGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = 20.04 - pos.getX(i);
        const wy = 9.0025 + pos.getY(i);
        uv.setXY(i, (40 - wz) / 39.92 * 7, (wy - LEVEL2_Y) / (HOSPITAL_H - LEVEL2_Y));
      }
      uv.needsUpdate = true;
    }
  }
  const westUpperWallMesh = new THREE.Mesh(westUpperGeo, hospitalWallMat);
  westUpperWallMesh.position.set(HOSPITAL_X_MIN, 9.0025, 20.04);
  westUpperWallMesh.rotation.y = Math.PI / 2;
  interiorGroup.add(westUpperWallMesh);
  const southGroundGeo = new THREE.PlaneGeometry(39.92, 5.895);
  {
    const pos = southGroundGeo.attributes.position;
    const uv = southGroundGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = -73.04 - pos.getX(i);
        const wy = 2.9525 + pos.getY(i);
        uv.setXY(i, (-53.08 - wx) / 39.92 * 7, (wy - FLOOR_Y) / (5.9 - FLOOR_Y));
      }
      uv.needsUpdate = true;
    }
  }
  const southGroundWallMesh = new THREE.Mesh(southGroundGeo, hospitalWallMat);
  southGroundWallMesh.position.set(-73.04, 2.9525, HOSPITAL_Z_SOUTH);
  southGroundWallMesh.rotation.y = Math.PI;
  interiorGroup.add(southGroundWallMesh);
  const southUpperGeo = new THREE.PlaneGeometry(39.92, 5.995);
  {
    const pos = southUpperGeo.attributes.position;
    const uv = southUpperGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wx = -73.04 - pos.getX(i);
        const wy = 9.0025 + pos.getY(i);
        uv.setXY(i, (-53.08 - wx) / 39.92 * 7, (wy - LEVEL2_Y) / (HOSPITAL_H - LEVEL2_Y));
      }
      uv.needsUpdate = true;
    }
  }
  const southUpperWallMesh = new THREE.Mesh(southUpperGeo, hospitalWallMat);
  southUpperWallMesh.position.set(-73.04, 9.0025, HOSPITAL_Z_SOUTH);
  southUpperWallMesh.rotation.y = Math.PI;
  interiorGroup.add(southUpperWallMesh);
  const southStairSlabBand = new THREE.Mesh(new THREE.PlaneGeometry(HOLE_X_MAX - HOLE_X_MIN, 0.105), darkGoldTrimMat);
  southStairSlabBand.position.set((HOLE_X_MIN + HOLE_X_MAX) / 2, 5.9525, HOSPITAL_Z_SOUTH);
  southStairSlabBand.rotation.y = Math.PI;
  interiorGroup.add(southStairSlabBand);
  const eastGroundShape = new THREE.Shape();
  eastGroundShape.moveTo(5.54, FLOOR_Y);
  eastGroundShape.lineTo(28, FLOOR_Y);
  eastGroundShape.lineTo(28, 4);
  eastGroundShape.lineTo(32, 4);
  eastGroundShape.lineTo(32, FLOOR_Y);
  eastGroundShape.lineTo(40, FLOOR_Y);
  eastGroundShape.lineTo(40, 5.9);
  eastGroundShape.lineTo(5.54, 5.9);
  eastGroundShape.closePath();
  const eastGroundGeo = new THREE.ShapeGeometry(eastGroundShape);
  {
    const pos = eastGroundGeo.attributes.position;
    const uv = eastGroundGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = pos.getX(i);
        const wy = pos.getY(i);
        uv.setXY(i, (wz - 5.54) / 34.46 * 6, (wy - FLOOR_Y) / (5.9 - FLOOR_Y));
      }
      uv.needsUpdate = true;
    }
  }
  const eastGroundWallMesh = new THREE.Mesh(eastGroundGeo, hospitalWallMat);
  eastGroundWallMesh.position.set(-53.08, 0, 0);
  eastGroundWallMesh.rotation.y = -Math.PI / 2;
  interiorGroup.add(eastGroundWallMesh);
  const eastUpperGeo = new THREE.PlaneGeometry(39.92, 5.995);
  {
    const pos = eastUpperGeo.attributes.position;
    const uv = eastUpperGeo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const wz = 20.04 + pos.getX(i);
        const wy = 9.0025 + pos.getY(i);
        uv.setXY(i, (wz - 0.08) / 39.92 * 7, (wy - LEVEL2_Y) / (HOSPITAL_H - LEVEL2_Y));
      }
      uv.needsUpdate = true;
    }
  }
  const eastUpperWallMesh = new THREE.Mesh(eastUpperGeo, hospitalWallMat);
  eastUpperWallMesh.position.set(-53.08, 9.0025, 20.04);
  eastUpperWallMesh.rotation.y = -Math.PI / 2;
  interiorGroup.add(eastUpperWallMesh);
  hospitalGroup.add(interiorGroup);
  const doorCasingMesh = createDoorCasingMesh(OPENING_W, OPENING_H, 0.14, CASING_DEPTH, darkGoldTrimMat);
  doorCasingMesh.name = "HospitalEastDoorCasing";
  doorCasingMesh.position.set(POCKET_X, 0, ENTRANCE_Z);
  doorCasingMesh.rotation.y = Math.PI;
  hospitalGroup.add(doorCasingMesh);
  const createPocketDoorLeaf = (isNorthLeaf) => {
    const leafGroup = new THREE.Group();
    const leafGeo = new THREE.BoxGeometry(leafThick, leafH, leafW);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const pz = lPos.getZ(i);
        const py = lPos.getY(i);
        const nx = lNorm.getX(i);
        const v = (py + leafH / 2) / leafH;
        if (nx > 0.5) {
          const normZ = (pz + leafW / 2) / leafW;
          const u = isNorthLeaf ? 1 - normZ * 0.5 : (1 - normZ) * 0.5;
          lUv.setXY(i, u, v);
        } else if (nx < -0.5) {
          const normZ = (pz + leafW / 2) / leafW;
          const u = isNorthLeaf ? normZ * 0.5 : 0.5 + normZ * 0.5;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      hospitalDoorMat,
      // +X face (street)
      hospitalDoorMat,
      // -X face (interior)
      darkGoldTrimMat,
      // +Y top edge
      darkGoldTrimMat,
      // -Y bottom edge
      sharedMaterials.casingWoodMat,
      // +Z stile
      sharedMaterials.casingWoodMat
      // -Z stile
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafGroup.add(leafMesh);
    return leafGroup;
  };
  const doorPivotL = new THREE.Group();
  doorPivotL.position.set(POCKET_X, leafH / 2, ENTRANCE_Z - leafW / 2);
  const doorMeshL = createPocketDoorLeaf(true);
  doorPivotL.add(doorMeshL);
  hospitalGroup.add(doorPivotL);
  const doorPivotR = new THREE.Group();
  doorPivotR.position.set(POCKET_X, leafH / 2, ENTRANCE_Z + leafW / 2);
  const doorMeshR = createPocketDoorLeaf(false);
  doorPivotR.add(doorMeshR);
  hospitalGroup.add(doorPivotR);
  const NORTH_DOOR_Y = 45e-4;
  const NORTH_DOOR_W = 5;
  const NORTH_DOOR_H = 4;
  const northLeafW = NORTH_DOOR_W / 2;
  const northLeafH = NORTH_DOOR_H;
  const NORTH_WEST_DOOR_X = -78.5;
  const NORTH_EAST_DOOR_X = -67.5;
  const NORTH_DOOR_CENTER_Z = 5.5;
  const createNorthPocketDoorLeaf = (isWestLeaf) => {
    const leafGroup = new THREE.Group();
    const leafGeo = new THREE.BoxGeometry(northLeafW, northLeafH, leafThick);
    const lPos = leafGeo.attributes.position;
    const lNorm = leafGeo.attributes.normal;
    const lUv = leafGeo.attributes.uv;
    if (lPos && lNorm && lUv) {
      for (let i = 0; i < lPos.count; i++) {
        const px = lPos.getX(i);
        const py = lPos.getY(i);
        const nz = lNorm.getZ(i);
        const normX = (px + northLeafW / 2) / northLeafW;
        const v = (py + northLeafH / 2) / northLeafH;
        if (nz < -0.5) {
          const u = isWestLeaf ? 1 - normX * 0.5 : (1 - normX) * 0.5;
          lUv.setXY(i, u, v);
        } else if (nz > 0.5) {
          const u = isWestLeaf ? normX * 0.5 : 0.5 + normX * 0.5;
          lUv.setXY(i, u, v);
        }
      }
      lUv.needsUpdate = true;
    }
    const leafMats = [
      sharedMaterials.casingWoodMat,
      // +X
      sharedMaterials.casingWoodMat,
      // -X
      darkGoldTrimMat,
      // +Y
      darkGoldTrimMat,
      // -Y
      hospitalDoorMat,
      // +Z (interior face)
      hospitalDoorMat
      // -Z (porch face)
    ];
    const leafMesh = new THREE.Mesh(leafGeo, leafMats);
    leafGroup.add(leafMesh);
    return leafGroup;
  };
  const buildNorthDoubleDoor = (doorX, label) => {
    const casing = createDoorCasingMesh(NORTH_DOOR_W, NORTH_DOOR_H, 0.14, CASING_DEPTH, darkGoldTrimMat);
    casing.name = `HospitalNorthDoorCasing_${label}`;
    casing.position.set(doorX, NORTH_DOOR_Y, NORTH_DOOR_CENTER_Z);
    casing.rotation.y = Math.PI / 2;
    hospitalGroup.add(casing);
    const pivotL = new THREE.Group();
    pivotL.position.set(doorX - northLeafW / 2, NORTH_DOOR_Y + northLeafH / 2, NORTH_DOOR_CENTER_Z);
    pivotL.add(createNorthPocketDoorLeaf(true));
    hospitalGroup.add(pivotL);
    const pivotR = new THREE.Group();
    pivotR.position.set(doorX + northLeafW / 2, NORTH_DOOR_Y + northLeafH / 2, NORTH_DOOR_CENTER_Z);
    pivotR.add(createNorthPocketDoorLeaf(false));
    hospitalGroup.add(pivotR);
    return { doorX, pivotL, pivotR };
  };
  const northDoorWest = buildNorthDoubleDoor(NORTH_WEST_DOOR_X, "West");
  const northDoorEast = buildNorthDoubleDoor(NORTH_EAST_DOOR_X, "East");
  const roofGeo = new THREE.PlaneGeometry(HOSPITAL_W, HOSPITAL_D);
  const roofMesh = new THREE.Mesh(roofGeo, sharedMaterials.roofDeckMat);
  roofMesh.rotation.x = -Math.PI / 2;
  roofMesh.position.set(HOSPITAL_CX, 12.02, HOSPITAL_CZ);
  hospitalGroup.add(roofMesh);
  const helipadGroup = new THREE.Group();
  helipadGroup.name = "HospitalHelipad";
  helipadGroup.position.set(HOSPITAL_CX, 0, HOSPITAL_CZ);
  const padRadius = 11;
  const padHeight = 0.1;
  const padCylinderGeo = new THREE.CylinderGeometry(padRadius, padRadius + 0.15, padHeight, 48);
  const tarmacMat = new THREE.MeshBasicMaterial({
    color: "#1e232a",
    fog: false
  });
  const steelRimMat = new THREE.MeshBasicMaterial({
    color: "#334155",
    fog: false
  });
  const padMesh = new THREE.Mesh(padCylinderGeo, [
    steelRimMat,
    tarmacMat,
    tarmacMat
  ]);
  padMesh.name = "HelipadDeckPlatform";
  padMesh.position.y = 12.02 + padHeight / 2;
  helipadGroup.add(padMesh);
  const MARKING_Y = 12.122;
  const roadGoldMat = new THREE.MeshBasicMaterial({
    color: "#eab308",
    side: THREE.FrontSide,
    fog: false
  });
  const roofBlackMat = new THREE.MeshBasicMaterial({
    color: "#18181b",
    side: THREE.FrontSide,
    fog: false
  });
  const yellowRingGeo = new THREE.RingGeometry(9.2, 10, 48);
  const yellowRing = new THREE.Mesh(yellowRingGeo, roadGoldMat);
  yellowRing.name = "HelipadTouchdownRing";
  yellowRing.rotation.x = -Math.PI / 2;
  yellowRing.position.y = MARKING_Y;
  helipadGroup.add(yellowRing);
  const CROSS_SPAN = 14;
  const CROSS_ARM_W = 5.2;
  const crossV = new THREE.Mesh(new THREE.PlaneGeometry(CROSS_ARM_W, CROSS_SPAN), roadGoldMat);
  crossV.name = "HelipadCross_Vertical";
  crossV.rotation.x = -Math.PI / 2;
  crossV.position.y = MARKING_Y + 2e-3;
  helipadGroup.add(crossV);
  const crossH = new THREE.Mesh(new THREE.PlaneGeometry(CROSS_SPAN, CROSS_ARM_W), roadGoldMat);
  crossH.name = "HelipadCross_Horizontal";
  crossH.rotation.x = -Math.PI / 2;
  crossH.position.y = MARKING_Y + 2e-3;
  helipadGroup.add(crossH);
  const H_STROKE = 0.6;
  const H_HEIGHT = 3.8;
  const H_TOTAL_W = 2.8;
  const H_LEG_CENTER_X = (H_TOTAL_W - H_STROKE) / 2;
  const H_CROSS_W = H_TOTAL_W - 2 * H_STROKE;
  const leftLeg = new THREE.Mesh(new THREE.PlaneGeometry(H_STROKE, H_HEIGHT), roofBlackMat);
  leftLeg.name = "HelipadLetterH_LeftLeg";
  leftLeg.rotation.x = -Math.PI / 2;
  leftLeg.position.set(-H_LEG_CENTER_X, MARKING_Y + 4e-3, 0);
  helipadGroup.add(leftLeg);
  const rightLeg = new THREE.Mesh(new THREE.PlaneGeometry(H_STROKE, H_HEIGHT), roofBlackMat);
  rightLeg.name = "HelipadLetterH_RightLeg";
  rightLeg.rotation.x = -Math.PI / 2;
  rightLeg.position.set(H_LEG_CENTER_X, MARKING_Y + 4e-3, 0);
  helipadGroup.add(rightLeg);
  const crossBar = new THREE.Mesh(new THREE.PlaneGeometry(H_CROSS_W, H_STROKE), roofBlackMat);
  crossBar.name = "HelipadLetterH_Crossbar";
  crossBar.rotation.x = -Math.PI / 2;
  crossBar.position.set(0, MARKING_Y + 4e-3, 0);
  helipadGroup.add(crossBar);
  const numLights = 16;
  const lightRadius = 10.6;
  const lightBaseGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.06, 8);
  const lightBaseMat = new THREE.MeshBasicMaterial({ color: "#1e293b", fog: false });
  const greenLensGeo = new THREE.SphereGeometry(0.045, 8, 8);
  const greenLensMat = new THREE.MeshBasicMaterial({ color: "#22c55e", fog: false });
  const lightBasesMesh = new THREE.InstancedMesh(lightBaseGeo, lightBaseMat, numLights);
  lightBasesMesh.name = "HelipadLightBases";
  const lightLensesMesh = new THREE.InstancedMesh(greenLensGeo, greenLensMat, numLights);
  lightLensesMesh.name = "HelipadLightLenses";
  const dummy = new THREE.Object3D();
  for (let i = 0; i < numLights; i++) {
    const angle = i / numLights * Math.PI * 2;
    const lx = Math.cos(angle) * lightRadius;
    const lz = Math.sin(angle) * lightRadius;
    dummy.position.set(lx, 12.15, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    lightBasesMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.set(lx, 12.19, lz);
    dummy.updateMatrix();
    lightLensesMesh.setMatrixAt(i, dummy.matrix);
  }
  lightBasesMesh.instanceMatrix.needsUpdate = true;
  lightLensesMesh.instanceMatrix.needsUpdate = true;
  helipadGroup.add(lightBasesMesh);
  helipadGroup.add(lightLensesMesh);
  hospitalGroup.add(helipadGroup);
  let isDoorOpen = false;
  let targetSlideOffset = 0;
  let doorOpenTimer = 0;
  let isNorthWestDoorOpen = false;
  let northWestDoorTimer = 0;
  let isNorthEastDoorOpen = false;
  let northEastDoorTimer = 0;
  const isPlayerInside = (pos) => {
    const inX = pos.x >= HOSPITAL_X_MIN && pos.x <= HOSPITAL_X_MAX;
    if (!inX || pos.y >= 12) return false;
    if (pos.y >= 5.5) {
      return pos.z >= HOSPITAL_Z_NORTH && pos.z <= HOSPITAL_Z_SOUTH;
    }
    return pos.z >= 5.5 && pos.z <= HOSPITAL_Z_SOUTH;
  };
  const update = (delta, playerPos) => {
    const playerInside = isPlayerInside(playerPos);
    const onFrontFloor = playerPos.y >= 0.5 && playerPos.y <= 4.5;
    const inApproach = onFrontFloor && Math.abs(playerPos.x - -53.04) <= 2.5 && Math.abs(playerPos.z - 30) <= 2.2;
    const inThreshold = onFrontFloor && Math.abs(playerPos.x - -53.04) <= 1.2 && Math.abs(playerPos.z - 30) <= 2;
    if (inApproach || inThreshold) {
      if (!isDoorOpen) {
        isDoorOpen = true;
      }
      doorOpenTimer = 2;
    } else if (isDoorOpen) {
      doorOpenTimer -= delta;
      if (doorOpenTimer <= 0) {
        isDoorOpen = false;
        doorOpenTimer = 0;
      }
    }
    targetSlideOffset = isDoorOpen ? leafW + 0.1 : 0;
    doorPivotL.position.z = THREE.MathUtils.lerp(doorPivotL.position.z, ENTRANCE_Z - leafW / 2 - targetSlideOffset, 0.1);
    doorPivotR.position.z = THREE.MathUtils.lerp(doorPivotR.position.z, ENTRANCE_Z + leafW / 2 + targetSlideOffset, 0.1);
    const onNorthFloor = playerPos.y >= 0.5 && playerPos.y <= 4.5;
    const nearNorthZ = Math.abs(playerPos.z - NORTH_DOOR_CENTER_Z) <= 2.5;
    const inNorthWest = onNorthFloor && nearNorthZ && Math.abs(playerPos.x - NORTH_WEST_DOOR_X) <= 2.7;
    const inNorthEast = onNorthFloor && nearNorthZ && Math.abs(playerPos.x - NORTH_EAST_DOOR_X) <= 2.7;
    if (inNorthWest) {
      isNorthWestDoorOpen = true;
      northWestDoorTimer = 2;
    } else if (isNorthWestDoorOpen) {
      northWestDoorTimer -= delta;
      if (northWestDoorTimer <= 0) {
        isNorthWestDoorOpen = false;
        northWestDoorTimer = 0;
      }
    }
    if (inNorthEast) {
      isNorthEastDoorOpen = true;
      northEastDoorTimer = 2;
    } else if (isNorthEastDoorOpen) {
      northEastDoorTimer -= delta;
      if (northEastDoorTimer <= 0) {
        isNorthEastDoorOpen = false;
        northEastDoorTimer = 0;
      }
    }
    const offsetW = isNorthWestDoorOpen ? northLeafW + 0.1 : 0;
    northDoorWest.pivotL.position.x = THREE.MathUtils.lerp(northDoorWest.pivotL.position.x, NORTH_WEST_DOOR_X - northLeafW / 2 - offsetW, 0.12);
    northDoorWest.pivotR.position.x = THREE.MathUtils.lerp(northDoorWest.pivotR.position.x, NORTH_WEST_DOOR_X + northLeafW / 2 + offsetW, 0.12);
    const offsetE = isNorthEastDoorOpen ? northLeafW + 0.1 : 0;
    northDoorEast.pivotL.position.x = THREE.MathUtils.lerp(northDoorEast.pivotL.position.x, NORTH_EAST_DOOR_X - northLeafW / 2 - offsetE, 0.12);
    northDoorEast.pivotR.position.x = THREE.MathUtils.lerp(northDoorEast.pivotR.position.x, NORTH_EAST_DOOR_X + northLeafW / 2 + offsetE, 0.12);
    const isFrontPhysicallyOpen = isDoorOpen || Math.abs(doorPivotL.position.z - (ENTRANCE_Z - leafW / 2)) > 0.02;
    const isNorthWestPhysicallyOpen = isNorthWestDoorOpen || Math.abs(northDoorWest.pivotL.position.x - (NORTH_WEST_DOOR_X - northLeafW / 2)) > 0.02;
    const isNorthEastPhysicallyOpen = isNorthEastDoorOpen || Math.abs(northDoorEast.pivotL.position.x - (NORTH_EAST_DOOR_X - northLeafW / 2)) > 0.02;
    const shouldBeActive = playerInside || isFrontPhysicallyOpen || isNorthWestPhysicallyOpen || isNorthEastPhysicallyOpen;
    if (interiorGroup.visible !== shouldBeActive) {
      interiorGroup.visible = shouldBeActive;
    }
  };
  const surface = (pos, feet, playerRadius = 0.35) => {
    const x = pos.x;
    const z = pos.z;
    if (x < HOSPITAL_X_MIN - 0.5 || x > HOSPITAL_X_MAX + 0.5 || z < HOSPITAL_Z_NORTH - 0.5 || z > HOSPITAL_Z_SOUTH + 0.5) {
      return null;
    }
    if (feet >= 11.5) return null;
    const inStairsX = x >= STAIR_X_START - 0.25 && x <= STAIR_X_END + 0.25;
    const inStairsZ = z >= HOLE_Z_NORTH && z <= HOLE_Z_SOUTH;
    if (inStairsX && inStairsZ) {
      let stairSurf;
      if (x <= STAIR_X_START) {
        stairSurf = FLOOR_Y;
      } else if (x >= STAIR_X_END) {
        stairSurf = LEVEL2_Y;
      } else if (x >= LANDING_X_START && x <= LANDING_X_END) {
        stairSurf = LANDING_Y;
      } else if (x < LANDING_X_START) {
        const stepIdx = Math.min(FLIGHT1_STEPS - 1, Math.floor((x - STAIR_X_START) / STEP_RUN));
        stairSurf = FLOOR_Y + (stepIdx + 1) * STEP_RISE;
      } else {
        const stepIdx = Math.min(FLIGHT2_STEPS - 1, Math.floor((x - LANDING_X_END) / STEP_RUN));
        stairSurf = LANDING_Y + (stepIdx + 1) * STEP_RISE;
      }
      if (Math.abs(feet - stairSurf) <= 0.85 || feet >= stairSurf - 0.3 && feet <= stairSurf + 0.5) {
        return stairSurf;
      }
    }
    if (x >= HOSPITAL_X_MIN + playerRadius && x <= HOSPITAL_X_MAX - playerRadius && z >= HOSPITAL_Z_NORTH + playerRadius && z <= HOSPITAL_Z_SOUTH - playerRadius) {
      const inStairHole = x >= HOLE_X_MIN && x <= HOLE_X_MAX && z >= HOLE_Z_NORTH && z <= HOLE_Z_SOUTH;
      if (!inStairHole && Math.abs(feet - LEVEL2_Y) < 1.2) {
        return LEVEL2_Y;
      }
    }
    if (feet > FLOOR_Y && feet < 1 && z >= 5.5) {
      return FLOOR_Y;
    }
    return null;
  };
  const checkCollision = (candidatePos, curPos, playerRadius) => {
    const x = candidatePos.x;
    const z = candidatePos.z;
    const feet = Math.min(candidatePos.y, curPos.y) - 2;
    if (feet >= 11.8) return false;
    const inX = x >= HOSPITAL_X_MIN - playerRadius && x <= HOSPITAL_X_MAX + playerRadius;
    if (inX) {
      if (candidatePos.x < HOSPITAL_X_MIN + playerRadius) return true;
      if (candidatePos.z > HOSPITAL_Z_SOUTH - playerRadius) return true;
      const onStairsCur = curPos.z >= HOLE_Z_NORTH && curPos.x >= HOLE_X_MIN && curPos.x <= HOLE_X_MAX;
      if (feet >= 5.5) {
        if (candidatePos.z < HOSPITAL_Z_NORTH + playerRadius) return true;
        const crossingEast2 = curPos.x <= -53 && candidatePos.x > -53 - playerRadius || curPos.x >= -53 && candidatePos.x < -53 + playerRadius;
        if (crossingEast2) return true;
        if (onStairsCur) {
          if (candidatePos.z < HOLE_Z_NORTH + playerRadius) return true;
        } else {
          if (candidatePos.x >= HOLE_X_MIN - playerRadius && candidatePos.x <= HOLE_X_MAX + playerRadius) {
            if (curPos.z <= HOLE_Z_NORTH && candidatePos.z > HOLE_Z_NORTH - playerRadius) return true;
          }
          if (candidatePos.z >= HOLE_Z_NORTH - playerRadius && candidatePos.z <= HOLE_Z_SOUTH + playerRadius) {
            if (curPos.x <= HOLE_X_MIN && candidatePos.x > HOLE_X_MIN - playerRadius) return true;
          }
        }
      } else {
        const crossingNorthFromInside = curPos.z >= NORTH_DOOR_CENTER_Z && candidatePos.z < NORTH_DOOR_CENTER_Z + playerRadius;
        const crossingNorthFromAlley = curPos.z < NORTH_DOOR_CENTER_Z && candidatePos.z > NORTH_DOOR_CENTER_Z - playerRadius;
        if (crossingNorthFromInside || crossingNorthFromAlley) {
          const inWestDoor = candidatePos.x >= NORTH_WEST_DOOR_X - northLeafW + playerRadius && candidatePos.x <= NORTH_WEST_DOOR_X + northLeafW - playerRadius;
          const inEastDoor = candidatePos.x >= NORTH_EAST_DOOR_X - northLeafW + playerRadius && candidatePos.x <= NORTH_EAST_DOOR_X + northLeafW - playerRadius;
          const canPassNorth = isNorthWestDoorOpen && inWestDoor || isNorthEastDoorOpen && inEastDoor;
          if (!canPassNorth) return true;
        }
        const crossingEast = curPos.x <= -53 && candidatePos.x > -53 - playerRadius || curPos.x >= -53 && candidatePos.x < -53 + playerRadius;
        if (crossingEast) {
          const inDoor = z >= ENTRANCE_Z - leafW && z <= ENTRANCE_Z + leafW;
          const canPass = isDoorOpen && inDoor;
          if (!canPass) return true;
        }
        if (onStairsCur) {
          if (candidatePos.z < HOLE_Z_NORTH + playerRadius) return true;
        } else if (candidatePos.x >= HOLE_X_MIN - playerRadius && candidatePos.x <= HOLE_X_MAX + playerRadius) {
          if (curPos.z < HOLE_Z_NORTH && candidatePos.z >= HOLE_Z_NORTH - playerRadius) return true;
        }
      }
    }
    return false;
  };
  return {
    group: hospitalGroup,
    interiorGroup,
    update,
    checkCollision,
    surface,
    isPlayerInside,
    get isDoorOpen() {
      return isDoorOpen;
    },
    get isNorthDoorOpen() {
      return isNorthWestDoorOpen || isNorthEastDoorOpen;
    },
    dispose: () => {
      unregisterHospitalWall();
      hospitalDoorTex.dispose();
      hospitalCeilTex.dispose();
      hospitalWallTex.dispose();
      floorTex.dispose();
      hospitalFloorMat.dispose();
    }
  };
}
