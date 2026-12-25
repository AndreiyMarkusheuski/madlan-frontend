import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Hebrew RTL shell provides an honest starting state', async () => {
  const layout = await readFile('app/layout.tsx', 'utf8');

  const ui = (
    await Promise.all(
      [
        'Recommendations/Recommendations',
        'Filters/Filters',
      ].map(name =>
        readFile(`app/components/${name}.tsx`, 'utf8'),
      ),
    )
  ).join(' ');

  assert.match(layout, /lang="he"\s+dir="rtl"/);
  assert.match(ui, /חיפוש נכסים/);
  assert.match(ui, /נתוני הדגמה בלבד/);
});

test('only public API endpoints are proxied to the Compose API service', async () => {
  const { default: config } = await import('../next.config.mjs');

  assert.deepEqual(await config.rewrites(), [
    {
      source: '/api/health',
      destination: 'http://api:4000/api/health',
    },
    {
      source: '/api/listings/results',
      destination: 'http://api:4000/api/listings/results',
    },
    {
      source: '/api/listings/recommendations',
      destination: 'http://api:4000/api/listings/recommendations',
    },
  ]);
});

test('documented loopback development address is allowed for Next assets', async () => {
  const { default: config } = await import('../next.config.mjs');

  assert.ok(
    config.allowedDevOrigins?.includes('127.0.0.1'),
  );
});

test('development server uses host port 3001 and container port 3000', async () => {
  const packageJson = JSON.parse(
    await readFile('package.json', 'utf8'),
  );

  const dockerfile = await readFile('Dockerfile', 'utf8');

  assert.match(packageJson.scripts.dev, /--port 3001/);

  assert.ok(
    dockerfile.includes(
      'CMD ["./node_modules/.bin/next", "dev", "--hostname", "0.0.0.0", "--port", "3000"]',
    ),
  );
});