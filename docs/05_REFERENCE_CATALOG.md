# 05 — Reference Catalog

Single source of truth for received references and unresolved information. **Not received** means not surveyed: do not furnish or invent room details. Photographs are the primary source for interiors; floor plan 02 governs topology.

## Summary

| Area | Photos / references | Dimensions | Status |
|---|---|---|---|
| Entrance + Hallway | 9 entrance photos, 6 hallway/entrance views, panorama, walkthrough video | Unknown; blockout only | Batch 1 received; geometry revised to plan 02, re-approval pending |
| Living Room | 9 photos, panorama, walkthrough video | 8 m × 4 m, sketch estimate | Furnished first pass; revised room outline pending approval |
| Bedroom 1 | None | 6 m × 4 m, sketch estimate | Awaiting Batch 2 |
| Bedroom 2 | None | 2.5 m × 2 m, sketch estimate | Awaiting Batch 3 |
| Kitchen | None | 3 m on one side only; estimate | Awaiting Batch 4 |
| Shower Room | None | 2 m wide; depth estimate only | Awaiting Batch 5; north of Bathroom |
| Main Bathroom | None | 2 m wide; depth estimate only | Awaiting Batch 5; south of Shower |

## Controlling floor plan

The user-provided `references/floor-plan/APARTMENT-IN-3D-ROOM-LIST.md` is also cataloged. It confirms the named room inventory only; it has no spatial layout or measurements. Entrance is modeled as the entry zone of the Hallway rather than a separate room, pending any reference showing a separate enclosed foyer.

`references/floor-plan/FLOORPLAN-20261222-02.jpg` is the controlling drawing. `docs/FLOOR_PLAN_TRANSCRIPTION.md` and `data/apartment-layout.json` contain the current v5 transcription. It places the Living Room at northwest, Bedroom 1 directly south of it, Bedroom 2 south-central, Kitchen east of Bedroom 2, and Shower north of Main Bathroom at northeast. The Hallway connects all rooms. The Living Room has one full oblique east boundary from (8,0) to (6,4), with its single entrance arch in that wall—no second Living Room doorway. The south-side outline is stepped: Kitchen begins north of Bedroom 2 (provisional blockout z=4.5 versus z=6), and the three southern window walls align at z=8. Those offsets are blockout estimates, not measurements. Bedroom 1 and Kitchen openings have no door leaf. Remaining dimensions and unmarked offsets are estimates/unknown pending tape checks and user review.

## Batch log

| Batch | Content | Status |
|---|---|---|
| 1 | Entrance + Living Room, walkthrough video, floor plan, panorama | Received 2026-12-22; geometry revised to plan 02 |
| 2 | Bedroom 1 | Awaiting |
| 3 | Bedroom 2 | Awaiting |
| 4 | Kitchen | Awaiting |
| 5 | Main Bathroom + Shower Room | Awaiting |
| 6 | Hallway | Awaiting additional detail / measurements |

## Entrance / Hallway

- **Observed:** dark brown/black paneled entrance door with brown brick-tile surround; cream/off-white walls; beige marble-effect tiles; exposed white pipes; recessed spotlights; black fabric shoe cabinet with basket; stool/folding chair and bags; wall-mounted Arabic notice; framed black calligraphy; two light-wood doors with black top glass; arched opening toward the Living Room.
- **Plan 02 connections:** north entrance door; Living Room arch; Bedroom 1 open doorway; Bedroom 2 grey door; north Shower door and south Bathroom door on the east side; Kitchen open doorway. Hallway size and exact outline are not dimensioned.
- **Open:** measurements, exact furniture positions, door swings/clearances, ceiling height. Keep geometry provisional pending review.

## Living Room

- **Observed:** long room, beige marble-effect tile, cream walls, recessed lights and stepped/tray ceiling; one window on the west wall with London/bus print curtain; AC beside it; red mattress at window end, blue floor mattresses, coffee table, TV on white-cloth folding table, desk/laptop/black office chair, grey-covered sofa, heater, projector, exposed cables.
- **Plan 02:** northwest; estimated 8 m × 4 m. One full oblique east boundary; its only entrance is the arch in that wall. One west-wall window.
- **Modeled:** first-pass furniture from Batch 1 photos. All furnishing positions are estimates and require review against the live preview.
- **Open:** tape dimensions, ceiling height, window size/sill, precise boundary/opening offsets.

## Bedroom 1

- **Identity / connection:** user-confirmed pink room; directly south of Living Room; open doorway (no door leaf) on east side toward Hallway.
- **Plan size:** estimated 6 m × 4 m. One window on the south edge in plan 02.
- **Interior:** no room-specific photos received. Do not furnish until Batch 2.

## Bedroom 2

- **Identity / connection:** user-confirmed grey door; south-central, west of Kitchen; door in its north wall from Hallway.
- **Plan size:** estimated 2.5 m × 2 m. One window on the south edge in plan 02.
- **Interior:** no room-specific photos received. Do not furnish until Batch 3.

## Kitchen

- **Connection:** user-confirmed no door leaf; open doorway directly from Hallway. Plan 02 places Kitchen east of Bedroom 2, with the opening on the north side.
- **Dimensions:** 3 m on one side only, estimated; other side and ceiling height unknown. One south-edge window is drawn.
- **Interior:** no photos received. Do not furnish until Batch 4.

## Shower Room

- **Plan 02:** northeast, north/top of Main Bathroom; separate north/upper light-wood door from Hallway. Estimated 2 m wide; 1.5 m depth is blockout-only. Shower doorway is widened to 1.2 m by user request for the blockout; not tape-measured.
- **Interior:** no photos received. Do not furnish until Batch 5.

## Main Bathroom

- **Plan 02:** directly south/below Shower Room; separate south/lower light-wood door from Hallway. Estimated 2 m wide; 2.5 m depth is blockout-only.
- **Interior:** no photos received. Do not furnish until Batch 5.

## Measurement and modeling rules

- All sketch dimensions are **estimated, not measured**. `null` means unknown. Blockout-only dimensions must stay clearly labeled as estimates.
- Door/window sizes and exact offsets are not measured unless explicitly documented.
- Do not add architecture or furniture absent from references. Detailed interiors wait for photographs.
- People in reference photos are represented as static scene dressing only.
