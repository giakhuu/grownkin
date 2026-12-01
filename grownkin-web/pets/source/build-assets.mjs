import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { color, curvedLimb, curveMesh, ellipsoidDistance, frontSurface, gameMaterial, leafMesh, orb, sculpt, smoothstep, softUnion } from './sculpt.mjs';
import { makeClips } from './clips.mjs';
import { bakeAlbedo, embedAlbedo } from './albedo.mjs';

const output = fileURLToPath(new URL('../../public/pets/', import.meta.url));
await mkdir(output, { recursive: true });
globalThis.FileReader = class {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then(result => { this.result = result; this.onloadend?.(); }); }
};

const PALETTES = {
  sprout: { main: '#69b780', cream: '#edf1c3', dark: '#246448', accent: '#b6dc78', blush: '#edb29e' },
  bunny: { main: '#ad93cf', cream: '#fff1eb', dark: '#59456e', accent: '#dbabca', blush: '#edafc2' },
  fox: { main: '#ef9a67', cream: '#fff0d4', dark: '#8c503a', accent: '#cc734f', blush: '#f2b59f' },
  panda: { main: '#f5eee1', cream: '#fff6e7', dark: '#454b5a', accent: '#b9afa3', blush: '#e9aaa0' },
};

function makePet(species, stage) {
  const palette = PALETTES[species];
  const main = color(palette.main), cream = color(palette.cream), dark = color(palette.dark), blush = color(palette.blush);
  const scene = new THREE.Scene();
  const root = new THREE.Group(); root.name = 'Pet'; root.scale.setScalar([0.69, 0.81, 0.93, 1.04][stage - 1]); scene.add(root);
  const body = new THREE.Group(); body.name = 'Body'; root.add(body);
  const material = gameMaterial('painted-details', '#ffffff', true);
  const bodyMaterial = gameMaterial('character-albedo');
  const mainMaterial = gameMaterial('character-color', palette.main);
  const darkMaterial = gameMaterial('character-accent', palette.dark);
  const creamMaterial = gameMaterial('character-cream', palette.cream);
  const pinkMaterial = gameMaterial('character-pink', '#d998aa');
  const ink = gameMaterial('expression-ink', species === 'sprout' ? '#284b36' : '#45373f');
  const eyesMaterial = new THREE.MeshPhysicalMaterial({ color: '#2d2731', roughness: 0.28, metalness: 0, clearcoat: 0.15 });
  eyesMaterial.name = 'eyes';
  const shineMaterial = new THREE.MeshBasicMaterial({ color: '#fff9ed' });
  const headPivot = 1.12;

  function distance(x, y, z) {
    if (species === 'sprout') {
      let d = ellipsoidDistance(x, y, z, [0, 1.05, 0], [0.97, 0.96, 0.79]);
      d = softUnion(d, ellipsoidDistance(x, y, z, [0, 1.4, 0.02], [0.81, 0.65, 0.73]), 0.3);
      return d;
    }
    const headSize = stage === 1 ? 0.93 : 0.88;
    const bellySize = 0.66 + stage * 0.025;
    let d = ellipsoidDistance(x, y, z, [0, 0.79, -0.04], [bellySize, 0.73, 0.63]);
    d = softUnion(d, ellipsoidDistance(x, y, z, [0, 1.57, 0.025], [headSize, 0.76, 0.75]), 0.28);
    for (const sign of [-1, 1]) d = softUnion(d, ellipsoidDistance(x, y, z, [sign * 0.48, 1.37, 0.08], [0.43, 0.41, 0.64]), 0.2);
    return d;
  }

  const paint = (x, y, z, nz, out) => {
    out.copy(main);
    const front = smoothstep(0.22, 0.62, nz) * smoothstep(0.1, 0.5, z);
    const belly = Math.hypot(x / (species === 'sprout' ? 0.67 : 0.52), (y - 0.74) / 0.57);
    out.lerp(cream, (1 - smoothstep(0.96, 1.035, belly)) * front);
    if (species === 'bunny') {
      const chin = Math.hypot(x / 0.69, (y - 1.32) / 0.34);
      out.lerp(cream, (1 - smoothstep(0.94, 1.035, chin)) * front);
    }
    if (species === 'fox') {
      const mask = Math.hypot(x / 0.82, (y - 1.34) / 0.41);
      const line = 1.49 + Math.min(Math.abs(x) / 0.53, 1) * 0.17;
      out.lerp(cream, (1 - smoothstep(0.96, 1.04, mask)) * (1 - smoothstep(line - 0.02, line + 0.025, y)) * front);
    }
    if (species === 'panda') {
      for (const sign of [-1, 1]) {
        const dx = x - sign * 0.32, dy = y - 1.64;
        const patch = Math.hypot((dx * 0.94 + sign * dy * 0.34) / 0.205, (dy * 0.94 - sign * dx * 0.34) / 0.265);
        out.lerp(dark, (1 - smoothstep(0.94, 1.035, patch)) * front);
      }
    }
    for (const sign of [-1, 1]) {
      const cheekY = species === 'sprout' ? 1.2 : 1.39;
      const cheekX = species === 'sprout' ? 0.5 : 0.55;
      const cheek = Math.hypot((x - sign * cheekX) / 0.17, (y - cheekY) / 0.085);
      out.lerp(blush, (1 - smoothstep(0.3, 1, cheek)) * front * 0.85);
    }
    if (species === 'sprout' && stage >= 3) {
      const u = x / 0.16, v = (y - 0.75) / 0.16;
      const heart = (u * u + v * v - 1) ** 3 - u * u * v * v * v;
      out.lerp(main, (1 - smoothstep(-0.06, 0.06, heart)) * front * 0.7);
    }
  };
  const geometry = sculpt(distance, paint);
  geometry.deleteAttribute('color');
  const uvs = new Float32Array(geometry.attributes.position.count * 2);
  for (let i = 0; i < geometry.attributes.position.count; i++) {
    const x = geometry.attributes.position.getX(i), y = geometry.attributes.position.getY(i), z = geometry.attributes.position.getZ(i);
    uvs[i * 2] = (x + 1.6) / 3.2 * 0.5 + (z < 0 ? 0.5 : 0);
    uvs[i * 2 + 1] = 1 - (y + 0.4) / 3.2;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  const indices = new Uint16Array(geometry.attributes.position.count * 4);
  const weights = new Float32Array(indices.length);
  for (let i = 0; i < geometry.attributes.position.count; i++) {
    const weight = smoothstep(0.85, species === 'sprout' ? 1.8 : 1.65, geometry.attributes.position.getY(i));
    indices[i * 4 + 1] = 1; weights[i * 4] = 1 - weight; weights[i * 4 + 1] = weight;
  }
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(indices, 4));
  geometry.setAttribute('skinWeight', new THREE.BufferAttribute(weights, 4));
  const skin = new THREE.SkinnedMesh(geometry, bodyMaterial); skin.name = 'SculptedCharacter';
  const spine = new THREE.Bone(); spine.name = 'Spine';
  const head = new THREE.Bone(); head.name = 'Head'; head.position.y = headPivot; spine.add(head);
  skin.add(spine); body.add(skin); skin.bind(new THREE.Skeleton([spine, head]));

  const faceY = species === 'sprout' ? 1.45 : 1.68;
  const eyeX = species === 'sprout' ? 0.29 : 0.31;
  const eyes = new THREE.Group(); eyes.name = 'Eyes'; eyes.position.y = faceY - headPivot; head.add(eyes);
  const happyEyes = new THREE.Group(); happyEyes.name = 'HappyEyes'; happyEyes.position.y = faceY - headPivot; happyEyes.scale.setScalar(0.001); head.add(happyEyes);
  for (const sign of [-1, 1]) {
    const x = eyeX * sign;
    const z = frontSurface(distance, x, faceY) + 0.014;
    orb(eyes, `Eye${sign}`, eyesMaterial, [x, 0, z], [0.09, 0.115, 0.043], [0, sign * 0.2, 0]);
    orb(eyes, `EyeLight${sign}`, shineMaterial, [x - 0.022, 0.034, z + 0.04], [0.023, 0.027, 0.009]);
    curveMesh(happyEyes, `HappyEye${sign}`, [[x - 0.095, -0.015, z + 0.016], [x, 0.055, z + 0.025], [x + 0.095, -0.015, z + 0.016]], ink, 0.022);
    if (species === 'sprout') {
      const browY = faceY + 0.19;
      curveMesh(head, `Brow${sign}`, [[x - 0.063, browY - headPivot, frontSurface(distance, x - 0.063, browY) + 0.009], [x, browY + 0.02 - headPivot, frontSurface(distance, x, browY) + 0.009], [x + 0.063, browY - headPivot, frontSurface(distance, x + 0.063, browY) + 0.009]], darkMaterial, 0.014);
    }
  }
  const mouthY = species === 'sprout' ? 1.2 : 1.38;
  const mouthZ = frontSurface(distance, 0, mouthY) + 0.019;
  const smile = new THREE.Group(); smile.name = 'Smile'; smile.position.set(0, mouthY - headPivot, mouthZ); head.add(smile);
  curveMesh(smile, 'SmileCurve', [[-0.105, 0.025, 0], [-0.05, -0.035, 0.008], [0.025, -0.045, 0.008], [0.105, 0.025, 0]], ink, 0.016);
  const joy = new THREE.Group(); joy.name = 'Joy'; joy.position.copy(smile.position); joy.scale.setScalar(0.001); head.add(joy);
  orb(joy, 'OpenHappyMouth', ink, [0, -0.025, 0], [0.12, 0.12, 0.025]);
  orb(joy, 'HappyTongue', pinkMaterial, [0, -0.075, 0.021], [0.077, 0.036, 0.012]);
  if (species !== 'sprout') {
    const noseY = 1.49;
    orb(head, 'Nose', species === 'bunny' ? pinkMaterial : ink, [0, noseY - headPivot, frontSurface(distance, 0, noseY) + 0.015], [0.056, 0.038, 0.029]);
  }

  const arms = [];
  for (const sign of [-1, 1]) {
    const arm = new THREE.Group(); arm.name = sign < 0 ? 'ArmL' : 'ArmR'; arm.position.set(sign * (species === 'sprout' ? 0.82 : 0.65), 1.0, 0.04); body.add(arm); arms.push(arm);
    if (species === 'sprout') leafMesh(arm, `LeafHand${sign}`, [0, 0, 0], [0.24, stage >= 3 ? 0.32 : 0.22, 0.5], [-0.1, 0, -sign * 2.35], [palette.main, palette.accent]);
    else orb(arm, `Hand${sign}`, species === 'panda' ? darkMaterial : mainMaterial, [sign * 0.08, -0.2, 0.12], [0.235, 0.33, 0.25], [0, 0, sign * 0.35]);
    const footBase = species === 'panda' ? dark : main;
    const footPaint = (x, y, z, nz, out) => {
      out.copy(footBase);
      if (species === 'panda' && stage >= 2) out.lerp(cream, (1 - smoothstep(0.45, 0.6, Math.hypot(x, y + 0.12))) * smoothstep(0.4, 0.8, z));
    };
    orb(body, `Foot${sign}`, material, [sign * 0.38, 0.18, 0.24], [0.28, 0.2, 0.38], [0, sign * 0.18, 0], footPaint);
  }

  let secondary;
  if (species === 'sprout') {
    const crown = new THREE.Group(); crown.name = 'Crown'; crown.position.set(0, 1.98 - headPivot, -0.01); head.add(crown); secondary = crown;
    leafMesh(crown, 'MainLeaf', [-0.04, 0, -0.015], [0.34, 0.44, 0.65], [-0.15, -0.2, 0.65], ['#33895d', '#9bd370']);
    if (stage >= 2) leafMesh(crown, 'SideLeaf', [0.03, 0, 0.01], [0.27, 0.34, 0.65], [0.12, 0.25, -0.85], ['#469b61', '#bfdf81']);
    if (stage >= 3) leafMesh(crown, 'BackLeaf', [0, -0.025, -0.09], [0.24, 0.38, 0.65], [-0.6, 0, -0.05], ['#2f7951', '#95c968']);
    if (stage === 4) {
      leafMesh(crown, 'CanopyL', [-0.11, -0.02, -0.08], [0.25, 0.32, 0.6], [0, 0, 1.25], ['#499e65', '#a9d775']);
      leafMesh(crown, 'CanopyR', [0.11, -0.02, -0.08], [0.25, 0.3, 0.6], [0, 0, -1.3], ['#499e65', '#a9d775']);
      for (let i = 0; i < 5; i++) {
        const angle = i / 5 * Math.PI * 2;
        orb(crown, `BlossomPetal${i}`, pinkMaterial, [0.29 + Math.sin(angle) * 0.085, 0.49 + Math.cos(angle) * 0.085, 0.13], [0.075, 0.085, 0.035]);
      }
      orb(crown, 'BlossomCenter', creamMaterial, [0.29, 0.49, 0.16], [0.047, 0.047, 0.02]);
    }
  } else if (species === 'bunny') {
    for (const sign of [-1, 1]) {
      const ear = new THREE.Group(); ear.name = sign < 0 ? 'EarL' : 'EarR'; ear.position.set(sign * 0.46, 2.12 - headPivot, -0.02); head.add(ear);
      const droop = 0.5 + stage * 0.045;
      curvedLimb(ear, `SoftEar${sign}`, [[0, 0, 0], [sign * 0.19, 0.22, 0.025], [sign * 0.48, 0.08, 0.08], [sign * 0.55, -droop, 0.13]], 0.27, 0.16, [palette.main, palette.accent], true);
      if (sign > 0) secondary = ear;
    }
    orb(body, 'BunnyTail', creamMaterial, [0.1, 0.5, -0.66], [0.24 + stage * 0.018, 0.26 + stage * 0.018, 0.24]);
  } else if (species === 'fox') {
    for (const sign of [-1, 1]) {
      const ear = new THREE.Group(); ear.name = sign < 0 ? 'EarL' : 'EarR'; ear.position.set(sign * 0.56, 2.11 - headPivot, -0.06); ear.rotation.z = -sign * 0.34; head.add(ear);
      leafMesh(ear, `FoxEar${sign}`, [0, 0, 0], [0.28, 0.33, 0.8], [0.02, 0, 0], [palette.main, '#f6b585']);
      leafMesh(ear, `InnerFoxEar${sign}`, [0, 0.07, 0.34], [0.14, 0.21, 0.25], [0, 0, 0], [palette.cream, '#fff6e8']);
    }
    const tail = new THREE.Group(); tail.name = 'Tail'; tail.position.set(0.43, 0.37, -0.38); body.add(tail); secondary = tail;
    curvedLimb(tail, 'SculptedFoxTail', [[0, 0, 0], [0.55, 0.2, -0.08], [0.86, 0.72, -0.04], [0.74, 1.13, 0], [0.43, 1.22, 0.02]], 0.38 + stage * 0.02, 0.34 + stage * 0.02, [palette.main, palette.cream]);
    if (stage >= 3) for (const sign of [-1, 1]) leafMesh(head, `FoxCheek${sign}`, [sign * 0.7, 1.35 - headPivot, 0.1], [0.18, 0.18, 0.5], [0, 0, -sign * 1.7], [palette.cream, '#fff6e8']);
  } else {
    for (const sign of [-1, 1]) {
      orb(head, `PandaEar${sign}`, material, [sign * 0.65, 2.16 - headPivot, -0.02], [0.26, 0.27, 0.19], [0, 0, sign * 0.15], (x, y, z, nz, out) => out.copy(dark).lerp(color(palette.accent), (1 - smoothstep(0.5, 0.7, Math.hypot(x, y))) * smoothstep(0.55, 0.85, z)));
    }
    const tail = new THREE.Group(); tail.name = 'Tail'; tail.position.set(0, 0.47, -0.68); body.add(tail); secondary = tail;
    orb(tail, 'PandaTail', mainMaterial, [0, 0, 0], [0.18, 0.2, 0.18]);
    if (stage === 4) leafMesh(head, 'PandaCrownTuft', [-0.05, 2.28 - headPivot, -0.04], [0.13, 0.1, 0.3], [0, 0, 0.45], [palette.main, palette.cream]);
  }
  const animations = makeClips({ species, arms, secondary });
  scene.userData = { author: 'Grownkin', species, stage, version: 2, source: 'pets/source/build-assets.mjs', originalArtwork: true };
  return { scene, animations, albedo: bakeAlbedo(paint, main) };
}

const manifest = [];
for (const species of Object.keys(PALETTES)) {
  for (let stage = 1; stage <= 4; stage++) {
    const { scene, animations, albedo } = makePet(species, stage);
    const binary = embedAlbedo(await new GLTFExporter().parseAsync(scene, { binary: true, animations }), albedo);
    const file = `${species}-${stage}.glb`;
    await writeFile(`${output}/${file}`, Buffer.from(binary));
    let triangles = 0;
    scene.traverse(object => { if (object.isMesh) triangles += object.geometry.index ? object.geometry.index.count / 3 : object.geometry.attributes.position.count / 3; });
    manifest.push({ species, stage, file, bytes: binary.byteLength, triangles, clips: animations.map(clip => clip.name) });
    scene.traverse(object => { if (object.isMesh) { object.geometry.dispose(); if (object.isSkinnedMesh) object.skeleton.dispose(); } });
    console.log(`${file}: ${Math.round(binary.byteLength / 1024)} KB, ${triangles} triangles`);
  }
}
await writeFile(`${output}/manifest.json`, `${JSON.stringify({ version: 2, assets: manifest }, null, 2)}\n`);
