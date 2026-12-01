# Fort Herkimer Amateur Radio Association (W2FHA) — Modernized Website

This folder contains a modern, responsive, zero-build static HTML/CSS/JS rebuild of **www.fhara.net**, structured around a **single-source configuration file** (`assets/js/club-data.js`) so future updates take seconds and never fall out of sync across pages.

## How to Update the Website (One-File Workflow)
Open **`assets/js/club-data.js`** in any text editor (Notepad, VS Code, etc.) to make routine updates across the entire site at once:

| What You Want to Change | Section in `assets/js/club-data.js` | What Updates Automatically |
| :--- | :--- | :--- |
| Turn off or edit the **Temporary Meeting Relocation Banner** | `alertBanner` (`enabled: false` to hide) | Top banner on Home & Meetings pages |
| Update **Officers** after club elections | `officers` | Officer cards on Home & Meetings/Club pages |
| Add/edit a **Herkimer VHF Repeater** or PL tone | `vhfRepeaters` | Home table, Repeaters page, AND the **Download CHIRP CSV** file |
| Edit **440 Linked Repeaters, Nets, or Packet Nodes** | `linkedRepeaters`, `areaNets`, `packetNodes`, `nearbyRepeaters` | Searchable tables on Repeaters & Nets page |
| Update **ARES / RACES Officials** | `aresOfficials` | Leadership table on Public Service page |
| Update **Other Area Clubs** | `otherClubs` | Searchable regional club directory on Other Area Clubs page |
| Update **Silent Keys Memorial** | `silentKeys` | Searchable memorial table on Silent Keys page |
| Add or change **Front-Page YouTube Channels** | `youtubeSpotlight` (`UULF...` long-form playlist IDs) | Random YouTube video player & channel switcher on Home page |
| Change **Footer address, contacts, or "Last updated" date** | `site` | Footer & mailing address across all pages |
| Add or rename a **Top Navigation Menu** link | `navigation` | Sticky navbar across all pages |
| Update **Club PDF links** | `documents` | Governance & Documents section |

No build tools, compilers, databases, or servers are required—just save `assets/js/club-data.js` and upload the folder via FTP, GitHub Pages, Cloudflare Pages, or Netlify. You can also preview locally by double-clicking `index.html` in a browser.

## Before Deploying to `www.fhara.net`
- **Enable HTTPS:** Renew/install an SSL certificate (e.g., Let's Encrypt, or free automatic SSL via Cloudflare Pages/Netlify) and redirect `http://` -> `https://`.
- **Confirm P.O. Box ZIP Code:** The previous site listed `Herkimer, NY 13357` on the homepage and `Herkimer, NY 13350` on the Membership page. This build standardizes on **P.O. Box 162, Herkimer, NY 13350** (editable in one place under `site.mailingAddress` in `assets/js/club-data.js`).
- **Optional Club Photos:** Swap `assets/images/hero-field-day.jpg` and `assets/images/shack-station.jpg` with your own club photographs anytime.
