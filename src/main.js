import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildApartment, ROOMS } from './apartment.js';
import './style.css';

const app = document.querySelector('#app');
const roomLabel = document.querySelector('#room-label');
const modeLabel = document.querySelector('#mode-label');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdfe5ea);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.rotation.order = 'YXZ';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
app.appendChild(renderer.domElement);

const overviewControls = new OrbitControls(camera, renderer.domElement);
overviewControls.enableDamping = true;
overviewControls.target.set(7, 0, 6);
camera.position.set(7, 15, 18);
overviewControls.update();

scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 2));
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(5, 12, 8);
scene.add(sun);

const { colliders } = buildApartment(scene);

const keys = new Set();
const velocity = new THREE.Vector3();
const player = new THREE.Vector3(7, 1.65, 6);
const clock = new THREE.Clock();
let mode = 'overview';
let yaw = 0;
let pitch = 0;

function getRoom(x, z) {
  const room = ROOMS.find(
    (item) => x >= item.x && x <= item.x + item.w && z >= item.z && z <= item.z + item.d,
  );
  return room?.label ?? 'Outside';
}

function updateHud() {
  modeLabel.textContent = mode.toUpperCase();
  roomLabel.textContent = mode === 'overview' ? 'Overview' : getRoom(player.x, player.z);
}

function enterFirstPerson(nextMode = 'walk') {
  mode = nextMode;
  velocity.set(0, 0, 0);
  overviewControls.enabled = false;
  document.body.classList.add('first-person');
  camera.position.copy(player);
  camera.rotation.set(pitch, yaw, 0);
  updateHud();
  renderer.domElement.requestPointerLock?.();
}

function enterOverview() {
  mode = 'overview';
  velocity.set(0, 0, 0);
  document.body.classList.remove('first-person');
  document.exitPointerLock?.();
  overviewControls.enabled = true;
  camera.position.set(7, 15, 18);
  overviewControls.target.set(7, 0, 6);
  overviewControls.update();
  updateHud();
}

function toggleMovement() {
  if (mode === 'overview') return;
  mode = mode === 'walk' ? 'fly' : 'walk';
  velocity.set(0, 0, 0);
  updateHud();
}

function resetView() {
  if (mode === 'overview') {
    camera.position.set(7, 15, 18);
    overviewControls.target.set(7, 0, 6);
    overviewControls.update();
    return;
  }

  player.set(7, 1.65, 6);
  yaw = 0;
  pitch = 0;
  velocity.set(0, 0, 0);
  camera.position.copy(player);
  camera.rotation.set(pitch, yaw, 0);
  updateHud();
}

function collides(x, z) {
  const radius = 0.25;
  for (const collider of colliders) {
    const nearestX = Math.max(collider.minX, Math.min(x, collider.maxX));
    const nearestZ = Math.max(collider.minZ, Math.min(z, collider.maxZ));
    const dx = x - nearestX;
    const dz = z - nearestZ;
    if (dx * dx + dz * dz < radius * radius) return true;
  }
  return false;
}

function updateFirstPerson(dt) {
  const forwardInput =
    (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) -
    (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
  const strafeInput =
    (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) -
    (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const verticalInput =
    (keys.has('Space') ? 1 : 0) -
    (keys.has('ControlLeft') || keys.has('ControlRight') ? 1 : 0);
  const sprinting = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const speed = mode === 'fly' ? (sprinting ? 8 : 4) : sprinting ? 4.2 : 2.2;

  const desired = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

  if (mode === 'fly') {
    camera.getWorldDirection(forward);
    desired.addScaledVector(forward, forwardInput);
    desired.addScaledVector(right, strafeInput);
    desired.y += verticalInput;
  } else {
    forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    desired.addScaledVector(forward, forwardInput);
    desired.addScaledVector(right, strafeInput);
  }

  if (desired.lengthSq() > 0) desired.normalize().multiplyScalar(speed);
  velocity.lerp(desired, 1 - Math.exp(-dt * 12));

  if (mode === 'fly') {
    player.addScaledVector(velocity, dt);
    player.y = THREE.MathUtils.clamp(player.y, 0.3, 12);
  } else {
    const nextX = player.x + velocity.x * dt;
    if (!collides(nextX, player.z)) player.x = nextX;
    else velocity.x = 0;

    const nextZ = player.z + velocity.z * dt;
    if (!collides(player.x, nextZ)) player.z = nextZ;
    else velocity.z = 0;
    player.y = 1.65;
  }

  camera.position.copy(player);
  camera.rotation.set(pitch, yaw, 0);
  roomLabel.textContent = getRoom(player.x, player.z);
}

document.querySelector('#btn-explore').addEventListener('click', () => enterFirstPerson('walk'));
document.querySelector('#btn-overview').addEventListener('click', enterOverview);
document.querySelector('#btn-mode').addEventListener('click', toggleMovement);
document.querySelector('#btn-reset').addEventListener('click', resetView);

renderer.domElement.addEventListener('click', () => {
  if (mode !== 'overview' && document.pointerLockElement !== renderer.domElement) {
    renderer.domElement.requestPointerLock();
  }
});

document.addEventListener('mousemove', (event) => {
  if (mode === 'overview' || document.pointerLockElement !== renderer.domElement) return;
  yaw -= event.movementX * 0.002;
  pitch -= event.movementY * 0.002;
  pitch = THREE.MathUtils.clamp(pitch, -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05);
  camera.rotation.set(pitch, yaw, 0);
});

window.addEventListener('keydown', (event) => {
  keys.add(event.code);
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) {
    event.preventDefault();
  }
  if (event.repeat) return;
  if (event.code === 'KeyF' && mode !== 'overview') toggleMovement();
  if (event.code === 'KeyO') enterOverview();
});

window.addEventListener('keyup', (event) => keys.delete(event.code));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (mode === 'overview') overviewControls.update();
  else updateFirstPerson(dt);
  renderer.render(scene, camera);
}

updateHud();
animate();
