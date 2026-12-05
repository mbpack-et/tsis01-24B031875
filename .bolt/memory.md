# Project memory

## Product intent & audience

- Personal student website (v0.1 foundation built) — single-page static site for Niyaz Mamedov, 3rd-year KBTU student, major: Information Networks.
- Audience: public visitors; trilingual (Kazakh, Russian, English).
- Hosting: InfinityFree htdocs — contents of `src/` must work as a direct static upload.

## Brand personality & voice

- Clean, minimal, personal but professional tone.
- Strict accuracy: only user-supplied facts; no invented achievements, grades, or skill-level claims. Missing info shown as marked TODOs.

## Visual design & UX direction

- Light theme, single blue accent, simple cards, subtle fade-in animations gated behind `prefers-reduced-motion`.
- Education rendered as a vertical timeline with blue markers; subjects and project as simple cards.
- Mobile-first responsive; no horizontal scrolling at 375px; hamburger menu with `data-testid="menu"`.
- Accessibility: semantic HTML, keyboard navigable, visible focus, good contrast, alt text on all images.
- Sections carry `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy.

## Decisions, constraints & rationale

- Stack locked: plain HTML/CSS/vanilla JS; no React, Vite, TypeScript, npm, build step, backend, DB, auth, or analytics. Leftover Vite scaffold files removed.
- Relative paths only; no `http://` assets.
- File structure: `src/index.html`, `src/css/style.css`, `src/js/i18n.js`, `src/js/translations.js`, `src/assets/` (empty, reserved for images).
- i18n: language buttons `data-testid="lang-kk|ru|en"`; switching updates `<html lang>`, title, and meta description; persisted in localStorage with graceful degradation. Default language: Kazakh.
- Privacy statement: no phone number, address, grades, or documents; only the selected language is saved in the browser.
- v0.1 content filled in from user text: education timeline (School No. 19 Kokshetau → KBTU), five subject cards with neutral descriptions, hobbies (reading, films, video games, music, programming, computer architecture), achievements (school olympiads, KBTU admission), project = this website (three languages, responsive, built with AI in Bolt), plans (grow in IT).
- Earlier placeholder tokens (`[NAME]`, etc.) resolved by v0.1 content; only contact link remains.
- Not visually verified in a browser; user advised to check 375px width and language switching after upload.

## Open questions & assumptions

- Public contact HTTPS link — contact section is a marked TODO awaiting the user's URL.
- Default language assumed Kazakh — confirm if Russian or English should be default.
- Light/blue theme assumed; dark or alternate accent unconfirmed.
- Any future images for `src/assets/` (currently empty).