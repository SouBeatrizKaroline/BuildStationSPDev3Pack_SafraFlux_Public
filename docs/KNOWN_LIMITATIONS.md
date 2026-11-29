# Known limitations

## Public subset

- This repository does not reproduce the full application or backend.
- The standalone page calculates allocations for two fictional producers.
- No real payment is sent, verified or reconciled by the standalone page.
- In-memory demo state is not persistent account storage.
- The hosted full product demo and public standalone lab have different scopes.
- Validation/status text in extracted modules remains partly in Portuguese.
- Inputs must use supported decimal strings; totals and quality-weight constraints are documented in PUBLIC_API.md.
- CSV formula-prefix handling is a precaution, not a guarantee across every spreadsheet program.

## Additional utilities

Phone normalization validates a limited input shape and formats digits. It does not prove a number is assigned, reachable, valid for a carrier or owned by a person. Tests use a reserved fictional international number and all-zero Brazilian placeholders.

SVG icons contain fixed decorative paths. Their presence does not implement wallet, authentication or payment features.

## Validation scope

Node.js checks cover arithmetic, fixtures and public utilities. Browser checks cover the standalone page's default calculation, quality premium, invalid-input behavior and CSV download. Neither suite is a production security audit or live integration test.

Partner-service and mobile-device validation remain separate from this public subset. Consult HACKATHON.md for development status.
