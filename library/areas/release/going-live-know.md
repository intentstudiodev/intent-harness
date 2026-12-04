---
kind: know
shelf: release
name: Going live and undoing it
fits when: something built moves from a copy (staging, a dry run, a test install) to the live one that real people use: a website, a service or API, a package or an app; most of all the first time
related: areas/architecture/hosting-environments-know.md, areas/architecture/observability-know.md, areas/practices/security-basics-know.md, areas/practices/performance-know.md, areas/release/search-and-share-previews-know.md, areas/release/versions-and-changelog-know.md, areas/release/email-to-a-list-know.md, areas/release/announcing-know.md
checked: 2026-11
---
# Going live and undoing it

The step from a test copy to the live thing, and the way back. It covers the switch itself, what the live one needs that the test copy never had, and how each part is undone. The tension: code is usually taken back in a minute, while data, sent messages and published version numbers are not, and the parts that cannot be undone are rarely the ones rehearsed.

## Questions worth asking

- What exactly goes out: pages, a service, a package, an app build, a change to stored data? Each has its own switch and its own undo.
- Which parts could not be taken back once out: an email sent, a payment taken, a version number used, data deleted or reshaped? Those deserve the rehearsal.
- Has the whole path been run once on a copy, including the step that changes data? The first run on live is where surprises come from.
- Does the live one have its own keys, addresses and settings, and who holds them? Borrowed test settings are the most common first-day fault.
- Who decides to undo, and on what sign: errors, a broken sign-up, a complaint? A decision made beforehand is faster than one made mid-incident.
- Who is told when it breaks, and how, from the first hour? Otherwise the first report comes from a customer.
- Is anyone using the old thing right now (old addresses, an older version, saved links)? It decides what redirects and overlap are needed.
- When does it go out, and is someone around for the hours after? A quiet weekday morning leaves time to notice and react.

## Usual shape

### Anatomy
- a copy that mirrors live, with its own settings and secrets (keys and passwords the product uses) · often · many platforms do not carry settings from one environment to another, so each one is filled in by hand
- a full rehearsal on the test copy: build, deploy, data change, one real journey · often · "nothing for the first time on live"
- a named undo per part: code, data, settings, addresses · often · code rolls back; data usually needs a backup or a forward fix
- an undo someone has done once · often · an untried rollback is a hope
- the switch: the domain pointed at the new copy, HTTPS working, one main address with the others redirecting to it (www or not, old paths) · often · web and APIs
- a real "not found" page that answers with a 404 status · often · web; a friendly error page sent with a success status is treated by search engines as a broken page ("soft 404")
- safe defaults at the edge (the layer that answers visitors first): HTTPS only, a short set of security headers, long caching for files with a fingerprint in their name · often · see security basics
- a pass as a real person on the live address: sign up, pay, get the email, on a phone · often · it catches what copies cannot: live keys, real mail delivery, real domains
- an uptime check from outside and an alert that reaches a person · often · from day one; see observability
- a sweep for what leaked from the test copy: test keys, "do not index" marks, placeholder text, test accounts, links to staging addresses · often
- a dry run of the publish and an install of the exact version afterwards · often · packages
- a staged rollout to a share of people first · sometimes · app stores and larger services

### Conventions
- the same build goes to the test copy and then to live; only settings differ · often · what was tested is what ships
- data changes made in steps old and new code can both live with: add, move over, then remove · often · keeps code rollback possible
- permanent redirects (301 or 308) from old addresses, kept at least a year · often · Google's advice for moved pages
- preview and platform-given addresses closed or kept out of search · sometimes · some hosts leave them public by default
- undo triggers written before the switch: what is watched, for how long, who calls it · sometimes · more common as stakes rise
- a short record: what went out, when, by whom, from which commit · often · the next release and the next undo start from it

### Usually left out at small size
- gradual rollout by percentage (canary) · worth it once traffic is large enough to compare groups, or a bad release would be costly
- preloading HTTPS into browsers (HSTS preload) · the preload list's own site says it is not recommended by default and hard to leave; plain HSTS is enough for most
- a public status page · starts to matter with paying customers or an uptime promise
- error tracking and performance checks in the pipeline · a static site can wait; anything with sign-in or payments usually wants error tracking early
- a strict content security policy · valuable where users sign in or content is user-made; commonly trialled in report-only mode first
- restricting which authorities may issue certificates (CAA records) · a later hardening step

## Choices and trade-offs

- **Roll back or fix forward.** Rolling back is fastest when only code changed. Once data has changed shape or people have acted on the new version, a quick forward fix is often safer than going back.
- **Big switch or gradual.** One switch is simple and everyone sees the same thing; a gradual rollout limits harm and needs monitoring that can tell the groups apart. App stores offer staged releases, and neither major store puts an old version back: the fix is a new build.
- **Staging copy or previews plus a fast undo.** A standing copy proves settings and data changes; it costs money and drifts. Small sites often rely on per-change previews and a one-step rollback.
- **Switch in place or run both side by side.** Running old and new together makes the undo a routing change and roughly doubles the cost while both run. Switching in place is cheaper and leans on the rollback.
- **Quiet first or announce at once.** Going live some days before telling anyone leaves room to fix things unseen; announcing at once fits when a date is promised.

## Watch out

- Settings assumed to carry over between environments · the live one starts with missing values and fails on first use
- Code rollback after a data change · old code meets data it does not understand; on many platforms a rollback leaves stored data as it is
- A version number assumed to be reusable · registries refuse it; npm's policy is that a published name and version can never be used again, even after unpublishing
- A password-free preview address left public · the unfinished copy is found, indexed or shared
- DNS changed at the last minute · old answers stay cached for the record's lifetime (TTL); teams often shorten it a day or two ahead
- Secrets pasted into chat, tickets or files to "get it live" · see security basics
- No check after the switch · the green deploy message says it shipped, not that sign-up works

## Go deeper

- [The Twelve-Factor App: config](https://12factor.net/config) · why settings and secrets live outside the code, one set per deploy
- [Google SRE workbook: canarying releases](https://sre.google/workbook/canarying-releases/) · gradual rollouts, when they pay off and what rollback needs
- [Martin Fowler: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) · expand, migrate, contract: changing data and interfaces so the undo stays possible
- [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html) · the short list of security headers and a sensible value for each
- [HSTS preload list](https://hstspreload.org/) · the requirements, and why preloading is opt-in and slow to reverse
- [Google Search: HTTP status codes and errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) · how redirects, 404s and soft 404s are read
- [Google Search: site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · redirect mapping and the checks after a move
- [npm: unpublish policy](https://docs.npmjs.com/policies/unpublish) · what can be withdrawn and when (72 hours freely, conditions after, at the time of checking 2026-11)
- [Apple: release a version update in phases](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/) · the seven-day phased release and pausing it
- [Google Play: staged rollouts](https://support.google.com/googleplay/android-developer/answer/6346149) · releasing an update to a share of users and halting it

## Related

- `areas/architecture/hosting-environments-know.md` · the environments and pipeline this step runs on
- `areas/architecture/observability-know.md` · uptime checks, error tracking and alerts in depth
- `areas/practices/security-basics-know.md` · secrets, headers and safe defaults
- `areas/practices/performance-know.md` · the speed bar to check on the live address
- `areas/release/search-and-share-previews-know.md` · being found and shared once live
- `areas/release/versions-and-changelog-know.md` · numbering and recording what went out
- `areas/release/email-to-a-list-know.md` · live sending domains and messages that cannot be unsent
- `areas/release/announcing-know.md` · telling people it is out
