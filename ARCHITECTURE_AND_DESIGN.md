# FHARA (`W2FHA`) Website — Architecture, Layout & Design System Guide for AI Agents

> **Purpose:** Use this document as the authoritative engineering and design specification when adding pages, sections, or interactive features to `/home/andrew/Documents/Antigravity/FHARA`. Follow these patterns so new features match the existing look, feel, responsiveness, accessibility, and zero-build architecture without redesigning the site.

---

## 1. Core Architectural Constraints (Do Not Break)
1. **Zero-Build Static Architecture:** Plain HTML5, CSS3, and vanilla ES6+ JavaScript only. Do **not** introduce npm build pipelines, bundlers, React/Vue frameworks, or server-side dependencies unless explicitly requested.
2. **Must Work via `file://` and Any Static Host:** All shared data lives in `assets/js/club-data.js` as `window.FHARA_DATA` (not `fetch('*.json')`) so club webmasters can double-click `index.html` locally without CORS errors and deploy via plain FTP, GitHub Pages, Cloudflare Pages, or Netlify.
3. **Single Source of Truth:** Never hardcode duplicated navigation, footers, alert banners, officers, repeaters, nets, packet nodes, or ARES officials into HTML. Add/update structured entries in `assets/js/club-data.js` and render them via `assets/js/main.js`.
4. **Mobile-First & Zero Horizontal Overflow:** Every page must render cleanly from `375px` mobile viewports up to wide desktop screens (`1280px+`) with zero page-level horizontal scroll (wide tables must stay wrapped inside `.table-wrap`).
5. **Accessibility (WCAG AA):** Maintain ≥4.5:1 text contrast, semantic headings (`<h1>` -> `<h2>` -> `<h3>`), `alt` text on every `<img>`, keyboard-accessible menus (`Escape` closes dropdowns/drawer), and ≥`44×44px` tap targets on interactive controls.

---

## 2. Directory & File Structure

```text
FHARA/
├── index.html                    # Homepage (data-page="home")
├── repeaters-nets.html           # On the Air: VHF, 440 Linked, Nets, Packet, Nearby (data-page="repeaters")
├── membership.html               # Join/Renew: Benefits, Dues, Prorated Table, Printable Form (data-page="membership")
├── licensing-ve.html             # VE Exams & 13-Week Technician Classes (data-page="licensing")
├── public-service.html           # Herkimer County ARES/RACES & SKYWARN (data-page="public-service")
├── meetings-club.html            # Meeting Locations, Directions, Calendar, Officers, Docs (data-page="meetings")
├── other-clubs.html              # Neighboring Area Amateur Radio Clubs Directory (data-page="other-clubs")
├── silent-keys.html              # Local Silent Keys Memorial (data-page="silent-keys")
├── README.md                     # Club webmaster quick-update cheat sheet
├── ARCHITECTURE_AND_DESIGN.md    # This AI agent design & extension reference
└── assets/
    ├── css/
    │   └── styles.css            # Complete design system, layout grids, components, print styles
    ├── js/
    │   ├── club-data.js          # Single-source data & site config (window.FHARA_DATA)
    │   └── main.js               # Shared layout renderer + interactive UI logic
    └── images/
        ├── w2fha-logo.svg        # Official resized FHARA logo with ARES & RACES emblems (navbar, footer, favicon)
        ├── hero-DART.jpg         # Homepage hero photo (1376×768, 16:10 crop in hero)
        ├── ToGF.jpg              # Homepage About section photo (1264×848, 3:2 crop)
        ├── patch-original.png    # Historic 1978 club patch (201×142)
        └── patch-20th-anniversary.png # Historic 1978–1998 patch (167×152, transparent corners)
```

---

## 3. Visual Design System (`assets/css/styles.css`)

### 3.1 Color Tokens (`:root`)
Always use the existing CSS custom properties rather than inventing ad-hoc hex colors:

| Token | Hex | Intended Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#F8FAFC` | Default page canvas background |
| `--color-surface` | `#FFFFFF` | Card, table, dropdown, and `.section-alt` backgrounds |
| `--color-surface-alt` | `#F1F5F9` | Table headers, frequency chips, secondary button fills |
| `--color-border` | `#E2E8F0` | Standard 1px card, section, and row dividers |
| `--color-border-strong` | `#CBD5E1` | Input borders, outlined buttons, table header rules |
| `--color-navy-950` | `#0F172A` | Headings, dark footer background, toast notifications |
| `--color-navy-900` | `#1E293B` | Form labels and high-contrast slate accents |
| `--color-navy-800` | `#1E3A8A` | Primary brand navy (primary buttons, links, card top accents, callsign text) |
| `--color-navy-700` | `#1D4ED8` | Primary button & link hover state |
| `--color-navy-50` / `100` | `#EFF6FF` / `#DBEAFE` | Callout boxes, callsign chips, hover backgrounds |
| `--color-text` | `#1E293B` | Primary body copy (>12:1 contrast on white) |
| `--color-text-muted` | `#475569` | Secondary descriptions, captions, card metadata |
| `--color-text-subtle` | `#64748B` | Micro-labels, uppercase role titles |
| `--color-amber-bg` / `border` / `text` | `#FEF3C7` / `#D97706` / `#92400E` | Urgent alerts (meeting relocation banner, "Appointment Only" pills) |
| `--color-amber-accent` | `#F59E0B` | Focus outlines (`:focus-visible`) and emblem/hero callsign highlight (`#FBBF24`) |
| `--color-success-bg` / `text` | `#DCFCE7` / `#166534` | Active repeater status pills (`.pill-success`) |

> **Never reintroduce** textured backgrounds (`ricebk.jpg`), neon `#FFFF00` highlights, `#FF00FF` magenta text, or red-on-yellow combinations.

### 3.2 Typography & Technical Formatting
- **UI & Body Font (`--font-sans`):** `Inter` (loaded via Google Fonts with system sans-serif fallback). Base body size `1rem` (`16px`), `line-height: 1.65`.
- **Technical Monospace (`--font-mono`):** `IBM Plex Mono` (with system monospace fallback). **Always** wrap amateur radio callsigns, frequencies, offsets, PL tones, and DTMF codes in `.mono`, `.callsign`, or `.freq-chip`.
- **Heading Scale:**
  - `<h1>`: `clamp(1.85rem, 3.6vw, 2.65rem)` (one per page, inside `.hero` or `.page-hero`)
  - `<h2>`: `clamp(1.45rem, 2.5vw, 1.9rem)` (major section headings)
  - `<h3>`: `1.15rem` (card and subsection headings)
- **Prose Measure:** Apply `.prose` (`max-width: 68ch`) to long narrative paragraphs so text stays readable on wide monitors.

### 3.3 Spacing, Containers & Responsive Breakpoints
- **Outer Container (`.container`):** `max-width: 1120px`, centered, `16px` horizontal padding on mobile, `32px` at `≥768px`.
- **Sections (`.section`):** `48px` vertical padding on mobile, `64px` at `≥768px`. Alternate `.section` (slate-50 `#F8FAFC`) and `.section.section-alt` (white `#FFFFFF` with top/bottom borders) to separate page bands cleanly without clipart dividers.
- **Grids:**
  - `.grid-2`: 1 col -> 2 cols at `≥768px` (`gap: 20px / 24px`)
  - `.grid-3`: 1 col -> 3 cols at `≥768px` (`gap: 16px / 20px`)
  - `.grid-4`: 1 col -> 2 cols at `≥640px` -> 4 cols at `≥1024px` (`gap: 16px`)
  - `.hero-grid` & `.about-grid`: 1 col -> `1.15fr 0.85fr` split at `≥900px`
  - **Desktop vs. Mobile Nav Breakpoint:** `1024px` (`.desktop-nav` appears at `≥1024px`; `.mobile-menu-btn` + `#mobile-drawer` below `1024px`).

---

## 4. Reusable CSS Component Library

Use these existing classes before writing new CSS:

- **Cards:** `.card` (`padding: 24px`, `border-radius: 10px`, subtle shadow). Modifiers: `.card-elevated`, `.card-accent-top` (4px navy top border), `.card-amber-top` (4px amber top border). Inner helpers: `.card-icon-row`, `.card-icon`, `.card-title`, `.card-meta`, `.card-link`.
- **Buttons:** `.btn` (min-height `44px`). Variants: `.btn-primary` (navy fill), `.btn-secondary` (white + border), `.btn-light` (white on dark hero/CTA band), `.btn-outline-light` (translucent outline on dark backgrounds), `.btn-sm` (`36px` compact variant).
- **Badges / Pills:** `.badge-row` flex wrapper + `.pill` with `.pill-navy`, `.pill-amber`, `.pill-dark` (for dark heroes), or `.pill-success`.
- **Technical Chips:** `.callsign` (monospaced callsign badge), `.freq-chip` (frequency readout chip), `.copy-btn` (compact copy button).
- **Headers & Banners:**
  - `.hero` (homepage split hero with dark navy gradient `linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)`)
  - `.page-hero` (standard dark navy subpage title banner)
  - `.section-header` (flex row pairing a title/kicker on the left with action buttons on the right) + `.section-kicker`
  - `.cta-band` (rounded dark navy conversion banner)
- **Tables & Filters:** `.table-toolbar`, `.search-input`, `.tab-group` + `.tab-btn.active`, `.table-wrap` (mandatory responsive horizontal scroll wrapper around `<table>`).
- **Content Blocks:** `.callout` / `.callout.callout-amber`, `.checklist` (custom checkmark `<ul>`), `.photo-frame` (`<figure>` with 3:2 image + caption), `.heritage-figure`, `.price-tag` + `.price-unit`.
- **Forms & Print:** `.app-form-grid` + `.field`, plus `.no-print` utility class (hides chrome/buttons when printing via `window.print()`).

---

## 5. JavaScript Architecture & Data Contracts

### 5.1 Shared Layout Mounts (Required on Every Page)
Every HTML page sets `<body data-page="<page-id>">` and includes these three empty mount points plus the two scripts at the bottom of `<body>`:

```html
<body data-page="my-new-page">
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <div id="site-header"></div>
  <div id="site-alert"></div>

  <section class="page-hero">
    <div class="container">
      <div class="badge-row"><span class="pill pill-dark">Category</span></div>
      <h1>Page Title</h1>
      <p>Concise one-sentence summary.</p>
    </div>
  </section>

  <main id="main-content">
    <section class="section">
      <div class="container">
        <!-- Page content using .grid-2 / .grid-3 / .card / .table-wrap -->
      </div>
    </section>
  </main>

  <div id="site-footer"></div>
  <script src="assets/js/club-data.js"></script>
  <script src="assets/js/main.js"></script>
</body>
```

- `#site-header`: Rendered by `main.js` from `FHARA_DATA.navigation` and `FHARA_DATA.site`. Automatically marks the active nav group using `data-page` matched against `group.pageIds`. Also renders `#mobile-drawer` and `#mobile-drawer-backdrop`.
- `#site-alert`: Rendered when `FHARA_DATA.alertBanner.enabled === true` and `alertBanner.showOnPages` includes `'all'` or the current `data-page`.
- `#site-footer`: Rendered identically across all pages from `FHARA_DATA.site`.

### 5.2 Declarative Data & Interactive Hooks (`assets/js/main.js`)
Any newly added HTML can automatically tap into existing behaviors by adding these attributes:

| Attribute / ID | Behavior Wired Automatically by `main.js` |
| :--- | :--- |
| `data-render="vhf-repeaters-home"` | Populates `<tbody>` with VHF repeaters where `showOnHome: true` + Copy buttons |
| `data-render="vhf-repeaters-full"` | Populates `<tbody>` with all `FHARA_DATA.vhfRepeaters` (incl. simplex) + Copy buttons |
| `data-render="linked-repeaters"` | Populates `<tbody>` from `FHARA_DATA.linkedRepeaters` with status pills |
| `data-render="area-nets"` | Populates `<tbody>` from `FHARA_DATA.areaNets` |
| `data-render="packet-nodes"` | Populates `<tbody>` from `FHARA_DATA.packetNodes` |
| `data-render="nearby-repeaters"` | Populates `<tbody>` from `FHARA_DATA.nearbyRepeaters` |
| `data-render="officers-compact"` | Populates `.grid-4` officer cards (email only) |
| `data-render="officers-full"` | Populates `.grid-4` officer cards (email + clickable phone) |
| `data-render="prorated-dues"` | Populates `<tbody>` from `FHARA_DATA.proratedDues` |
| `data-render="ares-officials"` | Populates `<tbody>` from `FHARA_DATA.aresOfficials` |
| `data-render="club-documents"` | Populates document download buttons from `FHARA_DATA.documents` |
| `data-render="other-clubs"` | Populates `.grid-2` neighboring club cards from `FHARA_DATA.otherClubs` |
| `data-render="silent-keys"` | Populates `<tbody>` memorial rows from `FHARA_DATA.silentKeys` |
| `data-render="youtube-spotlight"` | Renders the random YouTube `UULF...` long-form uploads-playlist player + channel switcher from `FHARA_DATA.youtubeSpotlight` |
| `data-site-field="<key>"` | Injects `FHARA_DATA.site[key]` as escaped text (e.g., `mailingAddressShort`) |
| `data-copy="<text>"` | Delegated click-to-copy button that copies `<text>` and shows `#fhara-toast` |
| `data-table-search="<id>"` | Live-filters `tbody tr` rows (tables) or `[data-filter-item]` cards as the user types |
| `data-tab-target="<key>"` + `data-tab-panel="<key>"` | Shows matching tab panels (`all` reveals every panel) and updates `aria-selected` |
| `#download-chirp-csv` | Generates and downloads a valid CHIRP CSV dynamically from `FHARA_DATA.vhfRepeaters` |

> **Security Note:** Always escape user/data strings with the `esc()` helper inside `main.js` before inserting into `innerHTML`.

---

## 6. Recipes for Adding Common New Features

### Recipe A: Adding a New Page (e.g., `field-day.html` or `photos.html`)
1. Copy the skeleton in Section 5.1 and set a unique `<body data-page="field-day">`.
2. Add the page link into the relevant dropdown group inside `FHARA_DATA.navigation` in `assets/js/club-data.js` (and add `'field-day'` to that group's `pageIds` so the active highlight works).
3. Also add the link to the `mobileGroups` markup in `assets/js/main.js` so mobile drawer users can reach it.
4. Keep custom CSS minimal—compose the page from `.page-hero`, `.section`, `.section-alt`, `.grid-2`/`.grid-3`, `.card`, and `.photo-frame`.

### Recipe B: Adding a New Data-Driven List or Table (e.g., Events Calendar, Silent Keys, Elmers, or Newsletters)
1. Add a clean array to `window.FHARA_DATA` in `assets/js/club-data.js` (e.g., `events: [{ date, title, location, details }]`).
2. Add a `<tbody data-render="events">` (or `<div class="grid-3" data-render="events">`) in the target HTML page.
3. Add an `else if (type === 'events')` branch in `assets/js/main.js` using `esc()` for every field.
4. If the list is long, add `<input class="search-input" type="search" data-table-search="events-table">` above the `.table-wrap` to get instant search for free.

### Recipe C: Adding a New Interactive Widget (e.g., Propagation / Solar Banner, Next-Meeting Countdown, or Band Plan Filter)
1. Keep widget styles scoped inside `assets/css/styles.css` using existing `--color-*`, `--radius-*`, and `--shadow-*` tokens.
2. Wrap new JS inside a self-contained block in `assets/js/main.js` (or a dedicated optional `assets/js/<widget>.js` loaded only on the page that needs it), guarding with `if (!el) return;` so other pages are unaffected.
3. Ensure graceful fallback when offline or if an external API is unreachable—never block rendering of core club info.

### Recipe D: Adding Inline Icons or Images
- **Icons:** Use clean `20×20` or `24×24` stroke-based inline SVGs (`stroke="currentColor"`, `stroke-width="2"`, `aria-hidden="true"`, Lucide-style) to match the rest of the site. Do not add icon font CDNs or clipart GIFs.
- **Photos:** Place optimized WebP/JPEG files in `assets/images/`, include explicit `width`/`height` attributes and descriptive `alt` text, and wrap in `.photo-frame` or `.hero-media`.

---

## 7. Pre-Deployment Verification Checklist (For Any Agent Change)
Before finishing any feature addition, verify:
1. All internal `href`/`src` paths exist and every `<img>` has an `alt` attribute.
2. Every `data-render` attribute in HTML has a matching renderer in `assets/js/main.js`.
3. Every page includes `#site-header`, `#site-alert`, `#site-footer`, `club-data.js`, and `main.js`.
4. Zero JavaScript console errors and zero horizontal overflow at both `1280×800` (desktop) and `375×812` (mobile).
5. `README.md` is updated if new editable keys were added to `assets/js/club-data.js`.
