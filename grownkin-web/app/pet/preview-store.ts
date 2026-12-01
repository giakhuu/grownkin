'use client';

import { PETS, THEMES, type PetTheme } from '../../pets/catalog';
import { DEMO_STORAGE_KEY, restoreDemoProgress, type DemoProgress } from '../../pets/progression';

export type PreviewSettings = {
  theme: PetTheme;
  name: string;
  mode: 'light' | 'dark' | 'system';
  reducedMotion: boolean;
  progress: DemoProgress;
};

const SETTINGS_KEY = 'grownkin.pet-appearance.v1';
export const INITIAL_SETTINGS: PreviewSettings = { theme: 'green', name: PETS.green.name, mode: 'light', reducedMotion: false, progress: { baseXp: 300, completed: [] } };
let snapshot: PreviewSettings | undefined;
const listeners = new Set<() => void>();

export function getPreviewSnapshot() {
  if (snapshot) return snapshot;
  let settings: Record<string, unknown> = {};
  let progress: unknown;
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}');
    if (value && typeof value === 'object') settings = value as Record<string, unknown>;
    progress = JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) ?? 'null');
  } catch { /* Keep the preview usable when storage is unavailable. */ }
  snapshot = {
    theme: THEMES.includes(settings.theme as PetTheme) ? settings.theme as PetTheme : 'green',
    name: typeof settings.name === 'string' && settings.name.trim() ? settings.name.trim().slice(0, 24) : INITIAL_SETTINGS.name,
    mode: settings.mode === 'dark' || settings.mode === 'system' ? settings.mode : 'light',
    reducedMotion: settings.reducedMotion === true,
    progress: restoreDemoProgress(progress),
  };
  return snapshot;
}

export const getServerPreviewSnapshot = () => INITIAL_SETTINGS;

export function subscribePreview(listener: () => void) {
  listeners.add(listener);
  const storage = (event: StorageEvent) => {
    if (event.key === null || event.key === SETTINGS_KEY || event.key === DEMO_STORAGE_KEY) { snapshot = undefined; listener(); }
  };
  window.addEventListener('storage', storage);
  return () => { listeners.delete(listener); window.removeEventListener('storage', storage); };
}

export function updatePreview(update: Partial<PreviewSettings>) {
  snapshot = { ...getPreviewSnapshot(), ...update };
  try {
    const { progress, ...appearance } = snapshot;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(appearance));
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(progress));
  } catch { /* Changes remain available for this session. */ }
  for (const listener of listeners) listener();
}
