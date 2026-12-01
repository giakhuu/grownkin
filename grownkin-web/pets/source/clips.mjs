import * as THREE from 'three';

export function makeClips({ species, arms, secondary }) {
  function clip(name, duration, sample) {
    const count = Math.ceil(duration * 30);
    const tracks = { bodyPosition: [], bodyScale: [], bodyRotation: [], headRotation: [], eyeScale: [], happyScale: [], smileScale: [], joyScale: [], armL: [], armR: [], armPositionL: [], armPositionR: [], secondaryRotation: [] };
    const times = []; const q = new THREE.Quaternion(); const euler = new THREE.Euler();
    const secondaryBase = secondary.rotation.clone();
    const pushRotation = (target, x, y, z) => { q.setFromEuler(euler.set(x, y, z)); target.push(q.x, q.y, q.z, q.w); };
    for (let i = 0; i <= count; i++) {
      const time = i / count * duration; const p = i / count; const pose = sample(time, p);
      times.push(time);
      tracks.bodyPosition.push(0, pose.y ?? 0, 0);
      tracks.bodyScale.push(pose.sx ?? 1, pose.sy ?? 1, pose.sx ?? 1);
      pushRotation(tracks.bodyRotation, pose.rx ?? 0, pose.ry ?? 0, pose.rz ?? 0);
      pushRotation(tracks.headRotation, pose.headX ?? 0, pose.headY ?? 0, pose.headZ ?? 0);
      const isBlink = p > 0.22 && p < 0.255 || p > 0.76 && p < 0.79;
      const happy = pose.happy ?? false;
      const closed = name === 'rest' || isBlink || happy;
      tracks.eyeScale.push(1, closed ? 0.015 : 1, 1);
      const happyScale = happy ? 1 : 0.001;
      const smileScale = happy ? 0.001 : 1;
      tracks.happyScale.push(happyScale, happyScale, happyScale);
      tracks.smileScale.push(smileScale, smileScale, smileScale);
      tracks.joyScale.push(happyScale, happyScale, happyScale);
      for (const [target, sign] of [[tracks.armL, -1], [tracks.armR, 1]]) pushRotation(target, pose.armX ?? 0, 0, -sign * (pose.arm ?? 0));
      tracks.armPositionL.push(arms[0].position.x + (pose.clap ?? 0), arms[0].position.y + (pose.armLift ?? 0), arms[0].position.z + (pose.armForward ?? 0));
      tracks.armPositionR.push(arms[1].position.x - (pose.clap ?? 0), arms[1].position.y + (pose.armLift ?? 0), arms[1].position.z + (pose.armForward ?? 0));
      pushRotation(tracks.secondaryRotation, secondaryBase.x + (pose.secondary ?? 0) * 0.2, secondaryBase.y + (species === 'fox' ? pose.secondary ?? 0 : 0), secondaryBase.z + (species === 'fox' ? 0 : pose.secondary ?? 0));
    }
    return new THREE.AnimationClip(name, duration, [
      new THREE.VectorKeyframeTrack('Body.position', times, tracks.bodyPosition), new THREE.VectorKeyframeTrack('Body.scale', times, tracks.bodyScale),
      new THREE.QuaternionKeyframeTrack('Body.quaternion', times, tracks.bodyRotation), new THREE.QuaternionKeyframeTrack('Head.quaternion', times, tracks.headRotation),
      new THREE.VectorKeyframeTrack('Eyes.scale', times, tracks.eyeScale), new THREE.VectorKeyframeTrack('HappyEyes.scale', times, tracks.happyScale),
      new THREE.VectorKeyframeTrack('Smile.scale', times, tracks.smileScale), new THREE.VectorKeyframeTrack('Joy.scale', times, tracks.joyScale),
      new THREE.QuaternionKeyframeTrack('ArmL.quaternion', times, tracks.armL), new THREE.QuaternionKeyframeTrack('ArmR.quaternion', times, tracks.armR),
      new THREE.VectorKeyframeTrack('ArmL.position', times, tracks.armPositionL), new THREE.VectorKeyframeTrack('ArmR.position', times, tracks.armPositionR),
      new THREE.QuaternionKeyframeTrack(`${secondary.name}.quaternion`, times, tracks.secondaryRotation),
    ]);
  }
  return [
    clip('idle', 4, (t, p) => {
      const wave = Math.sin(p * Math.PI * 2);
      const look = Math.sin(p * Math.PI * 2) * Math.sin(p * Math.PI) ** 2;
      return { y: 0.025 + wave * 0.025, sy: 1 + wave * 0.025, sx: 1 - wave * 0.012, rz: wave * 0.035, headY: look * 0.15, headZ: wave * 0.055, secondary: Math.sin(p * Math.PI * 4) * 0.12, arm: wave * 0.08 };
    }),
    clip('react', 1.6, (t, p) => {
      const envelope = Math.sin(p * Math.PI);
      const bounce = Math.sin(p * Math.PI * 4) * (1 - p);
      return { y: Math.max(0, bounce) * 0.22, sx: 1 + bounce * 0.09, sy: 1 - bounce * 0.12, headZ: Math.sin(p * Math.PI * 2) * 0.14, headY: envelope * -0.1, arm: -envelope * 0.9, secondary: Math.sin(p * Math.PI * 6) * envelope * 0.3, happy: p > 0.12 && p < 0.82 };
    }),
    clip('celebrate', 2.6, (t, p) => {
      const happy = Math.sin(p * Math.PI); const wave = Math.sin(p * Math.PI * 6);
      return { y: Math.abs(wave) * happy * (species === 'bunny' ? 0.44 : 0.28), sx: 1 + wave * 0.07 * happy, sy: 1 - wave * 0.09 * happy, rz: wave * happy * 0.07, headZ: -wave * 0.09 * happy, arm: (species === 'panda' ? 1 : -1) * happy * 1.2, armLift: species === 'panda' ? happy * 0.16 : 0, armForward: species === 'panda' ? happy * 0.61 : 0, clap: species === 'panda' ? happy * (0.49 + 0.06 * Math.sin(p * Math.PI * 12)) : 0, secondary: Math.sin(p * Math.PI * 10) * happy * 0.42, happy: p > 0.06 && p < 0.92 };
    }),
    clip('rest', 6, (t, p) => ({ y: -0.04, sy: 0.96 + Math.sin(p * Math.PI * 4) * 0.015, sx: 1.025, headZ: 0.12, headX: 0.08, secondary: Math.sin(p * Math.PI * 2) * 0.05 })),
    clip('evolve', 3, (t, p) => ({ y: Math.sin(p * Math.PI) * 0.25, ry: smoothstep(0.1, 0.9, p) * Math.PI * 2, sx: 1 + Math.sin(p * Math.PI * 4) * (1 - p) * 0.06, sy: 1 - Math.sin(p * Math.PI * 4) * (1 - p) * 0.08, arm: -Math.sin(p * Math.PI) * 1.1, secondary: Math.sin(p * Math.PI * 8) * Math.sin(p * Math.PI) * 0.24, happy: p > 0.65 && p < 0.94 })),
  ];
}

const smoothstep = (a, b, value) => THREE.MathUtils.smoothstep(value, a, b);
