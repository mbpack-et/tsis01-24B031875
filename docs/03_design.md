# T3. Software design

## Sitemap

```text
Home / Intro
├── Education
├── Subjects
├── Activities
├── Projects
├── Future Plans
├── Contact
└── Privacy

Global navigation
└── Kazakh / Russian / English language switch
```

The detailed diagram is available at `docs/diagrams/sitemap.mmd`.

## Wireframes

### Desktop

```text
+----------------------------------------------------------+
| Logo / Name                         Menu / Nav / Languages|
+----------------------------------------------------------+
| Intro: name, tagline, paragraph                          |
+----------------------------------------------------------+
| Education timeline                                        |
+----------------------------------------------------------+
| Subjects cards grid                                       |
+----------------------------------------------------------+
| Activities / Projects / Future plans                      |
+----------------------------------------------------------+
| Contact cards                                             |
+----------------------------------------------------------+
| Privacy                                                   |
+----------------------------------------------------------+
| Footer                                                    |
+----------------------------------------------------------+
```

### Mobile, 375 px

```text
+--------------------------------+
| Name                  [Menu]   |
+--------------------------------+
| Intro                          |
| name                           |
| tagline                        |
| paragraph                      |
+--------------------------------+
| Education                      |
+--------------------------------+
| Subjects cards                 |
+--------------------------------+
| Activities / Projects / Plans  |
+--------------------------------+
| Contact cards (single column)  |
+--------------------------------+
| Privacy                        |
+--------------------------------+
```

## UML diagrams

- Use-case diagram: `docs/diagrams/use-case.mmd`
- Component diagram: `docs/diagrams/component.mmd`

## Architecture and page structure

The project is a static three-layer frontend:

- HTML: semantic page structure and stable `data-i18n` / `data-testid` hooks
- CSS: layout, responsive behavior, visual states, and mobile navigation
- JavaScript: translation dictionaries and runtime language switching

There is no backend, database, authentication system, or build-time framework. The browser loads `index.html`, CSS, and JavaScript directly; the Python HTTP server is used only for local validation.

## Navigation

The desktop navigation is a horizontal list. At widths of 640 px and below, JavaScript toggles a mobile menu from the Menu button. Selecting a link or language closes the menu. Escape also closes the menu. Section anchors use smooth scrolling and account for the sticky header.

## Language switching

`i18n.js` reads `SITE_TRANSLATIONS` from `translations.js`, finds `[data-i18n]` elements, and replaces text using nested keys. Arrays are rendered through `[data-i18n-array]`. The initial language is saved in `localStorage` or defaults to Kazakh.

## Storage

Only the key `site-lang` is stored. It is optional: if `localStorage` is blocked or unavailable, the page continues to work and switching still applies for the current visit.

## Design decisions and trade-offs

| Decision | Benefit | Trade-off | Rationale |
| --- | --- | --- | --- |
| Static HTML/CSS/JavaScript instead of React or a framework | Fast loading, simple deployment, and no build step | Manual translation and DOM updates | The assignment is a small single-page portfolio and does not require framework complexity. |
| Shared `translations.js` instead of separate pages | All languages use the same layout and stable section IDs | Translating a key incorrectly affects every language switch | The implementation stays compact and synchronized. |
| Sticky mobile header with an expandable menu | Navigation remains reachable while scrolling | It consumes screen space and requires anchor offset handling | The portfolio has eight sections and needs mobile navigation. |
| Contact cards instead of plain text | Scannable links and clear touch targets | Uses more vertical space on mobile | It improves clarity and usability at 375 px. |

## Reused components

- Card styling for Subjects and Projects
- Timeline styling for Education
- Reusable contact list/card component
- Shared page language switch and localization function

