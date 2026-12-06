# Copper Corner hot-air balloon

The space loader `townBalloonLoader.ts` reads [manifest.json](manifest.json) on launch. Its `moduleUrl` selects [town.mjs](town.mjs), which handles boarding, ride gestures, rooftop departures and landing sites. Click or tap the balloon to board and launch. While aboard, double-click or double-tap the scene to parachute.

[flight.mjs](flight.mjs) owns flight phases and rider movement. [balloon.mjs](balloon.mjs) connects the simulation to [balloon.glb](balloon.glb) and [effects.mjs](effects.mjs). The editable model is [supplied-balloon-animated.blend](supplied-balloon-animated.blend).

The responding vehicles use [fleet-manifest.json](fleet-manifest.json), [fleet.mjs](fleet.mjs), [incident.mjs](incident.mjs) and [motion.mjs](motion.mjs). Publish runtime edits first, then update the relevant manifest to the tested commit.
