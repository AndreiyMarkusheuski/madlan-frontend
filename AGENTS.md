# Madlan AI Recommendations

- Write documentation and presentation materials in English. The product uses Hebrew and RTL.
- When available, read ~/Documents/madlan/AGENTS.md and docs/{PRODUCT,TECHNICAL,ROADMAP,IMPLEMENTATION}.md in that workspace. Keep private assignment materials out of Git.
- Run `git status -sb` and `git worktree list`. Preserve existing changes and use only the current worktree. For each feature, update a clean develop with `git pull --ff-only origin develop` while on develop. Create feature/<name> from it and target develop in the PR. Publish branches, change access or delete volumes only when explicitly instructed.
- Follow TDD. Verify the expected failure, make the smallest passing change, refactor and rerun checks. Use fixtures and mocked APIs. Run lint, type checks, tests, builds and relevant Compose checks from the README. Update the local docs/AI-LOG.md when changing logic.
- Run the four services through Compose from madlan-backend alongside madlan-frontend. Layer compose.dev.yaml over compose.yaml for development. Keep secrets, CSV files, dumps, personal data and user text out of Git, logs and images. Never call paid APIs in automated tests.
- Next.js handles SSR, UI and the /api/* proxy. Keep business logic in Fastify. Use ../madlan-backend/openapi.json as the contract. Keep internal service names and secrets out of the browser.
- Verify semantic RTL, bidirectional isolation of numbers and IDs, keyboard navigation, narrow screens, empty states and errors. Label historical sales clearly and avoid claims of current availability.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
