# Security and privacy checklist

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
- [x] Successfully opened HTTPS portfolio without bypassing warnings; Lighthouse recorded no HTTP resource requests. No exhaustive TLS audit is claimed.
- [ ] Confirm owner-approved public facts and translations, including ID-bearing subdomain disclosure.
- [ ] Review hosting account security manually; never export secrets into the repo.

Response: if private content or a compromised file appears, unpublish/replace the affected files, rotate compromised credentials through the account holder, restore a reviewed Git version and record the incident without exposing secrets. Only dist contents are uploaded to htdocs; report/source/evidence archives stay outside the website root.
