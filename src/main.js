// MY REAL HOME — Level 01 · Phase 2 blockout entry point.
// Loads the apartment layout (data/apartment-layout.json), builds the
// architecture-only blockout, and starts the verification controller.
import * as THREE from 'three';
import { buildBlockout } from './blockout.js';
import { FirstPersonController } from './controller.js';
import { buildEntrance } from './rooms/entrance.js';
import { buildLivingRoom } from './rooms/living-room.js';

const NAMES = {
  'living-room': 'Living Room',
  'bedroom-01': 'Bedroom 1',
  'bedroom-02': 'Bedroom 2',
  'kitchen': 'Kitchen',
  'bathroom': 'Main Bathroom',
  'shower-room': 'Shower Room',
  'hallway': 'Hallway',
};

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.getElementById('app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcfd8e3);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100);

scene.add(new THREE.HemisphereLight(0xfff2dd, 0x8a7a66, 0.95));
const sun = new THREE.DirectionalLight(0xffe8c4, 2.2);
sun.position.set(-8, 14, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -12; sun.shadow.camera.right = 14;
sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -12;
sun.shadow.camera.far = 40;
scene.add(sun);

const data = await fetch('/data/apartment-layout.json').then((r) => r.json());
const plan = data.blockout;
const { colliders } = buildBlockout(scene, plan);
// Phase 3: furnish the two surveyed rooms (other rooms stay empty blockout
// until their photographs arrive).
colliders.push(...buildEntrance(scene), ...buildLivingRoom(scene));

function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
function roomAt(x, z) {
  for (const r of plan.rooms) {
    if (r.poly ? pointInPoly(x, z, r.poly)
               : x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return r.id;
  }
  return null;
}

// warm ceiling light per room (blockout default: lights on); polygon rooms use their bounds.
for (const r of plan.rooms) {
  const bounds = r.poly
    ? r.poly.reduce((b, [x, z]) => ({ minX: Math.min(b.minX, x), maxX: Math.max(b.maxX, x), minZ: Math.min(b.minZ, z), maxZ: Math.max(b.maxZ, z) }), { minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity })
    : { minX: r.x0, maxX: r.x1, minZ: r.z0, maxZ: r.z1 };
  const p = new THREE.PointLight(0xffdfae, 14, 9, 1.8);
  p.position.set((bounds.minX + bounds.maxX) / 2, plan.ceilingHeight - 0.25, (bounds.minZ + bounds.maxZ) / 2);
  scene.add(p);
}

const controller = new FirstPersonController(camera, renderer.domElement, colliders, plan.spawn);
const modeLabel = document.getElementById('modeLabel');
const posLabel = document.getElementById('posLabel');
const roomEl = document.getElementById('roomLabel');
const clickOverlay = document.getElementById('clickToLook');
controller.onModeChange = (m) => { modeLabel.textContent = m === 'walk' ? 'Walk Mode' : 'Free-Fly Mode'; };

document.addEventListener('pointerlockchange', () => {
  clickOverlay.style.display = document.pointerLockElement === renderer.domElement ? 'none' : 'flex';
});
document.addEventListener('pointerlockerror', () => {
  clickOverlay.textContent = 'Mouse lock blocked here — press and drag to look around instead';
});
// The overlay covers the canvas, so it must request pointer lock itself.
clickOverlay.addEventListener('click', () => renderer.domElement.requestPointerLock());
// Fallback: drag-to-look when pointer lock is unavailable (e.g. sandboxed previews).
let dragging = false;
renderer.domElement.addEventListener('mousedown', () => { dragging = true; });
addEventListener('mouseup', () => { dragging = false; });
addEventListener('mousemove', (e) => {
  if (!dragging || document.pointerLockElement === renderer.domElement) return;
  controller.yaw -= e.movementX * 0.0022;
  controller.pitch = Math.max(-1.45, Math.min(1.45, controller.pitch - e.movementY * 0.0022));
});

const QUALITY = {
  low: { pr: 1, shadows: false },
  medium: { pr: 1.25, shadows: true, map: 1024 },
  high: { pr: Math.min(devicePixelRatio, 2), shadows: true, map: 2048 },
  ultra: { pr: Math.min(devicePixelRatio, 2), shadows: true, map: 2048 },
};
document.getElementById('quality').addEventListener('change', (e) => {
  const q = QUALITY[e.target.value];
  renderer.setPixelRatio(q.pr);
  renderer.shadowMap.enabled = q.shadows;
  if (q.map) { sun.shadow.mapSize.set(q.map, q.map); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

let currentRoom = null;
const clock = new THREE.Clock();
function loop() {
  requestAnimationFrame(loop);
  controller.update(Math.min(clock.getDelta(), 0.05));
  // room indicator
  const found = roomAt(controller.position.x, controller.position.z);
  if (found !== currentRoom) {
    currentRoom = found;
    if (found) { roomEl.textContent = NAMES[found] || found; roomEl.style.opacity = '1'; setTimeout(() => { roomEl.style.opacity = '0'; }, 2200); }
    else roomEl.style.opacity = '0';
  }
  posLabel.textContent = `x ${controller.position.x.toFixed(1)} · z ${controller.position.z.toFixed(1)}`;
  renderer.render(scene, camera);
}
loop();
