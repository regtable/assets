# Bootleg Bozos

A 1970s oxblood-and-cream panel van and its mustachioed record seller. The hand-painted sign reads **FREE VINYLS / NOTHING ORIGINAL**. The rear doors swing open onto crates of bootleg records; the seller opens his mac to show CDs, USB sticks and spoof LPs sewn into the lining. The products are fictional and use original graphics.

| Asset | What's in it |
| --- | --- |
| [Van GLB](bootleg-bozos-van.glb) | Parked by default. Four wheel pivots; six-second `RearDoors` open–hold–close clip. |
| [Bootlegger GLB](bootlegger.glb) | 11-joint skinned rig. Three-second `Idle` and six-second `CoatReveal`. The coat is fully open from 2.46 to 4.00 s. |
| [Rig and van source](bootleg-bozos-source.zip) | Editable Blender files and the builders. |
| [Preview](bootleg-bozos-preview.jpg) · [Coat reveal video](bootleg-bozos-reveal.mp4) | Actual exported assets imported and rendered together. No audio. [Coat stock close-up](bootlegger-open.jpg) · [cargo doors](van-cargo.jpg). |
| [Integration module](bootleg-bozos.mjs) · [Manifest](manifest.json) | Optional lightweight Three.js loader and named pivots. No auto-install. |

## Place it in Retro Road

Both assets are in metres, Y-up, facing +Z, with their origins at ground height. Start closed and parked. The suggested seller offset relative to the van is `[-1.92, 0, 0.96]`, with a yaw of `-0.34` radians. Wheels spin around their local X axes: `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, and `Wheel_RR`. If adding physics, use a simple parked chassis collider; treat the barn-door motion as visual or supply dedicated moving colliders. The module does not create colliders or change any existing manifest.

```js
import { createBootlegBozos } from './bootleg-bozos.mjs';

const bozos = await createBootlegBozos({
  THREE, loader: gltfLoader, parent: scene,
  position: [x, groundY, z], yaw: headingInRadians,
});

// Call from the host's own interaction handlers.
bozos.playReveal();
bozos.playRearDoors();

// Feed seconds from the host animation loop.
bozos.update(deltaSeconds);

// Call on unload.
bozos.dispose();
```

The optional `stock` descriptions and GBP display prices are flavour text only. Nothing charges, grants tracks, replaces shop stock, or touches the vinyl store. Wire the reveal to your host's own click target if desired.

The released pair was exercised through Three.js GLTFLoader and AnimationMixer for loading, idle and reveal, door hold/close, repeat protection and cleanup. The character's exported skin and reveal were also separately re-imported and checked in Blender. These are standalone checks; no live Flow placement was performed.
