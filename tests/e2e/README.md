# End-to-end tests

The Playwright suite checks the English and Chinese versions of all 11 pages
at desktop and mobile widths. It also exercises navigation, language changes
on a software detail page, legacy URLs, and localized 404 responses.

From the repository root, install Chromium once, then build and run the tests.

```powershell
pnpm exec playwright install chromium
pnpm build
pnpm test:e2e
```

To use an existing Chrome installation, set `$env:PLAYWRIGHT_CHANNEL = "chrome"`
in PowerShell and skip the Chromium installation.
