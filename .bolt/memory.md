# Project memory

## Product intent & audience

- Personal student website (v0.1 = foundation only), a single-page static site.
- Audience: visitors viewing the student's public profile; trilingual (Kazakh, Russian, English).
- Target hosting: InfinityFree htdocs — files under `src/` must work as a direct static upload.

## Brand personality & voice

- Clean, minimal, personal but professional tone.
- Strict accuracy: never invent facts, achievements, subjects, projects, or links; missing info is shown as clearly marked TODO items on the page.

## Visual design & UX direction

- Defaulted (user hasn't confirmed): light theme, blue accent color.
- Subtle animations gated behind `prefers-reduced-motion`.
- Mobile-first responsive; must avoid horizontal scrolling at 375px width; hamburger menu with `data-testid="menu"`.
- Accessibility expectations: semantic HTML, keyboard navigable, visible focus, good contrast, alt text on all images.
- Sections carry `data-section` attributes: intro, education, subjects, activities, projects, plans, contact, privacy.

## Decisions, constraints & rationale

- Stack locked: plain HTML/CSS/vanilla JS only — no React, Vite, TypeScript, npm, or build step; no backend, DB, auth, or analytics.
- Relative paths only; no `http://` assets.
- File structure fixed: `src/index.html`, `src/css/style.css`, `src/js/i18n.js`, `src/js/translations.js`, `src/assets/`.
- i18n: language buttons use `data-testid="lang-kk|ru|en"`; switching updates `<html lang>` and page title/meta description; choice persisted in localStorage but site degrades gracefully if unavailable. Default language: Kazakh.
- Removed leftover Vite scaffold files (package.json, node_modules) as dead weight under the no-build constraint.
- Privacy statement (short): no phone number, home address, grades, or documents published.
- User content pending placeholders: `[NAME]`, `[MAJOR]`, `[SCHOOL]`, `[INTERESTS]`, `[PLANS]`, `[HTTPS LINK]`, `[light/dark]`, `[COLOR]`.

## Open questions & assumptions

- User's actual name, major, high school, interests, future plans, and public contact URL.
- Real lists for subjects, activities, and projects (currently TODO placeholders).
- Theme preference: light assumed; dark or another accent color unconfirmed.
- Default language assumed Kazakh — confirm if Russian or English should be default instead.