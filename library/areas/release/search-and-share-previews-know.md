---
kind: know
shelf: release
name: Search and share previews
fits when: the release puts pages in public (a site, docs, a public repository or package page) that people are meant to find through search or AI search, or whose links will be shared
related: areas/release/going-live-know.md, areas/release/announcing-know.md, areas/practices/performance-know.md, areas/practices/accessibility-know.md, areas/practices/analytics-experiments-know.md, domains/content-media-know.md
checked: 2026-11
---
# Search and share previews

How public pages get found by search engines and AI search, and how a link looks when someone pastes it into a chat or a post. The tension: the basics are few and cheap, results arrive on the search engines' schedule rather than the team's, and a large advice industry sells extras that the engines themselves say they ignore.

## Questions worth asking

- Which pages are meant to be found, and which are not (drafts, account pages, a test copy)? It decides what is listed and what is kept out.
- What would someone type to find this, and does a page answer it in plain words? Search follows content more than tags.
- Is being found needed by a date? A new site often takes weeks to appear, so a launch rarely rests on search.
- Where will links be shared most: chat apps, social networks, work tools? That is where the preview gets tested.
- Should AI assistants be able to quote and link the pages, and is use of the content for training acceptable? These are separate switches.
- Who owns the domain's settings (DNS)? Proving ownership to a search engine's webmaster tools usually needs them.
- Does the host or a protection service change what crawlers (the programs that read pages for search) may see? Some do, from a dashboard.

## Usual shape

### Anatomy
- a title and a description written for each page · often · Google sets no length limit, and uses the description only when it sums up the page better than the page's own text
- one address per page, named in the page as its canonical (preferred) address · often · a full https address, written the way the host serves it (with or without the trailing slash)
- a sitemap (a file listing the pages meant to be found) · often · named in the robots file and submitted in webmaster tools; a hint, not a guarantee
- a robots file (`robots.txt`, which tells crawlers where they may go) written by the team · often · it manages crawling; it does not keep a page out of search
- the site registered in Google's and Bing's webmaster tools · often · shows what is indexed and what failed; proving a whole domain takes a DNS record
- share tags (Open Graph): title, type, image, address, plus description, site name and the image's width, height and alt text · often · read by most chat and social apps
- one share image for the whole site · often · 1200×630 pixels, PNG or JPG, under 600 KB, at a full https address fits the common apps at the time of checking (2026-11)
- site name and organisation data on the home page (structured data: a small block that describes the page to machines) · sometimes · Google uses it for the site's name and logo in results
- search crawlers of AI assistants allowed in the robots file · sometimes · each maker lists separate crawlers for search and for training, so one can be open and the other closed
- a check of the live preview in the apps that matter and with a platform's preview tool · often

### Conventions
- every public page answers with its content in the first response, without needing scripts · often · crawlers and preview fetchers often do not run scripts
- the canonical address, the share address and the sitemap agree · often · mixed signals split a page into duplicates
- a changed share image gets a new file name · often · platforms cache the image by its address
- "do not index" for pages kept out of search, and password protection for anything private · often · a robots block alone still lets the address show up
- headings, alt text and link text that describe the content · often · the same work serves accessibility and search

### Usually left out at small size
- `llms.txt` and other files written for AI · Google states its search does not use them; consider when a specific tool the audience uses asks for one
- FAQ, breadcrumb and other rich-result markup · matters for shops, recipes, events, jobs and large content sites; Google has retired several types
- `priority` and `changefreq` in the sitemap · Google's sitemap guide says it ignores both
- tuning title and description length to a character count · worth a look on a few pages that bring most visits
- a separate share image per page · starts to matter for articles and products that are shared one by one
- instant-indexing pings (IndexNow) · useful for large or fast-changing sites; Bing and some others take part, Google does not at the time of checking (2026-11)

## Choices and trade-offs

- **Open to AI crawlers or closed.** Allowing the search crawlers lets assistants cite and link the pages; blocking training crawlers is a separate choice with no effect on classic search. Blocking everything is simplest and removes the product from AI answers.
- **Wait for search or bring people directly.** Search costs little and takes weeks to months to build; early visitors usually come from direct sharing and announcements, with search growing behind.
- **One share image or generated ones.** One image is quick and consistent; generated per-page images lift shared articles and need a pipeline and checking.
- **Static pages or script-rendered.** Pages delivered whole are read reliably by every crawler and preview fetcher; script-rendered pages can work for the big engines and often show blank previews elsewhere.
- **Index the docs and package pages or only the main site.** More public pages mean more ways in, and more titles and descriptions to keep true.

## Watch out

- The staging "do not index" mark or a blocking robots file copied to live · the classic one: the site stays invisible and nobody notices for weeks
- A robots block used to hide a page that also carries "do not index" · Google's documentation notes the crawler then never sees the mark, and the address can still appear
- A host or bot-protection setting that rewrites the robots file or blocks AI crawlers · what was shipped is not what crawlers get; some providers add their own rules when a dashboard option is on
- The staging copy left open to search · it competes with the live site as a duplicate
- Asking for indexing again and again · Google gives no promise of inclusion; links from other sites help more
- An old preview after a change · platforms keep the first version they fetched; a new image address and the platform's refresh tool clear it
- A share image that is too heavy, an SVG, or at a relative address · some apps show no image at all
- Promises of ranking from markup or tools · no primary source backs them
- The same title and description on every page · Google calls identical descriptions unhelpful

## Go deeper

- [Google Search: how to get on Google](https://developers.google.com/search/docs/fundamentals/get-on-google) · realistic timing and what a new site needs
- [Google Search: snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet) · how the text under a result is chosen
- [Google Search: canonical addresses](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · naming the one address for a page and how strong each signal is
- [Google Search: block indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · keeping a page out, and why a robots block gets in the way
- [Google Search: build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · format, limits and which fields are ignored
- [Google Search: site names](https://developers.google.com/search/docs/appearance/site-names) and [organisation data](https://developers.google.com/search/docs/appearance/structured-data/organization) · the small set of structured data used for a site's name and logo
- [Google Search: AI features guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · what is and is not needed to appear in Google's AI answers
- [OpenAI: crawlers](https://developers.openai.com/api/docs/bots) and [Anthropic: crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · the search, training and user-triggered crawlers by name
- [IndexNow](https://www.indexnow.org/) · the change-ping protocol and which engines accept it
- [The Open Graph protocol](https://ogp.me/) · the share tags and which four are required
- [WhatsApp: link previews](https://developers.facebook.com/docs/whatsapp/link-previews/) · the strictest common limits on tags and image weight
- [Meta: sharing images](https://developers.facebook.com/docs/sharing/webmasters/images/) · image sizes, caching and why a changed image needs a new address

## Related

- `areas/release/going-live-know.md` · the switch, redirects and what leaks from the test copy
- `areas/release/announcing-know.md` · where the links get shared
- `areas/practices/performance-know.md` · page speed, which Google also weighs
- `areas/practices/accessibility-know.md` · headings, alt text and link text serve both
- `areas/practices/analytics-experiments-know.md` · measuring where visitors come from
- `domains/content-media-know.md` · products where search and sharing carry the audience
