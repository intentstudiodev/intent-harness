---
kind: know
shelf: release
name: Legal pages
fits when: the release puts something in front of the public that collects anything from people (an email, an account, a payment, visit statistics), sells something, or publishes code or content others may reuse
related: areas/practices/privacy-consent-know.md, areas/practices/accessibility-know.md, areas/practices/trust-dark-patterns-know.md, areas/practices/analytics-experiments-know.md, areas/parts/payments-checkout-know.md, areas/release/going-live-know.md, areas/release/email-to-a-list-know.md, areas/release/versions-and-changelog-know.md
checked: 2026-11
---
# Legal pages

The public texts that have to exist before a product goes out: a privacy notice, terms, a page saying who the provider is, a cookie or tracking notice where one is needed, licences, an accessibility statement where one is required. This file reports what named sources say; which rules apply to a given product is worth asking counsel (this is not legal advice). The tension: the texts are only worth something when they describe what this product really does, and the product changes with every release while the texts tend to stay as first written.

## Questions worth asking

- What does this release take from people: an email, a name, a payment, a file, a record of their visit? Each one needs a line in the privacy notice.
- Which outside services see that data: hosting, email sending, analytics, payments, a bot check, embedded video or fonts? The European Commission's list of what people are told includes who receives their data.
- Where do the people live, and where is the provider? Rules follow the users as well as the provider; the GDPR reaches providers outside the EU who offer goods or services to people in it (Commission, Your Europe).
- Is anything sold, or promised for later (a price, a date, a reward)? Sales bring terms and pre-contract information; promises are read as commitments.
- Who is the provider, legally: a company, a registered sole trader, a private person? Identity pages ask for a name and an address, which is a real decision for someone working from home.
- Is anything stored on, or read from, the visitor's device beyond what the page needs to work? That is what decides a cookie notice, not the word "cookie".
- May others reuse the code, the texts, the images? Without a licence the answer is no by default (choosealicense.com).
- Who keeps the texts current, and what triggers a re-read? Without an owner they age silently.

## Usual shape

### Anatomy
- privacy notice: who is responsible and how to reach them, each purpose and its legal ground, who receives the data, transfers abroad, how long it is kept, people's rights and where to complain · often · the Commission's list of what the GDPR asks for
- a named list of the outside services that receive data, with what each one gets · often · "trusted partners" tells the reader nothing
- terms of use: what the service is, what people may and may not do, what happens when it ends · sometimes · once there are accounts or content from users
- terms of sale: total price, delivery, payment, duration and how to cancel, withdrawal right, complaints · sometimes · when something is sold; EU consumer rules list these (Your Europe)
- provider identity page (called imprint or legal notice in some countries): name, postal address, email · sometimes · EU rules ask sellers for these, and several countries add register or tax numbers
- cookie or tracking notice · sometimes · when something beyond the strictly necessary is stored or read on the device
- licence file for open code, and a licence line for reusable content · sometimes · when others are meant to reuse it
- credits for other people's code, fonts and images, in the form their licences ask · often · most open licences require the notice to travel with the work
- accessibility statement: the standard aimed at, known gaps, a contact · sometimes · required of public bodies under the EU Web Accessibility Directive (W3C WAI)
- a "last updated" date on each text, and a link to each from every page footer · often · people and regulators look for both
- a short line next to each form saying what happens with what is typed, linking to the notice · often · the notice is given when data is collected

### Conventions
- written from a list of what the product really does, checked against the live product · often · a text that promises more than the product does is the usual trouble
- plain words, short, layered: a summary first and detail behind it · often · the GDPR asks for concise and intelligible language (Commission)
- the pages a stage needs and no more: a waitlist page usually has a privacy notice and an identity line; accounts add terms of use; payments add terms of sale · often · the list grows with the product
- re-read at each release that adds a form, an outside service or a new use of existing data · often · any of the three changes what the notice has to say
- people told about a change that matters, before it applies · sometimes · when existing users are affected
- a template's own licence followed, including credit · often · open policy sets are published under licences that ask for attribution
- the same texts in each language the product is offered in · sometimes · when the product itself is translated

### Usually left out at small size
- a consent banner · starts to matter when anything non-essential is stored or read on the device, or advertising tools arrive
- an appointed data protection officer · when processing is large-scale or sensitive; the national regulator's page has the test
- a representative in the users' region · when a provider outside the EU or UK serves people there regularly; see below
- a public list of sub-processors with change notices, and a data processing agreement to sign · when business customers hand over their own customers' data
- a separate cookie policy page · when there are enough cookies to list; before that a section of the privacy notice does
- an accessibility statement · when the product is a public body's, or falls under the European Accessibility Act, which covers e-commerce among other services and has its own size exemptions; the Commission's page has the test
- lawyer-drafted terms · when money, liability or business contracts are at stake

## Choices and trade-offs

- **Write from the product or adapt a template.** Writing from a list of what the product does gives a short, true text and takes thought; a template is fast and brings clauses for things the product does not do, in the legal style of another country. Templates carry licences too: an open policy set usually asks for credit, and may no longer be kept up to date.
- **Cookieless analytics with no banner, or analytics with consent.** Counting visits without storing anything on the device loses returning-visitor data and avoids most consent questions, though not by itself: the EDPB's guidelines on the ePrivacy rule cover tracking pixels, tracking links and some uses of IP addresses, and leave the exemptions to case-by-case judgment. France's regulator exempts plain audience measurement under conditions (people are informed and can object, the data serves measurement only, one site only). National rules differ.
- **Permissive or share-alike licence for code.** A permissive licence lets anyone reuse the code in closed products; a share-alike (copyleft) one asks that changes stay open. OSI's list says which licences count as open source.
- **Creative Commons for content.** Six licences combine four conditions: credit, share-alike, non-commercial, no changes. Fewer conditions mean wider reuse and less control.
- **One document or separate pages.** One page is easy to keep current at small size; separate pages are easier to link from the right place as the product grows.
- **Provider's home address or a business address.** An identity page with a home address is public for good; a registered business address costs money. Which is acceptable depends on the country.

## Watch out

- A notice that says more, or less, than the product does · in the US the FTC treats broken privacy promises as deceptive under the FTC Act; in the EU the GDPR's transparency duty asks for the information to be given (Commission)
- A new outside service added in a release and never named · the notice is wrong from that day
- "We use no cookies" while an embedded video, map, font or bot check sets or reads something · the claim is checked by opening the browser's tools
- "No cookies, so no consent needed" taken as settled · EU guidance does not say so: the EDPB's guidelines leave it to case-by-case judgment
- A provider outside the EU serving people in it with no representative · the GDPR asks for one (Your Europe), with a narrow exception for occasional, low-risk processing whose reach is arguable: a counsel question
- Public code with no licence file · nobody may legally reuse it, whatever was intended (choosealicense.com)
- Other people's code, fonts or images shipped without their notices · a licence breach that is easy to spot
- A form that goes live before the notice it links to · the first people sign up uninformed
- Terms that try to remove rights the law gives consumers · such clauses tend not to hold, and they cost trust
- Consent wording hidden inside terms · see privacy and consent, and trust and dark patterns

## Go deeper

- [European Commission: what information must be given to individuals](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr/what-information-must-be-given-individuals-whose-data-collected_en) · the list a privacy notice is built from (EU)
- [Your Europe: data protection under GDPR](https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm) · who the rules reach, providers outside the EU, contracts with service providers
- [Your Europe: selling online](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/ecommerce-distance-selling/index_en.htm) · what a seller shows before a sale, and the 14-day withdrawal right (EU)
- [EDPB Guidelines 2/2023 on the technical scope of Art. 5(3) ePrivacy Directive](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en) · which tracking techniques fall under the "cookie rule", cookies or not
- [CNIL: use of analytics on websites and applications](https://www.cnil.fr/en/sheet-ndeg16-use-analytics-your-websites-and-applications) · the conditions under which audience measurement is exempt from consent in France
- [ICO: the right to be informed](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/) · the UK regulator on what to tell people, when and how
- [FTC: privacy and security guidance](https://www.ftc.gov/business-guidance/privacy-security) · the US view: keep the promises the texts make
- [Choose a License](https://choosealicense.com/) · picking a licence for code, and what no licence means
- [Open Source Initiative: licences](https://opensource.org/licenses) · the approved open-source licences
- [Creative Commons: about the licences](https://creativecommons.org/share-your-work/cclicenses/) · the six content licences and their conditions
- [W3C WAI: developing an accessibility statement](https://www.w3.org/WAI/planning/statements/) · what a statement contains and who it is written for

## Related

- `areas/practices/privacy-consent-know.md` · what is collected and how consent works inside the product; this file is only the public texts
- `areas/practices/accessibility-know.md` · the work an accessibility statement reports on
- `areas/practices/trust-dark-patterns-know.md` · honest wording in notices and choices
- `areas/practices/analytics-experiments-know.md` · choosing how visits are measured
- `areas/parts/payments-checkout-know.md` · what is shown at the moment of sale
- `areas/release/going-live-know.md` · the texts are live before the forms are
- `areas/release/email-to-a-list-know.md` · what messages to people have to carry
- `areas/release/versions-and-changelog-know.md` · the licence that ships inside a package
