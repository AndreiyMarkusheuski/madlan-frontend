import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

import { fixtures } from '../app/components/demo-fixtures.mjs';

function loadTypeScriptModule(path, imports = {}) {
  return readFile(path, 'utf8').then(source => {
    const output = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText;
    const loaded = { exports: {} };
    const require = specifier => {
      if (Object.hasOwn(imports, specifier)) return imports[specifier];
      throw new Error(`Unexpected import in ${path}: ${specifier}`);
    };
    new Function('exports', 'require', 'module', output)(loaded.exports, require, loaded);
    return loaded.exports;
  });
}

const servicePromise = loadTypeScriptModule('app/services/listings.service.ts', {
  '@/mocks/listings.mock': { MOCK_LISTINGS: fixtures },
});
const validationPromise = loadTypeScriptModule('app/components/Filters/Filters.utils.ts');

const defaultFilters = {
  city: 'חולון',
  type: 'דירה',
  wishes: '',
  rooms: ['2', '2.5', '3'],
  roomsSeparate: false,
  minPrice: '',
  maxPrice: '2500000',
  minArea: '',
  maxArea: '',
};

test('response pages preserve recommendation order and return unique listings', async () => {
  const { getListings } = await servicePromise;
  const [first, second] = await Promise.all([
    getListings(defaultFilters),
    getListings(defaultFilters, 2),
  ]);
  assert.equal(first.total, 12);
  assert.deepEqual(first.items.slice(0, 3).map(item => item.recommendation?.rank), [1, 2, 3]);
  assert.equal(second.items.length, 2);
  assert.equal(new Set([...first.items, ...second.items].map(item => item.id)).size, 12);
  assert.ok(second.items.every(item => item.recommendation === null));
});

test('wishes do not change fixture filtering; a city change can return no listings', async () => {
  const { getListings } = await servicePromise;
  const [base, withWishes, otherCity] = await Promise.all([
    getListings(defaultFilters),
    getListings({ ...defaultFilters, wishes: 'חניה' }),
    getListings({ ...defaultFilters, city: 'עיר אחרת' }),
  ]);
  assert.deepEqual(withWishes.items.map(item => item.id), base.items.map(item => item.id));
  assert.equal(otherCity.total, 0);
});

test('room, price and area filters use exact rooms and inclusive bounds', async () => {
  const { getListings } = await servicePromise;
  const [rooms, price, area] = await Promise.all([
    getListings({ ...defaultFilters, rooms: ['2.5'] }),
    getListings({ ...defaultFilters, minPrice: '1775000', maxPrice: '1875000' }),
    getListings({ ...defaultFilters, minArea: '56', maxArea: '58' }),
  ]);
  assert.ok(rooms.items.length > 0);
  assert.ok(rooms.items.every(item => item.rooms === 2.5));
  assert.deepEqual(price.items.map(item => item.id), ['TEST-002', 'TEST-003', 'TEST-004']);
  assert.deepEqual(area.items.map(item => item.id), ['TEST-002', 'TEST-003', 'TEST-004']);
});

test('filter validation rejects invalid price and area bounds without changing input', async () => {
  const { validateFilters } = await validationPromise;
  assert.equal(validateFilters(defaultFilters), '');
  for (const patch of [
    { minPrice: '2000000', maxPrice: '1000000' },
    { minPrice: '1e' },
    { maxPrice: '0' },
    { minArea: '1e' },
    { maxArea: '0' },
    { minArea: '60', maxArea: '50' },
  ]) {
    const filters = { ...defaultFilters, ...patch };
    const before = { ...filters };
    assert.ok(validateFilters(filters), JSON.stringify(patch));
    assert.deepEqual(filters, before);
  }
});
