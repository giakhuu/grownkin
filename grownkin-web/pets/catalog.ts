export type PetTheme = 'green' | 'lavender' | 'peach' | 'mono';
export type PetStage = 1 | 2 | 3 | 4;
export type PetMotion = 'idle' | 'react' | 'celebrate' | 'rest' | 'evolve';

export const PETS = {
  green: { species: 'sprout', label: 'Forest', name: 'Clover', kind: 'A little plant companion', color: '#719476', description: 'A round little seed of possibility. Soft leaves, a softer heart.' },
  lavender: { species: 'bunny', label: 'Lavender', name: 'Mallow', kind: 'A cloud-soft bunny', color: '#b299c8', description: 'Floppy ears, tiny hops, and a lovely way of making small wins feel big.' },
  peach: { species: 'fox', label: 'Peach', name: 'Peaches', kind: 'A peachy little fox', color: '#dda685', description: 'A very round optimist, with a tail made for happy little wiggles.' },
  mono: { species: 'panda', label: 'Black & white', name: 'Bao', kind: 'A pocket-sized panda', color: '#68666a', description: 'A gentle little friend who believes there is always room for a rest.' },
} as const;

export const THEMES = Object.keys(PETS) as PetTheme[];
export const STAGES = [1, 2, 3, 4] as const;
export const STAGE_LABELS = ['Little seed', 'Finding your feet', 'Growing together', 'In full bloom'] as const;
export const DEMO_THRESHOLDS = [0, 350, 1000, 2500] as const;

export type PetViewState = {
  theme: PetTheme;
  name: string;
  stage: PetStage;
  xp: number;
  stageStartXp: number;
  nextStageXp: number | null;
};

export type PetEvent = {
  id: string;
  type: 'task-completed' | 'stage-changed';
} | { id: string; type: 'preview'; motion: PetMotion };

export function petAsset(theme: PetTheme, stage: PetStage, extension: 'glb' | 'png' = 'glb') {
  return `/pets/${PETS[theme].species}-${stage}.${extension}`;
}
