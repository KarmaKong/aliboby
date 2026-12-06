---
name: chinairantrucks
description: China–Iran TIR full-truck-load freight, presented as a working route manifest.
colors:
  ink:
    value: "#0b2028"
  ink-soft:
    value: "#17333b"
  paper:
    value: "#eee9df"
  paper-2:
    value: "#ded7c9"
  paper-light:
    value: "#f8f5ee"
  route:
    value: "#c83b29"
  route-dark:
    value: "#a82d20"
  signal:
    value: "#f0c94f"
  white:
    value: "#fffdf8"
  muted:
    value: "#5d696b"
  line:
    value: "rgba(11, 32, 40, 0.2)"
typography:
  display:
    fontFamily: "Outfit, IBM Plex Sans, system-ui, sans-serif"
    fontWeight: 700
  body-en:
    fontFamily: "Inter, system-ui, sans-serif"
  body-zh:
    fontFamily: "PingFang SC, Hiragino Sans GB, Microsoft YaHei, system-ui, sans-serif"
  body-fa:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
  label:
    fontFamily: "Outfit, Inter, sans-serif"
    fontWeight: 700
rounded: {}
spacing:
  max: "1180px"
  reading: "760px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.route}"
    textColor: "{colors.white}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "#d5dedd"
    rounded: "0"
---

# Design System: chinairantrucks

## Overview

**Creative North Star: "The Route Manifest"**

The site is a working route manifest, not a freight-company brochure. The corridor itself — Wuqia to Tehran — is the interface. Large contiguous fields of customs ink, shipping-paper bone, and signal yellow carry the operational facts: where the clock starts, where cargo is handed over, how long it currently takes, and which five inputs qualify a quote.

The world comes from border operations rather than logistics SaaS: ruled tables, waypoint rails, tabular figures, manifest strips, and real loading photography replace decorative iconography and rounded marketing cards. Corners are square, borders are hairline, and depth is carried by tonal field changes and a single authored route-pulse moment on the terminal waypoint.

**Key Characteristics:**

- Flat, sharp-edged fields separated by hairline rules and tonal shifts, never rounded cards.
- Route-and-time statement in the first viewport, with a four-stop corridor rail inside the hero.
- Real cargo and truck photographs as the only imagery; no invented testimonial or claim.
- Signal yellow is the single filled action; route red marks the moving line and the operational-proof band.
- Equal credibility and usability across Simplified Chinese, English, and RTL Persian.

## Colors

The palette is drawn from a customs ledger and a shipping yard: deep ink, warm paper, one signal yellow, one route red.

### Primary

- **Customs Ink** (`#0b2028`): Text and the dark hero and quote fields. The dominant dark surface.
- **Ink Soft** (`#17333b`): Secondary dark surface for the quote section.

### Secondary

- **Signal Yellow** (`#f0c94f`): The operating manifest strip and the single filled CTA. Rarity is the point; it appears only where the visitor must notice a fact or act.

### Tertiary

- **Route Red** (`#c83b29`): The moving line — the terminal waypoint, the operational-proof band, and the heading accent on the paper. Darkened from a brighter red so red-on-paper text clears AA.
- **Route Dark** (`#a82d20`): Hover and pressed states of route red.

### Neutral

- **Shipping Paper** (`#eee9df`): Page background.
- **Paper 2** (`#ded7c9`): Muted field used for comparison-table lead cells and tonal layering.
- **Paper Light** (`#f8f5ee`): Header and quote-form surfaces.
- **Bone White** (`#fffdf8`): Text on dark surfaces and the near-white surface tone.
- **Muted** (`#5d696b`): Secondary text; tinted from ink so it never reads as gray.
- **Line** (`rgba(11, 32, 40, 0.2)`): Hairline rules and table borders.

### Named Rules

**The One Yellow Rule.** Signal yellow is used only for the operating manifest and the primary quote action. If a third yellow element appears on a screen, something is wrong.

## Typography

**Display Font:** Outfit (variable 100–900, with IBM Plex Sans Bold fallback)
**Body Font:** Inter for English, PingFang SC for Simplified Chinese, Vazirmatn for Persian
**Label Font:** Outfit for letterspaced manifest and table labels

**Character:** A condensed, sturdy grotesk for display against a neutral, highly legible body face per language. Numbers run in tabular figures inside tables so time ranges and load ceilings scan as data.

### Hierarchy

- **Display** (700, `clamp(42px, 4.65vw, 70px)`, 1.1): Hero headlines only, with intentional line breaks across three lines in Chinese.
- **Headline** (600, `clamp(38px, 3.8vw, 54px)`, 1.15): Section headings.
- **Title** (600, `clamp(24px, 2.4vw, 36px)`): Block titles and rail captions.
- **Body** (400, 16px, 1.75): Paragraphs, max measure 65–75ch.
- **Label** (700, 11px, 0.1em, uppercase): Manifest labels, table headers, and route-waypoint names; never below 11px.

### Named Rules

**The Data-First Rule.** Time ranges, load ceilings, and route names run in the display or label face with tabular figures; they are never buried in a prose sentence alone.

## Layout

A single centered column capped at `1180px` (`--max`), reading content at `760px`. The hero splits dark ink text against the truck photograph (40% of the width), with the four-stop corridor rail nested inside. Below it, the yellow manifest runs edge to edge. Sections alternate between paper, ink, red, and ink-soft fields to build rhythm. On mobile the two-column grids collapse to one, the hero photograph drops below the copy, and the comparison table becomes a horizontally scrollable region rather than a squashed grid.

## Elevation & Depth

The system is flat. Depth is conveyed by field changes (ink, red, yellow, paper) and hairline rules, not shadows. The only shadow is the language menu's hard offset shadow (`8px 8px 0 rgba(11, 32, 40, 0.12)`), a deliberate ledger-note look.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. The single hard shadow belongs to the language menu and nowhere else.

## Shapes

Everything is square — corner radius `0` everywhere. Borders are 1px hairlines; the one deliberate thick accent is the 6px route-red rule that edges the hero photograph and, on mobile, the photograph's top edge. Form fields, buttons, and tables share the square, ruled language.

## Components

### Buttons

- **Shape:** square, radius 0.
- **Primary:** signal yellow fill, ink text (`#f0c94f` / `#0b2028`), padding 14px 24px. Used once per action surface.
- **Hover / Focus:** route red fill with white text on hover; 3px signal-yellow outline on focus.
- **Ghost:** transparent with a bone underline, for secondary paths like Telegram.

### The Corridor Rail

A four-stop horizontal waypoint line — China hub → Wuqia/Khorgos → Bukhara transload → Tehran customs — drawn as a ruled line with node dots, the terminal node pulsing once in route red on load. In Persian it runs right-to-left.

### The Operating Manifest

A full-width signal-yellow strip immediately under the hero carrying the four qualifying facts as large tabular figures: current transit range, entry ports, handover point, and delivery terms.

### The Comparison Table

A ruled, square-cornered table (`min-width: 820px`) with ink header cells, a lead column on paper-2, and a signal-tinted column for the road lane. On mobile it lives inside a horizontally scrollable `.compare-scroll` container.

### The Trust Grid

A two-by-two ruled grid on the route-red band, with white text and bone hairlines, carrying operating assets and verification facts.

### Navigation

Sticky ink-ruled header with the CIT "echo" lockup (the striped `CIT` mark beside `CHINAIRANTRUCKS`), a language switch, and a single bordered contact action that collapses to a `::after` label on mobile. The header uses the black lockup (`brand/cit-lockup-light.png`) on the paper surface; the footer uses the cream-and-red lockup (`brand/cit-lockup-dark.png`) on ink.

### The Voucher Stamp

Every page carries a pressed red-ink seal in the footer corner — the CIT badge with a `出货凭证 · SHIPPING VOUCHER` caption and the `乌恰 → 德黑兰` route, distressed with a turbulence displacement and rotated −8° at reduced opacity so it reads as ink pressed into the manifest rather than a printed logo. It ships as `brand/cit-stamp.svg` and is applied to `.site-footer::after`, so all pages inherit it without markup changes.

## Do's and Don'ts

### Do:

- **Do** keep every corner at radius 0; square corners are part of the manifest world.
- **Do** separate sections with tonal field changes and hairline rules, not cards.
- **Do** put time, route, and load figures in the display or label face with tabular numerals.
- **Do** keep signal yellow to the manifest and the primary quote action only.
- **Do** use real cargo and truck photography from `img/`; never substitute generated imagery.

### Don't:

- **Don't** introduce rounded cards, icon-plus-heading tiles, or gradient text.
- **Don't** add a kicker or eyebrow above a heading; the heading carries its own weight.
- **Don't** soften route red to a pastel accent; it marks the moving line and the proof band.
- **Don't** set functional text below 11px, including the mobile route-waypoint labels.
- **Don't** invent testimonials, customer logos, or performance claims that are not in the source content.
