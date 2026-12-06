# In-process AI review and disposition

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
