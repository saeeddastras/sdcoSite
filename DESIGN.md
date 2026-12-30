# Design System & Web/Mobile UI Standards

<!-- impeccable:design-system 1 -->

This document records the permanent typography, spacing, touch-target, and accessibility rules for `saeeddastras` (`lang="fa"`, `dir="rtl"`), aligned with Material Design 3, Apple Human Interface Guidelines, WCAG 2.2 AA, and Persian RTL typographic standards.

## 1. Persian RTL Typography (`IBM Plex Sans Arabic`)

- **Tracking:** Always `letter-spacing: 0` on Persian/Arabic text so cursive connections never tear apart. Use `dir="ltr"` with `<bdi>` for Latin identifiers, code, URLs, and phone numbers.
- **No Fake Italics:** Never apply `font-style: italic` to Persian copy; use weight (`font-semibold` / `font-bold`) or color (`#C24927` / `#0F766E`) for emphasis.
- **Scale & Line-Height (scaled up for Persian optical x-height):**
  - **Hero Display (`h1`):** `text-2xl sm:text-3xl lg:text-[36px]`, `leading-[1.35]`, `font-bold`
  - **Section Heading (`h2`):** `text-xl sm:text-2xl`, `leading-[1.35]`, `font-bold`
  - **Card / Subsection Heading (`h3`):** `text-base sm:text-[17px]`, `leading-[1.45]`, `font-bold`
  - **Primary Body / Editorial Lead:** `text-[15px] sm:text-base` (`15–16px`), `leading-[1.8]`
  - **Secondary Body / Descriptions / List Items:** `text-sm` (`14px`), `leading-[1.75]`
  - **Captions / Tags / Micro-Labels:** `text-xs` (`12px`, minimum for readable Persian copy; avoid `10px`/`11px` for readable prose)
- **Readable Measure:** Keep paragraph prose within `max-w-2xl` (~60–72ch).

## 2. Modern Minimalism & 8pt / 4pt Spacing (No Box-in-Box)

Follow contemporary software-craft minimalism (Linear, Vercel, Stripe, editorial grid):
- **Zero Nested Cards (Anti Box-in-Box):** Never place boxed/bordered cards or rounded pill boxes inside another enclosing card. Content sits directly on the page canvas, grouped by whitespace and separated by crisp `1px` hairline dividers (`border-[#E7DDD2]`).
- **Surface Restraint:** Avoid heavy drop shadows (`warm-shadow`) on informational containers; rely on surface tone transitions (`#FAF6F0` / `#FCFAF7` / `#F6EFE6`), clean `1px` hairlines, and typographic contrast.
- **Section Vertical Rhythm:** `py-16 sm:py-20` (`64px` / `80px`), separated cleanly by `border-b border-[#E7DDD2]`.
- **Section Header to Content:** `space-y-10` / `mb-10` (`40px`).
- **Grid Gutters:** `gap-8` (`32px`) between major columns; `gap-6` (`24px`) between list/grid items.
- **Tightly Coupled Micro-Spacing (4pt Grid):** `gap-2` (`8px`) or `gap-3` (`12px`) between icon and heading, `space-y-1.5` (`6px`) or `space-y-2` (`8px`) between title and subtitle.
- **Anchor Scroll Offset:** All anchored sections use `scroll-mt-24` so the sticky navbar never covers section headings.

## 3. Touch Targets, Contrast & Mobile Ergonomics

- **Touch Targets:** Every interactive button, link, tab, and accordion header must maintain at least `min-h-[44px]` (`44px` Apple HIG / `48px` Material Design 3 for primary CTAs).
- **Color Palette & WCAG AA Contrast:**
  - Warm Studio Canvas: `#FAF6F0`, `#FCFAF7`, `#F6EFE6`, borders `#E7DDD2`
  - Primary Ink: `#1C1917` (≥ 14:1 on light surfaces), Secondary Ink: `#57534E` (≥ 6.5:1)
  - Accent Terracotta: `#C24927` (buttons/pins, white text ≥ 4.7:1), `#B84321` (text links ≥ 5.2:1)
  - Accent Sage: `#0F766E` (≥ 5.4:1 on light surfaces)
- **Zero Horizontal Overflow:** Verify layouts across `390px` mobile and `1280px` desktop with zero clipped text or horizontal scrollbars.
