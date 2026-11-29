# SafraFlux

**Organized agricultural receipts. Clear shares for every producer.**

SafraFlux helps agricultural cooperatives connect collective sales, payment receipts and each farmer's share. Coffee is the initial use case.

[Try the English demo](https://safraflux.soubeatrizkaroline.workers.dev/demo.html?lang=en) · [Open the application](https://safraflux.soubeatrizkaroline.workers.dev/) · [Project overview](https://safraflux.soubeatrizkaroline.workers.dev/project.html?lang=en) · [Meet SheBuilds](https://shebuilds-safraflux.vercel.app/)

## The problem

A collective sale needs more than a receipt: the cooperative must connect it to a production lot, identify each producer's contribution and explain the allocation. SafraFlux brings those steps into a shared operational workflow.

## Product capabilities

| Area | Purpose |
| --- | --- |
| Producers | Organize the participants in a cooperative's operation. |
| Agricultural lots | Connect a product, harvest and quantity to a lot. |
| Payment requests | Track expected receipts in USDC on Solana by lot. |
| Allocation | Calculate shares from delivered quantities and quality-premium inputs. |
| Producer statements | Present the calculation behind each farmer's share. |
| Public demo | Explore the workflow with fictional data, without signing in. |

The public demo illustrates the workflow; it does not demonstrate real payment settlement or production readiness. Calculating an allocation does not transfer funds.

## A simple example

A coffee lot contains 100 kg: Producer A supplies 60 kg and Producer B supplies 40 kg. With a fictional receipt of 1,000 USDC and no quality premium:

| Producer | Quantity | Share | Allocation |
| --- | --- | --- | --- |
| A | 60 kg | 60% | 600 USDC |
| B | 40 kg | 40% | 400 USDC |
| Total | 100 kg | 100% | 1,000 USDC |

See the [worked example](docs/ALLOCATION_EXAMPLE.md) and [synthetic JSON fixture](examples/allocation-demo.json).

## Public and private repository scope

This repository contains the reviewed public version of SafraFlux. Some components remain in a separate private repository for information-security reasons, including authentication/session implementation, wallet-sensitive operations, production configuration and internal operational integrations.

The public code, fictional examples, screenshots and documentation support evaluation without exposing those components. This repository does not reproduce the complete production system.

For a legitimate project review, collaboration or technical evaluation, request access to the private materials at [1aspiraqualquer@gmail.com](mailto:1aspiraqualquer@gmail.com). Please describe your purpose and the access you need. Access is subject to the owner's review and may be limited to the materials appropriate for that request. Credentials, wallet secrets and real user data are not shared through this process.

## Public code

A standalone subset is included: decimal arithmetic, quantity/quality allocation, invoice arithmetic, CSV export and synthetic demo state. The repository also includes a small browser allocation lab.

Use Node.js 22 or later; no dependency installation is required:

```sh
npm test
npm run demo
```

For the browser lab, run `npm run serve` and open `http://127.0.0.1:4173`. See [code documentation](docs/CODE.md) for setup, interfaces and limitations.

## Screenshots

[View the reviewed fictional demo gallery](docs/GALLERY.md).

![SafraFlux public demo overview with fictional data](docs/images/demo-overview.png)

Screenshots show the hosted product demo, not the smaller standalone lab. Example values reflect the captured session.

## Review and contribute

- [Reviewer guide](docs/REVIEWER_GUIDE.md)
- [Contributing](CONTRIBUTING.md)
- [Security reporting](SECURITY.md)
- [Public code checks](https://github.com/SouBeatrizKaroline/BuildStationSPDev3Pack_SafraFlux_Public/actions/workflows/public-checks.yml)

Automated checks run the public tests, fictional CLI example and browser-script syntax check. No production credentials or deployment steps are used. The tests cover the public subset only.

## Documentation

- [Request private access](docs/PRIVATE_ACCESS.md)

- [Known limitations](docs/KNOWN_LIMITATIONS.md)
- [Hosting and browser tests](docs/HOSTING.md)
- [Public changelog](CHANGELOG.md)

- [Public JavaScript module reference](docs/PUBLIC_API.md)
- [Release scope and publication boundaries](docs/RELEASE_SCOPE.md)
- [Reviewed demo gallery](docs/GALLERY.md)

- [Public code and local setup](docs/CODE.md)
- [Product and user workflow](docs/PRODUCT.md)
- [Demo walkthrough](docs/DEMO_GUIDE.md)
- [Conceptual architecture and technology](docs/ARCHITECTURE.md)
- [Hackathon scope, evidence and limitations](docs/HACKATHON.md)
- [Public information and security boundaries](docs/PUBLIC_INFORMATION.md)

## Technology overview

Solana, USDC, JavaScript, TypeScript, Vite and Cloudflare. This public repository includes documentation and an executable calculation/demo subset. It does not contain the full deployed application or instructions to reproduce the private deployment.

## Development status

SafraFlux started before the Dev3pack Global Hackathon. Work during the hackathon added research and voice tools, an operations assistant, analysis-history integration, an educational practice game and mobile-wallet integration modules. Live partner-service and device validation remain in progress.

A documented module is not proof of a completed integration. See [hackathon scope](docs/HACKATHON.md) for the distinction between demonstrated behavior and work requiring validation.

## About

Public project presentation for Dev3pack Build Station São Paulo.

Created by [Beatriz Karoline Cordeiro da Silva](https://github.com/SouBeatrizKaroline).
