import * as THREE from 'three';

export const ROOMS = [
  { id: 'living', label: 'Living room', x: 0, z: 0, w: 5, d: 6, color: 0xd8b48c, labelScale: 2.4 },
  { id: 'bedroom1', label: 'Bedroom 1', x: 0, z: 6, w: 5, d: 6, color: 0x9db8d2, labelScale: 2.2 },
  { id: 'kitchen', label: 'Kitchen', x: 9, z: 0, w: 5, d: 6, color: 0xe6d88a, labelScale: 2.0 },
  { id: 'bedroom2', label: 'Bedroom 2', x: 9, z: 6, w: 5, d: 6, color: 0xd2a6c8, labelScale: 2.2 },
  { id: 'bathroom', label: 'Bathroom', x: 5, z: 0, w: 2, d: 4, color: 0x8fc7c7, labelScale: 1.7 },
  { id: 'shower', label: 'Shower', x: 7, z: 0, w: 2, d: 4, color: 0x76b7b7, labelScale: 1.5 },
  { id: 'hallway', label: 'Hallway', x: 5, z: 4, w: 4, d: 4, color: 0xeeeeea, labelScale: 1.8 },
  { id: 'entrance', label: 'Entrance', x: 5, z: 8, w: 4, d: 2, color: 0xcfcfc8, labelScale: 1.6 },
];

const WALL_HEIGHT = 2.6;
const WALL_THICKNESS = 0.15;

const WALLS = [
  { x: 7, z: 0, w: 14, d: WALL_THICKNESS },
  { x: 2.5, z: 12, w: 5, d: WALL_THICKNESS },
  { x: 11.5, z: 12, w: 5, d: WALL_THICKNESS },
  { x: 0, z: 6, w: WALL_THICKNESS, d: 12 },
  { x: 14, z: 6, w: WALL_THICKNESS, d: 12 },
  { x: 5, z: 10, w: WALL_THICKNESS, d: 4 },
  { x: 9, z: 10, w: WALL_THICKNESS, d: 4 },
  { x: 7, z: 10, w: 4, d: WALL_THICKNESS },
  { x: 5.5, z: 8, w: 1, d: WALL_THICKNESS },
  { x: 8.5, z: 8, w: 1, d: WALL_THICKNESS },
  { x: 2.5, z: 6, w: 5, d: WALL_THICKNESS },
  { x: 11.5, z: 6, w: 5, d: WALL_THICKNESS },
  { x: 5, z: 2.25, w: WALL_THICKNESS, d: 4.5 },
  { x: 5, z: 6, w: WALL_THICKNESS, d: 1 },
  { x: 5, z: 7.75, w: WALL_THICKNESS, d: 0.5 },
  { x: 9, z: 2, w: WALL_THICKNESS, d: 4 },
  { x: 9, z: 6.25, w: WALL_THICKNESS, d: 0.5 },
  { x: 9, z: 7.75, w: WALL_THICKNESS, d: 0.5 },
  { x: 7, z: 2, w: WALL_THICKNESS, d: 4 },
  { x: 5.25, z: 4, w: 0.5, d: WALL_THICKNESS },
  { x: 7, z: 4, w: 1, d: WALL_THICKNESS },
  { x: 8.75, z: 4, w: 0.5, d: WALL_THICKNESS },
];

const FURNITURE = [
  { x: 0.7, z: 3, w: 0.9, h: 0.8, d: 2.4, color: 0x6c7a89, collide: true },
  { x: 2.5, z: 3, w: 1.4, h: 0.4, d: 0.8, color: 0x8b5a2b, collide: true },
  { x: 4.5, z: 1.5, w: 0.6, h: 0.5, d: 1.8, color: 0x333333, collide: true },
  { x: 2.5, z: 9.5, w: 2.2, h: 0.5, d: 3.2, color: 0x6c8ebf, collide: true },
  { x: 11.5, z: 9.5, w: 2.2, h: 0.5, d: 3.2, color: 0xc59bc0, collide: true },
  { x: 11.5, z: 0.6, w: 4.5, h: 0.9, d: 0.8, color: 0x888888, collide: true },
  { x: 13.4, z: 2, w: 1, h: 2, d: 1, color: 0xb0b0b0, collide: true },
  { x: 5.6, z: 1, w: 0.6, h: 0.8, d: 0.8, color: 0xf4f4f4, collide: true },
  { x: 6.5, z: 1, w: 0.8, h: 0.8, d: 0.5, color: 0xf4f4f4, collide: true },
  { x: 8, z: 2, w: 1.6, h: 0.1, d: 2.5, color: 0xaaaaaa, collide: false },
];

function makeLabel(text, scale = 2.2) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  context.fillStyle = 'rgba(0, 0, 0, 0.68)';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  context.lineWidth = 4;
  context.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
  context.font = 'bold 48px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = '#ffffff';
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      depthTest: false,
    }),
  );
  sprite.scale.set(scale, scale * 0.25, 1);
  sprite.renderOrder = 999;
  return sprite;
}

export function buildApartment(scene) {
  const colliders = [];
  const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.9 });

  for (const room of ROOMS) {
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(room.w, 0.1, room.d),
      new THREE.MeshStandardMaterial({ color: room.color, roughness: 0.8 }),
    );
    floor.position.set(room.x + room.w / 2, -0.05, room.z + room.d / 2);
    floor.receiveShadow = true;
    scene.add(floor);

    const label = makeLabel(room.label, room.labelScale);
    label.position.set(room.x + room.w / 2, 2.9, room.z + room.d / 2);
    scene.add(label);
  }

  for (const wall of WALLS) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(wall.w, WALL_HEIGHT, wall.d), wallMaterial);
    mesh.position.set(wall.x, WALL_HEIGHT / 2, wall.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    colliders.push({
      minX: wall.x - wall.w / 2,
      maxX: wall.x + wall.w / 2,
      minZ: wall.z - wall.d / 2,
      maxZ: wall.z + wall.d / 2,
    });
  }

  for (const item of FURNITURE) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(item.w, item.h, item.d),
      new THREE.MeshStandardMaterial({ color: item.color, roughness: 0.7 }),
    );
    mesh.position.set(item.x, item.h / 2, item.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    if (item.collide) {
      colliders.push({
        minX: item.x - item.w / 2,
        maxX: item.x + item.w / 2,
        minZ: item.z - item.d / 2,
        maxZ: item.z + item.d / 2,
      });
    }
  }

  return { colliders };
}
