# Public module reference

This is a JavaScript module reference, not a backend API or network endpoint specification. See [CODE.md](CODE.md) for setup.

## Monetary helpers

| Function | Input | Output |
| --- | --- | --- |
| `units(value, decimals = 6)` | Decimal string; a comma is accepted as the decimal separator | Integer `BigInt` in smallest units |
| `decimal(value, decimals = 6)` | Smallest-unit integer | Decimal string with trailing fractional zeros removed |
| `formatAmount(value, locale = "pt-BR")` | Non-negative decimal string | Locale-formatted display string |
| `allocate(total, weights)` | Non-negative integer total and integer weights | Integer shares preserving the total |

Avoid converting monetary values to JavaScript `Number`. `BigInt` is not directly JSON-serializable; use decimal strings or integer strings at boundaries.

`allocate` uses largest remainders. Equal remainders are resolved by input order. With a positive total and all-zero weights it throws. With zero total and zero weights it returns zeros.

## Split calculation

`calculateSplit(total, producers, premiumPercent = "0")`

Each producer has `kg` and `points` decimal strings and may carry a fictional display label. Returned records preserve these fields and add `base`, `premium` and `total` decimal strings.

- Total: greater than zero, up to six decimal places.
- Producer count: 1–100.
- Quantity: greater than zero, up to three decimal places.
- Quality score: 0–100, up to two decimal places.
- Premium percentage: 0–100, up to two decimal places.
- A positive premium pool requires positive total quality weight.
- The base pool uses quantity; the premium pool uses quantity multiplied by quality points.
- Premium-pool construction floors to the smallest monetary unit; allocations within each pool preserve that pool.

See [the quality fixture](../examples/quality-premium.json).

## Receipt arithmetic

`invoiceStatus({ amount, receipts })`

The invoice `amount` is a decimal string. Each receipt's `amount` is a smallest-unit integer string. Mixing those units produces incorrect results.

The result has `received`, `outstanding`, `excess` and `status`. Status labels remain in Portuguese: `Pendente`, `Parcial`, `Recebido`, `Acima do valor`.

This function assumes trusted, normalized inputs. It neither fetches nor verifies transactions and should not be treated as a security boundary.

## CSV

`csv(rows)` returns UTF-8 text with a byte-order mark, semicolon separators, quoted cells and CRLF row separators. Quotes are escaped. Formula-like prefixes are neutralized by a leading apostrophe. Spreadsheet behavior varies; review exports before handling untrusted operational data.

## Synthetic demo state

`initialDemoState()` creates fictional producers, lots, invoices and history.

`demoAction(state, action, payload)` clones the input state before applying an operation. Actions include `producer.add`, `producer.archive`, `lot.add`, `lot.advance`, `invoice.add`, `invoice.simulate` and `split.save`.

`demoSplit(total, producers, premium, asset)` supports USDC calculation and a quantity-only ZEC simulation using eight decimal places. This is not Zcash network integration or a wallet.

The state is in-memory demo data. These functions are not authentication, authorization, persistence or payment services.

## Other reviewed public helpers

`normalizePhone(value, country = "international")` and `formatPhone(value)` in `src/phone.js` normalize or display supplied phone-like strings. They do not validate ownership, reachability or real-world assignment.

`workspaceIcon(name)` in `src/ui/workspace-icons.js` returns decorative SVG from a fixed set of paths. Unknown names fall back to the overview shape. It does not interpolate caller-supplied markup.
