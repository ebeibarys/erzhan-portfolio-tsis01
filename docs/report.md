# Software Engineering - TSIS #01

Erzhan Beibarys | Information Systems | KBTU (shared assignment context; owner confirmation pending) | 6 December 2026

Status: original trilingual portfolio published at https://24b031745.freedev.app/ with source at https://github.com/ebeibarys/erzhan-portfolio-tsis01. Local checks, hosted browser checks and a new mobile Lighthouse run are recorded. Missing personal content and human assessment evidence remain pending. This project uses a new design and separately authored code/content/documentation. No prior student's tests, biography, dialogue or approval are presented as Erzhan's work.

## T1. Requirements baseline and Agile plan

### Audience, goals, scope and constraints

Audience: supervising teacher, classmates and potential collaborators. Visitor goals: identify Erzhan, understand education and experience, read a suitable language, inspect learning direction and find a public contact. Owner goals: learn to review AI-assisted code, publish truthful original work and explain engineering decisions.

In scope: one static page with profile, generic school, barista experience, gaming, backend learning direction, self-reported intermediate level, future goal, public GitHub, privacy note and conceptual request walkthrough. Three complete dictionaries share stable section anchors. KBTU follows the shared assignment context; owner must confirm it.

Constraints: free InfinityFree/subdomain only; HTML5, Tailwind CDN, local CSS and vanilla JS; no purchases; all documentation/code identifiers English, site copy en/kk/ru. No private photos, grades, documents, address, phone or account details. The student identifier is absent from body content; using it as the requested subdomain makes it visible in the URL.

Exclusions: real backend/database, authentication, private media, uploads, forms, tracking, commerce, employment details, invented projects/awards and unconfirmed course lists. The backend illustration is an educational browser-only model. Missing required personal content is a tracked gap, not grounds to invent it.

Risks: unconfirmed courses/awards and official school wording; imperfect translations; accidental disclosure through domain/source; CDN failure/reset conflict; provider first-visit JS/cookie/caching; delayed account setup; missing supervision/human tests. Mitigations: owner-confirmation log, local style fallback, safe text updates/storage, explicit provider disclosure, real test evidence, separate htdocs package and honest pending status.

### Functional requirements

| ID | Requirement | Priority | Acceptance |
| --- | --- | --- | --- |
| FR-01 | Present Erzhan Beibarys and a truthful introduction. | Must | AC-01 |
| FR-02 | Present KBTU, Information Systems and the generic school name; flag official wording for owner confirmation. | Must | AC-02 |
| FR-03 | Present gaming and supplied barista work experience without employer, dates or invented claims. | Must | AC-03 |
| FR-04 | Present intermediate level, backend interest and ambition to become a good programmer; distinguish plans from completed work. | Must | AC-04 |
| FR-05 | Translate content, metadata, document language and accessible section labels fully into English, Kazakh and Russian. | Must | AC-05 |
| FR-06 | Remember only a supported language preference where storage works; tolerate blocked/corrupt storage. | Should | AC-06 |
| FR-07 | Provide section navigation, skip link and back-to-top. | Must | AC-07 |
| FR-08 | Provide public GitHub contact and repository links; no private contact details. | Must | AC-08 |
| FR-09 | Offer a three-step educational request walkthrough, explicitly browser-only with no backend. | Could | AC-09 |
| FR-10 | Explain locale storage, hosting browser checks, external links and CDN requests. | Must | AC-10 |
| FR-11 | Add truthful completed subjects and achievements after owner confirmation, or an owner-approved explicit none statement. | Must; blocked | AC-11 |

### Non-functional requirements

| ID | Quality | Measurable target | Acceptance |
| --- | --- | --- | --- |
| NFR-01 | Responsiveness | No document overflow at 320, 375, 768 and 1440 CSS px in all locales. | AC-12 |
| NFR-02 | Usability | Consistent section order, native controls, selected locale/step visible; another person completes 3 tasks unassisted. | AC-13 |
| NFR-03 | Accessibility | Target WCAG 2.1 AA: keyboard, focus, names, landmarks, reflow, text spacing, 200% resize, contrast and reduced motion. Automated scans alone cannot certify conformance. | AC-14 |
| NFR-04 | Privacy | No private photos, identifiers in page body, grades, documents, passwords, employer details, analytics or personal contact data. | AC-10 |
| NFR-05 | Security | Valid hosted HTTPS, no mixed content or secrets; no input HTML, login simulation, upload endpoints or form data. | AC-15 |
| NFR-06 | Performance | Own dist assets under 100KB; hosted mobile Lighthouse target at least 90, recorded with conditions or a documented exception. CDN cost is separate. | AC-16 |
| NFR-07 | Maintainability | Separated copy/style/behaviour, equal locale keys, readable instructions, editable UML and meaningful Git commits. | AC-17 |
| NFR-08 | Resilience | Essential local English content/navigation survive disabled JavaScript/CDN; blocked storage cannot stop switching. Provider first-visit JavaScript requirements are disclosed separately. | AC-18 |

### User stories and acceptance criteria

| Story | User story | Given / When / Then | Trace |
| --- | --- | --- | --- |
| US-01 | As a visitor, I want to identify the author and education. | AC-01 / AC-02: Given the home page, when I read the introduction and Profile, then Erzhan, KBTU, Information Systems and the supplied generic school appear. | FR-01, FR-02 |
| US-02 | As a visitor, I want an accurate picture of experience and interests. | AC-03: Given Profile, when I read it, then gaming and barista work appear without an invented employer or work dates. | FR-03 |
| US-03 | As a mentor, I want learning goals distinguished from proven experience. | AC-04: Given Learning, when I inspect it, then intermediate level, backend direction and the goal appear; future skills are labelled plans. AC-11: Given confirmed owner information, when courses/achievements are added, then only those facts appear; until then this acceptance remains blocked. | FR-04, FR-11 |
| US-04 | As a reader of kk/ru/en, I want the complete page in my language. | AC-05: Given any section and step, when I choose each locale, then copy, labels, title, description and html.lang change while hash/focus and selected step are preserved. AC-06: Given a supported stored locale, when I reload, then it restores; unsupported/storage-denied cases fall back safely. | FR-05, FR-06 |
| US-05 | As a keyboard visitor, I want predictable navigation. | AC-07: Given the top of the page, when I Tab/Enter, then I can skip to main, follow anchors and return to top with visible focus and no trap. | FR-07 |
| US-06 | As a collaborator, I want a public contact method and clear privacy boundaries. | AC-08: Given Contact, when I open the profile, then it is the intended HTTPS GitHub account. AC-10: Given the note and source, when inspected, then storage/providers are disclosed and prohibited content is absent. | FR-08, FR-10, NFR-04 |
| US-07 | As a curious visitor, I want to understand the illustrative request flow. | AC-09: Given the lab, when I choose Receive/Process/Respond, then one selected state and the matching explanation appear in the active locale, announced politely, with no network request. | FR-09 |
| US-08 | As a mobile or assistive-technology visitor, I want usable content. | AC-12: Given each target width/locale, when rendered, then there is no horizontal document overflow. AC-13: Given a task session, when another person locates education, switches language and finds contact, then all three tasks finish without help. AC-14: Given keyboard/screen-reader/zoom/spacing/contrast checks, when evaluated, then applicable WCAG criteria pass or defects are documented. | NFR-01 to NFR-03 |
| US-09 | As the owner, I want a reproducible, secure release. | AC-15: Given the hosted release/source, when inspected, then valid TLS and no mixed content/secrets are recorded. AC-16: Given source sizes and hosted Lighthouse, when measured, then budget/score meet targets or an exception is recorded. AC-17: Given the repository, when following README, then code/checks/UML can be understood and reproduced. AC-18: Given local JavaScript/CDN/storage failures, when loading, then graceful fallback works; hosted provider differences are documented. | NFR-05 to NFR-08 |

ID convention: FR behaviour; NFR quality; US user goal; AC stable acceptance criterion; BL backlog; TC test; CP supervision; CH change; RV review. Keep IDs stable when requirements change.

### Two iterations and prioritised backlog

Iteration 1: baseline/content boundaries, original composition, semantic fallback and UML. Exit: reviewable source and explicit unconfirmed facts. Iteration 2: multilingual behaviour, interactive walkthrough, responsive/accessibility checks, review, publishing and evidence. Exit: technical checks plus confirmed content, actual hosted evidence and required human records; this exit is not yet fully met. Iterations describe planned and actual development slices, not fabricated teacher meetings.

| ID | Iteration | Priority | Item | Trace | Current status |
| --- | --- | --- | --- | --- | --- |
| BL-01 | 1 | Must | Baseline, fact verification, inventory | FR-01 to FR-04, FR-11 | Implemented baseline; missing facts pending |
| BL-02 | 1 | Must | Original white/cobalt layout and original diagrams | FR-01 to FR-04, NFR-01 | Implemented |
| BL-03 | 1 | Must | Semantic fallback HTML, navigation and privacy | FR-07, FR-10, NFR-04 | Implemented |
| BL-04 | 1 | Must | Use-case, component and sequence UML | NFR-07 | Prepared |
| BL-05 | 2 | Must | Complete en/kk/ru dictionaries and safe storage | FR-05, FR-06 | Implemented; human language review pending |
| BL-06 | 2 | Could | Browser-only request walkthrough | FR-09 | Implemented |
| BL-07 | 2 | Must | Responsive, fallback, keyboard and automated accessibility checks | NFR-01, NFR-03, NFR-08 | Automated checks recorded; human checks pending |
| BL-08 | 2 | Must | Review, privacy scan and fixes | NFR-04, NFR-05 | Label/cascade/motion fixes recorded |
| BL-09 | 2 | Must | GitHub source and free InfinityFree release | FR-08, NFR-05, NFR-07 | Published; hosted evidence recorded |
| BL-10 | 2 | Must | Completed subjects and achievements, approved factual wording | FR-11 | Blocked: owner input |
| BL-11 | 2 | Must | Two real supervision checkpoints and another-person task test | AC-13, AC-14 | Pending human participation |
| BL-12 | 2 | Must | Six authentic AI exchanges, personal reflection and launch evidence | NFR-07 | Partial; never reuse another student's evidence |

### Change log and supervision


| ID | Trigger | Change | Evidence / trace |
| --- | --- | --- | --- |
| CH-01 | New requester instructions | Separate author, original light/cobalt composition and request-path illustration; no copy of prior student source/evidence. | Baseline; FR-01 to FR-04 |
| CH-02 | User clarification: barista is work experience | Represent as generic experience; omit employer/dates. | FR-03, inventory |
| CH-03 | Preview showed tiny heading after CDN loaded | Put heading typography in components layer so framework reset cannot overwrite it. | RV-01, TC-04/TC-11 |
| CH-04 | Actual initial axe reports | Accessible names contain visible EN/RU/KK codes. | RV-02, before/after scan JSON |
| CH-05 | In-process motion review | Stop flow after four seconds; honour reduced motion. | RV-03, TC-09 |

These are requester/development changes, not supervision changes. CP-01/CP-02 are pending; append real teacher-directed change entries only after actual feedback.


| ID | Planned review | Actual date / supervisor feedback | Resulting change | Status |
| --- | --- | --- | --- | --- |
| CP-01 | Baseline, truthful content, originality and privacy | Not yet supplied | No teacher-directed change claimed | Pending |
| CP-02 | Working multilingual site, tests, accessibility and release | Not yet supplied | No teacher approval claimed | Pending |

After each real meeting, append the exact feedback summary, changed FR/NFR/backlog IDs, decision, commit and follow-up checks. Do not backdate or fill these rows with AI-generated approval.

## T2. Content, privacy and ethics

| Element | Language(s) | Source | Owner | Classification |
| --- | --- | --- | --- | --- |
| Name/introduction | en, kk, ru | Supplied by requester for Erzhan; AI-assisted wording | Erzhan Beibarys | public |
| University/major | en, kk, ru | KBTU from shared assignment context; IS supplied; owner reconfirmation pending | Erzhan Beibarys | public |
| Generic school | en, kk, ru | Supplied generic school label; no number/location | Erzhan Beibarys | public |
| Gaming | en, kk, ru | Supplied interest | Erzhan Beibarys | public |
| Barista experience | en, kk, ru | Supplied; explicitly confirmed as work experience | Erzhan Beibarys | public |
| Level/direction/future goal | en, kk, ru | Intermediate/backend/become a good programmer supplied; learning plan AI-assisted | Erzhan Beibarys | public |
| Completed subjects | all planned | Not supplied; do not borrow another student's subjects | Erzhan Beibarys | omitted |
| Achievements | all planned | Not supplied; no invented awards | Erzhan Beibarys | omitted |
| Formal extracurriculars | all planned | Not supplied; gaming is informal interest only | Erzhan Beibarys | omitted |
| Public professional contact | en, kk, ru | GitHub owner ebeibarys observed after manual account sign-in | Erzhan Beibarys / GitHub | public |
| LinkedIn | all | No URL supplied | Erzhan Beibarys | omitted |
| EB mark/request-path art/coffee and game motifs | language-neutral + translated labels | Original SVG, HTML and CSS authored in this project with AI assistance | Project author for Erzhan | public |
| Private portraits/group photos | all | None used; no permissions collected | Potential photographers/subjects | omitted |
| Certificates/grades/documents | all | None used; no certificate claims | Potential issuing bodies / Erzhan | omitted |
| Passwords/tokens/hosting admin details | not applicable | Account service UI; never part of artifacts | Account holder | private |
| Student identifier | URL only | User supplied for assignment hosting subdomain; not in page content | Erzhan Beibarys | omitted from page; public only through chosen URL |
| Locale preference | not user-authored copy | Only optional localStorage key erzhan.portfolio.locale | Visitor device | private |
| Screenshots/test output | en, kk, ru | Generated from this project; no account UI screenshots | Project author | public |

Complete key-level content inventory: docs/translations.csv contains all 75 keys and their en/kk/ru values. docs/content-inventory.csv records source/ownership/classification. All dictionaries have equal key sets. Translations preserve meaning but require the owner's language review. No third-party photo/icon/certificate is used. Obtain explicit subject/photographer permission before adding any third-party photo; classify it before publication. Do not use private images without real server-side access control, which is excluded here.

Originality: new composition, new EB artwork, independent copy and independently generated source; no name-swapped copy of the prior portfolio. AI assistance is disclosed; the owner must understand and evaluate the work. Barista experience does not establish particular professional skills, dates or employer. Future backend topics are ambitions, not completed projects.

## T3. Software design and UML

Design: semantic static HTML offers English fallback; local CSS supplies responsive layout and finite optional motion; locales.js contains fixed dictionaries; app.js owns locale and conceptual-step state. No server application, authentication or database. Optional localStorage contains a locale only. External boundaries are static hosting, Tailwind CDN and deliberate GitHub navigation.

Decisions: DEC-01 static architecture fits free hosting; DEC-02 complete shared-key dictionaries and textContent prevent HTML injection; DEC-03 native wrap navigation avoids hidden mobile menus; DEC-04 educational walkthrough makes learning direction concrete without inventing a real backend; DEC-05 original code-native artwork avoids photo/privacy/licensing issues; DEC-06 finite motion plus reduced-motion support.

### Use-case model

![ Use-case model ](../docs/diagrams/use-case.png)

Editable PlantUML: docs/uml/use-case.puml.

```plantuml
@startuml
title Erzhan portfolio - use cases
left to right direction
actor Visitor
actor "Keyboard visitor" as Keyboard
actor "Portfolio owner" as Owner
rectangle "Static portfolio" {
 usecase "Read profile and learning goals" as Read
 usecase "Choose kk / ru / en" as Language
 usecase "Explore request walkthrough" as Lab
 usecase "Follow public GitHub link" as Contact
 usecase "Navigate using keyboard" as Nav
 usecase "Maintain truthful public content" as Edit
}
Visitor --> Read
Visitor --> Language
Visitor --> Lab
Visitor --> Contact
Keyboard --|> Visitor
Keyboard --> Nav
Owner --> Edit
note right of Lab : Educational browser-only model\nNo real API or database
@enduml
```

### Component/architecture model

![ Component/architecture model ](../docs/diagrams/components.png)

Editable PlantUML: docs/uml/components.puml.

```plantuml
@startuml
title Erzhan portfolio - component architecture
left to right direction
actor Visitor
node "Visitor browser" {
 component "index.html\nsemantic English fallback" as HTML
 component "styles.css\nresponsive design + motion" as CSS
 component "locales.js\nen / kk / ru dictionaries" as Copy
 component "app.js\nlanguage + walkthrough state" as App
 database "Optional localStorage\nlocale only" as Store
}
node "InfinityFree free hosting" {
 artifact "htdocs: static dist files" as Host
}
cloud "jsDelivr\nTailwind browser CDN" as CDN
cloud "Public GitHub\nprofile and repository" as GitHub
Visitor --> HTML
Host --> HTML : HTTPS files
HTML --> CSS
HTML --> App
App --> Copy : reads copy
App --> HTML : textContent + metadata
App --> Store : safe get / set
CDN --> HTML : optional framework reset
HTML --> GitHub : external links
note bottom of Host : Provider may require a first-visit\nJavaScript browser verification cookie.
note bottom of App : Walkthrough state is in memory.\nNo backend, authentication or input submission.
@enduml
```

### Interaction sequence

![ Interaction sequence ](../docs/diagrams/language-sequence.png)

Editable PlantUML: docs/uml/language-sequence.puml.

```plantuml
@startuml
title Erzhan portfolio - language and walkthrough interaction
actor Visitor
participant "Language button" as Button
participant "app.js" as App
participant "locales.js" as Copy
participant "DOM + metadata" as DOM
database "localStorage" as Store
Visitor -> Button : choose locale
Button -> App : switchLanguage(value)
App -> App : allow supported locale or use en
App -> Copy : read dictionary
Copy --> App : text and accessible labels
App -> DOM : update textContent, title, description, lang
App -> DOM : keep selected request step; update its text
App -> DOM : set locale and step aria-pressed
App -> Store : try set locale
alt storage available
 Store --> App : preference saved
else storage blocked
 Store --> App : exception caught; page remains usable
end
note over Button,DOM : No navigation/reload is triggered.\nSection hash and button focus are preserved.
Visitor -> App : select Receive / Process / Respond
App -> DOM : update polite live-region explanation
note right of DOM : No request is sent to an API.
@enduml
```

## T4. Vibe-coded implementation

The implementation is ready in dist/. Its original visual direction uses white/cobalt, editorial typography, a request-path illustration, asymmetric profile cards and an educational lab. All local assets are code-native; there are no downloaded photos/fonts.

```text
dist/index.html
dist/assets/styles.css
dist/assets/locales.js
dist/assets/app.js
dist/assets/mark.svg
scripts/serve.cjs
tests/verify.cjs
docs/ + evidence/ + reports/
```

Serve using `node scripts/serve.cjs`; local address http://127.0.0.1:4174/. No build is required. Upload only dist contents to htdocs. app.js only changes fixed text, metadata, pressed states and the selected-step explanation; it does not send API requests or collect input.

First usable source is preserved in evidence/first-usable-output.zip, before the accessible-name/motion fixes. Git history distinguishes implementation from fixes/docs; no retroactive development history is invented.

## T5. Multilingual and accessible experience


Reference: https://www.w3.org/TR/WCAG21/ (consulted 6 December 2026). This is a target/checklist, not a conformance statement.

- [x] One h1, logical section headings, main/nav/header/footer landmarks; meaningful link text.
- [x] Skip-to-main link and focusable main; native keyboard links/buttons, no custom cursor or scroll interception.
- [x] Visible focus styles; selected language/step uses aria-pressed plus visible styling.
- [x] Accessible language names contain the visible EN/RU/KK codes; each language button has its own lang.
- [x] html.lang, metadata and all text/accessibility-label keys change with locale.
- [x] Polite atomic live region announces the walkthrough explanation; decorative marks use aria-hidden.
- [x] Illustration has a translated descriptive accessible name and a visible caption explaining its limitations.
- [x] Body text >=16px, meaningful secondary text >=14px; buttons >=44px high; wrapping/mobile layouts.
- [x] Local no-JS fallback; controls are hidden until behaviour attaches.
- [x] Decorative motion stops after four seconds and is absent under prefers-reduced-motion.
- [x] Automated no-overflow at 320/375/768/1440, all three locales.
- [x] Six axe scans after fixes: zero selected WCAG 2.1 A/AA violations; incomplete contrast items require manual review.
- [ ] Human screen-reader reading order, names, announcements and language pronunciation.
- [ ] 200% text resize, 400% browser zoom / 320px reflow and prescribed text spacing without loss.
- [ ] Human contrast inspection including diagram text, focus boundaries and hover/pressed states.
- [ ] Keyboard focus visibility and not hidden by sticky header at every section and viewport.
- [ ] Another-person usability tasks and translation proofreading.

Palette: body #14213d on white; secondary #4e5c72 on white or #f6f8fd; primary #1648df on white; white on #1648df. These choices require measured/manual review, especially composited decoration. No audio/video, drag, pointer-only interaction, input form or time-limited task is present.

### Language-switching implementation

```javascript
(() => {
  'use strict';
  const copies = window.PORTFOLIO_COPY;
  if (!copies || !copies.en) return;
  const storageKey = 'erzhan.portfolio.locale';
  let locale = 'en';
  let step = 'Client';
  const languages = [...document.querySelectorAll('[data-lang]')];
  const steps = [...document.querySelectorAll('[data-step]')];
  const hasLocale = value => Object.prototype.hasOwnProperty.call(copies, value);
  const updateStep = () => {
    const copy = copies[locale];
    document.querySelector('[data-detail-title]').textContent = copy['detail' + step + 'Title'];
    document.querySelector('[data-detail-text]').textContent = copy['detail' + step + 'Text'];
    steps.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.step === step)));
  };
  const switchLanguage = value => {
    locale = hasLocale(value) ? value : 'en';
    const copy = copies[locale];
    document.documentElement.lang = locale;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelectorAll('[data-text]').forEach(node => {
      if (Object.prototype.hasOwnProperty.call(copy, node.dataset.text)) node.textContent = copy[node.dataset.text];
    });
    document.querySelectorAll('[data-aria]').forEach(node => {
      if (Object.prototype.hasOwnProperty.call(copy, node.dataset.aria)) node.setAttribute('aria-label', copy[node.dataset.aria]);
    });
    languages.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === locale)));
    updateStep();
    try { localStorage.setItem(storageKey, locale); } catch { /* Storage is optional. */ }
  };
  languages.forEach(button => button.addEventListener('click', () => switchLanguage(button.dataset.lang)));
  steps.forEach(button => button.addEventListener('click', () => {
    if (!['Client', 'Logic', 'Data'].includes(button.dataset.step)) return;
    step = button.dataset.step;
    updateStep();
  }));
  let saved = 'en';
  try { saved = localStorage.getItem(storageKey) || 'en'; } catch { /* English fallback. */ }
  switchLanguage(saved);
  document.querySelector('.languages').hidden = false;
  document.querySelector('.steps').hidden = false;
})();

```

The same selected lab step is translated after locale changes. The user's section hash/button focus is preserved because language switching does not navigate or replace HTML. The locale is the only project-owned persistent data. Controls become visible only when their handlers are attached.

## T6. Testing, security and quality improvement


Scope: Chromium-based Edge and Chrome locally; three languages and four widths. The test runner saves results and six screenshots. Automated assertions complement human accessibility checks.

| ID | Procedure and expected result | Trace |
| --- | --- | --- |
| TC-01 | Verify one h1, correct author and absence of another student's details/ID in body. | AC-01, AC-02, AC-10 |
| TC-02 | Compare all locale key sets. | AC-05, AC-17 |
| TC-03 | Switch every locale, inspect all mapped text, metadata and pressed states. | AC-05 |
| TC-04 | Each locale at 320/375/768/1440: no overflow, readable hero size, valid anchor targets. | AC-12, AC-14 |
| TC-05 | Keep #lab and keyboard focus while switching; persist locale after reload. | AC-05, AC-06 |
| TC-06 | Store __proto__ as unsupported locale; reload falls back to English. | AC-06 |
| TC-07 | Choose each lab step; expected explanation and pressed state, no network requests. | AC-09 |
| TC-08 | First Tab reveals skip link; Enter focuses main. | AC-07 |
| TC-09 | Emulate reduced motion; no flow animation/smooth scroll. | AC-14 |
| TC-10 | Inspect no forms/input/password/iframes, intended public profile and no page errors. | AC-08, AC-10, AC-15 |
| TC-11 | Block CDN and deny storage; layout and language switching still work. | AC-18 |
| TC-12 | Disable JS locally; English and section links work; inert controls hidden. | AC-18 |
| TC-13 | axe selected WCAG 2.1 A/AA rules, all locales at 375/1440. | AC-14 |
| TC-14 | Another person: find education, change to Kazakh, find GitHub; record completion/time/difficulties. | AC-13; PENDING |
| TC-15 | Manual screen reader, 200% text resize, 320px reflow, text-spacing override, contrast and focus visibility/obscuration. | AC-14; PENDING |
| TC-16 | Hosted HTTPS, path case, all assets, all locales/anchors/lab, mixed content, fresh first visit, storage and provider challenge. | AC-15; hosted browser checks recorded |
| TC-17 | Hosted mobile Lighthouse, date/version/device/score and raw report; target >=90 or record exception. | AC-16; hosted mobile benchmark recorded |

Known limits: both tested browsers use Chromium; no Safari/Firefox or physical mobile device run is claimed. Axe has manual-review contrast items for the decorative diagram. Passing automation does not establish WCAG conformance. No other-person feedback, teacher checkpoint or hosted check is invented.

### Actual local results

Recorded at 2026-12-06T15:47:25.965Z: 50 passing assertions, 0 failures across Edge and Chrome. Raw evidence: evidence/tests.json; six full-page local screenshots in evidence/. Separate hosted evidence consists of six viewport screenshots, not full-page captures.

Initial six axe scans reported a label/content/name mismatch on each language button. After the label fix six repeated scans have zero selected WCAG 2.1 A/AA violations; three incomplete contrast nodes per scan still need human review. Before and after JSON are retained. The first preview also exposed a CDN-reset typography defect, corrected by explicit components-layer heading styling. Flow motion was shortened to one four-second pass. No hosted score or another-person result is borrowed from the prior website.


Threat model: public read-only static site, no authentication or private assets. Assets: source integrity, truthful public information and visitor privacy. Adversaries: malicious input if future forms are added; compromised hosting/Git account or CDN; accidental publication of private content. Trust boundaries: browser to InfinityFree/jsDelivr, browser to external GitHub, optional browser storage. The walkthrough does not cross a network boundary.

- [x] No passwords, access tokens, private account exports or hosting control-panel details in deliverables.
- [x] No private photos, grades, certificates, address, phone or employer details.
- [x] No login or cosmetic access control; authentication is excluded. Do not add private media without real server-side authorization and a revised threat model.
- [x] Fixed dictionaries only, textContent for translated text; no user-controlled HTML or eval.
- [x] Locale allowlist uses own properties; storage exceptions caught; no secret stored in localStorage.
- [x] No forms, file uploads, analytics or backend endpoint. No consent-dependent feature is silently enabled.
- [x] Same-tab HTTPS external links; no window.opener interaction.
- [x] CDN version pinned, local CSS fallback present. Pinning is not a cryptographic integrity guarantee; CDN compromise is residual risk.
- [x] Provider browser-check cookie/JavaScript and CDN requests disclosed. No claim of a cookie-free host.
- [x] HTTPS portfolio opened successfully without bypassing warnings; Lighthouse recorded no HTTP resource requests. This is observed launch evidence, not an exhaustive TLS audit.
- [ ] Confirm owner-approved public facts and translations, including ID-bearing subdomain disclosure.
- [ ] Review hosting account security manually; never export secrets into the repo.

Response: if private content or a compromised file appears, unpublish/replace the affected files, rotate compromised credentials through the account holder, restore a reviewed Git version and record the incident without exposing secrets. Only dist contents are uploaded to htdocs; report/source/evidence archives stay outside the website root.

## T7. Repository, AI workflow and code review

Published source repository: https://github.com/ebeibarys/erzhan-portfolio-tsis01. The selected account ebeibarys was observed after manual sign-in. The source was pushed successfully with the friend's Git account. The deployed code commit is c3f9bee045a092feb66489b2016a0330bfc18879. Later report-only commits do not change the deployed dist bytes. README contains local setup, structure, AI assistance, privacy and deployment instructions. AGENTS.md forbids fabricated facts/evidence and describes safe changes.

AI use: requirements -> independent visual concept -> semantic implementation -> dictionary/state behaviour -> executable checks -> in-process review/fixes -> documented handoff. Prompts and outputs must be evaluated, not simply accepted. docs/ai-workflow.md and 03_AI_Evidence include two completed full visible-message turns plus an ongoing deployment turn, with explicit redactions. The six-exchange minimum remains open. At least six full genuine exchanges with personal evaluations are still required; excerpt records and unexecuted prompt templates do not satisfy this requirement. No independent review agent was used.


This review was carried out in the same AI-assisted development session. It is not an independent agent or a teacher approval. Findings are grounded in observed code or actual test output.

| ID | Finding and evidence | Decision and validation |
| --- | --- | --- |
| RV-01 | Preview showed a tiny hero heading after the Tailwind CDN reset loaded. Local base-layer heading rules were overridden. | Accepted. Moved explicit heading typography into the components layer. TC-04 verifies heading size with CDN and TC-11 without CDN. |
| RV-02 | Six initial axe scans reported label-content-name-mismatch on KK/RU/EN buttons. | Accepted. Accessible names now begin with visible codes, e.g. EN - English. Before-fix output is retained. Six subsequent scans have zero selected-rule violations. |
| RV-03 | Decorative flow initially used infinite animation. | Accepted. Changed it to one four-second pass and disabled it entirely for reduced motion. No ongoing distraction or pause-control dependency. |
| RV-04 | localStorage may throw, contain unsupported values or a prototype-like key. | Accepted prevention. Own-property locale allowlist and try/catch; TC-06 and TC-11 exercise failure paths. |
| RV-05 | Backend illustration might imply a deployed service or proven backend experience. | Accepted. Illustration and lab explicitly say conceptual/browser-only; no API/database connection. TC-07 records zero network requests while interacting. |
| RV-06 | Requester did not supply courses/awards. | Accepted content blocker. Do not import another student's facts. FR-11 and owner-confirmation.md stay open. |
| RV-07 | Custom pointer and inertial scrolling would add effects. | Rejected design alternative, not an external reviewer quote. Native scrolling and pointer support predictable keyboard/mobile behaviour. |

Checklist: truthful content; no secrets; original graphics/copy; equal locale keys; correct metadata; no innerHTML/input sink; safe storage; keyboard focus; no overflow; reduced motion; CDN failure; provider privacy disclosure; source/report paths outside htdocs; actual evidence rather than invented results. Human verification of findings, translations, screen-reader behaviour and personal claims remains pending.

### Git workflow

```bash
git init -b main
git add dist docs scripts tests README.md AGENTS.md THIRD_PARTY_NOTICES.md
git commit -m "feat: original Erzhan portfolio"
# Review evidence, fix defects, commit each real change.
git remote add origin https://github.com/ebeibarys/erzhan-portfolio-tsis01.git
git push -u origin main
# Tag only a reviewed snapshot; human assessment gaps stay explicit.
```

Do not commit secrets or use another student's Git author/account for this repository. A single AI doing its own review must be described as in-process review, not independent agent approval. If an independent agent review is later required, preserve its actual prompt/output and disclose it separately.

## T8. Deployment, launch evidence and reflection


Status: published on the friend's free InfinityFree account at https://24b031745.freedev.app/. The account holder completed credential creation manually. Upload used File Manager -> htdocs -> Upload & Unzip and contained only five committed dist files (43,923 bytes). Verified at 2026-12-06T15:53:51.272Z UTC; deployed code commit c3f9bee045a092feb66489b2016a0330bfc18879. Provider files were retained; reports/evidence were not uploaded to htdocs.

1. In InfinityFree select the free $0 plan. Keep the requested free subdomain; do not buy a domain or premium service.
2. The account holder completes hosting-password creation and any service agreement/CAPTCHA. Passwords/codes must stay in the provider UI.
3. Wait until the account is Active. Open its File Manager and the selected domain's htdocs directory.
4. Use Upload -> Upload & Unzip with Website-Upload.zip, which contains index.html and assets/ directly. The homepage must be htdocs/index.html, not htdocs/dist/index.html.
5. Keep provider files unless their removal is necessary and authorised. Never upload reports, evidence, .git, account exports or source ZIPs.
6. Visit the HTTPS domain in a fresh browser, let the normal provider check finish, inspect the expected author/title and verify every asset path. Do not bypass certificate warnings.
7. Check en/kk/ru, language persistence, all anchors, lab states, 320/375/768/1440 layouts, keyboard, GitHub profile/repository links and no mixed content/errors.
8. Record screenshot/date/time, final code commit and URL in 04_Demo.txt/evidence/launch.json. Record the host's first-visit JavaScript/cookie behaviour.
9. Run hosted mobile Lighthouse; save raw report, conditions and score. If target >=90 is missed, investigate/fix or explicitly document an exception. Do not reuse another site's result.
10. Push reviewed source/evidence to the friend's GitHub and archive a release. Roll back by restoring dist files from a known reviewed commit.

Launch evidence template:

```json
{"status":"pending","url":"https://24b031745.freedev.app/","sourceCommit":null,"verifiedAt":null,"https":null,"localeChecks":null,"screenshots":[],"limitations":[]}
```

For delivery include 01_Report.pdf, 02_Source.zip or repository link, 03_AI_Evidence.pdf and 04_Demo.txt. Reports explicitly distinguish prepared artifacts from completed human work. Never invent teacher approval or another-person testing.

### Reflection

AI-assisted personal reflection draft. 492 words in the reflection body (whitespace count). Erzhan must verify, revise where necessary and approve it before presenting it as his personal reflection. No personal approval, teacher feedback or another-person test is claimed.

For this assignment, my aim was to create an original portfolio that presents my background and my interest in backend development. The content connects my Information Systems studies, gaming interest and barista work experience with my ambition to become a good programmer. The light background, blue accents and request-flow illustration give the website its own identity. Keeping the work original meant developing a separate layout, text and implementation rather than changing the name on another student's portfolio.

AI supported the requirements, interface, translations, code, tests and documentation. This made a working prototype possible, but the generated output still needed verification. The development record includes real corrections rather than presenting the first result as automatically correct. My responsibility is to understand the final code, check every personal statement and evaluate the suggestions before accepting the coursework as my own. AI assistance should be visible in the evidence, including its limitations and the decisions that still require my review.

One useful engineering lesson is that a page can look correct before an external dependency finishes loading. The initial preview showed that the Tailwind reset could override the intended heading size. Explicit typography in the components layer corrected that conflict, and later checks covered both normal loading and a blocked CDN. Another recorded issue concerned the language buttons: their accessible names initially did not contain the visible KK, RU and EN labels. The names were corrected, and the repeated accessibility scans no longer reported that violation.

Multilingual support also involves more than translating paragraphs. The implementation updates the document language, page title, description, accessible labels and the selected walkthrough explanation. It preserves the current section and remembers a supported language when browser storage is available. Storage errors are handled without stopping the page. English content remains available locally without JavaScript, although InfinityFree may require JavaScript for its first-visit browser check. These details show why testing failure conditions belongs in the design rather than being added only after launch.

The recorded verification includes fifty local automated checks across Edge and Chrome, six accessibility scans after the fixes, and hosted checks for three languages at four screen widths. A separate mobile Lighthouse run recorded a performance score of ninety-seven. These results provide evidence about specific behaviours; they do not replace a screen-reader review, another person's usability feedback or teacher supervision. Privacy also shaped the implementation: there are no private photos, grades, contact forms or invented employer details. The backend walkthrough is clearly labelled as an illustration, not a deployed service.

The portfolio is published, but several coursework responsibilities remain. I still need to confirm the missing subjects and achievements, review the translations, complete the required human checks and preserve enough genuine AI exchanges with personal evaluations. I also need to review this AI-assisted reflection so it accurately expresses my own experience. My next technical direction is backend development, with an emphasis on understanding request handling, data modelling and reliable behaviour before making stronger claims about my skills.

### Submission readiness

Prepared: independent static source, three languages, original artwork/layout, baseline and two-iteration backlog, content inventory, three UML sources/renders, accessibility/security/test plans, real local test/scan evidence, review and deployment instructions.

Pending: owner-confirmed courses/achievements/KBTU/school wording, human translation/accessibility/usability review, two real supervision checkpoints, at least six full authentic AI exchanges with personal evaluations, student review and approval of the included 400-600 word AI-assisted reflection, owner approval of the final submission. Source publication and hosted/performance evidence are now recorded. The assignment is not represented as fully complete while these remain open.

References: [WCAG 2.1](https://www.w3.org/TR/WCAG21/); [Tailwind Play CDN](https://tailwindcss.com/docs/installation/play-cdn) (development-oriented distribution); [InfinityFree dashboard](https://dash.infinityfree.com/). Consulted 6 December 2026.


### Recorded hosted verification and launch evidence

The site opened over HTTPS and initially redirected to ?i=1 for the hosting provider's first-visit browser check. All 12 language/width cases passed at actual widths 320, 375, 768 and 1440 CSS px. Nine lab states showed the corresponding selected state and translated explanation. Four anchor links, preserved hash/button focus during language switching, reload persistence and skip-link-to-main focus passed. Browser console capture was empty during these checks.

Six hosted viewport screenshots are saved in evidence/hosted/ (375/1440 x 1000, all three languages). They are distinct from the six local full-page captures. Automated UI checks are not another-person or screen-reader tests.

Independent mobile Lighthouse: 97/100 performance; FCP 2.0 s, LCP 2.0 s, total blocking time 70 ms, CLS 0. Raw JSON/HTML and performance-summary.json record version, run date, emulation/throttling and the provider redirect warning. This is one lab measurement, not a real-user guarantee. All five initial website asset response lengths/statuses were compared against the deployment manifest; server-side cryptographic comparison was not performed. No HTTP mixed-content resource was recorded.

![Hosted desktop English view](../evidence/hosted/desktop-en.png)

![Hosted mobile Kazakh view](../evidence/hosted/mobile-kk.png)
