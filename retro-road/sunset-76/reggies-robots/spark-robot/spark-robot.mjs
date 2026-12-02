function helpers(THREE){
let cachedDarkGoldTrimTex=null;
function createDarkGoldTrimCanvasTexture() {
    if (cachedDarkGoldTrimTex)
        return cachedDarkGoldTrimTex;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, 512, 0);
        grad.addColorStop(0.00, "#24180c");
        grad.addColorStop(0.12, "#3d2812");
        grad.addColorStop(0.28, "#5e401b");
        grad.addColorStop(0.44, "#855b24");
        grad.addColorStop(0.50, "#b88232");
        grad.addColorStop(0.56, "#855b24");
        grad.addColorStop(0.72, "#5e401b");
        grad.addColorStop(0.88, "#3d2812");
        grad.addColorStop(1.00, "#24180c");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 512);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    cachedDarkGoldTrimTex = tex;
    return tex;
}

function createCenteredRingGeometry(radius, tube, radialSegments = 16, tubularSegments = 32) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    for (let j = 0; j <= radialSegments; j++) {
        const vAng = (j / radialSegments) * Math.PI * 2;
        // Cross section: vAng = Math.PI / 2 is the top crown (+Z in local coords before rotation)
        // Map U so U = 0.50 at vAng = Math.PI / 2 (crown of tube):
        // Math.cos(vAng) is 0 at crown, 1 at outer edge, -1 at inner edge
        // uCoord = 0.5 + 0.5 * Math.cos(vAng):
        // at crown (vAng = Math.PI/2): U = 0.50! (Peak gold shine centered on the crown!)
        // at outer edge (vAng = 0): U = 1.00 (dark edge)
        // at inner edge (vAng = Math.PI): U = 0.00 (dark edge)
        const uCoord = 0.5 + 0.5 * Math.cos(vAng);
        for (let i = 0; i <= tubularSegments; i++) {
            const uAng = (i / tubularSegments) * Math.PI * 2;
            const x = (radius + tube * Math.cos(vAng)) * Math.cos(uAng);
            const y = (radius + tube * Math.cos(vAng)) * Math.sin(uAng);
            const z = tube * Math.sin(vAng);
            positions.push(x, y, z);
            const nx = Math.cos(vAng) * Math.cos(uAng);
            const ny = Math.cos(vAng) * Math.sin(uAng);
            const nz = Math.sin(vAng);
            normals.push(nx, ny, nz);
            const vCoord = (i / tubularSegments) * 4.0;
            uvs.push(uCoord, vCoord);
        }
    }
    for (let j = 1; j <= radialSegments; j++) {
        for (let i = 1; i <= tubularSegments; i++) {
            const a = (tubularSegments + 1) * j + i - 1;
            const b = (tubularSegments + 1) * (j - 1) + i - 1;
            const c = (tubularSegments + 1) * (j - 1) + i;
            const d = (tubularSegments + 1) * j + i;
            indices.push(a, b, d);
            indices.push(b, c, d);
        }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
}

function createHorizontalBeltGeometry(widthX, heightY, depthZ, revealThickness = 0.010, includeBottom = true) {
    const hw = widthX / 2;
    const hd = depthZ / 2;
    const ihw = hw - revealThickness;
    const ihd = hd - revealThickness;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const addQuad = (p0, p1, p2, p3, norm, uv0, uv1, uv2, uv3) => {
        const base = positions.length / 3;
        positions.push(...p0, ...p1, ...p2, ...p3);
        normals.push(...norm, ...norm, ...norm, ...norm);
        uvs.push(...uv0, ...uv1, ...uv2, ...uv3);
        indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };
    const vScaleX = widthX / 2.0;
    const vScaleZ = depthZ / 2.0;
    // 1. South Face (+Z, normal [0, 0, 1]): Y from 0 to heightY, U=0.50 centered horizontally!
    addQuad([-hw, 0, hd], [hw, 0, hd], [hw, heightY, hd], [-hw, heightY, hd], [0, 0, 1], [0.0, 0.0], [0.0, vScaleX], [1.0, vScaleX], [1.0, 0.0]);
    // 2. North Face (-Z, normal [0, 0, -1])
    addQuad([hw, 0, -hd], [-hw, 0, -hd], [-hw, heightY, -hd], [hw, heightY, -hd], [0, 0, -1], [0.0, vScaleX], [0.0, 0.0], [1.0, 0.0], [1.0, vScaleX]);
    // 3. West Face (-X, normal [-1, 0, 0])
    addQuad([-hw, 0, -hd], [-hw, 0, hd], [-hw, heightY, hd], [-hw, heightY, -hd], [-1, 0, 0], [0.0, 0.0], [0.0, vScaleZ], [1.0, vScaleZ], [1.0, 0.0]);
    // 4. East Face (+X, normal [1, 0, 0])
    addQuad([hw, 0, hd], [hw, 0, -hd], [hw, heightY, -hd], [hw, heightY, hd], [1, 0, 0], [0.0, vScaleZ], [0.0, 0.0], [1.0, 0.0], [1.0, vScaleZ]);
    // 5. TOP STEP REVEAL SHOULDER (At Y = heightY, facing +Y, normal [0, 1, 0])
    // 45-degree mitered trapezoids around the perimeter so the bright gold streak
    // (U = 0.50) flows CONTINUOUSLY AROUND THE OUTER REVEAL on all 4 sides!
    // South Top Reveal (+Z trapezoid)
    addQuad([-hw, heightY, hd], [hw, heightY, hd], [ihw, heightY, ihd], [-ihw, heightY, ihd], [0, 1, 0], [1.0, 0.0], [1.0, vScaleX], [0.0, vScaleX], [0.0, 0.0]);
    // North Top Reveal (-Z trapezoid)
    addQuad([hw, heightY, -hd], [-hw, heightY, -hd], [-ihw, heightY, -ihd], [ihw, heightY, -ihd], [0, 1, 0], [1.0, vScaleX], [1.0, 0.0], [0.0, 0.0], [0.0, vScaleX]);
    // West Top Reveal (-X trapezoid)
    addQuad([-hw, heightY, -hd], [-hw, heightY, hd], [-ihw, heightY, ihd], [-ihw, heightY, -ihd], [0, 1, 0], [1.0, 0.0], [1.0, vScaleZ], [0.0, vScaleZ], [0.0, 0.0]);
    // East Top Reveal (+X trapezoid)
    addQuad([hw, heightY, hd], [hw, heightY, -hd], [ihw, heightY, -ihd], [ihw, heightY, ihd], [0, 1, 0], [1.0, vScaleZ], [1.0, 0.0], [0.0, 0.0], [0.0, vScaleZ]);
    // 6. Bottom Face (-Y)
    if (includeBottom) {
        addQuad([-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd], [0, -1, 0], [0.0, 0.0], [0.0, vScaleX], [1.0, vScaleX], [1.0, 0.0]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
}

function applyGoldLusterUVs(g){return g;}
function createFourLineRingGeometry(...a){return createCenteredRingGeometry(...a);}
function createPedestalPadGeometry(r,h,n){return new THREE.CylinderGeometry(r,r,h,n);}
function createLatheTurnedPedestalRimGeometry(a,b,h){return new THREE.CylinderGeometry(b,a,h,64).translate(0,h/2,0);}
function createSparkSpriteTexture(){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'white');g.addColorStop(.25,'#fff7aa');g.addColorStop(1,'rgba(255,200,0,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c);}
const SHARED_TEXTURE_URLS={LONG_PEBBLED_BLACK_LEATHER:new URL('./robot-leather.jpg',import.meta.url).href};
return {createDarkGoldTrimCanvasTexture,createCenteredRingGeometry,createHorizontalBeltGeometry,createPedestalPadGeometry,createLatheTurnedPedestalRimGeometry,applyGoldLusterUVs,createFourLineRingGeometry,createSparkSpriteTexture,SHARED_TEXTURE_URLS};}

export function createSparkRobot(THREE, options = {}) {
const {Group,TextureLoader,ClampToEdgeWrapping,SRGBColorSpace,MeshBasicMaterial,DoubleSide,AdditiveBlending,Mesh,BoxGeometry,CylinderGeometry,TorusGeometry,SphereGeometry,Shape,Path,ExtrudeGeometry,ShapeGeometry,ConeGeometry,BufferGeometry,BufferAttribute,PointsMaterial,NormalBlending,Points,Vector3,Color}=THREE;
const {createDarkGoldTrimCanvasTexture,createCenteredRingGeometry,createHorizontalBeltGeometry,createPedestalPadGeometry,createLatheTurnedPedestalRimGeometry,applyGoldLusterUVs,createFourLineRingGeometry,createSparkSpriteTexture,SHARED_TEXTURE_URLS}=helpers(THREE);
  const root = new Group;
  root.name = "Animated_Sparking_Robot";
  const loader = new TextureLoader;
  loader.crossOrigin = "anonymous";
  const goldTex = createDarkGoldTrimCanvasTexture();
  const pebbleTex = loader.load(SHARED_TEXTURE_URLS.LONG_PEBBLED_BLACK_LEATHER);
  pebbleTex.wrapS = ClampToEdgeWrapping;
  pebbleTex.wrapT = ClampToEdgeWrapping;
  pebbleTex.repeat.set(1, 1);
  pebbleTex.colorSpace = SRGBColorSpace;
  const armorMat = new MeshBasicMaterial({
    map: pebbleTex,
    side: DoubleSide,
    fog: false
  });
  const goldMat = new MeshBasicMaterial({
    map: goldTex,
    side: DoubleSide,
    fog: false
  });
  const eyeGlowMat = new MeshBasicMaterial({
    color: "#38bdf8",
    fog: false
  });
  const reactorMat = new MeshBasicMaterial({
    color: "#fde047",
    fog: false
  });
  const weldTipMat = new MeshBasicMaterial({
    color: "#fef08a",
    fog: false
  });
  const arcMat = new MeshBasicMaterial({
    color: "#e0f2fe",
    transparent: true,
    opacity: 0,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const geometries = [];
  const trackGeo = (g) => {
    geometries.push(g);
    return g;
  };
  const plinthR = 0.458;
  const plinthH = 0.029;
  const padThick = 0.006;
  const padTopY = options.pedestal===false?0:plinthH + padThick;
  const padTrim = new Mesh(trackGeo(createLatheTurnedPedestalRimGeometry(plinthR - 0.016, plinthR + 0.012, plinthH, 0.006, 0.016, 64)), goldMat);
  if(options.pedestal!==false)root.add(padTrim);
  const padMesh = new Mesh(trackGeo(createPedestalPadGeometry(plinthR - 0.01, padThick, 48)), armorMat);
  padMesh.position.y = plinthH + padThick / 2;
  if(options.pedestal!==false)root.add(padMesh);
  const bodyRoot = new Group;
  bodyRoot.position.y = padTopY;
  root.add(bodyRoot);
  const legRigs = [];
  let walking=false;
  [-1, 1].forEach((side) => {
    const hipX = side * 0.145;
    const footGroup = new Group;
    footGroup.position.set(hipX, 0, 0.02);
    bodyRoot.add(footGroup);
    const footSole = new Mesh(trackGeo(new BoxGeometry(0.114, 0.034, 0.194)), armorMat);
    footSole.position.set(0, 0.034, 0);
    footGroup.add(footSole);
    const footGlowSole = new Mesh(trackGeo(new BoxGeometry(0.122, 0.018, 0.202)), eyeGlowMat);
    footGlowSole.position.set(0, 0.009, 0);
    footGroup.add(footGlowSole);
    const ankleJoint = new Mesh(trackGeo(applyGoldLusterUVs(new CylinderGeometry(0.036, 0.036, 0.09, 14))), goldMat);
    ankleJoint.rotation.z = Math.PI / 2;
    ankleJoint.position.set(0, 0.055, -0.02);
    footGroup.add(ankleJoint);
    const shin = new Mesh(trackGeo(new CylinderGeometry(0.044, 0.052, 0.23, 14)), armorMat);
    shin.position.set(hipX, 0.17, -0.01);
    bodyRoot.add(shin);
    const knee = new Group;
    knee.position.set(hipX, 0.29, 0.005);
    const kneeDrum = new Mesh(trackGeo(applyGoldLusterUVs(new CylinderGeometry(0.046, 0.046, 0.104, 18))), goldMat);
    kneeDrum.rotation.z = Math.PI / 2;
    knee.add(kneeDrum);
    [-1, 1].forEach((capSide) => {
      const kneeOuterRing = new Mesh(trackGeo(createCenteredRingGeometry(0.046, 0.008, 12, 28)), goldMat);
      kneeOuterRing.rotation.y = capSide * Math.PI / 2;
      kneeOuterRing.position.x = capSide * 0.052;
      knee.add(kneeOuterRing);
      const kneeGlowRing = new Mesh(trackGeo(new TorusGeometry(0.034, 0.0045, 10, 28)), eyeGlowMat);
      kneeGlowRing.rotation.y = capSide * Math.PI / 2;
      kneeGlowRing.position.x = capSide * 0.0535;
      knee.add(kneeGlowRing);
      const kneeInnerRing = new Mesh(trackGeo(createCenteredRingGeometry(0.023, 0.0055, 12, 24)), goldMat);
      kneeInnerRing.rotation.y = capSide * Math.PI / 2;
      kneeInnerRing.position.x = capSide * 0.054;
      knee.add(kneeInnerRing);
      const kneeGlowCap = new Mesh(trackGeo(new CylinderGeometry(0.015, 0.015, 0.006, 20)), eyeGlowMat);
      kneeGlowCap.rotation.z = Math.PI / 2;
      kneeGlowCap.position.x = capSide * 0.0545;
      knee.add(kneeGlowCap);
    });
    bodyRoot.add(knee);
    const thigh = new Mesh(trackGeo(new CylinderGeometry(0.052, 0.044, 0.21, 14)), armorMat);
    thigh.position.set(hipX, 0.4, 0);
    bodyRoot.add(thigh);
    const hipSocket = new Mesh(trackGeo(applyGoldLusterUVs(new SphereGeometry(0.056, 14, 12))), goldMat);
    hipSocket.position.set(hipX, 0.485, 0);
    bodyRoot.add(hipSocket);
    const hip = new Group;
    hip.position.set(hipX, 0.5, 0);
    bodyRoot.add(hip);
    const legPivot=new Group;legPivot.position.set(hipX,.5,0);bodyRoot.add(legPivot);bodyRoot.updateMatrixWorld(true);
    for(const part of [footGroup,shin,knee,thigh,hipSocket])legPivot.attach(part);
    legRigs.push({pivot:legPivot,side});
  });
  const pelvis = new Mesh(trackGeo(new BoxGeometry(0.42, 0.12, 0.29)), armorMat);
  pelvis.position.set(0, 0.525, -0.02);
  bodyRoot.add(pelvis);
  const hipGoldTrim = new Mesh(trackGeo(createHorizontalBeltGeometry(0.426, 0.024, 0.296, 0.008, true)), goldMat);
  hipGoldTrim.position.set(0, 0.464, -0.02);
  bodyRoot.add(hipGoldTrim);
  const waistGoldTrim = new Mesh(trackGeo(createHorizontalBeltGeometry(0.426, 0.024, 0.296, 0.008, true)), goldMat);
  waistGoldTrim.position.set(0, 0.562, -0.02);
  bodyRoot.add(waistGoldTrim);
  const waistBelt = new Mesh(trackGeo(new CylinderGeometry(0.142, 0.142, 0.095, 28)), eyeGlowMat);
  waistBelt.scale.set(1.18, 1, 0.8);
  waistBelt.position.set(0, 0.616, -0.015);
  bodyRoot.add(waistBelt);
  const torsoPivot = new Group;
  torsoPivot.position.set(0, 0.64, 0);
  bodyRoot.add(torsoPivot);
  const chestBox = new Mesh(trackGeo(new BoxGeometry(0.428, 0.34, 0.296)), armorMat);
  chestBox.position.set(0, 0.178, -0.015);
  torsoPivot.add(chestBox);
  const shirtHemGoldTrim = new Mesh(trackGeo(createHorizontalBeltGeometry(0.44, 0.026, 0.308, 0.008, true)), goldMat);
  shirtHemGoldTrim.position.set(0, 0.008, -0.015);
  torsoPivot.add(shirtHemGoldTrim);
  const chestTrim = new Mesh(trackGeo(createHorizontalBeltGeometry(0.44, 0.038, 0.308, 0.008, true)), goldMat);
  chestTrim.position.set(0, 0.312, -0.015);
  torsoPivot.add(chestTrim);
  const reactorRing = new Mesh(trackGeo(createCenteredRingGeometry(0.074, 0.011, 12, 32)), goldMat);
  reactorRing.position.set(0, 0.185, 0.138);
  torsoPivot.add(reactorRing);
  const reactorCore = new Mesh(trackGeo(new SphereGeometry(0.056, 18, 14)), reactorMat);
  reactorCore.scale.set(1, 1, 0.3);
  reactorCore.position.set(0, 0.185, 0.134);
  torsoPivot.add(reactorCore);
  const rShape = new Shape;
  rShape.moveTo(-0.022, -0.032);
  rShape.lineTo(-0.012, -0.032);
  rShape.lineTo(-0.012, -0.004);
  rShape.lineTo(-0.002, -0.004);
  rShape.lineTo(0.012, -0.032);
  rShape.lineTo(0.024, -0.032);
  rShape.lineTo(0.009, -0.001);
  rShape.quadraticCurveTo(0.023, 0.005, 0.022, 0.019);
  rShape.quadraticCurveTo(0.021, 0.032, 0.006, 0.032);
  rShape.lineTo(-0.022, 0.032);
  rShape.closePath();
  const rHole = new Path;
  rHole.moveTo(-0.012, 0.005);
  rHole.lineTo(-0.012, 0.022);
  rHole.lineTo(0.004, 0.022);
  rHole.quadraticCurveTo(0.012, 0.022, 0.012, 0.014);
  rHole.quadraticCurveTo(0.012, 0.005, 0.004, 0.005);
  rHole.closePath();
  rShape.holes.push(rHole);
  const rLogoGeo = trackGeo(new ExtrudeGeometry(rShape, {
    depth: 0.003,
    bevelEnabled: true,
    bevelThickness: 0.0006,
    bevelSize: 0.0006,
    bevelSegments: 2
  }));
  rLogoGeo.center();
  const rLogoMesh = new Mesh(rLogoGeo, eyeGlowMat);
  rLogoMesh.position.set(0, 0.185, 0.155);
  torsoPivot.add(rLogoMesh);
  const backpack = new Mesh(trackGeo(new BoxGeometry(0.27, 0.23, 0.1)), armorMat);
  backpack.position.set(0, 0.185, -0.208);
  torsoPivot.add(backpack);
  const backTurbine = new Group;
  backTurbine.position.set(0, 0.185, -0.263);
  const turbineRing = new Mesh(trackGeo(createCenteredRingGeometry(0.082, 0.01, 10, 28)), goldMat);
  backTurbine.add(turbineRing);
  for (let b = 0;b < 4; b++) {
    const blade = new Mesh(trackGeo(applyGoldLusterUVs(new BoxGeometry(0.145, 0.018, 0.008))), goldMat);
    blade.rotation.z = b * Math.PI / 4;
    backTurbine.add(blade);
  }
  torsoPivot.add(backTurbine);
  const headPivot = new Group;
  headPivot.position.set(0, 0.365, -0.01);
  torsoPivot.add(headPivot);
  const neck = new Mesh(trackGeo(applyGoldLusterUVs(new CylinderGeometry(0.062, 0.072, 0.06, 14))), goldMat);
  neck.position.set(0, 0.02, 0);
  headPivot.add(neck);
  const headBox = new Mesh(trackGeo(new BoxGeometry(0.32, 0.23, 0.25)), armorMat);
  headBox.position.set(0, 0.155, 0.01);
  headPivot.add(headBox);
  const headBand = new Mesh(trackGeo(createHorizontalBeltGeometry(0.332, 0.026, 0.262, 0.008, true)), goldMat);
  headBand.position.set(0, 0.244, 0.01);
  headPivot.add(headBand);
  [-1, 1].forEach((side) => {
    const ear = new Mesh(trackGeo(applyGoldLusterUVs(new CylinderGeometry(0.052, 0.052, 0.036, 20))), goldMat);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(side * 0.178, 0.155, 0.01);
    headPivot.add(ear);
    const earGlowBand = new Mesh(trackGeo(new CylinderGeometry(0.0532, 0.0532, 0.012, 24, 1, true)), eyeGlowMat);
    earGlowBand.rotation.z = Math.PI / 2;
    earGlowBand.position.set(side * 0.178, 0.155, 0.01);
    headPivot.add(earGlowBand);
  });
  const leftEye = new Mesh(trackGeo(new BoxGeometry(0.052, 0.042, 0.008)), eyeGlowMat);
  leftEye.position.set(-0.06, 0.168, 0.137);
  headPivot.add(leftEye);
  const rightEye = new Mesh(trackGeo(new BoxGeometry(0.052, 0.042, 0.008)), eyeGlowMat);
  rightEye.position.set(0.06, 0.168, 0.137);
  headPivot.add(rightEye);
  const mouthShape = new Shape;
  mouthShape.moveTo(-0.062, 0.016);
  mouthShape.lineTo(0.062, 0.016);
  mouthShape.quadraticCurveTo(0.055, -0.032, 0, -0.032);
  mouthShape.quadraticCurveTo(-0.055, -0.032, -0.062, 0.016);
  mouthShape.closePath();
  const mouthMesh = new Mesh(trackGeo(new ShapeGeometry(mouthShape, 20)), eyeGlowMat);
  mouthMesh.position.set(0, 0.098, 0.138);
  headPivot.add(mouthMesh);
  const antennae = [];
  [-1, 1].forEach((side) => {
    const antPivot = new Group;
    antPivot.position.set(side * 0.108, 0.27, -0.01);
    const stalk = new Mesh(trackGeo(applyGoldLusterUVs(new CylinderGeometry(0.008, 0.011, 0.12, 8))), goldMat);
    stalk.position.y = 0.06;
    antPivot.add(stalk);
    const tip = new Mesh(trackGeo(new SphereGeometry(0.02, 12, 10)), eyeGlowMat);
    tip.position.y = 0.125;
    antPivot.add(tip);
    headPivot.add(antPivot);
    antennae.push(antPivot);
  });
  const armShoulderOrbGeo = trackGeo(applyGoldLusterUVs(new SphereGeometry(0.054, 14, 12)));
  const armUpperGeo = trackGeo(new CylinderGeometry(0.038, 0.034, 0.185, 12));
  const armElbowBallGeo = trackGeo(applyGoldLusterUVs(new SphereGeometry(0.04, 12, 10)));
  const armForearmGeo = trackGeo(new CylinderGeometry(0.034, 0.04, 0.2, 12));
  const buildArm = (side) => {
    const shoulder = new Group;
    shoulder.position.set(side * 0.258, 0.305, 0.01);
    torsoPivot.add(shoulder);
    shoulder.add(new Mesh(armShoulderOrbGeo, goldMat));
    const upperArm = new Mesh(armUpperGeo, armorMat);
    upperArm.position.set(side * 0.02, -0.092, 0.02);
    upperArm.rotation.z = side * 0.15;
    shoulder.add(upperArm);
    const elbow = new Group;
    elbow.position.set(side * 0.035, -0.185, 0.04);
    shoulder.add(elbow);
    elbow.add(new Mesh(armElbowBallGeo, goldMat));
    const forearm = new Mesh(armForearmGeo, armorMat);
    forearm.rotation.x = Math.PI / 2;
    forearm.position.set(-side * 0.065, 0.02, 0.1);
    forearm.rotation.z = side * 0.52;
    elbow.add(forearm);
    return { shoulder, elbow };
  };
  const { shoulder: leftShoulder, elbow: leftElbow } = buildArm(-1);
  const targetHolder = new Group;
  targetHolder.position.set(0.145, 0.045, 0.23);
  leftElbow.add(targetHolder);
  [-1, 1].forEach((cSide) => {
    const prong = new Mesh(trackGeo(applyGoldLusterUVs(new BoxGeometry(0.014, 0.018, 0.065))), goldMat);
    prong.position.set(cSide * 0.038, -0.015, 0);
    targetHolder.add(prong);
  });
  const energyCubePivot = new Group;
  energyCubePivot.position.set(0, 0.02, 0.01);
  targetHolder.add(energyCubePivot);
  const energyCube = new Mesh(trackGeo(new BoxGeometry(0.068, 0.068, 0.068)), eyeGlowMat);
  energyCubePivot.add(energyCube);
  const energyCubeOuterRing = new Mesh(trackGeo(createFourLineRingGeometry(0.06, 0.0052, 24, 36)), goldMat);
  energyCubePivot.add(energyCubeOuterRing);
  const energyCubeInnerRing = new Mesh(trackGeo(createFourLineRingGeometry(0.047, 0.0044, 24, 32)), goldMat);
  energyCubePivot.add(energyCubeInnerRing);
  const { shoulder: rightShoulder, elbow: rightElbow } = buildArm(1);
  const welderGroup = new Group;
  welderGroup.position.set(-0.135, 0.04, 0.21);
  rightElbow.add(welderGroup);
  const welderBody = new Mesh(trackGeo(applyGoldLusterUVs(new CylinderGeometry(0.018, 0.024, 0.08, 12))), goldMat);
  welderBody.rotation.x = Math.PI / 2;
  welderGroup.add(welderBody);
  const welderTip = new Mesh(trackGeo(new ConeGeometry(0.011, 0.038, 10)), weldTipMat);
  welderTip.rotation.x = Math.PI / 2;
  welderTip.position.z = 0.052;
  welderGroup.add(welderTip);
  const arcGeo = trackGeo(new CylinderGeometry(0.005, 0.005, 1, 8));
  arcGeo.translate(0, 0.5, 0);
  arcGeo.rotateX(Math.PI / 2);
  const arcBeam = new Mesh(arcGeo, arcMat);
  root.add(arcBeam);
  const arcGlowMat = new MeshBasicMaterial({
    color: "#fef08a",
    transparent: true,
    opacity: 0,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const arcGlowSphere = new Mesh(trackGeo(new SphereGeometry(0.045, 12, 10)), arcGlowMat);
  root.add(arcGlowSphere);
  const sparkTex = createSparkSpriteTexture();
  const sparkCount = 72;
  const sparkPositions = new Float32Array(sparkCount * 3);
  const sparks = [];
  for (let i = 0;i < sparkCount; i++) {
    sparks.push({ x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, life: 1, maxLife: 1, active: false });
    sparkPositions[i * 3] = 0;
    sparkPositions[i * 3 + 1] = -10;
    sparkPositions[i * 3 + 2] = 0;
  }
  const sparkGeo = trackGeo(new BufferGeometry);
  sparkGeo.setAttribute("position", new BufferAttribute(sparkPositions, 3));
  const sparkMat = new PointsMaterial({
    map: sparkTex,
    color: "#fde047",
    size: 0.056,
    transparent: true,
    opacity: 0.95,
    blending: NormalBlending,
    depthWrite: false
  });
  const sparkCloud = new Points(sparkGeo, sparkMat);
  sparkCloud.frustumCulled = false;
  root.add(sparkCloud);
  const tipWorld = new Vector3;
  const cubeWorld = new Vector3;
  const midWorld = new Vector3;
  const arcDir = new Vector3;
  const zAxis = new Vector3(0, 0, 1);
  let elapsed = 0;
  let sparkCursor = 0;
  const reactorBaseColor = new Color("#f59e0b");
  const reactorBrightColor = new Color("#fef9c3");
  const spawnSpark = (origin, burstBoost = 1) => {
    const s = sparks[sparkCursor];
    sparkCursor = (sparkCursor + 1) % sparkCount;
    s.active = true;
    s.x = origin.x + (Math.random() - 0.5) * 0.03;
    s.y = origin.y + (Math.random() - 0.5) * 0.03;
    s.z = origin.z + (Math.random() - 0.5) * 0.03;
    const theta = Math.random() * Math.PI * 2;
    const speed = (0.45 + Math.random() * 1.15) * burstBoost;
    s.vx = Math.cos(theta) * speed;
    s.vy = (0.35 + Math.random() * 1.2) * burstBoost;
    s.vz = Math.sin(theta) * speed + 0.35;
    s.life = 0;
    s.maxLife = 0.35 + Math.random() * 0.55;
  };
  const update = (deltaSeconds) => {
    const dt = Math.max(0.001, deltaSeconds);
    elapsed += dt;
    const period=options.interactionInterval??20;
    const cycle = elapsed % period / 1.7;
    const isWelding = !walking && elapsed>=3 && cycle < 1;
    const weldIntensity = isWelding ? Math.sin(cycle * Math.PI) : 0;
    const groove = Math.sin(elapsed * 3.4);
    bodyRoot.position.y = padTopY + Math.abs(groove) * 0.012;
    torsoPivot.rotation.x = 0.08 + weldIntensity * 0.18 + Math.sin(elapsed * 1.7) * 0.04;
    torsoPivot.rotation.y = Math.sin(elapsed * 1.3) * 0.14 - weldIntensity * 0.08;
    if (isWelding) {
      headPivot.rotation.x = 0.24 + Math.sin(elapsed * 24) * 0.02;
      headPivot.rotation.y = -0.05;
      headPivot.rotation.z = -0.06;
      eyeGlowMat.color.set("#fde047");
      leftEye.scale.y = 0.65;
      rightEye.scale.y = 0.65;
      mouthMesh.scale.set(1.16, 1.15 + Math.sin(elapsed * 18) * 0.1, 1);
    } else {
      headPivot.rotation.x = 0.08 + Math.sin(elapsed * 2.2) * 0.06;
      headPivot.rotation.y = Math.sin(elapsed * 1.6) * 0.28;
      headPivot.rotation.z = Math.cos(elapsed * 1.4) * 0.08;
      eyeGlowMat.color.set("#38bdf8");
      const blink = elapsed % 3.2 > 3.08 ? 0.15 : 1;
      leftEye.scale.y = blink;
      rightEye.scale.y = blink;
      mouthMesh.scale.set(0.92, 0.62 + Math.sin(elapsed * 3.4) * 0.08, 1);
    }
    antennae[0].rotation.z = 0.15 + Math.sin(elapsed * 6) * 0.14;
    antennae[1].rotation.z = -0.15 - Math.cos(elapsed * 5.5) * 0.14;
    backTurbine.rotation.z += dt * (4.5 + weldIntensity * 8);
    const reactorPulse = Math.min(1, Math.max(0, 0.45 + Math.sin(elapsed * 5) * 0.25 + weldIntensity * 0.45));
    reactorMat.color.lerpColors(reactorBaseColor, reactorBrightColor, reactorPulse);
    energyCubePivot.rotation.y += dt * (1.8 + weldIntensity * 5);
    energyCubePivot.rotation.x += dt * 1.2;
    leftShoulder.rotation.x = -0.22 + Math.sin(elapsed * 2) * 0.05;
    leftElbow.rotation.x = -0.35;
    rightShoulder.rotation.x = -0.15 - weldIntensity * 0.32 + Math.sin(elapsed * 2.6) * 0.06;
    rightShoulder.rotation.y = -weldIntensity * 0.2;
    rightElbow.rotation.x = -0.25 - weldIntensity * 0.25 + (isWelding ? Math.sin(elapsed * 45) * 0.04 : 0);
    for(const leg of legRigs)leg.pivot.rotation.x=walking?Math.sin(elapsed*8+ (leg.side>0?Math.PI:0))*.34:0;
    if(walking){leftShoulder.rotation.x=Math.sin(elapsed*8)*.22;rightShoulder.rotation.x=-Math.sin(elapsed*8)*.22;torsoPivot.rotation.x=.04;}
    root.updateMatrixWorld(true);
    welderTip.getWorldPosition(tipWorld);
    energyCubePivot.getWorldPosition(cubeWorld);
    root.worldToLocal(tipWorld);
    root.worldToLocal(cubeWorld);
    if (isWelding) {
      const flicker = Math.random() > 0.25 ? 0.85 : 0.25;
      arcMat.opacity = flicker * weldIntensity;
      arcGlowSphere.material.opacity = flicker * 0.65 * weldIntensity;
      midWorld.lerpVectors(tipWorld, cubeWorld, 0.5);
      arcGlowSphere.position.copy(cubeWorld);
      arcGlowSphere.scale.setScalar(0.7 + Math.random() * 0.7);
      arcDir.subVectors(cubeWorld, tipWorld);
      const len = arcDir.length();
      arcBeam.position.copy(tipWorld);
      arcBeam.scale.set(1, 1, Math.max(0.001, len));
      if (len > 0.001) {
        arcBeam.quaternion.setFromUnitVectors(zAxis, arcDir.normalize());
      }
      const spawns = Math.floor(2 + Math.random() * 4);
      for (let k = 0;k < spawns; k++) {
        spawnSpark(cubeWorld, 1.15);
      }
    } else {
      arcMat.opacity = 0;
      arcGlowSphere.material.opacity = 0;
      if (Math.random() < 0.22) {
        spawnSpark(tipWorld, 0.55);
      }
    }
    const arr = sparkGeo.getAttribute("position").array;
    for (let i = 0;i < sparkCount; i++) {
      const s = sparks[i];
      if (s.active) {
        s.life += dt;
        if (s.life >= s.maxLife) {
          s.active = false;
          arr[i * 3 + 1] = -10;
        } else {
          s.vy -= 4.2 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.z += s.vz * dt;
          if (s.y < padTopY + 0.005) {
            s.y = padTopY + 0.005;
            s.vy = Math.abs(s.vy) * 0.45;
            s.vx *= 0.7;
            s.vz *= 0.7;
          }
          arr[i * 3] = s.x;
          arr[i * 3 + 1] = s.y;
          arr[i * 3 + 2] = s.z;
        }
      }
    }
    sparkGeo.getAttribute("position").needsUpdate = true;
  };
  update(0);
  const sc = options.scale ?? 1;
  root.scale.set(sc, sc, sc);
  if (options.position)
    root.position.copy(options.position);
  if (options.rotationY !== undefined)
    root.rotation.y = options.rotationY;
  return {
    group: root,
    update,
    setWalking(value){walking=!!value;},
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      goldTex.dispose();
      root.removeFromParent();
      sparkTex.dispose();
      pebbleTex.dispose();
      armorMat.dispose();
      goldMat.dispose();
      eyeGlowMat.dispose();
      reactorMat.dispose();
      weldTipMat.dispose();
      arcMat.dispose();
      arcGlowMat.dispose();
      sparkMat.dispose();
    }
  };
}
export default createSparkRobot;