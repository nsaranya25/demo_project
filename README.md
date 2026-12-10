# Playwright + TypeScript POM Framework

UI test automation framework built with [Playwright](https://playwright.dev) and TypeScript using the **Page Object Model**. The sample suite targets the public demo shop https://www.saucedemo.com.

## Project structure

```
├── playwright.config.ts        # Browsers, reporters, retries, baseURL, artifacts
├── .env.example                # Environment variables (copy to .env)
├── src/
│   ├── pages/                  # Page objects
│   │   ├── BasePage.ts         # Shared navigation/assertion helpers
│   │   ├── components/         # Reusable page fragments (HeaderComponent)
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts     # Info, Overview and Complete steps
│   │   └── index.ts            # Barrel export
│   ├── fixtures/
│   │   └── test-fixtures.ts    # Extended `test` that injects page objects
│   ├── test-data/              # Users, products, data builders
│   └── utils/helpers.ts        # Generic helpers (price parsing, random data)
└── tests/                      # Spec files: what is tested, no selectors
```

## Getting started

```bash
npm install
npx playwright install        # download browsers
cp .env.example .env          # optional: override defaults
npm test
```

## Running tests

| Command | Description |
| --- | --- |
| `npm test` | All tests, all browsers |
| `npm run test:chromium` | Chromium only |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:regression` | Tests tagged `@regression` |
| `npm run test:headed` | With a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:debug` | Step through with the inspector |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | TypeScript type check |

Switch environments with `ENV`: `ENV=staging npm test` loads `.env.staging`.

## Design conventions

- **Page objects own locators and actions; specs own assertions about the business flow.** Page objects may expose small assertion helpers (`expectOnPage`, `expectError`) for repeated checks.
- **Locators** prefer `getByTestId` (configured to the `data-test` attribute) and `getByRole`. No XPath or brittle CSS.
- **Fixtures, not `new`:** specs receive page objects via fixtures from `src/fixtures/test-fixtures.ts`. The `loggedInPage` fixture handles login for tests that need it.
- **Components** model UI shared across pages (e.g. `HeaderComponent`) and are composed into page objects.
- **Test data** lives in `src/test-data`; use builders such as `buildCustomer({ postalCode: '' })` for variations.
- **Tags** (`@smoke`, `@regression`) go in test titles and are filtered with `--grep`.

## Adding a new page

1. Create `src/pages/MyPage.ts` that extends `BasePage` and sets `path`.
2. Declare locators in the constructor and add action methods.
3. Export it from `src/pages/index.ts` and register a fixture in `test-fixtures.ts`.
4. Use it in a spec: `test('...', async ({ myPage }) => { ... })`.

## Reports and debugging artifacts

- HTML report: `playwright-report/`
- JUnit XML (for CI): `test-results/junit.xml`
- Screenshots and video are kept on failure; a trace is recorded on the first retry. Open a trace with `npx playwright show-trace <trace.zip>`.
