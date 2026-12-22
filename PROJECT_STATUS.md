# PROJECT STATUS

**Project:** MY REAL HOME — Level 01 (first-person 3D apartment exploration)
**Current phase:** 1 — Information Collection
**Status:** Awaiting first batch of reference photographs + floor plan / measurements

## Blockers

- ⛔ No reference photographs received yet.
- ⛔ No floor plan / hand-drawn layout received yet.
- ⛔ No measurements received yet.

Phase 2 (architectural blockout) must not start until the Living Room + hallway
connections are documented well enough to build without inventing doors or walls.
If a room's connection or dimensions are unclear, it will be flagged as an open
question in the reference catalog — not assumed.

## Decisions log

| Date | Decision | Reason |
|---|---|---|
| 2026-12-22 | Primary engine: **Three.js, browser-first** | Only engine buildable/previewable in this workspace; one codebase for Windows PC + Android touch; PBR/shadows supported; layout kept as portable JSON data. See `docs/01_ENGINE_DECISION.md`. |
| 2026-12-22 | No placeholder/invented geometry | Master brief rules 1–3: photographs are the source of truth; missing data stays `null`. |
| 2026-12-22 | Photo naming convention adopted | `ROOM-YYYYMMDD-ANGLE-##.jpg` — see `docs/02_PHOTO_GUIDE.md`. |

## Phase checklist

### Phase 1 — Information Collection
- [x] Engine selected and documented
- [x] Photo guide written
- [x] Measurement guide written
- [x] Floor-plan request written
- [x] Room-by-room reference catalog created
- [x] Layout data schema created (all dimensions `null`)
- [x] Batch 1 received: Entrance + Living Room combined, with walkthrough video, floor plan, and panoramic photo(s) (2026-12-22, 22 files)
- [x] Files renamed to convention, duplicate removed, catalog + layout updated
- [x] Floor-plan transcription confirmed by user (v2, 2026-12-22) — except Kitchen door
- [ ] Living Room / hallway measurements received
- [ ] Floor plan / hand-drawn layout received
- [ ] First measurements received
- [ ] Catalog updated from Batch 1; open questions listed for the user

### Phase 2 — Architectural Blockout
- [ ] Blockout built from surveyed data only
- [ ] Blockout shown to user for approval
- [ ] Every room reachable; door/window positions verified against references

### Phases 3–8
Not started. Do not skip ahead: each phase depends on the previous one's approval/data.
e previous one's approval/data.
