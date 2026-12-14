# Infinite Bookshelves regression

Run `library-regression.mjs` with Node 20+, Three.js r170 and Playwright Chromium. Install the test dependencies in a disposable working directory rather than adding an app dependency.

```sh
npm install --no-save three@0.170.0 playwright
npx playwright install chromium
DOME_THREE_ROOT="$PWD/node_modules/three" PLAYWRIGHT_MODULE="$PWD/node_modules/playwright" \
  node /path/to/assets/dots/tests/library-regression.mjs
```

Use `CHROMIUM_PATH=/path/to/chrome-headless-shell` if Chromium is already installed. `BOOKSHELF_QA_OUT` selects the output directory (default `bookshelf-qa-output`). `BOOKSHELF_MODULE` accepts a local path or a pinned public HTTPS module for CDN checks; `BOOKSHELF_PUBLIC_BOARD` optionally overrides the checked SVG URL. Leave `BOOKSHELF_QA_QUICK` unset for the full timing samples.

The standalone test uses the real Three.js scene, WebGL renderer, canvas, DOM and modal, with a harness that drives the room's collision, surface, activation and input APIs. It places the original dome world origin under the scene. Camera movement is deliberately sampled along reproducible paths rather than claiming to exercise Flow keyboard/controller bindings. It verifies:

- Ground finish at 1 mm and bridge-height arrival with 2 m eye offset.
- Three complete turns in each direction on each stair, the wrapping boundary, visible tread versus walking height by raycast at sampled positions, and sampled head clearance.
- Mouse input and emulated mobile taps; an out-and-back camera drag does not open a book. Desktop uses Chromium mouse input; the touch-drag case synthesizes pointer motion and genuine Chromium touch taps exercise the book and jump paths.
- A visible book spine opens a centred 2×2 picker. All four covers choose distinct recordings, advance focus, and use the correct saved predecessor for an extension. Zero, fractional and missing-predecessor pages do not call the generator.
- Case and cover identity survive turn reuse and a fresh room instance; cached pages replay without generating a new clip. A mock SDK completion after exit is saved but never played.
- Inward double-tap returns to the plinth. Repeated teardown removes the room and dialog and returns renderer resource counts to baseline; teardown mirrors the dome director releasing shared scene resources.

The report and four PNGs are written locally. Frame timings and draw calls are for the isolated fixture on the reported browser and renderer; WebGL resource counts are not process memory in bytes. Live Flow SDK generation/playback, a real phone, and the published user's remix are separate checks.

For the real dome selector, retained Woodland floor and exit pose, run `library-director.mjs` with the same environment variables from a full assets checkout. This fixture serves the existing dome GLB, Woodland GLB, collision files, manifest and SVG boards from the checkout. It checks that the library board image is used, the first stair is not blocked by the dome shell, exit restores the exact rail pose, re-entry is warm, and the planetarium still opens its own location picker. It exercises the dome runtime, not Flow host movement bindings.

```sh
node dots/tests/library-flow-adapter.test.mjs
DOME_THREE_ROOT=/path/to/three PLAYWRIGHT_MODULE=/path/to/playwright \
  node dots/tests/library-director.mjs
```

## Measured in release QA

Chromium 131.0.6778.85, Three.js r170, Linux x64 on Intel Xeon with SwiftShader. The desktop fixture was 920 × 584; touch ran as a 412 × 780 Chromium emulation, not a physical phone. Each staircase completed three wrap crossings uphill and downhill. Across 136 geometry samples the largest floor-to-tread deviation was below 0.001 mm. The test also walked 25 first-stair collision positions through the actual dome director.

The room's desktop cold factory and first draw took 258 ms. A first settled render used 18 draw calls and 171,056 triangles. High-turn detail was reduced from 751,008 to 310,800 triangles (59%) and 67 to 53 calls by keeping detailed meshes within reach and using baked shelf tiles, continuous simpler rails and ribbons on distant turns. With 12 samples, SwiftShader's high-turn p95 interval fell from 450.1 to 233.3 ms (render submission 2.5 to 1.2 ms); this is a software-renderer stress result, not a device frame-rate target. The renderer held 13 geometries/5 textures at entry and 16/5 at the high turn. Repeated teardown returned counts to the fixture baseline range. These are WebGL resource counts, not allocated bytes. The full dome director test recorded 1.45 s cold entry and 0.68 s warm re-entry, driven by the harness clock and local assets; these are not live network timings.

[Measurements](library-qa-results.json) · [Screenshots](library-previews)

## Staircase collision regression

Run `DOME_STAIRS_QA=verify node dots/tests/library-director.mjs` with the same dependencies above. The fixture compares movement through the real dome director with the exact physical shell triangles over 821 samples on each spiral, including entry, a complete wrap, descent and the landing. With the old gate, the hidden shell rejected 324, 316 and 290 samples respectively. The fix disables shell collisions while the show owns movement; all three spirals must pass with zero rejected moves, their inner and outer rails still blocking and the original shell collision restored on exit. Live Flow input and host-only colliders are outside this fixture.
