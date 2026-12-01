import * as THREE from 'three';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export const smoothstep = (a, b, value) => THREE.MathUtils.smoothstep(value, a, b);
export const color = value => new THREE.Color(value);

export function gameMaterial(name, tint = '#ffffff', vertexColors = false) {
  const material = new THREE.MeshStandardMaterial({ color: tint, roughness: 0.8, metalness: 0, vertexColors });
  material.name = name;
  return material;
}

export function ellipsoidDistance(x, y, z, center, radii) {
  const dx = x - center[0], dy = y - center[1], dz = z - center[2];
  const k0 = Math.hypot(dx / radii[0], dy / radii[1], dz / radii[2]);
  const k1 = Math.hypot(dx / (radii[0] ** 2), dy / (radii[1] ** 2), dz / (radii[2] ** 2));
  return k1 < 0.00001 ? -Math.min(...radii) : k0 * (k0 - 1) / k1;
}

export function softUnion(a, b, radius = 0.25) {
  const h = Math.max(radius - Math.abs(a - b), 0) / radius;
  return Math.min(a, b) - h * h * radius * 0.25;
}

export function paintGeometry(geometry, paint) {
  const positions = geometry.attributes.position;
  const normals = geometry.attributes.normal;
  const values = new Float32Array(positions.count * 3);
  const tint = new THREE.Color();
  for (let i = 0; i < positions.count; i++) {
    paint(positions.getX(i), positions.getY(i), positions.getZ(i), normals?.getZ(i) ?? 0, tint);
    values[i * 3] = tint.r; values[i * 3 + 1] = tint.g; values[i * 3 + 2] = tint.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(values, 3));
  return geometry;
}

export function sculpt(distance, paint) {
  const resolution = 64;
  const temporaryMaterial = gameMaterial('sculpt');
  const field = new MarchingCubes(resolution, temporaryMaterial, false, false, 60_000);
  field.isolation = 0;
  const half = 1.62;
  const centerY = 1.1;
  for (let z = 0; z < resolution; z++) {
    for (let y = 0; y < resolution; y++) {
      for (let x = 0; x < resolution; x++) {
        field.field[x + y * resolution + z * resolution * resolution] = -distance((x / resolution * 2 - 1) * half, (y / resolution * 2 - 1) * half + centerY, (z / resolution * 2 - 1) * half);
      }
    }
  }
  field.update();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(field.positionArray.slice(0, field.count * 3), 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(field.normalArray.slice(0, field.count * 3), 3));
  geometry.scale(half, half, half); geometry.translate(0, centerY, 0);
  const indexed = mergeVertices(geometry, 0.0001);
  const positions = indexed.attributes.position;
  const normals = new Float32Array(positions.count * 3);
  const normal = new THREE.Vector3();
  const epsilon = 0.002;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    normal.set(distance(x + epsilon, y, z) - distance(x - epsilon, y, z), distance(x, y + epsilon, z) - distance(x, y - epsilon, z), distance(x, y, z + epsilon) - distance(x, y, z - epsilon)).normalize();
    normals[i * 3] = normal.x; normals[i * 3 + 1] = normal.y; normals[i * 3 + 2] = normal.z;
  }
  indexed.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  paintGeometry(indexed, paint);
  geometry.dispose(); field.geometry.dispose(); temporaryMaterial.dispose();
  return indexed;
}

export function frontSurface(distance, x, y) {
  let low = 0, high = 1.3;
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2;
    if (distance(x, y, middle) < 0) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

export function orb(parent, name, material, position, scale, rotation = [0, 0, 0], paint) {
  const geometry = new THREE.SphereGeometry(1, 40, 28);
  if (paint) paintGeometry(geometry, paint);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name; mesh.position.set(...position); mesh.scale.set(...scale); mesh.rotation.set(...rotation); parent.add(mesh);
  return mesh;
}

export function curveMesh(parent, name, points, material, radius = 0.014) {
  const path = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(path, 32, radius, 8, false), material);
  mesh.name = name; parent.add(mesh);
  return mesh;
}

export function leafMesh(parent, name, position, scale, rotation, palette) {
  const geometry = new THREE.SphereGeometry(1, 36, 28);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const t = (positions.getY(i) + 1) / 2;
    const width = Math.pow(Math.sin(Math.PI * t), 0.25);
    positions.setXYZ(i, positions.getX(i) * width, t * 1.9, positions.getZ(i) * 0.21 + Math.sin(t * Math.PI) * 0.3);
  }
  geometry.computeVertexNormals();
  const dark = color(palette[0]), light = color(palette[1]);
  paintGeometry(geometry, (x, y, z, nz, out) => out.copy(dark).lerp(light, Math.max(0, 0.45 - Math.abs(x) * 0.4) + y * 0.13));
  const mesh = new THREE.Mesh(geometry, gameMaterial(name, '#ffffff', true));
  mesh.name = name; mesh.position.set(...position); mesh.scale.set(...scale); mesh.rotation.set(...rotation); parent.add(mesh);
  return mesh;
}

export function curvedLimb(parent, name, points, width, depth, palette, inner = false) {
  const path = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
  const geometry = new THREE.SphereGeometry(1, 44, 40);
  const positions = geometry.attributes.position;
  const values = new Float32Array(positions.count * 3);
  const base = color(palette[0]), accent = color(palette[1]), tint = new THREE.Color();
  for (let i = 0; i < positions.count; i++) {
    const sx = positions.getX(i), sy = positions.getY(i), sz = positions.getZ(i);
    const t = (sy + 1) / 2;
    const point = path.getPoint(t); const tangent = path.getTangent(t);
    positions.setXYZ(i, point.x + tangent.y * sx * width, point.y - tangent.x * sx * width, point.z + sz * depth);
    const accentWeight = inner ? smoothstep(0.1, 0.45, sz) * (1 - smoothstep(0.62, 0.88, Math.abs(sx))) * smoothstep(0.04, 0.16, t) : smoothstep(0.63, 0.7, t);
    tint.copy(base).lerp(accent, accentWeight); values.set([tint.r, tint.g, tint.b], i * 3);
  }
  geometry.computeVertexNormals(); geometry.setAttribute('color', new THREE.BufferAttribute(values, 3));
  const mesh = new THREE.Mesh(geometry, gameMaterial(name, '#ffffff', true)); mesh.name = name; parent.add(mesh); return mesh;
}
