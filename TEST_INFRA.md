# Playwright E2E Test Infrastructure Specification

This document details the E2E testing infrastructure for the AttendTracker SaaS landing page.

## 1. Stack and Configuration

- **Framework**: [Playwright Test](https://playwright.dev/) (`^1.49.1`)
- **Execution Environment**: Runs locally and integrates easily with CI/CD systems.
- **Target URL**: `http://localhost:3000` (Next.js local server).

## 2. Directory Layout

All E2E tests are located in the `tests/` directory at the project root:

```text
product_sit_landing/
├── playwright.config.js      # Core Playwright configuration
├── package.json              # Script definitions and dependencies
└── tests/                    # Test suite directory
    ├── hero.spec.js          # Hero and navigation tests (T1.1-T1.5, T2.1-T2.5, T4.2)
    ├── comparison.spec.js    # Register vs AttendTracker comparison (T1.6-T1.10, T2.6-T2.8, T4.5)
    ├── features.spec.js      # Features grid and benefits copy (T1.11-T1.17, T2.9-T2.12)
    ├── showcase.spec.js      # Tabbed product showcase (T1.18-T1.20, T2.13-T2.18, T3.1)
    ├── booking.spec.js       # Lead generation form and success modal (T1.21-T1.24, T2.19-T2.22, T3.5)
    ├── faq.spec.js           # FAQ Accordion toggle (T2.23-T2.25, T3.4)
    └── integration.spec.js   # Advanced animations, SEO, build, image checks (T1.25, T3.2, T3.3, T4.1, T4.3, T4.4)
```

## 3. Configuration Details (`playwright.config.js`)

The configuration file handles:
- **Parallel Execution**: Enabled (`fullyParallel: true`) for fast feedback.
- **Browsers/Projects**:
  - **Desktop**: Chromium, Firefox, WebKit (Safari).
  - **Mobile**: Pixel 5 (Chrome), iPhone 12 (Safari).
- **Web Server Integration**: Automatically launches the local Next.js dev server using `npm run dev` and waits for it to be ready at `http://localhost:3000` before running tests.
- **Reports**: Generates a standard HTML report (`playwright-report/`) that is viewable in-browser.

## 4. Run Scripts

Available execution commands:

```bash
# Run all E2E tests across all configured browsers/devices
npm run test:e2e

# Open Playwright interactive UI runner
npm run test:e2e:ui

# Run tests in debug mode (opens inspector tool)
npm run test:e2e:debug

# View the last HTML test report
npm run test:e2e:report
```
