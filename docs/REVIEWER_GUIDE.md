# Reviewer guide

## Start here

- [Public product demo in English](https://safraflux.soubeatrizkaroline.workers.dev/demo.html?lang=en)
- [Project overview](https://safraflux.soubeatrizkaroline.workers.dev/project.html?lang=en)
- [Source subset and local setup](CODE.md)
- [Hackathon scope and evidence boundaries](HACKATHON.md)

## A five-minute review

1. Read the product problem in the README.
2. Open the public demo and review producers, lots and payment requests.
3. Use the allocation example: 1,000 USDC, 60 kg and 40 kg, no premium.
4. Confirm allocations of 600 and 400 USDC.
5. Run the public tests and CLI example locally.
6. Review the hackathon additions separately from the pre-existing foundation.

## What is available in source

The standalone allocation lab and extracted calculation/demo modules can be run without a wallet, login, API key or dependency installation. The repository does not reproduce the full deployed backend.

| Evidence | What it supports | What it does not establish |
| --- | --- | --- |
| Interactive demo | The visible fictional product workflow | Real payment settlement |
| Calculation tests | Arithmetic, precision, rounding and input constraints | A full application security audit |
| Synthetic fixtures | Reproducible example inputs and expected outputs | Real farmer or cooperative activity |
| CI workflow | An automated procedure for checking the public subset | A passing run until the workflow actually completes |
| Hackathon notes | Public scope and status | Eligibility approval or partner certification |

## Optional two-minute browser review

Serve the repository root over local HTTP and open `index.html`. Calculate the default example, change the quality-premium percentage, then download the example CSV. Submit invalid input and confirm that an error appears and the previous result is cleared.

Browser behavior is a manual review step; the Node.js tests do not automate the page.

## Media status

Three visually reviewed, fictional demo screenshots are available in [the gallery](GALLERY.md). They illustrate captured sessions of the hosted product and may differ from the current deployment.


The live demo is the primary visual reference. No verified YouTube URL is supplied in this repository. Do not invent a video link or present an illustrative graphic as a screenshot.

Before adding screenshots, capture only the public fictional demo, inspect the full image for personal information and document which screen it shows. Before linking a video, check that reviewers can access it without requesting permission.
