# Handoff: NarratEQ — Gender Data Research Tool

## Overview
NarratEQ is a search-and-research service for gender-equality data on Nigeria. A user
arrives with a question, gets an AI-generated **preview answer** grounded in curated,
sourced data, and can request a **full, human-verified research brief** (delivered within
48 hours). The product is deliberately a focused tool, **not** a blog, news site, or
dashboard — the search bar is the hero and restraint is the design language (think
Perplexity, with a warm institutional sensibility).

This handoff covers the full single-page app: **Search/Home, Search Results (with the
inline request form + confirmation), Deep Dives (sample report listing), Single Report
view, and About**, plus the shared nav and footer.

## About the Design Files
The files in this bundle are **design references created in HTML** — a working prototype
showing the intended look, copy, and behavior. They are **not** production code to copy
directly. The task is to **recreate these designs in the target codebase's existing
environment** (React, Vue, Next.js, etc.) using its established component patterns,
routing, and form libraries. If no codebase exists yet, choose an appropriate modern
framework (React + a router is the natural fit, given the SPA navigation) and implement
there.

`NarratEQ.dc.html` is authored as a "Design Component" — a custom streaming format wrapped
by `support.js`. **Do not ship `support.js` or the `<x-dc>` / `{{ }}` template syntax.**
Read the file for exact markup, copy, colors, and spacing, then re-express it in the target
framework. The logic class at the bottom of the file documents all state and handlers.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, copy, and interactions are all
specified. Recreate the UI pixel-perfectly using the codebase's libraries. Exact values are
in the Design Tokens section below.

## Layout Foundations
- **App shell:** a single column. `min-height: 100vh` flex column → sticky `nav`, growing
  `main`, then `footer` pinned to the bottom (`margin-top: auto`).
- **Content width:** centered container, `max-width` varies by page — Home/Results `760px`,
  Deep Dives listing `820px`, Single Report `720px`, About `720px`. Horizontal padding `32px`
  (drops to `~18–22px` on mobile).
- **Background:** `#FAFAFA` page, white surfaces for inputs/cards.
- **Page transitions:** content fades in via `neq-fade` (opacity 0→1 + 8px rise, 0.45–0.5s ease).
- This is a **client-side SPA**: one `page` state value switches which screen renders. In the
  target codebase prefer real routes (`/`, `/results`, `/deep-dives`, `/report/:id`, `/about`).

---

## Screens / Views

### 1. Navigation (shared, sticky)
- **Layout:** sticky top bar, `height: 68px`, `max-width: 1080px` inner container, space-between.
  Background `rgba(250,250,250,0.88)` + `backdrop-filter: blur(10px)`, bottom border `1px #E6E8EE`.
- **Wordmark (left):** "Narrat" in Cerulean `#1E6CB7` + "EQ" in Space Cadet `#1C2B5B`, Georgia
  serif, `24px`, weight 700, `letter-spacing: -0.01em`. Clicking returns Home.
- **Links (right):** `Search`, `Deep Dives`, `About` — Roboto `14px`. Active item is
  `#1C2B5B` weight 700; inactive `#5B6478` weight 400. ("Search" is active on both Home and
  Results; "Deep Dives" active on listing + single report.)
- **Primary button:** "Request a brief" — **dark blue** `#1C2B5B` bg, white text, `14px`/weight
  500, padding `10px 18px`, radius `8px`, subtle shadow. Hover → `#16224A`.
- **Mobile:** below `460px` the three text links hide (`.neq-nav-link` → `display:none`),
  leaving wordmark + Request button.

### 2. Home / Search
- **Purpose:** the entry point; the search bar is the hero, nothing competes with it.
- **Vertical rhythm:** hero block has `padding-top: 14vh` (→ `9vh` mobile).
- **Headline (H1):** "Ask a question about gender equality in Nigeria." Georgia serif,
  `44px` (→30px mobile), weight 700, line-height 1.12, `letter-spacing: -0.015em`, color
  `#1C2B5B`. Has a `<br>` before "equality" on desktop (hidden on mobile).
- **Subline:** "NarratEQ answers with a preview grounded in curated, sourced data, then puts
  a verified research brief in your hands within 48 hours." Roboto `18px`, line-height 1.55,
  color `#5B6478`, `max-width: 560px`. (Note: no em dash — a comma.)
- **Search bar:** white, `border: 1.5px #D7DBE6`, radius `14px`, shadow
  `0 6px 22px rgba(28,43,91,0.07)`. Left search-glass SVG icon (stroke `#8A93A6`) absolutely
  positioned at `left: 20px`. Input padding `20px 20px 20px 52px`, `16.5px`, text `#1C2B5B`,
  placeholder `#9AA2B4` = "e.g. Are girls in northern Nigeria less likely to finish school?".
  Inline **Search** button (right): Cerulean `#1E6CB7` bg, white, radius `9px`, `8px` margin,
  hover `#1C2B5B`. Submit on click **or** Enter key.
- **Example queries:** a "Try:" label (`#8A93A6`) followed by pill buttons — white,
  `border: 1px #E0E4EE`, text `#3D6494`, radius `20px`, `13px`. Hover → bg `#EEF4FB`, border
  `#BFD4EC`, text `#1E6CB7`. Clicking a pill runs that search. Pills: "Women in elected
  office", "Maternal mortality by state", "Girls who finish secondary school".
- *(The former stats strip beneath the search bar has been removed — do not re-add it.)*

### 3. Search Results
- **Purpose:** show the AI preview answer for a query, related data, and the request CTA + form.
- **Back link:** "← New search" (`#8A93A6`, hover `#1E6CB7`), returns Home.
- **Query echo:** eyebrow "YOUR QUESTION" (`12px`, uppercase, `letter-spacing: 0.10em`,
  `#4C9AD6`) above the query text in Georgia `28px`/700, `#1C2B5B`.
- **Loading state:** while `answering` is true (~650ms), show a spinner (16px ring, `#DCE7F4`
  track, `#1E6CB7` head, `neq-spin` 0.7s linear) + "Reading curated sources…" (`#8A93A6`).
- **AI preview answer** (fades in):
  - A row with a pill badge: `#EEF4FB` bg, `#DCE7F4` border, `#1E6CB7` text, a 6px dot, label
    "AI-generated preview", followed by "Grounded in NarratEQ's curated dataset" (`#9AA2B4`).
  - Body copy `17px`, line-height 1.72, `#2B3242`. **Inline source chips** sit mid-sentence:
    `inline-block`, `11px`/500, `#EEF4FB` bg, `#DCE7F4` border, `#1E6CB7` text, radius `5px`,
    padding `2px 6px`, `vertical-align: 2px`. Labels used: "NBS 2024", "NDHS 2023",
    "UNICEF 2022", "UNICEF / NDHS 2023", "World Bank 2023".
  - Disclaimer line below (top border `#EEF0F4`): "This preview is AI-generated from curated
    data. Every figure in a requested brief is checked and signed off by a human analyst
    before delivery." (`12.5px`, `#9AA2B4`).
- **Related data points:** eyebrow "RELATED DATA POINTS", then rows separated by `1px #EEF0F4`.
  Each row: a fixed `96px` Georgia `26px`/700 `#1E6CB7` figure + a label (`15px`, `#2B3242`)
  and source (`11.5px`, `#9AA2B4`). Two entries (76% / 2.3×).
- **CTA panel:** navy `#1C2B5B`, radius `16px`, padding `32px 34px`, space-between. Heading
  (Georgia `22px`/700 white) "Request the full verified brief" + supporting copy in `#AEBBD8`.
  Button "Request a brief →" is **white bg / `#1C2B5B` text** (dark-blue button would be
  invisible on navy), hover `#EEF4FB`. Clicking smooth-scrolls to the form (`scroll-margin-top: 84px`).
- **Request form** (inline on this page — never a separate route):
  - White card, `border: 1px #E6E8EE`, radius `16px`, padding `34px`.
  - Heading "Request a research brief" (Georgia 22/700 `#1C2B5B`) + helper line; required marks
    are Cerulean `*`.
  - Two-column grid (`1fr 1fr`, gap `18px 20px`; collapses to one column on mobile):
    - **Name** (text, required), **Organisation** (text, required), **Your role** (custom
      styled `<select>`, required — options below), **Deadline** (`type="date"`), and a
      full-width **"What are you working on?"** `<textarea rows=3>` (required).
    - Inputs: `border: 1px #DDE1EB`, radius `9px`, padding `12px 14px`, `15px`, text `#1C2B5B`.
      Focus: border `#1E6CB7` + `box-shadow: 0 0 0 3px rgba(30,108,183,0.10)`. The select has a
      custom chevron SVG (`#8A93A6`) and `appearance: none`.
    - **Role options:** Journalist / Reporter · Researcher / Academic · Policy / Government ·
      NGO / Civil society · Communications / Advocacy · Student · Other.
  - **Submit:** "Submit request" — dark blue `#1C2B5B`/white, radius `10px`, padding `14px 30px`,
    hover `#16224A`. Beside it: "Turnaround: 48 hours · Free for journalists & researchers".
- **Confirmation** (replaces the form on submit): centered white card; `52px` circle badge
  `#EEF4FB` with a Cerulean check SVG; "Request received" (Georgia 24/700 `#1C2B5B`); copy
  promising contact "within 48 hours"; two buttons — "View sample reports" (Cerulean
  `#1E6CB7`) and "Request another" (white, `#DDE1EB` border, resets the form).

### 4. Deep Dives (sample report listing)
- **Purpose:** a library of pre-published briefs that demonstrates the deliverable quality.
  Reads as a **list**, not a card grid.
- Eyebrow "THE LIBRARY", H1 "Sample research briefs" (Georgia 36/700 `#1C2B5B`), intro
  paragraph (`17px`, `#5B6478`, max-width `600px`).
- **List rows** (top + bottom `1px #E6E8EE` dividers, padding `30px 0`, flex with `28px` gap):
  - Left rail `132px`: a category **tag** — `11.5px`/500, `#EEF4FB` bg, `#DCE7F4` border,
    radius `6px`, text color varies per tag.
  - Right: title (Georgia `21px`/700 `#1C2B5B`), one-line description (`14.5px`, `#5B6478`),
    then a "Read brief →" link button (Cerulean, hover `#1C2B5B`) + meta text (`12.5px`,
    `#9AA2B4`, e.g. "Published May 2026 · 14 pages").
  - On mobile the row stacks (`flex-direction: column`).
  - Three entries: **Education** — "The Northern Gap: Girls' Secondary Completion in Nigeria"
    (`#1E6CB7` tag); **Political Participation** — "Counting Women: Female Representation in
    Elected Office" (`#1C2B5B`); **Maternal Health** — "Surviving Childbirth: Nigeria's
    Maternal Mortality Divide" (`#4C9AD6`).
- **Footer prompt:** "Don't see your topic? Request a brief on any question." + dark-blue
  "Request a brief" button.
- *(In the prototype every "Read brief" opens the same Single Report. In production, route to
  the specific report by id.)*

### 5. Single Report view
- **Purpose:** the proof-of-quality page — a full brief on screen.
- Back link "← All sample reports". Category tag, H1 (Georgia `38px`/700 `#1C2B5B`), a meta
  row "NarratEQ Research Desk · Verified brief · May 2026" + a **Download PDF** button (white,
  `#C9D9EE` border, `#1E6CB7`, download SVG; calls `window.print()` in the prototype — wire to
  real PDF/print in production).
- **Headline finding:** eyebrow + a large Georgia `25px` statement with `#1E6CB7` bolded spans.
- **Summary:** an `h2` "Summary" (Roboto `18px`/700 `#1E6CB7`) + body paragraphs `16.5px`,
  line-height 1.74, `#2B3242`.
- **Data callouts:** a 3-column grid of stat cells separated by `1px` gaps over `#E6E8EE`
  (looks like hairlines), radius `14px`, each white cell padding `24px 22px` with a Georgia
  `30px`/700 `#1E6CB7` figure + label. Collapses to one column on mobile.
- **Pull quote:** `blockquote` with a `3px solid #1E6CB7` left border, Georgia italic `19px`,
  `#1C2B5B`.
- **"What the data suggests"** section (same type scale as Summary).
- **Sources:** numbered list — each item a `22px` `#EEF4FB`/`#1E6CB7` circle index + citation
  text (`13.5px`, `#5B6478`). Five sources (NBS, NDHS, UNICEF, World Bank, MICS).
- **Closing CTA:** navy panel, centered, "Need a brief like this on your topic?" + white
  "Request a brief on a different topic →" button (white on navy).

### 6. About
- **Purpose:** short, functional explanation. No mission padding.
- Eyebrow "ABOUT", H1 "A focused way to get trustworthy gender data on Nigeria." (Georgia
  36/700), intro `18px`/`#5B6478`.
- Four stacked sections (gap `38px`), each an `h2` (Roboto `17px`/700 `#1E6CB7`) + body
  (`16px`, line-height 1.7, `#2B3242`):
  1. **Who it's for** — journalists, researchers/students, policy & programme staff, advocates;
     free for journalists and researchers.
  2. **How the data is curated** — defined source set (NBS, DHS, World Bank, UN agencies,
     peer-reviewed), each figure logged with source/year/scope; no open-web ingestion.
  3. **How the AI and human review work** — preview is AI constrained to the curated dataset;
     a requested brief is human-checked and signed off.
  4. **Our mission** — "NarratEQ exists to put better gender data in more hands. Accurate,
     well-sourced figures lead to better reporting and better decisions, and that is the whole
     purpose of this tool." *(Note: per client direction this section does NOT name Gatefield
     Impact Foundation. Do not add it back.)*
- Closing row: "Have a question? Start with a search." + "Search NarratEQ" (Cerulean) and
  "Request a brief" (dark blue) buttons.

### 7. Footer (shared)
- **Background:** deep blue `#14213F`, text `#C7D0E4`.
- **Top band** (`max-width: 1080px`, padding `52px 32px 40px`, space-between, wraps on mobile):
  - Left (`max-width: 360px`): wordmark ("Narrat" `#6FA8DC` + "EQ" white, Georgia 22/700) +
    description (`14px`, `#9FB0CE`): "A gender data research service. Ask a question, get a
    sourced preview, and receive a verified, reviewed brief."
  - Right: two link columns (gap `64px`). **Explore:** Search / Deep Dives / About. **Get a
    brief:** "Request a brief" link + two muted notes "Free for journalists & researchers" and
    "48-hour turnaround". Column headers are `11.5px` uppercase `#6F80A6`; links `#C7D0E4`
    hover white.
- **Bottom band** (top border `#233355`, padding `18px 32px`): "© 2026 NarratEQ" left,
  "Lagos · Abuja" right (`12.5px`, `#6F80A6`).
- On mobile the top band stacks vertically.

---

## Interactions & Behavior
- **Search submit:** click Search button, press Enter in the input, or click an example pill →
  sets the active query, navigates to Results, shows a ~650ms loading state, then fades in the
  answer.
- **Request a brief (nav / listing / report / about buttons):** navigates to Results (using the
  current/last query, defaulting to the girls'-schooling example) and smooth-scrolls to the
  form.
- **CTA "Request a brief →" on Results:** smooth-scrolls to the inline form on the same page.
- **Form submit:** `preventDefault`, set `formSubmitted` → swap the form card for the
  confirmation card (fade-in). "Request another" resets all fields and returns to the form.
- **Read brief / Deep Dives row link:** opens the Single Report view.
- **Download PDF:** `window.print()` in the prototype — replace with the codebase's real
  PDF/print solution.
- **Scroll on navigation:** every page change scrolls to top (instant); CTA→form uses smooth
  scroll with an `84px` offset for the sticky nav.
- **Transitions:** keep them subtle — fades and the loading spinner only. No elaborate motion.
- **Responsive:** desktop-first. Breakpoints at `680px` (headline/grid/form/listing/CTA reflow,
  reduced padding) and `460px` (nav text links hidden, stats single-col — stats now removed).
  The request form in particular must work well on mobile (single-column, large tap targets).

## State Management
The prototype uses one component with this state:
- `page`: `'home' | 'results' | 'reports' | 'report' | 'about'` — which screen renders.
- `query`: current text in the search input.
- `activeQuery`: the submitted query echoed on the Results page.
- `answering`: boolean; true during the ~650ms simulated answer load.
- `form`: `{ name, org, role, working, deadline }` — request-form fields.
- `formSubmitted`: boolean; toggles form ↔ confirmation.

Derived flags drive each screen's visibility (`isHome`, `isResults`, etc.). In a real app,
replace `page` with the router, persist nothing sensitive client-side, and POST the form to a
real endpoint (with validation: name, organisation, role, and "what are you working on" are
required; deadline optional). The AI preview should come from a backend that is constrained to
the curated dataset and returns source labels per claim.

## Design Tokens

**Colors**
- Space Cadet / primary navy: `#1C2B5B` (primary action button, headings)
- Button hover navy: `#16224A`
- Footer deep blue: `#14213F`; footer divider `#233355`
- Cerulean blue: `#1E6CB7` (links, secondary buttons, accents, figures)
- High blue: `#4C9AD6` (eyebrows, tertiary tag)
- Footer wordmark blue: `#6FA8DC`
- Body text: `#2B3242` (primary), `#3D3D3D` (default), `#5B6478` (muted)
- Tertiary / meta text: `#8A93A6`, `#9AA2B4`
- Footer text: `#C7D0E4`, `#9FB0CE`, muted `#6F80A6`
- Page background: `#FAFAFA`; surfaces: `#FFFFFF`
- Tints: `#EEF4FB` (chip/badge bg), `#DCE7F4` (chip border)
- Borders / hairlines: `#E6E8EE`, `#EEF0F4`, `#DDE1EB` (inputs), `#D7DBE6` (search bar)
- Focus ring: `rgba(30,108,183,0.10)`
- **No yellow.** (An earlier brand accent `#FFFE07` was removed; the primary action is dark
  blue. Do not introduce yellow.)
- Selection highlight: bg `#DCE7F4`, text `#1C2B5B`.

**Typography**
- **Serif (display):** Georgia, 'Times New Roman', serif — wordmark, all H1s, report headline
  finding, pull quotes, large figures.
- **Sans (UI/body):** Roboto (weights 300/400/500/700) — body, nav, labels, section `h2`s,
  forms. Fallback Arial.
- Eyebrows: `12px`, weight 500, `letter-spacing: 0.10em`, uppercase.
- Numeric data uses tabular figures (`font-variant-numeric: tabular-nums; font-feature-settings:'tnum'`).

**Spacing** — common steps: `4, 6, 8, 12, 14, 18, 22, 28, 32, 40, 44, 52, 72px`. Container
padding `32px`. Section gaps `38–44px`.

**Radii** — chips `5–6px`, buttons `8–10px`, inputs `9px`, cards/panels `14–16px`, pills `20px`,
circular badges `50%`.

**Shadows**
- Search bar: `0 6px 22px rgba(28,43,91,0.07)`
- Primary button: `0 1px 2px rgba(28,43,91,0.14)`; hover `0 2px 8px rgba(28,43,91,0.22)`
- Input focus ring: `0 0 0 3px rgba(30,108,183,0.10)`

**Keyframes** — `neq-fade` (opacity+8px rise, 0.45–0.5s ease), `neq-fade-soft` (opacity only),
`neq-spin` (360° loader, 0.7s linear).

## Assets
- **Fonts:** Roboto via Google Fonts; Georgia is a system serif (no file needed).
- **Icons:** all inline SVG drawn in markup (search glass, chevrons, back arrows, check,
  download). No icon library — reuse the codebase's icon set or keep these inline.
- **No images / photography / illustration** — by design. Do not add hero images or stock photos.
- All gender-data figures and sources in the prototype are **illustrative placeholders** in the
  style of real sources (NBS, NDHS, WHO, World Bank, UNICEF, IPU, MICS). Replace with verified
  data before launch.

## Files
- `NarratEQ.dc.html` — the complete design reference (all five screens + nav + footer). Markup
  near the top, the logic/state class near the bottom. Read both.
- `support.js` — the prototype runtime only. **Reference, do not ship.**

## Things to avoid (client direction)
- No hero images or photography; no illustration or icon-heavy UI.
- No card grids where a list works (Deep Dives is a list).
- Nothing that reads like a news site or a data dashboard.
- No animation beyond subtle fades/transitions.
- No social-sharing or community features.
- Do not name "Gatefield Impact Foundation" anywhere in the UI.
- Do not reintroduce the homepage stats strip or the yellow accent.
