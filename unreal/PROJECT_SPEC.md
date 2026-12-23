# Fresh UE5 Project Specification — MY REAL HOME, Level 01

**State:** planning only. The old browser prototype is archived. No Unreal project
has been generated, built, or verified yet. The exact UE5 minor version must be
selected on the machine that has the editor installed.

## Goal

Create a realistic, first-person apartment walkthrough for Windows PC first and
Android second. Reconstruct architecture from the reference images, preserve
unknown dimensions as unknown, and present an architecture-only blockout for
user approval before detailed modeling.

## Authoritative inputs

- **Spatial/topology reference:** `../references/floor-plan/APARTMENT-3D-01-TOP.jpg`
  plus `APARTMENT-3D-02-ANGLE.jpg` through `APARTMENT-3D-05-ANGLE.jpg`.
- **Room interiors:** photographs in `../references/` (photos are authoritative
  for finishes and furniture, not the flat colors in the 3D screenshots).
- **Survey draft:** `../data/apartment-layout.json`. Its current geometry is
  provisional and is not yet an approved UE scene layout; verify/rebuild it from
  the screenshots before import.
- **Measurement rules and photos:** `../docs/03_MEASUREMENT_GUIDE.md` and
  `../docs/05_REFERENCE_CATALOG.md`.

## Required topology to verify in the UE blockout

The five 3D screenshots show the following arrangement; check each against the
images when building the scene:

- Living Room at northwest; mostly rectangular, with a short oblique southeast
  corner and its single Hallway opening in that angled segment.
- Bedroom 1 directly south of the Living Room; hallway doorway on its east side.
- Bedroom 2 south-central, east of Bedroom 1; grey-door entry from the Hallway.
- Kitchen east of Bedroom 2 and directly below the wet-room pair; open entry from
  the Hallway with no door leaf.
- Shower at northeast/north, Bathroom immediately below/south; separate entries
  from the Hallway.
- Central stepped Hallway connects rooms; the apartment Entrance is at its north
  end and is not a separate enclosed foyer in the references.
- Windows shown on the Living Room exterior side and along the south edges of
  Bedroom 1, Bedroom 2, and Kitchen.

Room extents, exact wall offsets, opening widths, and heights must be confirmed
against the screenshots and the user’s known sketch estimates. The user-selected
1.2 m Shower doorway width is a blockout choice, not a tape measurement. Living
Room and Bedroom 1 are 4 m wide per the user's earlier correction; sketch values
are estimates pending tape checks. Keep all other unmeasured dimensions unknown
or clearly labeled as provisional.

## Proposed UE content organization

Create this structure inside the actual UE project after choosing its version:

```text
Content/
  Apartment/
    Maps/Level01_Blockout
    Blueprints/Architecture/   (room shell, wall segment, opening, door, window)
    Blueprints/Rooms/          (one builder/actor per room; data-driven)
    Materials/                 (only photo-supported finishes)
    Lighting/
    UI/
    Input/
    Data/                      (approved layout data and room definitions)
```

Prefer reusable room/wall/opening actors or components over one monolithic level.
Keep the validated room dimensions and topology in a data asset or importer so
future Level 02 work does not require duplicating architecture logic.

## Build and validation sequence

1. On the UE-capable machine, create a fresh First Person project for the chosen
   UE5 version and record that exact version here.
2. Build an **architecture-only** Level 01 blockout from the screenshot topology.
   Do not add furniture or decorative detail yet.
3. Add collision and verify a complete walkable route through every room.
4. Capture a top-down and several angled screenshots from UE and compare them
   against the user’s five reference screenshots.
5. Get user approval of the UE blockout; record corrections before detailing.
6. Add room furnishings/materials only from the room-specific photos and later
   measurement/photo batches.
7. Test Windows PC controls/build first. Test Android touch/performance and APK
   packaging separately; do not claim either platform works until built and run.

## Current blocker

The Arena workspace does not contain Unreal Engine Editor or its build tools. This
repository can preserve the references and prepare this specification, but cannot
create or validate the actual UE project here. The user or a UE-capable machine
must create the project and provide its files before implementation can continue.
