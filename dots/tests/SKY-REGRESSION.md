# Dome sky motion regression

From a fresh checkout with Node.js 22 or later, run:

```sh
npm install --no-save --package-lock=false three@0.170.0 playwright@1.57.0
npx playwright install chromium
node dots/tests/sky-regression.mjs
```

The test launches Chromium on loopback. It runs the actual shell, show director,
planetarium, woodland, mountain lake, collisions and star/constellation/event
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

## Reproduction and result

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
runs. The unchanged landscape GLB still has to download and decode on first use.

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
landscape/black-floor switching and lake collision, return to the exact saved
rail pose, transition cancellation, full day/meteor/comet playback, system UTC
restoration and teardown. It confirms that the constellation and projected
background track in the same frame, and that manual movement supersedes an
already-running guide turn.

## In-space check

Reload Copper Corner so its adapter fetches the current raw manifest. From the
inner rail, enter **Live now**, turn Landscape off and set a fixed UTC time. Watch
a bright constellation without moving for 35 seconds. Then start **A day
beneath the stars**, drag during a guided turn, and exit to the same rail pose.
If the fixed sky still jumps, a short capture with the frame-time graph showing
whether the landscape is on will distinguish a host frame stall from a view jump.
The standalone test does not establish which runtime an already-open Flow
session loaded, and no Flow adapter was edited.

## Featured-only curated sky

With Focus off during the guided day, only the constellation named by the
tour has visible stars, lines and a label. In that presentation the full star
map stays dark during the meteor and comet chapters. The Sun, Moon, planets and the event illustrations still work.
The full catalogue returns when the tour ends or the visitor switches to live
or fixed UTC. The regression checks multiple cue changes, the lines and names
toggles, and the return to the full sky.

Choose the observatory from the entry modal before starting Live or Curated.
Both start in **Sky: Focus**, which keeps the full sky visible and gently
brightens the constellation or planet in view. A sky tap (not a drag), or
the corresponding HUD button, pins it at full strength. Click again to unpin.
Turn Focus off for the even-brightness Live sky or the **Sky: Featured** Curated
presentation. The HUD still allows changing observatory later.

## Uniform sky labels

Names for constellations, named stars, the Sun, Moon, planets and comets are
screen-facing and use the same type, contrast, height and label offset. They
scale with the view rather than object distance. The Names switch still
applies, including in Focus. The regression projects the rendered lettering
at two distances with camera roll and checks that its screen dimensions agree.
