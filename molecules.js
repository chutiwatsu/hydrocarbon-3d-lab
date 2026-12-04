import * as THREE from 'three';

export const ELEMENTS = {
  C: { color: 0x38bdf8, radius: 0.44, symbol: 'C' },
  H: { color: 0xf8fafc, radius: 0.27, symbol: 'H' },
  Cl: { color: 0x22c55e, radius: 0.48, symbol: 'Cl' },
  Br: { color: 0xb91c1c, radius: 0.54, symbol: 'Br' },
  Fe: { color: 0xf59e0b, radius: 0.52, symbol: 'Fe' }
};

function smoothstep(x) {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class MoleculeRenderer {
  constructor(rootGroup) {
    this.root = rootGroup;
    this.atomMeshes = new Map();
    this.bondGroup = new THREE.Group();
    this.piGroup = new THREE.Group();
    this.fxGroup = new THREE.Group();
    this.root.add(this.bondGroup, this.piGroup, this.fxGroup);

    this.sphereGeo = new THREE.SphereGeometry(1, 28, 20);
    this.cylGeo = new THREE.CylinderGeometry(1, 1, 1, 16);
    this.torusGeo = new THREE.TorusGeometry(1.12, 0.065, 16, 48);

    this.currentAtomPositions = new Map();
    this.currentAtomElements = new Map();
  }

  clear() {
    for (const mesh of this.atomMeshes.values()) {
      this.root.remove(mesh);
      mesh.material.dispose();
    }
    this.atomMeshes.clear();
    this.currentAtomPositions.clear();
    this.currentAtomElements.clear();
    this._clearGroup(this.bondGroup);
    this._clearGroup(this.piGroup);
    this._clearGroup(this.fxGroup);
  }

  _clearGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.material) child.material.dispose();
    }
  }

  _ensureAtom(id, el) {
    if (this.atomMeshes.has(id)) return this.atomMeshes.get(id);
    const spec = ELEMENTS[el] || ELEMENTS.C;
    const mat = new THREE.MeshStandardMaterial({
      color: spec.color,
      roughness: 0.28,
      metalness: 0.15,
      transparent: true,
      opacity: 1
    });
    const mesh = new THREE.Mesh(this.sphereGeo, mat);
    mesh.scale.setScalar(spec.radius);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.root.add(mesh);
    this.atomMeshes.set(id, mesh);
    this.currentAtomElements.set(id, el);
    return mesh;
  }

  update(reaction, t, showPi = true) {
    const frames = reaction.keyframes;
    if (!frames || frames.length === 0) return;

    // Find surrounding keyframes
    let f0 = frames[0];
    let f1 = frames[frames.length - 1];
    for (let i = 0; i < frames.length - 1; i++) {
      if (t >= frames[i].t && t <= frames[i + 1].t) {
        f0 = frames[i];
        f1 = frames[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, f1.t - f0.t);
    const alpha = f0 === f1 ? 0 : smoothstep((t - f0.t) / span);

    // Update atoms
    const allIds = new Set([...Object.keys(f0.atoms), ...Object.keys(f1.atoms)]);
    for (const id of allIds) {
      const a0 = f0.atoms[id] || f1.atoms[id];
      const a1 = f1.atoms[id] || f0.atoms[id];
      const mesh = this._ensureAtom(id, a0.el);

      const x = lerp(a0.pos[0], a1.pos[0], alpha);
      const y = lerp(a0.pos[1], a1.pos[1], alpha);
      const z = lerp(a0.pos[2], a1.pos[2], alpha);
      mesh.position.set(x, y, z);

      const op = lerp(a0.opacity ?? 1, a1.opacity ?? 1, alpha);
      mesh.material.opacity = op;
      mesh.visible = op > 0.02;

      this.currentAtomPositions.set(id, new THREE.Vector3(x, y, z));
    }

    // Rebuild bonds & pi clouds for current interpolated state
    this._clearGroup(this.bondGroup);
    this._clearGroup(this.piGroup);
    this._clearGroup(this.fxGroup);

    // Merge bond list from f0 and f1
    const bondMap = new Map();
    const keyOf = (b) => `${b.a}--${b.b}`;
    for (const b of f0.bonds) {
      bondMap.set(keyOf(b), { b0: b, b1: null });
    }
    for (const b of f1.bonds) {
      const k = keyOf(b);
      if (bondMap.has(k)) bondMap.get(k).b1 = b;
      else bondMap.set(k, { b0: null, b1: b });
    }

    for (const { b0, b1 } of bondMap.values()) {
      const ref = b0 || b1;
      const pA = this.currentAtomPositions.get(ref.a);
      const pB = this.currentAtomPositions.get(ref.b);
      if (!pA || !pB) continue;

      const op0 = b0 ? (b0.opacity ?? 1) : 0;
      const op1 = b1 ? (b1.opacity ?? 1) : 0;
      const opacity = lerp(op0, op1, alpha);
      if (opacity <= 0.03) continue;

      const order0 = b0 ? b0.order : ref.order;
      const order1 = b1 ? b1.order : ref.order;
      const activeOrder = alpha < 0.5 ? order0 : order1;
      const state = (alpha < 0.5 ? b0?.state : b1?.state) || ref.state || 'normal';

      this._drawBond(pA, pB, activeOrder, opacity, state, showPi);
    }

    // Aromatic delocalized ring
    const ar0 = f0.aromaticRing;
    const ar1 = f1.aromaticRing;
    if (ar0 || ar1) {
      const op = lerp(ar0?.opacity ?? 0, ar1?.opacity ?? 0, alpha);
      if (op > 0.03 && showPi) {
        this._drawAromaticRings(op);
      }
    }

    // Optional UV photon / catalyst flash
    const fx0 = f0.fx;
    const fx1 = f1.fx;
    if (fx0 || fx1) {
      const op = lerp(fx0?.opacity ?? 0, fx1?.opacity ?? 0, alpha);
      if (op > 0.03) {
        const pos = fx0?.pos || fx1?.pos || [0, 2.2, 0];
        const color = fx0?.color || fx1?.color || 0xa855f7;
        const glowMat = new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: op * 0.65
        });
        const halo = new THREE.Mesh(this.sphereGeo, glowMat);
        halo.position.set(pos[0], pos[1], pos[2]);
        halo.scale.setScalar(0.55 + Math.sin(t * 25) * 0.08);
        this.fxGroup.add(halo);
      }
    }
  }

  _drawBond(pA, pB, order, opacity, state, showPi) {
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    if (len < 0.05) return;

    const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());

    // Perpendicular basis for multi-bond offsets
    const refVec = Math.abs(dir.y / len) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const perp1 = new THREE.Vector3().crossVectors(dir, refVec).normalize();
    const perp2 = new THREE.Vector3().crossVectors(dir, perp1).normalize();

    let color = 0xcbd5e1;
    let emissive = 0x000000;
    if (state === 'breaking') {
      color = 0xef4444;
      emissive = 0x7f1d1d;
    } else if (state === 'forming') {
      color = 0x22d3ee;
      emissive = 0x0e7490;
    } else if (order === 2) {
      color = 0x7dd3fc;
    } else if (order === 3) {
      color = 0xfcd34d;
    }

    const radius = order === 1 ? 0.09 : order === 2 ? 0.068 : 0.055;
    const offsets =
      order === 1
        ? [new THREE.Vector3(0, 0, 0)]
        : order === 2
        ? [perp1.clone().multiplyScalar(0.11), perp1.clone().multiplyScalar(-0.11)]
        : [
            perp1.clone().multiplyScalar(0.13),
            perp1.clone().multiplyScalar(-0.065).add(perp2.clone().multiplyScalar(0.112)),
            perp1.clone().multiplyScalar(-0.065).add(perp2.clone().multiplyScalar(-0.112))
          ];

    for (const off of offsets) {
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive,
        roughness: 0.35,
        metalness: 0.2,
        transparent: true,
        opacity
      });
      const cyl = new THREE.Mesh(this.cylGeo, mat);
      cyl.position.copy(mid).add(off);
      cyl.quaternion.copy(quat);
      cyl.scale.set(radius, len, radius);
      this.bondGroup.add(cyl);
    }

    // Translucent pi-electron cloud around double/triple bonds
    if (showPi && order >= 2 && state === 'normal') {
      const piMat = new THREE.MeshBasicMaterial({
        color: order === 2 ? 0x38bdf8 : 0xf59e0b,
        transparent: true,
        opacity: opacity * 0.16,
        depthWrite: false
      });
      const piCloud = new THREE.Mesh(this.cylGeo, piMat);
      piCloud.position.copy(mid);
      piCloud.quaternion.copy(quat);
      piCloud.scale.set(order === 2 ? 0.34 : 0.4, len * 0.85, order === 2 ? 0.34 : 0.4);
      this.piGroup.add(piCloud);
    }
  }

  _drawAromaticRings(opacity) {
    for (const yOffset of [0.34, -0.34]) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: opacity * 0.65
      });
      const ring = new THREE.Mesh(this.torusGeo, mat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, yOffset, 0);
      this.piGroup.add(ring);
    }
  }

  updateLabels(camera, width, height, labelsLayer, visible) {
    labelsLayer.innerHTML = '';
    if (!visible) return;

    const proj = new THREE.Vector3();
    for (const [id, pos] of this.currentAtomPositions.entries()) {
      const mesh = this.atomMeshes.get(id);
      if (!mesh || !mesh.visible) continue;

      proj.copy(pos).project(camera);
      if (proj.z > 1) continue;

      const x = (proj.x * 0.5 + 0.5) * width;
      const y = (-proj.y * 0.5 + 0.5) * height;

      const el = this.currentAtomElements.get(id) || '';
      const label = document.createElement('div');
      label.className = 'atom-label';
      label.textContent = el;
      label.style.left = `${x}px`;
      label.style.top = `${y}px`;
      label.style.opacity = String(Math.min(1, mesh.material.opacity));
      labelsLayer.appendChild(label);
    }
  }
}
