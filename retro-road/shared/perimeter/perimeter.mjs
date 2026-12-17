export function bindPerimeter(THREE, darkGoldTrimTex, darkGoldTrimMat) {
  function buildWest(scene, ext12mBrickMat) {
    const addAlleyWestBrickPanel = (w, h, cy, cz) => {
      const geo = new THREE.PlaneGeometry(w, h);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      if (pos && uv) {
        for (let i = 0; i < pos.count; i++) {
          const worldZ = cz - pos.getX(i);
          const worldY = cy + pos.getY(i);
          uv.setXY(i, (worldZ + 80) / 12, worldY / 12);
        }
        uv.needsUpdate = true;
      }
      const mesh = new THREE.Mesh(geo, ext12mBrickMat);
      mesh.position.set(-93, cy, cz);
      mesh.rotation.y = Math.PI / 2;
      scene.add(mesh);
      return geo;
    };
    const alleyWestNorthGeo = addAlleyWestBrickPanel(3.22, 12, 6, -12.39);
    const alleyWestSouthGeo = addAlleyWestBrickPanel(3.22, 12, 6, -1.61);
    const alleyWestHeaderGeo = addAlleyWestBrickPanel(7.56, 5.2, 9.4, -7);
    const createWestTunnelSpandrelMesh = () => {
      const spPositions = [];
      const spNormals = [];
      const spUvs = [];
      const spIndices = [];
      const slices = 32;
      for (let s = 0; s < slices; s++) {
        const t0 = s / slices;
        const t1 = (s + 1) / slices;
        const theta0 = t0 * Math.PI;
        const theta1 = t1 * Math.PI;
        const z0 = -7 - 3.78 * Math.cos(theta0);
        const z1 = -7 - 3.78 * Math.cos(theta1);
        const y0_arch = 3.4 + 3.4 * Math.sin(theta0);
        const y1_arch = 3.4 + 3.4 * Math.sin(theta1);
        const yTop = 6.8;
        const base = spPositions.length / 3;
        spPositions.push(
          -93,
          y0_arch,
          z0,
          -93,
          y1_arch,
          z1,
          -93,
          yTop,
          z1,
          -93,
          yTop,
          z0
        );
        spNormals.push(1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0);
        spUvs.push(
          (z0 + 80) / 12,
          y0_arch / 12,
          (z1 + 80) / 12,
          y1_arch / 12,
          (z1 + 80) / 12,
          yTop / 12,
          (z0 + 80) / 12,
          yTop / 12
        );
        spIndices.push(base, base + 2, base + 1, base, base + 3, base + 2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(spPositions, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(spNormals, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(spUvs, 2));
      geo.setIndex(spIndices);
      return geo;
    };
    const alleyWestSpandrelGeo = createWestTunnelSpandrelMesh();
    scene.add(new THREE.Mesh(alleyWestSpandrelGeo, ext12mBrickMat));
    return { alleyWestNorthGeo, alleyWestSouthGeo, alleyWestHeaderGeo, alleyWestSpandrelGeo };
  }
  function buildWalls(scene, ext12mBrickMat, textureLoader, brickTex) {
    const masterPerimeterWallGroup = new THREE.Group();
    const deadEndTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/dead-end.jpg";
    const deadEndTex = textureLoader.load(deadEndTexUrl);
    deadEndTex.colorSpace = THREE.SRGBColorSpace;
    const muralMat = new THREE.MeshBasicMaterial({ map: deadEndTex, fog: false });
    const muralGeo = new THREE.PlaneGeometry(12, 12);
    const muralWall = new THREE.Mesh(muralGeo, muralMat);
    muralWall.position.set(-44.1, 6, -80);
    muralWall.rotation.y = 0;
    masterPerimeterWallGroup.add(muralWall);
    const westFillGeo = new THREE.PlaneGeometry(2.9, 12);
    const wfPos = westFillGeo.attributes.position;
    const wfUv = westFillGeo.attributes.uv;
    if (wfPos && wfUv) {
      for (let i = 0; i < wfPos.count; i++) {
        const worldX = wfPos.getX(i) + -51.55;
        const worldY = wfPos.getY(i) + 6;
        wfUv.setXY(i, (worldX + 93) / 12, worldY / 12);
      }
      wfUv.needsUpdate = true;
    }
    const westFillWall = new THREE.Mesh(westFillGeo, ext12mBrickMat);
    westFillWall.position.set(-51.55, 6, -80);
    westFillWall.rotation.y = 0;
    masterPerimeterWallGroup.add(westFillWall);
    const eastFillGeo = new THREE.PlaneGeometry(3.1, 12);
    const efPos = eastFillGeo.attributes.position;
    const efUv = eastFillGeo.attributes.uv;
    if (efPos && efUv) {
      for (let i = 0; i < efPos.count; i++) {
        const worldX = efPos.getX(i) + -36.55;
        const worldY = efPos.getY(i) + 6;
        efUv.setXY(i, (worldX + 93) / 12, worldY / 12);
      }
      efUv.needsUpdate = true;
    }
    const eastFillWall = new THREE.Mesh(eastFillGeo, ext12mBrickMat);
    eastFillWall.position.set(-36.55, 6, -80);
    eastFillWall.rotation.y = 0;
    masterPerimeterWallGroup.add(eastFillWall);
    const guardrailGroup = new THREE.Group();
    const postCapTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/guardrail.jpg";
    const postCapTex = textureLoader.load(postCapTexUrl);
    postCapTex.colorSpace = THREE.SRGBColorSpace;
    postCapTex.wrapS = THREE.RepeatWrapping;
    postCapTex.wrapT = THREE.RepeatWrapping;
    postCapTex.repeat.set(0.25, 0.25);
    postCapTex.rotation = Math.PI / 2;
    postCapTex.center.set(0.5, 0.5);
    const postAndCapMat = new THREE.MeshStandardMaterial({
      map: postCapTex,
      metalness: 0.75,
      roughness: 0.4
    });
    const guardrailTexUrl = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/shared/textures/guardrail.jpg";
    const guardrailTex = textureLoader.load(guardrailTexUrl);
    guardrailTex.colorSpace = THREE.SRGBColorSpace;
    guardrailTex.wrapS = THREE.MirroredRepeatWrapping;
    guardrailTex.wrapT = THREE.ClampToEdgeWrapping;
    const guardrailMat = new THREE.MeshStandardMaterial({
      map: guardrailTex,
      metalness: 0.75,
      roughness: 0.4
    });
    const wShape = new THREE.Shape();
    wShape.moveTo(0, 0.25);
    wShape.lineTo(0.02, 0.25);
    wShape.lineTo(0.08, 0.15);
    wShape.lineTo(0.02, 0);
    wShape.lineTo(0.08, -0.15);
    wShape.lineTo(0.02, -0.25);
    wShape.lineTo(0, -0.25);
    wShape.lineTo(-0.02, -0.25);
    wShape.lineTo(0.04, -0.15);
    wShape.lineTo(-0.02, 0);
    wShape.lineTo(0.04, 0.15);
    wShape.lineTo(-0.02, 0.25);
    wShape.closePath();
    const railLength = 10;
    const railExtrudeGeo = new THREE.ExtrudeGeometry(wShape, {
      depth: railLength,
      bevelEnabled: false
    });
    const railPosAttr = railExtrudeGeo.attributes.position;
    const railUvAttr = railExtrudeGeo.attributes.uv;
    if (railPosAttr && railUvAttr) {
      for (let i = 0; i < railPosAttr.count; i++) {
        const z = railPosAttr.getZ(i);
        const y = railPosAttr.getY(i);
        const v = Math.min(0.99, Math.max(0.01, (y + 0.25) / 0.5));
        railUvAttr.setXY(i, z / 2.5, v);
      }
      railUvAttr.needsUpdate = true;
    }
    const railMesh = new THREE.Mesh(railExtrudeGeo, guardrailMat);
    railMesh.position.set(-39.1, 0.85, -79.2);
    railMesh.rotation.y = -Math.PI / 2;
    guardrailGroup.add(railMesh);
    const webGeo = new THREE.BoxGeometry(0.04, 0.88, 0.1);
    webGeo.translate(0, 0.44, 0);
    const f1Geo = new THREE.BoxGeometry(0.12, 0.88, 0.02);
    f1Geo.translate(0, 0.44, 0.05);
    const f2Geo = new THREE.BoxGeometry(0.12, 0.88, 0.02);
    f2Geo.translate(0, 0.44, -0.05);
    const bpGeo = new THREE.BoxGeometry(0.22, 0.04, 0.22);
    bpGeo.translate(0, 0.02, 0);
    const blkGeo = new THREE.BoxGeometry(0.1, 0.16, 0.12);
    blkGeo.translate(0, 0.75, -0.08);
    const postParts = [webGeo, f1Geo, f2Geo, bpGeo, blkGeo];
    let totalV = 0, totalI = 0;
    postParts.forEach((g) => {
      totalV += g.attributes.position.count;
      totalI += g.index.count;
    });
    const mPos = new Float32Array(totalV * 3);
    const mNorm = new Float32Array(totalV * 3);
    const mUv = new Float32Array(totalV * 2);
    const mIdx = totalV > 65535 ? new Uint32Array(totalI) : new Uint16Array(totalI);
    let vo = 0, io = 0;
    postParts.forEach((g) => {
      mPos.set(g.attributes.position.array, vo * 3);
      mNorm.set(g.attributes.normal.array, vo * 3);
      mUv.set(g.attributes.uv.array, vo * 2);
      const idx = g.index;
      for (let j = 0; j < idx.count; j++) {
        mIdx[io + j] = idx.getX(j) + vo;
      }
      io += idx.count;
      vo += g.attributes.position.count;
    });
    const singlePostGeo = new THREE.BufferGeometry();
    singlePostGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
    singlePostGeo.setAttribute("normal", new THREE.BufferAttribute(mNorm, 3));
    singlePostGeo.setAttribute("uv", new THREE.BufferAttribute(mUv, 2));
    singlePostGeo.setIndex(new THREE.BufferAttribute(mIdx, 1));
    const numGuardPosts = 6;
    const postsMesh = new THREE.InstancedMesh(singlePostGeo, postAndCapMat, numGuardPosts);
    const dummyPost = new THREE.Object3D();
    for (let i = 0; i < numGuardPosts; i++) {
      const postX = -48.9 + i * 1.92;
      dummyPost.position.set(postX, 0, -79.32);
      dummyPost.rotation.set(0, Math.PI, 0);
      dummyPost.updateMatrix();
      postsMesh.setMatrixAt(i, dummyPost.matrix);
    }
    postsMesh.instanceMatrix.needsUpdate = true;
    guardrailGroup.add(postsMesh);
    masterPerimeterWallGroup.add(guardrailGroup);
    const northEastRoadGeo = new THREE.PlaneGeometry(32, 12);
    const nerPos = northEastRoadGeo.attributes.position;
    const nerUv = northEastRoadGeo.attributes.uv;
    if (nerPos && nerUv) {
      for (let i = 0; i < nerPos.count; i++) {
        const worldX = 11 + nerPos.getX(i);
        const worldY = nerPos.getY(i) + 6;
        nerUv.setXY(i, (worldX + 93) / 12, worldY / 12);
      }
      nerUv.needsUpdate = true;
    }
    const northEastRoadWall = new THREE.Mesh(northEastRoadGeo, ext12mBrickMat);
    northEastRoadWall.position.set(11, 6, -80);
    northEastRoadWall.rotation.y = 0;
    masterPerimeterWallGroup.add(northEastRoadWall);
    const eastWallNorthGeo = new THREE.PlaneGeometry(47, 12);
    const ewnPos = eastWallNorthGeo.attributes.position;
    const ewnUv = eastWallNorthGeo.attributes.uv;
    if (ewnPos && ewnUv) {
      for (let i = 0; i < ewnPos.count; i++) {
        const wz = -56.5 + ewnPos.getX(i);
        const wy = 6 + ewnPos.getY(i);
        ewnUv.setXY(i, (wz + 80) / 12, wy / 12);
      }
      ewnUv.needsUpdate = true;
    }
    const eastWallNorth = new THREE.Mesh(eastWallNorthGeo, ext12mBrickMat);
    eastWallNorth.position.set(27, 6, -56.5);
    eastWallNorth.rotation.y = -Math.PI / 2;
    masterPerimeterWallGroup.add(eastWallNorth);
    const eastWallSouthGeo = new THREE.PlaneGeometry(65, 12);
    const ewsPos = eastWallSouthGeo.attributes.position;
    const ewsUv = eastWallSouthGeo.attributes.uv;
    if (ewsPos && ewsUv) {
      for (let i = 0; i < ewsPos.count; i++) {
        const wz = 7.5 + ewsPos.getX(i);
        const wy = 6 + ewsPos.getY(i);
        ewsUv.setXY(i, (wz + 80) / 12, wy / 12);
      }
      ewsUv.needsUpdate = true;
    }
    const eastWallSouth = new THREE.Mesh(eastWallSouthGeo, ext12mBrickMat);
    eastWallSouth.position.set(27, 6, 7.5);
    eastWallSouth.rotation.y = -Math.PI / 2;
    masterPerimeterWallGroup.add(eastWallSouth);
    const eastWallHeaderGeo = new THREE.PlaneGeometry(8, 5.2);
    const ewhPos = eastWallHeaderGeo.attributes.position;
    const ewhUv = eastWallHeaderGeo.attributes.uv;
    if (ewhPos && ewhUv) {
      for (let i = 0; i < ewhPos.count; i++) {
        const wz = -29 + ewhPos.getX(i);
        const wy = 9.4 + ewhPos.getY(i);
        ewhUv.setXY(i, (wz + 80) / 12, wy / 12);
      }
      ewhUv.needsUpdate = true;
    }
    const eastWallHeader = new THREE.Mesh(eastWallHeaderGeo, ext12mBrickMat);
    eastWallHeader.position.set(27, 9.4, -29);
    eastWallHeader.rotation.y = -Math.PI / 2;
    masterPerimeterWallGroup.add(eastWallHeader);
    const createEastTunnelSpandrelMesh = () => {
      const spPositions = [];
      const spNormals = [];
      const spUvs = [];
      const spIndices = [];
      const slices = 32;
      for (let s = 0; s < slices; s++) {
        const t0 = s / slices;
        const t1 = (s + 1) / slices;
        const theta0 = t0 * Math.PI;
        const theta1 = t1 * Math.PI;
        const z0 = -29 - 4 * Math.cos(theta0);
        const z1 = -29 - 4 * Math.cos(theta1);
        const y0_arch = 3.4 + 3.4 * Math.sin(theta0);
        const y1_arch = 3.4 + 3.4 * Math.sin(theta1);
        const yTop = 6.8;
        const base = spPositions.length / 3;
        spPositions.push(
          27,
          y0_arch,
          z0,
          27,
          y1_arch,
          z1,
          27,
          yTop,
          z1,
          27,
          yTop,
          z0
        );
        spNormals.push(-1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0);
        spUvs.push(
          (z0 + 80) / 12,
          y0_arch / 12,
          (z1 + 80) / 12,
          y1_arch / 12,
          (z1 + 80) / 12,
          yTop / 12,
          (z0 + 80) / 12,
          yTop / 12
        );
        spIndices.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(spPositions, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(spNormals, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(spUvs, 2));
      geo.setIndex(spIndices);
      return new THREE.Mesh(geo, ext12mBrickMat);
    };
    masterPerimeterWallGroup.add(createEastTunnelSpandrelMesh());
    const doubleSideBrickMat = new THREE.MeshBasicMaterial({
      map: brickTex,
      side: THREE.DoubleSide,
      fog: false
    });
    const southWallWestGeo = new THREE.PlaneGeometry(5, 12);
    const swwPos = southWallWestGeo.attributes.position;
    const swwUv = southWallWestGeo.attributes.uv;
    if (swwPos && swwUv) {
      for (let i = 0; i < swwPos.count; i++) {
        const wx = -50.5 - swwPos.getX(i);
        const wy = 6 + swwPos.getY(i);
        swwUv.setXY(i, (wx + 93) / 12, wy / 12);
      }
      swwUv.needsUpdate = true;
    }
    const southWallWest = new THREE.Mesh(southWallWestGeo, doubleSideBrickMat);
    southWallWest.position.set(-50.5, 6, 40);
    southWallWest.rotation.y = Math.PI;
    masterPerimeterWallGroup.add(southWallWest);
    const southWallEastGeo = new THREE.PlaneGeometry(5, 12);
    const swePos = southWallEastGeo.attributes.position;
    const sweUv = southWallEastGeo.attributes.uv;
    if (swePos && sweUv) {
      for (let i = 0; i < swePos.count; i++) {
        const wx = -37.5 - swePos.getX(i);
        const wy = 6 + swePos.getY(i);
        sweUv.setXY(i, (wx + 93) / 12, wy / 12);
      }
      sweUv.needsUpdate = true;
    }
    const southWallEast = new THREE.Mesh(southWallEastGeo, doubleSideBrickMat);
    southWallEast.position.set(-37.5, 6, 40);
    southWallEast.rotation.y = Math.PI;
    masterPerimeterWallGroup.add(southWallEast);
    const southWallHeaderGeo = new THREE.PlaneGeometry(8, 5.2);
    const swhPos = southWallHeaderGeo.attributes.position;
    const swhUv = southWallHeaderGeo.attributes.uv;
    if (swhPos && swhUv) {
      for (let i = 0; i < swhPos.count; i++) {
        const wx = -44 - swhPos.getX(i);
        const wy = 9.4 + swhPos.getY(i);
        swhUv.setXY(i, (wx + 93) / 12, wy / 12);
      }
      swhUv.needsUpdate = true;
    }
    const southWallHeader = new THREE.Mesh(southWallHeaderGeo, doubleSideBrickMat);
    southWallHeader.position.set(-44, 9.4, 40);
    southWallHeader.rotation.y = Math.PI;
    masterPerimeterWallGroup.add(southWallHeader);
    const createSouthTunnelSpandrelMesh = () => {
      const spPositions = [];
      const spNormals = [];
      const spUvs = [];
      const spIndices = [];
      const slices = 32;
      for (let s = 0; s < slices; s++) {
        const t0 = s / slices;
        const t1 = (s + 1) / slices;
        const theta0 = t0 * Math.PI;
        const theta1 = t1 * Math.PI;
        const x0 = -44 - 4 * Math.cos(theta0);
        const x1 = -44 - 4 * Math.cos(theta1);
        const y0_arch = 3.4 + 3.4 * Math.sin(theta0);
        const y1_arch = 3.4 + 3.4 * Math.sin(theta1);
        const yTop = 6.8;
        const base = spPositions.length / 3;
        spPositions.push(
          x0,
          y0_arch,
          40,
          x1,
          y1_arch,
          40,
          x1,
          yTop,
          40,
          x0,
          yTop,
          40
        );
        spNormals.push(0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1);
        spUvs.push(
          (x0 + 93) / 12,
          y0_arch / 12,
          (x1 + 93) / 12,
          y1_arch / 12,
          (x1 + 93) / 12,
          yTop / 12,
          (x0 + 93) / 12,
          yTop / 12
        );
        spIndices.push(base, base + 2, base + 1, base, base + 3, base + 2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(spPositions, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(spNormals, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(spUvs, 2));
      geo.setIndex(spIndices);
      return new THREE.Mesh(geo, doubleSideBrickMat);
    };
    masterPerimeterWallGroup.add(createSouthTunnelSpandrelMesh());
    const southPerimeterGeo = new THREE.PlaneGeometry(42, 12);
    const spPos = southPerimeterGeo.attributes.position;
    const spUv = southPerimeterGeo.attributes.uv;
    if (spPos && spUv) {
      for (let i = 0; i < spPos.count; i++) {
        const worldX = 6 - spPos.getX(i);
        const worldY = spPos.getY(i) + 6;
        spUv.setXY(i, (worldX + 93) / 12, worldY / 12);
      }
      spUv.needsUpdate = true;
    }
    const southPerimeterWall = new THREE.Mesh(southPerimeterGeo, doubleSideBrickMat);
    southPerimeterWall.position.set(6, 6, 40);
    southPerimeterWall.rotation.y = Math.PI;
    masterPerimeterWallGroup.add(southPerimeterWall);
    scene.add(masterPerimeterWallGroup);
    return { doubleSideBrickMat, deadEndTex, muralMat, postCapTex, guardrailTex, postAndCapMat, guardrailMat };
  }
  function createContinuousTunnelShell(axis, centerPerp, startAxis, endAxis, radius = 4, archH = 3.4, wallH = 3.4, archSteps = 48, wallSteps = 6, lengthSteps = 16) {
    const profile = [];
    let sCum = 0;
    for (let i = 0; i <= wallSteps; i++) {
      const t = i / wallSteps;
      const y = t * wallH;
      if (i > 0) sCum += wallH / wallSteps;
      profile.push({ off: -radius, y, nOff: 1, nY: 0, s: sCum });
    }
    for (let i = 1; i <= archSteps; i++) {
      const t = i / archSteps;
      const theta = t * Math.PI;
      const off = -radius * Math.cos(theta);
      const y = wallH + archH * Math.sin(theta);
      const dOff = radius * Math.sin(theta);
      const dY = archH * Math.cos(theta);
      const len = Math.hypot(dOff, dY);
      const nOff = dY / len;
      const nY = -dOff / len;
      const prev = profile[profile.length - 1];
      sCum += Math.hypot(off - prev.off, y - prev.y);
      profile.push({ off, y, nOff, nY, s: sCum });
    }
    for (let i = 1; i <= wallSteps; i++) {
      const t = i / wallSteps;
      const y = wallH - t * wallH;
      sCum += wallH / wallSteps;
      profile.push({ off: radius, y, nOff: -1, nY: 0, s: sCum });
    }
    const numProfilePts = profile.length;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const totalLen = endAxis - startAxis;
    for (let j = 0; j <= lengthSteps; j++) {
      const frac = j / lengthSteps;
      const posAlong = startAxis + frac * totalLen;
      const uWorld = axis === "X" ? (posAlong + 93) / 12 : (posAlong + 80) / 12;
      for (let p = 0; p < numProfilePts; p++) {
        const pt = profile[p];
        const vWorld = pt.s / 12;
        if (axis === "X") {
          positions.push(posAlong, pt.y, centerPerp + pt.off);
          normals.push(0, pt.nY, pt.nOff);
        } else {
          positions.push(centerPerp + pt.off, pt.y, posAlong);
          normals.push(pt.nOff, pt.nY, 0);
        }
        uvs.push(uWorld, vWorld);
      }
    }
    for (let j = 0; j < lengthSteps; j++) {
      const ringA = j * numProfilePts;
      const ringB = (j + 1) * numProfilePts;
      for (let p = 0; p < numProfilePts - 1; p++) {
        const a0 = ringA + p;
        const a1 = ringA + p + 1;
        const b0 = ringB + p;
        const b1 = ringB + p + 1;
        if (axis === "X") {
          indices.push(a0, b0, b1);
          indices.push(a0, b1, a1);
        } else {
          indices.push(a0, a1, b1);
          indices.push(a0, b1, b0);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }
  function createTunnelPortalCasingGeometry(a = 4, b = 3.4, w = 0.28, d = 0.12, STEPS = 48) {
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
    const xIn = [];
    const yIn = [];
    const xOut = [];
    const yOut = [];
    for (let i = 0; i <= STEPS; i++) {
      const theta = Math.PI - i / STEPS * Math.PI;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const nx = b * cosT;
      const ny = a * sinT;
      const len = Math.hypot(nx, ny);
      const ux = nx / len;
      const uy = ny / len;
      const xi = a * cosT;
      const yi = b * sinT;
      const xo = xi + w * ux;
      const yo = yi + w * uy;
      xIn.push(xi);
      yIn.push(yi);
      xOut.push(xo);
      yOut.push(yo);
    }
    const vArch = [b / 2];
    let totalMidDist = 0;
    for (let i = 1; i <= STEPS; i++) {
      const midX0 = (xIn[i - 1] + xOut[i - 1]) / 2;
      const midY0 = (yIn[i - 1] + yOut[i - 1]) / 2;
      const midX1 = (xIn[i] + xOut[i]) / 2;
      const midY1 = (yIn[i] + yOut[i]) / 2;
      totalMidDist += Math.hypot(midX1 - midX0, midY1 - midY0);
      vArch.push(b / 2 + totalMidDist / 2);
    }
    addQuad(
      [-(a + w), -b, d],
      [-a, -b, d],
      [-a, 0, d],
      [-(a + w), 0, d],
      [0, 0, 1],
      [0, 0],
      [1, 0],
      [1, b / 2],
      [0, b / 2]
    );
    for (let i = 0; i < STEPS; i++) {
      addQuad(
        [xOut[i], yOut[i], d],
        [xIn[i], yIn[i], d],
        [xIn[i + 1], yIn[i + 1], d],
        [xOut[i + 1], yOut[i + 1], d],
        [0, 0, 1],
        [0, vArch[i]],
        [1, vArch[i]],
        [1, vArch[i + 1]],
        [0, vArch[i + 1]]
      );
    }
    const vNorthEnd = vArch[STEPS];
    addQuad(
      [+a, -b, d],
      [+(a + w), -b, d],
      [+(a + w), 0, d],
      [+a, 0, d],
      [0, 0, 1],
      [1, vNorthEnd + b / 2],
      [0, vNorthEnd + b / 2],
      [0, vNorthEnd],
      [1, vNorthEnd]
    );
    addQuad(
      [-(a + w), -b, 0],
      [-(a + w), -b, d],
      [-(a + w), 0, d],
      [-(a + w), 0, 0],
      [-1, 0, 0],
      [0, 0],
      [1, 0],
      [1, b / 2],
      [0, b / 2]
    );
    addQuad(
      [-a, -b, d],
      [-a, -b, 0],
      [-a, 0, 0],
      [-a, 0, d],
      [1, 0, 0],
      [1, 0],
      [0, 0],
      [0, b / 2],
      [1, b / 2]
    );
    addQuad(
      [+(a + w), -b, d],
      [+(a + w), -b, 0],
      [+(a + w), 0, 0],
      [+(a + w), 0, d],
      [1, 0, 0],
      [1, vNorthEnd + b / 2],
      [0, vNorthEnd + b / 2],
      [0, vNorthEnd],
      [1, vNorthEnd]
    );
    addQuad(
      [+a, -b, 0],
      [+a, -b, d],
      [+a, 0, d],
      [+a, 0, 0],
      [-1, 0, 0],
      [0, vNorthEnd + b / 2],
      [1, vNorthEnd + b / 2],
      [1, vNorthEnd],
      [0, vNorthEnd]
    );
    for (let i = 0; i < STEPS; i++) {
      const tx = xOut[i + 1] - xOut[i];
      const ty = yOut[i + 1] - yOut[i];
      const tLen = Math.hypot(tx, ty);
      const nx = -ty / tLen;
      const ny = tx / tLen;
      addQuad(
        [xOut[i], yOut[i], 0],
        [xOut[i], yOut[i], d],
        [xOut[i + 1], yOut[i + 1], d],
        [xOut[i + 1], yOut[i + 1], 0],
        [nx, ny, 0],
        [0, vArch[i]],
        [1, vArch[i]],
        [1, vArch[i + 1]],
        [0, vArch[i + 1]]
      );
    }
    for (let i = 0; i < STEPS; i++) {
      const tx = xIn[i + 1] - xIn[i];
      const ty = yIn[i + 1] - yIn[i];
      const tLen = Math.hypot(tx, ty);
      const nx = ty / tLen;
      const ny = -tx / tLen;
      addQuad(
        [xIn[i], yIn[i], d],
        [xIn[i], yIn[i], 0],
        [xIn[i + 1], yIn[i + 1], 0],
        [xIn[i + 1], yIn[i + 1], d],
        [nx, ny, 0],
        [1, vArch[i]],
        [0, vArch[i]],
        [0, vArch[i + 1]],
        [1, vArch[i + 1]]
      );
    }
    addQuad(
      [-(a + w), -b, 0],
      [-a, -b, 0],
      [-a, -b, d],
      [-(a + w), -b, d],
      [0, -1, 0],
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    );
    addQuad(
      [+a, -b, 0],
      [+(a + w), -b, 0],
      [+(a + w), -b, d],
      [+a, -b, d],
      [0, -1, 0],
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
  function createEMSTunnel(brick, roadMat, curbStoneMat) {
    const group = new THREE.Group();
    group.name = "EastRoadOutOfTownTunnel";
    const wallMat = brick.clone();
    wallMat.side = THREE.DoubleSide;
    if (wallMat.color) wallMat.color.set(9015964);
    const glow = new THREE.MeshBasicMaterial({ color: 16638023, fog: false });
    const portalGoldMat = new THREE.MeshBasicMaterial({ map: darkGoldTrimTex, side: THREE.DoubleSide, fog: false });
    const portalArchMat = darkGoldTrimMat;
    const geometries = [];
    const box = (x, y, z, w, h, d, material) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      if (material === wallMat) {
        const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const wx = x + p.getX(i), wy = y + p.getY(i), wz = z + p.getZ(i);
          uv.setXY(i, Math.abs(n.getX(i)) > 0.5 ? (wz + 80) / 12 : (wx + 93) / 12, Math.abs(n.getY(i)) > 0.5 ? (wz + 80) / 12 : wy / 12);
        }
        uv.needsUpdate = true;
      }
      geometries.push(geo);
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      group.add(m);
      return m;
    };
    if (roadMat) {
      const tunnelRoadGeo = new THREE.PlaneGeometry(62, 8);
      const trp = tunnelRoadGeo.attributes.position;
      const truv = tunnelRoadGeo.attributes.uv;
      if (trp && truv) {
        for (let i = 0; i < trp.count; i++) {
          const wx = 58 + trp.getX(i);
          const wz = -29 - trp.getY(i);
          truv.setXY(i, (wx + 93) / 4, (wz + 80) / 4);
        }
        truv.needsUpdate = true;
      }
      geometries.push(tunnelRoadGeo);
      const tunnelRoadMesh = new THREE.Mesh(tunnelRoadGeo, roadMat);
      tunnelRoadMesh.rotation.x = -Math.PI / 2;
      tunnelRoadMesh.position.set(58, 4e-3, -29);
      group.add(tunnelRoadMesh);
    }
    const tunnelShellGeo = createContinuousTunnelShell("X", -29, 27, 89);
    geometries.push(tunnelShellGeo);
    const tunnelShellMesh = new THREE.Mesh(tunnelShellGeo, wallMat);
    group.add(tunnelShellMesh);
    const portalCasingGeo = createTunnelPortalCasingGeometry(4, 3.4, 0.28, 0.12, 48);
    geometries.push(portalCasingGeo);
    const portalCasing = new THREE.Mesh(portalCasingGeo, portalArchMat);
    portalCasing.position.set(27, 3.4, -29);
    portalCasing.rotation.y = -Math.PI / 2;
    group.add(portalCasing);
    for (const x of [31, 41, 51, 61, 71, 81]) {
      box(x, 6.7, -29, 0.7, 0.05, 0.36, portalGoldMat);
      box(x, 6.66, -29, 0.55, 0.02, 0.26, glow);
    }
    const black = new THREE.MeshBasicMaterial({ color: 0, fog: false });
    box(89, 3.4, -29, 0.14, 6.8, 8.5, black);
    const canvas = document.createElement("canvas");
    canvas.width = 4096;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#120e09";
    ctx.fillRect(0, 0, 4096, 512);
    ctx.fillStyle = "#1c140a";
    ctx.fillRect(20, 20, 4056, 472);
    ctx.strokeStyle = "#b88232";
    ctx.lineWidth = 24;
    ctx.strokeRect(16, 16, 4064, 480);
    ctx.strokeStyle = "rgba(254, 240, 138, 0.75)";
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 4024, 440);
    ctx.font = "900 310px 'Cinzel', 'Times New Roman', Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 8;
    const textGrad = ctx.createLinearGradient(0, 110, 0, 410);
    textGrad.addColorStop(0, "#fffbeb");
    textGrad.addColorStop(0.3, "#fef08a");
    textGrad.addColorStop(0.7, "#fde047");
    textGrad.addColorStop(1, "#d4af37");
    ctx.fillStyle = textGrad;
    ctx.fillText("COME BACK SOON", 2048, 265);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#5e401b";
    ctx.lineWidth = 6;
    ctx.strokeText("COME BACK SOON", 2048, 265);
    const drawStar = (sx, sy, r) => {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      let rot = -Math.PI / 2;
      const step = Math.PI / 5;
      ctx.moveTo(sx, sy - r);
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(sx + Math.cos(rot) * r, sy + Math.sin(rot) * r);
        rot += step;
        ctx.lineTo(sx + Math.cos(rot) * (r * 0.45), sy + Math.sin(rot) * (r * 0.45));
        rot += step;
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#5e401b";
      ctx.lineWidth = 4;
      ctx.stroke();
    };
    drawStar(480, 265, 54);
    drawStar(3616, 265, 54);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(120, 255);
    ctx.lineTo(380, 255);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(120, 275);
    ctx.lineTo(380, 275);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3716, 255);
    ctx.lineTo(3976, 255);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3716, 275);
    ctx.lineTo(3976, 275);
    ctx.stroke();
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
    const arcSteps = 48;
    const arcSpan = 1.3;
    const halfSpan = arcSpan / 2;
    const rInZ = 4.45, rInY = 3.75, rOutZ = 5.65, rOutY = 4.95;
    const bannerGeo = new THREE.BufferGeometry();
    const bPositions = new Float32Array((arcSteps + 1) * 2 * 3);
    const bUvs = new Float32Array((arcSteps + 1) * 2 * 2);
    const bIndices = [];
    for (let i = 0; i <= arcSteps; i++) {
      const t = i / arcSteps;
      const phi = -halfSpan + t * arcSpan;
      const sinP = Math.sin(phi), cosP = Math.cos(phi);
      const idxIn = i * 2;
      bPositions[idxIn * 3] = 26.96;
      bPositions[idxIn * 3 + 1] = 3.4 + rInY * cosP;
      bPositions[idxIn * 3 + 2] = -29 + rInZ * sinP;
      bUvs[idxIn * 2] = t;
      bUvs[idxIn * 2 + 1] = 0;
      const idxOut = i * 2 + 1;
      bPositions[idxOut * 3] = 26.96;
      bPositions[idxOut * 3 + 1] = 3.4 + rOutY * cosP;
      bPositions[idxOut * 3 + 2] = -29 + rOutZ * sinP;
      bUvs[idxOut * 2] = t;
      bUvs[idxOut * 2 + 1] = 1;
      if (i < arcSteps) {
        const v1 = i * 2, v2 = i * 2 + 1, v3 = (i + 1) * 2, v4 = (i + 1) * 2 + 1;
        bIndices.push(v1, v3, v2, v2, v3, v4);
      }
    }
    bannerGeo.setAttribute("position", new THREE.BufferAttribute(bPositions, 3));
    bannerGeo.setAttribute("uv", new THREE.BufferAttribute(bUvs, 2));
    bannerGeo.setIndex(bIndices);
    bannerGeo.computeVertexNormals();
    geometries.push(bannerGeo);
    const sign = new THREE.Mesh(bannerGeo, signMat);
    group.add(sign);
    const movement = (p, c, r = 0.35) => {
      if (p.x < 27 && c.x < 27) return null;
      const crossingPortal = c.x < 27 && p.x >= 27 || c.x >= 27 && p.x < 27;
      if (crossingPortal) {
        const inOpening = p.z >= -33 + r && p.z <= -25 - r;
        if (!inOpening || p.y > 6.8) return true;
        return false;
      }
      if (p.x >= 27) {
        if (p.y > 6.8 || p.z < -33 + r || p.z > -25 - r || p.x > 88.5 - r) return true;
        return false;
      }
      return null;
    };
    const dispose = () => {
      group.removeFromParent();
      geometries.forEach((g) => g.dispose());
      [wallMat, glow, black, signMat, portalGoldMat].forEach((m) => m.dispose());
      texture.dispose();
    };
    return { group, movement, dispose };
  }
  function createSouthTunnel(brick, roadMat, curbStoneMat) {
    const group = new THREE.Group();
    group.name = "SouthRoadOutOfTownTunnel";
    const wallMat = brick.clone();
    wallMat.side = THREE.DoubleSide;
    if (wallMat.color) wallMat.color.set(9015964);
    const glow = new THREE.MeshBasicMaterial({ color: 16638023, fog: false });
    const portalGoldMat = new THREE.MeshBasicMaterial({ map: darkGoldTrimTex, side: THREE.DoubleSide, fog: false });
    const portalArchMat = darkGoldTrimMat;
    const geometries = [];
    const box = (x, y, z, w, h, d, material) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      if (material === wallMat) {
        const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const wx = x + p.getX(i), wy = y + p.getY(i), wz = z + p.getZ(i);
          uv.setXY(i, Math.abs(n.getZ(i)) > 0.5 ? (wx + 93) / 12 : (wz + 80) / 12, Math.abs(n.getY(i)) > 0.5 ? (wx + 93) / 12 : wy / 12);
        }
        uv.needsUpdate = true;
      }
      geometries.push(geo);
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      group.add(m);
      return m;
    };
    if (roadMat) {
      const tunnelRoadGeo = new THREE.PlaneGeometry(8, 44);
      const trp = tunnelRoadGeo.attributes.position;
      const truv = tunnelRoadGeo.attributes.uv;
      if (trp && truv) {
        for (let i = 0; i < trp.count; i++) {
          const wx = -44 + trp.getX(i);
          const wz = 62 - trp.getY(i);
          truv.setXY(i, (wx + 93) / 4, (wz + 80) / 4);
        }
        truv.needsUpdate = true;
      }
      geometries.push(tunnelRoadGeo);
      const tunnelRoadMesh = new THREE.Mesh(tunnelRoadGeo, roadMat);
      tunnelRoadMesh.rotation.x = -Math.PI / 2;
      tunnelRoadMesh.position.set(-44, 4e-3, 62);
      group.add(tunnelRoadMesh);
    }
    const southTunnelShellGeo = createContinuousTunnelShell("Z", -44, 40, 84);
    geometries.push(southTunnelShellGeo);
    const southTunnelShellMesh = new THREE.Mesh(southTunnelShellGeo, wallMat);
    group.add(southTunnelShellMesh);
    const portalCasingGeo = createTunnelPortalCasingGeometry(4, 3.4, 0.28, 0.12, 48);
    geometries.push(portalCasingGeo);
    const portalCasing = new THREE.Mesh(portalCasingGeo, portalArchMat);
    portalCasing.position.set(-44, 3.4, 40);
    portalCasing.rotation.y = Math.PI;
    group.add(portalCasing);
    for (const z of [42, 50, 58, 66, 74, 82]) {
      box(-44, 6.7, z, 0.36, 0.05, 0.7, portalGoldMat);
      box(-44, 6.66, z, 0.26, 0.02, 0.55, glow);
    }
    const black = new THREE.MeshBasicMaterial({ color: 0, fog: false });
    box(-44, 3.5, 84, 8.5, 7, 0.2, black);
    const canvas = document.createElement("canvas");
    canvas.width = 4096;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#120e09";
    ctx.fillRect(0, 0, 4096, 512);
    ctx.fillStyle = "#1c140a";
    ctx.fillRect(20, 20, 4056, 472);
    ctx.strokeStyle = "#b88232";
    ctx.lineWidth = 24;
    ctx.strokeRect(16, 16, 4064, 480);
    ctx.strokeStyle = "rgba(254, 240, 138, 0.75)";
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 4024, 440);
    ctx.font = "900 310px 'Cinzel', 'Times New Roman', Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 8;
    const textGrad = ctx.createLinearGradient(0, 110, 0, 410);
    textGrad.addColorStop(0, "#fffbeb");
    textGrad.addColorStop(0.3, "#fef08a");
    textGrad.addColorStop(0.7, "#fde047");
    textGrad.addColorStop(1, "#d4af37");
    ctx.fillStyle = textGrad;
    ctx.fillText("COME BACK SOON", 2048, 265);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#5e401b";
    ctx.lineWidth = 6;
    ctx.strokeText("COME BACK SOON", 2048, 265);
    const drawStar = (sx, sy, r) => {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      let rot = -Math.PI / 2;
      const step = Math.PI / 5;
      ctx.moveTo(sx, sy - r);
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(sx + Math.cos(rot) * r, sy + Math.sin(rot) * r);
        rot += step;
        ctx.lineTo(sx + Math.cos(rot) * (r * 0.45), sy + Math.sin(rot) * (r * 0.45));
        rot += step;
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#5e401b";
      ctx.lineWidth = 4;
      ctx.stroke();
    };
    drawStar(480, 265, 54);
    drawStar(3616, 265, 54);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(120, 255);
    ctx.lineTo(380, 255);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(120, 275);
    ctx.lineTo(380, 275);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3716, 255);
    ctx.lineTo(3976, 255);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3716, 275);
    ctx.lineTo(3976, 275);
    ctx.stroke();
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
    const arcSteps = 48;
    const arcSpan = 1.3;
    const halfSpan = arcSpan / 2;
    const rInX = 4.45, rInY = 3.75, rOutX = 5.65, rOutY = 4.95;
    const bannerGeo = new THREE.BufferGeometry();
    const bPositions = new Float32Array((arcSteps + 1) * 2 * 3);
    const bUvs = new Float32Array((arcSteps + 1) * 2 * 2);
    const bIndices = [];
    for (let i = 0; i <= arcSteps; i++) {
      const t = i / arcSteps;
      const phi = -halfSpan + t * arcSpan;
      const sinP = Math.sin(phi), cosP = Math.cos(phi);
      const idxIn = i * 2;
      bPositions[idxIn * 3] = -44 - rInX * sinP;
      bPositions[idxIn * 3 + 1] = 3.4 + rInY * cosP;
      bPositions[idxIn * 3 + 2] = 39.96;
      bUvs[idxIn * 2] = t;
      bUvs[idxIn * 2 + 1] = 0;
      const idxOut = i * 2 + 1;
      bPositions[idxOut * 3] = -44 - rOutX * sinP;
      bPositions[idxOut * 3 + 1] = 3.4 + rOutY * cosP;
      bPositions[idxOut * 3 + 2] = 39.96;
      bUvs[idxOut * 2] = t;
      bUvs[idxOut * 2 + 1] = 1;
      if (i < arcSteps) {
        const v1 = i * 2, v2 = i * 2 + 1, v3 = (i + 1) * 2, v4 = (i + 1) * 2 + 1;
        bIndices.push(v1, v2, v3, v2, v4, v3);
      }
    }
    bannerGeo.setAttribute("position", new THREE.BufferAttribute(bPositions, 3));
    bannerGeo.setAttribute("uv", new THREE.BufferAttribute(bUvs, 2));
    bannerGeo.setIndex(bIndices);
    bannerGeo.computeVertexNormals();
    geometries.push(bannerGeo);
    const sign = new THREE.Mesh(bannerGeo, signMat);
    group.add(sign);
    const movement = (p, c, r = 0.35) => {
      if (p.z < 40 && c.z < 40) return null;
      const crossingPortal = c.z < 40 && p.z >= 40 || c.z >= 40 && p.z < 40;
      if (crossingPortal) {
        const inOpening = p.x >= -48 + r && p.x <= -40 - r;
        if (!inOpening || p.y > 6.8) return true;
        return false;
      }
      if (p.z >= 40) {
        if (p.y > 6.8 || p.x < -48 + r || p.x > -40 - r || p.z > 83.5 - r) return true;
        return false;
      }
      return null;
    };
    const dispose = () => {
      group.removeFromParent();
      geometries.forEach((g) => g.dispose());
      [wallMat, glow, black, signMat, portalGoldMat].forEach((m) => m.dispose());
      texture.dispose();
    };
    return { group, movement, dispose };
  }
  function createWestTunnel(brick, roadMat, curbStoneMat) {
    const group = new THREE.Group();
    group.name = "WestRoadOutOfTownTunnel";
    const wallMat = brick.clone();
    wallMat.side = THREE.DoubleSide;
    if (wallMat.color) wallMat.color.set(9015964);
    const glow = new THREE.MeshBasicMaterial({ color: 16638023, fog: false });
    const portalGoldMat = new THREE.MeshBasicMaterial({ map: darkGoldTrimTex, side: THREE.DoubleSide, fog: false });
    const portalArchMat = darkGoldTrimMat;
    const geometries = [];
    const box = (x, y, z, w, h, d, material) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      if (material === wallMat) {
        const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const wx = x + p.getX(i), wy = y + p.getY(i), wz = z + p.getZ(i);
          uv.setXY(i, Math.abs(n.getX(i)) > 0.5 ? (wz + 80) / 12 : (wx + 93) / 12, Math.abs(n.getY(i)) > 0.5 ? (wz + 80) / 12 : wy / 12);
        }
        uv.needsUpdate = true;
      }
      geometries.push(geo);
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      group.add(m);
      return m;
    };
    if (roadMat) {
      const tunnelRoadGeo = new THREE.PlaneGeometry(62, 7.56);
      const trp = tunnelRoadGeo.attributes.position;
      const truv = tunnelRoadGeo.attributes.uv;
      if (trp && truv) {
        for (let i = 0; i < trp.count; i++) {
          const wx = -124 + trp.getX(i);
          const wz = -7 - trp.getY(i);
          truv.setXY(i, (wx + 93) / 4, (wz + 80) / 4);
        }
        truv.needsUpdate = true;
      }
      geometries.push(tunnelRoadGeo);
      const tunnelRoadMesh = new THREE.Mesh(tunnelRoadGeo, roadMat);
      tunnelRoadMesh.rotation.x = -Math.PI / 2;
      tunnelRoadMesh.position.set(-124, 4e-3, -7);
      group.add(tunnelRoadMesh);
    }
    const tunnelShellGeo = createContinuousTunnelShell("X", -7, -155, -93, 3.78, 3.4, 3.4);
    geometries.push(tunnelShellGeo);
    const tunnelShellMesh = new THREE.Mesh(tunnelShellGeo, wallMat);
    group.add(tunnelShellMesh);
    const portalCasingGeo = createTunnelPortalCasingGeometry(3.78, 3.4, 0.28, 0.12, 48);
    geometries.push(portalCasingGeo);
    const portalCasing = new THREE.Mesh(portalCasingGeo, portalArchMat);
    portalCasing.position.set(-93, 3.4, -7);
    portalCasing.rotation.y = Math.PI / 2;
    group.add(portalCasing);
    for (const x of [-97, -107, -117, -127, -137, -147]) {
      box(x, 6.7, -7, 0.7, 0.05, 0.36, portalGoldMat);
      box(x, 6.66, -7, 0.55, 0.02, 0.26, glow);
    }
    const black = new THREE.MeshBasicMaterial({ color: 0, fog: false });
    box(-155, 3.4, -7, 0.14, 6.8, 8.5, black);
    const canvas = document.createElement("canvas");
    canvas.width = 4096;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#120e09";
    ctx.fillRect(0, 0, 4096, 512);
    ctx.fillStyle = "#1c140a";
    ctx.fillRect(20, 20, 4056, 472);
    ctx.strokeStyle = "#b88232";
    ctx.lineWidth = 24;
    ctx.strokeRect(16, 16, 4064, 480);
    ctx.strokeStyle = "rgba(254, 240, 138, 0.75)";
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 4024, 440);
    ctx.font = "900 310px 'Cinzel', 'Times New Roman', Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 8;
    const textGrad = ctx.createLinearGradient(0, 110, 0, 410);
    textGrad.addColorStop(0, "#fffbeb");
    textGrad.addColorStop(0.3, "#fef08a");
    textGrad.addColorStop(0.7, "#fde047");
    textGrad.addColorStop(1, "#d4af37");
    ctx.fillStyle = textGrad;
    ctx.fillText("COME BACK SOON", 2048, 265);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#5e401b";
    ctx.lineWidth = 6;
    ctx.strokeText("COME BACK SOON", 2048, 265);
    const drawStar = (sx, sy, r) => {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      let rot = -Math.PI / 2;
      const step = Math.PI / 5;
      ctx.moveTo(sx, sy - r);
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(sx + Math.cos(rot) * r, sy + Math.sin(rot) * r);
        rot += step;
        ctx.lineTo(sx + Math.cos(rot) * (r * 0.45), sy + Math.sin(rot) * (r * 0.45));
        rot += step;
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#5e401b";
      ctx.lineWidth = 4;
      ctx.stroke();
    };
    drawStar(480, 265, 54);
    drawStar(3616, 265, 54);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(120, 255);
    ctx.lineTo(380, 255);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(120, 275);
    ctx.lineTo(380, 275);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3716, 255);
    ctx.lineTo(3976, 255);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3716, 275);
    ctx.lineTo(3976, 275);
    ctx.stroke();
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
    const arcSteps = 48;
    const arcSpan = 1.3;
    const halfSpan = arcSpan / 2;
    const rInZ = 4.23, rInY = 3.75, rOutZ = 5.43, rOutY = 4.95;
    const bannerGeo = new THREE.BufferGeometry();
    const bPositions = new Float32Array((arcSteps + 1) * 2 * 3);
    const bUvs = new Float32Array((arcSteps + 1) * 2 * 2);
    const bIndices = [];
    for (let i = 0; i <= arcSteps; i++) {
      const t = i / arcSteps;
      const phi = -halfSpan + t * arcSpan;
      const sinP = Math.sin(phi), cosP = Math.cos(phi);
      const idxIn = i * 2;
      bPositions[idxIn * 3] = -92.96;
      bPositions[idxIn * 3 + 1] = 3.4 + rInY * cosP;
      bPositions[idxIn * 3 + 2] = -7 - rInZ * sinP;
      bUvs[idxIn * 2] = t;
      bUvs[idxIn * 2 + 1] = 0;
      const idxOut = i * 2 + 1;
      bPositions[idxOut * 3] = -92.96;
      bPositions[idxOut * 3 + 1] = 3.4 + rOutY * cosP;
      bPositions[idxOut * 3 + 2] = -7 - rOutZ * sinP;
      bUvs[idxOut * 2] = t;
      bUvs[idxOut * 2 + 1] = 1;
      if (i < arcSteps) {
        const v1 = i * 2, v2 = i * 2 + 1, v3 = (i + 1) * 2, v4 = (i + 1) * 2 + 1;
        bIndices.push(v1, v2, v3, v2, v4, v3);
      }
    }
    bannerGeo.setAttribute("position", new THREE.BufferAttribute(bPositions, 3));
    bannerGeo.setAttribute("uv", new THREE.BufferAttribute(bUvs, 2));
    bannerGeo.setIndex(bIndices);
    bannerGeo.computeVertexNormals();
    geometries.push(bannerGeo);
    const sign = new THREE.Mesh(bannerGeo, signMat);
    group.add(sign);
    const movement = (p, c, r = 0.35) => {
      if (p.x > -93 && c.x > -93) return null;
      const crossingPortal = c.x > -93 && p.x <= -93 || c.x <= -93 && p.x > -93;
      if (crossingPortal) {
        const inOpening = p.z >= -10.78 + r && p.z <= -3.22 - r;
        if (!inOpening || p.y > 6.8) return true;
        return false;
      }
      if (p.x <= -93) {
        if (p.y > 6.8 || p.z < -10.78 + r || p.z > -3.22 - r || p.x < -154.5 + r) return true;
        return false;
      }
      return null;
    };
    const dispose = () => {
      group.removeFromParent();
      geometries.forEach((g) => g.dispose());
      [wallMat, glow, black, signMat, portalGoldMat].forEach((m) => m.dispose());
      texture.dispose();
    };
    return { group, movement, dispose };
  }
  function createTunnelLinks() {
    let cooldown = 0;
    return { transfer(previous, current, yaw, now) {
      if (now < cooldown || current.y < 1.5 || current.y > 3) return null;
      let position, rotation = 0;
      if (previous.x < 70 && current.x >= 70 && Math.abs(current.z + 29) < 3.2) {
        position = new THREE.Vector3(-44 + (current.z + 29), 2, 66);
        rotation = Math.PI / 2;
      } else if (previous.z < 70 && current.z >= 70 && Math.abs(current.x + 44) < 3.2) {
        position = new THREE.Vector3(66, 2, -29 + (current.x + 44));
        rotation = -Math.PI / 2;
      }
      if (!position) return null;
      cooldown = now + 2;
      return { position, yaw: yaw + rotation };
    } };
  }
  return { buildWest, buildWalls, createEMSTunnel, createSouthTunnel, createWestTunnel, createTunnelLinks };
}
