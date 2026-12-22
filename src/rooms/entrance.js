// Phase 3 — Entrance / Hallway furnishing from Batch 1 photos.
// Hallway polygon: (6,4) (8,0) (9.5,0) (9.5,4) (11.5,4) (11.5,7) (6,7).
import * as THREE from 'three';
import { shoeRack, stoolWithLuggage, calligraphyArt, wallLight, pipeRun, brickTex } from '../furniture.js';

export function buildEntrance(scene) {
  const g = new THREE.Group();
  const colliders = [];
  const add = (obj, x, y, z, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; g.add(obj); return obj; };

  // shoe rack against east wall (facing west into the hallway)
  add(shoeRack(), 11.2, 0, 5.6, -Math.PI / 2);
  colliders.push({ kind: 'aabb', minX: 11.05, maxX: 11.35, minZ: 5.15, maxZ: 6.05 });

  // calligraphy plaque on east wall, beside the rack
  add(calligraphyArt(), 11.45, 1.7, 4.4, -Math.PI / 2);

  // stool + luggage near the Bedroom 2 (grey) door on the south wall
  add(stoolWithLuggage(), 6.85, 0, 6.25);
  colliders.push({ kind: 'aabb', minX: 6.55, maxX: 7.15, minZ: 5.95, maxZ: 6.55 });

  // brown brick cladding on the entrance door jamb (north wall, left of door)
  const brick = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 2.7, 0.07),
    new THREE.MeshStandardMaterial({ map: brickTex(), roughness: 0.9 }),
  );
  brick.position.set(8.18, 1.35, 0.05); brick.castShadow = true; g.add(brick);

  // exposed pipes high on the north wall
  add(pipeRun(3.4), 10.0, 2.5, 0.12);

  // wall light (house-shaped fixture) on the north wall
  add(wallLight(), 10.6, 2.2, 0.1);

  // paper notice next to the entrance door
  const notice = new THREE.Mesh(
    new THREE.PlaneGeometry(0.4, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xf5f2e8, roughness: 0.95 }),
  );
  notice.position.set(9.65, 1.55, 0.03); notice.rotation.y = Math.PI; g.add(notice);

  // towel hanging near the shower door (x=9.5 wall, north door — shower is on top per new plan)
  const towel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xf0ece2, roughness: 0.95, side: THREE.DoubleSide }),
  );
  towel.position.set(9.44, 1.5, 1.1); towel.rotation.y = -Math.PI / 2; g.add(towel);

  scene.add(g);
  return colliders;
}
