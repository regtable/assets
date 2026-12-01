# Musicshop procedural generator

- `procedural-generator.data.json`: live editable word banks, fallback vocabularies, prices and conditions. Edit this JSON on `main`, then reload the space. The loader fetches it without cache. Preserve its key names and array/object structure.
- `procedural-generator.mjs`: executable ES module. Exports `createProceduralGenerator(data)` and retains the original naming, history and prompt behaviour.
- `proceduralGenerator.ts`: complete original 2,432-line TypeScript source extracted from the specified Copper Corner copy; retained for editing/reference.
- `types.ts`: source type definitions used by the original file.
- `manifest.json`: live loader configuration. Runtime module URL is pinned to a tested commit; data URL follows `main`. After changing runtime code, point `moduleUrl` at that new commit. No Flow code change is needed.

The local `proceduralGenerator.ts` is a small facade with matching exports. The record-sleeve and clerk dialog wrappers wait for it before mounting their original content, with retry/close controls on failure. SDK generation, React UI and scene geometry remain in Flow.

The module is shared once per page so repeat-avoidance history is shared between both dialogs. Reloading resets that history, as before.

## Upstairs stem-wall gear

`stem-gear.json` holds the 20 studio instrument names/categories/stem prompts, 20 `gear_*` stem crate records (60 variants, colours, tags, banner URLs, crate indices), and crate-to-instrument mapping. Edit these data entries on `main` and reload the space. Existing geometry and click handling stay local. Preserve IDs and the mapping; crateIndex controls ordering. The local loader validates the JSON and startup waits until the gear catalogue is available, with retry on failure.
