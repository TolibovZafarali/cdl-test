import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgress } from '../pti-progress.js';

const sections = [
  { items: [{ id: 'start' }] },
  { items: [{ id: 'rim', priorId: 'wheel' }, { id: 'tire', priorId: 'wheel' }] },
];

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key),
  };
}

test('split checkpoints inherit practiced records and can be rated independently', () => {
  const storage = memoryStorage();
  storage.setItem('cdl-pti-practiced-v1/start', 'true');
  storage.setItem('cdl-pti-practiced-v1/wheel', 'true');
  const study = createProgress(sections, storage);
  for (const id of ['start', 'rim', 'tire']) assert.equal(study.get(id), 'known');
  study.set('rim', 'again');
  study.set('start', 'new');
  study.setPosition('tire');
  const restored = createProgress(sections, storage);
  assert.equal(restored.get('start'), 'new');
  assert.equal(restored.get('rim'), 'again');
  assert.equal(restored.get('tire'), 'known');
  assert.equal(restored.getPosition(), 'tire');
  assert.equal(restored.saveFailed, false);
});

test('tabs see independent changes, saved position, and resets including legacy records', () => {
  const storage = memoryStorage();
  storage.setItem('cdl-pti-practiced-v1/wheel', 'true');
  storage.setItem('cdl-permit-sentinel', 'keep');
  const a = createProgress(sections, storage);
  const b = createProgress(sections, storage);
  assert.equal(b.getPosition(), 'start');
  a.set('rim', 'again');
  b.set('tire', 'known');
  b.setPosition('tire');
  assert.equal(b.get('rim'), 'again');
  assert.equal(a.get('tire'), 'known');
  assert.equal(a.getPosition(), 'tire');
  b.reset();
  for (const study of [a, b, createProgress(sections, storage)]) {
    for (const id of ['start', 'rim', 'tire']) assert.equal(study.get(id), 'new');
    assert.equal(study.getPosition(), 'start');
  }
  assert.equal(storage.getItem('cdl-pti-practiced-v1/wheel'), null);
  assert.equal(storage.getItem('cdl-permit-sentinel'), 'keep');
});

test('invalid IDs, stale positions, and corrupted records do not disturb valid data', () => {
  const storage = memoryStorage();
  storage.setItem('cdl-pti-study-v2/position', 'retired');
  storage.setItem('cdl-pti-study-v2/status/start', 'wrong');
  storage.setItem('cdl-pti-practiced-v1/start', 'broken');
  const study = createProgress(sections, storage);
  assert.equal(study.get('start'), 'new');
  assert.equal(study.getPosition(), 'start');
  study.set('rim', 'again');
  study.set('rim', 'invalid');
  study.set('retired', 'again');
  study.setPosition('rim');
  study.setPosition('retired');
  assert.equal(study.get('rim'), 'again');
  assert.equal(study.get('retired'), 'new');
  assert.equal(study.getPosition(), 'rim');
  assert.equal(storage.getItem('cdl-pti-study-v2/status/retired'), null);
});

test('study and reset work in memory when browser storage is unavailable', () => {
  const denied = () => { throw new Error('Storage disabled'); };
  for (const storage of [null, { getItem: denied, setItem: denied, removeItem: denied }]) {
    const study = createProgress(sections, storage);
    assert.equal(study.get('rim'), 'new');
    study.set('rim', 'known');
    study.setPosition('rim');
    assert.equal(study.get('rim'), 'known');
    assert.equal(study.getPosition(), 'rim');
    assert.equal(study.saveFailed, true);
    study.reset();
    assert.equal(study.get('rim'), 'new');
    assert.equal(study.getPosition(), 'start');
  }
});

test('a failed write retains the local rating while other records still sync and later writes recover', () => {
  const storage = memoryStorage();
  let writable = true;
  const restricted = {
    ...storage,
    setItem(key, value) {
      if (!writable) throw new Error('Quota exceeded');
      storage.setItem(key, value);
    },
  };
  const a = createProgress(sections, restricted);
  const b = createProgress(sections, storage);
  a.set('rim', 'again');
  writable = false;
  a.set('rim', 'known');
  b.set('tire', 'again');
  assert.equal(a.get('rim'), 'known');
  assert.equal(b.get('rim'), 'again');
  assert.equal(a.get('tire'), 'again');
  assert.equal(a.saveFailed, true);
  writable = true;
  a.set('rim', 'known');
  assert.equal(b.get('rim'), 'known');
  assert.equal(a.saveFailed, false);
});
