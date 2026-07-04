# Original User Request

## Initial Request — 2026-06-20T21:38:27Z

Build a premium, modern, conversion-focused SaaS landing page for "AttendTracker", a coaching center management app, using Next.js, Tailwind CSS, and Framer Motion. The target audience includes coaching centers, private tutors, tuition teachers, and small educational institutes.

Working directory: `c:/Users/Somnath Gorai/product_sit_landing`
Integrity mode: development

## Requirements

### R1. Next.js App Routing and Tech Stack
- The application must be built using Next.js (App Router), Tailwind CSS, and Framer Motion.
- All styles should be clean and premium, drawing inspiration from modern SaaS products like Stripe, Notion, or Linear.

### R2. Page Sections
The landing page must contain the following 10 sections:
1. **Hero**: Headline, subheadline, checklist benefits, "Book Free Demo" and "WhatsApp Now" CTAs, and a responsive mobile mock-up utilizing the uploaded screenshots flanked by floating UI cards.
2. **Pain Points**: "Register vs. AttendTracker" comparison tables illustrating registers, missed fees, timetable confusion, batch chaos, etc.
3. **Features**: 6 premium cards representing Swipe Attendance, Fee Management, Pending Fee Dashboard, Weekly Timetable, Extra Classes, and Cloud Backup.
4. **Product Showcase**: An interactive mockup container with tabs (Dashboard, Attendance, Fees, Dues, Timetable) that updates the displayed screenshot on hover/click with transition animations.
5. **Benefits**: Grid section explaining time/effort savings for teachers ("Spend More Time Teaching. Less Time Managing.").
6. **Personalized App Upsell**: Visually highlighted premium section illustrating white-labeled versions of the app for specific institutes (custom name, logo, and branding).
7. **Demo Video**: Visual placeholder with custom play button pulse animations and a modal or interactive simulated demo walkthrough.
8. **Why Choose AttendTracker**: Clean statistics grid cards focusing on simple interface, cloud sync, efficiency, and built-for-teachers positioning.
9. **FAQ**: Accordion UI answering common queries (target audience, customization, mobile support, pricing, etc.).
10. **Final CTA & Booking Form**: Conversion block containing a demo request form (captures name, phone, institute name, and stores it in local React state with a gorgeous success confirmation modal/state) and primary WhatsApp CTAs.

### R3. SEO, Responsiveness, and Performance
- The landing page must be mobile-first and fully responsive.
- Include proper SEO tags (title, meta description, structured schema) and use semantic HTML.
- Fast loading speed with optimized image components.

---

## Verification Resources
- The 5 uploaded product screenshots are available in the public folder:
  - `add-class-screenshot.png`
  - `add-student-screenshot.png`
  - `attendance-screenshot.png`
  - `dues-screenshot.png`
  - `fees-screenshot.png`

---

## Acceptance Criteria

### Technical Compilation & Build
- [ ] The command `npm run build` compiles successfully without any TypeScript, Next.js, or ESLint errors.

### Responsiveness & Design Polish
- [ ] Responsive navigation works on mobile, tablet, and desktop widths.
- [ ] No overflow horizontal scrollbars on standard viewport widths.
- [ ] Uses primary `#10B981` and secondary `#059669` emerald gradients with clean typography.

### Interactive Functionality
- [ ] Clicking tabs in Section 4 changes the screenshots inside the mobile device mockup with smooth transitions.
- [ ] Accordion items in Section 9 toggle open and closed.
- [ ] Submitting the booking form in Section 10 triggers a success confirmation modal/state, capturing user inputs locally without reloading.
- [ ] "WhatsApp Now" buttons link to `https://wa.me/918101020522` with a pre-filled interest message.
