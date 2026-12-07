# Sunset 76 · Yellow Annex
A procedural 1970s hotel maze for the dome’s upper floor. It pins the player at the upper centre and moves the room around them. The camera can still look freely. Normal movement input shifts the corridor; the HUD also offers four shifts and two room turns. **Options** has a direction clue, a new layout and an exit. The objective is Room 76. Exit restores the exact original selector position and view.

## Floor and movement
The stationary eye position is the existing dome local upper floor plus a 25 mm floor finish and 2 m eye height. A 9×9 connected grid has 81 cells, seven extra loops, and a reachable farthest destination. Swept movement collides against virtual walls; the roof shell and woodland do not participate while the show is active. The 1.8-metre cells leave clearance for the rebuilt shallow check-in hatch and picture frames.

## Project asset reuse
- From retro-road/sunset-76/hotel-lobby/lobbydeco.glb: the original black terrazzo, walnut, gold weave, black/gold tracery, clock, Check In sign, hotel poster, room directory, and events card. The signs are repackaged upright for wall mounting.
- The rotary phone and coffee brewer come from retro-road/wall_phone.glb and retro-road/coffee_brewer.glb. Both are resized into shallow pockets instead of full-sized hotel furniture.
- The original Delyria Delights 1970s sold-out insert is a framed passing detail.
- The tobacco-yellow repeating wallpaper, black and brass guest doors, fluorescent strips, and shallow reception hatch are original procedural pieces. Missing remote dressing has a fallback.

## QA
Run node dots/tests/yellow-annex.test.mjs for 100 seeded layouts and swept-wall checks. Run node dots/tests/yellow-annex-browser.mjs with DOME_THREE_ROOT and PLAYWRIGHT_MODULE. The browser fixture needs the real dome and woodland assets; optionally use DOME_ASSET_ROOT for a separate full dots/ checkout and MAZE_PROP_ROOT for local copies of the three external assets. The fixture selects the maze, renders the room with its real props, walks the full seeded route while asserting the camera never drifts from centre, rotates, shuffles, and restores the rail pose on exit. Live Flow input is a separate check.
