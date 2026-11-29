# Contributing

This repository contains a public, standalone subset of SafraFlux. Contributions should remain runnable without credentials, wallets, private services or production access.

## Local checks

Use Node.js 22 or later:

```sh
npm test
npm run demo
node --check public-demo.js
```

No dependency installation is required. See [local setup](docs/CODE.md) for the browser lab.

## Good contributions

- Reproducible calculation fixes with a small regression test.
- Accessibility improvements to the standalone browser lab.
- Clearer public documentation and fictional examples.
- Additional rounding and validation coverage.

## Pull requests

Explain the problem, resulting behavior and checks performed. Keep examples fictional. Identify any new dependency and its purpose before adding it. Avoid unrelated formatting changes and generated files.

## Public information boundary

Never include API keys, tokens, wallet secrets, personal records, production configuration or private source copied without explicit authorization. Redact screenshots and logs before posting. Do not reproduce a suspected vulnerability against a live service.

For suspected security issues, follow [SECURITY.md](SECURITY.md). Public bug reports should contain only the minimum fictional inputs needed to reproduce the issue.
