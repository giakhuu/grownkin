import test from 'node:test';
import assert from 'node:assert/strict';
import { completeDemoTask, demoViewState, demoXp, progressPercent, restoreDemoProgress, stageForDemoXp } from '../progression.ts';
import { consumeEvent, mayInterrupt } from '../animation.ts';

test('demo milestones include the exact boundary and handle invalid XP', () => {
  for (const [xp, stage] of [[0, 1], [349, 1], [350, 2], [999, 2], [1000, 3], [2499, 3], [2500, 4], [10000, 4], [-1, 1], [NaN, 1], [Infinity, 1]]) assert.equal(stageForDemoXp(xp), stage);
});

test('one demo task awards once, including repeated requests', () => {
  const initial = { baseXp: 300, completed: [] };
  const first = completeDemoTask(initial, 'read');
  assert.equal(demoXp(first), 350);
  assert.equal(completeDemoTask(first, 'read'), first);
  assert.equal(completeDemoTask(first, 'unknown'), first);
  assert.deepEqual(initial, { baseXp: 300, completed: [] });
});

test('restored progress validates input and deduplicates completion records', () => {
  assert.deepEqual(restoreDemoProgress({ baseXp: Infinity, completed: ['read', 'read', 'bad', 1] }), { baseXp: 300, completed: ['read'] });
  assert.deepEqual(restoreDemoProgress(null), { baseXp: 300, completed: [] });
  assert.deepEqual(restoreDemoProgress({ baseXp: -20, completed: {} }), { baseXp: 300, completed: [] });
  assert.deepEqual(restoreDemoProgress({ baseXp: 2500, completed: ['walk'] }), { baseXp: 2500, completed: ['walk'] });
});

test('theme switches keep progress and the final stage has no next threshold', () => {
  const progress = { baseXp: 1000, completed: ['read'] };
  for (const theme of ['green', 'lavender', 'peach', 'mono']) {
    const view = demoViewState(theme, 'My friend', progress);
    assert.equal(view.stage, 3); assert.equal(view.xp, 1050); assert.equal(view.name, 'My friend');
    assert.equal(progressPercent(view), 50 / 1500 * 100);
  }
  const complete = demoViewState('green', 'Clover', { baseXp: 2500, completed: [] });
  assert.equal(complete.nextStageXp, null); assert.equal(progressPercent(complete), 100);
  assert.equal(progressPercent({ ...complete, stage: 2, xp: 700, stageStartXp: 500, nextStageXp: 1500 }), 20);
});

test('large confirmed progress changes select the final stage directly', () => {
  assert.equal(demoViewState('green', 'Clover', { baseXp: 100, completed: [] }).stage, 1);
  assert.equal(demoViewState('green', 'Clover', { baseXp: 3000, completed: [] }).stage, 4);
});

test('evolution wins over celebration and repeated taps cannot stack', () => {
  assert.equal(mayInterrupt('react', 'react', true), false);
  assert.equal(mayInterrupt('celebrate', 'react', true), false);
  assert.equal(mayInterrupt('evolve', 'celebrate', true), false);
  assert.equal(mayInterrupt('celebrate', 'evolve', true), true);
  assert.equal(mayInterrupt('rest', 'react', false), true);
  const seen = new Set();
  assert.equal(consumeEvent(seen, 'confirmed-1'), true);
  assert.equal(consumeEvent(seen, 'confirmed-1'), false);
  assert.equal(consumeEvent(seen, 'confirmed-2'), true);
});
