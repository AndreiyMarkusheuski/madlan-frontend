import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import ts from 'typescript';

const helperPromise = readFile(
  'app/helpers/market-comparison.ts',
  'utf8',
).then(source => {
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  const loaded = { exports: {} };

  new Function(
    'exports',
    'module',
    output,
  )(loaded.exports, loaded);

  return loaded.exports;
});

for (const level of ['neighborhood', 'city']) {
  for (const roomsTolerance of [0.5, 1]) {
    test(`${level} comparison with tolerance ${roomsTolerance}`, async () => {
      const {
        getComparisonScope,
        getComparisonTitle,
        getComparisonToleranceLabel,
        getComparisonLimitations,
      } = await helperPromise;

      const comparison = {
        level,
        roomsTolerance,
      };

      const expectedScope =
        level === 'city'
          ? 'בעיר'
          : 'בשכונה';

      assert.equal(
        getComparisonScope(comparison),
        expectedScope,
      );

      assert.ok(
        getComparisonTitle(comparison)
          .includes(expectedScope),
      );

      assert.ok(
        getComparisonToleranceLabel(comparison)
          .includes(`±${roomsTolerance}`),
      );

      const expectedLimitations =
        Number(level === 'city') +
        Number(roomsTolerance === 1);

      assert.equal(
        getComparisonLimitations(comparison).length,
        expectedLimitations,
      );
    });
  }
}

test('unavailable comparison does not imply neighborhood data', async () => {
  const {
    getComparisonScope,
    getComparisonTitle,
    getComparisonToleranceLabel,
    getComparisonLimitations,
  } = await helperPromise;

  const comparison = {
    level: 'unavailable',
    roomsTolerance: null,
  };

  assert.equal(getComparisonScope(comparison), '');

  assert.equal(
    getComparisonTitle(comparison),
    'השוואה לעסקאות היסטוריות',
  );

  assert.equal(
    getComparisonToleranceLabel(comparison),
    null,
  );

  assert.deepEqual(
    getComparisonLimitations(comparison),
    [],
  );
});

test('unavailable comparison reasons have explicit labels', async () => {
  const {
    getComparisonUnavailableLabel,
  } = await helperPromise;

  assert.equal(
    getComparisonUnavailableLabel({
      unavailableReason: 'missing_listing_data',
    }),
    'חסרים נתונים על הנכס',
  );

  assert.equal(
    getComparisonUnavailableLabel({
      unavailableReason: 'insufficient_deals',
    }),
    'אין מספיק עסקאות להשוואה',
  );
});