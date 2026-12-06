# T8. Reflection (400-600 words)

## From first prompt to launch

My project began with a broad idea: to create a personal portfolio that met the TSIS 01 Software Engineering requirements rather than only making a visually attractive page. I first identified the required sections, the three target languages, the need for responsive behavior, and the public contact boundaries. This prevented the project from becoming a collection of unrelated web elements. I used Bolt.new for the initial vibe-coding stage and then GitHub Copilot in VS Code to review and modify the repository.

The initial implementation produced a static portfolio with HTML, CSS, and JavaScript. I treated AI-generated code as a starting point, not as an unquestioned answer. I reviewed its structure, moved user-facing text into a translation dictionary, and checked whether the existing section IDs and test attributes remained usable. This was important because the project had to work in the browser, not merely look complete in source code.

During implementation, I added the public GitHub and Outlook links and then expanded the Intro into a name, tagline, and short paragraph. I supplied all three languages explicitly and verified the text instead of relying on machine translation at runtime. Later, I reviewed the mobile header because an open menu could obscure content and create a confusing browsing experience. The final CSS also introduced restrained accent and contact-card styling without changing personal facts or other sections.

## What I verified

Testing covered Kazakh, Russian, and English; Education and Subjects navigation; 375 px layout; contact links; language persistence; keyboard access; browser storage failure; HTTPS; and deployment. The repository contains screenshots and a test matrix, but several test states still require a live rerun and must be reported honestly rather than inferred from screenshots. A second person tested the site on a Redmi 17 phone and reported no problems. The evidence includes screenshots in the repository. I also checked that the public deployment loads over HTTPS and that no private documents or secrets appear in the public source.

## Remaining limitations

The portfolio is intentionally static, so it has no database, form handling, or authentication. The GitHub and Outlook links are external services and therefore depend on those platforms remaining available. The free hosting subdomain can also depend on the provider's account conditions. Finally, the browser stores only the selected language. It does not collect analytics or maintain a server-side user profile.

## Next improvement

My next improvement would be to make Projects more evidence-based by adding real project names, screenshots, technologies, and repository links. I would also expand the existing test log when deployment or browser behavior changes. Most importantly, I would keep a continuous record of AI prompts, accepted suggestions, corrections, and rejected changes. This would make the AI workflow easier to audit and would help preserve a clear relationship between requirements, implementation decisions, tests, and deployment evidence.

## Word count

Approximately 510 words.

