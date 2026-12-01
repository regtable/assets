// Converted from the supplied bouncingClouds.ts; host provides its existing THREE instance.
export function createBouncingClouds(THREE, options = {}) {
const {Group,Mesh,MeshBasicMaterial,MeshStandardMaterial,SphereGeometry,CylinderGeometry,DoubleSide}=THREE;
const PASTEL_PALETTE = [
    new THREE.Color("#FBCFE8"), // Soft cotton candy pink
    new THREE.Color("#FDA4AF"), // Warm rosy blush pink
    new THREE.Color("#E9D5FF"), // Dreamy pastel lavender
    new THREE.Color("#BAE6FD"), // Soft baby sky blue
    new THREE.Color("#7DD3FC"), // Luminous light pastel blue
];
const _vTop = new THREE.Vector3();
const _vAttachLocal = new THREE.Vector3();
const _vAttachWorld = new THREE.Vector3();
const _cordDir = new THREE.Vector3();
const _upAxis = new THREE.Vector3(0, 1, 0);
function buildClouds(options = {}) {
    const root = new Group;
    root.name = "Hanging_Bouncing_Clouds_Suite";
    const ceilingY = options.ceilingY ?? 5.905;
    const globalScale = options.scale ?? 1;
    const disposableGeometries = [];
    const disposableMaterials = [];
    const rosetteMat = new MeshBasicMaterial({
        color: options.rosetteColor ?? "#F8909E",
        side: DoubleSide,
        fog: false
    });
    disposableMaterials.push(rosetteMat);
    function create3DCloudModel(scale, mat) {
        const cloud = new Group;
        const sc = scale * globalScale;
        const lobesData = [
            [0, 0, 0, 0.34 * sc, 1.25, 0.9],
            [-0.26 * sc, -0.03 * sc, 0, 0.25 * sc, 1.1, 0.95],
            [0.26 * sc, -0.03 * sc, 0, 0.25 * sc, 1.1, 0.95],
            [-0.14 * sc, 0.15 * sc, 0, 0.23 * sc, 1.05, 0.95],
            [0.14 * sc, 0.16 * sc, 0, 0.26 * sc, 1.05, 0.95],
            [0, -0.1 * sc, 0.08 * sc, 0.2 * sc, 1.2, 0.85],
            [-0.1 * sc, 0.03 * sc, -0.1 * sc, 0.23 * sc, 1, 1],
            [0.11 * sc, 0.04 * sc, -0.1 * sc, 0.23 * sc, 1, 1]
        ];
        lobesData.forEach(([lx, ly, lz, lr, sx, sy]) => {
            const geo = new SphereGeometry(lr, 20, 16);
            disposableGeometries.push(geo);
            const lobe = new Mesh(geo, mat);
            lobe.scale.set(sx, sy, 1);
            lobe.position.set(lx, ly, lz);
            cloud.add(lobe);
        });
        return cloud;
    }
    const cloudRigs = [];
    const defaultConfigs = [
        { name: "Center_Hero_Cloud", cordColor: "#FFFBEB", x: 0, z: 0, baseY: 4.35, scale: 1.3, phase: 0, speed: 2.1, amp: 0.048, swaySpeed: 1.1, swayAmp: 0.045, colorOffset: 0 },
        { name: "Northwest_Cloud", cordColor: "#E9D5FF", x: -3.1, z: -3.1, baseY: 4.45, scale: 1.05, phase: 1.4, speed: 2.5, amp: 0.04, swaySpeed: 1.4, swayAmp: 0.038, colorOffset: 2.8 },
        { name: "Northeast_Cloud", cordColor: "#FCE7F3", x: 3.1, z: -3.1, baseY: 4.4, scale: 1.1, phase: 2.8, speed: 1.8, amp: 0.044, swaySpeed: 0.9, swayAmp: 0.042, colorOffset: 5.6 },
        { name: "Southwest_Cloud", cordColor: "#CCFBF1", x: -3.1, z: 2.9, baseY: 4.42, scale: 1.08, phase: 4.1, speed: 2.3, amp: 0.038, swaySpeed: 1.3, swayAmp: 0.036, colorOffset: 8.4 },
        { name: "Southeast_Cloud", cordColor: "#FEF9C3", x: 2.9, z: 2.9, baseY: 4.38, scale: 1.12, phase: 5.3, speed: 2, amp: 0.042, swaySpeed: 1, swayAmp: 0.04, colorOffset: 11.2 }
    ];
    const configs = options.positions ?? defaultConfigs;
    configs.forEach((cfg) => {
        const cloudHolder = new Group;
        cloudHolder.name = cfg.name;
        cloudHolder.position.set(cfg.x, cfg.baseY, cfg.z);
        const cloudMat = new MeshStandardMaterial({
            color: "#FBCFE8",
            roughness: 0.65,
            metalness: 0.04
        });
        disposableMaterials.push(cloudMat);
        const cloudModel = create3DCloudModel(cfg.scale, cloudMat);
        cloudHolder.add(cloudModel);
        root.add(cloudHolder);
        const rosetteGeo = new CylinderGeometry(0.042, 0.042, 0.012, 16);
        disposableGeometries.push(rosetteGeo);
        const rosette = new Mesh(rosetteGeo, rosetteMat);
        rosette.position.set(cfg.x, ceilingY - 0.006, cfg.z);
        root.add(rosette);
        const pastelCordMat = new MeshStandardMaterial({
            color: cfg.cordColor,
            roughness: 0.45,
            metalness: 0.1
        });
        disposableMaterials.push(pastelCordMat);
        const effectiveScale = cfg.scale * globalScale;
        const initialTopY = cfg.baseY + 0.28 * effectiveScale;
        const baseCordLen = Math.max(0.1, ceilingY - initialTopY);
        const cordGeo = new CylinderGeometry(0.0035, 0.0035, baseCordLen, 8);
        disposableGeometries.push(cordGeo);
        const cord = new Mesh(cordGeo, pastelCordMat);
        cord.position.set(cfg.x, (ceilingY + initialTopY) / 2, cfg.z);
        root.add(cord);
        cloudRigs.push({
            cloudGroup: cloudHolder,
            cloudMat,
            cordMesh: cord,
            anchorX: cfg.x,
            anchorZ: cfg.z,
            ceilingY,
            baseY: cfg.baseY,
            effectiveScale,
            baseCordLength: baseCordLen,
            phase: cfg.phase,
            speed: cfg.speed,
            amp: cfg.amp,
            swaySpeed: cfg.swaySpeed,
            swayAmp: cfg.swayAmp,
            colorOffset: cfg.colorOffset ?? 0
        });
    });
    let elapsed = 0;
    return {
        group: root,
        update: (deltaSeconds) => {
            elapsed += deltaSeconds;
            const cycleDuration = 14;
            const numStops = PASTEL_PALETTE.length;
            cloudRigs.forEach((rig) => {
                const colorT = (elapsed + rig.colorOffset) % cycleDuration / cycleDuration;
                const floatIdx = colorT * numStops;
                const idx0 = Math.floor(floatIdx) % numStops;
                const idx1 = (idx0 + 1) % numStops;
                const frac = floatIdx - Math.floor(floatIdx);
                const smoothFrac = 0.5 - 0.5 * Math.cos(frac * Math.PI);
                rig.cloudMat.color.copy(PASTEL_PALETTE[idx0]).lerp(PASTEL_PALETTE[idx1], smoothFrac);
                const t = elapsed * rig.speed + rig.phase;
                const bounce = Math.sin(t) * rig.amp + Math.sin(t * 2) * (rig.amp * 0.2);
                rig.cloudGroup.position.y = rig.baseY + bounce;
                const swayZ = Math.sin(elapsed * rig.swaySpeed + rig.phase) * rig.swayAmp;
                const swayX = Math.cos(elapsed * (rig.swaySpeed * 0.8) + rig.phase) * (rig.swayAmp * 0.5);
                rig.cloudGroup.rotation.z = swayZ;
                rig.cloudGroup.rotation.x = swayX;
                _vAttachLocal.set(0, 0.28 * rig.effectiveScale, 0);
                _vAttachLocal.applyEuler(rig.cloudGroup.rotation);
                _vAttachWorld.copy(rig.cloudGroup.position).add(_vAttachLocal);
                _vTop.set(rig.anchorX, rig.ceilingY, rig.anchorZ);
                _cordDir.subVectors(_vTop, _vAttachWorld);
                const currentLength = Math.max(0.05, _cordDir.length());
                _cordDir.normalize();
                rig.cordMesh.position.set((rig.anchorX + _vAttachWorld.x) * 0.5, (rig.ceilingY + _vAttachWorld.y) * 0.5, (rig.anchorZ + _vAttachWorld.z) * 0.5);
                rig.cordMesh.scale.set(1, currentLength / rig.baseCordLength, 1);
                rig.cordMesh.quaternion.setFromUnitVectors(_upAxis, _cordDir);
            });
        },
        dispose: () => {
            if (root.parent) {
                root.parent.remove(root);
            }
            disposableGeometries.forEach((g) => g.dispose());
            disposableMaterials.forEach((m) => m.dispose());
            disposableGeometries.length = 0;
            disposableMaterials.length = 0;
            cloudRigs.length = 0;
        }
    };
}


return buildClouds(options);
}
export default createBouncingClouds;
