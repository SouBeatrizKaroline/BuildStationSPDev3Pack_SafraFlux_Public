# Hosting the standalone public demo

## Local preview

Use Node.js 22 or later:

```sh
npm run serve
```

Open http://127.0.0.1:4173. The local server serves only the standalone page and its required assets, rather than arbitrary repository files.

## GitHub Pages

This is a static site. A `.nojekyll` marker is included so Pages serves JavaScript module paths without a Jekyll build.

To host this exact public repository on Pages:

1. Open repository Settings → Pages.
2. Choose Deploy from a branch.
3. Choose `main` and `/ (root)`.
4. Save and wait for GitHub's deployment.
5. Use the URL confirmed by the Pages settings/deployment.

No production credentials, environment variables or original backend are required. This publishes the standalone lab, not the hosted full product at the workers.dev URL.

Do not assume a guessed Pages URL is live. The repository documentation should only label a URL as available after a successful deployment and page check.

## Browser tests

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm run test:browser
```

Playwright is a development-only dependency. The basic calculation tests and CLI examples still run without dependency installation. Browser-test installation may download a browser binary.
