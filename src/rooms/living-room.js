// Phase 3 — Living Room furnishing from Batch 1 photos.
// Plan 02 outline: one full oblique east boundary from (8,0) to (6,4); the sole Hallway entry is an arch in that wall.
// Positions are ESTIMATES from photos.
import * as THREE from 'three';
import {
  mattress, coffeeTable, tvStand, desk, officeChair, sofa, heater,
  projector, acUnit, curtain, person,
} from '../furniture.js';

export function buildLivingRoom(scene) {
  const g = new THREE.Group();
  const colliders = [];
  const add = (obj, x, y, z, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; g.add(obj); return obj; };
  const coll = (x, z, hw, hd) => colliders.push({ kind: 'aabb', minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd });

  // window curtain on the west wall (window at z=2) + AC on the north wall
  add(curtain(), 0.05, 1.2, 2.0, Math.PI / 2);
  add(acUnit(), 0.95, 2.05, 0.12);

  // red mattress along the north wall, window end
  add(mattress({ length: 2.5, width: 1.1, sheet: 0x8c2226, blanket: 'leopard' }), 1.65, 0, 0.58);
  coll(1.65, 0.58, 1.25, 0.55);

  // blue floor mattress along the south wall + person sitting on it (faces north)
  add(mattress({ length: 3.0, width: 1.1, sheet: 0x22408c, blanket: 'floral' }), 2.1, 0, 3.5);
  coll(2.1, 3.5, 1.5, 0.55);
  add(person({ pose: 'floor', shirt: 0x3a7bd5, pants: 0xd23c2e }), 2.2, 0.22, 3.45, Math.PI);

  // low wooden coffee table in the centre
  add(coffeeTable(), 2.7, 0, 2.1);
  coll(2.7, 2.1, 0.7, 0.35);

  // TV on folding table against the south wall (screen faces north)
  add(tvStand(), 4.6, 0, 3.72, Math.PI);
  coll(4.6, 3.72, 0.6, 0.25);

  // desk + laptop against the south wall near the diagonal; office chair + person
  add(desk(), 5.75, 0, 3.35, Math.PI);
  coll(5.75, 3.35, 0.65, 0.3);
  add(officeChair(), 5.75, 0, 2.85, Math.PI);
  add(person({ pose: 'chair', shirt: 0x151515, pants: 0x151515 }), 5.75, 0, 2.85, Math.PI);

  // grey-covered sofa along the full oblique wall, positioned away from its only entry arch
  const diagAngle = Math.atan2(-4, -2); // direction (8,0) -> (6,4)
  add(sofa({ length: 2.2 }), 6.55, 0, 2.1, diagAngle);
  coll(6.55, 2.1, 1.1, 0.5);

  // electric heater + projector on the floor
  add(heater(), 5.3, 0, 2.85);
  coll(5.3, 2.85, 0.25, 0.2);
  add(projector(), 3.5, 0, 1.55);

  // WiFi router mounted on the north wall near the desk end
  const router = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.07, 0.12),
    new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.5 }),
  );
  router.position.set(6.3, 1.75, 0.1); g.add(router);

  // tray / drop ceiling detail along the south wall
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(6.0, 0.12, 0.28),
    new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.95 }),
  );
  tray.position.set(3.0, 2.62, 3.86); g.add(tray);

  scene.add(g);
  return colliders;
}
