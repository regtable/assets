# Paste into the Sunset 76 Flow project

Replace only the existing **hospital interior** with the rebuilt Sunset 76 Medical Centre. Load this combined GLB once, inside the existing hospital's interior group:

- Asset: https://raw.githubusercontent.com/regtable/assets/main/retro-road/harmony-hospital/interior/hospital-fire-station.glb
- Layout: https://raw.githubusercontent.com/regtable/assets/main/retro-road/harmony-hospital/interior/layout.json

Use position `(-73, 0, 20)`, scale `1`, rotation `0`, Y-up. Keep the existing exterior shell, both exterior entrances, roof, helipad, ambulance and helicopter logic, and any separate fire-station or fire-truck logic unchanged. There are three triage rooms on the lower level and two operating theatres plus three private healing rooms on the upper level. The GLB's legacy filename does not mean that it still contains a fire station.

Remove the previous **hospital interior** meshes and their colliders before mounting the replacement. Stop loading old `fire-station-upper.glb` and `stairs-and-pole.glb` for this building, and remove the hospital's pole interaction, trigger and hole. Never load the combined GLB on top of the split models. If the host genuinely requires separate loads, use only the matching `hospital-ground.glb`, `hospital-upper.glb` and `hospital-stairs.glb` from the same directory and version.

Use `Hospital_Ground`, `Hospital_Upper` and `Hospital_Stairs` for scene management. Use the JSON's `walkable_slabs`, `stairs.treads`, `stairs.half_landing` and `stairs.top_threshold` for height support and `static_boxes` as starting hints for new collision. Keep floor and stair support active throughout room transitions and upstairs visual culling; at Y=6 the upper deck also forms the downstairs ceiling. The stair treads at the stair opening determine the player's height on both flights. Don't put a full flat collision slab across the stair opening. Door nodes and clips are listed under `doors`; use the eight named `*_Open` clips (1.25 s), reverse for closing, and move each door's collision with its hinge. Keep the existing host's occupancy and lighting path; fixtures in the GLB are emissive geometry.

For any game healing interaction, use `Healing_01_BedAnchor` through `Healing_03_BedAnchor` and the corresponding `rooms[].bedside` approach points. Call an existing host healing mechanic if the project already has one; otherwise leave the beds visual. The GLB does not implement healing or change gameplay state.

Check both entrances, both flights up and down, all eight doors, approach routes to the beds, and the old pole location (which should now be an ordinary upper floor). Check that the ambulance, helicopter and separate fire-truck dispatch still work. No need to change any other area.
