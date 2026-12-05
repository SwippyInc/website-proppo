# SEO & AI-agent readiness

How proppo.in is set up to be found, read and quoted correctly by search engines and by AI
assistants and agents (ChatGPT, Claude, Gemini, Perplexity, Copilot and coding agents that fetch pages).

## Principles

1. **One source of truth.** Every machine-readable surface is generated from the same modules the
   pages render, so they cannot drift:
   - `lib/pages.js`: the page registry (path, title, description, section, sitemap priority, noindex)
   - `lib/site.js`: brand, contact, address, socials
   - `lib/pricing.js`: every price (also drives the interactive calculator)
   - `lib/faq.js`: FAQ copy (visible FAQ blocks + FAQPage JSON-LD + llms-full.txt)
   - `lib/blog.js`: blog posts (pages, BlogPosting JSON-LD, sitemap, full text in llms-full.txt)
   - `constants.js`: product categories, solutions, OTAs
2. **Everything important is in the static HTML.** All pages are prerendered. Agents that don't run
   JavaScript still get the full copy: FAQ answers use native `<details>`, the guidebook's inactive
   tabs are `hidden` (not unmounted), and `/pricing` has a static rate card under the calculator.
3. **No conflicting facts.** The homepage, `/pricing`, JSON-LD and llms.txt all quote the same price.
   The legacy ad landing pages (`/landing`, `/all-in-one`, `/proppo-saas`) quote old prices, so they are
   `noindex` and kept out of the sitemap and llms.txt (still reachable for running campaigns).

## What is served

| URL | Source | Purpose |
|---|---|---|
| `/robots.txt` | `app/robots.txt/route.js` | Allows all crawlers; explicitly welcomes AI crawlers and user-triggered agents (OpenAI, Anthropic, Perplexity, Google-Extended, Apple, Meta, Amazon, DuckDuckGo, Mistral, Cohere, You.com, Common Crawl). Comments point agents to llms.txt. |
| `/sitemap.xml` | `app/sitemap.js` | Every indexable page in the registry, including the 10 OTA pages. |
| `/llms.txt` | `app/llms.txt/route.js` → `lib/llms.js` | [llms.txt](https://llmstxt.org) index: summary, key facts, every page with a one-line description. |
| `/llms-full.txt` | `app/llms-full.txt/route.js` → `lib/llms.js` | The full product knowledge base as one markdown file: modules, features, OTAs, pricing rules with worked examples, customer stories, FAQs, contact. |
| `/opengraph-image` | `app/opengraph-image.js` | 1200×630 social / chat-preview card, rendered at build time. |
| `/manifest.webmanifest` | `app/manifest.js` | Name, colours, icon. |

Agents find `/llms.txt` at its standard location and via the comment in `/robots.txt`; it is deliberately not linked in the visible UI.

## Per-page metadata and structured data

- Every route exports `pageMetadata(path)` from `lib/seo.js`: unique `<title>` (via the root template
  `%s | Proppo`), description, canonical URL, Open Graph and Twitter card. Client-rendered pages get
  this from a sibling server `layout.js`; server pages export it directly.
- JSON-LD (`components/JsonLd.jsx`):
  - site-wide, in the root layout: `Organization` (address, contact, socials), `WebSite`, and
    `SoftwareApplication` (features, platforms, `Offer` at ₹75/room/month)
  - per page: `WebPage` + `BreadcrumbList` (`<PageJsonLd path>`)
  - `FAQPage` wherever a `<FaqSection>` renders (home, pricing, virtual inventory)
- Pages that have child routes (`/product`, `/product/inventory-distribution`, `/resources`) keep their
  `page.js` in an `(overview)` route group so their layout's JSON-LD doesn't leak onto child pages.

## Adding or changing a page

1. Add an entry to `PAGES` in `lib/pages.js` (title ≤ 60 chars, description 70–160 chars, unique).
2. Export `metadata = pageMetadata('/your/path')` and render `<PageJsonLd path="/your/path" />`
   (in `page.js` for server pages, or in a sibling `layout.js` for `'use client'` pages).
3. If it is a product page, add its facts to the `PRODUCT` list in `lib/llms.js`.
4. Prices change only in `lib/pricing.js`.

Sitemap, llms.txt and llms-full.txt update automatically on the next build.

## Trade-offs

- **Content is easy to reuse.** Competitors and AI training sets (CCBot) can ingest the product and
  pricing in one fetch. That is the point of being agent-friendly; remove a user-agent from
  `app/robots.txt/route.js` to opt a crawler out.
- **Stale answers.** AI tools cache what they crawl. Keep `lib/pricing.js` and the registry current
  so the next crawl corrects them.
- **robots.txt is a courtesy**, not access control.

## Follow-ups worth doing

- Register the sitemap in Google Search Console and Bing Webmaster Tools (Bing feeds Copilot and ChatGPT search).
- Replace `MediaPlaceholder` scenes with real product screenshots that have descriptive `alt` text.
- Publish the blog / help center listed as "Soon" in Resources; long-form guides are what AI answers cite most.
