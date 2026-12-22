// Phase 2 architectural blockout — walls, floors, ceilings, door/window openings.
// Data-driven: everything comes from data/apartment-layout.json (blockout section).
// No furniture, no people, no invented rooms. All dimensions are ESTIMATES.
// The Living Room / Hallway boundary is an OBLIQUE (diagonal) wall per the sketch.
import * as THREE from 'three';

const WALL_MAT = new THREE.MeshStandardMaterial({ color: 0xefe8d8, roughness: 0.95, metalness: 0 });
const CEIL_MAT = new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.95 });
const FRAME_MAT = new THREE.MeshStandardMaterial({ color: 0x8a6f4d, roughness: 0.6, metalness: 0.2 });
const GLASS_MAT = new THREE.MeshPhysicalMaterial({
  color: 0xaac4d8, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.35,
});

const LEAF_MATS = {
  black: new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.7 }),
  grey: new THREE.MeshStandardMaterial({ color: 0x9aa0a3, roughness: 0.8 }),
  wood: new THREE.MeshStandardMaterial({ color: 0xd9b98a, roughness: 0.6 }),
  white: new THREE.MeshStandardMaterial({ color: 0xe8e6e0, roughness: 0.7 }),
};

function makeTileTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#c9a97e';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 46; i++) {
    g.strokeStyle = `rgba(${120 + Math.random() * 40 | 0},${90 + Math.random() * 30 | 0},${55 + Math.random() * 20 | 0},${0.12 + Math.random() * 0.15})`;
    g.lineWidth = 2 + Math.random() * 4;
    g.beginPath();
    let y = Math.random() * 512;
    g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 64) { y += (Math.random() - 0.5) * 46; g.lineTo(x, y); }
    g.stroke();
  }
  g.strokeStyle = '#b7a18a';
  g.lineWidth = 4;
  g.strokeRect(0, 0, 512, 512);
  g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.moveTo(0, 256); g.lineTo(512, 256); g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function polyGeometry(poly) {
  const shape = new THREE.Shape();
  poly.forEach(([x, z], i) => (i === 0 ? shape.moveTo(x, z) : shape.lineTo(x, z)));
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI / 2); // shape XY -> world XZ (z maps to -y pre-rotation; flip below)
  // ShapeGeometry lies in XY with y up; after rotateX(-90°), shape y becomes -z.
  // We built points as (x, z) so negate z by rotating the other way instead:
  const geo2 = new THREE.ShapeGeometry(shape);
  geo2.rotateX(Math.PI / 2);
  return geo2; // y -> -z handled by mirroring points in caller? see note below
}

export function buildBlockout(scene, plan) {
  const H = plan.ceilingHeight;
  const T = plan.wallThickness;
  const colliders = []; // AABB: {kind:'aabb',minX,maxX,minZ,maxZ} · OBB: {kind:'obb',cx,cz,angle,hl,ht}
  const group = new THREE.Group();
  const tileTex = makeTileTexture();

  const box = (w, h, d, x, y, z, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  };

  // --- floors & ceilings (polygon rooms keep floors/ceilings gap-free) ---
  for (const r of plan.rooms) {
    let geo;
    if (r.poly) {
      // Build directly in XZ: use a Shape in (x, -z) then rotateX(-90°)
      // so shape +y maps to world -z, landing points exactly on (x, z).
      const shape = new THREE.Shape();
      r.poly.forEach(([x, z], i) => (i === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
      shape.closePath();
      geo = new THREE.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
    } else {
      geo = new THREE.PlaneGeometry(r.x1 - r.x0, r.z1 - r.z0);
    }
    const floorTex = tileTex.clone();
    floorTex.needsUpdate = true;
    const extent = r.poly ? 8 : Math.max(r.x1 - r.x0, r.z1 - r.z0);
    floorTex.repeat.set(Math.max(1, Math.round(extent / 1.2)), Math.max(1, Math.round(extent / 1.2)));
    const floor = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.35, metalness: 0.05 }));
    if (!r.poly) { floor.rotation.x = -Math.PI / 2; floor.position.set((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2); }
    floor.receiveShadow = true;
    group.add(floor);

    const ceil = new THREE.Mesh(geo.clone(), CEIL_MAT);
    if (r.poly) ceil.position.y = H;
    else { ceil.rotation.x = Math.PI / 2; ceil.position.set((r.x0 + r.x1) / 2, H, (r.z0 + r.z1) / 2); }
    group.add(ceil);
  }

  // --- walls with openings ---
  // Per-opening width overrides the default; used for the wider Shower Room entrance.
  const opWidth = (op) => op.width ?? (op.type === 'arch' ? plan.archWidth : op.type === 'window' ? plan.windowWidth : plan.doorWidth);
  // `open` is a plain, door-leaf-free doorway. `arch` alone gets the taller arch height.
  const opTop = (op) => (op.type === 'arch' ? plan.archHeight : op.type === 'window' ? plan.windowSill + plan.windowHeight : plan.doorHeight);

  for (const wall of plan.walls) {
    if (wall.axis === 'diag') {
      // Oblique wall between Living Room and Hallway.
      const [x0, z0] = wall.from, [x1, z1] = wall.to;
      const dx = x1 - x0, dz = z1 - z0;
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(-dz, dx); // local +X maps to (cos, -sin) in world XZ
      const pt = (s) => [x0 + (dx * s) / len, z0 + (dz * s) / len];
      const run = (a, b) => {
        if (b - a < 0.01) return;
        const [mx, mz] = pt((a + b) / 2);
        const m = box(b - a, H, T, mx, H / 2, mz, WALL_MAT);
        m.rotation.y = angle;
        colliders.push({ kind: 'obb', cx: mx, cz: mz, angle, hl: (b - a) / 2, ht: T / 2 });
      };
      const lintel = (a, b, y0, y1) => {
        if (b - a < 0.01 || y1 - y0 < 0.01) return;
        const [mx, mz] = pt((a + b) / 2);
        const m = box(b - a, y1 - y0, T, mx, (y0 + y1) / 2, mz, WALL_MAT);
        m.rotation.y = angle;
      };
      let cursor = 0;
      for (const op of [...wall.openings].sort((a, b) => a.at - b.at)) {
        const s = op.at * len, half = opWidth(op) / 2;
        run(cursor, s - half);
        lintel(s - half, s + half, opTop(op), H);
        cursor = s + half;
      }
      run(cursor, len);
      continue;
    }

    const openings = [...wall.openings].sort((a, b) => a.at - b.at);
    let cursor = wall.from;
    const solidRun = (a, b) => {
      if (b - a < 0.01) return;
      const len = b - a, mid = (a + b) / 2;
      if (wall.axis === 'z') {
        box(len, H, T, mid, H / 2, wall.fixed, WALL_MAT);
        colliders.push({ kind: 'aabb', minX: mid - len / 2, maxX: mid + len / 2, minZ: wall.fixed - T / 2, maxZ: wall.fixed + T / 2 });
      } else {
        box(T, H, len, wall.fixed, H / 2, mid, WALL_MAT);
        colliders.push({ kind: 'aabb', minX: wall.fixed - T / 2, maxX: wall.fixed + T / 2, minZ: mid - len / 2, maxZ: mid + len / 2 });
      }
    };
    const lintel = (a, b, y0, y1) => {
      if (b - a < 0.01 || y1 - y0 < 0.01) return;
      const len = b - a, mid = (a + b) / 2;
      if (wall.axis === 'z') box(len, y1 - y0, T, mid, (y0 + y1) / 2, wall.fixed, WALL_MAT);
      else box(T, y1 - y0, len, wall.fixed, (y0 + y1) / 2, mid, WALL_MAT);
    };

    for (const op of openings) {
      const half = opWidth(op) / 2;
      const top = opTop(op);
      solidRun(cursor, op.at - half);
      if (op.type === 'window') {
        if (wall.axis === 'z') {
          box(opWidth(op), plan.windowSill, T, op.at, plan.windowSill / 2, wall.fixed, WALL_MAT);
          colliders.push({ kind: 'aabb', minX: op.at - half, maxX: op.at + half, minZ: wall.fixed - T / 2, maxZ: wall.fixed + T / 2 });
        } else {
          box(T, plan.windowSill, opWidth(op), wall.fixed, plan.windowSill / 2, op.at, WALL_MAT);
          colliders.push({ kind: 'aabb', minX: wall.fixed - T / 2, maxX: wall.fixed + T / 2, minZ: op.at - half, maxZ: op.at + half });
        }
        lintel(op.at - half, op.at + half, top, H);
        const glass = wall.axis === 'z'
          ? new THREE.Mesh(new THREE.PlaneGeometry(opWidth(op), plan.windowHeight), GLASS_MAT)
          : new THREE.Mesh(new THREE.PlaneGeometry(plan.windowHeight, opWidth(op)), GLASS_MAT);
        if (wall.axis === 'z') glass.position.set(op.at, plan.windowSill + plan.windowHeight / 2, wall.fixed);
        else { glass.rotation.y = Math.PI / 2; glass.position.set(wall.fixed, plan.windowSill + plan.windowHeight / 2, op.at); }
        group.add(glass);
        const fr = wall.axis === 'z' ? box(opWidth(op) + 0.08, 0.08, T + 0.04, op.at, top, wall.fixed, FRAME_MAT)
                                     : box(T + 0.04, 0.08, opWidth(op) + 0.08, wall.fixed, top, op.at, FRAME_MAT);
        fr.castShadow = false;
      } else {
        lintel(op.at - half, op.at + half, top, H);
        if (op.type === 'door' && op.leaf) {
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(opWidth(op) - 0.04, plan.doorHeight - 0.02, 0.045), LEAF_MATS[op.leaf] || LEAF_MATS.white);
          leaf.castShadow = true;
          if (wall.axis === 'z') {
            leaf.position.set(op.at - half + 0.02, plan.doorHeight / 2, wall.fixed);
            leaf.rotation.y = -Math.PI / 3.2;
          } else {
            leaf.position.set(wall.fixed, plan.doorHeight / 2, op.at - half + 0.02);
            leaf.rotation.y = Math.PI / 2 - Math.PI / 3.2;
          }
          group.add(leaf);
        }
      }
      cursor = op.at + half;
    }
    solidRun(cursor, wall.to);
  }

  // exterior ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 44),
    new THREE.MeshStandardMaterial({ color: 0x6b6f66, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(5.75, -0.02, 4.75);
  ground.receiveShadow = true;
  group.add(ground);

  scene.add(group);
  return { colliders };
}
