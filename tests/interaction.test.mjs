import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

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
      if (Object.hasOwn(imports, specifier)) {
        return imports[specifier];
      }

      throw new Error(
        `Unexpected import in ${path}: ${specifier}`,
      );
    };

    new Function(
      'exports',
      'require',
      'module',
      output,
    )(loaded.exports, require, loaded);

    return loaded.exports;
  });
}

const configPromise = loadTypeScriptModule(
  'app/config/api.config.ts',
);

const filtersPromise = configPromise.then(config =>
  loadTypeScriptModule(
    'app/helpers/search-filters.ts',
    {
      '@/config/api.config': config,
    },
  ),
);

const validationPromise = loadTypeScriptModule(
  'app/components/Filters/Filters.utils.ts',
);

const defaultFilters = {
  city: '',
  propertyTypes: [],
  rooms: [],
  minPrice: '',
  maxPrice: '',
  minArea: '',
  maxArea: '',
  wishes: '',
};

function serialize(value) {
  return JSON.parse(JSON.stringify(value));
}

test('initial results request contains only pagination', async () => {
  const { toListingResultsRequest } =
    await filtersPromise;

  const request = serialize(
    toListingResultsRequest(defaultFilters),
  );

  assert.deepEqual(request, {
    page: 1,
    pageSize: 20,
  });
});

test('initial recommendations request is empty', async () => {
  const { toListingRecommendationsRequest } =
    await filtersPromise;

  const request = serialize(
    toListingRecommendationsRequest(defaultFilters),
  );

  assert.deepEqual(request, {});
});

test('city and strategy are trimmed', async () => {
  const { toListingRecommendationsRequest } =
    await filtersPromise;

  const request = serialize(
    toListingRecommendationsRequest({
      ...defaultFilters,
      city: '  חולון  ',
      wishes: '  חניה ומעלית  ',
    }),
  );

  assert.deepEqual(request, {
    city: 'חולון',
    strategy: 'חניה ומעלית',
  });
});

test('property types are unique and sorted', async () => {
  const { toSearchFilters } = await filtersPromise;

  const propertyTypes = [
    'פנטהאוז',
    'דירה',
    'דירה',
  ];

  const request = toSearchFilters({
    ...defaultFilters,
    propertyTypes,
  });

  assert.deepEqual(
    request.propertyTypes,
    ['דירה', 'פנטהאוז'].sort(),
  );

  assert.deepEqual(propertyTypes, [
    'פנטהאוז',
    'דירה',
    'דירה',
  ]);
});

test('rooms preserve exact values and support 6+', async () => {
  const { toSearchFilters } = await filtersPromise;

  const request = serialize(
    toSearchFilters({
      ...defaultFilters,
      rooms: ['6+', '3.5', '2', '3.5'],
    }),
  );

  assert.deepEqual(request, {
    rooms: [2, 3.5],
    roomsAtLeast: 6,
  });
});

test('6+ alone does not produce an empty rooms array', async () => {
  const { toSearchFilters } = await filtersPromise;

  const request = serialize(
    toSearchFilters({
      ...defaultFilters,
      rooms: ['6+'],
    }),
  );

  assert.deepEqual(request, {
    roomsAtLeast: 6,
  });
});

test('numeric filters are converted to API numbers', async () => {
  const { toSearchFilters } = await filtersPromise;

  const request = serialize(
    toSearchFilters({
      ...defaultFilters,
      minPrice: '1500000',
      maxPrice: '2500000',
      minArea: '55.5',
      maxArea: '100',
    }),
  );

  assert.deepEqual(request, {
    minPriceNis: 1500000,
    maxPriceNis: 2500000,
    minSizeSqm: 55.5,
    maxSizeSqm: 100,
  });
});

test('wishes do not change the results request', async () => {
  const { toListingResultsRequest } =
    await filtersPromise;

  const base = toListingResultsRequest(
    defaultFilters,
  );

  const withWishes = toListingResultsRequest({
    ...defaultFilters,
    wishes: 'חניה',
  });

  assert.deepEqual(base, withWishes);
  assert.equal(Object.hasOwn(withWishes, 'strategy'), false);
});

test('wishes change the recommendations request', async () => {
  const { toListingRecommendationsRequest } =
    await filtersPromise;

  const base = serialize(
    toListingRecommendationsRequest(defaultFilters),
  );

  const withWishes = serialize(
    toListingRecommendationsRequest({
      ...defaultFilters,
      wishes: 'חניה',
    }),
  );

  assert.notDeepEqual(base, withWishes);

  assert.equal(withWishes.strategy, 'חניה');
});

test('recommendations do not contain pagination', async () => {
  const { toListingRecommendationsRequest } =
    await filtersPromise;

  const request =
    toListingRecommendationsRequest(defaultFilters);

  assert.equal(Object.hasOwn(request, 'page'), false);
  assert.equal(Object.hasOwn(request, 'pageSize'), false);
});

test('results pagination preserves hard filters', async () => {
  const { toListingResultsRequest } =
    await filtersPromise;

  const filters = {
    ...defaultFilters,
    city: 'חולון',
    rooms: ['3', '4'],
  };

  const first = toListingResultsRequest(
    filters,
    1,
    20,
  );

  const second = toListingResultsRequest(
    filters,
    2,
    20,
  );

  assert.deepEqual(second, {
    ...first,
    page: 2,
  });
});

test('equivalent filters produce identical requests', async () => {
  const { toListingResultsRequest } =
    await filtersPromise;

  const first = toListingResultsRequest({
    ...defaultFilters,
    city: ' חולון ',
    rooms: ['4', '3', '3'],
    propertyTypes: ['פנטהאוז', 'דירה'],
  });

  const second = toListingResultsRequest({
    ...defaultFilters,
    city: 'חולון',
    rooms: ['3', '4'],
    propertyTypes: ['דירה', 'פנטהאוז'],
  });

  assert.deepEqual(first, second);
});

test('empty filters are valid', async () => {
  const { validateFilters } =
    await validationPromise;

  assert.equal(
    validateFilters(defaultFilters),
    '',
  );
});

test('valid price and area ranges are accepted', async () => {
  const { validateFilters } =
    await validationPromise;

  assert.equal(
    validateFilters({
      ...defaultFilters,
      minPrice: '1000000',
      maxPrice: '2500000',
      minArea: '50',
      maxArea: '100',
    }),
    '',
  );
});

test('invalid ranges are rejected without changing input', async () => {
  const { validateFilters } =
    await validationPromise;

  for (const patch of [
    { minPrice: '2000000', maxPrice: '1000000' },
    { minPrice: '1e' },
    { maxPrice: '0' },
    { minArea: '1e' },
    { maxArea: '0' },
    { minArea: '60', maxArea: '50' },
  ]) {
    const filters = {
      ...defaultFilters,
      ...patch,
    };

    const before = structuredClone(filters);

    assert.ok(
      validateFilters(filters),
      JSON.stringify(patch),
    );

    assert.deepEqual(filters, before);
  }
});