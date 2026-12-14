# Dot assignment — Copper Corner balloon overhaul

Implement, test and publish the complete balloon ride. Use the existing Copper Corner balloon and public loader interface. Start with [README.md](README.md) for the file map. Inspect the actual GLB, clips, pivots and mesh hierarchy alongside the runtime before choosing which motion to bake in Blender and which to drive in code.

## What a visitor should see

- At rest the envelope lies folded on the roof, attached to the basket. The fan rounds out the fabric from the mouth. Brief burner pulses illuminate the inside, the crown rises, suspension lines take the load and the basket lifts last. Keep the envelope recognisable through these stages. Check the silhouette from the roof and from inside the basket.
- Let heat build and decay. Give lift, wind drift and basket swing inertia. Keep ropes attached at both ends and damp the swing after a turn. Use a smooth town circuit with ample clearance at corners. Keep the rider attached to the basket with free look and a steady horizon. Match the burner flame, glow and any existing audio to the same burner state.
- Most trips launch and land on valid roofs. Slow the descent on final approach, touch down basket first, settle, vent and lay down the fabric without clipping through the deck. Start the next departure from the actual resting position. Keep the long idle interval for unattended departures.
- Keep the ride menu-free. One click or tap on the nearby balloon boards and launches it. A deliberate double-click or double-tap while riding releases the player under a parachute. Camera drags and taps on other controls must remain safe. Keep circling with a rider unless a rare incident intervenes. Hand player movement back cleanly on landing.
- Keep ordinary burner flame separate from an incident. On a rare failure, lose lift, descend toward a reachable road or roof, collapse or lose the envelope and leave a coherent basket wreck. Avoid spinning fragments. The fire crew must respond even after the rider bails out. Tie dispatch, hose contact, extinguishing, release and reset to one incident ID. Test repeated incidents and recovery if a vehicle is busy or its acknowledgement is delayed.

## Implementation and proof

Trace the real settings from manifest through town, flight and visual modules. Consolidate duplicated timing and chance values around the settings the live loader actually consumes. Preserve compatibility with the existing space adapter. Keep motion time-based across frame rates, use bounded effects on mobile, and clean up input listeners, outstanding incident ownership and graphics resources on unload.

Exercise the actual exported model in a browser scene. Record a short roof-side view of inflation, takeoff and landing plus a rider view. Check boarding on desktop and touch, immediate and late parachute exits, autonomous flights, interrupted loading and re-entry. Run at least three consecutive forced incidents including a rider exit and a busy truck. Force incidents in the test harness only. Compare the same seeded flight at 30 and 60 fps. Commit reproducible checks and report any behavior requiring the owner's in-space test.

Publish tested modules and any revised model first. Update manifest.json to the verified runtime and asset revisions, and fleet-manifest.json if fleet code changed. Confirm the published manifests and dependencies resolve. Hand back the release ID, preview evidence and a short Copper Corner walkthrough.
