# AI for Delivery and Rideshare Drivers

Beginner manual for expense logs, mileage, customer messages, and tax notes — plain English, printable worksheets, education only, not tax advice.

Published by **Asdale Dynamics, LLC** (Copyright (c) 2026 Asdale Dynamics, LLC).

## What this is

A small, local-first guide for delivery and rideshare drivers who want to track mileage, expenses, customer messages, and tax notes all year without subscriptions, accounts, or sharing data with an app.

- **docs/** — three beginner manuals in Markdown (3,000+ words total)
- **site/** — static HTML version of the manual; open any `.html` file in a browser
- **scripts/driver-log.js** — optional command-line tool to log mileage and expenses locally (tested offline)
- **tests/driver-log.test.js** — automated tests run with `npm test`

## Usage

Open the manual in your browser:

```bash
# From this folder, open the home page
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or read the Markdown sources directly:

```bash
# View each section
cat docs/getting-started.md
cat docs/expense-mileage.md
cat docs/customer-messages-tax-notes.md
```

Use the optional local logger (Node.js 20+):

```bash
# Install nothing — Node ships with this project
node scripts/driver-log.js add-mileage 2026-01-03 48 "DoorDash dinner shift"
node scripts/driver-log.js add-expense 2026-01-03 12 mount "Phone mount"
node scripts/driver-log.js summary 2026-01
```

Data is stored locally in `driver-data/log.json`. No network, no accounts, no personal data collection.

## Run the tests

```bash
npm test
```

Tests run offline with Node's built-in test runner.

## Contents

| Section | File | What it covers |
|---------|------|----------------|
| 1. Getting Started | `docs/getting-started.md` / `site/getting-started.html` | Setup, weekly routine, plain-English AI prompts |
| 2. Expense & Mileage Logs | `docs/expense-mileage.md` / `site/expense-mileage.html` | Mileage tracking, expenses, printable worksheets |
| 3. Messages & Tax Notes | `docs/customer-messages-tax-notes.md` / `site/customer-messages-tax-notes.html` | Customer message templates, monthly tax notes |

## Education only, not tax advice

This manual is educational information. It is not tax, legal, or accounting advice. Tax rules vary by state and change over time. Before you file, talk to a tax professional or use official resources such as IRS.gov. Asdale Dynamics, LLC does not prepare tax returns.

## Credit

Created by **Asdale Dynamics, LLC**, a beginner-friendly AI education company founded by Dylan Asdale, a registered nurse turned AI author. Learn more at https://dylanasdale.github.io

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.
