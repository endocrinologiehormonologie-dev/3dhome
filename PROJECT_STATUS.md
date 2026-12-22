# PROJECT STATUS

**Project:** MY REAL HOME — Level 01 (first-person 3D apartment exploration)
**Current phase:** 3 — Environment Modeling (Entrance + Living Room furnished)
**Status:** Phase 2 v6 rebuilt from the user-provided 3D top/angle screenshots; user review pending. Phase 3 first-pass furniture remains only in Entrance/Hallway and Living Room. Other rooms stay empty blockout until photos arrive.

## Blockers

- Phase 2 v6 topology rebuilt from the five user 3D screenshots; user review pending. All unmeasured dimensions remain estimates.
- Dimensions are user-confirmed **estimates**, not measurements; tape checks and ceiling heights remain pending.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-22 | Primary engine: **Three.js, browser-first** | Only engine buildable/previewable in this workspace; one codebase for Windows PC + Android touch; PBR/shadows supported; layout kept as portable JSON data. See `docs/01_ENGINE_DECISION.md`. |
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
- [x] Engine selected and documented
- [x] Photo guide, measurement guide, floor-plan request written
- [x] Room-by-room reference catalog created
- [x] Layout data schema created (all dimensions `null`)
- [x] Batch 1 received: Entrance + Living Room combined, with walkthrough video, floor plan, and panoramic photo(s) (2026-12-22, 22 files)
- [x] Files renamed to convention, duplicate removed, catalog + layout updated
- [x] 3D top/angle references transcribed as v6; user review pending
- [ ] Tape measurements received (Living Room 8×4, Bedroom 1 6×4, Bedroom 2 2.5×2, wet rooms 2 m wide, Kitchen one side 3 m + ceiling heights)
- [x] Shower is north / Bathroom south per 3D reference

### Phase 2 — Architectural Blockout
- [x] Initial blockout built and shown in live preview
- [x] v6 topology, openings, and spawn rebuilt from user 3D screenshots (unmeasured dimensions ESTIMATED)
- [ ] User review / approval of v6 blockout against the 3D screenshots
- [ ] Validate room reachability and opening positions in live preview

### Phase 3 — Environment Modeling
- [x] Entrance/Hallway + Living Room furnished from Batch 1 photos
- [ ] Bedroom 1, Bedroom 2, Kitchen, Bathrooms furnished (awaiting photo batches)

### Phases 4–8
Not started. Do not skip ahead: each phase depends on the previous one's approval/data.
