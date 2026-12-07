# Sunset 76 · Yellow Annex
A procedural 1970s hotel maze for the dome’s upper floor. It pins the player at the upper centre and moves the room around them. The camera can still look freely. Normal movement input shifts the corridor; the HUD also offers four shifts and two room turns. **Options** has a direction clue, a new layout and an exit. The objective is Room 76. Exit restores the exact original selector position and view.

## Floor and movement
The stationary eye position is the existing dome local upper floor plus a 25 mm floor finish and 2 m eye height. A 9×9 connected grid has 81 cells, seven extra loops, and a reachable farthest destination. Swept movement collides against virtual walls; the roof shell and woodland do not participate while the show is active. The 1.8-metre cells leave clearance for the rebuilt shallow check-in hatch and picture frames.

## Project asset reuse
- From retro-road/sunset-76/hotel-lobby/lobbydeco.glb: the original black terrazzo, walnut, and gold weave. These are building finishes, not wall art.
- The rotary phone and coffee brewer come from retro-road/wall_phone.glb and retro-road/coffee_brewer.glb. Both are resized into shallow pockets instead of full-sized hotel furniture.
- The selection board, six graphic wall plates, ceiling tracery and all 151 exhibit cards use original 1970s geodesic screenprints. The decorative images use six period palettes and eight lattice silhouettes. No old portraits, adverts or decorative graphics are loaded.
- The tobacco-yellow repeating wallpaper, black and brass guest doors, fluorescent strips, and shallow reception hatch are original procedural pieces. Missing remote dressing has a fallback.

## QA
Run node dots/tests/yellow-annex.test.mjs for 100 seeded layouts and swept-wall checks. Run node dots/tests/yellow-annex-browser.mjs with DOME_THREE_ROOT and PLAYWRIGHT_MODULE. The browser fixture needs the real dome and woodland assets; optionally use DOME_ASSET_ROOT for a separate full dots/ checkout and MAZE_PROP_ROOT for local copies of the two external props. The fixture selects the maze, renders the room with its real props, walks the full seeded route while asserting the camera never drifts from centre, rotates, shuffles, and restores the rail pose on exit. Live Flow input is a separate check.

## Mirror frames
The installed maze scatters frames over the route on qualifying wall faces instead of adding floor obstacles. Wall selection changes with the maze seed. Open a frame to swap the picture through the Flow image SDK or make a song. A swap generates a fresh psychedelic variation of the same abstract form and palette; it never cycles archive pictures. It changes matching frames for this runtime only. Printed art is seeded by exhibit ID and produced on demand. The archive titles and SSAVB are unchanged; the original Mirror gallery and its artwork are independent of the maze.

The public archive deliberately contains only display artwork, fictional exhibit titles, the collection label, Idol look locks and SSAVB. It contains no access tokens, private GitHub URLs, original generation prompts, full persona profiles or coordinates. No GitHub sign-in is required to view it in the maze. Loading a show does not generate media; a visitor must click a generation button.

### Flow’s side
Keep the already-wired audiobook options (generateSong, play, stop). Those handle the same scoped music playback. To enable the picture button, pass the existing host Flow SDK generateImage into createDotsDome without exposing any key. Use the host's existing SDK import, e.g.:

    createDotsDome({
      ...existingDomeOptions,
      mirror: {
        generateImage: ({prompt, aspectRatio}) =>
          generateImage({prompt, aspectRatio}),
      },
    });

Alternatively add generateImage to the existing audiobook services object; the runtime accepts that too. It expects Flow’s normal imageUrl result. The external dome module does not import the SDK. Until the host passes that one function, visitors can still browse the geodesic prints and copy the image prompt. Song generation sends the selected subject’s complete SSAVB as soundPrompt (one call per subject per loaded runtime, replay uses the saved clip). Departing the show stops only its scoped song and ignores any generation resolving after exit.

The browser QA uses the full public archive with mock Flow services. It checks exhibit selection, keeping the subject unchanged when swapping, exact SSAVB submission, geodesic prompt constraints, no original image requests, picture replacement, one generation with replay, and owned playback cleanup on exit. This does not exercise paid generation.
