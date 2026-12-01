import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as THREE from 'three';

const directory = fileURLToPath(new URL('../../public/pets/', import.meta.url));
globalThis.self = globalThis;
globalThis.createImageBitmap = async blob => {
  const bytes = Buffer.from(await blob.arrayBuffer());
  assert.equal(bytes.readUInt32BE(0), 0x89504e47);
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20), close() {} };
};

test('all 16 GLBs load with five playable clips and stay inside the asset budget', async () => {
  for (const species of ['sprout', 'bunny', 'fox', 'panda']) {
    let previousHeight = 0;
    for (let stage = 1; stage <= 4; stage++) {
      const name = `${species}-${stage}`;
      const data = await readFile(`${directory}/${name}.glb`);
      assert.ok(data.byteLength <= 2 * 1024 * 1024, `${name} is over 2 MB`);
      assert.equal(data.readUInt32LE(0), 0x46546c67);
      const gltf = await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength), '');
      assert.deepEqual(gltf.animations.map(clip => clip.name), ['idle', 'react', 'celebrate', 'rest', 'evolve']);
      assert.ok(gltf.scene.getObjectByName('SculptedCharacter').isSkinnedMesh);
      assert.ok(gltf.scene.getObjectByName('SculptedCharacter').material.map);
      const mixer = new THREE.AnimationMixer(gltf.scene);
      mixer.clipAction(gltf.animations.find(clip => clip.name === 'celebrate')).play();
      mixer.update(0.8);
      assert.ok(gltf.scene.getObjectByName('HappyEyes').scale.y > 0.9);
      assert.ok(gltf.scene.getObjectByName('Eyes').scale.y < 0.1);
      assert.ok(gltf.scene.getObjectByName('Joy').scale.y > 0.9);
      for (const clip of gltf.animations) { mixer.stopAllAction(); mixer.clipAction(clip).play(); mixer.update(clip.duration / 2); }
      mixer.stopAllAction(); mixer.uncacheRoot(gltf.scene);
      const height = new THREE.Box3().setFromObject(gltf.scene).getSize(new THREE.Vector3()).y;
      assert.ok(height > previousHeight, `${name} should visibly grow`); previousHeight = height;
      const png = await readFile(`${directory}/${name}.png`);
      assert.equal(png.readUInt32BE(0), 0x89504e47);
      assert.equal(png[25], 6, `${name} portrait needs RGBA transparency`);
      assert.ok((await stat(`${directory}/${name}.png`)).size > 5000);
      gltf.scene.traverse(object => { if (object.isMesh) { object.geometry.dispose(); for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose(); } });
    }
  }
});
