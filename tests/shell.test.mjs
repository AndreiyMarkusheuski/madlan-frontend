import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Hebrew RTL shell provides an honest starting state', async () => {
  const layout = await readFile('app/layout.tsx', 'utf8');
  const page = await readFile('app/page.tsx', 'utf8');
  assert.match(layout, /lang="he"\s+dir="rtl"/);
  assert.match(page, /חיפוש נכסים/);
  assert.match(page, /בקרוב/);
});

test('API requests are proxied to the Compose API service', async () => {
  const { default: config } = await import('../next.config.mjs');
  const rewrites = await config.rewrites();
  assert.deepEqual(rewrites, [{ source: '/api/:path*', destination: 'http://api:4000/api/:path*' }]);
});
