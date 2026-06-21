# Three.js Phase 1 Plan

## Status
Data pipeline done: Last.fm API → unique artists → genre + color → `StrcutureType[]` in Zustand store.
Remaining: render the city.

---

## Day 1 — Scene Setup
- Install `three` + `@types/three`
- Create `/mycity` page with a `<div ref={mountRef}>` as container
- In `useEffect`: create `Scene`, `PerspectiveCamera`, `WebGLRenderer` → attach renderer canvas to the div
- Add `OrbitControls` from `three/examples/jsm/controls/OrbitControls`
- Start `requestAnimationFrame` render loop
- Cleanup on unmount: `renderer.dispose()`
- **Goal**: black canvas you can orbit around. Understand the manual setup pattern in React.

## Day 2 — Ground + One Building
- `PlaneGeometry` rotated -90° on X as ground
- One `BoxGeometry` with `MeshStandardMaterial` colored from one artist's data
- `AmbientLight` + `DirectionalLight`
- Height = `placount / scale`, position Y = height/2 so box sits on ground
- **Goal**: one colored box standing on a plane.

## Day 3 — All Buildings in a Grid
- Loop over artists in a district, calculate x/z from row/column index
- Create one mesh per artist, add to scene
- Store artist info in `mesh.userData` for later click handling
- **Goal**: a grid of differently colored and sized boxes representing all artists.

## Day 4 — Districts Separated
- Offset each district's block of buildings by x/z so genres don't overlap
- Use `CSS2DRenderer` (from `three/examples/jsm/renderers/CSS2DRenderer`) for district name labels that always face the camera
- **Goal**: visually separated neighborhoods with floating genre labels.

## Day 5 — Click Interaction
- `Raycaster` + `mouse` vector, listen to `click` event on the canvas
- On intersect, read `mesh.userData` for artist/song info
- Update React state → render an HTML overlay card (plain React div, not Three.js)
- **Goal**: click a building → info card appears with artist name and top songs.
