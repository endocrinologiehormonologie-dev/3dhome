// Phase 3 procedural furniture & people — built from Batch 1 photographs.
// All dimensions are ESTIMATES from photos (no tape measurements yet).
// People are static objects in photo positions (user decision), no faces.
import * as THREE from 'three';

// ---------- canvas textures ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export const woodTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#c89a5e'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 24; i++) {
    g.strokeStyle = `rgba(120,80,35,${0.15 + Math.random() * 0.2})`;
    g.lineWidth = 1 + Math.random() * 3;
    g.beginPath(); const y = Math.random() * 256; g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + (Math.random() - 0.5) * 12);
    g.stroke();
  }
});
export const darkWoodTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#6b4a2f'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 20; i++) {
    g.strokeStyle = `rgba(40,22,10,${0.2 + Math.random() * 0.25})`;
    g.lineWidth = 1 + Math.random() * 2.5;
    g.beginPath(); const y = Math.random() * 256; g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + (Math.random() - 0.5) * 10);
    g.stroke();
  }
});
export const leopardTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#c2a35a'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) {
    g.fillStyle = Math.random() < 0.5 ? '#2b1c0e' : '#7a5220';
    g.beginPath();
    g.ellipse(Math.random() * 256, Math.random() * 256, 6 + Math.random() * 9, 4 + Math.random() * 6, Math.random() * Math.PI, 0, Math.PI * 2);
    g.fill();
  }
});
export const floralTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#1d3f7a'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * 256, y = Math.random() * 256;
    for (let p = 0; p < 5; p++) {
      g.fillStyle = '#eef3ff';
      g.beginPath(); g.ellipse(x + Math.cos(p * 1.256) * 9, y + Math.sin(p * 1.256) * 9, 6, 4, p, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill();
  }
});
export const curtainTex = () => canvasTex(256, 512, (g) => {
  g.fillStyle = '#e8e2d4'; g.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 512; y += 64) {
    for (let x = 0; x < 256; x += 32) {
      g.fillStyle = ['#c22', '#2456a8', '#222', '#d8c34a'][((x / 32 + y / 64) | 0) % 4];
      g.fillRect(x + 3, y + 8, 26, 30);
      g.fillStyle = '#333'; g.font = 'bold 11px sans-serif'; g.fillText('LONDON', x + 2, y + 54);
    }
  }
});
export const brickTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#a89a8c'; g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) {
    for (let col = -1; col < 4; col++) {
      g.fillStyle = `rgb(${130 + Math.random() * 40 | 0},${70 + Math.random() * 25 | 0},${45 + Math.random() * 15 | 0})`;
      g.fillRect(col * 64 + (row % 2 ? 32 : 0) + 3, row * 32 + 3, 58, 26);
    }
  }
});
export const calligraphyTex = () => canvasTex(256, 340, (g) => {
  g.fillStyle = '#111'; g.fillRect(0, 0, 256, 340);
  g.strokeStyle = '#cfd6dd'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 320);
  g.strokeStyle = '#cfd6dd'; g.lineWidth = 3;
  g.beginPath(); g.ellipse(128, 170, 88, 118, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 92px serif'; g.textAlign = 'center';
  g.fillText('الله', 128, 200);
  g.font = 'bold 26px serif'; g.fillText('جل جلاله', 128, 262);
});

// ---------- helpers ----------
const mat = (color, rough = 0.85) => new THREE.MeshStandardMaterial({ color, roughness: rough });
const texMat = (tex, rough = 0.9) => new THREE.MeshStandardMaterial({ map: tex, roughness: rough });
function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}
function limb(from, to, r, m) {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, len, 10), m);
  mesh.position.copy(from).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  mesh.castShadow = true;
  return mesh;
}

// ---------- furniture builders (return Group, origin at floor centre) ----------
export function mattress({ length = 2.2, width = 1.1, sheet = 0x22408c, blanket = null, pillow = true } = {}) {
  const g = new THREE.Group();
  g.add(box(length, 0.22, width, mat(sheet, 0.95), 0, 0.11, 0));
  if (blanket) {
    const bm = blanket === 'floral' ? texMat(floralTex()) : blanket === 'leopard' ? texMat(leopardTex()) : mat(blanket, 0.95);
    g.add(box(length * 0.42, 0.09, width - 0.06, bm, -length * 0.28, 0.26, 0));
  }
  if (pillow) g.add(box(0.55, 0.14, width * 0.55, mat(0xf2f2f2, 0.95), length * 0.32, 0.29, 0));
  return g;
}

export function coffeeTable() {
  const g = new THREE.Group();
  g.add(box(1.4, 0.05, 0.7, texMat(woodTex(), 0.7), 0, 0.44, 0));
  for (const [x, z] of [[-0.62, -0.28], [0.62, -0.28], [-0.62, 0.28], [0.62, 0.28]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.44, 10), texMat(woodTex(), 0.7));
    leg.position.set(x, 0.22, z); leg.castShadow = true; g.add(leg);
  }
  return g;
}

export function tvStand() {
  const g = new THREE.Group(); // faces +z (screen toward +z)
  g.add(box(1.2, 0.04, 0.45, mat(0xf2efe8, 0.9), 0, 0.62, 0)); // white-cloth top
  for (const x of [-0.5, 0.5]) {
    const leg = box(0.04, 0.62, 0.04, mat(0x777777, 0.5), x, 0.31, -0.18);
    leg.rotation.x = 0.25; g.add(leg);
    const leg2 = box(0.04, 0.62, 0.04, mat(0x777777, 0.5), x, 0.31, 0.18);
    leg2.rotation.x = -0.25; g.add(leg2);
  }
  g.add(box(1.1, 0.65, 0.05, mat(0x0c0c0e, 0.4), 0, 0.98, -0.1)); // TV
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.57), new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.15, metalness: 0.6 }));
  screen.position.set(0, 0.98, -0.07); g.add(screen);
  return g;
}

export function desk() {
  const g = new THREE.Group(); // user sits on -z side, screen faces -z
  g.add(box(1.3, 0.05, 0.6, texMat(darkWoodTex(), 0.65), 0, 0.75, 0));
  for (const [x, z] of [[-0.6, -0.25], [0.6, -0.25], [-0.6, 0.25], [0.6, 0.25]])
    g.add(box(0.05, 0.75, 0.05, texMat(darkWoodTex(), 0.65), x, 0.375, z));
  // laptop
  g.add(box(0.36, 0.02, 0.26, mat(0x222226, 0.4), -0.2, 0.79, 0.05));
  const lid = box(0.36, 0.26, 0.02, mat(0x222226, 0.4), -0.2, 0.92, -0.08);
  lid.rotation.x = -0.35; g.add(lid);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.22), new THREE.MeshStandardMaterial({ color: 0xdfe8f2, emissive: 0x8899bb, emissiveIntensity: 0.6 }));
  scr.position.set(-0.2, 0.92, -0.065); scr.rotation.x = -0.35; g.add(scr);
  return g;
}

export function officeChair() {
  const g = new THREE.Group();
  const m = mat(0x151518, 0.6);
  g.add(box(0.52, 0.08, 0.5, m, 0, 0.46, 0));
  const back = box(0.52, 0.62, 0.08, m, 0, 0.86, -0.24); back.rotation.x = 0.12; g.add(back);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 10), mat(0x999999, 0.35, ));
  col.position.set(0, 0.23, 0); col.castShadow = true; g.add(col);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = box(0.22, 0.04, 0.05, mat(0x999999, 0.35), Math.cos(a) * 0.24, 0.05, Math.sin(a) * 0.24);
    leg.rotation.y = -a; g.add(leg);
  }
  return g;
}

export function sofa({ length = 2.2 } = {}) {
  const g = new THREE.Group(); // back toward -z
  const m = mat(0x6f7378, 0.95); // grey cover cloth
  g.add(box(length, 0.42, 0.9, m, 0, 0.21, 0));
  g.add(box(length, 0.55, 0.18, m, 0, 0.7, -0.36));
  g.add(box(0.18, 0.55, 0.9, m, -length / 2 + 0.09, 0.45, 0));
  g.add(box(0.18, 0.55, 0.9, m, length / 2 - 0.09, 0.45, 0));
  return g;
}

export function heater() {
  const g = new THREE.Group();
  g.add(box(0.5, 0.7, 0.35, mat(0xe8e8e8, 0.5), 0, 0.35, 0));
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.5), new THREE.MeshStandardMaterial({ color: 0x22262a, roughness: 0.2, metalness: 0.4 }));
  glass.position.set(0, 0.38, 0.18); g.add(glass);
  return g;
}

export function projector() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 20), mat(0xe8e8e8, 0.5));
  body.rotation.z = Math.PI / 2; body.position.y = 0.14; body.castShadow = true; g.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 14), mat(0x222226, 0.3));
  lens.rotation.z = Math.PI / 2; lens.position.set(0.12, 0.14, 0); g.add(lens);
  return g;
}

export function acUnit() {
  const g = new THREE.Group();
  g.add(box(0.85, 0.28, 0.18, mat(0xf4f4f4, 0.5), 0, 0, 0));
  g.add(box(0.7, 0.04, 0.02, mat(0x888888, 0.5), 0, -0.08, 0.1));
  return g;
}

export function curtain({ width = 1.1, height = 2.2 } = {}) {
  const g = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, width + 0.3, 10), mat(0x222222, 0.5));
  rod.rotation.z = Math.PI / 2; rod.position.y = height / 2 + 0.06; g.add(rod);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(width, height), texMat(curtainTex(), 0.95));
  panel.position.y = 0; panel.castShadow = true; g.add(panel);
  return g;
}

export function shoeRack() {
  const g = new THREE.Group(); // front toward +z
  const frame = mat(0x1c1c1e, 0.8);
  for (let i = 0; i < 6; i++) g.add(box(0.9, 0.03, 0.32, frame, 0, 0.12 + i * 0.22, 0));
  const shoeCols = [0xd8d8d8, 0x3366cc, 0x884422, 0x222222, 0xaaaaaa, 0x774422];
  for (let i = 0; i < 6; i++) {
    for (const x of [-0.24, 0.24]) {
      const shoe = box(0.14, 0.09, 0.3, mat(shoeCols[(i + (x > 0 ? 1 : 0)) % shoeCols.length], 0.7), x, 0.18 + i * 0.22, 0);
      shoe.rotation.y = (Math.random() - 0.5) * 0.15; g.add(shoe);
    }
  }
  g.add(box(0.8, 0.32, 0.3, mat(0xc9b98f, 0.9), 0, 1.5, 0)); // laundry basket on top
  return g;
}

export function stoolWithLuggage() {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.05, 18), mat(0x222222, 0.6));
  seat.position.y = 0.5; seat.castShadow = true; g.add(seat);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.4;
    const leg = box(0.04, 0.5, 0.04, mat(0x222222, 0.6), Math.cos(a) * 0.18, 0.25, Math.sin(a) * 0.18);
    leg.rotation.z = Math.cos(a) * 0.15; leg.rotation.x = -Math.sin(a) * 0.15; g.add(leg);
  }
  g.add(box(0.52, 0.36, 0.26, mat(0x4a5240, 0.8), 0, 0.7, 0)); // suitcase
  return g;
}

export function calligraphyArt() {
  const g = new THREE.Group();
  g.add(box(1.0, 1.32, 0.05, mat(0xc0c6cc, 0.4), 0, 0, -0.02));
  const art = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.22), texMat(calligraphyTex(), 0.85));
  art.position.z = 0.01; g.add(art);
  return g;
}

export function wallLight() {
  const g = new THREE.Group();
  g.add(box(0.3, 0.22, 0.14, mat(0xe8e2d4, 0.6), 0, 0, 0));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.18, 4), mat(0xe8e2d4, 0.6));
  roof.position.y = 0.19; roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffdd88, emissiveIntensity: 1.2 }));
  bulb.position.set(0, -0.06, 0.08); g.add(bulb);
  return g;
}

export function pipeRun(length) {
  const g = new THREE.Group();
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, length, 10), mat(0xe0e0e0, 0.4));
  pipe.rotation.z = Math.PI / 2; pipe.castShadow = true; g.add(pipe);
  return g;
}

// ---------- people: static objects, seated poses, no faces ----------
export function person({ pose = 'floor', shirt = 0x3a7bd5, pants = 0xd23c2e, skin = 0xc98d64 } = {}) {
  const g = new THREE.Group(); // faces +z
  const hipY = pose === 'floor' ? 0.28 : 0.5;
  const torsoMat = mat(shirt, 0.9), legMat = mat(pants, 0.9), skinMat = mat(skin, 0.7);
  // torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.56, 12), torsoMat);
  torso.position.set(0, hipY + 0.3, 0); torso.castShadow = true; g.add(torso);
  // head + hair
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skinMat);
  head.position.set(0, hipY + 0.72, 0); head.castShadow = true; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), mat(0x141210, 0.9));
  hair.position.set(0, hipY + 0.745, -0.02); hair.scale.set(1, 0.9, 1); g.add(hair);
  // arms: shoulders -> elbows -> hands (crossed on chest for floor pose, down for chair)
  const shL = new THREE.Vector3(-0.19, hipY + 0.52, 0), shR = new THREE.Vector3(0.19, hipY + 0.52, 0);
  if (pose === 'floor') {
    g.add(limb(shL, new THREE.Vector3(-0.24, hipY + 0.22, 0.14), 0.055, skinMat));
    g.add(limb(new THREE.Vector3(-0.24, hipY + 0.22, 0.14), new THREE.Vector3(0.1, hipY + 0.4, 0.2), 0.05, skinMat));
    g.add(limb(shR, new THREE.Vector3(0.24, hipY + 0.22, 0.14), 0.055, skinMat));
    g.add(limb(new THREE.Vector3(0.24, hipY + 0.22, 0.14), new THREE.Vector3(-0.1, hipY + 0.4, 0.2), 0.05, skinMat));
  } else {
    g.add(limb(shL, new THREE.Vector3(-0.24, hipY + 0.1, 0.1), 0.055, skinMat));
    g.add(limb(new THREE.Vector3(-0.24, hipY + 0.1, 0.1), new THREE.Vector3(-0.2, hipY - 0.12, 0.12), 0.05, skinMat));
    g.add(limb(shR, new THREE.Vector3(0.24, hipY + 0.1, 0.1), 0.055, skinMat));
    g.add(limb(new THREE.Vector3(0.24, hipY + 0.1, 0.1), new THREE.Vector3(0.2, hipY - 0.12, 0.12), 0.05, skinMat));
  }
  // legs
  if (pose === 'floor') {
    for (const x of [-0.1, 0.1]) {
      g.add(limb(new THREE.Vector3(x, hipY, 0), new THREE.Vector3(x, hipY - 0.02, 0.45), 0.075, legMat));
      g.add(limb(new THREE.Vector3(x, hipY - 0.02, 0.45), new THREE.Vector3(x, 0.06, 0.85), 0.065, legMat));
    }
  } else {
    for (const x of [-0.11, 0.11]) {
      g.add(limb(new THREE.Vector3(x, hipY, 0), new THREE.Vector3(x, hipY, 0.44), 0.075, legMat));
      g.add(limb(new THREE.Vector3(x, hipY, 0.44), new THREE.Vector3(x, 0.02, 0.44), 0.065, legMat));
    }
  }
  return g;
}
