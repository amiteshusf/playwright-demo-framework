# Playwright POC — SauceDemo

Small **Playwright Test + TypeScript** project that automates the public **[SauceDemo](https://www.saucedemo.com/)** site. It exists as a realistic, easy-to-scan repo for **QSwarm Sprint 2** proof-of-concept work: framework detection, folder layout, page objects, spec generation, and local execution.

## What is being tested?

[SauceDemo](https://www.saucedemo.com/) is a widely used sample e-commerce app with:

- A simple **login** page (valid users, locked-out user, invalid credentials).
- An **inventory** page after successful login (product grid, header).

Credentials are **public demo data** documented by Sauce Labs — not private secrets.

## Prerequisites

- **Node.js** (LTS recommended)
- **npm**

## Install

```bash
cd playwright-poc
npm install
```

## Install browsers

```bash
npm run install:browsers
```

## Environment

1. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

2. Adjust variables if needed:

   | Variable | Purpose |
   |----------|---------|
   | `BASE_URL` | App under test (default: SauceDemo) |
   | `STANDARD_USERNAME` / `STANDARD_PASSWORD` | Happy-path user |
   | `LOCKED_OUT_USERNAME` | Locked-out demo user |
   | `INVALID_PASSWORD` | Wrong password for negative test |

If `.env` is missing, the same **public demo defaults** from `.env.example` are applied in code so `npm test` still runs locally.

## Run tests

```bash
npm test
```

Other scripts:

| Script | Description |
|--------|-------------|
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run codegen` | Launch Playwright codegen (pass URL if needed) |
| `npm run install:browsers` | Install browser binaries |

Example codegen against SauceDemo:

```bash
npx playwright codegen https://www.saucedemo.com
```

## Project layout

```
playwright-poc/
  src/
    pages/          # Page objects (Login, Inventory)
    fixtures/       # Test data helpers
    utils/          # Env helpers
  tests/            # Spec files
  playwright.config.ts
```

## Scenarios covered

| Area | Behavior |
|------|----------|
| **Login — success** | Valid credentials → inventory page loads |
| **Login — invalid password** | Error text indicates username/password mismatch |
| **Login — locked out** | Error indicates user is locked out |
| **Inventory smoke** | After login: items visible, **Products** title, header logo visible |

`tests/login.spec.ts` uses **LoginPage** and **InventoryPage** for the success path. `tests/inventory.spec.ts` uses **both** page objects end-to-end.

## Why this fits QSwarm Sprint 2

- **Standard Playwright Test** layout and config (easy to detect and parse).
- **Predictable names**: `LoginPage`, `InventoryPage`, `*.spec.ts`, `src/pages`, `tests/`.
- **Page Object Model** without extra layers (agents can plan edits file-by-file).
- **No CI, Docker, or extra reporting** — scope stays close to “real minimal framework.”
- **Public app only** — safe to scan, generate tests, and run locally; later you can add PR flow on your side.

## Assumptions (SauceDemo UI)

If Sauce Labs changes the demo site, update page objects accordingly. Current assumptions:

- Login fields are reachable via **`getByPlaceholder('Username'|'Password')`** and submit via **`getByRole('button', { name: 'Login' })`** (SauceDemo uses an `input` submit with value `Login`).
- Errors render in **`[data-test="error"]`** (common SauceDemo pattern).
- After login, URL matches **`/inventory.html`** and the main heading uses **`.title`** with text **Products**.
- Product cards use **`.inventory_item`**; header branding uses **`.app_logo`**.

---

MIT-0 / use freely for internal POCs.
