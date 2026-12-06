# Accessibility checklist - target WCAG 2.1 AA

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
