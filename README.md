# MY REAL HOME — Level 01

**Restart target: Unreal Engine 5.** Windows PC is primary; Android is secondary.
The previous Three.js/Vite prototype has been moved intact to
`archive/threejs-prototype/`. It is archived for reference, not the active project.

## Restart status

There is **not yet an Unreal `.uproject` or UE scene** in this repository. This
workspace has no Unreal Editor/build toolchain, so it cannot create, compile, or
verify a UE project. `unreal/` contains the UE5 setup and implementation
specification only. Start the actual project on a machine with Unreal Engine 5,
then bring its project files back here.

The five user-provided 3D screenshots in `references/floor-plan/` are the current
spatial reference. The hand-drawn plans and photo references remain available.
`data/apartment-layout.json` is retained as a **draft reference**, not an approved
UE scene specification; rebuild and confirm the blockout from the screenshots
before detailed modeling.

## Next steps

1. Create the Unreal project as described in [`unreal/PROJECT_SPEC.md`](unreal/PROJECT_SPEC.md).
2. Reconstruct the room shells and openings from the saved 3D screenshots; ask the
   user to approve the UE blockout before detailed modeling.
3. Replace sketch/blockout estimates with tape measurements when provided.
4. Bring the UE `.uproject`, `Content/`, and any required source files into the
   `unreal/` area so they can be reviewed and tested.

## Source references and data

- [`references/floor-plan/`](references/floor-plan/) — hand-drawn plans and 3D
  top/angle screenshots (top view controls topology).
- [`references/`](references/) — room photographs, panorama, and walkthrough.
- [`data/apartment-layout.json`](data/apartment-layout.json) — retained engine-
  independent layout draft; unknown survey values remain `null`.
- [`docs/`](docs/) — photo, measurement, and floor-plan survey records.
- [`archive/threejs-prototype/`](archive/threejs-prototype/) — previous preview
  implementation, preserved intact for reference.

## Ground rules

- Do not delete or overwrite source photos, screenshots, or the hand-drawn plans.
- Use photographs for interior finishes/furniture and the 3D screenshots for
  room topology; do not invent unshown doors/windows.
- The current JSON geometry is provisional until checked against the screenshots
  and approved by the user. Known sketch dimensions remain estimates, not measured.
- Do not claim the UE project, controls, or platform builds work before they have
  been implemented and tested in Unreal.
- Keep Level 01 modular for future expansion.
