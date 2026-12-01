import type { PetMotion } from './catalog.ts';

const PRIORITY: Record<PetMotion, number> = { idle: 0, rest: 0, react: 1, celebrate: 2, evolve: 3 };

export function mayInterrupt(current: PetMotion, next: PetMotion, busy: boolean) {
  return !busy || PRIORITY[next] > PRIORITY[current];
}

export function consumeEvent(seen: Set<string>, id: string) {
  if (seen.has(id)) return false;
  seen.add(id);
  return true;
}
