export function createTesseract(THREE,options = {}) {
  const {Group,MeshStandardMaterial,MeshBasicMaterial,AdditiveBlending,DoubleSide,SphereGeometry,Mesh,CylinderGeometry,BufferGeometry,BufferAttribute,OctahedronGeometry,TorusGeometry,Vector3,PointsMaterial,Points}=THREE;
  function surface(size) {
    const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
    return {ctx:canvas.getContext('2d'),tex:new THREE.CanvasTexture(canvas)};
  }
  function createMatrixGlyphTexture(ch) {
    const {ctx,tex}=surface(32);
    ctx.font='bold 28px monospace';ctx.fillStyle='#afffba';ctx.fillText(ch,6,26);
    return tex;
  }
  function createMatrixRainCanvas() {
    const {ctx,tex}=surface(128);
    const rows=Array.from({length:16},(_,i)=>i*7);
    function step(){
      ctx.fillStyle='rgba(0,8,0,.22)';ctx.fillRect(0,0,128,128);
      ctx.font='10px monospace';ctx.fillStyle='#76ff86';
      rows.forEach((y,i)=>{ctx.fillText(Math.random()<.5?'0':'1',8*i,y);rows[i]=(y+6)%138;});
      tex.needsUpdate=true;
    }
    step();return {tex,step};
  }
  const root = new Group;
  root.name = "SciFi_Matrix_Tesseract_Hypercube";
  const hoverGroup = new Group;
  hoverGroup.name = "Tesseract_Hover_Pivot";
  hoverGroup.position.set(0, 1.35, 0);
  root.add(hoverGroup);
  const pointPivot = new Group;
  pointPivot.name = "Tesseract_Point_Balanced_Pivot";
  pointPivot.rotation.z = Math.PI / 4;
  pointPivot.rotation.x = Math.atan(1 / Math.SQRT2);
  hoverGroup.add(pointPivot);
  const vertices4D = [];
  for (let i = 0;i < 16; i++) {
    vertices4D.push([
      i & 1 ? 1 : -1,
      i & 2 ? 1 : -1,
      i & 4 ? 1 : -1,
      i & 8 ? 1 : -1
    ]);
  }
  const edges = [];
  for (let i = 0;i < 16; i++) {
    for (let b = 0;b < 4; b++) {
      const neighbor = i ^ 1 << b;
      if (i < neighbor) {
        edges.push([i, neighbor]);
      }
    }
  }
  const faces = [];
  for (let bitA = 0;bitA < 4; bitA++) {
    for (let bitB = bitA + 1;bitB < 4; bitB++) {
      const otherBits = [0, 1, 2, 3].filter((b) => b !== bitA && b !== bitB);
      for (let m0 = 0;m0 < 2; m0++) {
        for (let m1 = 0;m1 < 2; m1++) {
          const base = m0 << otherBits[0] | m1 << otherBits[1];
          const v0 = base;
          const v1 = base | 1 << bitA;
          const v2 = base | 1 << bitA | 1 << bitB;
          const v3 = base | 1 << bitB;
          const isConnecting = bitA === 3 || bitB === 3;
          const faceType = isConnecting ? 2 : base & 8 ? 1 : 0;
          faces.push([v0, v1, v2, v3, faceType]);
        }
      }
    }
  }
  const matrixRain = createMatrixRainCanvas();
  const outerStrutMat = new MeshStandardMaterial({
    color: "#052e16",
    emissive: "#00ff41",
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.85
  });
  const innerStrutMat = new MeshStandardMaterial({
    color: "#14532d",
    emissive: "#4ade80",
    emissiveIntensity: 1.8,
    roughness: 0.15,
    metalness: 0.85
  });
  const hyperStrutMat = new MeshStandardMaterial({
    color: "#064e3b",
    emissive: "#10b981",
    emissiveIntensity: 1.35,
    roughness: 0.25,
    metalness: 0.8
  });
  const matrixSleeveMat = new MeshBasicMaterial({
    color: "#00ff41",
    transparent: true,
    opacity: 0.24,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const nodeMat = new MeshBasicMaterial({
    color: "#bbf7d0",
    fog: false
  });
  const nodeHaloMat = new MeshBasicMaterial({
    color: "#00ff41",
    transparent: true,
    opacity: 0.36,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const coreMat = new MeshStandardMaterial({
    color: "#022c22",
    emissive: "#00ff41",
    emissiveIntensity: 2,
    roughness: 0.15,
    metalness: 0.9
  });
  const ringMat1 = new MeshBasicMaterial({
    color: "#00ff41",
    transparent: true,
    opacity: 0.9,
    fog: false
  });
  const ringMat2 = new MeshBasicMaterial({
    color: "#4ade80",
    transparent: true,
    opacity: 0.85,
    fog: false
  });
  const ringMat3 = new MeshBasicMaterial({
    color: "#10b981",
    transparent: true,
    opacity: 0.85,
    fog: false
  });
  const faceMatOuter = new MeshBasicMaterial({
    map: matrixRain.tex,
    color: "#86efac",
    transparent: true,
    opacity: 0.42,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const faceMatInner = new MeshBasicMaterial({
    map: matrixRain.tex,
    color: "#bbf7d0",
    transparent: true,
    opacity: 0.55,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const faceMatConnecting = new MeshBasicMaterial({
    map: matrixRain.tex,
    color: "#22c55e",
    transparent: true,
    opacity: 0.24,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false
  });
  const nodeRadius = 0.026;
  const nodeGeo = new SphereGeometry(nodeRadius, 14, 10);
  const nodeHaloGeo = new SphereGeometry(nodeRadius * 1.8, 12, 10);
  const nodeMeshes = [];
  const nodeHalos = [];
  for (let i = 0;i < 16; i++) {
    const mesh = new Mesh(nodeGeo, nodeMat);
    pointPivot.add(mesh);
    nodeMeshes.push(mesh);
    const halo = new Mesh(nodeHaloGeo, nodeHaloMat);
    pointPivot.add(halo);
    nodeHalos.push(halo);
  }
  const strutRadius = 0.0095;
  const baseCylGeo = new CylinderGeometry(strutRadius, strutRadius, 1, 12);
  baseCylGeo.translate(0, 0.5, 0);
  baseCylGeo.rotateX(Math.PI / 2);
  const sleeveCylGeo = new CylinderGeometry(strutRadius * 1.9, strutRadius * 1.9, 1, 10);
  sleeveCylGeo.translate(0, 0.5, 0);
  sleeveCylGeo.rotateX(Math.PI / 2);
  const edgeMeshes = [];
  const sleeveMeshes = [];
  edges.forEach(([u, v]) => {
    const isInnerEdge = Boolean(u & 8 && v & 8);
    const isOuterEdge = Boolean(!(u & 8) && !(v & 8));
    const m = isOuterEdge ? outerStrutMat : isInnerEdge ? innerStrutMat : hyperStrutMat;
    const mesh = new Mesh(baseCylGeo, m);
    pointPivot.add(mesh);
    edgeMeshes.push(mesh);
    const sleeve = new Mesh(sleeveCylGeo, matrixSleeveMat);
    pointPivot.add(sleeve);
    sleeveMeshes.push(sleeve);
  });
  const faceGeos = {};
  const faceBuckets = { 0: [], 1: [], 2: [] };
  faces.forEach(([v0, v1, v2, v3, fType]) => {
    faceBuckets[fType].push([v0, v1, v2, v3]);
  });
  [0, 1, 2].forEach((fType) => {
    const quadCount = faceBuckets[fType].length;
    const posArr = new Float32Array(quadCount * 4 * 3);
    const uvArr = new Float32Array(quadCount * 4 * 2);
    const idxArr = [];
    for (let q = 0;q < quadCount; q++) {
      const b = q * 4;
      idxArr.push(b, b + 1, b + 2, b, b + 2, b + 3);
      const uBase = q * 8;
      uvArr[uBase + 0] = 0;
      uvArr[uBase + 1] = 0;
      uvArr[uBase + 2] = 1;
      uvArr[uBase + 3] = 0;
      uvArr[uBase + 4] = 1;
      uvArr[uBase + 5] = 1;
      uvArr[uBase + 6] = 0;
      uvArr[uBase + 7] = 1;
    }
    const geo = new BufferGeometry;
    geo.setAttribute("position", new BufferAttribute(posArr, 3));
    geo.setAttribute("uv", new BufferAttribute(uvArr, 2));
    geo.setIndex(idxArr);
    faceGeos[fType] = geo;
    const mat = fType === 0 ? faceMatOuter : fType === 1 ? faceMatInner : faceMatConnecting;
    const mesh = new Mesh(geo, mat);
    mesh.frustumCulled = false;
    pointPivot.add(mesh);
  });
  const coreGroup = new Group;
  coreGroup.name = "Tesseract_Matrix_Core";
  const coreOrb = new Mesh(new OctahedronGeometry(0.082, 1), coreMat);
  coreGroup.add(coreOrb);
  const ringGeo1 = new TorusGeometry(0.118, 0.0045, 10, 36);
  const ring1 = new Mesh(ringGeo1, ringMat1);
  coreGroup.add(ring1);
  const ringGeo2 = new TorusGeometry(0.148, 0.004, 10, 36);
  const ring2 = new Mesh(ringGeo2, ringMat2);
  ring2.rotation.x = Math.PI / 2;
  coreGroup.add(ring2);
  const ringGeo3 = new TorusGeometry(0.178, 0.0035, 10, 36);
  const ring3 = new Mesh(ringGeo3, ringMat3);
  ring3.rotation.y = Math.PI / 3;
  coreGroup.add(ring3);
  pointPivot.add(coreGroup);
  const p3D = [];
  const w4D = new Array(16).fill(0);
  for (let i = 0;i < 16; i++) {
    p3D.push(new Vector3);
  }
  const glyphChars = ["0", "1", "7", "A", "9", "X"];
  const glyphLayers = [];
  glyphChars.forEach((ch) => {
    const tex = createMatrixGlyphTexture(ch);
    const count = 18;
    const positions = new Float32Array(count * 3);
    const seeds = [];
    for (let i = 0;i < count; i++) {
      const isRain = i < 11;
      const r = 0.16 + Math.random() * 0.56;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = (Math.random() - 0.5) * 1.45;
      const speed = isRain ? 0.35 + Math.random() * 0.55 : (Math.random() > 0.5 ? 1 : -1) * (0.4 + Math.random() * 0.6);
      seeds.push({ x, y, z, speed, angle, r, isRain });
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    const geo = new BufferGeometry;
    geo.setAttribute("position", new BufferAttribute(positions, 3));
    const mat = new PointsMaterial({
      map: tex,
      size: 0.072,
      transparent: true,
      opacity: 0.92,
      blending: AdditiveBlending,
      depthWrite: false
    });
    const points = new Points(geo, mat);
    hoverGroup.add(points);
    glyphLayers.push({ tex, mat, geo, count, seeds });
  });
  let elapsed = 0;
  let canvasTimer = 0;
  let angle4D_XW = 0.45;
  let angle4D_YW = 0.3;
  let angle4D_ZW = 0.2;
  const baseScale = 0.48;
  const project4Dto3D = (x, y, z, w, rotXW, rotYW, rotZW) => {
    const cosXW = Math.cos(rotXW);
    const sinXW = Math.sin(rotXW);
    const x1 = x * cosXW - w * sinXW;
    const w1 = x * sinXW + w * cosXW;
    const cosYW = Math.cos(rotYW);
    const sinYW = Math.sin(rotYW);
    const y1 = y * cosYW - w1 * sinYW;
    const w2 = y * sinYW + w1 * cosYW;
    const cosZW = Math.cos(rotZW);
    const sinZW = Math.sin(rotZW);
    const z1 = z * cosZW - w2 * sinZW;
    const w3 = z * sinZW + w2 * cosZW;
    const cameraDist4D = 2.25;
    const factor = 1 / (cameraDist4D - w3 * 0.55);
    return {
      pos: new Vector3(x1 * factor * baseScale * 2.2, y1 * factor * baseScale * 2.2, z1 * factor * baseScale * 2.2),
      wProj: w3
    };
  };
  const upVec = new Vector3(0, 0, 1);
  const tmpDir = new Vector3;
  const update = (deltaSeconds) => {
    const dt = Math.max(0.001, deltaSeconds);
    elapsed += dt;
    canvasTimer += dt;
    if (canvasTimer >= 0.045) {
      matrixRain.step(canvasTimer);
      canvasTimer = 0;
    }
    hoverGroup.position.y = 1.35 + Math.sin(elapsed * 1.8) * 0.07;
    hoverGroup.rotation.y += dt * 0.42;
    pointPivot.rotation.y += dt * 0.16;
    angle4D_XW += dt * 0.72;
    angle4D_YW += dt * 0.5;
    angle4D_ZW += dt * 0.36;
    for (let i = 0;i < 16; i++) {
      const v4 = vertices4D[i];
      const { pos, wProj } = project4Dto3D(v4[0], v4[1], v4[2], v4[3], angle4D_XW, angle4D_YW, angle4D_ZW);
      p3D[i].copy(pos);
      w4D[i] = wProj;
      nodeMeshes[i].position.copy(pos);
      nodeHalos[i].position.copy(pos);
      const nodeScale = Math.max(0.55, 0.8 + (wProj + 1.5) * 0.22);
      nodeMeshes[i].scale.setScalar(nodeScale);
      nodeHalos[i].scale.setScalar(nodeScale);
    }
    edges.forEach(([uIdx, vIdx], eIdx) => {
      const pA = p3D[uIdx];
      const pB = p3D[vIdx];
      const mesh = edgeMeshes[eIdx];
      const sleeve = sleeveMeshes[eIdx];
      mesh.position.copy(pA);
      sleeve.position.copy(pA);
      tmpDir.subVectors(pB, pA);
      const len = tmpDir.length();
      const safeLen = Math.max(0.001, len);
      mesh.scale.set(1, 1, safeLen);
      sleeve.scale.set(1, 1, safeLen);
      if (len > 0.0001) {
        tmpDir.normalize();
        mesh.quaternion.setFromUnitVectors(upVec, tmpDir);
        sleeve.quaternion.copy(mesh.quaternion);
      }
    });
    [0, 1, 2].forEach((fType) => {
      const geo = faceGeos[fType];
      const posAttr = geo.getAttribute("position");
      const arr = posAttr.array;
      const quads = faceBuckets[fType];
      for (let q = 0;q < quads.length; q++) {
        const [v0, v1, v2, v3] = quads[q];
        const verts = [p3D[v0], p3D[v1], p3D[v2], p3D[v3]];
        for (let k = 0;k < 4; k++) {
          const offset = (q * 4 + k) * 3;
          arr[offset] = verts[k].x;
          arr[offset + 1] = verts[k].y;
          arr[offset + 2] = verts[k].z;
        }
      }
      posAttr.needsUpdate = true;
    });
    const pulse = 1 + Math.sin(elapsed * 4.5) * 0.16;
    coreOrb.scale.setScalar(pulse);
    coreOrb.rotation.y += dt * 1.2;
    coreOrb.rotation.x += dt * 0.8;
    ring1.rotation.y += dt * 1.4;
    ring1.rotation.x += dt * 0.5;
    ring2.rotation.z += dt * 1.8;
    ring2.rotation.x += dt * 0.9;
    ring3.rotation.y -= dt * 1.6;
    ring3.rotation.z += dt * 0.7;
    glyphLayers.forEach((layer, lIdx) => {
      const attr = layer.geo.getAttribute("position");
      const arr = attr.array;
      for (let i = 0;i < layer.count; i++) {
        const s = layer.seeds[i];
        if (s.isRain) {
          s.y -= s.speed * dt;
          if (s.y < -0.72)
            s.y = 0.72;
          arr[i * 3] = s.x;
          arr[i * 3 + 1] = s.y;
          arr[i * 3 + 2] = s.z;
        } else {
          const a = s.angle + elapsed * s.speed;
          arr[i * 3] = Math.cos(a) * s.r;
          arr[i * 3 + 1] = s.y + Math.sin(elapsed * 1.8 + i + lIdx) * 0.06;
          arr[i * 3 + 2] = Math.sin(a) * s.r;
        }
      }
      attr.needsUpdate = true;
    });
    matrixSleeveMat.opacity = 0.18 + Math.sin(elapsed * 4.5) * 0.09;
    nodeHaloMat.opacity = 0.25 + Math.sin(elapsed * 5.2) * 0.14;
    outerStrutMat.emissiveIntensity = 1.2 + Math.sin(elapsed * 3.8) * 0.35;
    innerStrutMat.emissiveIntensity = 1.5 + Math.cos(elapsed * 4.4) * 0.4;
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
    dispose: () => {
      coreOrb.geometry.dispose();
      nodeGeo.dispose();
      nodeHaloGeo.dispose();
      baseCylGeo.dispose();
      sleeveCylGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      matrixRain.tex.dispose();
      glyphLayers.forEach((l) => {
        l.geo.dispose();
        l.mat.dispose();
        l.tex.dispose();
      });
      Object.values(faceGeos).forEach((g) => g.dispose());
      outerStrutMat.dispose();
      innerStrutMat.dispose();
      hyperStrutMat.dispose();
      matrixSleeveMat.dispose();
      nodeMat.dispose();
      nodeHaloMat.dispose();
      coreMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      ringMat3.dispose();
      faceMatOuter.dispose();
      faceMatInner.dispose();
      faceMatConnecting.dispose();
    }
  };
}
export default createTesseract;