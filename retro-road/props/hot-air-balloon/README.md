# Copper Corner hot-air balloon

The space loader `townBalloonLoader.ts` reads [manifest.json](manifest.json) on launch. Its `moduleUrl` selects [town.mjs](town.mjs), which handles boarding, ride gestures, rooftop departures and landing sites. Click or tap the balloon to board and launch. While aboard, double-click or double-tap the scene to parachute.

[flight.mjs](flight.mjs) owns flight phases and rider movement. [balloon.mjs](balloon.mjs) connects the simulation to [balloon.glb](balloon.glb) and [effects.mjs](effects.mjs). The editable model is [supplied-balloon-animated.blend](supplied-balloon-animated.blend).

The responding vehicles use [fleet-manifest.json](fleet-manifest.json), [fleet.mjs](fleet.mjs), [incident.mjs](incident.mjs) and [motion.mjs](motion.mjs). Publish runtime edits first, then update the relevant manifest to the tested commit.

## Rooftop and parachute pass

The current parking direction supersedes the folded-on-the-roof description: the existing GLB is positioned on the launch deck, upright and fully inflated, before the first update. It stays inflated after landing. Burner warm-up still precedes lift-off. The actual model has no exported clips: it has two envelope morph targets plus a baked basket and rig under `BALLOON_ROOT`. This version uses the intact inflated shape, preserves the original suspension under the skirt, and attaches the animated brass/red valve wheel to the basket's burner upright instead of drawing a separate wheel on the roof. The original GLB and authoring files are unchanged.

The parachute has a sewn nine-cell wing, two flat risers and 24 actual 3D cord segments. They branch from two points behind and below the eye, following the supplied player yaw but not the vertical look angle. The canopy opens above them and turns gradually. A double tap on the ground steps onto the roof; an airborne exit starts at the player's eye without teleporting. The existing door and fleet integration remains; a matching hose must reach the wreck before extinguishing starts.

### Verify in Copper Corner
1. Reload the space and go up to the hotel roof. Check that the skirt and basket are joined and that the red hand wheel travels with the basket.
2. Click or tap the balloon once. Drag to look around; this should not trigger an exit.
3. Once airborne, double-click or double-tap on the scene to exit. Look ahead for the split risers, then up to see the suspension cords and canopy. Make sure normal controls resume on the ground.
4. Let an empty ride land. Check that the basket settles and the canopy stays inflated.

### Reproduce the checks
Run `node tests/ride.mjs` from this directory for the seeded 30/60 fps simulation. For the WebGL fixture, serve this directory as `/assets` and an installed Three.js r170 package as `/three` on localhost port 8762, then run `node tests/browser.cjs` with Playwright and Chromium installed. Use `CHROME_EXECUTABLE` to point at a separate Chromium build. The browser uses the real balloon GLB and fleet route controller, with stand-ins for truck meshes and siren. Forced incidents are fixture-only; production chances remain unchanged. This checks the code against a test deck, not an authenticated copy of the Copper Corner space.

[Watch the 20-second test-deck recording](tests/copper-sky-test-flight.mp4) for warm-up, launch, rider exit and rooftop touchdown.
