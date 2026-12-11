# DeepMatrix V3.0

DeepMatrix is an underwater robotics intelligence ecosystem showcase.

- **Positioning:** Intelligence Beneath the Surface.
- **Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS 4 and pnpm.
- **Capabilities:** SEAgent, World Model (WM), Task Allocation (TA), Knowledge Intelligence (RAG), and Edge AI.

## Local development

Use the pinned pnpm version from `package.json`:

```powershell
pnpm install --frozen-lockfile
pnpm dev --port 3100 --hostname 127.0.0.1
```

The site currently contains static P1 foundations. Architecture and application pages are conceptual placeholders; no 3D scene, robot control, or verified research results are implemented.

## Validation

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

See `doc/DeepMatrix_V3_Overall_Development_Roadmap.md` for the frozen product direction and phase gates. Original engineering materials remain in `doc/` and `material/`.
