import { DEMO_THRESHOLDS, type PetStage, type PetTheme, type PetViewState } from './catalog.ts';

export const DEMO_STORAGE_KEY = 'grownkin.pet-preview.v1';
export const DEMO_TASKS = [
  { id: 'read', title: 'Read a few pages', category: 'Knowledge', xp: 50 },
  { id: 'walk', title: 'Take a little walk', category: 'Vitality', xp: 75 },
  { id: 'make', title: 'Make something you care about', category: 'Creativity', xp: 150 },
] as const;

export type DemoProgress = { baseXp: number; completed: string[] };

export function stageForDemoXp(xp: number): PetStage {
  if (!Number.isFinite(xp) || xp < 0) return 1;
  if (xp >= DEMO_THRESHOLDS[3]) return 4;
  if (xp >= DEMO_THRESHOLDS[2]) return 3;
  if (xp >= DEMO_THRESHOLDS[1]) return 2;
  return 1;
}

export function demoXp(progress: DemoProgress) {
  return progress.baseXp + DEMO_TASKS.reduce((total, task) => total + (progress.completed.includes(task.id) ? task.xp : 0), 0);
}

export function completeDemoTask(progress: DemoProgress, taskId: string): DemoProgress {
  if (!DEMO_TASKS.some(task => task.id === taskId) || progress.completed.includes(taskId)) return progress;
  return { ...progress, completed: [...progress.completed, taskId] };
}

export function restoreDemoProgress(value: unknown): DemoProgress {
  if (!value || typeof value !== 'object') return { baseXp: 300, completed: [] };
  const record = value as Record<string, unknown>;
  const baseXp = typeof record.baseXp === 'number' && Number.isFinite(record.baseXp) && record.baseXp >= 0 && record.baseXp <= 100_000 ? record.baseXp : 300;
  const completed = Array.isArray(record.completed)
    ? [...new Set(record.completed.filter((id): id is string => typeof id === 'string' && DEMO_TASKS.some(task => task.id === id)))]
    : [];
  return { baseXp, completed };
}

export function demoViewState(theme: PetTheme, name: string, progress: DemoProgress): PetViewState {
  const xp = demoXp(progress);
  const stage = stageForDemoXp(xp);
  return { theme, name, xp, stage, stageStartXp: DEMO_THRESHOLDS[stage - 1], nextStageXp: stage === 4 ? null : DEMO_THRESHOLDS[stage] };
}

export function progressPercent(state: PetViewState) {
  if (state.nextStageXp === null) return 100;
  const start = state.stageStartXp;
  const span = state.nextStageXp - start;
  return span <= 0 ? 100 : Math.max(0, Math.min(100, (state.xp - start) / span * 100));
}
