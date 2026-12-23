// Phase 2 v6 3D-reference layout validation — no rendering needed.
// Run: npm test
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../../../data/apartment-layout.json', import.meta.url), 'utf8'));
const plan = data.blockout;
let failures = 0;
const check = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) failures++; };

check(!!plan, 'blockout section present');
check(plan.status.includes('archived-prototype'), 'layout data is explicitly marked as archived prototype geometry');
const rooms = new Map(plan.rooms.map((r) => [r.id, r]));
check(rooms.size === 7, `7 rooms defined (got ${rooms.size})`);
for (const r of plan.rooms) check(r.poly ? r.poly.length >= 3 : r.x1 > r.x0 && r.z1 > r.z0, `${r.id} has positive area`);

const rects = plan.rooms.filter((r) => !r.poly);
for (let i = 0; i < rects.length; i++) {
  for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i], b = rects[j];
    const overlap = a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;
    check(!overlap, `${a.id} does not overlap ${b.id}`);
  }
}
const openingCount = new Map();
const openings = [];
for (const w of plan.walls) {
  for (const op of w.openings) {
    if (w.axis === 'diag') check(op.at > 0 && op.at < 1, `diag opening fraction ${op.at} inside oblique wall`);
    else check(op.at > w.from && op.at < w.to, `opening at ${op.at} inside wall ${w.axis}=${w.fixed} [${w.from},${w.to}]`);
    if (op.id) openingCount.set(op.id, (openingCount.get(op.id) || 0) + 1);
    openings.push({ wall: w, op });
  }
}
const diagonal = plan.walls.filter((w) => w.axis === 'diag');
check(diagonal.length === 1, 'one diagonal Living Room / Hallway wall segment');
check(JSON.stringify(diagonal[0]?.from) === JSON.stringify([8, 3.2]) && JSON.stringify(diagonal[0]?.to) === JSON.stringify([7.2, 4]), 'short oblique wall sits at Living Room southeast corner per 3D top view');
check(plan.walls.some((w) => w.axis === 'z' && w.fixed === 8 && w.from === 0 && w.to === 3.2), 'Living Room east wall is straight for most of its length');
check(JSON.stringify(rooms.get('living-room')?.poly) === JSON.stringify([[0, 0], [8, 0], [8, 3.2], [7.2, 4], [0, 4]]), 'Living Room footprint follows mostly rectangular 3D reference');
const findOpening = (id) => openings.find(({ op }) => op.id === id)?.op;
check(findOpening('bedroom-01')?.type === 'open' && !findOpening('bedroom-01')?.leaf, 'Bedroom 1 is a plain open doorway without a leaf');
check(findOpening('kitchen')?.type === 'open' && !findOpening('kitchen')?.leaf, 'Kitchen is a plain open doorway without a leaf');
check(findOpening('bedroom-02')?.leaf === 'grey', 'Bedroom 2 retains the grey door');
check(findOpening('shower-room')?.type === 'door' && findOpening('bathroom')?.type === 'door', 'Shower and Bathroom retain separate doors');
check(findOpening('shower-room')?.width === 1.2 && findOpening('bathroom')?.width === undefined, 'Shower doorway widened to 1.2 m only; other doors keep the default width');
check(openings.filter(({ op }) => op.id === 'living-room').length === 1 && findOpening('living-room')?.type === 'arch', 'Living Room has exactly one entrance opening: the arch in its oblique wall');

const shower = rooms.get('shower-room'), bath = rooms.get('bathroom');
check(shower.z0 === 0 && shower.z1 === 1.5 && bath.z0 === 1.5 && bath.z1 === 4, 'Shower is north/top; Bathroom directly south/below');
check(rooms.get('kitchen').z0 === bath.z1 && rooms.get('kitchen').x0 > rooms.get('bedroom-02').x0, 'Kitchen begins below the wet rooms and east of Bedroom 2 in the 3D top view');
check(rooms.get('bedroom-01').z0 === 4 && rooms.get('bedroom-02').z0 === 6 && rooms.get('kitchen').z0 === 4 && rooms.get('kitchen').x0 === 8.5, 'Kitchen begins immediately south of wet rooms; Bedroom 2 starts farther south per 3D reference');
check(rooms.get('bedroom-02').z1 === 8 && rooms.get('kitchen').z1 === 8 && rooms.get('bedroom-01').z1 === 8, 'Bedroom 1, Bedroom 2, and Kitchen south edges align');
const dims = Object.fromEntries(data.rooms.map((r) => [r.id, r.dimensions]));
check(dims['living-room'].width === 4 && dims['bedroom-01'].width === 4, 'Living Room and Bedroom 1 retain 4 m estimated widths');
check(dims.kitchen.length === 3 && dims.kitchen.width === null, 'Kitchen records its one known 3 m side and leaves the other unknown');
check(dims.bathroom.width === 2 && dims.bathroom.length === null && dims['shower-room'].width === 2 && dims['shower-room'].length === null, 'wet rooms record known 2 m width and retain unknown depths as null');
for (const id of ['living-room', 'bedroom-01', 'bedroom-02', 'kitchen', 'bathroom', 'shower-room', 'entrance']) check((openingCount.get(id) || 0) >= 1, `${id} has an opening`);
check(plan.spawn.x >= 8 && plan.spawn.x < 9.5 && plan.spawn.z >= 0 && plan.spawn.z < 4, 'spawn starts inside the north entrance / hallway zone');
console.log(failures ? `\n${failures} FAILURE(S)` : '\nAll blockout checks passed.');
process.exit(failures ? 1 : 0);
