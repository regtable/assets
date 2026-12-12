# Fire appliance authoring

`pickup.blend` and `pump.blend` are the editable masters for the rescue pickup and cab-over pumper published in [the vehicle refresh](https://github.com/regtable/assets/commit/e30d81c93de652c04df6342e1bdda24f092079a3). Open them directly for hand edits. They preserve the existing origin, wheel pivots and beacon meshes. The wheels and signals are driven by the original fleet code, not by new animation inside the truck GLBs.

## Rebuild without touching a live file

The builder keeps part of the original truck rig. Use the immutable pre-refresh models below, not `pickup.glb` or `pump.glb` from main. Tested with Blender 4.3.2. The lettering uses DejaVu Sans Bold when installed at the standard Linux path.

```sh
STOCK="$(mktemp -d)"
OUT="$(mktemp -d)"
BASE='https://raw.githubusercontent.com/regtable/assets/c5af355ee70c76fb8d2225f72b0dd4dba95152ac/retro-road/props/fire-appliances'
curl --fail --location "$BASE/pickup.glb" -o "$STOCK/pickup.glb"
curl --fail --location "$BASE/pump.glb" -o "$STOCK/pump.glb"
blender -b --python-exit-code 1 -P build_fire_fleet.py -- "$STOCK" "$OUT"
```

Add `pickup` or `pump` at the end to rebuild only that vehicle. The builder checks the stock hashes and refuses to overwrite an existing output. A wrong input or missing output argument fails before any authoring changes.

The [parking and dispatch contract](README-parking.md) is unchanged. The active manifest pins an immutable version of the fleet module and its relative GLBs; a separate release is required to activate a newly exported model. This authoring update does not change the running fleet.
