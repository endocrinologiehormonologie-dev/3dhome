// Phase 2 architectural blockout — walls, floors, ceilings, door/window openings.
// Data-driven: everything comes from data/apartment-layout.json (blockout section).
// No furniture, no people, no invented rooms. All dimensions are ESTIMATES.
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
  // marble-like waving veins
  for (let i = 0; i < 46; i++) {
    g.strokeStyle = `rgba(${120 + Math.random() * 40 | 0},${90 + Math.random() * 30 | 0},${55 + Math.random() * 20 | 0},${0.12 + Math.random() * 0.15})`;
    g.lineWidth = 2 + Math.random() * 4;
    g.beginPath();
    let y = Math.random() * 512;
    g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 64) {
      y += (Math.random() - 0.5) * 46;
      g.lineTo(x, y);
    }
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

export function buildBlockout(scene, plan) {
  const H = plan.ceilingHeight;
  const T = plan.wallThickness;
  const colliders = []; // {minX,maxX,minZ,maxZ} for wall runs below head height
  const group = new THREE.Group();

  const box = (w, h, d, x, y, z, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  };

  // --- floors & ceilings (per room, no overlap) ---
  const tileTex = makeTileTexture();
  const roomById = new Map();
  for (const r of plan.rooms) {
    roomById.set(r.id, r);
    const w = r.x1 - r.x0, d = r.z1 - r.z0;
    const floorTex = tileTex.clone();
    floorTex.needsUpdate = true;
    floorTex.repeat.set(Math.max(1, Math.round(w / 1.2)), Math.max(1, Math.round(d / 1.2)));
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.35, metalness: 0.05 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2);
    floor.receiveShadow = true;
    group.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), CEIL_MAT);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set((r.x0 + r.x1) / 2, H, (r.z0 + r.z1) / 2);
    group.add(ceil);
  }

  // --- walls with openings ---
  for (const wall of plan.walls) {
    const openings = [...wall.openings].sort((a, b) => a.at - b.at);
    let cursor = wall.from;
    const solidRun = (a, b) => {
      if (b - a < 0.01) return;
      const len = b - a, mid = (a + b) / 2;
      if (wall.axis === 'z') {
        box(len, H, T, mid, H / 2, wall.fixed, WALL_MAT);
        colliders.push({ minX: mid - len / 2, maxX: mid + len / 2, minZ: wall.fixed - T / 2, maxZ: wall.fixed + T / 2 });
      } else {
        box(T, H, len, wall.fixed, H / 2, mid, WALL_MAT);
        colliders.push({ minX: wall.fixed - T / 2, maxX: wall.fixed + T / 2, minZ: mid - len / 2, maxZ: mid + len / 2 });
      }
    };
    const lintel = (a, b, y0, y1) => {
      if (b - a < 0.01 || y1 - y0 < 0.01) return;
      const len = b - a, mid = (a + b) / 2;
      if (wall.axis === 'z') box(len, y1 - y0, T, mid, (y0 + y1) / 2, wall.fixed, WALL_MAT);
      else box(T, y1 - y0, len, wall.fixed, (y0 + y1) / 2, mid, WALL_MAT);
    };

    for (const op of openings) {
      const half = op.type === 'arch' ? plan.archWidth / 2 : op.type === 'window' ? plan.windowWidth / 2 : plan.doorWidth / 2;
      const top = op.type === 'arch' ? plan.archHeight : op.type === 'window' ? plan.windowSill + plan.windowHeight : plan.doorHeight;
      solidRun(cursor, op.at - half);
      if (op.type === 'window') {
        // sill below, header above
        if (wall.axis === 'z') {
          box(plan.windowWidth, plan.windowSill, T, op.at, plan.windowSill / 2, wall.fixed, WALL_MAT);
          colliders.push({ minX: op.at - half, maxX: op.at + half, minZ: wall.fixed - T / 2, maxZ: wall.fixed + T / 2 });
        } else {
          box(T, plan.windowSill, plan.windowWidth, wall.fixed, plan.windowSill / 2, op.at, WALL_MAT);
          colliders.push({ minX: wall.fixed - T / 2, maxX: wall.fixed + T / 2, minZ: op.at - half, maxZ: op.at + half });
        }
        lintel(op.at - half, op.at + half, top, H);
        // frame + glass
        const glassGeo = wall.axis === 'z'
          ? new THREE.PlaneGeometry(plan.windowWidth, plan.windowHeight)
          : new THREE.PlaneGeometry(plan.windowHeight, plan.windowWidth);
        const glass = new THREE.Mesh(glassGeo, GLASS_MAT);
        if (wall.axis === 'z') glass.position.set(op.at, plan.windowSill + plan.windowHeight / 2, wall.fixed);
        else { glass.rotation.y = Math.PI / 2; glass.position.set(wall.fixed, plan.windowSill + plan.windowHeight / 2, op.at); }
        group.add(glass);
        const fr = wall.axis === 'z' ? box(plan.windowWidth + 0.08, 0.08, T + 0.04, op.at, top, wall.fixed, FRAME_MAT)
                                     : box(T + 0.04, 0.08, plan.windowWidth + 0.08, wall.fixed, top, op.at, FRAME_MAT);
        fr.castShadow = false;
      } else {
        lintel(op.at - half, op.at + half, top, H);
        // static door leaf, half-open (blockout only — interaction comes in Phase 5/6)
        if (op.type === 'door' && op.leaf) {
          const leafW = plan.doorWidth - 0.04;
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, plan.doorHeight - 0.02, 0.045), LEAF_MATS[op.leaf] || LEAF_MATS.white);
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
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: 0x6b6f66, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(5.75, -0.02, 4.25);
  ground.receiveShadow = true;
  group.add(ground);

  scene.add(group);
  return { colliders, roomById };
}
