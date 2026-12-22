# 01 — Engine Decision

## Decision

**Primary engine for Level 01: Three.js (WebGL, WebGPU-ready), browser-first.**

The apartment is built as data-driven Three.js modules (one module per room,
shared materials/lighting systems), with the layout stored in
`data/apartment-layout.json`. The same data model is portable to Unreal Engine 5
or Unity later; the survey work (photos, measurements, layout) is engine-independent
and will not be wasted.

## Options evaluated

### Option A — Unreal Engine 5
Strengths: best-in-class realistic environments (Lumen, Nanite), excellent
first-person tooling, strong PC visuals.
Limitations here: no UE installation/license/build toolchain in this workspace;
cannot be previewed live in this environment; Windows `.exe` and Android APK
packaging would require external machines and engine installs. Choosing UE now
would mean promising a build pipeline that cannot be executed or verified here.

### Option B — Unity (URP/HDRP)
Strengths: mature, cross-platform (Windows + Android), good PBR pipeline.
Limitations here: same toolchain problem as UE — no Unity install, no verified
build pipeline in this workspace, and HDRP on Android would need careful
profiling. Unity remains a legitimate future port target.

### Option C — Three.js / WebGL (chosen)
Strengths:
- Buildable, runnable, and *previewable live* in this workspace today.
- One codebase serves Windows PC (mouse + keyboard, High/Ultra presets) and
  Android (touch joystick + look controls, Medium/Low presets) — the mobile
  layer required by the brief, without a second engine.
- PBR materials, physically-based lights, shadow mapping, glass/transparency,
  and post-processing are all supported.
- Layout stored as JSON data, rooms as independent modules — exactly the
  modular, expandable architecture the brief requires.
Limitations (stated honestly):
- Not a native `.exe`/APK out of the box. Phase 8 packaging options:
  **PWA** (installable, offline-capable — simplest), **Capacitor** (wraps the
  web build in a real Android APK), or **Electron** (Windows desktop shell).
  The decision is deferred until the scene is locked, because it does not
  affect any gameplay or modeling work.
- AAA global illumination (Lumen-class) is not available; realistic daylight
  and indoor lighting will be achieved with shadow-casting directional +
  point lights, light probes/ambient control, and tone mapping instead.

## Platform policy

- **Windows PC first**: full keyboard/mouse, sprint, jump (if enabled),
  High/Ultra presets, unrestricted window sizes.
- **Android second**: identical scene, touch controls (left joystick, right-side
  look, mode/pause buttons), Medium preset by default. No feature is removed
  from the scene for mobile — only resolution/shadow settings scale.

## Consequence

Phase 1 is engine-independent. When photographs and measurements arrive, Phase 2
builds the blockout directly from `data/apartment-layout.json` — no re-survey
needed if we later port to Unreal/Unity.
