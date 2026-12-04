---
kind: know
shelf: release
name: Email to a list
fits when: the release involves writing to people who left an email address to hear from the product (a waitlist or early-access list, a welcome, progress updates, an invitation or launch email, a promised reward)
related: areas/parts/notifications-delivery-know.md, areas/practices/privacy-consent-know.md, areas/release/announcing-know.md, areas/release/legal-pages-know.md, areas/release/going-live-know.md, areas/practices/microcopy-content-know.md, areas/practices/trust-dark-patterns-know.md
checked: 2026-11
---
# Email to a list

Email a product sends to people who asked to hear from it, around a release: the confirmation after sign-up, the updates in between, the invitation or launch email, and whatever was promised along the way. Product messages such as receipts and alerts are in notifications and delivery; this file is about the list. The tension: the list holds the only people the product can reach directly, and their attention is spent quickly by writing more, or about other things, than people agreed to, or by a launch email that never arrives.

## Questions worth asking

- What exactly did people agree to when they left their address, in the words of the form? Those words set what may be sent; "news about the beta" does not cover a general newsletter.
- Where do the people on the list live? The EU and UK ask for consent before marketing email (ePrivacy Directive); the US works on opt-out with its own rules (the FTC's CAN-SPAM guide); the strictest place often sets the design.
- What proof of each sign-up is kept: time, page, the wording shown? It is the answer when a person, a mailbox provider or a regulator asks.
- How many addresses are there, and how many emails go out on the busiest day? Sending plans and mailbox providers both have lines that a launch day can cross.
- Which address and domain does the email come from, and who can change that domain's settings (DNS)? Authentication is set there, usually by the owner.
- What was promised: early access, a price, a discount code, a date? Each promise needs who qualifies, what they get and until when.
- When did the list last hear anything? A long silence changes what the next email has to say.
- Who reads the replies? A launch email from a no-reply address throws away the best feedback of the week.

## Usual shape

### Anatomy
- a sign-up form with one plain line saying what will be sent and roughly how often · often · that line is the consent
- a confirmation or welcome sent at once: what was signed up for, what happens next, how to leave · often · the email most likely to be opened
- a confirm-your-address step (double opt-in: the address joins the list only after a click in that first email) · sometimes · keeps typos and bots out, and is the usual proof of consent in some countries
- progress updates, sent when there is real news · sometimes · so people still remember signing up when the release comes
- the invitation or launch email: what is out, one link, what to do first · often
- a follow-up to people who did not open or act · sometimes · one, not a series
- the promised reward: a code or a link, with its conditions written out · sometimes · when the sign-up page promised one
- the list in the product's own database, with status and proof per address · often · the sending service is then a copy
- unsubscribes, bounces and complaints flowing back from the sending service · often · usually by webhook (the service calls the product when something happens)

### Conventions
- sender authentication on the sending domain, an unsubscribe link in the body and one-click unsubscribe headers · often · what mailbox providers ask of bulk senders; the details and thresholds are in notifications and delivery. Mail sent through a service's plain send API often has to add the unsubscribe headers itself
- a postal address in the footer · often · the FTC's CAN-SPAM guide asks for one in commercial email and accepts a registered post office box or private mailbox
- the sender named plainly, with a subject that says what is inside · often · EU law bans hiding who sends marketing email and asks for a valid address to make it stop (ePrivacy Directive, Article 13)
- a subdomain for list email, apart from the one used for receipts and sign-in · sometimes · keeps the two reputations apart
- volume raised step by step on a new domain or a large list · sometimes · Gmail's guidelines advise against sudden jumps
- emails that read well in dark mode, with system fonts and without images · often · some mail apps recolour messages and many ignore web fonts
- a plain-text version next to the HTML one · often

### Usually left out at small size
- a logo beside the sender name in the inbox (BIMI) · asks for strict DMARC and, at most providers, a paid certificate; matters once the brand is widely imitated
- a dedicated sending IP address · worth it at steady high volume; below that a shared one has the better reputation
- a preference centre with topics and frequencies · starts to matter when the product sends more than one kind of email
- segments, automated multi-step sequences and subject-line tests · need a list large enough for the differences to show
- a unique code per person · matters when a shared code leaking would cost real money
- designed HTML templates · a short plain email from a named person often does the job for a first release

## Choices and trade-offs

- **Single or double opt-in.** Single keeps every sign-up and lets in typos, bots and addresses entered by someone else; double loses the people who never click and leaves a cleaner list with stronger proof. Lists with many EU sign-ups often choose double.
- **Own database or the sending service as the truth.** A list kept only in the service is quick to start and hard to move or to join with accounts later; an own table with the service as a copy needs a sync in both directions.
- **One shared code or a code per person.** A shared code is simple and spreads beyond the list; per-person codes hold the promise to the people it was made to and need a payment tool that supports them. A cap on uses and an end date limit either one.
- **Everyone at once or in batches.** One send is simple; batches protect a new sender's reputation, stay inside daily limits and let a broken link be caught after the first hundred.
- **Regular rhythm or only when there is news.** A fixed rhythm keeps the list from forgetting and tempts filler; news-only respects attention and risks long gaps. Saying which one it is at sign-up helps.

## Watch out

- Months of silence, then a launch email · people have forgotten signing up, mark it as spam, and the complaint rate hurts every later send
- A consent line wider or narrower than what is sent · the first makes people distrust the form, the second leaves the later emails without a basis
- A launch-day send above the plan's limit · some sending services refuse the email rather than queue it, and nothing says so unless someone looks
- Promotion inside the sign-up confirmation · a service message turns into marketing, with marketing's rules
- Unsubscribes kept only in the sending service · the next import from the database writes to those people again
- A reward promised without conditions · nobody can say later who qualifies or when it ends; see trust and dark patterns
- Leaning on the "existing customer" exception for a waitlist · in the ePrivacy Directive it covers addresses obtained with a sale, and a waitlist has none; worth asking counsel (this is not legal advice)
- A long HTML email · Gmail cuts off large messages behind a "view entire message" link, and the unsubscribe link in the footer goes with it
- Testing in one mail app only · dark mode, fonts and images behave differently in each

## Go deeper

- [Gmail: email sender guidelines](https://support.google.com/a/answer/81126) · what every sender and every bulk sender has to meet: authentication, complaint rate, unsubscribe, raising volume
- [Yahoo Sender Hub: sender requirements](https://senders.yahooinc.com/best-practices/) · the matching Yahoo rules and the two-day unsubscribe window
- [ePrivacy Directive, Article 13](https://www.legislation.gov.uk/eudr/2002/58/article/13) · the EU text on consent for marketing email, the existing-customer exception and sender identity
- [FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) · the US rules: honest headers and subjects, a postal address, opt-out deadlines
- [Gmail: CSS support](https://developers.google.com/workspace/gmail/design/css) · what Gmail keeps and strips from an email's styling, including dark theme behaviour
- [Can I email](https://www.caniemail.com/) · which HTML and CSS features work in which mail apps

## Related

- `areas/parts/notifications-delivery-know.md` · product messages (receipts, alerts, codes) and the mailbox providers' thresholds in detail
- `areas/practices/privacy-consent-know.md` · lawful bases, valid consent and people's rights over their data
- `areas/release/announcing-know.md` · the launch email is one part of telling people
- `areas/release/legal-pages-know.md` · the privacy text that has to match what the form collects
- `areas/release/going-live-know.md` · DNS, secrets and settings the sending setup depends on
- `areas/practices/microcopy-content-know.md` · subject lines, the consent line and plain wording
- `areas/practices/trust-dark-patterns-know.md` · honest promises, easy exits
