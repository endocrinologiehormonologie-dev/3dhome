# PROJECT STATUS

**Project:** MY REAL HOME — Level 01 (first-person 3D apartment exploration)
**Current phase:** 3 — Environment Modeling (Entrance + Living Room furnished)
**Status:** Phase 3 first pass exists, but revised Phase 2 v4 is pending user re-approval. The user said the prior build differed from floor plan 02; the geometry, openings, spawn, and documentation have now been revised against that drawing. Other rooms stay empty blockout until photographs arrive. Next photo batch: Bedroom 1, after the revised plan is reviewed.

## Blockers

- Revised Phase 2 v4 needs user re-approval against `FLOORPLAN-20261222-02.jpg`.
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
| 2026-12-22 | Plan 02 controls the revised topology | Shower north of Bathroom; Bedroom 1 south of Living Room; Kitchen east of Bedroom 2; Living Room has one full oblique boundary with its only entrance arch. Re-approval pending. |
| 2026-12-22 | Shower doorway widened to 1.2 m | User selected 1.2 m; applies only to Shower entrance. Living Room keeps exactly one entry arch in its oblique wall. |
| 2026-12-22 | Plan 02 blockout rebuilt as v5 | Restored full diagonal boundary from (8,0) to (6,4); removed the erroneous extra straight wall segment. User re-approval pending. |
| 2026-12-22 | “Apartment in 3D” attachment cataloged | Confirms room names only; no geometry supplied. Entrance remains an access zone in Hallway pending a spatial reference showing otherwise. |
| 2026-12-22 | People in photos appear as static objects | User decision: scene dressing in photo positions, not playable characters. |

## Phase checklist

### Phase 1 — Information Collection
- [x] Engine selected and documented
- [x] Photo guide, measurement guide, floor-plan request written
- [x] Room-by-room reference catalog created
- [x] Layout data schema created (all dimensions `null`)
- [x] Batch 1 received: Entrance + Living Room combined, with walkthrough video, floor plan, and panoramic photo(s) (2026-12-22, 22 files)
- [x] Files renamed to convention, duplicate removed, catalog + layout updated
- [x] Floor-plan plan 02 transcribed as v4; revised geometry awaiting user re-approval
- [ ] Tape measurements received (Living Room 8×4, Bedroom 1 6×4, Bedroom 2 2.5×2, wet rooms 2 m wide, Kitchen one side 3 m + ceiling heights)
- [x] Shower is north / Bathroom south per plan 02

### Phase 2 — Architectural Blockout
- [x] Initial blockout built and shown in live preview
- [x] Revised v4 geometry, openings, and spawn implemented from plan 02 (dimensions ESTIMATED)
- [ ] User re-approval of revised plan 02 blockout
- [ ] Validate room reachability and opening positions in live preview

### Phase 3 — Environment Modeling
- [x] Entrance/Hallway + Living Room furnished from Batch 1 photos
- [ ] Bedroom 1, Bedroom 2, Kitchen, Bathrooms furnished (awaiting photo batches)

### Phases 4–8
Not started. Do not skip ahead: each phase depends on the previous one's approval/data.
