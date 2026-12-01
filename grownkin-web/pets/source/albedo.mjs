import { deflateSync } from 'node:zlib';
import * as THREE from 'three';

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) { crc ^= byte; for (let bit = 0; bit < 8; bit++) crc = crc >>> 1 ^ 0xedb88320 & -(crc & 1); }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type), length = Buffer.alloc(4), checksum = Buffer.alloc(4);
  length.writeUInt32BE(data.length); checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, checksum]);
}

export function bakeAlbedo(paint, base) {
  const width = 1024, height = 512;
  const pixels = Buffer.alloc(height * (width * 4 + 1));
  const tint = new THREE.Color();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x < width / 2) paint(x / (width / 2 - 1) * 3.2 - 1.6, (1 - y / (height - 1)) * 3.2 - 0.4, 0.8, 1, tint);
      else tint.copy(base);
      tint.convertLinearToSRGB();
      const offset = y * (width * 4 + 1) + x * 4 + 1;
      pixels[offset] = Math.round(tint.r * 255); pixels[offset + 1] = Math.round(tint.g * 255); pixels[offset + 2] = Math.round(tint.b * 255); pixels[offset + 3] = 255;
    }
  }
  const header = Buffer.alloc(13); header.writeUInt32BE(width); header.writeUInt32BE(height, 4); header[8] = 8; header[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', deflateSync(pixels)), chunk('IEND', Buffer.alloc(0))]);
}

export function embedAlbedo(binary, png) {
  const original = Buffer.from(binary);
  const jsonLength = original.readUInt32LE(12);
  const json = JSON.parse(original.subarray(20, 20 + jsonLength).toString());
  const binStart = 20 + jsonLength + 8;
  const payload = original.subarray(binStart);
  const textureOffset = payload.length;
  json.bufferViews ??= [];
  const imageView = json.bufferViews.length;
  json.bufferViews.push({ buffer: 0, byteOffset: textureOffset, byteLength: png.length });
  json.images = [{ bufferView: imageView, mimeType: 'image/png' }];
  json.samplers = [{ magFilter: 9729, minFilter: 9987, wrapS: 33071, wrapT: 33071 }];
  json.textures = [{ sampler: 0, source: 0 }];
  for (const material of json.materials) {
    if (material.name === 'character-albedo') material.pbrMetallicRoughness.baseColorTexture = { index: 0 };
  }
  json.buffers[0].byteLength = payload.length + png.length;
  const jsonData = Buffer.from(JSON.stringify(json));
  const jsonPadded = Buffer.concat([jsonData, Buffer.alloc((4 - jsonData.length % 4) % 4, 32)]);
  const binData = Buffer.concat([payload, png, Buffer.alloc((4 - png.length % 4) % 4)]);
  const header = Buffer.alloc(12); header.writeUInt32LE(0x46546c67); header.writeUInt32LE(2, 4); header.writeUInt32LE(12 + 8 + jsonPadded.length + 8 + binData.length, 8);
  const jsonHeader = Buffer.alloc(8); jsonHeader.writeUInt32LE(jsonPadded.length); jsonHeader.writeUInt32LE(0x4e4f534a, 4);
  const binHeader = Buffer.alloc(8); binHeader.writeUInt32LE(binData.length); binHeader.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([header, jsonHeader, jsonPadded, binHeader, binData]);
}
