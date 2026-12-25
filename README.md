# Madlan frontend

Hebrew RTL interface built with Next.js, TypeScript and Tailwind. The browser uses same-origin /api requests. Next.js forwards them to Fastify on the private Compose network.

Clone madlan-backend next to madlan-frontend. Follow the backend README to initialize the local environment once. For development run from this directory

```sh
cd ../madlan-backend
export COMPOSE_FILE=compose.yaml:compose.dev.yaml
docker compose up --build -d --wait
docker compose exec -T web sh -ec 'npm run lint && npm run typecheck && npm test'
sh scripts/smoke.sh
```

Open http://127.0.0.1:3001/ and verify the Hebrew layout and keyboard navigation. The app directory is mounted for live edits. Rebuild after changing tests, configuration or dependencies. Stop with `docker compose stop` in the same shell.

For the production build use a fresh shell in madlan-backend and run `docker compose up --build -d --wait` followed by `sh scripts/smoke.sh`. The app listens at http://127.0.0.1:3000/. Keep the HTTP contract in sync with madlan-backend/openapi.json.

CI also runs the standalone image with networking disabled. It checks the rendered Hebrew page, landmark order, noindex metadata and proxy handling of an HTTP 503 response from a local API fixture.
