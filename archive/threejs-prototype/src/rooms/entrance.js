// Phase 3 — Entrance / Hallway furnishing from Batch 1 photos.
// 3D reference v6: central stepped hallway; Kitchen starts at z=4, Bedroom 2 at z=6.
import * as THREE from 'three';
import { shoeRack, stoolWithLuggage, calligraphyArt, wallLight, pipeRun, brickTex } from '../furniture.js';

export function buildEntrance(scene) {
  const g = new THREE.Group();
  const colliders = [];
  const add = (obj, x, y, z, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; g.add(obj); return obj; };

  // shoe rack against east wall (facing west into the hallway)
  add(shoeRack(), 8.28, 0, 5.2, -Math.PI / 2);
  colliders.push({ kind: 'aabb', minX: 8.1, maxX: 8.45, minZ: 4.75, maxZ: 5.65 });

  // calligraphy plaque on east wall, beside the rack
  add(calligraphyArt(), 10.0, 1.7, 4.45, Math.PI);

  // stool + luggage near the Bedroom 2 (grey) door on the south wall
  add(stoolWithLuggage(), 7.1, 0, 5.55);
  colliders.push({ kind: 'aabb', minX: 6.8, maxX: 7.4, minZ: 5.25, maxZ: 5.85 });

  // brown brick cladding on the entrance door jamb (north wall, left of door)
  const brick = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 2.7, 0.07),
    new THREE.MeshStandardMaterial({ map: brickTex(), roughness: 0.9 }),
  );
  brick.position.set(8.18, 1.35, 0.05); brick.castShadow = true; g.add(brick);

  // exposed pipes high on the short east-side hallway return (placement remains approximate)
  add(pipeRun(1.2), 8.43, 2.5, 5.2, Math.PI / 2);

  // house-shaped wall light on the short east-side hallway return
  add(wallLight(), 8.43, 2.2, 5.65, -Math.PI / 2);

  // paper notice next to the entrance door
  const notice = new THREE.Mesh(
    new THREE.PlaneGeometry(0.4, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xf5f2e8, roughness: 0.95 }),
  );
  notice.position.set(8.03, 1.55, 0.55); notice.rotation.y = Math.PI / 2; g.add(notice);

  // towel hanging near the shower door (x=9.5 wall, north door — shower is on top per new plan)
  const towel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xf0ece2, roughness: 0.95, side: THREE.DoubleSide }),
  );
  towel.position.set(9.44, 1.5, 1.1); towel.rotation.y = -Math.PI / 2; g.add(towel);

  scene.add(g);
  return colliders;
}
