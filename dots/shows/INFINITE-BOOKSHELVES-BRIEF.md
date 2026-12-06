# Dot brief — finish Infinite Bookshelves

Deliver a finished, playable Copper Corner dome room and its production assets. A visitor should understand the room from the rail illustration, feel its scale on arrival, find a staircase by sight, and return to a particular book and page on a later visit.

Start with [the library module](infinite-bookshelves.mjs), [the dome director](dome-shows.mjs), [the rail illustration](../boards/infinite-bookshelves.svg), [the manifest](../interiors.manifest.json) and [the dome authoring notes](../AGENTS.md). Work through the existing selector, movement, touch and exit hooks. Keep the room independently updatable through the manifest.

## Build the room and assets

- Art-direct an old reading rotunda in walnut, warm brass and stone. Give the central plinth a recognisable silhouette and the three stair entrances distinct, readable identifiers. Use book spines, shelf-end details and changes in lighting to make progress up the stacks visible. Produce the actual rail illustration, materials and book variations. Include editable sources, optimised browser assets and credits for third-party work.
- Arrive at doughnut-bridge height. Broad curved steps lead down to one shared ground floor. All three entrances lead onto walkable, dome-width helices. Finish the tread edges, joins and continuous handrails. Check the 1 mm floor lift, foot height, collision alignment and clearance at the first and last tread of every streamed turn.
- Keep at least three complete turns visible ahead. Reuse geometry as the visitor climbs and descends. Blend the upper and lower limits into height fog and enclose the room from every viewing angle. Double-tapping or double-clicking while facing the central well returns the visitor to the plinth. Exit restores the original rail position and heading.

## Finish the shelf and audiobook experience

- Tap a visible, reachable book to open a centered modal for its case and shelf. Offer exactly four books in a 2×2 grid. Give each a recognisable cover or spine and a stable identity tied to its staircase, absolute case, shelf 1–3 and book 1–4. A book should retain its identity after a turn is recycled or the room is reopened.
- After choosing a book, accept a positive whole page number. Make selection, close, keyboard focus and touch targets clear. A drag to look, a modal tap and the inward double-tap jump must remain distinct.
- Keep the existing library-audiobook-request event compatible. Page 1 prepares a three-minute opening performance: narrator's name, title, a brief premise, then Chapter 1. Later pages identify the same book's page 1 and the immediately preceding page so Extend can preserve voice and story order. Use a stable request ID per book and page. Provide a working local test receiver and representative start/continue fixtures. Clearly indicate that a request was prepared. Live SDK generation, storage and playback wiring are deferred for the owner; document the exact request and result contract for that handoff.

## Prove it and release it

Exercise the published assets in a browser with mouse and touch controls. Climb and descend all three stairs through multiple recycling boundaries. Inspect the same case twice, select each of its four books, and verify page 1, a later page, invalid input, dismissal and re-entry. Check the inward jump, free look, board selection, return pose and repeated teardown. Include checks that distinguish the library from the other dome shows.

Capture the rail board, the downward view from the plinth, a high-turn view into the fog and the shelf modal. Record cold entry time, frame timing, draw calls and memory across a long climb. Use the results to correct visible seams, loading stalls and growth in resource use. Report the device and which checks used emulation.

Publish the tested modules and assets first, verify their URLs, then update the runtime revision in the existing manifest. Hand back the release ID, screenshots, reproducible checks and a short Copper Corner walkthrough. Identify any check that still needs the live host. The deliverable is the working release, not a design proposal.
