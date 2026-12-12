# Zen Corner: rebuilt batched garden

This is one complete Zen Corner runtime. Do not load the old version or a whole-garden GLB alongside it. Copper Corner already reads `retro road/zen_corner/manifest.json` at startup and calls `createZenCorner()`; there is no extra Flow loader to add.

The existing garden chunks, tree/petal emitters, water, gates, baseline collision data and placement remain in use. The new shrine and workshop replace the old shrine upper masses and vending placeholder. The workshop keeps its original structure, ramps, and railings. Two Stillroom cabinets face out beneath the workshop deck, and two face out from the fence, all using one 1K atlas. Eight new collision boxes match the cabinet and bench/shelf footprints.

`zen-garden-rebuilt-batched.mjs`, `zen-buildings.geom.gz`, and `stillroom-atlas.png` must be hosted together at the same immutable release path. The gzip sidecar contains a little-endian 32-bit JSON-header length, the header, padding to four bytes and contiguous Float32 position/normal/colour/UV arrays. Legacy assets keep their original immutable URLs. The cabinet's front button on each instance retains its original vending prompt when the host supplies `generateSong` or `generators.song`. The current Copper Corner loader doesn't supply that generator. Installing the manifest alone updates the models; it does not wire live song generation.

Rollback: set the active manifest content back to [the batched garden manifest](../manifest-zen-garden-batched.json) and refresh the space. No other manifest or host file needs to change.
