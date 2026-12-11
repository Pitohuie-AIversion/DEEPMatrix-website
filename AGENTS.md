<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# DeepMatrix Project Rules

## Project identity

DeepMatrix is an underwater robotics intelligence ecosystem showcase. Its primary line is the five capabilities SEAgent, WM, TA, RAG, and Edge AI. The detailed product and phase scope is documented in `doc/DeepMatrix_V3_Overall_Development_Roadmap.md`; the original script and rules in `doc/` remain source material.

## Frozen stack

- Next.js App Router, React 19, strict TypeScript, and Tailwind CSS 4.
- pnpm is the only package manager; keep `pnpm-lock.yaml` in sync.
- Three.js, React Three Fiber 9, Drei 10, GSAP, `@xyflow/react`, Vitest, and Playwright are installed as core dependencies, but P1 must not implement their later-phase scene/editor features.
- Use shadcn/ui primitives and Lucide where appropriate; keep brand values in global design tokens.

## Structure and content

- Route and layout code lives in `src/app/`; reusable UI in `src/components/`; domain features in `src/features/`; structured content in `src/data/`; shared contracts in `src/types/`.
- Keep software content out of presentation components. Use the fixed slugs `seagent`, `world-model`, `task-allocation`, `knowledge-intelligence`, and `edge-ai`.
- Do not create eight top-level products from the legacy categories. Map those as sub-capabilities of the five script-led capability areas.
- Mark unverified implementation as `unverified`; planned demonstrations as `planned`. Never invent evidence, research results, deployment status, performance data, or team details.
- P1 application content is a planned conceptual cable-inspection demonstration, not real robot operation.

## UI and accessibility

- Default to the bright ocean palette and readable contrast. Do not use a dark underwater visual as the dominant theme.
- Keep shared navigation responsive and semantic. Use links for navigation, buttons for actions, visible focus, useful headings, and reduced-motion-safe CSS.
- Do not download remote fonts as a build requirement.

## Three.js and browser-only code

- Initialize Three.js only in dedicated Client Components. Keep scene loading separate from page layout.
- Do not use `ssr: false` directly from a Server Component; use a dedicated client-side loader when a later phase requires it.
- Keep animation lifecycle separate from page structure and clean it up on unmount.
- Do not put original/high-resolution models under `public/`. Keep source assets in `assets/`; only reviewed optimized deliverables belong in `public/`.
- Never add fabricated AUV/ROV models or actual scene rendering during P1.

## Changes and verification

- Avoid unrelated refactors and unnecessary dependencies. Do not weaken TypeScript, lint, or test assertions to make checks pass.
- Run the smallest relevant checks and report actual commands, exit codes, and unresolved failures.
- Before committing, inspect `git status`, `git diff`, and `git diff --check`; do not commit secrets, raw local logs, or unrelated files.
