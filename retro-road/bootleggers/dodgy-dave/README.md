# Dodgy Dave · Retro Road
**“No shopfront. The Cortina is the shop.”**

![Dodgy Dave and the Cortina](dodgy-dave-preview.jpg)

A battered Cortina Mk III–inspired four-door, a vendor in plum velvet and amber aviators, and 26 fictional street-drug props. Dave’s been doing business from the boot since the wing was still the right colour.

| Download | What's in it |
| --- | --- |
| [Cortina GLB](dodgy-dave-cortina.glb) | Right-hand-drive interior, mismatched mustard wing, four named wheel pivots, and an animated boot |
| [Dave GLB](dodgy-dave.glb) | Ground origin, eight-joint skeleton, idle and silent sales pitch |
| [Boot-stock GLB](dodgy-dave-boot-stock.glb) | Seated wooden tray with 26 separately named click targets; embedded atlas |
| [Inventory art](stash/) · [Catalog](stash-catalog.json) | A–Z transparent 576 × 576 PNGs; game IDs, alpha bounds, suggested display heights and optional artist sound tags |
| [Editable Blender sources](dodgy-dave-source.zip) | Three scenes and rebuild scripts |

[Front of the car](cortina-front.jpg) · [Open boot close-up](dodgy-dave-boot-open.jpg) · [Full stash sheet](dodgy-dave-stash.jpg)

## Installation
The three models are standalone GLBs. Metres, Y up, +Z front, scale 1. Mount the car and Dave on the existing finished-grade elevation. Parent the stock model to the car’s `Boot_Contents` socket, not the animated `Boot_Lid`. Do not centre the GLBs or add a general collider around the loaded kit. This asset drop does not change the live Flow scene, the vinyl shop, vehicle physics, or artist state.

With dependencies injected by the game, the optional [module](dodgy-dave.mjs) handles mounting, boot animation, Dave's idle/pitch, and mesh selection:

```js
const kit = await createDodgyDave({
  THREE, loader: gltfLoader, parent: scene,
  position: [x, finishedGradeY, z], yaw,
});

// Host controls when to reveal stock. It stays open for browsing.
kit.setBootOpen(true);
// Every frame pass seconds:
kit.update(deltaSeconds);
// On an actual click after setting the game's raycaster from camera:
const item = kit.pickStock(raycaster);
if (item) openYourStockModal(item.id, item.imageURL, item.artistCue);
// On scene exit:
kit.dispose();
```

An item’s `artistCue` is optional fiction-only sound direction. For example, **Acetate Acid** suggests tape loops; **Pavement Powder** keeps the scrape in the percussion. The module neither makes purchases nor applies cues to artists. The host owns those interactions. All products are invented game props, with no real-world instructions.

For native browser import, serve the .mjs with JavaScript MIME, or use jsDelivr's GitHub endpoint with the same pinned commit for all files. Raw GitHub URLs work for GLB/PNG/JSON fetches, not MIME-checked .mjs imports. [Manifest and node names](manifest.json).

Original geometry and artwork. Period styling reference: [Ford’s 1970 Cortina cinema advert](https://www.youtube.com/watch?v=yCNsGbkXKgM); no downloaded art or real records used.
