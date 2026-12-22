// Phase 2 blockout data validation — no rendering needed.
// Run: npm test
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync('data/apartment-layout.json', 'utf8'));
const plan = data.blockout;
let failures = 0;
const check = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) failures++; };

check(!!plan, 'blockout section present');
const ids = new Set(plan.rooms.map((r) => r.id));
check(ids.size === 7, `7 rooms defined (got ${ids.size})`);
for (const r of plan.rooms) {
  check(r.poly ? r.poly.length >= 3 : r.x1 > r.x0 && r.z1 > r.z0, `${r.id} has positive area`);
}
const rects = plan.rooms.filter((r) => !r.poly);
for (let i = 0; i < rects.length; i++) {
  for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i], b = rects[j];
    const overlap = a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;
    check(!overlap, `${a.id} does not overlap ${b.id}`);
  }
}
const openingCount = new Map();
for (const w of plan.walls) {
  for (const op of w.openings) {
    if (w.axis === 'diag') {
      check(op.at > 0 && op.at < 1, `diag opening fraction ${op.at} inside oblique wall`);
    } else {
      check(op.at > w.from && op.at < w.to, `opening at ${op.at} inside wall ${w.axis}=${w.fixed} [${w.from},${w.to}]`);
    }
    if (op.id) openingCount.set(op.id, (openingCount.get(op.id) || 0) + 1);
  }
}
const diag = plan.walls.filter((w) => w.axis === 'diag');
check(diag.length === 1, 'exactly one oblique (diagonal) wall — Living Room / Hallway boundary');
check(diag[0].from[0] === 8 && diag[0].to[0] === 6 && diag[0].to[1] === 4, 'oblique wall runs (8,0) -> (6,4)');
const dims = Object.fromEntries(data.rooms.map((r) => [r.id, r.dimensions]));
check(dims['living-room'].width === 4 && dims['bedroom-01'].width === 4, 'Living Room and Bedroom 1 are 4 m wide');
for (const id of ['living-room', 'bedroom-01', 'bedroom-02', 'kitchen', 'bathroom', 'shower-room', 'entrance']) {
  check((openingCount.get(id) || 0) >= 1, `${id} has at least one opening (${openingCount.get(id) || 0})`);
}
check(plan.spawn.x >= 6 && plan.spawn.x <= 11.5 && plan.spawn.z >= 4 && plan.spawn.z <= 7, 'spawn is inside the hallway');
console.log(failures ? `\n${failures} FAILURE(S)` : '\nAll blockout checks passed.');
process.exit(failures ? 1 : 0);
