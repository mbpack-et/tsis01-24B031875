# Agent instructions

## Scope

- Work only in this repository on the TSIS 01 personal portfolio project.
- The website source is in `src/`: HTML in `index.html`, styles in `css/style.css`, and JavaScript in `js/`.
- Keep multilingual content synchronized in Kazakh (`kk`), Russian (`ru`), and English (`en`) in `src/js/translations.js`.
- Preserve existing `data-i18n` and `data-testid` attributes unless the user explicitly requests a change.
- Do not add personal or private information. Keep public contact links limited to GitHub and Outlook.

## Commands

```powershell
cd "C:\Users\Professor\Documents\GitHub\tsis01--24B031875-"
python -m http.server 5500 --directory src
```

Open `http://localhost:5500` after starting the server.

## Conventions

- Use semantic HTML and accessible links and controls.
- Keep CSS responsive, especially for widths of 375 px and below.
- Keep JavaScript small and framework-free unless the project requirements change.
- Store user-facing text in `src/js/translations.js`.
- Use HTTPS for external links and hosted assets.
- Make focused edits and do not change unrelated sections.
- Update `README.md` when setup or project structure changes.

## Acceptance criteria

- `src/index.html`, `src/css/style.css`, and `src/js/` contain a valid, runnable static website.
- The page includes Home, Education, Subjects, Activities, Projects, Future Plans, Contact, and Privacy sections.
- Switching between `kk`, `ru`, and `en` updates the complete interface.
- The layout works on desktop and at a 375 px mobile viewport without horizontal overflow.
- GitHub and Outlook links point to the configured public contacts.
- Mobile navigation opens, closes, and remains readable.
- The public repository contains no passwords, private keys, secrets, or private personal data.
- External platforms, URLs, and assets use HTTPS.
