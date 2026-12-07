# Sunset 76 Medical Centre

The Retro Road hospital replacement: three private triage rooms downstairs, two operating theatres and three private healing rooms upstairs. The upstairs station and fire pole are no longer part of the hospital.

| Current file | Contents |
| --- | --- |
| `hospital-fire-station.glb` | **Complete hospital**. The old URL is retained for compatibility; despite the filename it no longer contains a fire station. |
| `hospital-fire-station.blend` | Editable source for the replacement hospital, with furniture, separate door hinges and actions. |
| `hospital-ground.glb` | Ground floor, reception, waiting and triage. |
| `hospital-upper.glb` | Upper deck, theatres, nurses' station and healing rooms. |
| `hospital-stairs.glb` | Staircase and guards without a pole. |
| `layout.json` | Placement, walkable surfaces, doorway pivots, static collision hints and room/bed markers. |
| `hospital-qa.json` | Standalone Three.js asset checks. |
| `FLOW-ADDITION.md` | Paste-ready instructions for the Flow host. |
| `build_hospital.py` | Current Blender 4.3.2 generator. |

**Choose one load path:** the combined GLB, or all three current split GLBs. Do not load both. Do not combine the current hospital with `fire-station-upper.glb` or `stairs-and-pole.glb`. Those legacy files, their screenshots, the old verification JSON and old generator stay in the repo for reference. The original combined model and its matching layout/source remain at [the pre-renovation revision](https://github.com/regtable/assets/tree/406616dcf94cbeec664cd19aee5f9378d2922a5c/props/emergency-interior). Do not run the old generator in this directory; it produces the old hospital and fire station.

## Placement

Scale 1, no rotation, Y-up. Place all assets at world `(-73, 0, 20)`. Finished floors are Y=0 and Y=6. Preserve the outside shell, exterior doors, helipad, and independently loaded fire assets. The retained outside entrances are at `(-53, 0, 30)` and `(-83, 0, 0)`.

## Host integration

See [the Flow addition](FLOW-ADDITION.md). Model geometry, named anchors and door clips are included. Runtime walking, lighting, occupancy, moving-door collisions and healing effects belong to the host. Standalone QA checked door clips, stair support and open-door routes; live Flow was not tested.

## Rebuild

`blender -b --python-exit-code 1 --python build_hospital.py -- ./new-output`

Use a fresh output directory. The generator names its complete output `sunset-76-hospital.glb`, with the matching `.blend` and `hospital-layout.json`; the repo retains the original combined asset URLs. The split GLBs are named as above. Original and updated geometry are CC0.
