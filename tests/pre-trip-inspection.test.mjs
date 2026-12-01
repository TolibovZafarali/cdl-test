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

test('rehearsal keeps the pressure examples and repeated lines printed on the English sheet', () => {
  const brakes = INSPECTION_SECTIONS.find(section => section.id === 'air-brake-system');
  const items = Object.fromEntries(brakes.items.map(item => [item.id, item]));
  assert.match(items['governor-cut-out'].en, /120-140 PSI\nTRUCK SNEEZES 130 \(135,140,145/);
  assert.match(items['low-air-warning'].en, /BEFORE 60 PSI[\s\S]+60 \(55,50,45/);
  assert.match(items['protection-valves'].en, /BETWEEN 40 AND 20 PSI[\s\S]+30 \(25,20,15/);
  assert.equal(items['applied-leakage'].en.match(/AIR PRESSURE DROPS NO MORE THAN 4 PSI/g).length, 2);
  assert.match(items['low-air-warning'].pron, /ЭТ 60 \(55,50,45/);
});

test('each speaking card has a Cyrillic reading without untranslated Latin labels', () => {
  for (const item of INSPECTION_SECTIONS.flatMap(section => section.items)) {
    assert.doesNotMatch(item.pron, /[a-z]/i, item.id);
  }
});
