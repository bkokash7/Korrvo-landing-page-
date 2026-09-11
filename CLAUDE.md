# CLAUDE.md

Documentation of the Korrvox landing page as it currently exists in this repository. This file is descriptive only — it records what is in the code, not recommendations for changing it.

## What this site is

A single-page marketing/landing site for **Korrvox** ("Korrvox — Hide It in Your Heart"), described in the `<meta name="description">` tag as "a scripture memorization app built around the power of your own voice. Record verses, loop them as you sleep, and carry the Word wherever you go." It is an iPhone/iPad app (per hero pill copy: "iPhone & iPad"), sold as a one-time purchase with no subscriptions, built by **Seven Kilo Enterprises LLC** (contact: `info@korrvox.com`, domain `korrvox.com`). The app bundles the King James Version (KJV) and American Standard Version (ASV) of the Bible.

## File inventory

The entire repository consists of two files:

| File | Purpose |
|---|---|
| [index.html](index.html) | The entire site — markup, all CSS (in one `<style>` block), and all JS (in one `<script>` block). No other HTML, CSS, or JS files exist in the repo. |
| [README.md](README.md) | Two lines: repo title "Korrvo-landing-page-" and subtitle "Korrvox Landing page". |

There are no separate `.css` or `.js` files, and no image/media assets anywhere in the repository.

## Page inventory

This is **not** a multi-page site in the traditional sense — it is a single HTML document ([index.html](index.html)) containing seven `<div class="page" id="p-*">` sections. JavaScript (`go(id)`) toggles which one has the `.active` class (which sets `display: block`) and updates the URL hash (`#home`, `#features`, etc.) via `history.pushState`. All seven "pages" ship in the one file and load at once.

1. **Home** — `id="p-home"` (index.html:576-678)
   Hero section (wordmark "KORRVOX", tagline "hide it in your heart", subheading, description, feature pills: "iPhone & iPad", "One-time purchase", "No subscriptions", "KJV & ASV included", two CTA buttons "Explore Features" / "How It Works"); a 6-item "Essential Features" grid (Your Voice on Loop, Sleep Looper, Built-in Bible, Memory Games, Sequencer Playlists, Completely Private); a callout band ("One purchase. No subscriptions." + "Get in Touch" button); a scripture quote block (Psalm 119:11, ASV); footer.

2. **Features** — `id="p-features"` (index.html:681-766)
   Full feature list grouped into blocks: Memory Cards, Voice & Audio, Memory Games, Sequencer, Sleep Looper, Built-in Bible, Settings & Customization. Each block is a `.fblock` with a `.fbhead` title and a list of `.frow` items (colored bar + title + description).

3. **How It Works** — `id="p-how"` (index.html:769-866)
   Long-form article titled "Writing It on the Heart", subtitled "A Note from the Creator". Sections: The Challenge, What the Word Says (with scripture quotes: Deuteronomy 6:6–7, Colossians 3:16, Psalm 119:11, all cited ASV), Not Memorization — Formation, The Athlete Analogy (1 Timothy 4:8), How Your Brain Works With You, The Digital Age Problem, Practical Method (a `.tip-box` with "The Listen → Recite Method", "The 10 & 10 Method", "Use the Sleep Looper", plus a bullet list). Closes with an `.article-closing` block signed "— The Creator of Korrvox" and a Joshua 1:9 quote.

4. **About** — `id="p-about"` (index.html:869-906)
   Sections: The App, The Developer, Bible Translations (KJV 1611 public domain, ASV 1901 public domain — both "sourced from public domain databases"), Contact (`info@korrvox.com`).

5. **Privacy** — `id="p-privacy"` (index.html:909-956)
   "Effective Date: 2026". A `.hi-grid` of 6 checkmark highlights (Zero personal data collected, No login required, No ads/analytics/trackers, Voice recordings stored locally only, iCloud sync governed by Apple, Safe for all ages), followed by sections: Information We Collect, Microphone Access, iCloud, No Third-Party Sharing, Children's Privacy, Changes to This Policy, Contact.

6. **Terms** — `id="p-terms"` (index.html:959-1015)
   "Effective Date: 2026". A `.hi-grid` of 6 highlights (Personal non-commercial use, One-time purchase no hidden fees, KJV/ASV public domain, You own all content, Refunds via Apple's policy, App provided as-is), followed by sections: License, Bible Content, User Content, Prohibited Use, Purchases & Refunds, Disclaimer of Warranties, Limitation of Liability, Trademarks, Governing Law, Contact.

7. **Contact** — `id="p-contact"` (index.html:1018-1064)
   A form (`#cform`) with Name, Email, Topic (`<select>`: App Support / Bug Report / Feature Request / General Question), Message fields, and a "Send Message" button. Submits via `fetch()` to `https://formspree.io/f/xaqkepkj` (see [index.html:1114](index.html:1114)). Shows `#form-ok` ("Message received...") or `#form-err` ("Something went wrong...") divs on success/failure. Also displays a static contact block with `info@korrvox.com` and `korrvox.com`.

Every page shares the same fixed `<nav>` bar and the same `<footer>` markup (repeated verbatim in each page div rather than templated, since this is a static single file).

## Colors (exact hex/rgba values)

All defined as CSS custom properties on `:root` (index.html:14-29), plus a few literal values used inline:

| Token / value | Hex / rgba | Used for |
|---|---|---|
| `--bg` | `#0a0c1a` | Page background (`body`); also the `<meta name="theme-color">` value; also the `.notch` element background (unused, see Inconsistencies) |
| `--bg2` | `#10132a` | Mobile drawer background base color reference; gradient stop in `.callout` background; `.phone` background (unused) |
| `--bg3` | `#181b30` | `.pill` background; gradient stop in `.callout`; hover background for `.fc` and `.frow`; `.cform` input/select background |
| `--card` | `#13162b` | `.fc` (feature card) background; `.frow` background; `.tip-box` background; `.hi-item` background; `.contact-detail` background |
| `--border` | `rgba(255,255,255,0.07)` | Almost all hairline borders (`nav`, `.mob-menu`, `.fg` grid lines, `.frow`, `.callout` top/bottom border, `.fbhead` underline, `article-section h3` underline, `.tip-box`, `footer` top border, form inputs, `.hi-item`, `.contact-detail`) |
| `--gold` | `#c9a84c` | Primary accent — `.nav-logo`, `.lbl`, `.hero-eye`, `.hero-wordmark` (+ its text-shadow `rgba(201,168,76,.2)`), `.fc-title`, active nav link color, `.fbhead`, article `h1`, `.article-section h3`, `.scripture` left border + `cite` + background tint `rgba(201,168,76,.04)`, `.tip-box-title` is NOT gold (see blue below), `.article-closing` border tint `rgba(201,168,76,.16)` and gradient stop `rgba(201,168,76,.06)`, `.legal-wrap h1`, footer logo, several `.fc-bar`/`.frbar` accent bars, hero radial glow `rgba(201,168,76,.07)` |
| `--blue` | `#4f6ef7` | CTA/primary buttons (`.btn`, `.nav-cta`, `.send-btn`), some `.fc-bar`/`.frbar` accents, `.tip-box-title`, `.hi-check`, `.legal-body a`, `.contact-detail a`, form input focus border `rgba(79,110,247,.45)`, callout radial tint `rgba(79,110,247,.05)`, hero radial glow `rgba(79,110,247,.06)`, `.article-closing` gradient stop `rgba(79,110,247,.05)` |
| `--purple` | `#7b5ea7` | Some `.fc-bar`/`.frbar` accents (Sleep Looper, Sequencer, Completely Private), hero radial glow `rgba(123,94,167,.05)` |
| `--text` | `#f0f0f8` | Primary body text color, `h2`, `.frtitle`, contact `h1`, hi-check text emphasis (`.contact-detail strong`) |
| `--t2` | `#c0c0d0` | Secondary text — `.nav-links a`, `.btn-ghost`, quote text (`.qwrap blockquote`), `.pill b`, `.article-section p`, `.scripture p`, `.legal-body p` strong inline spans, `.contact-wrap .csub`... (also reused generally as a slightly dimmer body tone) |
| `--t3` | `#8a8aaa` | Tertiary/muted text — nav link default color, `.hero-tagline`, `.hero-p`, `.pill`, `.ss-head p` (unused block), `.fc-body`, `.callout p`, `.frdesc`, `.tip-box p`/`li`, `.hi-text`, `.legal-body p`, `.contact-wrap .csub`, `.contact-detail` |
| `--t4` | `#56566a` | Dim text — `.mob-menu a`, `.ss-cap` (unused), `.qattr`, `.legal-eff`, `.footer-nav a`, `.footer-copy` |
| `--t5` | `#2e2e42` | Very dim text — `.cform` placeholder text color, `.scroll-hint`, `.footer-seven`, `scroll-hint::after` gradient start |
| `--r` | `12px` (not a color; border-radius token) | `.fg` grid radius, `.article-closing` radius |

Other literal colors used outside the token system:
- `#fff` — button text color (`.btn`, `.send-btn`), `.nav-cta` text
- `#3d5de0` — hover state for blue buttons (`.btn:hover`, `.nav-cta:hover`, `.send-btn:hover`)
- `rgba(255,255,255,0.94)` region → `rgba(10,12,26,0.94)` — `<nav>` background (semi-transparent `--bg`)
- `rgba(10,12,26,0.98)` — `.mob-menu` background (semi-transparent `--bg`)
- `rgba(255,255,255,.035)`, `.05)`, `.08)`, `.09)`(approx via `.13`), `.13)`, `.22)` — assorted hover/border whites on nav links, `.btn-ghost`, `.phone` border, ham menu hover states
- `#f07070` — error state text/link color and border tint `rgba(247,79,79,.3)` in `#form-err`

## Fonts

Loaded via Google Fonts (index.html:9-10):
```
https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap
```

Three families are loaded, each with specific weights/styles:

- **Cinzel** (serif, weights 400/600/700 loaded) — used for display/heading elements: `.nav-logo`, `h2`, `.fc-title`, `.fbhead`, article `h1`, `.article-section h3`, `.tip-box-title`, `.legal-wrap h1`, `.contact-wrap h1`, `.footer-logo`. Applied weights in practice: `600` (`h2`, article `h1`), `700` (`.nav-logo`, `.hero-wordmark`). Font-size range examples: `13px`/`14px` (`.nav-logo`), `clamp(22px, 5.5vw, 42px)` (`h2`), `clamp(40px, 12vw, 120px)` (`.hero-wordmark`), `11px` (`.fc-title`), `10px` (`.fbhead`, `.tip-box-title`), `clamp(24px, 5vw, 38px)` (article `h1`).
- **Lora** (serif, loaded as regular/medium, roman and italic: `ital,wght@0,400;0,500;1,400;1,500`) — used for editorial/quote copy: `.intro`, `.hero-tagline` (italic), `.hero-h`, `.ss-head p` (unused), `.qwrap blockquote` (italic), `.article-wrap .subtitle` (italic), `.article-section p`, `.scripture p` (italic), `.article-closing p`, `.contact-wrap .csub`. Sizes range from `13px` to `clamp(15px, 2.6vw, 21px)`.
- **DM Sans** (sans-serif, opsz axis, weights 300/400/500 loaded) — the default body font (`body { font-family: 'DM Sans', sans-serif; font-weight: 300; }`), and explicitly re-applied on `.btn`, `.send-btn`, `.cform input/textarea/select`. Weight `500` used for `.nav-cta`, buttons, `.frtitle`, `.pill b`. Base body size is unset (browser default ~16px inherited by most `.fc-body`/`.frdesc` at `13px`/`12px` explicitly).

Fallback stacks: `serif` (Cinzel, Lora) and `sans-serif` (DM Sans) — no other fallback fonts specified.

## Markup structure & conventions

- **Single file, single `<style>`, single `<script>`.** No build system, no external JS/CSS files.
- **CSS is organized in named comment blocks** using a `/* ── NAME ─── */` banner convention, in this order: TOKENS, RESET, NAV, PAGE SYSTEM, LAYOUT HELPERS, BUTTONS, HERO, SCREENSHOTS, FEATURE GRID, CALLOUT, QUOTE, FEATURES PAGE, ARTICLE / HOW IT WORKS, LEGAL / ABOUT, CONTACT, FOOTER.
- **Page routing is done entirely client-side** with no server routing: `PAGES` array (`home`, `features`, `how`, `about`, `privacy`, `terms`, `contact`) in the `<script>` at the bottom; `go(id)` shows the matching `#p-<id>` div, updates nav `.active` classes on `#nl-<id>` (desktop) and `#mn-<id>` (mobile), scrolls to top, closes the mobile menu, and pushes `#<id>` to the URL hash. On load and on `popstate`, the current hash is read and passed to `go()`.
- **Class naming** is short/utility-flavored, largely BEM-less abbreviations tied to their section: prefixes like `nav-*`, `mob-*`, `hero-*`, `ss-*` (screenshots, unused), `fc-*` (feature card), `fg` (feature grid), `fblock`/`fbhead`/`frow`/`frbar`/`frtitle`/`frdesc` (features page rows), `article-*`, `legal-*`, `hi-*` (highlight grid item), `cform`/`cf-*` (contact form fields), `footer-*`. Generic helpers: `.wrap` (max-width content container), `.lbl` (small uppercase eyebrow label), `.intro`, `.vdiv` (vertical divider), `.btn`/`.btn-ghost`.
- **IDs** follow a `p-<page>` (page section), `nl-<page>` (desktop nav link), `mn-<page>` (mobile nav link) pattern, plus a handful of one-off functional IDs (`ham`, `mob`, `cform`, `cf-name`, `cf-email`, `cf-subj`, `cf-msg`, `send-btn`, `form-ok`, `form-err`).
- **Nav** (index.html:550-573): a fixed `<nav>` with a logo (`onclick="go('home')"`), a `<ul class="nav-links">` shown only at `min-width: 720px` (hidden below that via `display: none` on `.nav-links`), and a hamburger button (`.ham`, shown only below 720px) that toggles `#mob`, a separate fixed mobile drawer `<div class="mob-menu" id="mob">`. Every nav/menu link uses `onclick="go('<id>')"` rather than `href` — there are no real anchor links between pages, only JS-driven `.page` visibility toggles plus a `#hash` for deep-linking/back-button support.
- **Footer** (e.g. index.html:659-677): repeated identically (with only the copyright line differing slightly on the Home page — the Home footer includes extra trademark/PD text, other pages use a shorter "All rights reserved." line) at the bottom of every one of the 7 page divs. Structure: `.footer-logo` + `.footer-sub` (wordmark + tagline), a `<nav class="footer-nav">` with the same 7 links (`Home, Features, How It Works, About, Privacy, Terms, Contact`) each using `onclick="go(...)"`, then one or two `<p class="footer-copy">`/`.footer-seven` lines.
- **Buttons** use `<button class="btn" onclick="go('...')">` or `.btn.btn-ghost` for secondary actions; no `<a href>` navigation is used anywhere for internal routing.
- **Responsive breakpoints**: a single breakpoint at `min-width: 720px` is used repeatedly to switch nav from mobile (hamburger) to desktop (inline links), and to adjust `.wrap`/`.article-wrap`/`.legal-wrap`/`.fblock` padding. `.fg` (feature grid) adds breakpoints at `560px` (2 columns) and `860px` (3 columns).

## Assets

There are **no image, font-file, icon, or media assets** in the repository. Everything visual is CSS (colors, gradients, box-shadows) or text/emoji (the checkmark `✓` character used directly in `.hi-check` spans, and a manually-encoded left double quotation mark `\201C` in the `.qwrap blockquote::before` CSS content). Fonts are loaded remotely from Google Fonts, not hosted locally — there is no `/fonts`, `/assets`, `/img`, or similar directory.

## Things that look broken or inconsistent (listed only, not fixed)

- The CSS for a screenshots section is fully defined (`.ss-wrap`, `.ss-head`, `.ss-row`, `.ss-item`, `.phone`, `.notch`, `.ss-cap` at index.html:248-284) but there is no corresponding HTML markup anywhere in the document — no page uses these classes, and there are no `<img>` tags or screenshot assets in the repo at all.
- The desktop `<ul class="nav-links">` (index.html:552-559) has 6 links (Home, Features, How It Works, About, Privacy, Contact) and omits **Terms**, while the mobile drawer `#mob` (index.html:565-573) has 7 links including Terms. Terms is only reachable on desktop via footer links or direct `#terms` hash, not from the top nav.
- `.tip-box-title` (index.html:415-419) is styled with `color: var(--blue)` even though it lives inside an otherwise gold-accented article and every other section heading (`.fbhead`, `.article-section h3`) uses `--gold`.
- The Home page footer copy (index.html:673-676) is longer/different (adds Apple trademark line and KJV/ASV public-domain line) than the identical shorter "© 2026 Seven Kilo Enterprises LLC. All rights reserved." footer copy used on all six other pages.
- `<meta name="theme-color" content="#0a0c1a">` matches `--bg` exactly but is a hardcoded literal rather than referencing the token (expected, since meta tags can't use CSS variables, but noted since it must be kept in sync manually).
- The Contact form's Topic `<select id="cf-subj">` value is read and sent to Formspree (index.html:1120) but there's no client-side validation requiring a topic to be selected (only name, email, and message are validated in `sendForm()`, index.html:1110), so "Select a topic…" can be submitted as an empty string.
- Privacy policy and Terms of Use both list `"Effective Date: 2026"` with no specific month/day (index.html:913, 963).
- The footer's copyright year (`© 2026`) is hardcoded across all seven pages rather than computed, so it will silently go stale after 2026.
