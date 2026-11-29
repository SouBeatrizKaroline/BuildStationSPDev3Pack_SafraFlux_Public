# Public code

This repository now includes a standalone, dependency-free subset of SafraFlux and a small browser allocation lab.

## Included modules

| File | Contents |
| --- | --- |
| `src/domain.js` | Decimal-to-integer conversion, formatting, largest-remainder allocation, quantity/quality split calculation, invoice arithmetic and CSV serialization. |
| `src/demo-state.js` | Synthetic producers, lots and invoices; in-memory demo actions; USDC and ZEC example calculations. |
| `src/errors.js` | Shared validation error type. |
| `examples/run-demo.js` | Executable fictional allocation and receipt simulation. |
| `index.html`, `public-demo.js`, `public-demo.css` | Standalone browser allocation lab. |
| `tests/public-core.test.js` | Arithmetic, residual allocation, validation, CSV and synthetic-state checks. |

The domain functions, demo-state module and validation error were extracted from the existing project. The domain module omits receipt reconciliation and transaction-verification routines and has no external library dependency. The browser lab, CLI example and focused tests were added for this public subset.

## Run locally

Use Node.js 22 or later. No package installation or credentials are needed.

```sh
npm test
npm run demo
```

For the browser lab, serve the repository root using a local static HTTP server. If Python is installed:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. Do not open `index.html` through `file://`: browsers may block module imports.

## Calculation interface

```js
import { calculateSplit } from "./src/domain.js";

const result = calculateSplit("1000", [
  { name: "Producer A", kg: "60", points: "0" },
  { name: "Producer B", kg: "40", points: "0" },
], "0");
// result[0].total === "600"
// result[1].total === "400"
```

Pass decimal values as strings to preserve precision. Monetary values use six decimals, quantities three and quality points two. The quality-premium percentage accepts up to two decimal places.

The base pool is allocated by quantity. The premium pool is allocated by quantity multiplied by quality points. Largest-remainder allocation distributes residual smallest units deterministically, with input order breaking ties.

## Limits

- This is calculation and synthetic-demo code, not the deployed backend.
- `invoiceStatus` performs arithmetic on supplied receipt values; it does not verify payments.
- Demo actions operate in memory. They do not authenticate a user or send transactions.
- Original Portuguese validation and status messages are retained.
- Network integration, custody, authorization and production deployment are outside this subset.
- The test suite validates this subset only, not the full application.
- A positive quality-premium pool with all-zero quality weights is rejected.

## License

The extracted source retains the original project's MIT license in [LICENSE](../LICENSE).

## Additional reviewed utilities

- `src/phone.js`: phone input normalization and formatting; no contacts, encryption or messaging.
- `src/ui/workspace-icons.js`: fixed decorative SVG icons with a fallback; no application permissions or network operations.
- `tools/serve.mjs`: allowlisted local static server for the public lab.

See [hosting and browser tests](HOSTING.md) and [known limitations](KNOWN_LIMITATIONS.md).
