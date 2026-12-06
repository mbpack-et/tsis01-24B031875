# T1-T8 supervision checkpoints

## 01 Requirements

- Status: Completed
- Evidence: `docs/01_requirements.md`, `docs/requirements.csv`
- Covered: objectives, audience, scope, constraints, risks, eight functional requirements, six non-functional requirements, six user stories, acceptance criteria, and two iterations
- Review: Requirements are traceable to implementation and testing identifiers.

## 02 Privacy and ethics

- Status: Completed
- Evidence: `docs/02_content_privacy.md`, `LICENSES.md`
- Covered: public/private/omitted data, sources, permissions, oversharing, copyright, false claims, and account security
- Review: No private data or downloaded media is included.

## 03 Design

- Status: Completed
- Evidence: `docs/03_design.md`, `docs/diagrams/`
- Covered: sitemap, desktop and mobile wireframes, use-case/component diagrams, navigation, storage, trade-offs, and reused components
- Review: Design decisions match the static implementation and 375 px target.

## 04 Prototype and implementation

- Status: Completed
- Evidence: `src/index.html`, `src/css/style.css`, `src/js/`
- Covered: complete portfolio sections, three languages, real contacts, responsive layout, and mobile menu
- Review: The Intro, Contact, and mobile header corrections were checked in the browser.

## 05 Quality and testing

- Status: Partially verified
- Evidence: `docs/04_testing.md`, `docs/tests.csv`, `docs/evidence/`
- Covered: language, navigation, mobile layout, keyboard, storage, HTTPS, and deployment test definitions
- Review: T-13 was tested by a friend on Redmi 17 and remains PASS. T-10 compares Microsoft Edge with Google Chrome and remains recorded as PASS.

## 06 AI review

- Status: Completed
- Evidence: `docs/05_ai_review.md`, `ai/`
- Covered: Planning, implementation, testing, debugging, refactoring, review, accepted/fixed/rejected suggestions
- Review: AI output was verified by the student before implementation and deployment.

## 07 Deployment

- Status: PASS for public browser verification; release tag status remains NOT VERIFIED
- Evidence: `docs/06_deployment.md`, public URL, Playwright audit screenshots
- Public URL: https://mamedovniyaz.free.nf/
- Review: The deployed page was verified in a browser over HTTPS on 2026-12-06.

## 08 Final release

- Status: NOT VERIFIED until a final commit and tag are created
- Release tag: `v1.0` is requested metadata, but no local Git tag was found
- Repository: https://github.com/mbpack-et/tsis01-24B031875
- Pending manual actions: final commit, optional explicit tag creation, public repository verification, submission files, and Microsoft Forms entry

