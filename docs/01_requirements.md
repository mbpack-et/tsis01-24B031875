# T1. Requirements baseline

## Project purpose

The project is a multilingual personal portfolio for Niyaz Mamedov, a third-year KBTU student majoring in Information Networks. It demonstrates the complete Software Engineering process: requirements, privacy, design, implementation, testing, AI-assisted development, deployment, and reflection.

## Target audience

- Academic evaluator and TSIS 01 instructor
- Potential employers or internship supervisors
- Fellow students and visitors interested in the author's education and skills

## User goals

- Understand who Niyaz Mamedov is and his educational background
- Review subjects, activities, projects, and future plans
- Switch between Kazakh, Russian, and English
- Open public GitHub and Outlook contact links
- Use the website on desktop and mobile devices

## Scope

The deployed website includes Home, Education, Subjects, Activities, Projects, Future Plans, Contact, and Privacy sections. Authentication is not required. The public project has no user accounts, forms, database, or server-side application.

## Functional requirements

| ID | Requirement |
| --- | --- |
| FR-01 | The website shall display an introduction with the student's name and a short professional tagline. |
| FR-02 | The Education section shall show KBTU, the Information Networks major, and previous School No. 19. |
| FR-03 | The Subjects section shall list studied subjects and short descriptions. |
| FR-04 | The Activities section shall present hobbies and achievements. |
| FR-05 | The Projects section shall present project information. |
| FR-06 | The Future Plans section shall describe the student's career direction. |
| FR-07 | The Contact section shall provide the GitHub and Outlook links. |
| FR-08 | The user shall be able to switch the complete interface to Kazakh, Russian, or English. |

## Non-functional requirements

| ID | Requirement |
| --- | --- |
| NFR-01 | The layout shall remain usable at 375 px viewport width without horizontal overflow. |
| NFR-02 | The public deployment shall use HTTPS. |
| NFR-03 | The static pages shall use semantic HTML and accessible controls. |
| NFR-04 | Navigation shall remain readable on desktop and mobile devices. |
| NFR-05 | The implementation shall use no server-side framework or dependency-heavy build for the core website. |
| NFR-06 | The selected language shall persist across reloads where browser storage is available. |

## User stories and acceptance criteria

| ID | User story | Acceptance criteria |
| --- | --- | --- |
| US-01 | As a visitor, I want a clear introduction so I can understand the student's profile. | AC-01: Given the Home section is open, When the page renders, Then the name, tagline, and paragraph are visible. |
| US-02 | As an evaluator, I want to review education so I can confirm KBTU and the major. | AC-02: Given the Education section is open, When the page renders, Then KBTU, the major, and School No. 19 are visible. |
| US-03 | As a recruiter, I want to inspect subjects so I can understand the skill area. | AC-03: Given the Subjects section is open, When the page renders, Then subject titles and descriptions are visible. |
| US-04 | As a mobile visitor, I want responsive navigation so I can reach every section. | AC-04: Given the viewport is 375 px wide, When the mobile menu is used, Then sections remain reachable without horizontal overflow. |
| US-05 | As a visitor, I want public contact links so I can connect professionally. | AC-05: Given the Contact section is open, When GitHub or Outlook is selected, Then the corresponding public destination opens. |
| US-06 | As a multilingual visitor, I want language switching so I can read the site comfortably. | AC-06: Given a language is selected, When the page updates and reloads, Then the selected KK, RU, or EN interface is retained. |
| US-07 | As a visitor, I want activities, projects, and future plans in one site. | AC-07: Given those sections exist, When the page is loaded, Then all supplied content sections are visible. |
| US-08 | As a privacy-conscious visitor, I want to understand published information. | AC-08: Given the Privacy section is open, When the page renders, Then the privacy statement is visible. |
| US-04 | As a keyboard-only visitor, I want accessible controls. | AC-09: Given keyboard navigation is used, When Tab and Enter are used, Then controls remain usable and focus is visible. |
| US-06 | As a visitor with restricted browser storage, I want language switching to remain usable. | AC-10: Given browser storage is blocked, When a language is selected, Then switching works for the current visit. |
| US-04 | As a visitor, I want secure public delivery. | AC-11: Given the public site is opened, When HTTP and HTTPS are checked, Then HTTPS works without insecure or missing assets. |
| US-04 | As a mobile visitor, I want the deployed site to work on a real device. | AC-12: Given the deployed site is opened on a real device, When all sections load, Then deployed content and assets work. |

## Constraints

- No paid subscription or proprietary platform payment is required.
- The public content must not include a phone number, home address, grades, documents, or secrets.
- External resources and public URLs must use HTTPS.
- The repository must remain public and easy to run locally.

## Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Browser storage is unavailable | Language preference is not saved | The site detects the error and continues in the selected language for the current visit. |
| Incorrect or outdated personal facts | Misrepresentation | Public content is limited to information supplied for the assignment. |
| Mobile layout overflow | Poor usability | Responsive CSS and 375 px testing. |
| Deployment files placed in the wrong directory | Default hosting page appears | Verify `index.html`, `css/`, and `js/` inside the public directory. |
| Copyright or asset misuse | Academic and licensing risk | No downloaded photos or third-party icon assets are used. |

## Exclusions

- No authentication or personal accounts
- No content management system
- No database or server-side processing
- No paid hosting or third-party analytics
- No private personal details

## Backlog and iterations

### Iteration 1: Baseline implementation

Created the static structure, required sections, initial three-language text, navigation, and basic responsive styling.

### Iteration 2: Quality and presentation improvements

Added the detailed Intro content, real GitHub and Outlook links, mobile bug fixes, language persistence checks, contact cards, and the Intro accent. The implementation was then reviewed and tested on desktop and mobile viewports.

