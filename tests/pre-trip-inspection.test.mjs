import test from 'node:test';
import assert from 'node:assert/strict';
import { INSPECTION_SECTIONS } from '../data/pre-trip-inspection.js';
import { QUESTION_MAP, SUBJECT_MAP } from '../data/index.js';

test('each PTI section has a distinct route and each checkpoint has an independent practice record', () => {
  const ids = new Set();
  for (const section of INSPECTION_SECTIONS) {
    assert.ok(section.items.length > 0);
    for (const { id } of [section, ...section.items]) {
      assert.match(id, /^[a-z][a-z0-9-]+$/);
      assert.ok(!ids.has(id), id);
      ids.add(id);
      assert.ok(!Object.hasOwn(QUESTION_MAP, id));
      assert.ok(!Object.hasOwn(SUBJECT_MAP, id));
    }
  }
});

test('both source sheets have English scripts, Cyrillic pronunciations and Uzbek translations', () => {
  assert.deepEqual([...new Set(INSPECTION_SECTIONS.map(section => section.page))], [1, 2]);
  for (const section of INSPECTION_SECTIONS) {
    assert.match(section.titleEn, /[a-z]/i);
    assert.match(section.titleUz, /\p{Script=Cyrillic}/u);
    for (const item of section.items) {
      for (const key of ['en', 'labelEn']) assert.match(item[key], /[a-z]/i, item.id);
      for (const key of ['pron', 'uz', 'labelUz']) assert.match(item[key], /\p{Script=Cyrillic}/u, item.id);
      assert.notEqual(item.pron, item.uz, item.id);
    }
  }
});
