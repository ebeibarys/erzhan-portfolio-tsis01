# Erzhan Beibarys - original personal portfolio

Original light/cobalt portfolio for the Software Engineering TSIS #01 assignment. HTML5 + Tailwind browser CDN + local CSS + vanilla JavaScript. English, Kazakh and Russian; a browser-only educational request walkthrough; no backend, authentication, forms or private media.

Public profile: https://github.com/ebeibarys

Published source repository: https://github.com/ebeibarys/erzhan-portfolio-tsis01

Live free hosting: https://24b031745.freedev.app/. Hosted language/width/navigation/lab/keyboard checks and a mobile performance run are in evidence/hosted/.

## Structure

```text
dist/                 # only these contents go to htdocs
  index.html
  assets/{styles.css,app.js,locales.js,mark.svg}
docs/                 # T1-T8 sources, inventory, translation CSV, review, editable UML
docs/diagrams/        # rendered UML
evidence/             # actual checks, screenshots, first usable source archive
reports/              # report and partial AI evidence
scripts/serve.cjs
tests/verify.cjs
```

## Local use

Open dist/index.html, or run `node scripts/serve.cjs` and visit http://127.0.0.1:4174/. No build step is required. The static host cannot run a Spring/Node backend.

For verification install Playwright in a separate development environment (`npm install playwright`), make it available to Node and install Edge/Chrome or adjust the channel. Run `node --check dist/assets/app.js`, `node --check dist/assets/locales.js` and `node tests/verify.cjs`. Automated browser evidence records the test environment; it does not certify accessibility. axe-core is a separate development-only audit, not shipped to visitors.

## AI workflow and ownership

See docs/ai-workflow.md for actual partial dialogue evidence and outstanding requirements. AI helped with planning, implementation, translations, tests and an in-process review. Do not claim independent review or six complete exchanges until supported by actual records. Keep the first usable source snapshot and all genuine failures. Do not copy another student's identity/content/evidence.

## Privacy and release

No private ID in page content; the requested ID-based domain discloses it in the URL. Only language preference is optionally stored by project code. InfinityFree may set a verification cookie and require JavaScript on first visit; Tailwind CDN and external GitHub receive ordinary requests. Browser CDN is development-oriented; local styles preserve presentation if blocked.

Create a free InfinityFree account; upload only dist CONTENTS into htdocs, verify HTTPS/all locales/mobile/lab/paths and record launch URL and commit. Do not upload this source archive, reports, account data or credentials. Follow docs/deployment.md.

## Work remaining

Confirm KBTU/school wording, completed subjects, achievements and all translations; record two real supervision checkpoints, another-person usability/manual accessibility checks, six full genuine AI exchanges with personal evaluations, personal review/revision and approval of the included 400-600 word AI-assisted reflection draft, and owner approval of the final submission. Hosted checks/performance are recorded; the coursework human-evidence gaps remain explicit. Missing claims are omitted, not fabricated. See docs/owner-confirmation.md.


Launch: 12 hosted language/width cases passed, nine translated lab states, anchors, persistence and keyboard skip-link checked. Mobile Lighthouse performance: 97/100 (single independent run; provider redirect warning retained). Source code commit: c3f9bee045a092feb66489b2016a0330bfc18879.

Reflection draft: docs/reflection-draft.md. Its body contains 492 words; personal approval remains pending.
