# AttendTracker Landing Page E2E Test Suite Analysis & Design

This document details the E2E test plan and setup recommendations for the AttendTracker SaaS landing page. It is structured as an opaque-box E2E testing blueprint mapped to the system requirements outlined in [ORIGINAL_REQUEST.md](file:///c:/Users/Somnath%20Gorai/product_sit_landing/ORIGINAL_REQUEST.md).

---

## 1. Codebase Structure Review

The current project is a Next.js (App Router) application. Below is the structural summary:

- **Framework**: Next.js `16.2.9` (App Router)
- **Runtime Dependencies**: React `19.2.4`, React DOM `19.2.4`
- **Styling**: Tailwind CSS `^4` (with `@tailwindcss/postcss`)
- **Main Files**:
  - [package.json](file:///c:/Users/Somnath%20Gorai/product_sit_landing/package.json): Defines scripts, runtime and dev dependencies.
  - [src/app/layout.js](file:///c:/Users/Somnath%20Gorai/product_sit_landing/src/app/layout.js): Configures Google fonts (Geist Sans, Geist Mono) and wraps children with Tailwind layout classes.
  - [src/app/globals.css](file:///c:/Users/Somnath%20Gorai/product_sit_landing/src/app/globals.css): Global styles and Tailwind directive imports.
  - [src/app/page.js](file:///c:/Users/Somnath%20Gorai/product_sit_landing/src/app/page.js): The main page component (currently a default Next.js template).
  - [public/](file:///c:/Users/Somnath%20Gorai/product_sit_landing/public/): Contains static product screenshots for mockups:
    - `add-class-screenshot.png`
    - `add-student-screenshot.png`
    - `attendance-screenshot.png`
    - `dues-screenshot.png`
    - `fees-screenshot.png`

---

## 2. Core Features (N = 5)

Based on the required sections in `ORIGINAL_REQUEST.md`, we identify **N = 5 core features** of the AttendTracker landing page:

1. **Hero & Call-to-Actions (CTAs)**: Main entry point including the benefit checklist, primary button "Book Free Demo", secondary WhatsApp button (wa.me link), and mockup visual assets.
2. **Pain Points Comparison Table**: Comparison layout juxtaposing legacy pen-and-paper or registers with AttendTracker features (e.g., registers, missed fees, timetables, batch chaos).
3. **Core Feature Grid & Benefits**: Presentation of the 6 core features (Swipe Attendance, Fee Management, Pending Fee Dashboard, Weekly Timetable, Extra Classes, Cloud Backup) and the "Spend More Time Teaching. Less Time Managing." value-proposition benefits.
4. **Interactive Product Showcase**: Simulated mobile/desktop device container with tabs (Dashboard, Attendance, Fees, Dues, Timetable) that switch screenshots on click/hover with animations.
5. **Lead Generation Form, FAQ Accordion & personalized Upsell**: Interactive lead capture form (name, phone, institute name) with local React state submission, success modal, FAQ interactive accordion, and Personalized App Upsell showcase.

---

## 3. Four-Tier E2E Test Suite Blueprint

This plan outlines **60 distinct tests** (Tier 1: 25, Tier 2: 25, Tier 3: 5, Tier 4: 5) to comprehensively test the landing page under Playwright.

### Tier 1: Visual and Structural Sanity (25 Tests)
*Ensures all required elements exist in the DOM, are visible, and have correct default text/placeholders.*

| Test ID | Core Feature | Element / Target | Test Objective & Selector / Text |
| :--- | :--- | :--- | :--- |
| **T1.1** | Hero & CTAs | Hero Title | Verify presence and visibility of main H1 heading containing "AttendTracker". |
| **T1.2** | Hero & CTAs | Hero Subheadline | Verify the main subheadline describing coaching management. |
| **T1.3** | Hero & CTAs | Benefit Checklist | Check that the checklist contains at least 3 distinct benefit items. |
| **T1.4** | Hero & CTAs | Primary CTA Button | Verify button `[data-testid="hero-demo-cta"]` is visible and reads "Book Free Demo". |
| **T1.5** | Hero & CTAs | Secondary CTA Button | Verify button `[data-testid="hero-whatsapp-cta"]` is visible and reads "WhatsApp Now". |
| **T1.6** | Pain Points | Section Title | Verify the header for Section 2: "Register vs. AttendTracker". |
| **T1.7** | Pain Points | Table Columns | Verify table headers: "Traditional Register" vs "AttendTracker". |
| **T1.8** | Pain Points | Pain Point Row 1 | Verify row element comparing paper attendance tracking vs. swipe attendance. |
| **T1.9** | Pain Points | Pain Point Row 2 | Verify row comparing manual fee tracking vs. pending fee notifications. |
| **T1.10** | Pain Points | Pain Point Row 3 | Verify row comparing batch timetable confusion vs. digital weekly schedules. |
| **T1.11** | Features Grid | 6 Feature Cards | Verify there are exactly 6 feature card elements under `[data-testid="features-grid"]`. |
| **T1.12** | Features Grid | Swipe Attendance | Verify the first card has a title containing "Swipe Attendance". |
| **T1.13** | Features Grid | Fee Management | Verify the second card has a title containing "Fee Management". |
| **T1.14** | Features Grid | Dues Dashboard | Verify the third card has a title containing "Pending Fee Dashboard". |
| **T1.15** | Features Grid | Weekly Timetable | Verify the fourth card has a title containing "Weekly Timetable". |
| **T1.16** | Features Grid | Extra Classes | Verify the fifth card has a title containing "Extra Classes". |
| **T1.17** | Features Grid | Cloud Backup | Verify the sixth card has a title containing "Cloud Backup". |
| **T1.18** | Product Showcase | Showcase Container | Verify showcase tab navigation container `[data-testid="showcase-tabs"]` exists. |
| **T1.19** | Product Showcase | Showcase Image | Verify a responsive mockup image is rendered with a fallback source. |
| **T1.20** | Product Showcase | Showcase Tabs | Check that five tabs exist: Dashboard, Attendance, Fees, Dues, Timetable. |
| **T1.21** | Lead Gen & FAQ | Form Container | Verify the demo request form `[data-testid="booking-form"]` is present. |
| **T1.22** | Lead Gen & FAQ | Form Input - Name | Check name input `input[name="name"]` is present with correct placeholder. |
| **T1.23** | Lead Gen & FAQ | Form Input - Phone | Check phone input `input[name="phone"]` is present. |
| **T1.24** | Lead Gen & FAQ | Form Input - Institute| Check institute name input `input[name="instituteName"]` is present. |
| **T1.25** | Lead Gen & FAQ | Upsell Section | Verify the personalized white-labeled app section `[data-testid="upsell-section"]` is visible. |

---

### Tier 2: Functional Correctness, Input Validation & Edge Cases (25 Tests)
*Tests behavioral interactions, link validity, form errors, and simple tab switching.*

| Test ID | Core Feature | Test Scenario | Action & Expected Outcome |
| :--- | :--- | :--- | :--- |
| **T2.1** | Hero & CTAs | WhatsApp Link URL | Grab `href` from WhatsApp CTA; assert it starts with `https://wa.me/918101020522` and contains a URL-encoded pre-filled message. |
| **T2.2** | Hero & CTAs | Demo CTA Anchor | Click "Book Free Demo" in Hero; assert page viewport scrolls to target `#booking-form` using scroll position verification. |
| **T2.3** | Hero & CTAs | Logo Link | Click top logo; assert window location remains at homepage/scrolls to top. |
| **T2.4** | Hero & CTAs | Checklist Icons | Verify benefit checklist utilizes SVG tags and doesn't load broken image icons. |
| **T2.5** | Hero & CTAs | Section Navigation | If sticky header links exist, verify clicking them scrolls to respective sections. |
| **T2.6** | Pain Points | Comparison Colors | Assert AttendTracker column uses emerald green classes (`bg-emerald-*` or `text-emerald-*`) and Register column uses muted/red colors. |
| **T2.7** | Pain Points | Layout Breakpoint | Verify comparison table displays as list or stacked rows on viewport width 375px. |
| **T2.8** | Pain Points | Highlight Row Hover | Hover over a comparison row; check if custom hover borders or backgrounds apply. |
| **T2.9** | Features Grid | Card Hover Shift | Verify feature cards shift vertically (e.g. `hover:-translate-y-1` or scale changes) via bounding box CSS checks. |
| **T2.10** | Features Grid | Cloud Sync Details | Assert Cloud Backup description mentions features like "real-time sync" or "automatic backup". |
| **T2.11** | Features Grid | Why Choose Stats | Find statistics cards in Section 8; verify statistics numbers are readable and distinct. |
| **T2.12** | Features Grid | Benefits Copy | Assert Benefits section header matches "Spend More Time Teaching. Less Time Managing." exactly. |
| **T2.13** | Product Showcase | Hover/Click Dashboard | Click "Dashboard" tab; verify mock image src attribute contains `add-student-screenshot.png`. |
| **T2.14** | Product Showcase | Hover/Click Attendance | Click "Attendance" tab; verify mock image src attribute contains `attendance-screenshot.png`. |
| **T2.15** | Product Showcase | Hover/Click Fees | Click "Fees" tab; verify mock image src attribute contains `fees-screenshot.png`. |
| **T2.16** | Product Showcase | Hover/Click Dues | Click "Dues" tab; verify mock image src attribute contains `dues-screenshot.png`. |
| **T2.17** | Product Showcase | Hover/Click Timetable | Click "Timetable" tab; verify mock image src attribute contains `add-class-screenshot.png`. |
| **T2.18** | Product Showcase | Active Tab Highlighting| Assert the active tab has distinct styling class (e.g., bg-emerald-500, active class) not present on sibling tabs. |
| **T2.19** | Lead Gen & FAQ | Form Submit Blank | Click submit on booking form with empty inputs; assert form displays native or custom HTML validation error (e.g., "required"). |
| **T2.20** | Lead Gen & FAQ | Invalid Phone Format | Fill name and institute name, enter alphabetic characters in phone input; assert input blocks letters or displays error on submit. |
| **T2.21** | Lead Gen & FAQ | Success Modal Close | Submit valid form, click close button on success modal; assert modal is removed from DOM or hidden (`aria-hidden="true"`). |
| **T2.22** | Lead Gen & FAQ | Local State Validation | Submit valid form; assert no full-page reload occurs by checking window.performance navigation type or state persistence. |
| **T2.23** | FAQ Accordion | Toggle Item 1 | Click first FAQ header; assert panel expands and `aria-expanded` is set to `true`. |
| **T2.24** | FAQ Accordion | Toggle Collapse | Click expanded FAQ header again; assert panel collapses and `aria-expanded` is `false`. |
| **T2.25** | FAQ Accordion | Multi-item Toggle | Expand FAQ item 2, then click FAQ item 3; verify correct panels are displayed (or accordion auto-collapses previous if single-expand is set). |

---

### Tier 3: Advanced UI Interactions, Animations, and Transitions (5 Tests)
*Tests Framer Motion animations, transitions, and media modals.*

- **T3.1: Product Showcase Slide/Fade Transition**
  - *Objective*: Verify image transitions in Section 4 are animated rather than instantaneous.
  - *Action*: Select a tab (e.g. "Attendance"). Click another tab ("Fees").
  - *Verification*: Wait for motion class or check that screenshot opacity/transform coordinates transition over a non-zero time (e.g. using `window.getComputedStyle` over a 150ms timeout).
- **T3.2: Custom Demo Play Button Pulse Animation**
  - *Objective*: Verify play button pulse animation runs in the Demo Video section.
  - *Action*: Target the SVG play button `[data-testid="play-button"]`.
  - *Verification*: Verify it contains animation classes like `animate-pulse` or custom CSS keyframes.
- **T3.3: Interactive Demo Walkthrough Modal**
  - *Objective*: Verify clicking the play button launches the interactive walkthrough.
  - *Action*: Click play button in Section 7.
  - *Verification*: Verify custom modal backdrop overlays the page and mock video/walkthrough loads.
- **T3.4: FAQ Accordion Expand Transition**
  - *Objective*: Check that the accordion content height transitions smoothly.
  - *Action*: Click FAQ Accordion header.
  - *Verification*: Check if height goes from `0` to auto / specific height using style tracking during transition.
- **T3.5: Form Success Modal Scale/Fade Entry**
  - *Objective*: Verify that the success modal enters with an animation scale/fade.
  - *Action*: Enter valid credentials in Name, Phone, and Institute, click "Request Demo".
  - *Verification*: Wait for the modal dialog to appear; assert presence of Framer Motion entrance CSS classes.

---

### Tier 4: Environmental, Performance, SEO & Cross-Browser Verification (5 Tests)
*Tests compilation, responsiveness, accessibility, and performance metrics.*

- **T4.1: Production Build Compilation Check**
  - *Objective*: Ensure that Next.js project is fully ready for deployment.
  - *Action*: Run `npm run build` as a programmatic check.
  - *Verification*: Assert build process yields zero errors and exits with code 0.
- **T4.2: Mobile Navigation Drawer (Viewport Width < 768px)**
  - *Objective*: Verify responsive hamburger menu behavior.
  - *Action*: Resize viewport to `375x667`. Check if navigation links hide and hamburger menu button appears. Click hamburger.
  - *Verification*: Assert that drawer navigations slide into view and links are clickable.
- **T4.3: Meta Tags & SEO Schema**
  - *Objective*: Verify required SEO data exists in head.
  - *Action*: Parse HTML header tags.
  - *Verification*: Assert `<title>` contains "AttendTracker", `<meta name="description">` exists and is non-empty, and JSON-LD structured schema script is present.
- **T4.4: Next.js Image Optimization & Layout Shift**
  - *Objective*: Prevent Cumulative Layout Shift (CLS) on primary landing assets.
  - *Action*: Query image tags like `/add-student-screenshot.png`.
  - *Verification*: Check that all `<img>` tags generated by Next.js contain `width`, `height`, and appropriate loading priorities or placeholders.
- **T4.5: Theme Gradient & Overflow Check**
  - *Objective*: Ensure no horizontal scrolling exists and CSS styles are consistent.
  - *Action*: Page evaluation script to get `document.documentElement.scrollWidth`.
  - *Verification*: Assert `scrollWidth` matches `window.innerWidth` (no horizontal overflow). Check if `#10B981` to `#059669` gradient exists in main page wrapper class names.

---

## 4. Playwright Setup & Run Recommendation

To integrate Playwright into the AttendTracker project, the following additions are recommended:

### A. Add DevDependencies to package.json
Install Playwright test runner:
```bash
npm install -D @playwright/test
npx playwright install --with-deps
```

Modify [package.json](file:///c:/Users/Somnath%20Gorai/product_sit_landing/package.json) to add execution scripts:
```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "test:e2e:debug": "playwright test --debug",
  "test:e2e:report": "playwright show-report"
}
```

### B. Playwright Configuration File
Create [playwright.config.js](file:///c:/Users/Somnath%20Gorai/product_sit_landing/playwright.config.js) in the project root:

```javascript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    /* Mobile Devices */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
  /* Run the local dev server before starting the tests */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
```

### C. Recommended Folder Structure
For organizing the tests, create a dedicated `tests/` folder in the root directory:
```text
product_sit_landing/
├── playwright.config.js
├── package.json
├── src/
└── tests/
    ├── hero.spec.js        # Tests Tier 1 & 2 for Hero and general navigation
    ├── comparison.spec.js  # Tests for Register vs AttendTracker comparison
    ├── features.spec.js    # Tests feature cards and statistics
    ├── showcase.spec.js    # Tests interactive screenshots & tabs
    ├── booking.spec.js     # Tests Form, FAQ accordions & success modal
    └── integration.spec.js # Tier 3 and Tier 4 advanced integrations
```

---

## 5. Summary & Best Practices

- **Locators Strategy**: Use resilient Playwright locators such as `page.getByRole()`, `page.getByLabel()`, and explicit test IDs (`data-testid`) instead of fragile CSS selector paths like `.main > div:nth-child(2) > button`.
- **Aria Roles**: Ensure the FAQ Accordion headers use `aria-expanded` and correct button roles so they can be asserted with `page.getByRole('button', { name: 'FAQ Question...' })`.
- **Form Interception**: Since the form state is stored locally, assert that the form submission triggers a modal by waiting for the dialog's locator to become visible, verifying that the input values persist or clear according to client requirements.
- **Scroll Handling**: For anchor link scrolling, use `page.waitForFunction` or assert section visibility after clicking the CTA.
