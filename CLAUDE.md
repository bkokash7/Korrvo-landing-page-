# CLAUDE.md

Documentation of the Korrvox landing page as it currently exists in this repository. Descriptive only: it records what is in the code, not recommendations for changing it.

## What this site is

A marketing site for **Korrvox**, a scripture memorization app for **iPhone and iPad only** (no Apple Watch version exists, and the site contains no reference to one). The app is built around recording your own voice reading a verse and looping it back. Published by **Seven Kilo Enterprises LLC** (contact `info@korrvox.com`, domain `korrvox.com`). Ships with four public domain Bibles: the King James Version, American Standard Version, Berean Standard Bible, and World English Bible.

**The app is free, and the site says so** (since the 1.2 content update on 2026-11-30): free, no ads, no subscriptions, with an optional tip jar in Settings. The site names no tip amounts. Tips are covered in the Privacy "Tips" section and the Terms "Price, Tips & Refunds" section, both of which follow the wording of the app's own in-app Privacy and Terms screens.

**The app is the source of truth for copy.** Feature claims, the Privacy Policy, and the Terms were brought in line with the app's own Info, Privacy, Terms, and Instructions screens (`InfoViews.swift` and `ContentView.swift` in the app project) and its 1.2 App Store description. When the app changes, update the site from those.

App Store listing: `https://apps.apple.com/us/app/korrvox/id6776199431`

## Architecture

A **buildless static multi-page site**. Seven real `.html` files at the repo root, one shared stylesheet, one shared script. There is no bundler, no framework, no build step, and no server-side component. Deploy by serving the repo root as-is.

The site previously was a single `index.html` that toggled seven `<div class="page">` sections with JavaScript. That has been replaced: each page is now a real document with its own URL, title, meta description, and canonical link, reachable without JavaScript.

## Deployment

**GitHub repo → Cloudflare Pages.** The Pages project is `korrvox-landing-page`, serving `korrvox-landing-page.pages.dev`. Pushing to `main` triggers the deploy. There is no build step to configure: Cloudflare serves the repo root as static files. No `CNAME` file is needed, since that is a GitHub Pages mechanism, not a Cloudflare one.

**Canonical host is the apex, `https://korrvox.com/`.** `www` should 301 to it. Every `rel="canonical"`, `og:url`, and `sitemap.xml` entry is written against the apex, so if that decision ever flips to `www`, all seven pages plus the sitemap have to change together.

### Open Cloudflare tasks

Verified 2026-09-11. Re-check before acting, since DNS changes.

1. **Add the apex as a custom domain on the Pages project.** Right now only `www.korrvox.com` is attached (CNAME to `korrvox-landing-page.pages.dev`). The apex still resolves to Fastmail (`103.168.172.52`, `.37`), returns 404 over HTTP, and presents a certificate that does not match the hostname, so `https://korrvox.com` fails to connect at all. Until this is fixed the canonical URL on every page points at a dead address.
2. **Redirect `www.korrvox.com` to the apex** with a 301, via a Redirect Rule.
3. **Turn off the SPA catch-all fallback.** Unknown paths currently return 200 with the homepage instead of a 404: `/definitely-not-real-xyz.html` serves `index.html`. That made sense for the old hash-routed single page and is wrong now that the pages are real files. It also hides genuine broken links from search engines.
4. **Do not touch the Fastmail MX, SPF, or DKIM records.** `info@korrvox.com` runs on this domain and appears on nearly every page. Only the apex A records need to change.

## File inventory

| Path | Purpose |
|---|---|
| `index.html` | Home |
| `features.html` | Full feature list |
| `how-it-works.html` | Long-form article, "Writing It on the Heart" |
| `about.html` | About the app, developer, and Bible translations |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of use |
| `contact.html` | Contact form |
| `assets/css/site.css` | Every style rule on the site |
| `assets/js/site.js` | Home page loop demo, copyright year, contact form |
| `assets/img/icon.png` | The app icon at 512px: apple-touch-icon, `og:image`, closing sections |
| `assets/img/icon-128.png` | The app icon at 128px: favicon and header wordmark |
| `assets/img/screenshots/*.png` | Four app screenshots, 560x1216 each |
| `robots.txt` | Allows all crawlers, points at the sitemap |
| `sitemap.xml` | All seven pages with absolute `https://korrvox.com/` URLs |
| `README.md` | Two lines: repo title and subtitle |

## Design

Redesigned 2026-11-30 to share the layout system of the Mitivox site (`../Mitivox-`, `css/style.css`). The two stylesheets use the same class names for the same pieces, so a layout fix in one usually ports straight to the other. Korrvox differs in its tokens (gold accent instead of periwinkle), the loop demo, and the extra article, checklist, and form styles.

Every page carries the same sticky header, and the same footer. Only the `aria-current="page"` marker differs between them.

- **Header** (`.site-head`): the wordmark (app icon plus "Korrvox") on the left, and `.site-nav` pill links on the right: Features, How It Works, About, Contact, and a gold "Get the app" App Store link. About, Contact, and the App Store link carry `.hide-sm` and only show from `44rem` up. There is no hamburger and no mobile drawer. Privacy and Terms are reached from the footer.
- **Footer** (`.site-foot`): one row of seven links, then the copyright and trademark lines.
- **Sections** (`.section`): full-width bands separated by a hairline top border. Each opens with a small uppercase gold `.label`, a large `<h2>`, and an optional `.section__intro`. `.section--tight` is the shorter variant used on the Features page.

## Page inventory

1. **Home** (`index.html`)
   `.hero` with a kicker pill, the `<h1>` "Memorize scripture in your own voice.", a lede, the App Store button plus "See how it works", and a `.phone` frame holding the record-and-loop screenshot. Then six sections: the loop demo (`#loop`, with three `.rules` cells under it), the four `.screens` screenshots, a `.details` grid with a Psalm 119:11 `.mini-verse` card, the built-in Bible (`#bible`, a large "4" beside a `.cats` list of the four translations), the `.plain` privacy strip, and a centered `.closing` section with the app icon and both buttons.

2. **Features** (`features.html`)
   `.hero.hero--page` intro, then eight `.section.section--tight` blocks, each a `.label` (the category name), an `<h2>` sentence, and a two-column `.details` grid of `.detail` items: Memory Cards, Voice & Audio, 8 Ways to Practice, Sequencer, Sleep Looper, Built-in Bible, Stay on Track, Settings & Customization. Ends with a `.closing` section.

3. **How It Works** (`how-it-works.html`)
   A `.doc.doc--article` page: an `<article>` with `<h1>` "Writing It on the Heart" and a `.doc__body` of seven `<section>` blocks, each led by an `<h2>`. Contains `.scripture` pull quotes (Deuteronomy 6:6-7, Colossians 3:16, Psalm 119:11, all ASV), a `.tip-box` of memorization methods, and a closing `.article-closing` block signed "The Creator of Korrvox".

4. **About** (`about.html`)
   A `.doc` page with `<h2>` sections: The App, The Developer, Bible Translations (KJV, ASV, BSB, WEB, all public domain, plus a note on other translations), Contact.

5. **Privacy** (`privacy.html`)
   A `.doc` page. "Last updated: November 2026". An intro line, a six-item `.checks` list, a `.toc`, then `<h2 id="s1">` to `s10`: Information We Collect, Microphone Access, Recite Aloud, iCloud, Backups, Tips, No Third-Party Sharing, Children's Privacy, Changes to This Policy, Contact.

6. **Terms** (`terms.html`)
   Same shape as Privacy, with thirteen sections: Agreement, License, Bible Content, User Content, Prohibited Use, Price, Tips & Refunds, Disclaimer of Warranties, Limitation of Liability, Trademarks, Governing Law (State of Florida), Severability, Changes to These Terms, Contact.

7. **Contact** (`contact.html`)
   A `.doc` page with a real `<form class="cform" novalidate>`: Name, Email, Topic (`<select>`: App Support / Bug Report / Feature Request / General Question), and Message. Submits JSON via `fetch` to `https://formspree.io/f/xaqkepkj`. Success and error states are separate `.form-note` divs. Below the form is a `.support-contact` card with the email address.

## Colors

Defined as custom properties on `:root` in `assets/css/site.css`.

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#06070d` | Page background, the `theme-color` meta value |
| `--bg-2` | `#0b0d17` | Raised panels: `.demo`, `.plain`, `.toc`, `.tip-box`, `.support-contact` |
| `--panel` | `#11131e` | Kicker pill, segmented control, nav hover, form fields |
| `--panel-2` | `#181b29` | Current nav link, pressed segment |
| `--line`, `--line-2` | white at 8% and 14% | Hairline borders and inset outlines |
| `--text` | `#f0f0f8` | Headings and primary text |
| `--text-2` | `#a6a9bd` | Body copy in sections |
| `--text-3` | `#6f7389` | Muted text: notes, meta lines, footer copy, the grey half of the hero `<h1>` |
| `--accent` | `#d4b25a` | Gold, matching the in-app wordmark: links, `.label`, solid buttons, checkmarks, scripture rule |
| `--accent-hi` | `#e3c676` | Hover state for solid buttons |
| `--accent-ink` | `#191304` | Text on gold |
| `--blue` | `#4f6ef7` | The app's button blue. Used only for the "Listen" bars in the loop demo |
| `--err` | `#f07070` | Field error messages and the form error note |

## Fonts

No web fonts. `--sans` is the system stack (San Francisco on Apple devices), used for everything. `--serif` (`ui-serif`, New York, Georgia) is used in italic for scripture only: `.scripture p`, `.mini-verse`, and `.closing blockquote`.

## Markup and conventions

- **Shared chrome is duplicated, not templated.** The header and footer are copied verbatim into all seven files. This is deliberate: it keeps the site buildless and means nav and footer render without JavaScript. The cost is that changing a nav or footer link means editing seven files. A parity check is `sed -n '/<footer/,/<\/footer>/p' *.html` with `aria-current` stripped; all seven should hash identically.
- **Landmarks.** Every page is `skip-link`, `<header class="site-head">` with `<nav aria-label="Main">`, `<main id="main">`, then `<footer class="site-foot">` with `<nav aria-label="Footer">`.
- **Navigation is real links.** There are no `onclick` handlers anywhere in the HTML. The current page is marked with `aria-current="page"`, which is also the CSS hook for the active style.
- **Class naming** is BEM-ish and shared with the Mitivox site: `site-head__inner`, `hero__lede`, `btn--solid`, `doc__body`, and so on. The article keeps three older names: `.scripture`, `.tip-box`, `.article-closing`.
- **The CSS is one file organized by banner comments** in the form `/* ── NAME ─── */`.
- **Buttons** are `.btn` with `.btn--solid` (gold) or `.btn--ghost` (outlined). The App Store button is a `.btn--solid` with an inline Apple glyph SVG marked `aria-hidden`, an explicit `aria-label="Download Korrvox on the App Store"`, and `target="_blank" rel="noopener"`. It appears in the header on every page, twice on Home, and once at the foot of Features.
- **Heading order.** Exactly one `<h1>` per page. Section headings are `<h2>`, items inside them `<h3>`.
- **The copyright year is dynamic.** The footer contains `<span data-year>2026</span>` and `site.js` overwrites the text with the current year on load.
- **Inline styles are limited to** the ruler tick positions and the two legend swatches in the loop demo.

## JavaScript

`assets/js/site.js` is one IIFE in strict mode and does exactly three things. No library, no framework.

1. **Loop demo.** Runs only when `#lane` exists (Home). Builds six "Listen" and six "Recite" bars for an 8 second recording across a 48 second lane, and repositions them when a silence gap button (None, 3 seconds, Match recording) is pressed. Updates the `#readout` sentence, including how many passes fit in a 10 minute walk.
2. **Copyright year.** Writes the current year into every `[data-year]` element.
3. **Contact form.** Returns early if `#cform` is absent, so the same file is safe on all seven pages. Validates all four fields including Topic, checks email shape with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, writes messages into per-field `#err-*` elements, sets `aria-invalid`, focuses the first invalid field, and clears each error as the user edits it. Only on a clean pass does it POST to Formspree and swap the form for the success or error note.

## Assets

- **Screenshots** live in `assets/img/screenshots/`, named for what they show: `bible-reader.png`, `record-and-loop.png`, `sequencer.png`, `library.png`. All four are 560x1216. Each is rendered inside a `.phone` frame (`.phone--sm` in the screenshots row) and carries explicit `width`/`height` attributes. All but the hero image use `loading="lazy"`.
- **The app icon** is the light-appearance icon from the Xcode asset catalog, exported at 512px and 128px.
- All asset references are **relative with no leading slash** (`assets/css/site.css`), so the site works served from a domain root or from a subpath.

## Known gaps

Listed only.

- `og:image` is the square app icon on every page. There is no 1200x630 social card.
- Canonical URLs, `og:url`, and `sitemap.xml` all hardcode `https://korrvox.com/` with `.html` extensions. If the site is served from a different host, or the host rewrites to extensionless URLs, those absolute URLs need updating together.
- The screenshots are PNGs totalling roughly 725KB. They are lazy-loaded and below the fold, but no WebP or AVIF variant exists and no `srcset` is provided.
- The How It Works article was not touched in the 1.2 content update. It does not mention Recite Aloud or the other practice modes.
- **The site contains zero em dashes, deliberately.** All 54 were rewritten into commas, colons, periods, or parentheses so the copy does not read as machine-generated. En dashes survive only in genuine numeric ranges (`0–60` seconds, `Deuteronomy 6:6–7`). Keep new copy em-dash-free; `grep -c '—' *.html` should return 0 for every file.
- There is no 404 page.
- The contact form posts to Formspree from the browser with no spam honeypot or rate limit beyond whatever Formspree applies.
