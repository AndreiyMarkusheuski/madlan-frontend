import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('interface provides one list, expandable wishes and reasons, without comparison or form', async () => {
  const ui = (await Promise.all(['Recommendations', 'Filters', 'Results'].map(name => readFile(`app/components/${name}.tsx`, 'utf8')))).join(' ');
  for (const label of ['נתוני הדגמה', 'חיפוש נכסים', 'רצונות נוספים', 'למה ההמלצה?', 'עמודי תוצאות']) assert.ok(ui.includes(label), label);
  assert.doesNotMatch(ui, /<form|השוואה|תרחיש חיפוש/);
  assert.match(ui, /<details/);
});

test('ordinary listings have compact styling and an expandable details disclosure', async () => {
  const ui = await readFile('app/components/Results.tsx', 'utf8');
  assert.match(ui, /styles\.compact/);
  assert.match(ui, /פרטי הנכס/);
});


test('room controls are disclosed and price input retains invalid text for validation', async () => {
  const filters = await readFile('app/components/Filters.tsx', 'utf8');
  const input = await readFile('app/components/Input.tsx', 'utf8');
  assert.match(filters, /<details className=\{styles\.roomDisclosure\}>/);
  assert.match(filters, /<summary>חדרים/);
  assert.doesNotMatch(filters, /type="number"/);
  assert.match(input, /inputMode/);
});
