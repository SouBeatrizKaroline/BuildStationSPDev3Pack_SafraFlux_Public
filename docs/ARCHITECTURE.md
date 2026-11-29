# Conceptual architecture

This document describes public product responsibilities, not the internal deployment topology, database schema or endpoint contract.

## Technology overview

| Technology | Public context |
| --- | --- |
| JavaScript / TypeScript | Application implementation technologies identified in the project overview. |
| Vite | Frontend tooling identified in the project overview. |
| Cloudflare | Hosting/platform technology identified in the project overview. |
| Solana | Blockchain network used for the project's USDC payment-tracking workflow. |
| USDC | Unit used for payment requests and the demo allocation examples. |

## Product responsibilities

```mermaid
flowchart TD
    A["Producers and lots"] --> B["Sale and payment request"]
    B --> C["Receipt tracking"]
    A --> D["Allocation calculation"]
    C --> D
    D --> E["Producer statement"]
```

The diagram represents the product's information flow. It does not claim that every step runs on-chain. In particular, calculating a share and making a payment are separate operations.

## Blockchain and operational context

Receipt tracking connects payment information to a lot. Producer quantities and allocation explanations supply the operational context around that receipt. The public demo uses fictional data and cannot establish that a transaction was verified on a live network.

## Scope of this repository

This repository includes public documentation, extracted calculation/demo modules, a standalone browser allocation lab, tests and synthetic fixtures. See [CODE.md](CODE.md). It does not include the complete application source, a deployable contract package, production configuration or a verified deployment recipe. The technology list should not be interpreted as proof of an audit or a production-grade integration.

## Validation still needed

Live partner-service and device validation remain in progress. Module-specific claims should be supported by a recorded test or another public artifact before being described as verified.
