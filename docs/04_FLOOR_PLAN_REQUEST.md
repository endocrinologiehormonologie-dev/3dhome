# 04 — Floor Plan Request

A simple floor plan is the **single most valuable document** for this project —
it settles the questions photographs alone leave ambiguous: which room connects
to which, where doors sit in their walls, and the overall proportions.

## What I need

1. **A hand-drawn plan, photographed** (pen and paper is perfect), **or**
2. A digital sketch (phone drawing app / any editor), **or**
3. If you have an official plan from the building/landlord, a photo/scan of it.

If you have none of these, the guide below shows how to draw one in ~20 minutes.
It does not need to be architectural-quality — it needs to be *unambiguous*.

## Drawing rules

- Draw **one rectangle per room**. Do not worry about perfect scale — worry about
  correct **connections and relative sizes**.
- Label every room (`Living Room`, `Bedroom 1`, `Bedroom 2`, `Kitchen`,
  `Main Bathroom`, `Shower Room`, `Hallway`).
- **Walls:** solid thick lines. **Windows:** thin double line with a gap in the
  wall. **Doors:** a gap in the wall + a line showing the leaf + an arc showing
  which way it swings (into which room).
- **Mark the apartment entrance** clearly.
- Write **one dimension on each wall** (length in metres) if you have measured.
  If not, write `?` — I will ask for those specific numbers.
- Mark **approximate furniture footprints** (rectangle + label, e.g. `SOFA`) —
  this prevents the 3D version from placing furniture where yours isn't.
- Mark **steps/level changes** with a small `↑`/`↓` note.
- Add a **rough north arrow** or note which wall faces the street — helps with
  daylight direction. (Optional but useful.)

## Blank template

A ready-to-trace template is at [`templates/floor-plan-template.md`](templates/floor-plan-template.md)
— it lists every room, opening, and question the drawing should answer, in the
exact order to draw them.

## What happens with it

1. I transcribe your plan into `data/apartment-layout.json` (dimensions stay
   `null` where unknown).
2. I show you the transcribed plan back for confirmation **before** Phase 2.
3. Only after you approve it do I build the 3D blockout.

**Do not wait for a perfect plan.** A rough sketch with correct connections and
one dimension per room is enough to start; we refine as photos arrive.
