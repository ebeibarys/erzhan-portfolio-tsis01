# Free InfinityFree deployment and launch record

Status: signed into the friend's separate account. Requested free subdomain 24b031745.freedev.app passed the availability check. Hosting account password/account creation still requires account-holder action; no upload or live launch is claimed here.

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
