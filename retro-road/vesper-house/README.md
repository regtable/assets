# Vesper House · 1976

![Vesper House at dusk](vesper-exterior.jpg)

A fictional downtown skyscraper with smoked glass and bronze fins, an amber-lit street canopy, a wood-and-brass lobby, and a lift from the street to **The Lookout on 40**. The eight furnished layouts make 40 accessible floors and 160 openable rooms. This is an original city-game asset; no GTA assets or code are used.

**[Runtime kit ZIP](vesper-house-kit.zip)** · **[Editable Blender kit](vesper-house-source.zip)** · **[Interiors](floors/)** · **[Floor list and model manifest](manifest.json)**

| Assets | Contents |
|---|---|
| [Exterior GLB](vesper-shell.glb) | Ground origin, street elevation +Z; 138 m to roof deck, antenna above |
| [Lift GLB](vesper-lift.glb) | Cab, lined walls, panel, sliding cab gate leaves |
| [Eight floor GLBs](floors/) | Lobby/reception, office, hotel, service, recording studio, club, penthouse and observatory |
| [Three.js module](vesper-tower.mjs) | Mounting, on-demand floors, hinged room doors and interlocked lift motion |
| [Colliders](colliders.json) | Separate 2D walking footprints per layout; no whole-building collider |

[Street lobby](vesper-lobby.jpg) · [Lift](vesper-elevator.jpg) · [Velvet bar](vesper-club.jpg) · [Suite](vesper-suite.jpg)

## Integrate

Load the module through your project's normal JavaScript module pipeline; GitHub's raw URL for an `.mjs` serves text rather than a browser import MIME. For assets loaded separately, pass `manifestURL` as an absolute URL. It resolves the other assets relative to itself. Do not rescale or centre the GLBs. Units are metres, Y up, street +Z. Floor `n` sits at local `y = (n - 1) × 3.45`.

```js
import { createVesperTower } from './vesper-tower.mjs';

const tower = await createVesperTower({
  THREE, loader: gltfLoader, parent: scene,
  position: [worldX, finishedGroundY, worldZ], yaw,
  manifestURL: new URL('./manifest.json', import.meta.url).href,
});
let localXZ = [0, 14.35]; // in front of the street entrance
const getPlayerXZ = () => localXZ;

// Existing input submits a delta in tower-local XZ.
function frame(dt, localDelta) {
  localXZ = tower.movePlayer(localXZ, localDelta);
  tower.tick(dt, localXZ);
  camera.position.copy(tower.worldAt(localXZ, 1.64));
}

// From the landing, call the lift:
tower.requestDoors(true);
// Aiming at a nearby actual door / call button:
const result = tower.interact(raycaster); // host checks room ownership / nearer hits first
// From inside the open car, with an explicitly selected destination:
await tower.goTo(40, getPlayerXZ);
// Subscribe to status for your floor selector and indicators:
// const unsubscribe = tower.subscribe(status => updateYourHUD(status));
// On unload:
tower.dispose();
```

The module keeps one floor visible, fetches layouts when first visited, and caches layout meshes for reuse. The lift waits for the destination to load, closes both sets of gates, moves the cab and passenger elevation, and only opens when it reaches the new deck. The landing and cab leaves and four hinged door groups are real separate pieces. Their animation is driven by the included runtime, not baked into a GLB clip. The only vertical travel in this kit is by lift; street placement, external collision and host input remain yours.

If your host runs its own character motion, use `tower.walkBoxes()` as tower-local `[centreX, centreZ, width, depth, yawRadians]` footprints and `worldAt` for the rider height. Keep floor colliders scoped to the current deck, never register them at the same world transform on all 40 floors. Courtyard/world integration is not included.

**Validation:** Three.js loaded the real GLBs, travelled to every floor, walked into and back out of all 160 room entries, verified gate blocking and lift levelling, and recovered from a failed destination load. Run the bundled walkthrough to inspect the separate model and controls. No live Flow space was changed.
