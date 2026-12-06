# AI Interaction 04: Debugging

- Tool: GitHub Copilot in VS Code
- Model: MAI Code 2 Flash
- Stage: Debugging
- Date: 2026-12-06

## Exact prompt

`убери этот баг`

The attached browser screenshot showed top navigation overlapping the Activities list on a mobile viewport.

## Prompt summary

Remove the mobile header/menu overlap shown in the browser.

## Complete response

The assistant traced the issue to sticky-header positioning and mobile menu behavior, changed CSS stacking/anchor offsets and menu scroll limits, and added close behavior for navigation links, language controls, and Escape.

## Output used

- `src/css/style.css`: sticky header, z-index, scroll margin, mobile menu height
- `src/js/i18n.js`: close-menu helper

## Problems found

- Header stacking could not reliably keep content below it.
- Open menu state remained visible after choosing a language.
- Anchor navigation needed a scroll offset.

## Changes made

- Added anchor scroll padding and section scroll margins.
- Increased header stacking order.
- Closed the menu after navigation and language selection.

## Verification sources

- Browser test at 390 px and 375 px
- Menu `aria-expanded="false"` after language selection
- No CSS or JavaScript diagnostics
