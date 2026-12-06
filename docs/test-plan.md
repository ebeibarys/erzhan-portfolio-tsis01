# Test plan and observed quality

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
| TC-17 | Hosted mobile Lighthouse, date/version/device/score and raw report; target >=90 or record exception. | AC-16; benchmark recorded |

Known limits: both tested browsers use Chromium; no Safari/Firefox or physical mobile device run is claimed. Axe has manual-review contrast items for the decorative diagram. Passing automation does not establish WCAG conformance. No other-person feedback, teacher checkpoint or hosted check is invented.

Hosted verification: 12 viewport/locale cases; nine lab states; four anchors; hash/focus preservation; locale reload; keyboard skip-link transition. Single mobile Lighthouse 97/100; full conditions, raw outputs and redirect warning retained. These do not replace human testing.
