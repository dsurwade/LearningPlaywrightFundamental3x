# Learning Playwright Fundamental 3x

A collection of Playwright examples and practice tests covering browser automation fundamentals, including locators, assertions, browser interactions, file handling, data-driven tests, reporting, and the Page Object Model.

## Requirements

- Node.js and npm
- Chromium (installed through Playwright)

## Setup

```bash
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` if you need to configure environment-specific tests:

```bash
cp .env.example .env
```

Fill in only the values required for the tests you intend to run. The `.env` file is local and is not committed.

## Run tests

Run the full suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/19_Data_Driven_Testing/290_DDT_FAKER.spec.ts
```

The Playwright configuration runs tests in Chromium and launches the browser in headed mode by default.

## Data-driven tests

The examples in `tests/19_Data_Driven_Testing` demonstrate reading test data from JSON, CSV, Excel, YAML, MySQL, and Faker. The MySQL test requires a configured database; see `.env.example` and `tests/19_Data_Driven_Testing/test-data/seed.sql`.

## Reports

The configured reporters include the Playwright line reporter, Allure, and a custom reporter. After a run, generate and open the Allure report with:

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

Test output and generated reports are local artifacts and are excluded from Git.
