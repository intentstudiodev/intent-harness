---
kind: know
shelf: release
name: Versions and changelog
fits when: the release is of something that goes out more than once, and above all something other people install or build on (a package, a library, a command-line tool, an API, an app, an open format)
related: areas/release/going-live-know.md, areas/release/announcing-know.md, areas/release/legal-pages-know.md, areas/practices/security-basics-know.md, areas/architecture/api-styles-know.md, areas/parts/integrations-webhooks-know.md
checked: 2026-11
---
# Versions and changelog

A version number is a promise about what changed, and a changelog is the text that keeps the promise readable. Together they let people decide whether to update, and let the maker say which copy a bug report is about. The tension: publishing takes one command and mostly cannot be taken back, while the people who depend on the result read a number and a few lines, not the code.

## Questions worth asking

- Who installs or builds on this, and what breaks for them when it changes? That is the "public interface" the version number speaks about.
- Does a number need to tell people "safe to update", or only "how recent"? It decides between the two common schemes below.
- Is this stable enough to be called 1.0? Under Semantic Versioning a 0.x number tells people anything may still change.
- Where do people get it: a registry (a public store of packages), an app store, a download page, a hosted API? Each has its own rules on numbers and on taking things back.
- Who is allowed to publish, and from where: a person's laptop or an automated build? It sets how a stolen password or key could be misused.
- How long is an old version supported after a new major one? People plan their upgrades around the answer.
- How will people learn about a breaking change before it lands: a warning in the tool, a changelog line, an email?
- If a release turns out broken, what is the plan: a quick fixed version, or pointing people back to the last good one?

## Usual shape

### Anatomy
- one version number, kept in one place and read by everything else · often · two sources drift apart
- a tag in the code history for each release (a named mark on the exact state that went out) · often · it is how a bug report is matched to code
- a changelog file with one entry per version, newest first, each with its date · often · Keep a Changelog's shape
- an "Unreleased" part at the top of the changelog · often · changes are noted as they happen and move down at release time
- entries grouped as Added, Changed, Deprecated, Removed, Fixed, Security · often · people scan for the group they care about
- release notes on the code host or store that say the same as the changelog entry · often · many people read only one of the two
- pre-release versions (alpha, beta, release candidate) on their own channel · sometimes · when people are willing to try things early
- a "latest" pointer that plain installs follow · often · on npm a publish takes the `latest` tag unless another is named
- a migration note for each breaking change: what to change, with a before and after · sometimes · every major version
- a stated support window for older major versions · sometimes · when companies or other tools depend on it

### Conventions
- Semantic Versioning: major for a breaking change, minor for something new that stays compatible, patch for a fix · often · the norm for packages and libraries
- a released version is not edited; a correction is a new version · often · SemVer says so and registries enforce it
- a feature is marked deprecated (still works, will go) in a minor version before a major one removes it · often · SemVer's own advice
- dates written year-month-day · often · unambiguous across countries
- a dry run before publishing, and a look at the list of files that will ship · often · secrets and oversized files are caught here
- after publishing, a clean install of the exact version on another machine or a fresh folder · often · it proves what people will really get
- version, tag, changelog entry, release notes and registry page checked against each other · often · a mismatch sends people to the wrong code
- two-factor sign-in on the accounts that can publish · often · a taken-over account publishes as the maker
- publishing from an automated build with short-lived identity instead of a stored key ("trusted publishing") · sometimes · offered by npm, PyPI and others at the time of checking (2026-11)
- provenance: a signed record linking the published file to its source and build · sometimes · it shows where a package came from, not that it is safe (npm docs)
- a hotfix is made from the released tag, gets its own patch number and changelog line · often · unfinished work stays out of it

### Usually left out at small size
- long-term-support branches and backported fixes · starts to matter when users cannot upgrade quickly, such as companies
- a written deprecation policy with fixed notice periods · when others build products on top
- automatic version numbers and changelogs generated from commit messages · when releases are frequent and the team keeps a strict message format
- nightly and several pre-release channels · when there are early testers who ask for them
- signed files and a list of components (SBOM) · when customers or rules ask for supply-chain proof
- locked ("immutable") releases on the code host · when people download files from the release page itself
- a separate version for each part of a larger product · when the parts are installed separately

## Choices and trade-offs

- **Semantic or calendar versioning.** Semantic numbers answer "will this break me?" and fit things others build on. Calendar numbers (year and month, for example) answer "how old is this?" and, per calver.org, fit products with a wide or shifting scope, time-driven releases, or users who should not have to judge what "breaking" means.
- **Stay on 0.x or declare 1.0.** 0.x keeps the freedom to change anything and tells people not to rely on it; 1.0 invites real use and makes every breaking change cost a major number.
- **Changelog by hand or generated.** A hand-written entry speaks to users and takes minutes per release; a generated list is complete and free, and Keep a Changelog points out that a commit list is mostly noise for readers. Some teams generate a draft and rewrite it.
- **Publish from a laptop or from an automated build.** A laptop is simple and depends on one person's machine and keys; an automated build is repeatable, can attach provenance and takes setup.
- **Pull a bad version or fix forward.** Pulling (unpublish, yank) stops new installs and can break people who already depend on it; a fixed version plus a deprecation warning on the bad one is slower by minutes and breaks nobody.
- **Break things in one major release or spread out.** One large break means one migration and a hard one; several small majors are easier each time and tire people who must follow.

## Watch out

- A version number is used once · on npm a name and version can never be published again, even after unpublishing; a Rust crate version can never be overwritten or deleted (npm and Cargo docs)
- Counting on unpublish · at the time of checking (2026-11) npm allows it within 72 hours when nothing else in the registry depends on the package, and later only for packages with one owner, under 300 downloads in the past week and no dependents
- Yank is not delete · on crates.io and PyPI a yanked version is skipped by new installs and stays downloadable for those who pin it; a secret that shipped has to be replaced, not hidden (Cargo docs)
- A beta published without a channel name · it becomes what everyone gets by default
- A breaking change inside a minor or patch number · automatic updates break strangers; SemVer's answer is a new version that restores the old behaviour, plus a note
- A changelog pasted from the commit list · readers cannot find what changed for them
- Tag, changelog and registry disagreeing · bug reports name a version nobody can rebuild
- Files shipped by accident (settings, keys, test data) · the dry run's file list is the cheap place to see them
- A long-lived publish key in a build system or a chat · whoever finds it can publish as the maker
- A tag moved after release · people who downloaded earlier hold something different under the same name
- App stores keep their own numbering (a public version plus a build number) and review each one · the store's guide has the rules, and a store release is not undone by deleting it

## Go deeper

- [Semantic Versioning 2.0.0](https://semver.org/) · the rules for major, minor, patch and pre-release numbers, with a FAQ on deprecation and mistakes
- [Calendar Versioning](https://calver.org/) · date-based schemes, when they fit and who uses them
- [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · the changelog shape most projects follow, and why a commit dump is not one
- [npm: unpublish policy](https://docs.npmjs.com/policies/unpublish) · what can be taken back, when, and deprecation as the alternative
- [npm: publish command](https://docs.npmjs.com/cli/v11/commands/npm-publish) · dry run, which files ship, the default tag
- [npm: distribution tags](https://docs.npmjs.com/adding-dist-tags-to-packages) · `latest`, beta and other channels
- [npm: trusted publishing](https://docs.npmjs.com/trusted-publishers) and [provenance](https://docs.npmjs.com/generating-provenance-statements) · publishing without stored keys, and what provenance does and does not prove
- [The Cargo Book: publishing](https://doc.rust-lang.org/cargo/reference/publishing.html) · a second registry's rules: permanent versions, yank, dry run
- [PyPI: yanking](https://docs.pypi.org/project-management/yanking/) · a third example of withdrawing without deleting
- [GitHub Docs: about releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) and [immutable releases](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/immutable-releases) · tags, release notes, pre-release marks, and locking a release's tag and files

## Related

- `areas/release/going-live-know.md` · putting the release out and undoing it
- `areas/release/announcing-know.md` · telling people a version is out; the changelog is the source
- `areas/release/legal-pages-know.md` · the licence that ships with a package
- `areas/practices/security-basics-know.md` · secrets, dependencies and supply chain
- `areas/architecture/api-styles-know.md` · versioning an API that others call
- `areas/parts/integrations-webhooks-know.md` · changes that reach other people's integrations
