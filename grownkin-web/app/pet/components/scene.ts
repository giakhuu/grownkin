import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mayInterrupt } from '../../../pets/animation';
import { petAsset, type PetMotion, type PetStage, type PetTheme } from '../../../pets/catalog';

type SceneOptions = {
  theme: PetTheme;
  stage: PetStage;
  still: boolean;
  onReady: () => void;
  onError: () => void;
  onMotion: (motion: PetMotion) => void;
};

function disposeModel(model: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  const bitmaps = new Set<ImageBitmap>();
  const skeletons = new Set<THREE.Skeleton>();
  model.traverse(object => {
    if (!(object instanceof THREE.Mesh)) return;
    geometries.add(object.geometry);
    if (object instanceof THREE.SkinnedMesh) skeletons.add(object.skeleton);
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      materials.add(material);
      for (const value of Object.values(material)) {
        if (!(value instanceof THREE.Texture)) continue;
        textures.add(value);
        if (typeof ImageBitmap !== 'undefined' && value.image instanceof ImageBitmap) bitmaps.add(value.image);
      }
    }
  });
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) material.dispose();
  for (const texture of textures) texture.dispose();
  for (const bitmap of bitmaps) bitmap.close();
  for (const skeleton of skeletons) skeleton.dispose();
}

export function createPetScene(canvas: HTMLCanvasElement, options: SceneOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: options.still });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 30);
  camera.position.set(1.05, 2.2, 8);
  camera.lookAt(0, 1.44, 0);
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.4;
  room.dispose(); pmrem.dispose();
  scene.add(new THREE.HemisphereLight('#fff5e6', '#a4aa9b', 0.75));
  const key = new THREE.DirectionalLight('#fff4e6', 2); key.position.set(-3, 5, 5); scene.add(key);
  const fill = new THREE.DirectionalLight('#e6e9ff', 0.55); fill.position.set(4, 3, -2); scene.add(fill);

  const shadowCanvas = document.createElement('canvas'); shadowCanvas.width = 128; shadowCanvas.height = 128;
  const context = shadowCanvas.getContext('2d')!;
  const gradient = context.createRadialGradient(64, 64, 3, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(57,51,39,0.22)'); gradient.addColorStop(0.45, 'rgba(57,51,39,0.09)'); gradient.addColorStop(1, 'rgba(57,51,39,0)');
  context.fillStyle = gradient; context.fillRect(0, 0, 128, 128);
  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
  const shadowMaterial = new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
  const shadowGeometry = new THREE.PlaneGeometry(2.8, 2.2);
  const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial); shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.015; scene.add(shadow);

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15_000);
  let disposed = false;
  let visible = !document.hidden;
  const initialBounds = canvas.getBoundingClientRect();
  let inView = initialBounds.bottom > 0 && initialBounds.top < innerHeight && initialBounds.right > 0 && initialBounds.left < innerWidth;
  let frame = 0;
  let previousTime = 0;
  let activeTime = 0;
  let lastInteraction = 0;
  let model: THREE.Group | undefined;
  let mixer: THREE.AnimationMixer | undefined;
  let current: PetMotion = 'idle';
  let busyUntil = 0;
  let actions: Partial<Record<PetMotion, THREE.AnimationAction>> = {};

  function renderOnce() { if (!disposed) renderer.render(scene, camera); }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (width <= 0 || height <= 0 || disposed) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const halfHeight = aspect < 0.85 ? 1.92 : 1.8;
    camera.left = -halfHeight * aspect; camera.right = halfHeight * aspect; camera.top = halfHeight; camera.bottom = -halfHeight;
    camera.updateProjectionMatrix(); renderOnce();
  }

  function play(motion: PetMotion) {
    if (!model || options.still || !visible || !inView) return false;
    if (!mayInterrupt(current, motion, activeTime < busyUntil)) return false;
    const next = actions[motion]; if (!next) return false;
    const previous = actions[current];
    next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1);
    const once = motion !== 'idle';
    next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
    next.clampWhenFinished = once;
    next.play();
    if (previous && previous !== next) next.crossFadeFrom(previous, 0.18, false);
    current = motion; busyUntil = once ? activeTime + next.getClip().duration : 0;
    if (motion !== 'rest') lastInteraction = activeTime;
    canvas.dataset.motion = motion;
    options.onMotion(motion);
    return true;
  }

  function tick(time: number) {
    frame = 0;
    if (disposed || !visible || !inView || options.still || !mixer) return;
    const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
    previousTime = time; activeTime += delta;
    mixer.update(delta);
    if (busyUntil && activeTime >= busyUntil) { busyUntil = 0; play('idle'); }
    if (!busyUntil && current !== 'rest' && activeTime - lastInteraction > 75) play('rest');
    renderOnce();
    frame = requestAnimationFrame(tick);
  }

  function syncVisibility() {
    visible = !document.hidden;
    previousTime = 0;
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    if (!visible || !inView) {
      if (mixer && current !== 'idle') {
        mixer.stopAllAction(); actions.idle?.reset().play(); current = 'idle'; busyUntil = 0;
        canvas.dataset.motion = 'idle'; options.onMotion('idle');
      }
      return;
    }
    if (mixer && !options.still) frame = requestAnimationFrame(tick);
    else renderOnce();
  }

  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas);
  const intersectionObserver = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; syncVisibility(); }); intersectionObserver.observe(canvas);
  document.addEventListener('visibilitychange', syncVisibility);
  const onContextLost = (event: Event) => { event.preventDefault(); if (!disposed) options.onError(); };
  canvas.addEventListener('webglcontextlost', onContextLost);

  async function load() {
    try {
      const response = await fetch(petAsset(options.theme, options.stage), { signal: controller.signal });
      if (!response.ok) throw new Error('Pet asset unavailable');
      const gltf = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '/pets/');
      if (disposed) { disposeModel(gltf.scene); return; }
      model = gltf.scene; scene.add(model);
      mixer = new THREE.AnimationMixer(model);
      for (const clip of gltf.animations) actions[clip.name as PetMotion] = mixer.clipAction(clip);
      actions.idle?.play(); mixer.update(0);
      window.clearTimeout(timeout);
      resize(); renderOnce();
      canvas.dataset.ready = 'true'; canvas.dataset.motion = 'idle';
      options.onReady(); syncVisibility();
    } catch {
      if (!disposed) options.onError();
    }
  }
  void load();

  return {
    play,
    dispose() {
      disposed = true; controller.abort(); window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
      resizeObserver.disconnect(); intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      if (mixer && model) { mixer.stopAllAction(); mixer.uncacheRoot(model); }
      if (model) disposeModel(model);
      actions = {};
      shadowGeometry.dispose(); shadowMaterial.dispose(); shadowTexture.dispose();
      environment.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
