# Floor Plan Transcription — Plan 02 (v5)

**Current controlling drawing:** `references/floor-plan/FLOORPLAN-20261222-02.jpg`
**Supersedes for geometry:** the earlier transcription and Phase 2 v2/v3 notes.
**Status:** revised against the drawing; dimensions remain estimates and final user re-approval is pending.

## 3D reference cross-check

`references/floor-plan/APARTMENT-IN-3D-ROOM-LIST.md` is the user-provided “Apartment in 3D” reference. It lists Living Room, Bedroom 1, Bedroom 2, Kitchen, Hallway, Shower, Bathroom, and Entrance, but contains no drawing, coordinates, dimensions, wall lines, or door/window positions. I use it to verify the room inventory only; it cannot determine geometry. “Entrance” remains the entry door/access zone of the Hallway, not a separate enclosed room, consistent with the entrance photos. The latest hand-drawn plan remains the geometric reference until a 3D image/model with spatial detail is provided.

## Orientation and interpretation

For the blockout only, the top of the drawing is north (`z = 0`), the bottom is south (increasing `z`), and east is increasing `x`. The sketch is not a measured survey. Room sizes, depths not written on the drawing, hallway widths, and precise opening offsets remain estimates or unknown; the JSON must not present them as measured.

The plan reads as:

- **North / top:** Living Room at the west/left; apartment entrance in the central hallway; Shower at the northeast/right, with Main Bathroom directly south/below it.
- **Middle:** Hallway runs between the Living Room's irregular east boundary and the wet rooms, then continues south toward the bedroom and kitchen entrances.
- **South / bottom:** Bedroom 1 directly south of the Living Room; Bedroom 2 south-central; Kitchen east of Bedroom 2. The three rooms shown along the south edge each have a window.
- **West / left edge:** Living Room window, plus Bedroom 1's south window.

## Geometry represented in `data/apartment-layout.json`

- **Living Room:** estimated 8 m × 4 m; northwest. Its east boundary is one full oblique wall running from (8,0) to (6,4); the room has exactly one entrance, an arch in that wall. The west wall has one window.
- **Bedroom 1:** estimated 6 m × 4 m; directly south of Living Room; doorless open doorway on its east side near the north end; one window on its south wall. User-confirmed identity: pink room.
- **Hallway:** central, connecting the entrance, Living Room arch, Bedroom 1 open doorway, Bedroom 2 grey door, two wet-room doors, and open Kitchen doorway. Its exact dimensions are not specified and remain a blockout estimate.
- **Bedroom 2:** estimated 2.5 m east-west × 2 m north-south; south-central, west of Kitchen. Its north edge is farther south than the Kitchen's; grey door in that north wall; one south-wall window.
- **Kitchen:** sketch labels 3 m on one side; other side is unknown. It is east of Bedroom 2 and starts farther north; it has a south-wall window and opens from the Hallway through a rectangular doorway **without a door leaf**.
- **Shower Room:** north of Main Bathroom at the northeast; estimated 2 m wide and 1.5 m deep for blockout only; north/upper wood-and-glass door.
- **Main Bathroom:** directly south of Shower Room; estimated 2 m wide and 2.5 m deep for blockout only; south/lower wood-and-glass door.

The Kitchen north start (z=4.5), Bedroom 2 north start (z=6), wet-room depths, and hallway outline are provisional blockout estimates—not tape measurements. Bedroom 1, Bedroom 2, and Kitchen south edges are aligned at z=8 in the preview. The Shower doorway is 1.2 m by user choice, not a measured dimension. Please review the rebuilt geometry against the drawing; approval is still pending.

## Openings and windows

- North edge: black apartment entrance door into the Hallway.
- Living Room/Hallway: arched opening in the slanted east boundary of the Living Room.
- Bedroom 1: open, door-leaf-free doorway on its east wall.
- Bedroom 2: grey door on its north wall.
- Shower / Main Bathroom: separate light-wood doors with black top glass on their west-facing hallway wall; Shower north, Bathroom south. The Shower doorway is set to 1.2 m by user choice for this blockout; its width is not measured.
- Kitchen: open, door-leaf-free rectangular doorway on its north side from the Hallway.
- Windows: Living Room west wall; Bedroom 1, Bedroom 2, and Kitchen south walls, as drawn.

Opening widths and precise positions are not dimensioned in the sketch and remain blockout defaults/estimates.

## User-confirmed constraints retained

- Bedroom 1 is the pink room; the grey door is Bedroom 2.
- Sketch numbers are room dimensions, not window dimensions.
- Living Room and Bedroom 1 are 4 m wide; those values are estimates, not measurements.
- Living Room has exactly one entrance: the arch in the single full oblique wall.
- Kitchen has no door leaf and opens directly to the Hallway.
- Shower is north/top; Main Bathroom is directly below/south.
- People visible in reference photos are static scene objects, not playable/animated characters.
- Photos remain the primary source for room interiors and furnishing; unphotographed rooms stay empty blockout.

## Still required

- User review / approval of revised plan 02 geometry.
- Tape measurements for all estimated dimensions, plus ceiling heights.
- Bedroom 1, Bedroom 2, Kitchen, Bathroom, and Shower Room photo batches before detailed interior modeling.
