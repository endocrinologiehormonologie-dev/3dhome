// First-person controller for Phase 2 verification.
// Walk mode: gravity + ground + AABB wall collision.
// Free-Fly mode (F): full XYZ, no collision. Final tuning/polish in Phase 5.
import * as THREE from 'three';

export class FirstPersonController {
  constructor(camera, domElement, colliders, spawn) {
    this.camera = camera;
    this.domElement = domElement;
    this.colliders = colliders;
    this.spawn = spawn;
    this.position = new THREE.Vector3(spawn.x, 1.7, spawn.z);
    this.velocity = new THREE.Vector3();
    this.yaw = spawn.yaw;
    this.pitch = 0;
    this.mode = 'walk'; // 'walk' | 'fly'
    this.eyeHeight = 1.7;
    this.speedWalk = 3.0;
    this.speedFly = 6.0;
    this.keys = new Set();
    this.grounded = true;
    this.onModeChange = null;
    this._bind();
  }

  _bind() {
    addEventListener('keydown', (e) => {
      if (e.code === 'KeyF') this.toggleMode();
      if (e.code === 'KeyR') this.reset();
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    this.domElement.addEventListener('click', () => {
      if (document.pointerLockElement !== this.domElement) this.domElement.requestPointerLock();
    });
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== this.domElement) return;
      this.yaw -= e.movementX * 0.0022;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - e.movementY * 0.0022));
    });
  }

  toggleMode() {
    this.mode = this.mode === 'walk' ? 'fly' : 'walk';
    this.velocity.set(0, 0, 0);
    if (this.onModeChange) this.onModeChange(this.mode);
  }

  reset() {
    this.position.set(this.spawn.x, this.eyeHeight, this.spawn.z);
    this.yaw = this.spawn.yaw;
    this.pitch = 0;
    this.velocity.set(0, 0, 0);
  }

  _collides(x, z, radius = 0.35) {
    for (const c of this.colliders) {
      if (c.kind === 'obb') {
        // transform point into the diagonal wall's local frame
        const dx = x - c.cx, dz = z - c.cz;
        const lx = dx * Math.cos(c.angle) + dz * Math.sin(c.angle);
        const lz = -dx * Math.sin(c.angle) + dz * Math.cos(c.angle);
        if (Math.abs(lx) < c.hl + radius && Math.abs(lz) < c.ht + radius) return true;
      } else if (x > c.minX - radius && x < c.maxX + radius && z > c.minZ - radius && z < c.maxZ + radius) {
        return true;
      }
    }
    return false;
  }

  update(dt) {
    const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const move = new THREE.Vector3();
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) move.add(fwd);
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) move.sub(fwd);
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) move.add(right);
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) move.sub(right);
    if (move.lengthSq() > 0) move.normalize();

    const sprint = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const speed = (this.mode === 'fly' ? this.speedFly : this.speedWalk) * (sprint ? 3 : 1);

    if (this.mode === 'walk') {
      this.velocity.x = move.x * speed;
      this.velocity.z = move.z * speed;
      this.velocity.y -= 9.8 * dt;
      if (this.keys.has('Space') && this.grounded) this.velocity.y = 4.4;
      // axis-separated movement for wall sliding
      const nx = this.position.x + this.velocity.x * dt;
      if (!this._collides(nx, this.position.z)) this.position.x = nx;
      const nz = this.position.z + this.velocity.z * dt;
      if (!this._collides(this.position.x, nz)) this.position.z = nz;
      this.position.y += this.velocity.y * dt;
      if (this.position.y <= this.eyeHeight) {
        this.position.y = this.eyeHeight;
        this.velocity.y = 0;
        this.grounded = true;
      } else this.grounded = false;
    } else {
      let vy = 0;
      if (this.keys.has('Space')) vy += speed;
      if (this.keys.has('ControlLeft') || this.keys.has('ControlRight')) vy -= speed;
      this.position.x += move.x * speed * dt;
      this.position.z += move.z * speed * dt;
      this.position.y = Math.max(0.4, Math.min(3.4, this.position.y + vy * dt));
    }

    this.camera.position.copy(this.position);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
  }
}
