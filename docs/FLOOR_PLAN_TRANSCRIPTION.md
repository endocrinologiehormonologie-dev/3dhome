# Floor Plan Reference — Unreal restart

**Controlling top view:** `references/floor-plan/APARTMENT-3D-01-TOP.jpg`
**Angled cross-checks:** `references/floor-plan/APARTMENT-3D-02-ANGLE.jpg` through `APARTMENT-3D-05-ANGLE.jpg`
**Status:** reference transcription only. No UE blockout has been built or approved.

## Source priority and orientation

The five user-provided 3D screenshots control room topology for the fresh Unreal
blockout. The hand-drawn plans remain useful for the user's dimension labels and
corrections. The top of the screenshot is north; its bottom is south. The images
are not a measured survey, so exact lengths and offsets must not be inferred as
measurements.

`data/apartment-layout.json` retains geometry from the **archived Three.js
prototype** for history only. It is not an approved UE specification: rebuild the
room shells/openings in Unreal from the screenshots and get user review before
detailing.

## Room arrangement shown

- **Northwest:** Living Room. Mostly rectangular; the east wall is straight for
  most of its run and turns into a short oblique segment at the southeast corner.
  Its only Hallway entrance is in that angled segment.
- **Southwest:** Bedroom 1, directly below the Living Room; entry from the Hallway
  on its east side.
- **South-central:** Bedroom 2, east of Bedroom 1 and below the Hallway; grey-door
  entry on its north side.
- **East/southeast:** Kitchen, east of Bedroom 2 and directly below the Shower /
  Bathroom pair; open Hallway entry with no door leaf.
- **Northeast:** Shower above/north of Main Bathroom; separate Hallway entries.
- **Center:** stepped Hallway connecting Entrance, Living Room, Bedroom 1,
  Bedroom 2, Kitchen, Shower, and Bathroom.
- **Entrance:** at the north end of the Hallway; images do not show a separate
  enclosed foyer.
- **Windows:** Living Room exterior wall and south exterior walls of Bedroom 1,
  Bedroom 2, and Kitchen, as visible in the screenshots.

## Measurements and unconfirmed geometry

- Living Room: 8 m × 4 m (user-corrected sketch estimate, not tape-measured).
- Bedroom 1: 6 m × 4 m (user-corrected sketch estimate, not tape-measured).
- Bedroom 2: 2.5 m × 2 m (sketch estimate, not tape-measured).
- Kitchen: 3 m on one side only; other dimension remains unknown. The 3D view
  gives relative shape but no scale.
- Shower and Main Bathroom: 2 m width each per the sketch; depths unknown.
- Hallway extents, exact wall offsets, room proportions, ceiling heights, and
  opening widths/heights are not measured. Keep unknown values `null`; any
  temporary geometry used to make the UE blockout walkable must be labeled as an
  estimate and shown for approval.
- User-selected Shower doorway width is 1.2 m for a draft blockout; not measured.

## Opening rules

- Entrance opens into the Hallway from the north side.
- Living Room has **one and only one** Hallway opening, in its short southeast
  oblique wall segment.
- Bedroom 1 is open to the Hallway (no door leaf).
- Bedroom 2 has the grey door on its Hallway side.
- Kitchen opens directly to the Hallway with no door leaf.
- Shower and Bathroom have separate Hallway doors; Shower is north, Bathroom
  south.

## Modeling constraints

- Do not copy the archived prototype's wall coordinates as authoritative.
- Build an architecture-only UE blockout from the screenshots, then compare a
  UE top view and angled captures with all five references.
- Get user approval before furniture or detailed modeling.
- Preserve photo-based interior/material decisions for later room modeling.
