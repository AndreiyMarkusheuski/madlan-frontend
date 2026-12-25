import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('interface provides one list, expandable wishes and reasons, without comparison controls', async () => {
  const ui = (await Promise.all(['Recommendations/Recommendations', 'Filters/Filters', 'Results/Results'].map(name => readFile(`app/components/${name}.tsx`, 'utf8')))).join(' ');
  for (const label of ['נתוני הדגמה', 'חיפוש נכסים', 'רצונות נוספים', 'למה ההמלצה?', 'עמודי תוצאות']) assert.ok(ui.includes(label), label);
  assert.doesNotMatch(ui, /השוואה|תרחיש חיפוש/);
  assert.match(ui, /<details/);
});

test('ordinary listings have compact styling and an expandable details disclosure', async () => {
  const ui = await readFile('app/components/Results/Results.tsx', 'utf8');
  assert.match(ui, /results__card--compact/);
  assert.match(ui, /פרטי הנכס/);
});


test('room controls are disclosed and price input retains invalid text for validation', async () => {
  const filters = await readFile('app/components/Filters/Filters.tsx', 'utf8');
  const rooms = await readFile('app/components/RoomsFilter/RoomsFilter.tsx', 'utf8');
  const input = await readFile('app/components/Input/Input.tsx', 'utf8');
  assert.match(filters, /<RoomsFilter/);
  assert.match(rooms, /<button/);
  assert.doesNotMatch(filters, /type="number"/);
  assert.match(filters, /inputMode="numeric"/);
  assert.match(input, /value=\{value\}/);
});
