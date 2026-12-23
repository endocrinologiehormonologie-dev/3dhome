# PROJECT STATUS

**Project:** MY REAL HOME — Level 01 (first-person 3D apartment exploration)
**Selected target engine:** Unreal Engine 5 (user-selected)
**Current phase:** Phase 2 blockout review / Unreal migration not started
**Status:** The v6 topology is available in a temporary Three.js browser prototype and awaits user review. The final project target is Unreal Engine 5; its project, room geometry, and builds have not yet been implemented or tested. Existing Entrance/Hallway and Living Room furniture is prototype-only.

## Blockers

- Unreal Engine 5 editor/build toolchain is not available in this workspace; UE migration and platform builds are not started.
- Phase 2 v6 topology is represented in the temporary Three.js preview and awaits user review. All unmeasured dimensions remain estimates.
- Tape checks and ceiling heights remain pending.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-22 | Target engine: **Unreal Engine 5** | User-selected. Windows PC primary, Android secondary. The existing Three.js app remains a temporary browser prototype only; Unreal migration is not implemented. See `docs/01_ENGINE_DECISION.md`. |
| 2026-12-22 | No placeholder/invented geometry | Master brief rules 1–3: photographs are the source of truth; missing data stays `null`. |
| 2026-12-22 | Photo naming convention adopted | `ROOM-YYYYMMDD-ANGLE-##.jpg` — see `docs/02_PHOTO_GUIDE.md`. |
| 2026-12-22 | Bedroom 1 = pink room (open door); grey door = Bedroom 2 | User-confirmed from Batch 1 photos. |
| 2026-12-22 | Sketch numbers = room width/length; all **estimates**, not measured | User-confirmed. Tape check pending. |
| 2026-12-22 | Kitchen: open doorway, no door leaf, next to Shower Room | User-confirmed. |
| 2026-12-22 | User 3D screenshots control v6 topology | Living Room mostly rectangular with a short oblique southeast entry; stepped Hallway; Kitchen below the wet rooms and east of Bedroom 2; Shower above Bathroom. User review pending. |
| 2026-12-22 | Shower doorway widened to 1.2 m | User selected 1.2 m; applies only to Shower entrance. Living Room keeps exactly one entry arch in its oblique wall. |
| 2026-12-22 | User 3D screenshots transcribed as v6 | Living Room straight east wall ends in a short southeast diagonal arch entry; Kitchen begins directly below the wet rooms. User review pending. |
| 2026-12-22 | “Apartment in 3D” references cataloged | Markdown file confirms room names; the subsequently provided top/angle screenshots now supply topology. Entrance is an access zone in Hallway, not a separate enclosed foyer. |
| 2026-12-22 | People in photos appear as static objects | User decision: scene dressing in photo positions, not playable characters. |

## Phase checklist

### Phase 1 — Information Collection
- [x] Unreal Engine 5 selected and documented
- [ ] Unreal project skeleton created (requires UE5 editor/build toolchain)
- [x] Photo guide, measurement guide, floor-plan request written
- [x] Room-by-room reference catalog created
- [x] Layout data schema created (all dimensions `null`)
- [x] Batch 1 received: Entrance + Living Room combined, with walkthrough video, floor plan, and panoramic photo(s) (2026-12-22, 22 files)
- [x] Files renamed to convention, duplicate removed, catalog + layout updated
- [x] 3D top/angle references transcribed as v6; user review pending
- [ ] Tape measurements received (Living Room 8×4, Bedroom 1 6×4, Bedroom 2 2.5×2, wet rooms 2 m wide, Kitchen one side 3 m + ceiling heights)
- [x] Shower is north / Bathroom south per 3D reference

### Phase 2 — Architectural Blockout
- [x] Temporary Three.js prototype blockout rebuilt from user 3D screenshots (unmeasured dimensions ESTIMATED)
- [ ] User review / approval of v6 topology against the 3D screenshots
- [ ] Recreate approved blockout in Unreal Engine 5
- [ ] Validate room reachability and openings in the UE5 build

### Phase 3 — Environment Modeling
- [x] Entrance/Hallway + Living Room first-pass furnishing exists in the Three.js prototype only
- [ ] Migrate/redo furnishing in UE5 from Batch 1 references after blockout approval
- [ ] Bedroom 1, Bedroom 2, Kitchen, Bathrooms furnished in UE5 (awaiting photo batches)

### Phases 4–8
Not started. Do not skip ahead: each phase depends on the previous one's approval/data.
