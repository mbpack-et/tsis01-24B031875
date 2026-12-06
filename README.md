# TSIS 01 Personal Portfolio Website

A responsive personal portfolio website created for the Software Engineering course. The site presents the student's education, subjects, activities, projects, future plans, contact details, and privacy statement in Kazakh, Russian, and English.

## Student

- Full name: Niyaz Mamedov
- Student ID: 24B031875
- Group: Tue, 16 - 19
- University: Kazakh-British Technical University (KBTU)
- Specialization: Information Networks

## Links

- Live website: https://mamedovniyaz.free.nf/
- GitHub repository: https://github.com/mbpack-et/tsis01-24B031875
- GitHub profile: https://github.com/mbpack-et
- Outlook: n_mamedov@kbtu.kz
- Release tag: `v1.0`
- AI platform: Bolt.new,Copilot 
- Analysis assistant: GitHub Copilot in VS Code

## Features

- Kazakh, Russian, and English interface
- Language selection saved in the browser with `localStorage`
- Responsive layout for desktop and mobile screens
- Mobile navigation menu
- Accessible links and controls
- GitHub and Outlook contact links
- Privacy information without phone number, address, grades, or personal documents
- Graceful language-switching behavior when browser storage is unavailable

## Website Sections

- Home / Introduction
- Education
- Subjects
- Activities
- Projects
- Future Plans
- Contact
- Privacy

## How to Run Locally

The project is a static HTML, CSS, and JavaScript website. It does not require npm or another application framework.

```powershell
cd "C:\Users\Professor\Documents\GitHub\tsis01--24B031875-"
python -m http.server 5500 --directory src
```

Open http://localhost:5500 in a browser.

## Repository Structure

```text
src/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── i18n.js
    └── translations.js

docs/
├── 04_testing.md
├── tests.csv
└── evidence/

AGENTS.md
LICENSES.md
README.md
submission.json
```

## Testing

The testing record contains 13 test cases covering multilingual behavior, navigation, responsive layout, contact links, browser storage, keyboard accessibility, compatibility, HTTPS, and deployment.

- Detailed record: [docs/04_testing.md](docs/04_testing.md)
- Test data: [docs/tests.csv](docs/tests.csv)
- Evidence: [docs/evidence](docs/evidence)

All 13 recorded cases passed during the 2026-12-06 testing round.

## Privacy and Public Information

The repository must remain public but must not contain passwords, private keys, authentication secrets, test credentials, personal documents, or undisclosed private information. Public contact information is limited to the GitHub and Outlook links listed above.

## Technologies

- HTML5
- CSS3
- JavaScript
- Python HTTP Server
- InfinityFree HTTPS hosting

## Project Metadata

Machine-readable project information is maintained in [submission.json](submission.json).
