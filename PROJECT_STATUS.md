# PROJECT STATUS

**Project:** MY REAL HOME — Level 01
**Selected engine:** Unreal Engine 5 (user-selected)
**Current stage:** Fresh UE5 setup/specification
**Status:** The previous Three.js/Vite prototype has been archived at
`archive/threejs-prototype/`. No UE `.uproject`, scene, or build exists yet.
References, room survey documents, and the layout JSON draft are preserved. The
UE5 setup/implementation plan is in `unreal/PROJECT_SPEC.md`.

## Blockers

- The workspace has no Unreal Editor/build toolchain. Actual project creation,
  compilation, and Windows/Android testing must happen on a UE-capable machine.
- The v6 geometry in `data/apartment-layout.json` is a **draft from the old
  prototype**, not an approved or imported Unreal layout. Rebuild and review it
  from the saved top/angle screenshots in the UE blockout.
- Sketch measurements are estimates; tape checks and ceiling heights are pending.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-22 | Target engine: **Unreal Engine 5** | User-selected. Windows PC primary, Android secondary. See `docs/01_ENGINE_DECISION.md`. |
| 2026-12-22 | Archive, don't delete, the Three.js prototype | User requested a fresh start and selected archive. Source is preserved under `archive/threejs-prototype/`; Git history remains intact. |
| 2026-12-22 | Keep source references and survey data | Photos, hand sketches, five 3D screenshots, and known estimates remain the reconstruction sources. |
| 2026-12-22 | No invented geometry | Missing measured dimensions remain unknown; blockout estimates must be labeled and approved. |
| 2026-12-22 | Bedroom 1 = pink room; grey door = Bedroom 2 | User-confirmed from Batch 1 photos. |
| 2026-12-22 | Kitchen has an open entry, no door leaf | User-confirmed. |
| 2026-12-22 | Shower is north of Main Bathroom | User-confirmed and visible in the 3D reference. |
| 2026-12-22 | Shower opening width: 1.2 m | User-selected blockout width; not tape-measured. |
| 2026-12-22 | People in photos are static scene objects | User decision; not playable or animated. |

## Restart checklist

### UE5 setup
- [x] Unreal Engine 5 selected and documented
- [x] UE5 project specification and proposed content organization written
- [ ] UE5 editor/version selected on an Unreal-capable machine
- [ ] Create actual `.uproject` and UE content folders
- [ ] Rebuild the architecture-only blockout in UE from the saved 3D screenshots
- [ ] Compare UE top/angle screenshots with references and obtain user approval
- [ ] Build and test Windows PC target
- [ ] Build and test Android touch/performance/APK target

### Survey inputs retained
- [x] Batch 1 entrance + Living Room photos, walkthrough, panorama, and hand plans
- [x] User-provided 3D room-plan top view and four angled views saved in `references/floor-plan/`
- [x] Layout JSON retained as an explicitly unapproved draft
- [ ] Tape measurements and ceiling heights
- [ ] Bedroom 1, Bedroom 2, Kitchen, Bathroom, and Shower Room photos

### Previous prototype
- [x] Three.js/Vite prototype archived intact under `archive/threejs-prototype/`
- [ ] Do not treat archived prototype geometry or furniture as final UE implementation
