# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Growing Iranian businesses and companies that need a custom mobile application (sales, booking, service), website, or dedicated admin panel without agency middlemen.
- **Secondary:** Startups building an initial MVP, organizations/field teams needing Offline-First or ERP-integrated apps, and existing product owners needing refactoring or performance upgrades.
- **Internal Operator:** Saeed Dastras (site owner) managing portfolio case studies, SEO articles, FAQs, testimonials, brand settings, media uploads, and client leads via `/admin`.

## Product Purpose

Convert visiting Iranian clients into direct 15-minute consultations and structured project inquiries for mobile (Flutter, Native Android Kotlin/Java) and web (Next.js) development, while building organic search authority through a Persian technical blog and giving the owner full self-service content control through `/admin`.

Success is measured by qualified client leads entering via the scenario-driven project inquiry flow or direct messaging channels (Telegram, WhatsApp, phone), and effortless owner updates without code edits.

## Positioning

- **Direct solo senior engineer:** Clients work directly with سعید دسترس (Saeed Dastras) rather than going through agency account managers, markups, or junior handoffs.
- **Full mobile + web execution by one engineer:** Unified delivery across cross-platform Flutter, Native Android (Kotlin/Java), and Next.js web/admin panels.
- **Deep engineering reliability:** Proven focus on Offline-First mobile architecture, Clean Architecture, and high stability.
- **Transparent, low-risk end-to-end delivery:** Friendly initial consultation, milestone-based weekly testable demos, guidance through Iranian and global app-store publishing (CafeBazaar, Myket, Google Play), and 100% source-code ownership from day one.

## Operating Context

- 100% RTL Persian (`fa-IR`, `dir="rtl"`) web experience used on both mobile and desktop by Iranian business owners and technical decision-makers.
- Local development runs on `http://localhost:3000` (`npm run dev`, Next.js App Router) backed by MySQL 8 and Prisma ORM.
- Clients typically arrive cautious about hidden costs or agency bureaucracy; they expect a warm, approachable introduction, a clear view of how collaboration works from consultation to delivery, and an immediate way to start a project inquiry based on their real situation.

## Capabilities and Constraints

- **Public web capabilities:** Landing/conversion home (`/`), case study detail pages (`/portfolio/[slug]`), RTL technical Markdown blog with LTR code blocks (`/blog`, `/blog/[slug]`), dynamic sitemap and robots.
- **Admin CMS (`/admin`):** Authenticated dashboard managing brand settings, hero photo and PDF uploads (`/api/upload`), portfolio projects, SEO blog posts, experiences/testimonials, FAQs, and project inquiries inbox.
- **Confirmed product constraints:**
  - Present strictly as a solo senior developer (not an agency or team) for now.
  - No pricing tables, starting-price tiers, or interactive price calculators (Iranian software project pricing depends heavily on feature scope and is discussed transparently after consultation).
  - No fake/decorative charts or fabricated metrics.
  - Preserve the scenario-driven project order experience (accessible immediately at the entrance and in `#contact`) and the friendly, transparent collaboration journey (consultation to contract, milestones, and delivery).
  - All public copy, bio, hero portrait/business photo, portfolio items, testimonials, FAQs, blog posts, and contact links must remain editable via `/admin`.
- **Open decisions (undecided):**
  - Final production domain, hosting target, and live contact handles/phone number (currently placeholders).
  - Optional downloadable lead-magnet PDF asset (upload slot exists in `/admin/settings`, real PDF not yet provided).

## Brand Commitments

- **Brand name:** سعید دسترس (Saeed Dastras) — solo personal brand.
- **Voice:** Natural, warm, direct, and flexible Persian; approachable to non-technical business owners while credibly senior to technical decision-makers.
- **Volunteered binding constraints:** Warm, non-dark tone; prominent personal brand identity in the opening view featuring founder/business photography and engaging motion.

## Evidence on Hand

- **Runnable codebase:** Next.js 15 App Router, TypeScript, Tailwind CSS v4, Prisma 6, MySQL 8 (`src/app/`, `src/components/public/`, `src/components/admin/`, `prisma/schema.prisma`).
- **Temporary placeholders (NOT real evidence — owner will replace via `/admin`):**
  - Seeded case studies in `prisma/seed.ts` (Enterprise Offline SFA, Multi-Tenant SaaS Laundry, Personal Accounting Flutter App) and generated showcase images (`public/images/project-sfa.jpg`, `public/images/project-saas.jpg`, `public/images/project-finance.jpg`).
  - Generated portrait and studio visuals (`public/images/founder-brand.jpg`, `public/images/hero-studio.jpg`).
  - Seeded testimonials, career timeline entries, blog articles, and placeholder contact links/phone (`09150000000`, `@saeeddastras`).
- **Absences not to fabricate:** No verified client logos, real client quotes, live store download statistics, or published pricing claims exist yet. Keep showcase/testimonial sections CMS-driven and never invent new claims or metrics.

## Product Principles

- **Business outcomes over résumé lists:** Present capabilities around client problems solved and smooth collaboration, not a static CV.
- **Human trust on first contact:** Make Saeed's solo identity, warmth, and direct access unmistakable from the opening screen.
- **Scenario-first conversion:** Let visitors enter by their real situation (new app, website/panel, or improving an existing product) instead of hunting for a contact form or fighting a price calculator.
- **Honest transparency over false precision:** Show how the collaboration actually works step by step instead of displaying arbitrary prices or decorative graphs.
- **Full owner control:** Keep every piece of public copy, media, and lead workflow controllable through `/admin`.

## Accessibility & Inclusion

- Full Persian RTL (`lang="fa"`, `dir="rtl"`) across desktop and mobile viewports, with explicit LTR (`dir="ltr"`) isolation for code blocks, URLs, phone numbers, and technical identifiers.
- Mobile-first layout without horizontal scroll traps, clipped content, or overlapping floating controls, plus clear keyboard focus and semantic HTML landmarks.
