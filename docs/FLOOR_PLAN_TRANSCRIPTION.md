# Floor Plan Transcription — 3D Reference v6

**Controlling top view:** `references/floor-plan/APARTMENT-3D-01-TOP.jpg`
**Angled wall/opening cross-checks:** `references/floor-plan/APARTMENT-3D-02-ANGLE.jpg` through `APARTMENT-3D-05-ANGLE.jpg`
**Status:** full blockout topology rebuilt from these screenshots; user review pending.

## Reference and orientation

The user-provided top view and four angled views now control room adjacency and shape. The older hand-drawn plan remains useful for the user-confirmed dimension labels, but the screenshots resolve the spatial arrangement. For the coordinate system in `data/apartment-layout.json`, the image top is north (`z=0`), the image bottom is south (increasing `z`), and east is increasing `x`.

The screenshots are visual references, not a measured survey. Known sketch dimensions remain estimates; unmarked lengths, offsets, door/window widths, and wall positions are blockout estimates. Unknown survey dimensions remain `null`.

## Layout read from the top view

- **Northwest:** Living Room. It is mostly rectangular; its east wall is straight for most of its run, then turns into a short oblique segment at the southeast corner. The one and only Living Room entrance is in that angled segment, opening to the Hallway.
- **Southwest:** Bedroom 1 directly below the Living Room. Its doorway is on the east side toward the Hallway.
- **South-central:** Bedroom 2, east of Bedroom 1 and south of the Hallway; its entry is on the north side.
- **East / southeast:** Kitchen is east of Bedroom 2, begins directly below the wet rooms, and opens from the Hallway without a door leaf.
- **Northeast:** Shower is above/north of the Bathroom. Both connect to the Hallway through separate doors.
- **Center:** Hallway is a stepped connector between the Living Room, bedroom entries, wet-room doors, Kitchen, and Entrance.
- **Entrance:** The apartment entry is at the north end of the Hallway; the screenshots do not show a separate enclosed foyer.
- **Windows:** one on the Living Room's west exterior wall and one along the south exterior wall of Bedroom 1, Bedroom 2, and Kitchen, as visible in the top/angled views.

## Blockout coordinates and dimensions

The current coordinate values are a proportional reconstruction for a walkable preview—not measurements:

- Living Room polygon: `[[0,0],[8,0],[8,3.2],[7.2,4],[0,4]]`. The short diagonal `(8,3.2) → (7.2,4)` carries its sole arch. Its 8 m × 4 m dimensions are user-confirmed sketch estimates.
- Bedroom 1: x 0–6, z 4–8; 6 m × 4 m user-confirmed sketch estimates.
- Hallway: central stepped polygon in the layout JSON. Its extents/offsets are inferred from the screenshot and remain estimates.
- Bedroom 2: x 6–8.5, z 6–8; 2.5 m × 2 m user-confirmed estimates.
- Kitchen: x 8.5–11.5, z 4–8. Its sketch labels one 3 m side; the 4 m north-south extent is an unmeasured blockout estimate based on the screenshot.
- Shower: x 9.5–11.5, z 0–1.5. The 2 m width is sketch-derived; 1.5 m depth is a provisional blockout estimate.
- Main Bathroom: x 9.5–11.5, z 1.5–4. The 2 m width is sketch-derived; 2.5 m depth is a provisional blockout estimate.
- Shower doorway: 1.2 m by user selection; not a measured dimension. Other door/window widths and precise offsets are provisional.

## Openings

- North exterior edge: apartment entrance door into the Hallway.
- Living Room: exactly one entrance arch, in the short oblique southeast wall segment; no other Living Room doorway.
- Bedroom 1: open doorway on its east wall, no door leaf.
- Bedroom 2: grey door on its north wall.
- Kitchen: open doorway on its north side from the Hallway, no door leaf.
- Shower and Bathroom: separate west-side light-wood doors; Shower north, Bathroom directly south.

## User-confirmed constraints retained

- Bedroom 1 is the pink room; the grey door identifies Bedroom 2.
- Living Room and Bedroom 1 are 4 m wide in the sketch; these are estimates, not tape measurements.
- Kitchen has no door leaf and opens directly to the Hallway.
- Shower is north/top; Main Bathroom is below/south.
- Sketch dimensions are room dimensions, not window dimensions.
- People in reference photos are static scene dressing, not animated/playable characters.
- Photographs remain the source of truth for room interiors and furnishings; undocumented rooms remain empty blockout.

## Remaining review

Please compare the rebuilt live preview with the five saved screenshots. Exact room dimensions and opening offsets still need tape measurement where possible. Phase 2 approval remains pending.
