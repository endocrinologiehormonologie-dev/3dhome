# 05 — Reference Catalog

Single source of truth for received references and unresolved information. **Not received** means not surveyed: do not furnish or invent room details. Photographs are the primary source for interiors; the user-provided 3D top/angle screenshots govern blockout topology.

## Summary

| Area | Photos / references | Dimensions | Status |
|---|---|---|---|
| Entrance + Hallway | 9 entrance photos, 6 hallway/entrance views, panorama, walkthrough video | Unknown; blockout only | Batch 1 received; v6 geometry rebuilt from 3D screenshots, approval pending |
| Living Room | 9 photos, panorama, walkthrough video | 8 m × 4 m, sketch estimate | Furnished first pass; mostly rectangular outline with southeast oblique entry per 3D reference |
| Bedroom 1 | None | 6 m × 4 m, sketch estimate | Awaiting Batch 2 |
| Bedroom 2 | None | 2.5 m × 2 m, sketch estimate | Awaiting Batch 3 |
| Kitchen | None | 3 m on one side only; estimate | Awaiting Batch 4 |
| Shower Room | None | 2 m wide; depth estimate only | Awaiting Batch 5; north of Bathroom |
| Main Bathroom | None | 2 m wide; depth estimate only | Awaiting Batch 5; south of Shower |

## Controlling floor plan / 3D reference

The controlling spatial references are `references/floor-plan/APARTMENT-3D-01-TOP.jpg` and angled cross-checks `APARTMENT-3D-02-ANGLE.jpg` through `APARTMENT-3D-05-ANGLE.jpg`. `docs/FLOOR_PLAN_TRANSCRIPTION.md` and `data/apartment-layout.json` contain the v6 reconstruction. The reference shows Living Room northwest; Bedroom 1 directly south; Bedroom 2 south-central; Kitchen east of Bedroom 2 and directly below the wet rooms; Shower north of Bathroom; and a stepped central Hallway. The Living Room is mostly rectangular, with a short oblique southeast entry segment and exactly one opening in that segment. Entrance is at the north end of the Hallway, not a separately enclosed foyer. The markdown `APARTMENT-IN-3D-ROOM-LIST.md` confirms names only. Dimensions and screenshot-derived offsets remain estimates pending tape checks/user review.

## Batch log

| Batch | Content | Status |
|---|---|---|
| 1 | Entrance + Living Room, walkthrough video, floor plan, panorama | Received 2026-12-22; blockout topology rebuilt from 3D screenshots |
| 2 | Bedroom 1 | Awaiting |
| 3 | Bedroom 2 | Awaiting |
| 4 | Kitchen | Awaiting |
| 5 | Main Bathroom + Shower Room | Awaiting |
| 6 | Hallway | Awaiting additional detail / measurements |

## Entrance / Hallway

- **Observed:** dark brown/black paneled entrance door with brown brick-tile surround; cream/off-white walls; beige marble-effect tiles; exposed white pipes; recessed spotlights; black fabric shoe cabinet with basket; stool/folding chair and bags; wall-mounted Arabic notice; framed black calligraphy; two light-wood doors with black top glass; arched opening toward the Living Room.
- **3D-reference connections:** north-end Entrance; Living Room arch at the short southeast oblique segment; Bedroom 1 open doorway; Bedroom 2 grey door; separate Shower and Bathroom doors; Kitchen open doorway. Hallway is stepped; exact dimensions remain unknown.
- **Open:** measurements, exact furniture positions, door swings/clearances, ceiling height. Keep geometry provisional pending review.

## Living Room

- **Observed:** long room, beige marble-effect tile, cream walls, recessed lights and stepped/tray ceiling; one window on the west wall with London/bus print curtain; AC beside it; red mattress at window end, blue floor mattresses, coffee table, TV on white-cloth folding table, desk/laptop/black office chair, grey-covered sofa, heater, projector, exposed cables.
- **3D reference:** northwest; estimated 8 m × 4 m. Mostly rectangular; the east wall is straight for most of its run and turns into a short southeast oblique segment containing the sole entrance arch. One west-wall window.
- **Modeled:** first-pass furniture from Batch 1 photos. All furnishing positions are estimates and require review against the live preview.
- **Open:** tape dimensions, ceiling height, window size/sill, precise boundary/opening offsets.

## Bedroom 1

- **Identity / connection:** user-confirmed pink room; directly south of Living Room; open doorway (no door leaf) on east side toward Hallway.
- **Plan size:** estimated 6 m × 4 m. One window on the south edge in the 3D reference.
- **Interior:** no room-specific photos received. Do not furnish until Batch 2.

## Bedroom 2

- **Identity / connection:** user-confirmed grey door; south-central, west of Kitchen; door in its north wall from Hallway.
- **Plan size:** estimated 2.5 m × 2 m. One window on the south edge in the 3D reference.
- **Interior:** no room-specific photos received. Do not furnish until Batch 3.

## Kitchen

- **Connection:** user-confirmed no door leaf; open doorway directly from Hallway. 3D reference places Kitchen east of Bedroom 2, directly below the wet rooms, with the opening on the north side.
- **Dimensions:** 3 m on one side only, estimated; other side and ceiling height unknown. One south-edge window is visible in the reference.
- **Interior:** no photos received. Do not furnish until Batch 4.

## Shower Room

- **3D reference:** northeast, north/top of Main Bathroom; separate Hallway doorway. Estimated 2 m wide; 1.5 m depth is blockout-only. Shower doorway is widened to 1.2 m by user request for the blockout; not tape-measured.
- **Interior:** no photos received. Do not furnish until Batch 5.

## Main Bathroom

- **3D reference:** directly south/below Shower Room; separate Hallway doorway. Estimated 2 m wide; 2.5 m depth is blockout-only.
- **Interior:** no photos received. Do not furnish until Batch 5.

## Measurement and modeling rules

- All sketch dimensions are **estimated, not measured**. `null` means unknown. Blockout-only dimensions must stay clearly labeled as estimates.
- Door/window sizes and exact offsets are not measured unless explicitly documented.
- Do not add architecture or furniture absent from references. Detailed interiors wait for photographs.
- People in reference photos are represented as static scene dressing only.
