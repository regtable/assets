# Infinite Bookshelves · Copper Corner

The entrance is the brass **Infinite Bookshelves** plate on the dome rail. Enter at bridge height, take the curved stone steps down, then follow Ember (A), Laurel (B) or Nocturne (C) onto a spiral. Tap a visible book within arm's reach of its shelf, choose one of its four volumes and enter a whole page number. Face the central well and double-click/tap to return to the plinth. **Exit** returns to the original rail position and heading.

## Flow host connection

The dome takes an optional `audiobook` capability. Do not bundle Flow credentials or an SDK import into the external room. In the Flow host, reuse its imports for `generateSong`, `extendSong` and `getSong` from `@flowmusic/sdk`. Load `library-flow-adapter.mjs` beside the revision-pinned `dome-runtime.mjs`:

```js
const { createFlowAudiobookAdapter } = await import(
  new URL("shows/library-flow-adapter.mjs", manifest.runtimeUrl).href
);
const audiobook = createFlowAudiobookAdapter({
  generateSong,
  extendSong,
  getSong,
  // Supply the same existing crate player used by this host.
  playOwnedClip, // (clip, { owner, signal, page, predecessorId })
  stopOwnedClip, // (owner)
});
const dome = createDotsDome({ THREE, GLTFLoader, renderer, camera, scene, audiobook });
```

The last two names are capabilities to map to the current remix, not new `@flowmusic/sdk` exports. Respect the passed abort signal before any async crate lookup claims playback. Stop only the library owner, `infinite-bookshelves`; never stop music owned by another room. Do not substitute a separately managed HTML audio player. If the SDK returns cumulative extensions, use the host crate's supported start offset only after testing the clip format; the room passes page and predecessor ID to the adapter. Reuse the existing host crate settings and generate only on an explicit page submission.

Page 1 uses SDK generation and a named spoken-word prompt. Each later page extends the immediate predecessor. The clip ID is saved locally under the absolute case/shelf/volume/page identity. Closing a dialog doesn't stop an already playing page; leaving the room does. A generation that finishes after exit may be saved but must not autoplay. Playback quality, credit use, return shape and host crate seek behavior require real host verification.

## Sources and assets

The rail SVG is an editable original by OpenAI for the project. Walnut grain, compass inlay, stair signs, geometric spines, and four cover variants per shelf are authored procedurally in the editable `infinite-bookshelves.mjs`. Meshes reuse instanced buffers, and the room has no downloaded image, model or font pack. System serif/sans fonts are used. Library title and author strings are fictional. Existing dome and other show credits are unchanged.
