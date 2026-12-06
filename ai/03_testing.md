# AI Interaction 03: Testing

- Tool: GitHub Copilot in VS Code and Playwright browser tools
- Model: MAI Code 2 Flash
- Stage: Testing
- Date: 2026-12-06

## Exact prompt

`заполни папку submision` is not the testing prompt. The testing prompt was the user's screenshot report: `убери этот баг` and the attached mobile browser screenshot showing overlapping menu/content.

## Prompt summary

Inspect and validate the mobile bug, then test the corrected layout and language behavior.

## Complete response

The assistant identified sticky-header/anchor overlap as a likely problem, added header stacking and anchor offsets, added mobile menu closing behavior, and reran browser checks at 390 px and 375 px.

## Output used

- Header z-index and background rules
- Mobile menu open/close behavior
- 375 px overflow measurements

## Problems found

- Mobile header/menu could overlap content.
- The menu did not close consistently after choosing a language or link.

## Changes made

- Updated `src/css/style.css`
- Updated `src/js/i18n.js`

## Verification sources

- Browser viewports 390 px and 375 px
- `scrollWidth === clientWidth` result
- No reported HTML/CSS/JavaScript diagnostics
