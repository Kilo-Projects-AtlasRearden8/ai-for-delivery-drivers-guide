# STATUS

## What was built

A beginner manual for delivery and rideshare drivers: expense logs, mileage tracking, customer message templates, and tax notes. Plain English, printable worksheets, education only (not tax advice), local-first, no accounts or subscriptions. Published by Asdale Dynamics, LLC.

## Files in this folder

- `idea.md` — idea validation (Step 0), VERDICT: BUILD
- `README.md` — overview, Usage section with copy-paste commands, test command, license
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `docs/getting-started.md` — who this is for, why records matter, weekly routine, AI prompts
- `docs/expense-mileage.md` — mileage logging, expenses, printable mileage/expense worksheet
- `docs/customer-messages-tax-notes.md` — customer message templates, monthly tax notes worksheet, end-of-year checklist
- `site/index.html` — static HTML home page of the manual
- `site/getting-started.html` — static HTML section 1
- `site/expense-mileage.html` — static HTML section 2 with worksheets
- `site/customer-messages-tax-notes.html` — static HTML section 3 with templates and worksheet
- `package.json` — npm project with `test` script
- `scripts/driver-log.js` — optional command-line mileage/expense logger (local JSON file, no network)
- `tests/driver-log.test.mjs` — 10 automated tests run offline with `node --test`
- `STATUS.md` — this file

## How to run it

Read the manual:

```bash
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or read the Markdown sources in `docs/`.

Use the optional local logger (Node.js 20+):

```bash
node scripts/driver-log.js add-mileage 2026-01-03 48 "DoorDash dinner shift"
node scripts/driver-log.js add-expense 2026-01-03 12 mount "Phone mount"
node scripts/driver-log.js summary 2026-01
```

Data is stored locally in `driver-data/log.json`.

## Verification results

- `npm test` (Node 20 built-in test runner): 10 tests, 10 pass, 0 fail — runs offline
- Docs word count: 3,105 words across 3 docs (requirement: 3,000+ words)
- Static HTML site: all local links verified working
- README: Usage section present with copy-paste commands
- LICENSE: copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- No stubs, TODOs, or placeholder content anywhere
- No `.github/workflows`, no secrets, no API keys, no personal data

## Known gaps

- No automated HTML link checker beyond manual verification of local file targets
- The `driver-data/` folder is created at runtime when the logger is first used; it is not committed
- Mileage/deduction guidance is educational only and not a substitute for a tax professional
