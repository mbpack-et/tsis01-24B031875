# T7. AI workflow and agentic review

## AI tools

- Initial website generation and design: Bolt.new
- Code review and repository edits: GitHub Copilot in VS Code
- Public AI evidence is retained under `ai/` and includes one record for each interaction category required by the assignment.

## Context given to the agent

The AI received the project requirements, the static HTML/CSS/JavaScript repository, the public contact details, the three-language requirement, privacy constraints, and the 375 px mobile acceptance criterion. The agent was asked to preserve existing section IDs and `data-testid` attributes and to avoid adding unsupported personal facts.

## Saved interaction log

| ID | Category | Interaction summary | Outcome |
| --- | --- | --- | --- |
| AI-01 | Planning | Defined the personal portfolio structure, required sections, three languages, and deployment workflow. | Accepted as the initial implementation plan. |
| AI-02 | Implementation | Added the GitHub and Outlook links to the Contact section and multilingual translations. | Accepted after browser verification. |
| AI-03 | Testing | Tested the project at 375 px and identified anchor/menu behavior. | Accepted; led to the mobile regression check. |
| AI-04 | Debugging | Fixed the sticky mobile header overlap and menu closing behavior. | Corrected and accepted. |
| AI-05 | Refactoring | Updated only the Intro with separate name, tagline, and paragraph text in all languages. | Accepted after checking text and overflow. |
| AI-06 | Review | Reviewed project structure and proposed visual improvements for Intro and Contact cards. | Reviewed; one design proposal was intentionally rejected. |

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Use GitHub and Outlook links in the Contact section | Accepted | Both links are public and match the approved privacy list | `src/index.html`, browser contact check |
| R-02 | Replace the Intro greeting with name, tagline, and paragraph | Accepted | It follows the exact requested content and localizes fully | `src/js/translations.js`, `src/index.html`, T-01 to T-03 |
| R-03 | Make contact entries rectangular content cards | Accepted | It improves scanability and touch usability at 375 px | `src/css/style.css`, T-06 |
| R-04 | Close the mobile menu after link/language selection and add a header stacking fix | Accepted and corrected | Browser results showed the menu could remain open or overlap content; the close helper and z-index/anchor offsets were applied | `src/js/i18n.js`, `src/css/style.css` |
| R-05 | Add project imagery or decorative hero assets | Rejected | No images or third-party assets were supplied, and the requirement did not need extra downloaded media | `LICENSES.md`, privacy inventory |

## Accepted, corrected, and rejected summary

- Accepted suggestions: R-01, R-02, R-03.
- Accepted and corrected suggestion: R-04.
- Rejected suggestion: R-05.

The repository therefore documents at least three accepted suggestions, one corrected suggestion, and one rejected suggestion. It does not claim that every screenshot or Bolt.new chat response was exported.

## Human verification

The AI output was not accepted blindly. The student verified the browser result, translated text, language switching, 375 px layout, contact URLs, and mobile menu behavior. External facts were limited to the supplied profile and public contact links.
