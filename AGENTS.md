# Repository Guidelines

## Project Structure & Module Organization

This is a small Node.js/Express POS app. `server.js` configures Express and mounts the API; `config.js` holds shop, tax, coupon, and port settings. HTTP handlers live in `routes/` (`products.js`, `orders.js`, `customers.js`, `reports.js`); reusable business logic lives in `lib/` (pricing, tax, inventory, Khata ledger, orders, invoices, reports, dates, and JSON storage). The browser UI is in `public/` (`index.html`, `js/app.js`, `css/style.css`). `data/db.json` is the file-backed application store. `docs/architecture.svg` diagrams the current flow. There is no test directory or test suite yet.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package.json` / `package-lock.json`.
- `npm start` runs `node server.js`; the default port is set in `config.js` (currently 8888), and `PORT` can override it.
- `npm test` is currently a placeholder that exits with an error; do not treat it as a passing test suite. No build or lint command is configured.

## Coding Style & Naming Conventions

Match the existing JavaScript style: two-space indentation, semicolons, single-quoted strings, and CommonJS `require`/`module.exports`. Use lower camel case for functions and variables, and descriptive lower-case filenames such as `pricing.js`. Keep route handlers focused on request/response handling and put reusable calculations or state changes in `lib/`. Avoid adding formatting or linting dependencies without a project need.

## Testing Guidelines

Automated tests are not configured. For changes to checkout, tax, coupons, inventory, or invoices, manually verify relevant API flows and compare persisted order totals with the printable invoice. Add focused tests when introducing a test framework; name files clearly, for example `pricing.test.js`, and document the command to run them.

## Commit & Pull Request Guidelines

Git history is not available in this checkout, so no existing commit convention can be confirmed. Use short imperative commit subjects (for example, `Fix coupon discount rounding`). Pull requests should explain the behavior change, list affected routes/modules, note manual verification, and include screenshots for visible UI changes. Call out data format or tax calculation changes explicitly.

## Security & Configuration Tips

Do not commit secrets or real customer data. Treat `data/db.json` as mutable business data and preserve its shape when changing storage code. Keep credentials out of source and query strings; review authorization and validation whenever adding an endpoint.

# Additional Rules

Don't push, give command only
