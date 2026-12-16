# DeepMatrix V3.0

DeepMatrix is an underwater robotics intelligence ecosystem showcase.

- **Positioning:** Intelligence Beneath the Surface.
- **Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS 4 and pnpm.

## Software capabilities

| Project code | Capability |
| --- | --- |
| SEAgent | SEAgent |
| WM | World Model |
| TA | Task Allocation |
| RAG | Knowledge Intelligence |
| Edge AI | Edge AI |

RAG stands for retrieval-augmented generation, a method for generating answers
from retrieved sources. DeepMatrix uses RAG as the project code for Knowledge
Intelligence, which also covers equipment knowledge management and maintenance
support in the proposed design.

## Local development

Use the pinned pnpm version from `package.json`:

```powershell
pnpm install --frozen-lockfile
pnpm dev --port 3100 --hostname 127.0.0.1
```

The site currently contains static P1 foundations. Architecture and application pages are conceptual placeholders; no 3D scene, robot control, or verified research results are implemented.

## English and Chinese pages

Start at [English](http://127.0.0.1:3100/en) or [中文](http://127.0.0.1:3100/zh).
Both languages have six main pages and five software detail pages. The URL
determines the language, including on refresh and on shared links. Switching
languages keeps the current route, query and fragment in the browser.

The original unprefixed paths redirect to English by default. Choosing a
language stores a `deepmatrix-locale` cookie for subsequent unprefixed visits.
Unsupported prefixes and missing pages return HTTP 404. Localized 404s use
Next.js `globalNotFound` because the root layout depends on the language.

Maintain paired text in `src/data/` and keep software slugs and status values
shared. Use `getLocale()` in server pages, `localizedPath(locale, path)` for
internal page links and `localizedMetadata` for each pair of pages. To generate
absolute canonical and alternate links, set `SITE_URL` to the public origin
before building. Otherwise links are relative to the current site.

## Validation

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

See [browser test setup](tests/e2e/README.md) for the Chromium and Chrome options.

See `doc/DeepMatrix_V3_Overall_Development_Roadmap.md` for the frozen product direction and phase gates. Original engineering materials remain in `doc/` and `material/`.
