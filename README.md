# MY REAL HOME — Level 01

**Status: Phase 2 blockout v6 rebuilt from your 3D screenshots — awaiting review.**
The current blockout follows the top/angle views in `references/floor-plan/APARTMENT-3D-*.jpg`.
Phase 3's first-pass Entrance/Hallway and Living Room furnishings remain in the scene;
other rooms stay empty until their photographs arrive. All sketch-derived dimensions
remain estimates, not tape measurements.

## Engine decision (summary)

**Primary engine for Level 01: Three.js (WebGL, WebGPU-ready), browser-first.**

See [`docs/01_ENGINE_DECISION.md`](docs/01_ENGINE_DECISION.md) for the full reasoning.
In short: it is the only option that can be built, previewed, and tested *right now*
in this workspace, runs natively on Windows PC and Android (touch) from the same
codebase, supports PBR materials / shadows / physical lights, and lets the layout
live in plain data (`data/apartment-layout.json`) so it can be ported to
Unreal Engine 5 or Unity later without redoing the survey work.

PC quality is prioritised (High/Ultra presets, full shadows, PBR); Android gets the
same scene with a touch control layer and lower presets — not a reduced scene.

## Next steps

1. **Review the revised live preview** against `references/floor-plan/APARTMENT-3D-01-TOP.jpg` and its four angled views. This version rebuilds the mostly rectangular Living Room with a short angled southeast entry, the stepped Hallway, and the room adjacencies shown in your model; approval is pending.
2. When ready, upload **Batch 2: Bedroom 1** photographs using [`docs/02_PHOTO_GUIDE.md`](docs/02_PHOTO_GUIDE.md).
3. Tape measurements and ceiling heights remain helpful for replacing estimated blockout values; see [`docs/03_MEASUREMENT_GUIDE.md`](docs/03_MEASUREMENT_GUIDE.md).

Track progress in [`docs/05_REFERENCE_CATALOG.md`](docs/05_REFERENCE_CATALOG.md)
(room-by-room checklist) and [`PROJECT_STATUS.md`](PROJECT_STATUS.md).

## Project layout

```
3dhome/
├── README.md                  Project overview (this file)
├── PROJECT_STATUS.md          Phase tracker / blockers / decisions log
├── data/
│   └── apartment-layout.json  Layout data schema — all dimensions null until surveyed
├── docs/
│   ├── 01_ENGINE_DECISION.md
│   ├── 02_PHOTO_GUIDE.md
│   ├── 03_MEASUREMENT_GUIDE.md
│   ├── 04_FLOOR_PLAN_REQUEST.md
│   ├── 05_REFERENCE_CATALOG.md
│   └── templates/
├── references/                 YOUR photographs, one folder per room (source of truth)
│   ├── living-room/  bedroom-01/  bedroom-02/  kitchen/
│   ├── bathroom/  shower-room/  hallway/
├── assets/                    (Phase 3+) environment, materials, textures, models, lighting
├── src/                       (Phase 5+) gameplay, UI, audio — modular, expandable
├── scenes/  tests/  build/
└── documentation/
```

## Ground rules (from the master brief)

- Photographs are the primary source of truth. No invented architecture, doors,
  windows, or furniture.
- Missing dimensions are recorded as `null` / "unknown" and asked about — never guessed.
- A proposed blockout (Phase 2) will be shown to you for approval before detailed modeling.
- No feature is claimed working until it has been tested.
- The build stays playable at every phase; Level 02 work must not break Level 01.

## Phases

| Phase | Name | Status |
|---|---|---|
| 1 | Information collection | Batch 1 logged; tape measurements still pending |
| 2 | Architectural blockout | **v6 rebuilt from user 3D screenshots — awaiting review** |
| 3 | Environment modeling | Entrance/Hallway + Living Room first pass built; remaining rooms await photos and blockout re-approval |
| 4 | Materials & lighting | Not started |
| 5 | Gameplay (Walk / Free-Fly) | Not started |
| 6 | User interface | Not started |
| 7 | Testing | Not started |
| 8 | Final build (PC, then Android packaging) | Not started |
