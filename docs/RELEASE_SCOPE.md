# Public release scope

## Included after review

- Product descriptions and public demo links.
- Extracted allocation, decimal arithmetic, CSV and synthetic-state modules.
- Standalone browser calculation lab.
- Fictional JSON fixtures and runnable CLI examples.
- Focused tests, browser-test configuration and a read-only CI workflow.
- Reviewed phone-formatting and decorative icon utilities.
- Local preview server, hosting instructions and public changelog.
- Three reviewed images of the fictional hosted demo.
- Contribution, issue and private-security-reporting guidance.

## Excluded from this release

- Account authentication and session implementation.
- Wallet signing, custody or recovery material.
- Live transaction verification and payment-execution routines.
- Production deployment configuration and service credentials.
- Real producer records, private statements and operational logs.
- The private repository's complete history and unreviewed files.

## Meaning of this review

Review was limited to the selected public materials. No independent audit, penetration test, production certification or guarantee of zero risk is claimed. Future additions must be reviewed as a new change; approval of this subset is not a blanket assessment of the original repository.

## Verification

Run `npm test`, `npm run demo` and `npm run examples:check`. CI verifies the public subset only. The screenshot gallery documents captured fictional sessions; it does not prove a live integration.

See [PUBLIC_INFORMATION.md](PUBLIC_INFORMATION.md) and [SECURITY.md](../SECURITY.md).

## Requesting private access

Some components remain private for information-security reasons. For legitimate technical evaluation or collaboration, email [1aspiraqualquer@gmail.com](mailto:1aspiraqualquer@gmail.com). Access is subject to owner review; see [PRIVATE_ACCESS.md](PRIVATE_ACCESS.md).
