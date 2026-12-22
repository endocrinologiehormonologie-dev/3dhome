# PROJECT STATUS

**Project:** MY REAL HOME — Level 01 (first-person 3D apartment exploration)
**Current phase:** 3 — Environment Modeling (Entrance + Living Room furnished)
**Status:** Blockout approved by user (2026-12-22). Phase 3 first pass live:
procedural furniture, people as static objects, and photo-matched materials in
the Entrance/Hallway and Living Room. Other rooms stay empty blockout until
their photographs arrive. Next photo batch: Bedroom 1.

## Blockers

- None blocking Phase 2. Dimensions are user-confirmed **estimates** (not
  measured) — the blockout uses them and is marked for approval.
  Tape measurements + toilet/shower door identity still pending (Phase 1
  remains open for refinements).

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-22 | Primary engine: **Three.js, browser-first** | Only engine buildable/previewable in this workspace; one codebase for Windows PC + Android touch; PBR/shadows supported; layout kept as portable JSON data. See `docs/01_ENGINE_DECISION.md`. |
| 2026-12-22 | No placeholder/invented geometry | Master brief rules 1–3: photographs are the source of truth; missing data stays `null`. |
| 2026-12-22 | Photo naming convention adopted | `ROOM-YYYYMMDD-ANGLE-##.jpg` — see `docs/02_PHOTO_GUIDE.md`. |
| 2026-12-22 | Bedroom 1 = pink room (open door); grey door = Bedroom 2 | User-confirmed from Batch 1 photos. |
| 2026-12-22 | Sketch numbers = room width/length; all **estimates**, not measured | User-confirmed. Tape check pending. |
| 2026-12-22 | Kitchen: open doorway, no door leaf, next to Shower Room | User-confirmed. |
| 2026-12-22 | People in photos appear as static objects | User decision: scene dressing in photo positions, not playable characters. |

## Phase checklist

### Phase 1 — Information Collection
- [x] Engine selected and documented
- [x] Photo guide, measurement guide, floor-plan request written
- [x] Room-by-room reference catalog created
- [x] Layout data schema created (all dimensions `null`)
- [x] Batch 1 received: Entrance + Living Room combined, with walkthrough video, floor plan, and panoramic photo(s) (2026-12-22, 22 files)
- [x] Files renamed to convention, duplicate removed, catalog + layout updated
- [x] Floor-plan transcription confirmed by user (v2, 2026-12-22) — all connections confirmed
- [ ] Tape measurements received (Living Room 8×3, Bedroom 1 6×3, Bedroom 2 2.5×2, Toilet 2 m, Kitchen 3 m + ceiling heights)
- [ ] Toilet vs. shower door identity confirmed

### Phase 2 — Architectural Blockout
- [x] Blockout built from confirmed layout (dimensions ESTIMATED, not measured)
- [x] Blockout shown to user for approval (live preview, `npm run dev`)
- [x] Every room reachable; door/window positions verified against references
- [x] User approves layout / reports corrections (approved 2026-12-22)

### Phase 3 — Environment Modeling
- [x] Entrance/Hallway + Living Room furnished from Batch 1 photos
- [ ] Bedroom 1, Bedroom 2, Kitchen, Bathrooms furnished (awaiting photo batches)

### Phases 4–8
Not started. Do not skip ahead: each phase depends on the previous one's approval/data.
