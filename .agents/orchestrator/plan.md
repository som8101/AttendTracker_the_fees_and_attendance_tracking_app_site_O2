# Project Plan: AttendTracker SaaS Landing Page

## Architecture & Code Layout
The landing page will be a single-page application built on top of Next.js App Router, using Tailwind CSS and Framer Motion.
Key components and directories:
- `src/app/page.js`: Main landing page coordinate, imports section components.
- `src/app/layout.js`: Global layout containing SEO metadata, fonts, header, footer, and body layout.
- `src/app/globals.css`: Tailwind configuration and global styles (Tailwind CSS v4).
- `src/components/`: Directory for section components:
  - `Hero.js`: Section 1 (Hero with mobile mockup and CTAs)
  - `PainPoints.js`: Section 2 (Register vs. AttendTracker comparison table)
  - `Features.js`: Section 3 (6 feature cards)
  - `ProductShowcase.js`: Section 4 (Interactive showcase mockup with tabs and animations)
  - `Benefits.js`: Section 5 (Time/effort savings grid)
  - `Upsell.js`: Section 6 (White-labeled app customization upsell)
  - `DemoVideo.js`: Section 7 (Demo video placeholder, pulse animations, modal demo walkthrough)
  - `WhyChoose.js`: Section 8 (Stats grid)
  - `FAQ.js`: Section 9 (Accordion UI queries)
  - `BookingForm.js`: Section 10 (Final CTA, demo booking form with React state and success modal)
  - `Navbar.js` / `Footer.js`: Layout utilities

## Interface Contracts & Shared Data
- **Screenshots Mapping**:
  - `Dashboard` tab -> `/add-student-screenshot.png`
  - `Attendance` tab -> `/attendance-screenshot.png`
  - `Fees` tab -> `/fees-screenshot.png`
  - `Dues` tab -> `/dues-screenshot.png`
  - `Timetable` tab -> `/add-class-screenshot.png`
- **CTAs & Links**:
  - WhatsApp: `https://wa.me/918101020522?text=Hi%20AttendTracker,%20I%20am%20interested%20in%20a%20free%20demo%20for%20my%20coaching%20center.`
  - Booking Form state: captures `{ name: string, phone: string, institute: string }` and opens a success modal overlay.
- **Color Palette**:
  - Primary: `#10B981` (emerald-500)
  - Secondary: `#059669` (emerald-600)
  - Emerald gradients, dark/light premium SaaS accents.

## Milestones

| # | Milestone Name | Scope | Dependencies | Status |
|---|----------------|-------|--------------|--------|
| 0 | E2E Testing Track | Write E2E test harness and Tier 1-4 tests, write `TEST_READY.md`. | None | IN_PROGRESS (54a4c4f2-a6a3-4d29-8bdc-33f25391a0ba) |
| 1 | Setup & Layout | Install dependencies (`framer-motion`, icon library if any), setup metadata, Navbar, Footer, layout. | None | IN_PROGRESS (5f776edd-dcb9-44a1-bb3e-a92d98d063d7) |
| 2 | Hero & Pain Points | Section 1 (Hero layout + static screenshots) & Section 2 (Comparison tables). | M1 | PLANNED |
| 3 | Features & Showcase | Section 3 (6 cards) & Section 4 (Interactive product showcase mockup with Framer Motion animations). | M2 | PLANNED |
| 4 | Benefits, Upsell & Why Choose | Section 5 (Savings grid), Section 6 (Custom white-label visual callout), Section 8 (Stats grid). | M3 | PLANNED |
| 5 | Demo & FAQ | Section 7 (Play pulse animation, simulated demo walkthrough modal) & Section 9 (Accordion UI). | M4 | PLANNED |
| 6 | Final CTA & Booking Form | Section 10 (Form state, WhatsApp CTAs, validation, gorgeous success modal). | M5, M0 | PLANNED |
