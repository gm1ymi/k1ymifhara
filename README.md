# Fort Herkimer Amateur Radio Association (W2FHA) — Modernized Website

This folder contains a modern, responsive, static HTML/CSS/JS rebuild of **www.fhara.net** implementing all 8 modernization improvements:

1. **Responsive HTML5 Shell (No Framesets):** Replaces the 2003 FrontPage `<frameset>` with a mobile-first layout (`viewport` meta, `max-width: 1120px` container, zero horizontal scroll).
2. **Grouped Sticky Navigation & Mobile Drawer:** Consolidates the 34-link left frame into 5 clear dropdown groups (**Club**, **Meetings & Events**, **On the Air**, **Get Licensed**, **Public Service**) plus a **Join / Renew** button and a slide-out mobile drawer with `44×44px` tap targets.
3. **Hero, Relocation Alert & Quick-Info Strip:** Surfaces the temporary meeting relocation to **Town of German Flatts Community Center (555 State Route 5S, Mohawk, NY 13407)** at the top, pairs dual CTAs, and gives operators instant access to `145.110-` PL `167.9`, monthly meetings, and VE exams.
4. **Modern Typography & WCAG AA Contrast:** Uses `Inter` + `IBM Plex Mono` (for callsigns and frequencies), semantic `<h1>`–`<h3>` hierarchy, and high-contrast slate/navy/amber tokens (no neon `#FFFF00` highlights or `#FF00FF` magenta).
5. **Intentional Spacing & Scannable Cards:** Constrains narrative prose to `68ch`, removes `&nbsp;` and `<blockquote>` spacing hacks, and organizes key details into clean card grids.
6. **Cleaned Heritage Patches & Authentic Photography:** Removes 1990s clipart GIFs, introduces a crisp SVG `W2FHA` emblem (`assets/images/w2fha-logo.svg`), displays the two historic club patches in a proper `<figure>` with `<figcaption>`, and includes Field Day and shack imagery (swap in your own club photos at `assets/images/hero-field-day.jpg` and `assets/images/shack-station.jpg` anytime).
7. **Structured Repeaters/Nets + Unified Membership Flow:** Includes a searchable/tabbed `repeaters-nets.html` with a one-click **CHIRP CSV download** for Herkimer County VHF repeaters, and a unified `membership.html` with dues cards, prorated schedule, and a printable application form.
8. **3-Column Credibility Footer & Cleanup:** Replaces legacy HTTP NOAA links with HTTPS `weather.gov`, removes broken local `D:`-drive links and "created in 2003" text.

## Before Deploying to `www.fhara.net`
- **Enable HTTPS:** Renew/install an SSL certificate (e.g., Let's Encrypt) and redirect `http://` -> `https://`.
- **Confirm P.O. Box ZIP Code:** The previous site listed `Herkimer, NY 13357` on the homepage and `Herkimer, NY 13350` on the Membership page. This build standardizes on **P.O. Box 162, Herkimer, NY 13350** (Herkimer's ZIP; `13357` is Ilion)—please confirm with Treasurer Chris `KB4CMF`.
- **Optional Club Photos & PDFs:** Replace `assets/images/hero-field-day.jpg` and `assets/images/shack-station.jpg` with your own club photos, and host local copies of your PDFs (`CONSTITUTION_BYLAWS30Mar2024.pdf`, `FM FREQS 4 March 2024.pdf`, etc.) alongside these HTML files.
