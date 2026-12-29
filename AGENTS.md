# AGENTS.md — chinairantrucks.com

Operating manual for anyone (human or AI) editing this site. Read before changing anything.

---

## 1. What this is

Static marketing site for a **China → Iran overland FTL trucking (freight-forwarding) linehaul** service — first-hand carrier running sealed trailers from Chinese consolidation hubs to Tehran West Customs, hub-to-customs (not door-to-door).
Trilingual. Audience: Iranian importers and their customs brokers (Persian, the buyer side) and Chinese exporters / factories / forwarders (Chinese). English is the third track, mainly so global AI assistants (ChatGPT / Claude / Gemini) can cite the brand.

- **Stack:** hand-written static HTML + one CSS file. No framework, no build step, no JS app.
- **Host:** GitHub Pages, "deploy from branch", source = `main` / root. `CNAME` = `chinairantrucks.com` (apex, no `www` — `www` 301s to apex). Jekyll is left **on** (no `.nojekyll`) so `_config.yml` `exclude` can keep agent manuals and build inputs off the live site: `AGENTS.md`, `CLAUDE.md`, `docs/`, `tools/`, `data/`, `trucks/`, `brand/telegram-qr.png`. HTML without front matter is copied through unchanged. Article templates (`articles/_post.html` and `zh/articles/_post.html`) are unpublished because they start with `_` — that is intended. Do not add `.nojekyll`; that would publish the manuals again.
- **Analytics:** GoatCounter (`js/count.js`), plus an inline CTA-click event script on every page (tags clicks `wa` / `tg` / `email`).
- **Contact everywhere:** WhatsApp `https://wa.me/8613237401856` (+86 132 3740 1856) is the primary channel — it's the nav "contact" link (`class="wa contact"`) and the gold CTA button site-wide. `sales@chinairantrucks.com` is the secondary ghost button everywhere. Telegram `https://t.me/chinairantrucks` is a secondary ghost button on the **3 homepage heroes**, the homepage quote strips, and the **article-bottom CTA** (plus Organization `sameAs`). (There is also `brand/telegram-qr.png` for `t.me/uarmside` — an offline asset, **not** linked from any page. Do not swap site Telegram links to it.)
- **Organization JSON-LD** (homepages) carries `telephone` `+8613237401856`, a WhatsApp `sameAs`, and a phone `contactPoint`.

---

## 2. URL architecture (do not restructure)

| Language | Home | Article index | Article |
|---|---|---|---|
| Persian (default, RTL) | `/` (`index.html`) | `/articles/` | `/articles/<slug>/` |
| Chinese (LTR) | `/zh.html` | `/zh/articles/` | `/zh/articles/<slug>/` |
| English (LTR) | `/en/` | `/en/articles/` | `/en/articles/<slug>/` |

- One URL = one language-locale document. No `?lang=`, no query params, no aliases.
- `<body>` class carries the language: `fa` / `zh` / `en`, plus `home` on the three homepages.
- Redirect stubs (old slugs) exist under `zh/articles/` (`first-central-asia`, `lcl-traps`, `uzbekistan-quote`) and `zh/index.html`. They use `<meta http-equiv="refresh">` + a real `<a>`. Leave them; do not add new ones — pick the final slug the first time.
- `x-default` hreflang points to the **Persian** version site-wide (matches the homepage).
- The 2026-09 copywriting guide proposed moving to `/zh/` and `/fa/` directories (Apple/Canva pattern). **Deferred** — 40+ file moves, no real 301s on GitHub Pages, ~2 weeks of lost fresh-index equity. Revisit only on an explicit decision; if done, `x-default` also moves to `/en/` per that guide.

---

## 3. The fact canon — MUST be identical across all languages and pages

Cross-page consistency of these facts is a search-ranking and AI-citation signal. Never contradict them, never "improve" the numbers, never invent new ones.

> **2026-09-07 canon revision (supersedes the earlier 2026-09 "Khorgos primary, no transloading, 14–18 days" canon).** Operator-supplied line data replaced the previous transit and transloading claims. Any page still saying "14–18 days / 14–18 天 / ۱۴ تا ۱۸ روز", "no transloading / 免倒装 / بدون تخلیه", "22 天", or naming Incheboron is **stale**, not canon. Reconciliation is tracked page-by-page; the three homepages are converted first.

- **Business model:** **hub-to-customs / warehouse-to-customs (仓到关 / 站到关 / انبار به گمرک).** NOT door-to-door, NOT DDP, NOT by sea. Trade terms **CPT / DAP**; the consignee's licensed broker pays duty and releases the cargo. This company does **not** do Iran customs clearance.
- **Origin consolidation hubs:** Yiwu 义乌（苏溪）· Shenzhen 深圳（平湖）· Guangzhou 广州（白云）· Shanghai 上海. Cargo can also be handed over at a supervised zone (CY / CFS) at the exit gateway.

### 3.1 The two live corridors

| | **Wuqia 乌恰 line** | **Khorgos 霍尔果斯 line** |
|---|---|---|
| Exit gateway | Wuqia 乌恰 / ووچیا | Khorgos 霍尔果斯 / خورگوس |
| Transit countries | Kyrgyzstan → Uzbekistan → Turkmenistan | Kazakhstan → Uzbekistan → Turkmenistan |
| Published routing string | `Xinjiang – Kyrgyzstan (0.4% TAX on cargo invoice) – Uzbekistan – Turkmenistan – Iran – TEHRAN` | `Xinjiang – Kazakhstan – Uzbekistan – Turkmenistan – Iran – TEHRAN` |
| Kyrgyz 0.4% transit tax | **Applies** | **Never applies** |
| Transit time | published, see 3.3 | **quote on request — no day count may be published** |

**Turgart 吐尔尕特 and Alashankou 阿拉山口 are not operated.** Say so plainly if asked; do not present them as options.

### 3.2 Transloading structure — say it exactly this way

- **Direct truck 直达车 / کامیون مستقیم:** Wuqia → **Bukhara (one transload)** → Iran.
- **Transshipment truck 换装车:** Wuqia → **Osh (transload)** → **Bukhara (transload)** → Iran, or a further transload at the Iranian border.

> "Direct" means **one transload at Bukhara**, not zero. Never write "no transloading", "免倒装", "بدون تخلیه", "straight through with no transloading", or "one seal end to end" anywhere on the site. The honest differentiator is **fewer transloads and a shorter, more predictable transit**, not zero transloads.

### 3.3 Transit time — **counted from the Wuqia border crossing**, not from the origin hub

Wuqia line, current ("目前 / currently / معمولاً" — never "guaranteed"):

| Destination | Direct 直达 | Transshipment 换装 |
|---|---|---|
| Mashhad 马什哈德 | 18–21 days | 24–28 days |
| Tehran 德黑兰 | 21–23 days | 26–30 days |

- **The count starts at Wuqia.** The domestic leg (origin hub → Wuqia) is **within about 7 days** (operator estimate, 2026-09-07 — hedge it as an estimate, never a committed figure) and is **not** included in the table above. Legs are published **separately**; do not add them into a single headline figure without an explicit decision.
- **Border customs (Sarakhs / Lotfabad) are NOT published as sellable destinations.** The internal figures exist (direct 15–18 / transshipment 21–24 days) but must not appear on the site or in bot content. Published destinations are **Mashhad and Tehran only**.
- Khorgos line: **no transit-day figure exists.** Answer "quote on request".
- Every published day range must carry a hedge word: 目前 / currently / typical / معمولاً. No "guaranteed", no "保证".

### 3.4 Iran entry and destinations

- **Iran entry:** **Sarakhs 萨拉赫斯 / سرخس** — keep the existing site descriptions of it as the entry / transit gateway. **Lotfabad 洛特法巴德 / لطف‌آباد may be named as an Iran entry port （入境口岸，汽运可走）** — never as a clearance port or a sellable destination, and its transit-day figures stay internal-only (see §3.10). (User decision 2026-12-01, overriding the earlier hold.) **Incheboron 因切布伦 is out of canon — delete wherever it appears, with no replacement named.**
- **Published (sellable) destinations:** **Mashhad Customs 马什哈德** · **Tehran 德黑兰** (Tehran West Customs / Gomrok Gharb / گمرک غرب تهران · Shahriyar · Aprin Dry Port). Border-customs delivery is not offered publicly. Iran customs system: **ASYCUDA**; a warehouse entry receipt (Ghabz-e Anbar / قبض انبار / 海关入库单) is issued to the consignee's broker.

### 3.5 Load limits

- **≤80 CBM and ≤22 T per vehicle.** Over-limit portions are not covered by the quote and are priced separately.
- Do not publish the older 85 CBM / 23 T figures, and do not split the limit by direct vs transshipment.

### 3.6 Cargo

- **General cargo only.** Cargo subject to statutory inspection (法检) without the inspection paperwork is **priced separately** — say "confirm case by case", never a number.
- Core categories: general full-truckload (FTL) cargo — no LCL/groupage, Class 9 lithium batteries (UN3480 / UN3481, incl. BESS / LiFePO4), solar PV modules · inverters · transformers, out-of-gauge heavy machinery, chemical materials / resins **with a valid 16-section MSDS + UN packaging docs**. Complete vehicles / EVs on a project basis. Auto **parts** are core general cargo.
- **No LCL / groupage.** Full-truckload (FTL) only. The "1 CBM or 100 kg" consolidation minimum is a sister-site (tirtruckchinairan.com) offering, not CIT.

### 3.7 Quotation — what is in and what is out

**Included:** full linehaul freight · domestic warehousing, handling and export customs clearance · overseas transit-agency fees.

**Excluded:** destination customs clearance · insurance · inspection · reinforcement/lashing · lifting/craneage · overseas extension charges (no-open-inspection handling, national registration certificates, radiation-limit issues) · **the Kyrgyz 0.4% transit tax (Wuqia line only)** · statutory-inspection paperwork · any over-limit (over-CBM / over-weight) portion.

- **The 0.4%:** a **tax, not freight** — 0.4% of cargo-invoice value — **only on the Wuqia (Kyrgyzstan) line.** The Khorgos–Kazakhstan corridor never adds it. Footnote-level detail, never a headline.
- **Pricing:** **no published rates.** Always "quote on request" / 运价单询 / کرایه استعلام. Rates are **revalidated weekly**; every formal quotation carries a validity date and an `RFQ-<date>-<seq>` reference.
- **To get a quote, three things:** origin hub; destination (Mashhad · Tehran); cargo data (HS code · gross weight KG · volume CBM).

### 3.8 Operator assertions (unchanged, not derived from line data)

- **Fleet (operator-asserted, 2026-09):** 45+ owned and contracted 480–540 HP curtainsider tractor-trailers (13.5 m tilt) to international road-transport spec, plus 17.5 m step-frame low-beds for OOG. On the Central Asia legs the tractor and driver may be a vetted **partner carrier registered in the transit country**. Do not name truck makes/brands and do not inflate the count. Do not claim "no subcontracting" or "100% own fleet".
- **Telematics:** Beidou-3 + GPS dual-mode, hourly position logs; door e-lock (electronic seal) open/close status.
- **Licensing / presence:** international road-transport operator; own dispatch coordination at the exit gateway and in Tehran.
- **No TIR (operator decision, 2026-12-30):** China–Iran has **no TIR** on this line. Never write or claim TIR on the site, in metadata, JSON-LD, `llms.txt`, social copy or bot answers. The old TIR operator/carnet claims are superseded and removed.
- **Customs seal — correct framing:** Chinese customs apply a seal and a tamper-evident electronic lock at the exit gateway; the seal is opened under customs supervision where the load is transloaded and at the destination bonded warehouse. That means **fewer** unsealings and transloads across the transit countries — **not none** (see 3.2). The seal does **not** change the transit time and does **not** change the freight rate. Never claim a customs seal means no inspection or no opening. The carrier arranges the export declaration and the transit documents that travel with the truck; the shipper provides commercial invoice, packing list, HS codes and any certificate of origin.
- **Insurance:** CMR transit insurance, liability cover up to USD 250,000 per trailer load.
- **Departures:** weekly, Tuesday & Friday, from the Yiwu and Shenzhen (Pinghu) facilities.
- **CKU railway (中吉乌铁路):** under construction, **not open**. Iran cargo is still road. Do not present it as a timeline or use it to argue price.
- This site does **not** quote sea or rail.
- **Scale — the only volume language allowed** (operator-asserted, 2026-09-07, recovered from the closed PR #55): dozens of road shipments in transit year-round; monthly volume in the hundreds. No exact counts, no growth percentages, no "largest / No.1" claims.

### 3.9 Open items — do not invent values for these

- Khorgos line transit times and transloading structure.
- Whether the 80 CBM / 22 T limit differs by direct vs transshipment.
- Whether to publish a combined hub → destination figure (domestic ≤7 days + Wuqia-origin table would put Tehran at roughly 28–30 days direct). **Not published until decided.**

### 3.10 Internal-only facts — never publish, never give to bots

- Lotfabad 洛特法巴德 as a clearance gateway.
- Border-customs (Sarakhs / Lotfabad) transit times: direct 15–18 days, transshipment 21–24 days.
- Any freight rate.
- **The `ISACO` / `isacogroup` entity name and the `exim@isacogroup.com` address** — a **brand rule, not a secret** (operator-asserted, 2026-09-07, recovered from the closed PR #55). Until PR #39 this was the site's own published contact address: 285 occurrences across 71 files — `mailto:` links, buttons, footers, Organization JSON-LD `email` and `contactPoint`, `llms.txt`, and both `_post.html` templates — on a public repo and a live public site, so it is in the git history from the first commit onward and in PR #39's title. **Do not try to purge it**; that would mean rewriting the entire history and would still not remove it from GitHub metadata, mirrors, or search-engine caches. What the rule actually requires is forward-looking: the public identity is **chinairantrucks** only, and the sole publishable address is `sales@chinairantrucks.com`. Never reintroduce the old entity name or address onto a public surface — page copy, JSON-LD, `llms.txt`, `sitemap.xml`, or social / WhatsApp / Telegram text. The real failure mode is copying content out of operator-supplied source documents, which still carry the old address, so check for it whenever you do.

If new operational data arrives (real transit days per city, rate bands, border-wait ranges), it is added only with a clear source/date and applied to **all three languages at once**.


## 4. House style

- Terse, declarative, factual. Short sentences. No marketing fluff, no clickbait, no "震惊体".
- Headings name real entities (`Wuqia vs Khorgos: the 0.4%`), not vague ones (`How to choose`).
- No "I think / obviously". State facts; label estimates as estimates.
- Persian digits (`۲۱ تا ۲۳ روز`, `۸۰ متر مکعب`, `۰٫۴٪`) for the recurring site numbers in `fa`; Western digits for quoted statistics.
- CJK place-name pairs are kept as brand (`霍尔果斯 Khorgos`, `萨拉赫斯 Sarakhs`, `德黑兰西关 Gomrok Gharb`) in all languages.
- The **operator's first-hand voice** beats AI draft prose. AI is draft labor, not the published voice. A real About page with a named person is still TODO (see `/docs` / project notes).

---

## 5. Adding or editing an article — checklist

Duplicate the language's `_post.html` template:
`articles/_post.html` · `zh/articles/_post.html` · (for English, copy an existing `en/articles/*/index.html`).

Every article page MUST have, in `<head>`:

1. `<title>` — descriptive, entity-rich, ends with ` | chinairantrucks`.
2. `<meta name="description">` — one sentence, the core facts.
3. `<link rel="canonical">` — the page's own absolute URL.
4. **hreflang set** — self + every other language that exists for this slug + `x-default` → the Persian URL. Must be **symmetric**: if you add `en`, also add `hreflang="en"` to the `fa` and `zh` versions, and add a visible `EN` nav link there.
5. Open Graph: `og:type=article`, `og:title`, `og:description`, `og:url`, `og:site_name`, `og:locale` (+ `og:locale:alternate` for each other language), `og:image` = `https://chinairantrucks.com/og.png` (+ width 1200 / height 630), `article:published_time` / `article:modified_time`.
6. Twitter card: `summary_large_image` + title/description/image.
7. **JSON-LD** — an `Article` block and a `BreadcrumbList` block (Home → Articles → this page). Every JSON-LD block must be valid JSON.

In `<body>`:

8. Standard header/nav for that language, `<main class="post"><div class="wrap">`.
9. `<p class="post-kicker">CODE</p>`, `<h1>`, optional `<time datetime>`.
10. A **Key facts** list right after the intro paragraph: `<ul class="post-facts" aria-label="要点 | خلاصه | Key facts">` with 3–4 self-contained, quotable facts drawn from this article.
11. `<figure class="hero-photo">` with a real photo from `img/` (see §7), `width`/`height` set, `loading="lazy" decoding="async"`, and a `<figcaption>`.
12. `<p class="post-links">相关： | بیشتر: | Related: ...</p>` with 2–3 internal links.
13. CTA `hero-actions` (email + WhatsApp + Telegram) and `<p class="post-back">`.
14. The GoatCounter `<script>` + the inline CTA-tracking `<script>` (copy verbatim from any current article) + the `<noscript>` pixel with `?p=/<this path>/`.

Then:

15. Add a `way-row` to the matching article index (`articles/index.html` / `zh/articles/index.html` / `en/articles/index.html`).
16. Add the URL(s) to `sitemap.xml` (see §6).
17. If the article has genuine Q&A, add `FAQPage` JSON-LD; the `quote` pages carry `HowTo`.
18. Update `llms.txt` — the per-language article lists are generated from `<title>` tags of non-stub pages.

---

## 6. sitemap.xml

Flat `<urlset>`, regenerated whenever pages are added/removed. Priorities:

- `/` = 1.0 · `/zh.html` and `/en/` = 0.9
- the three `articles/` indexes = 0.8
- pillar articles = 0.7: `tir`, `wuqia-khorgos`, `22-days`, `quote`, `freight-cost`, `transit-time`, `ftl-vs-ltl`, `xinjiang-ports`
- everything else = 0.6

`lastmod` = the release date. Redirect stubs, `_post.html`, `404.html`, and the `google…​.html` verification file are **not** in the sitemap.

---

## 7. Assets

- `img/` — real operation photos. In use: `yard-dsab-loading.webp` (1600×1067), `ftl-crates-rear-tm-plate.webp` (1600×931), `tractor.webp` / `warehouse.webp` / `crate-marks.webp` / `forklift.webp` (1600×1000), `ftl-bagged-cargo.webp` (1600×552), `pallets-strapped.webp` (1279×1406), `curtainsider-resin-pallets.webp` (1600×1200, hero of the three departure-log pages). `img/log/` holds the dated photos the departure log references: `2026-08-31-curtainsider-crated-machinery.webp` (1600×1200), `2026-09-09-loading-cartons.webp` (1600×900). Content images are WebP (converted 2026-11-26, charter §六 #1); thumbs/ stay JPEG (WebP is larger at thumbnail size) and hero/ stays dual JPEG+WebP via `<picture>`. For new photos compress to ~q80 (JPEG) or q82 WebP, strip EXIF, **no readable licence plates, no faces, no watermarks, no sensitive documents** — blur or crop first. `tools/prep-photo.sh SRC DEST` does the resize / strip / q80 mechanically and prints the `<img>` tag; it does **not** judge content, so the clearance below is still by eye.
 - **No identifiable third-party cargo brand, and no readable consignee or company name** (added 2026-09-15 after a triage of the operator's photo folder found appliance brand names printed across cartons and a company name legible on a crate label, in shots that had been marked as ready to publish). This is **customer confidentiality, not housekeeping**: the audience is Iranian importers, and a photo that shows whose goods are moving on this corridor exposes the customer, not us. Unbranded cartons are fine; the operator's own yard equipment (forklift make and so on) is fine. Shipping-mark reference codes with no company name in them are a judgement call — prefer to crop.
 - Source photos arrive in `~/Documents/货照片` (dated batches plus `仓库` / `装车` / `装柜` / `货物特写`). WeChat has already stripped EXIF from those, so the dates come from the folder and filename convention, not from metadata — fine for a log, but do not describe them as metadata-verified.
- `trucks/hero-cutout.png` — **no longer used.** It was the tractor-unit cut-out on the old homepage diagonal; v3 Stage 2 replaced that hero with the `img/hero/` photo, and no page or stylesheet references this file any more. Kept on disk only in case the diagonal treatment is ever revisited.
- `brand/lockup.png` — the wordmark logo (raster). `brand/mark.png` — the circular mark, source for favicons. `og.png` — the default 1200×630 share card.
- `favicon.ico` / `favicon-32.png` / `favicon.svg` / `apple-touch-180.png` — all derived from `brand/mark.png`. Keep them in sync if the mark changes.
- Fonts self-hosted in `fonts/` (IBM Plex Sans, Outfit). CDN loads are not used.

---

## 8. CSS

- `css/tokens.css` — colour + layout variables. `css/site.css` — everything else (imports tokens).
- Palette: `--navy #0B1F3A` (dominant ink), `--gold / --brass #C4A35A` (accent — used only for "iran", numerals, CTAs, section stubs), `--paper / --cream #F5F2EB` (substrate).
- Language body fonts: `body.fa` Tahoma stack, `body.zh` PingFang stack, `body.en` IBM Plex Sans stack.
- Homepages: `body:has(.hero-cut)` makes the header a transparent overlay; `body.<lang> .home-hero` sets the paper/navy diagonal (fa mirrors the direction of zh/en). Article pages: `body:has(main.post)` gives the header the paper background.
- Reusable article components: `.post-facts`, `.post-links`, `.post-kicker`, `.hero-photo`, `.way-row`.

---

## 9. Deploy flow

1. Branch → change → open a PR against `main`. Commit messages in Chinese, describing what and why.
2. Squash-merge. GitHub Pages redeploys from `main` in ~1–2 min.
3. `.github/workflows/indexnow.yml` fires on push to `main` with HTML changes: it diffs changed pages and submits their URLs to `api.indexnow.org` (→ Bing, Yandex, Seznam, Naver). Google does **not** use IndexNow.
4. Verify live: check `gh api repos/KarmaKong/aliboby/pages/builds/latest` is `built` with no error, then curl the changed URLs for `200`.

Do not push directly to `main`. Do not force-push shared branches.

---

## 10. Do NOT

- Change any number in the fact canon (§3), or add transit-day / rate figures without a sourced first-hand basis.
- Break hreflang symmetry (every language version of a slug must list all the others + `x-default`).
- Add tracking params to internal links, or use JS redirects instead of real links.
- Auto-redirect by IP or force a language switch.
- Restyle the homepage hero or the header without a deliberate design pass — see §12 for the settled v3 Stage 2 photo-hero rules. (The old tractor cut-out this line used to protect is no longer in use; see §7.)
- Swap the site's Telegram links (`chinairantrucks`) or the `#org` JSON-LD `@id` (`https://chinairantrucks.com/#org`).
- Mass-produce near-duplicate articles that only re-slice the same facts by keyword — new pages need real information gain.
- Modify `js/count.js` (GoatCounter's own file), `CNAME`, `_config.yml`, the IndexNow key file, or `google869b982389a5864a.html`. Do not add `.nojekyll`.

---

## 11. Off-repo, human-owned

These are done in external consoles, not in the codebase:

- **Google Search Console** — sitemap + URL inspection. Covers Google, AI Overviews, Gemini.
- **Bing Webmaster Tools** — sitemap + URL submission. Covers ChatGPT, Copilot.
- **Baidu** — intentionally skipped (no ICP filing, foreign host, GitHub Pages is slow from mainland). Chinese off-site reach goes via Xiaohongshu / 公众号 / 知乎 instead.
- **Brave** — no console; it crawls the open web. `robots.txt` already allows it; the static HTML is fully readable.

---

## 12. Current status & open work (updated 2026-09-14)

This section is a living status log for whoever (human or AI, any tool) picks this project up next. Keep it current — update it in the same PR as any work that changes what's listed here. Full rationale for any entry is in that PR's description; this section is the pointer, not the archive.

### Shipped

- **TIR removal (2026-12-30)** — operator decision: China–Iran has no TIR, so TIR is removed from all public pages, metadata, JSON-LD, `llms.txt`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `docs/growth-kit.md`, `js/quote-form.js` and the CSS comment. The three TIR articles were rewritten in place (slugs kept for SEO; `/articles/tir/` is now "How customs-sealed transit works", `/articles/china-to-iran-tir-trucking/` is the FTL route pillar); `/articles/tir-carnet-shortage/` (×3 languages) is now a redirect stub to `/articles/documents/` and was removed from the indexes, sitemap and `llms.txt`. `sitemap.xml` lastmod bumped for all changed URLs. URL slugs still contain `tir` — renaming them needs 301s, which GitHub Pages cannot serve; revisit if the main site moves behind Cloudflare.
- **`warehouse-cage-loading` 三语**（2026-10-06）— 仓储/物流笼车上 13.6 米帘布车的交接页，不是整车出口用的中置轴车辆运输车（那篇仍是 `vehicle-carrier-loading`）。只复述已有 canon：80 CBM / 22 T、换装结构、LCL 1 CBM 或 100 kg、锂电 UN3480/3481 + 16 项 MSDS、加固绑扎另计、仓到关 CPT/DAP、CMR 每车最高 25 万美元。没有公布笼车额定尺寸或承重。三语索引、sitemap（+3 URL）、`llms.txt`，以及从 `vehicle-carrier-loading` 和 `lcl` 各一条内链，避免新页成孤儿。
- **发车日志 `departures` — 三语证据型内容 + 生成器**（2026-09-15）— the first content type on this site that is *evidence* rather than *explanation*, and the first one designed to be maintained by the operator rather than by an agent.
 - **How it works.** `data/departures.tsv` is the only file a human touches: one row per load, all enum fields (`hub` / `cargo` / `line` / `dest` / `mode` / `status`) plus a date, a day count and an optional photo. `tools/build-departures.py` turns those rows into all three languages and rewrites only the region between the `DEPARTURES:BEGIN` / `DEPARTURES:END` markers on the three pages, per the §12 exact-substring rule. **No prose is ever hand-written per entry**, which is the whole point — the operator physically cannot type a banned phrase, and does not have to hand-set Persian digits.
 - **Canon guards are in the generator, not in review.** It refuses to build if `dest` is anything but `tehran` / `mashhad` (so Sarakhs and Lotfabad cannot leak in from §3.10), if a `khorgos` row carries a day count (§3.3 has no published figure for that line), or if fewer than 3 entries exist. A day count outside the published range is a warning, not a hard error — real single loads do vary — and is overridden by appending `!force` to the row, which forces a deliberate decision instead of a silent publish. All four were tested.
 - It also prints the Persian Telegram post for the newest entry, which is what §3b.4 of the growth kit asks for. That closes the loop the growth kit left open: the channel now has a content type that is generated from the same canon-checked source as the site.
 - Wired in per §5: way-row on all three indexes, 3 sitemap URLs (now 94), `llms.txt`, and two entity-named inbound links per language from `22-days` and `transit-time` so the page is not born an orphan. hreflang verified symmetric with `x-default` → Persian.
 - **Seeded with 3 real loads** (2026-08-31 / 09-02 / 09-09, all Yiwu → Wuqia line → Tehran, direct — routing fields operator-supplied). The 08-31 cargo type comes from an operator 出货记录. The other two were first **inferred from the photographs** — a loaded car carrier on 09-02, mixed carton consolidation on 09-09 — and then **confirmed by the operator on 2026-09-15** as `vehicles` and `general`. Keep that order in mind for future rows: infer to draft, but do not publish a cargo type until the operator confirms it, since the log's whole value is that it is not guesswork.
 - The **09-02 row has no photo on purpose.** It is the vehicle-carrier load, and the photo set contains no publishable vehicle-carrier shot — every candidate carries a readable plate. Leaving the slot empty was preferred over illustrating a "complete vehicles" entry with a carton photo, which would misdescribe the load.
 - **Two bugs were caught by verification, both in the generator, before anything shipped.** It hardcoded `height="1200"` on log photos, which is wrong for any 16:9 source — it now reads real dimensions out of the JPEG header. And it emitted `../../img/log/…` for all three languages, which is correct only for `fa`; `zh` and `en` sit one level deeper and would have shipped two broken images each. That second one slipped past the standard §12 link check because **that check only looks at `href`, not `src`** — when reusing it, check both, and compare each `<img>` width/height against the real file.
- **`tools/prep-photo.sh` + §7 photo rule extended**（2026-09-15）— the operator drops real operation photos into `~/Documents/货照片` (dated batches plus category folders) and will keep adding there. The script does the §7 mechanics (resize to 1600, strip EXIF/GPS, q80 progressive, print the `<img>` tag); content clearance stays manual.
 - **Why §7 grew a clause.** A triage of that folder found that 3 of the 4 photos the operator had marked as ready for the website could not be published: one had a forklift driver's face, one had a readable licence plate, and — the one the old §7 did not cover — one showed a third-party appliance brand printed across the cartons plus a legible company name on a crate label. For an Iran-facing line that is **customer exposure**, which is why the new clause is framed as confidentiality rather than housekeeping.
 - **Full triage of the 143 photos: 30 publishable as-is, 41 usable only after a blur or crop, 72 not usable.** The dominant reject reason by a wide margin is the new clause — **47 of the 72 are third-party cargo branding** (appliance and polymer brands printed across the packaging), which is what turned an "add a note" into a real rule. The practical lesson for future shoots, worth passing to the operator: **frame the trailer, the lashing and the yard, not the carton faces** — that one change converts most of the loss. Also note the set contains **no clean border or road scene at all**: every road candidate carries a Central Asian plate, so that theme needs either an edit or a new shoot.
 - **Do not trust an automated photo triage as the final gate.** The pass that produced those numbers marked a night shot of a Renault tractor as publishable when it has a fully readable Kazakh plate (`974 AVR 08`) across the bumper. Everything actually published was re-checked by eye at full resolution first, including zooming into label areas; keep doing that.
 - **Open, not done: the existing `img/` set predates this rule.** `ftl-crates-rear-tm-plate.webp` is already live and has a third-party logo legible on cartons in the background. It was the first hero of the departure-log pages and has been swapped out for `curtainsider-resin-pallets.webp`, but it is **still in use on other pages**, and the other 18 published photos have not been re-checked. Worth an audit pass; not urgent enough to block, since these have been public for a while already.

- **v3 "Swiss 速度感" redesign** — spec at `Claude-Code-速度感改版-v3.md` (design package, off-repo, on the operator's machine, not checked into this repo). Execution order is staged per the spec's §11:
  - **Stage 1 (done):** shared `🌐` language-switcher (`.lang-switch` / `js/lang.js`, progressive enhancement) + v3 design tokens in `css/tokens.css`, rolled out site-wide (88 pages).
  - **Stage 2 (done):** homepage hero rebuilt as a photo hero (`img/hero/`, responsive JPEG+WebP) replacing the old diagonal-gradient cutout, on all three homepages. Went through several rounds of framing/wash tuning (truck-cab visibility, readability gradient) — current `.home-hero` / `.hero-bg` / `::after` wash rules in `css/site.css` are the settled state; do not reopen this without a specific complaint.
 - **Stage 2 follow-up (2026-09-14):** the three `body.fa` hero overrides were removed, so all three homepages now share one wash and one crop. They had assumed the Persian copy sits on the photo's bright right-hand side, but `body.fa .hero-copy { margin-inline-start: auto }` actually places it on the **left** (measured at 11.8%–51.8% of the hero width, the same side as zh/en). The `to left` wash was therefore covering the truck and sunset instead of the text, which is what made the Persian truck look dim. The remaining `body.fa` hero rules are typographic only (copy-box width, h1 size) and must stay. If you ever move the Persian copy back to the right, the wash direction has to move with it.
  - **Stage 3 (not started):** article index → 2-column layout, spec §8.2.
  - **Stage 4 (not started):** article reading-template restyle, spec §8.3.
  - **SVG icon set (not started):** 11 refined icons already copied into `assets/*.svg` (globe, truck, container, warehouse, map-node, seal, transload, 4 route diagrams) and xmllint-validated, but not yet referenced from any page. Integrating them is part of Stage 3/4, not a separate stage.
- **`vehicle-carrier-loading` article** (PR #64) — new 三语 article on framed/cage vehicle-carrier trucks for complete-vehicle transport. Sourced from an operator-provided Word doc (route/transit content in that doc conflicted with §3 canon and was **not** used — only non-conflicting operational detail: truck types/capacity, loading/lashing procedure, pooling rules, documents, insurance).
- **`x-default` hreflang reconciliation** (2026-09-14) — the code had drifted from §2: 85 pages pointed `x-default` at the English URL (including all three homepages), while §2 specifies the Persian version. Realigned every `x-default` to the page's own `hreflang="fa"` target, and added the missing `x-default` line to `articles/index.html`, `zh/articles/index.html`, and `articles/wuqia-border/` (the one fa-only article, so it self-references). All 88 non-stub pages now verify as symmetric with `x-default` → Persian. The two `_post.html` templates already followed §2 and were left alone; note they carry no `en` hreflang line by design, since a new slug has no English version until one is written.
- **`tir-carnet-shortage` article** (2026-09-14; **superseded 2026-12-30 — now a redirect stub to `documents`**) — new 三语 article answering the question Iranian importers are actually asking right now: Iranian road-transport associations are reporting a TIR carnet shortage and higher issuing cost, so does cargo already moving from China stop? Built on the §3.8 carnet-side fact plus existing canon; no third-party figures (carnet price percentages, border-queue counts) are quoted, because those are volatile and unverified. Keep it that way. The angle is deliberately explanatory, not competitive — see the tone warning in §3.8.
- **Two latent bugs fixed in `articles/_post.html`** (2026-09-14) — the fa template pointed at `../js/count.js`, `../js/lang.js` and `../favicon*` (one level short), so every article duplicated from it would have shipped with broken analytics, a broken language switcher and broken icons. The zh template and all real fa articles already used `../../`. Both now match. No published page was affected.
- **zh / en internal-link rebuild** (2026-09-14) — the same fix the fa pass got, now applied to the other two languages, which had the identical defect: `china-to-iran-tir-trucking` was linked 19× with the single anchor `干线总览` / `Route overview`, `quote` 10–13× with one anchor, and four (zh) / five (en) pages had zero inbound links (`uzbekistan`, `hormuz-insurance`, `lcl`, `cku-railway`, plus `auto-parts` in en). Also fixed a genuine mismatch carried in all three languages: five anchors pointing at `wuqia-khorgos` read "Khorgos or Wuqia", but that page is *Wuqia* or Khorgos — `xinjiang-ports` is the Khorgos/Wuqia page. Anchors are now entity-named and rotated (max repeat 6, was 19), every page has ≥2 inbound links, zero dead internal links. All 26+26 pages verified with the §12 BeautifulSoup-style diff: zero drift outside the `post-links` block.
- **`docs/growth-kit.md` — Telegram/Instagram section + canon fixes** (2026-09-14) — added §3b (Telegram, Persian) and §3c (Instagram), and fixed three canon violations that were sitting in copy intended for publication on LinkedIn and B2B directories: the EN long bio claimed **"No subcontracting layer"** (banned by §3.8) and put dispatch "at Khorgos" instead of the exit gateway; LinkedIn Post 6 said the trailer **"is sealed once and doesn't get opened again until Tehran"** (banned by §3.2); the sitemap URL count was stale at 75 (now 91). Check this file for canon drift whenever §3 changes — it is off-site copy, so nothing on the site catches it.
 - **Live stale canon on the Telegram channel — human-owned, still open.** `t.me/chinairantrucks` is a real channel (2 subscribers) whose public description still advertises **`۱۴–۱۸ روز`** and a `مستقیم … زیر پلمپ` framing. It is referenced from the three homepages' quote strip and the Organization `sameAs`, so it is the first thing an Iranian buyer sees after leaving the site. A canon-compliant replacement (≤255 chars) is in §3b.0 of the growth kit; **only the operator can apply it in Telegram.**
 - Verified for the plan, not assumed: `t.me/s/<channel>` is server-rendered and crawlable (146 KB HTML, 20 readable message bodies on a test channel) and `t.me` serves no robots.txt, so a public channel is a genuinely rankable Persian surface. Instagram is the opposite — Meta blocks crawlers, so it is a trust/conversion channel only and is scoped as lower priority.
 - **Open decision, do not act on it unilaterally:** in Iran Telegram penetration is ~59% vs WhatsApp ~41% (both filtered, both used via VPN), which cuts against §2's site-wide WhatsApp-primary / Telegram-secondary CTA hierarchy **on the Persian pages specifically**. B2B importer habits may differ from the general population, so this is flagged in §3b.2 as an operator decision, not a change.
- **Persian entity + internal-link pass** (2026-09-14) — two fa-only fixes aimed at Iranian search visibility.
 - **Khorgos spelling normalized to `خورگوس`** (159 replacements, 23 files, including 14 `<title>`/`<meta description>`). The site had been writing `هورگوس` 157 times against `خورگوس` 25 — and 17 of those 25 were all inside `xinjiang-ports`, so the site contradicted itself. `خورگوس` is what §3.1 already specifies, what the Tehran Chamber of Commerce uses (`منطقه ویژه اقتصادی خورگوس`), and what the Iranian competitor currently ranking for the core query uses. The old spelling is kept alive in exactly one place — a parenthetical on first mention in `wuqia-khorgos` — so the variant query is still covered without splitting the entity signal. **Do not reintroduce `هورگوس` as the primary spelling.**
 - **fa `post-links` graph rebuilt.** Before: five pages (`cku-railway`, `hormuz-insurance`, `lcl`, `uzbekistan`, `wuqia-border`) had zero inbound links from any article and were reachable only from the index; the `22-days` pillar had one. Worse, all 20 internal links to the main pillar used the identical anchor `مرجع مسیر` ("route reference"), which names no entity and matches no query, and `quote` had 10× `نحوهٔ استعلام`. Anchors are now entity-named (`۲۱ تا ۲۳ روز از ووچیا تا تهران`, `کنسول از ۱ متر مکعب به گمرک تهران`, `ووچیا یا خورگوس و عوارض ۰٫۴٪`) and rotated, max repeat 5. Zero orphans, minimum inbound 2. **zh and en still have the flat single-anchor structure — same fix is unapplied there.**
 - Verified with the §12 pattern below plus a dead-link check: 28 fa files, zero content drift outside the `post-links` blocks and the spelling change.
- **FAQ dedup + canon-consistency pass** (PR #65) — found and fixed ~8 clusters of the same fact repeated across pages with drifted wording (transit-time-from-Wuqia, LCL minimum, door-to-door delivery point, TIR carnet holder, Ghabz-e Anbar definition, lithium-in-LCL, "do you publish rates"); unified each to one canonical, byte-identical answer per language. Also caught and fixed a real stale-fact bug: `hub-to-customs-vs-ddp` had claimed "Mashhad is quote-only, no day count" in 5 spots, contradicting the Mashhad day-range already published on 6+ other pages — reconciled to the already-published numbers, no new figures introduced.

- **Stale pull-request cleanup** (2026-09-14) — PRs #49, #50 and #55 had sat open since early September and were all closed unmerged. Do not reopen them; if any of the ideas below is wanted, redo it against the current files.
 - **#50** (`hub-to-customs-vs-ddp` 三语新文) — superseded. The article shipped via PR #51, got real photos in #53 and a stale-fact fix in #65. The #50 branch still carried "14–18 days", "Khorgos primary / Wuqia secondary" and "Mashhad quote-only". Nothing salvageable.
 - **#55** (canon flip) — **not** superseded by #56; it was a rival version that contradicts the adopted canon in four places, and merging it would have broken §3.10. It wanted to publish the Sarakhs / Lotfabad day table and name Lotfabad as a public clearance port (both internal-only), reposition the business as "freight forwarder, warehouse-to-terminal" (canon says first-hand carrier, hub-to-customs), and add rail plus sea via Jebel Ali / Jeddah as operational facts (canon says this site does not quote sea or rail). Two things in it were **not** recorded anywhere else and were salvaged into this file before closing: the old-brand publication ban (now §3.10) and the allowed scale language (now §3.8). The ban was first written up as if the old name and address were secrets that had to be kept out of the repo; that was wrong and is corrected in §3.10 — they were the site's own published contact details until PR #39, so the rule is about not reintroducing them, not about concealment. Do not re-litigate this as a secret-scrubbing task.
 - **#49** (`<important if>` conditional gates for the prohibition lists) — the idea is still unapplied and still arguably worth doing, but the diff had rotted: it was cut against a pre-2026-09-07 `AGENTS.md`, so merging it would have reverted §4 to the superseded `۱۴ تا ۱۸ روز` example, renamed the hero asset back to a "Scania cut-out", and dropped the `ftl-bagged-cargo` / `pallets-strapped` entries from §7. Only the structural idea is reusable, not the patch.

### Verification pattern used for both of the above (reuse it)

BeautifulSoup diff of `git show main:<file>` vs the working tree, on: sorted `<a href>` set, sorted `<img alt>` set, JSON-LD block contents, `<title>`, sorted body visible-text tokens, sorted meta name/property+content, all-heading text. Proves zero business-content drift on structural/content edits. Always edit target regions via exact-substring extraction/replacement — never re-serialize a whole page through bs4 (it silently changes quoting/entities/whitespace).

### Open / not yet scoped

- **Site-wide FAQ reorganization** — requested 2026-09-13, not yet scoped beyond the dedup pass above. Still open: whether to pull more FAQ content from the operator's Word doc (its §10 "询单 FAQ 模板" section — route/transit parts conflict with canon and would need the same non-conflicting-only filter as the vehicle-carrier-loading article), and whether to restructure the FAQ component visually (ties into v3 Stage 3/4). Ask before starting.
- **Reddit as a traffic channel** — researched 2026-09-13, not pursued. Findings: nearly all "China + Iran" content on Reddit is geopolitics/sanctions news, not practical shipping questions; no dedicated Iran-trade subreddit exists; the closest industry subs (`r/freightforwarding`) explicitly ban self-promotion and cross-posting in their rules. Conclusion: low yield for this niche given the sanctions-sensitivity of the actual buyer demographic — don't invest here without a new reason to revisit.
- **Distribution automation already in place, no action needed:** `.github/workflows/indexnow.yml` (see §9) auto-submits changed URLs to Bing/Yandex/Seznam/Naver/Yep on every push to `main`. Google has no equivalent push API for general content — it re-crawls `sitemap.xml` (declared in `robots.txt`) on its own schedule; use Search Console's manual "Request Indexing" for anything that needs to be seen by Google sooner.

## 13. 跨站规则（三站体系）

本站是主站（chinairantrucks.com）。cargoirantruck.com（KarmaKong/cargo）只保留独有目的地、线路与转化内容；khorgosirantruck.com（KarmaKong/khorgos）只做 Khorgos—哈萨克斯坦走廊专题。

三站不复制同一篇文章。跨站复用内容：复制页 `noindex,follow` 且 canonical 指向主站对应页；原创内容 self-canonical。新增内容先确认归属站点，属于主站的不发到 Cargo / Khorgos。
