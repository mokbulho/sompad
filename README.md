# Sompad

A static, bilingual (Bangla/English) landing page for **Sompad** — a property
management concept for Bangladeshi landlords, tenants, apartment committees,
management companies and service providers.

The page is plain HTML/CSS and small ES modules — no build step, no
framework, no dependencies. It demonstrates two interactive pieces pulled out
of the real marketing site so they can be reviewed and tested in isolation:

- **Owner dashboard** (`dashboard.mjs`, `app.mjs`) — a sample rent-collection
  table with per-flat payment status, a live progress total, and a demo
  "record payment" / "reset" flow.
- **Flat explorer** (`explorer.mjs`, `explorer-ui.mjs`) — a sample building
  with floors and flats, filterable by status, showing per-flat area, rent,
  service charge and a unit-based electricity estimate.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page markup and bilingual (`data-en` / `data-en-label`) content |
| `styles.css` | All styling |
| `app.mjs` | Wires up the dashboard table, language toggle and demo payment/reset actions |
| `dashboard.mjs` | Dashboard sample data and rent/collection calculations |
| `explorer-ui.mjs` | Renders the flat explorer UI |
| `explorer.mjs` | Explorer sample data, filtering and charge calculations |
| `preview.mjs` | Minimal static file server for local preview |
| `dashboard.test.mjs`, `explorer.test.mjs` | Unit tests (Node's built-in test runner) |
| `Sompad-i18n-English-Bangla.xlsx` | Bangla/English copy reference spreadsheet |

## Running locally

Requires Node.js (no install step — there are no dependencies).

```powershell
node preview.mjs
```

Then open http://127.0.0.1:4173/ in a browser. Pass a port number as an
argument to use a different one, e.g. `node preview.mjs 5000`.

## Tests

```powershell
node --test
```

Runs `dashboard.test.mjs` and `explorer.test.mjs` via Node's built-in test
runner.
