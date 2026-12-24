// Feed this file to Node inside the standalone image with api mapped to loopback.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

const api = createServer((req, res) => {
  res.writeHead(503, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ path: req.url }));
});
api.listen(4000, '127.0.0.1');
await once(api, 'listening');
const web = spawn(process.execPath, ['server.js'], { stdio: 'inherit' });
try {
  const base = 'http://127.0.0.1:3000';
  let response;
  for (let attempt = 0; attempt < 50 && !response; attempt++) {
    response = await fetch(base, { signal: AbortSignal.timeout(3000) }).catch(() => undefined);
    if (!response) await delay(100);
  }
  assert.equal(response?.status, 200);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="he"[^>]*dir="rtl"/);
  assert.match(html, /<meta name="robots" content="[^"]*noindex/);
  assert.match(html, /<header\b[^>]*>.*<\/header>.*<main\b[^>]*>.*חיפוש נכסים.*נתוני הדגמה.*<\/main>.*<footer\b/s);
  const path = '/api/health?probe=1';
  const proxy = await fetch(base + path, { signal: AbortSignal.timeout(5000) });
  assert.equal(proxy.status, 503);
  assert.deepEqual(await proxy.json(), { path });
} finally {
  web.kill();
  api.close();
}
