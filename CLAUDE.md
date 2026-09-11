# CLAUDE.md

Documentation of the Korrvox landing page as it currently exists in this repository. Descriptive only: it records what is in the code, not recommendations for changing it.

## What this site is

A marketing site for **Korrvox**, a scripture memorization app for **iPhone and iPad only** (no Apple Watch version exists, and the site contains no reference to one). The app is built around recording your own voice reading a verse and looping it back. Published by **Seven Kilo Enterprises LLC** (contact `info@korrvox.com`, domain `korrvox.com`). Ships with the King James Version and American Standard Version, both public domain.

**The site states no price and no pricing model.** There is deliberately nothing anywhere about cost, subscriptions, one-time purchase, tiers, or the app being free. Pricing lives on the App Store listing only. The single exception is the Terms "Purchases & Refunds" section, which says that Apple processes purchases and that refunds follow Apple's policy; it names no price and no purchase model. Keep it that way when editing copy.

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
| `assets/js/site.js` | Mobile menu, copyright year, contact form |
| `assets/img/favicon.svg` | Gold "K" on the dark background color, drawn as a path |
| `assets/img/screenshots/*.png` | Four app screenshots, 560x1214 each |
| `robots.txt` | Allows all crawlers, points at the sitemap |
| `sitemap.xml` | All seven pages with absolute `https://korrvox.com/` URLs |
| `README.md` | Two lines: repo title and subtitle |

## Page inventory

Every page carries the same fixed header nav, the same mobile drawer, and a byte-identical footer. Only the `aria-current="page"` marker differs between them.

1. **Home** (`index.html`)
   Hero: eyebrow "Scripture Memorization App", `<h1>` wordmark KORRVOX, tagline "hide it in your heart", subheading, description, four pills ("iPhone & iPad", "Works offline", "No trackers", "KJV & ASV included"), and three actions: App Store button (primary), "Explore Features", "How It Works". A "Scroll" hint is absolutely positioned at the bottom.
   Then: a gold vertical divider, the screenshots section, a six-card "Essential Features" grid, a callout band ("Nothing leaves your device.") with an App Store button plus "Get in Touch", and a Psalm 119:11 quote block.

2. **Features** (`features.html`)
   `.phead` intro, then seven `.fblock` sections, each an `<h2 class="fbhead">` plus a stack of `.frow` items: Memory Cards, Voice & Audio, Memory Games, Sequencer, Sleep Looper, Built-in Bible, Settings & Customization.

3. **How It Works** (`how-it-works.html`)
   An `<article>` with `<h1>` "Writing It on the Heart". Eight `<section class="article-section">` blocks, each led by an `<h2>`: The Challenge, What the Word Says, Not Memorization, The Athlete Analogy, How Your Brain Works With You, The Digital Age Problem, Practical Method. Contains `.scripture` pull quotes (Deuteronomy 6:6-7, Colossians 3:16, Psalm 119:11, all ASV), a `.tip-box` of memorization methods, and a closing `.article-closing` block signed "The Creator of Korrvox".

4. **About** (`about.html`)
   `.legal-wrap` with `<h2>` sections: The App, The Developer, Bible Translations (KJV 1611, ASV 1901, both public domain), Contact.

5. **Privacy** (`privacy.html`)
   "Effective Date: 2026". A six-item `.hi-grid` of checkmark highlights, then `<h2>` sections: Information We Collect, Microphone Access, iCloud, No Third-Party Sharing, Children's Privacy, Changes to This Policy, Contact.

6. **Terms** (`terms.html`)
   "Effective Date: 2026". A six-item `.hi-grid`, then `<h2>` sections: License, Bible Content, User Content, Prohibited Use, Purchases & Refunds, Disclaimer of Warranties, Limitation of Liability, Trademarks, Governing Law, Contact.

7. **Contact** (`contact.html`)
   A real `<form novalidate>` with Name, Email, Topic (`<select>`: App Support / Bug Report / Feature Request / General Question), and Message. Submits JSON via `fetch` to `https://formspree.io/f/xaqkepkj`. Success and error states are separate `.form-note` divs. Below the form is a static contact block.

## Colors

Defined as custom properties on `:root` in `assets/css/site.css`.

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#0a0c1a` | `body` background, `.notch`, the `theme-color` meta value, favicon background |
| `--bg2` | `#10132a` | `.phone` body, `.callout` gradient start, `<select>` option background |
| `--bg3` | `#181b30` | `.pill`, `.callout` gradient end, hover state of `.fc` and `.frow`, form field backgrounds, `.form-note` |
| `--card` | `#13162b` | `.fc`, `.frow`, `.tip-box`, `.hi-item`, `.contact-detail` |
| `--border` | `rgba(255,255,255,0.07)` | Nearly every hairline border and the `.fg` grid lines |
| `--gold` | `#c9a84c` | Primary accent: nav logo, `.lbl`, hero wordmark, active nav links, `.fc-title`, `.fbhead`, article and legal `<h1>`, `.article-section h2`, `.legal-body h2`, `.tip-box-title`, `.scripture` border and `cite`, footer logo |
| `--blue` | `#4f6ef7` | All primary buttons (`.btn`, `.appstore`, `.send-btn`), some accent bars, `.hi-check`, body links in `.legal-body` and `.contact-detail` |
| `--blue-d` | `#3d5de0` | Hover state for every blue button |
| `--purple` | `#7b5ea7` | Accent bars on Sleep Looper, Sequencer, and Completely Private items |
| `--text` | `#f0f0f8` | Body text, `h2`, `.frtitle`, contact `<h1>`, form input text |
| `--t2` | `#c0c0d0` | `.btn-ghost`, blockquote text, `.article-section p`, `.scripture p`, `<strong>` inside prose |
| `--t3` | `#8a8aaa` | Muted text: nav links, hero tagline and paragraph, `.fc-body`, `.frdesc`, `.legal-body p`, `.hi-text` |
| `--t4` | `#56566a` | Dim text: mobile menu links, `.ss-cap`, `.qattr`, `.legal-eff`, footer nav and copyright, form labels |
| `--t5` | `#2e2e42` | Very dim: input placeholders, `.scroll-hint`, `.footer-seven` |
| `--err` | `#f07070` | Field error messages and the form error note |
| `--r` | `12px` | Border radius for `.fg` and `.article-closing` |
| `--nav-h` | `56px` | Nav height, also the mobile drawer's top offset |

Literals used outside the token set: `#fff` on button text; `rgba(10,12,26,0.94)` and `rgba(10,12,26,0.98)` for the translucent nav and drawer; assorted low-alpha whites (`.035`, `.05`, `.08`, `.13`, `.22`) for hover states and inner borders; low-alpha gold, blue, and purple in the hero glow, callout tint, scripture background, and `.article-closing` gradient.

## Fonts

All three load from Google Fonts in a single request, with `preconnect` to both `fonts.googleapis.com` and `fonts.gstatic.com`.

- **Cinzel** (serif, weights 400/600/700). Display and headings: nav logo (700), hero wordmark (700), `h2` and `.phead h1` (600), article and legal `<h1>` (600), `.fc-title`, `.fbhead`, `.article-section h2`, `.legal-body h2`, `.tip-box-title`, `.footer-logo`. Sizes run from 10px for small uppercase heads up to `clamp(40px, 12vw, 120px)` for the hero wordmark.
- **Lora** (serif, roman and italic at 400/500). Editorial voice: `.intro`, hero tagline (italic) and subheading, blockquotes (italic), article subtitle (italic), `.article-section p`, `.scripture p` (italic), `.article-closing p`, `.contact-wrap .csub`, `.form-note`. Sizes 11px to `clamp(15px, 2.6vw, 21px)`.
- **DM Sans** (sans-serif, optical-size axis, weights 300/400/500). The body default at weight 300, re-declared on buttons and form controls. Weight 500 for button labels, `.frtitle`, and `.pill b`.

Fallbacks are the generic `serif` and `sans-serif` only.

## Markup and conventions

- **Shared chrome is duplicated, not templated.** The header, mobile drawer, and footer are copied verbatim into all seven files. This is deliberate: it keeps the site buildless and means nav and footer render without JavaScript. The cost is that changing a nav or footer link means editing seven files. A parity check is `sed -n '/<footer/,/<\/footer>/p' *.html` with `aria-current` stripped; all seven should hash identically.
- **Landmarks.** Every page is `skip-link`, `<header>` with `<nav aria-label="Main">`, the drawer div, `<main id="main">`, then `<footer class="site-footer">` with `<nav aria-label="Footer">`.
- **Navigation is real links.** Every nav, footer, and button link is an `<a href>` to a real file. There are no `onclick` handlers anywhere in the HTML. The current page is marked with `aria-current="page"`, which is also the CSS hook for the active style, so there is no separate `.active` class.
- **Nav and drawer hold the same seven links** in the same order: Home, Features, How It Works, About, Privacy, Terms, Contact. The App Store button sits outside that list in `.nav-right`, alongside the hamburger.
- **One breakpoint switches the nav** at `min-width: 960px`: below it the hamburger shows and `.nav-links` is hidden; above it the inline list shows and the hamburger is hidden. Content padding uses a separate `720px` breakpoint. The feature grid steps at `560px` and `860px`; the screenshot row resizes at `960px` and `1100px`.
- **Class naming** is short, section-scoped abbreviation rather than BEM: `nav-*`, `mob-*`, `hero-*`, `ss-*` (screenshots), `fc-*` / `fg` (feature cards and grid), `fblock` / `fbhead` / `frow` / `frbar` / `frtitle` / `frdesc` (features page), `article-*`, `legal-*`, `hi-*` (highlight grid), `cform` / `cf-*` (contact fields), `footer-*`. Shared helpers: `.wrap`, `.lbl`, `.intro`, `.vdiv`, `.sec-head`, `.btn`, `.btn-ghost`, `.appstore`.
- **The CSS is one file organized by banner comments** in the form `/* ── NAME ─── */`, in this order: TOKENS, RESET, SKIP LINK, NAV, APP STORE BUTTON, LAYOUT HELPERS, BUTTONS, HERO, SCREENSHOTS, FEATURE GRID, CALLOUT, QUOTE, FEATURES PAGE, ARTICLE, LEGAL / ABOUT, CONTACT, FOOTER.
- **The App Store button** appears three times on the home page (nav, hero, callout) and once per interior page (nav). It uses an inline Apple glyph SVG marked `aria-hidden`, an explicit `aria-label="Download Korrvox on the App Store"`, and `target="_blank" rel="noopener"`. The `.appstore-sm` modifier is the compact nav variant.
- **Heading order.** Exactly one `<h1>` per page. On the home page it is the hero wordmark; elsewhere it is the page title. Section headings are `<h2>`.
- **The copyright year is dynamic.** The footer contains `<span data-year>2026</span>` and `site.js` overwrites the text with the current year on load. The hardcoded `2026` is the no-JavaScript fallback.
- **Inline styles are limited to accent-bar colors** (`style="background:var(--gold)"` on `.fc-bar` and `.frbar`) and one margin on the home page divider. Everything else lives in the stylesheet.

## JavaScript

`assets/js/site.js` is one IIFE in strict mode and does exactly three things. No library, no framework.

1. **Mobile menu.** Toggles `.open` on `#mob` and keeps `aria-expanded` on `#ham` in sync. Closes on Escape (returning focus to the button), on an outside click, and when the viewport crosses `960px`.
2. **Copyright year.** Writes the current year into every `[data-year]` element.
3. **Contact form.** Returns early if `#cform` is absent, so the same file is safe on all seven pages. Validates all four fields including Topic, checks email shape with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, writes messages into per-field `#err-*` elements, sets `aria-invalid`, focuses the first invalid field, and clears each error as the user edits it. Only on a clean pass does it POST to Formspree and swap the form for the success or error note.

## Assets

- **Screenshots** live in `assets/img/screenshots/`, named for what they show rather than their source filename: `bible-reader.png`, `record-and-loop.png`, `sequencer.png`, `library.png`. All four are 560x1214, downscaled from 1179x2556 iPhone captures. Each is rendered inside a `.phone` frame with a `.notch` bar, carries explicit `width`/`height` attributes to reserve layout space, and uses `loading="lazy"` plus `decoding="async"`.
- **The favicon** is `assets/img/favicon.svg`, a gold `K` path on a rounded `#0a0c1a` square. It is referenced as `type="image/svg+xml"`. There is no `.ico` fallback and no PNG apple-touch-icon.
- All asset references are **relative with no leading slash** (`assets/css/site.css`), so the site works served from a domain root or from a subpath.

## Known gaps

Listed only.

- `og:image` is not set on any page. Shared links will render a card with title and description but no image. The screenshots are 560x1214 portrait, which is the wrong aspect for the 1200x630 an Open Graph image wants, so none of them was wired up as a substitute.
- Canonical URLs, `og:url`, and `sitemap.xml` all hardcode `https://korrvox.com/` with `.html` extensions. If the site is served from a different host, or the host rewrites to extensionless URLs, those absolute URLs need updating together.
- The screenshots are PNGs totalling roughly 725KB. They are lazy-loaded and below the fold, but no WebP or AVIF variant exists and no `srcset` is provided.
- Privacy and Terms both say "Effective Date: 2026" with no month or day.
- The `.hi-check` checkmark is the literal character `✓` in a `<span aria-hidden="true">` rather than an icon or pseudo-element.
- **The site contains zero em dashes, deliberately.** All 54 were rewritten into commas, colons, periods, or parentheses so the copy does not read as machine-generated. En dashes survive only in genuine numeric ranges (`0–60` seconds, `Deuteronomy 6:6–7`). Keep new copy em-dash-free; `grep -c '—' *.html` should return 0 for every file.
- There is no 404 page.
- The contact form posts to Formspree from the browser with no spam honeypot or rate limit beyond whatever Formspree applies.
