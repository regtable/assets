# Dome interiors and shows

## Active assignment for Dot — finish the sky dome

The visitor still sees continuous jitter after the constellation spheres and lighting update. Reproduce it, identify the cause, implement the repair and publish a testable release. Keep work inside the dome where possible. The owner will do the final in-space walkthrough.

1. Build a minimal browser scene using the published manifest, real sky module, catalogue and landscape. Exercise live sky, a frozen UTC time and the full guided tour. Compare a stationary camera, manual mouse/touch look and walking. Record frame intervals and camera, sky and body transforms around a visible jump. Repeat across a body refresh, a focus change and a show transition.
2. Trace camera ownership from the host into dome-runtime, the show director and the planetarium. Check for competing writes, repeated seating or restore calls, stale tour targets, time stepping and camera interpolation that changes with frame rate. Separately profile canvas texture uploads, ephemeris calculation, shader warmup and landscape loading. Use the measurements to distinguish transform jitter from dropped frames.
3. Fix the measured cause. With fixed time and a stationary viewer, projected star centres and lines should stay still across refreshes. In live and accelerated time, artwork, spheres, labels, planets and lines should track together through the sky. Test at 30 and 60 fps. Manual look must remain responsive. Confirm the gentle line pulse only changes opacity, stars remain visible with lines off, and Sun/Moon illumination follows altitude and lunar phase.
4. Walk the whole show flow. Enter through either doorway, select from the curved rail plates, choose live or curated, change observatory and UTC date, close the menus and run the 24-hour tour through its meteor and comet sequences back to system time. Exit to the plate position and heading, re-enter, and interrupt a transition. Verify the woodland, lake, black floor, collisions and controls switch and clean up correctly. Compare cold and warm transition timings.
5. Commit the fix and a reproducible regression check in this repo. Document how to run it from a fresh checkout with its dependencies. Record the reproduced cause, before/after measurements, tested modes and any live-only checks for the owner. Publish the tested runtime and update runtimeUrl in the manifest. Verify the raw main manifest resolves to that release and its relative imports load. Supply the release ID and a short in-space walkthrough. If access to the host is required to reproduce the issue, give the owner one precise observation or capture to collect and report which checks passed independently.

## Entry points and scope

- `dots/interiors.manifest.json` selects the default interior and lists available shows.
- `dots/dome-runtime.mjs` owns the dome shell, doorway occupancy, collision integration, cached interiors and holographic transitions.
- `dots/shows/dome-shows.mjs` owns the central physical selector and its isolated menu/Leave show control.
- `dots/shows/planetarium.mjs` owns the sky projection; `video360.mjs` owns an explicitly played 360 video.
- Dome changes must not alter other Copper Corner interiors, controls, audio or scene buttons.
- The on-site Flow agent is headless. It cannot inspect these external files or verify a live render. Inspect and test them yourself, then send exact OLD TEXT / NEW TEXT patches for the tiny site adapter only when it actually needs changing.

## Manifest-only additions

Use unique lowercase IDs. Set `enabled:false` until the asset is ready. Existing types:

1. `gltf`: `id`, `title`, `description`, `enabled`, `glb`, `collisions`.
2. `planetarium`: the above identity fields plus `stars`, `constellations`, `events`.
3. `video360`: the identity fields plus a direct, CORS-enabled, licensed equirectangular `videoUrl`; optional `loop`. Playback requires its Play button. A YouTube watch URL is not a direct video source.

Example new model interior:

```json
{"id":"zen-garden","title":"Zen garden","type":"gltf","enabled":true,"glb":"interiors/zen-garden/scene.glb","collisions":"interiors/zen-garden/collisions.json"}
```

Paths are relative to `https://raw.githubusercontent.com/regtable/assets/main/dots/`, or may be explicit HTTPS asset URLs. The manifest is fetched without caching. GLB/data updates follow Git main. Supported manifest/asset additions need a space refresh, not a scene-code edit.

Keep the `woodland` definition as the safe fallback. `defaultInterior` must identify an enabled entry. Prefer two or three well-tested interiors before adding many cached scenes.

## Model coordinates and walking data

- Export at final scale in metres. Three.js Y is up; Blender Z is up. Export mapping is `(Blender X, Blender Z, -Blender Y)`.
- Interior origin is the dome centre on its roof floor. Runtime world origin is `(-20,12.02,-65)`.
- Do **not** apply the shell's 0.8 scale a second time to interiors.
- Opposite entrances are on local Z; preserve the paths at X approximately 0, Z approximately ±9.9 and the approach to the sweeping stairs.
- The architectural upper walking height is `4.871543` local metres. The centre ring is 10 m outside diameter with a 7 m clear opening.
- All transforms in collision data must match the exported meshes. Do not generate one large box around a ring, doorway, stairway or entire room.

The supported collision file schema is:

```json
{"version":1,"surfaces":[{"name":"floor","polygon":[[-2,-2],[2,-2],[2,2],[-2,2]],"y":0.04}],"rails":[{"a":[-2,-2],"b":[2,-2],"bottom":0.04,"top":1.15}]}
```

`polygon`, `a`, and `b` are local X/Z pairs. Surfaces define actual walking heights; rail segments form smooth capsule boundaries and may also enclose tree trunks, rocks and furniture. Preserve stair landing openings. Keep collisions disabled for unselected interiors even while their visual dissolve finishes.

## Holograms and performance

- Register each interior root once. Reuse transition materials; animate uniforms, not material replacements.
- Dissolve the existing cached root in place. Never copy an entire forest's geometry to make an exit ghost.
- Prepare shader variants, textures and vertex buffers over approach frames through `warmDomeInterior`.
- A mesh may set `userData.holoDelay` in seconds. The planetarium black floor starts first, sphere second, then the projection brightens.
- Keep geometry instanced, textures appropriately sized, leaves alpha-masked and tree bark UVs mapped at physical scale. The centre oak's bark is repeated roughly every 1.25 m vertically after its shape is altered.
- Avoid expanding the cache to every manifest asset on startup. New interiors prepare when selected; the default woodland prepares on the roof approach.
- Dispose all owned geometry, materials, textures, media, DOM controls and asynchronous requests on scene teardown. Do not close shared audio contexts.

## Planetarium data and accuracy

- Default observer: Jodrell Bank, 53.2353° N, 2.3054° W, approximate height 80 m. Visitors may enter coordinates or explicitly request device geolocation. Coordinates stay client-side.
- `Live now` uses the viewer device clock. Manual date/time is explicitly UTC. This is a calculated educational sky, not telescope footage or a weather forecast.
- `shows/astronomy-engine.mjs` is Astronomy Engine 2.1.19 (MIT); preserve its licence. J2000 catalogue vectors are rotated into the observer's actual horizontal frame, including precession.
- `shows/data/bright-stars.json` contains 5,044 catalogue stars. Constellation data has 89 labelled parts for 88 constellations. Preserve catalogue attribution and its BSD licence in `CREDITS.md` / `catalog-LICENSE.txt`.
- `shows/data/events.json` contains the reviewed-year IMO major meteor-shower calendar and JPL orbital elements. Individual meteor streaks are illustrative. Accelerated preview is explicitly labelled. Rates are not a forecast of what a particular viewer will see.
- Review calendar dates against the official IMO calendar each year; active windows and radiants may change. Do not silently present old peak dates as exact forecasts.
- The included 2P/Encke marker and ±15-day path use a two-body osculating orbit approximation, not a guaranteed naked-eye comet. The helper currently supports elliptical comet orbits. For hyperbolic comets or precision work, add validated JPL Horizons ephemeris samples instead of inventing a path.
- Run `python tools/update-comets.py` to refresh existing JPL comet elements in events.json. Review changes and test before pushing. No automatic publication is configured.
- Add new events only with a source, validity period and clear visual/accuracy description. A manifest cannot discover every new comet or astronomical event by itself.

## New procedural shows or SDK features

Add a small module under `dots/shows/` and register a new known type in `dome-shows.mjs`. A show factory returns `{group, controls, activate, update, dispose}`; optional `deactivate` pauses media. Do not attach global click/keyboard handlers. Its controls must stop events locally and fit the existing small HUD. `Leave show` must always return to the manifest default.

An external module cannot assume it can import the Flow SDK directly. Pass explicitly supported capabilities through the site adapter when needed. Keep credentials out of Git, manifests and client code. Add only the smallest exact adapter edit when a new capability is required.

## Blender add-ons and third-party assets

- Use installed, authorised assets. This project has a local Botaniq library at `C:/Users/achme/polygoniq_asset_packs/botaniq_full`.
- Add-ons are authoring tools, not browser dependencies. Apply/evaluate geometry before exporting. Convert unsupported Blender shader groups to ordinary PBR materials; pack textures; keep leaf atlas UVs intact.
- Do not copy the complete add-on or stock asset pack into this repository. Export the prepared scene assets that the show needs, retain required credits, and check its intended distribution terms.
- If a required asset/add-on is missing, identify the exact missing item and finish the independent work. Do not substitute an unlabelled placeholder or invent that an add-on was used.
- Keep the editable local blend separate from its optimised web export. Current authored interior: `output/dome-collisions/dome-interior-one.blend` in the shared workspace.

## Publishing and validation

1. Validate manifest IDs, types, required paths and default entry.
2. Verify stars/compass at Jodrell Bank against Astronomy Engine's horizontal coordinates. Check UTC/manual time, active shower dates and comet numerical output.
3. Check central selection, floor-first transition, no forest collision left in sky mode, Leave show, physical doorway exit, re-entry and interrupted changes.
4. Check pointer/touch UI isolation, rejected media/geolocation requests, failed data loads and disposal.
5. Preserve unrelated collaborator changes. Stage only explicit files.
6. The stable entry point is the raw main dots/interiors.manifest.json. Publish versioned runtime modules first, then point runtimeUrl at the verified release. Confirm the active space adapter reads this field before requesting an adapter edit.
7. If the adapter changes, send concise exact OLD TEXT / NEW TEXT to the Flow agent, ask it to compile, then stop polling. The user reports when it is done.

## Inner rail image plates and curated sky tours
Enabled interiors get an image plate arranged around the central ring inner rail at local radius 3.56m and height 6.12m. Keep plates facing the walkway and leave the stair/gantry routes clear. The director creates thumbnail artwork; replace the artwork there when adding a new interior type.
Clicking a plate captures the visitor camera position and view. Leave show returns to that position only after the default interior is restored. Do not reset the visitor to a fixed spawn.
Planetarium entries accept `curatedShows`: each has id, title, and steps containing Astronomy Engine body name, seconds, and text. The initial Sun & Moon tour also visits Jupiter. Each step selects a time today with the subject above 25 degrees where possible and points the view there once; labels retain the selected UTC time. It is a curated demonstration, not live-now mode. The live button cancels the tour.

## Mountain lake landscape
The planetarium optionally loads `landscape` and `landscapeCollisions` URLs from its manifest entry. Toggle off restores the black floor. Arrival uses the south trailhead, never the water. Lake and trunk collisions are independent of the woodland interior. Keep terrain height changes in `planetarium.mjs` synchronized with `build-lake.py`; game axes are X,Y-up,Z, Blender helper converts to X,-Z,Y. The .blend master remains local; export GLB and companion JSON together. Use the same existing surface and collision callbacks, no extra keyboard handlers.

## Day beneath the stars curated show
The single `kind: day-tour` manifest choice runs 120 seconds for a 24-hour sweep, then 18 seconds each for Quadrantids, Perseids and Geminids from the reviewed calendar, then a 26-second approximate Encke perihelion replay. It disables landscape and seats the visitor centrally, while allowing looking around. Completion and Live now cancel simulated time and restore system UTC. Exit still restores the saved rail-side position. Meteor streak frequency and comet tail are educational illustrations. Sun/Moon/planet sprites are recognisable enlarged proxies, not a promise of exact apparent diameter. Moon lighting uses calculated phase; Saturn rings and Jupiter bands are illustrations.

Celestial alignment: sky mesh and Shared equatorial sky frame must use the same horizontal rotation each animation frame. Body and label are children of one equatorial anchor; do not bake duplicate body dots/names into the canvas sky. Do not deform the sphere vertices to animate time. Guided camera turns use delta-based quaternion easing.
