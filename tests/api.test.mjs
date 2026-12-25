import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import ts from 'typescript';

import {
  configureStore,
} from '@reduxjs/toolkit';

import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

async function loadModule(path, imports = {}) {
  const source = await readFile(path, 'utf8');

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
      `Unexpected import: ${specifier}`,
    );
  };

  new Function(
    'exports',
    'require',
    'module',
    output,
  )(loaded.exports, require, loaded);

  return loaded.exports;
}

function resultsResponse(body) {
  return {
    dataType: 'mock_historical',
    searchId: 'test-search',
    matchingCount: 0,
    page: body.page,
    pageSize: body.pageSize,
    listings: [],
  };
}

function recommendationsResponse(status = 'default') {
  return {
    dataType: 'mock_historical',
    searchId: 'test-search',
    matchingCount: 0,
    status,
    recommendations: [],
    wishesApplied: status === 'success',
    notice: status === 'fallback'
      ? 'AI unavailable'
      : null,
  };
}

async function setup(t, respond) {
  const requests = [];

  const { API_CONFIG } = await loadModule(
    'app/config/api.config.ts',
  );

  const config = {
    ...API_CONFIG,
    baseUrl: 'http://localhost/api',
  };

  const { api } = await loadModule(
    'app/services/api.ts',
    {
      '@reduxjs/toolkit/query/react': {
        createApi,

        fetchBaseQuery: options =>
          fetchBaseQuery({
            ...options,

            fetchFn: async request => {
              const body = await request.json();

              const recorded = {
                path: new URL(request.url).pathname,
                method: request.method,
                body,
              };

              requests.push(recorded);

              const response = respond
                ? await respond(recorded)
                : {
                    status: 200,
                    data: recorded.path.endsWith('/results')
                      ? resultsResponse(body)
                      : recommendationsResponse(),
                  };

              return new Response(
                JSON.stringify(response.data),
                {
                  status: response.status,
                  headers: {
                    'Content-Type': 'application/json',
                  },
                },
              );
            },
          }),
      },

      '@/config/api.config': {
        API_CONFIG: config,
      },
    },
  );

  const { listingsApi } = await loadModule(
    'app/services/listings.api.ts',
    {
      './api': { api },

      '@/config/api.config': {
        API_CONFIG: config,
      },
    },
  );

  const store = configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
    },

    middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(api.middleware),
  });

  t.after(() => {
    store.dispatch(api.util.resetApiState());
  });

  const execute = (endpoint, args, options) =>
    store.dispatch(
      listingsApi.endpoints[endpoint].initiate(
        args,
        options,
      ),
    ).unwrap();

  return {
    requests,
    execute,
  };
}

test('results use the dedicated POST endpoint', async t => {
  const { execute, requests } = await setup(t);

  const body = {
    city: 'חולון',
    page: 1,
    pageSize: 20,
  };

  const response = await execute(
    'getListings',
    body,
  );

  assert.deepEqual(requests, [{
    path: '/api/listings/results',
    method: 'POST',
    body,
  }]);

  assert.deepEqual(response, resultsResponse(body));
});

test('recommendations use the dedicated POST endpoint', async t => {
  const { execute, requests } = await setup(t);

  const body = {
    city: 'חולון',
    strategy: 'חניה',
  };

  await execute('getRecommendations', body);

  assert.deepEqual(requests, [{
    path: '/api/listings/recommendations',
    method: 'POST',
    body,
  }]);
});

test('identical results requests reuse cache', async t => {
  const { execute, requests } = await setup(t);

  const body = {
    page: 1,
    pageSize: 20,
  };

  await execute('getListings', body);
  await execute('getListings', { ...body });

  assert.equal(requests.length, 1);
});

test('pagination does not invalidate recommendations', async t => {
  const { execute, requests } = await setup(t);

  const filters = {
    city: 'חולון',
  };

  await execute('getRecommendations', filters);

  await execute('getListings', {
    ...filters,
    page: 1,
    pageSize: 20,
  });

  await execute('getListings', {
    ...filters,
    page: 2,
    pageSize: 20,
  });

  await execute('getRecommendations', filters);

  assert.equal(
    requests.filter(request =>
      request.path.endsWith('/recommendations'),
    ).length,
    1,
  );

  assert.equal(
    requests.filter(request =>
      request.path.endsWith('/results'),
    ).length,
    2,
  );
});

test('changing strategy does not invalidate results', async t => {
  const { execute, requests } = await setup(t);

  const results = {
    city: 'חולון',
    page: 1,
    pageSize: 20,
  };

  await execute('getListings', results);

  await execute('getRecommendations', {
    city: 'חולון',
    strategy: 'חניה',
  });

  await execute('getRecommendations', {
    city: 'חולון',
    strategy: 'מעלית',
  });

  await execute('getListings', results);

  assert.equal(
    requests.filter(request =>
      request.path.endsWith('/results'),
    ).length,
    1,
  );

  assert.equal(
    requests.filter(request =>
      request.path.endsWith('/recommendations'),
    ).length,
    2,
  );
});

for (const status of [
  'default',
  'success',
  'fallback',
  'skipped',
]) {
  test(`recommendations preserve ${status} response`, async t => {
    const expected = recommendationsResponse(status);

    const { execute } = await setup(t, () => ({
      status: 200,
      data: expected,
    }));

    const response = await execute(
      'getRecommendations',
      {},
    );

    assert.deepEqual(response, expected);
  });
}

test('recommendations failure does not break results', async t => {
  const { execute } = await setup(t, request => {
    if (request.path.endsWith('/recommendations')) {
      return {
        status: 503,
        data: {
          message: 'Unavailable',
        },
      };
    }

    return {
      status: 200,
      data: resultsResponse(request.body),
    };
  });

  const [results, recommendations] =
    await Promise.allSettled([
      execute('getListings', {
        page: 1,
        pageSize: 20,
      }),

      execute('getRecommendations', {}),
    ]);

  assert.equal(results.status, 'fulfilled');

  assert.equal(
    recommendations.status,
    'rejected',
  );

  assert.equal(
    recommendations.reason.status,
    503,
  );
});

test('explicit retry requests recommendations again', async t => {
  let attempts = 0;

  const { execute, requests } = await setup(t, () => {
    attempts += 1;

    return {
      status: 200,
      data: recommendationsResponse(
        attempts === 1 ? 'fallback' : 'success',
      ),
    };
  });

  const args = {
    strategy: 'חניה',
  };

  const first = await execute(
    'getRecommendations',
    args,
  );

  const second = await execute(
    'getRecommendations',
    args,
    {
      forceRefetch: true,
    },
  );

  assert.equal(first.status, 'fallback');
  assert.equal(second.status, 'success');
  assert.equal(requests.length, 2);
});