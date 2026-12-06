# Dome sky motion regression

From a fresh checkout with Node.js 22 or later, run:

```sh
npm install --no-save --package-lock=false three@0.170.0 playwright@1.57.0
npx playwright install chromium
node dots/tests/sky-regression.mjs
```

The test launches Chromium on loopback. It runs the actual shell, show director,
planetarium, woodland, black floor, collisions and star/constellation/event
files from the checkout. It intercepts the runtime's raw-GitHub asset requests
with these local files. No Flow account is necessary. The harness can use
`CHROMIUM_PATH` to select another Chromium executable and `--gpu-warm` to
exercise the renderer prewarming path (slow in software; warmup is omitted from
the default regression's load timings). The harness uses a deterministic wall
clock and explicitly drives synthetic player positions and camera input. The
camera input test is at the dome/host boundary, not a claim about Flow input
listeners or the host's frame update order.

For a baseline comparison using the exact previously published runtime:

```sh
git worktree add --detach ../dome-baseline b7299b35b3feb53d7d119f430ac3a45fa721e705
DOME_BASELINE_DOTS=../dome-baseline/dots node dots/tests/sky-regression.mjs --baseline
```

## Historical jitter and lake optimization measurements

| Probe | Published baseline | Corrected runtime |
|---|---:|---:|
| Full 4096×2048 texture invalidations in ~31 s, fixed UTC | 1 | 0 |
| Full sky texture invalidations in the sampled tour, 30 / 60 FPS | 7 / 6 | 0 / 0 |
| Largest Moon-anchor step in sampled accelerated day, 30 / 60 FPS | 122 / 80 mm | 0.82 / 0.28 mm |
| Camera pulled back on the frame after manual look | 0.30° | 0° |
| Landscape triangles across all authored mesh instances, before frustum culling | 9,534,852 | 2,116,781 |

Measured with Chromium 131/SwiftShader. A forced frozen-sky refresh was followed
by a 1.2 s animation-frame gap on the baseline machine and a ~17 ms gap on the
corrected run. Both runs had unrelated software-rendering spikes; this does
not predict Flow's frame rate. Hardware and cold-load times vary. The warm
selection included the intentional ~1.08 s transition and took ~1.2 s in these
runs. Those earlier versions downloaded a landscape GLB on first use; the current sky modes do not load it.

At fixed UTC the star frame, body position and camera were already stable
between update calls: the fixed-time stall was a repeated bitmap repaint/upload,
not a rotation error. During the accelerated day, the bodies also snapped
between ephemeris samples. The new code keeps the sky bitmap static, interpolates
body directions at each frame, places the comet in the same rotating frame, and
uses the displayed Sun/Moon positions for lighting. The base texture no longer
duplicates 747 constellation-node dots at a second radius. The index sidecar
reduces the cost of the existing repeated foliage; it does not move the plants,
replace the authored asset, or change collisions. Missing/unsupported sidecars
fall back to the original landscape. See `dots/tools/build-lake-index-lod.mjs`
to rebuild it if the landscape GLB changes.

The regression exercises both doorway directions, the rail selector, live and
fixed UTC, observatory change, walking/camera attachment behavior, line toggle,
black floors in both modes, free walking within the projection, no boat or water, return to the exact saved
rail pose, transition cancellation, full day/meteor/comet playback, system UTC
restoration and teardown. It confirms that the constellation and projected
background track in the same frame, and that manual movement supersedes an
already-running guide turn.

## In-space check

Reload Copper Corner and choose an observatory in the entry modal. In either
show, look at a constellation and tap three times: just its name, then lines
and name, then neither. Leave a second constellation marked, reload, and
check that it is restored. Start the curated show for a moving sky and the
illustrated meteor chapters. If the sky still jumps, a short capture with
frame timings and the chosen show can help isolate the host behavior. The
test does not establish which runtime an already-open Flow session loaded;
no Flow adapter was edited.

## Current sky interaction and defaults

Choose the observatory in the entry modal, then select Live or the curated
show. Both use the same fixed interaction: stars remain visible; constellation
lines and names are off initially; comet paths and calendar-based meteor
effects are enabled. Looking at a constellation, planet, or comet brightens
it without adding a label. A constellation cycles through name, name and
lines, then off. A planet or comet cycles its name on and off. A tap or the
accessible sky action button advances the cycle; a drag does not. Explicit
choices are cached per object in browser storage. Gaze itself is transient.

The current regression checks a cold entry, both doors, the full guided
sequence, the per-object click cycle, local persistence on a fresh reload,
and the uniform screen-level labels. The baseline comparison described
above remains about the historical jitter, not the current controls.

## Uniform sky labels

Names for constellations, named stars, the Sun, Moon, planets and comets are
screen-facing and use the same type, contrast, height and label offset. They
scale with the view rather than object distance. Labels appear only when requested by the per-object click cycle. The regression projects the rendered lettering
at two distances with camera roll and checks that its screen dimensions agree.

The globe opens a keyboard-accessible Settings / Location dialog during either
sky show. The regression covers Minimal vs All labels, independent zodiac
lines, key guide stars, saved tracer size, mocked town results, coordinate and
map-link entry, a what3words map handoff, and dialog teardown. No saved
Flow scene edit is required: the runtime adds the globe in its existing HUD.
Town searches are sent only when submitted to Open-Meteo (GeoNames data).
Browser geolocation is permission-gated. Settings and chosen coordinates are
saved only in the browser. Three-word squares are opened on the official map;
there is no public what3words API key in the runtime.

Weather in Settings is cosmetic and defaults to Clear. Drifting and random
cloud cover use a small reusable texture and leave the aimed target above the
cloud layer. The test renders the cloud shader, checks that texture version
does not change as clouds move, and checks clear mode. It also tests a
constellation with an incorrectly placed catalogue midpoint (Serpens Caput):
gaze must follow the drawn line, not the separate catalogue coordinates.

During a dome transition, both scenes are visible for the incoming reveal.
Only the outgoing scene answers collision queries until the incoming floor is
ready. The regression enters from the raised woodland deck, checks for
continuous floor support at every frame in both directions, and checks that
leaving restores the saved upper deck position and heading.

The default Guessing game shows faint, temporary outlines without writing pins.\nFaint name hints are opt-in. A nameplate is hidden as a unit at the edge of\nthe screen, the floor, or the projection sphere; no plate renders outside\nthe dome or on the outgoing scene.
Pinned layers show at their regular strength and persist across reloads.
Presets reset saved pins and select which overlays are present; the
standalone Clear saved pins action does not change display preferences.
Presets preserve the selected observatory, clouds and tracer styling.
