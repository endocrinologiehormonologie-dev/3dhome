# 01 — Engine Decision

## Decision

**Selected target engine: Unreal Engine 5.** The user selected Unreal Engine 5 on 2026-12-22.

The final Level 01 apartment is intended to be a modular Unreal project, targeting Windows PC first and Android second. Rooms, walls, openings, materials, and gameplay systems should be implemented with reusable UE components/Blueprints and engine-native lighting, collision, input, and packaging.

## Current implementation status

The repository currently contains a **Three.js/Vite browser prototype**, not an Unreal project. It remains useful as a temporary layout-review tool and as a data-driven reference, but it is not the selected delivery engine and must not be described as the final build. The current workspace has no Unreal Engine editor/build toolchain, so Unreal scenes, native builds, and Android packaging cannot be compiled or verified here. UE implementation and validation require an Unreal-capable machine/editor.

The apartment layout in `data/apartment-layout.json`, user photographs, measurements, and the saved 3D plan screenshots remain engine-independent source data. Preserve them during migration; do not treat the prototype's implementation choices as authority where they differ from the references.

## Unreal target requirements

- **Windows PC first:** first-person keyboard/mouse, walk/free-fly modes, collision, interaction prompts, settings, and quality presets.
- **Android second:** same rooms and interactions with touch movement/look controls and a device-appropriate quality preset.
- Modular room/architecture construction so future levels can extend the project without breaking Level 01.
- Use UE-native materials, lighting, collision, input, and packaging. Confirm the exact UE5 minor version and Android device targets when the Unreal project is started.
- Keep unknown dimensions unknown; label screenshot-derived offsets as estimates and replace them only with measurements or user-confirmed references.

## Other options

- **Unity:** not selected.
- **Three.js/WebGL:** not selected as the final engine; retained only as the existing browser-based layout prototype until an Unreal project is available.

## Consequences / next steps

1. Keep the present prototype available for previewing and correcting the topology.
2. After the blockout is approved, create an Unreal Engine 5 project and migrate the validated room layout into modular UE geometry.
3. Re-test movement, collision, interactions, Windows packaging, and Android packaging in the Unreal editor/device toolchain. Do not claim these UE deliverables work until they have actually been built and tested.
