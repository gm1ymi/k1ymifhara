/* ==========================================================================
   FHARA (W2FHA) Shared Layout Renderer & Interactive UI
   Reads all shared club data from window.FHARA_DATA (assets/js/club-data.js)
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.FHARA_DATA;
  if (!DATA) return;

  const pageId = document.body.getAttribute('data-page') || 'home';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // 1. Render Shared Sticky Header & Mobile Drawer
  // --------------------------------------------------------------------------
  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    const chevronSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

    const desktopItems = DATA.navigation
      .map((group) => {
        const isCurrent =
          group.pageIds.includes(pageId) &&
          !(pageId === 'home' && group.label === 'Club');
        const linksHtml = group.items
          .map(
            (item) =>
              `<a href="${esc(item.href)}">${esc(item.label)}<span>${esc(item.desc)}</span></a>`
          )
          .join('');
        return `
          <div class="nav-item" data-dropdown>
            <button class="nav-trigger" type="button" aria-expanded="false"${isCurrent ? ' aria-current="true"' : ''}>
              ${esc(group.label)} ${chevronSvg}
            </button>
            <div class="nav-dropdown">${linksHtml}</div>
          </div>`;
      })
      .join('');

    const mobileGroups = `
      <div class="mobile-nav-group">
        <p class="mobile-nav-group-title">Start Here</p>
        <a href="index.html"${pageId === 'home' ? ' aria-current="page"' : ''}>Home</a>
        <a href="membership.html"${pageId === 'membership' ? ' aria-current="page"' : ''}>Join / Renew ($15 Full · $5 Assoc.)</a>
      </div>
      <div class="mobile-nav-group">
        <p class="mobile-nav-group-title">On the Air</p>
        <a href="repeaters-nets.html#vhf-repeaters"${pageId === 'repeaters' ? ' aria-current="page"' : ''}>Herkimer County VHF Repeaters</a>
        <a href="repeaters-nets.html#linked-440">440 MHz Linked Repeater System</a>
        <a href="repeaters-nets.html#nets">Area Net Schedules</a>
        <a href="repeaters-nets.html#packet">Packet Radio &amp; Winlink Nodes</a>
      </div>
      <div class="mobile-nav-group">
        <p class="mobile-nav-group-title">Club &amp; Meetings</p>
        <a href="meetings-club.html#location"${pageId === 'meetings' ? ' aria-current="page"' : ''}>Monthly Meetings &amp; Directions</a>
        <a href="meetings-club.html#calendar">Calendar &amp; Breakfast Club</a>
        <a href="meetings-club.html#officers">Current Officers &amp; Governance</a>
        <a href="silent-keys.html"${pageId === 'silent-keys' ? ' aria-current="page"' : ''}>Silent Keys Memorial</a>
        <a href="other-clubs.html"${pageId === 'other-clubs' ? ' aria-current="page"' : ''}>Other Area Clubs</a>
      </div>
      <div class="mobile-nav-group">
        <p class="mobile-nav-group-title">Licensing &amp; Public Service</p>
        <a href="licensing-ve.html#ve-exams"${pageId === 'licensing' ? ' aria-current="page"' : ''}>ARRL VE Exam Sessions</a>
        <a href="licensing-ve.html#classes">Technician Licensing Classes</a>
        <a href="public-service.html#ares-races"${pageId === 'public-service' ? ' aria-current="page"' : ''}>Herkimer County ARES / RACES</a>
        <a href="public-service.html#skywarn">SKYWARN Severe Weather</a>
      </div>`;

    headerMount.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand-link" href="index.html" aria-label="${esc(DATA.site.shortName)} ${esc(DATA.site.callsign)} Home">
            <img src="assets/images/w2fha-logo.svg" alt="Fort Herkimer Amateur Radio Association (FHARA) logo with ARES and RACES emblems" width="278" height="120">
            <span class="brand-text">
              <span class="brand-title"><span class="mono">${esc(DATA.site.callsign)}</span></span>
              <span class="brand-sub">${esc(DATA.site.tagline)}</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Primary Navigation">
            ${desktopItems}
            <a class="btn btn-primary btn-sm nav-cta" href="membership.html"${pageId === 'membership' ? ' aria-current="page"' : ''}>Join / Renew</a>
          </nav>

          <button id="mobile-menu-btn" class="mobile-menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            Menu
          </button>
        </div>
      </header>

      <div id="mobile-drawer-backdrop" class="mobile-drawer-backdrop" aria-hidden="true"></div>
      <aside id="mobile-drawer" class="mobile-drawer" aria-hidden="true" aria-label="Mobile Navigation">
        <div class="mobile-drawer-header">
          <strong>${esc(DATA.site.shortName)} · <span class="mono">${esc(DATA.site.callsign)}</span></strong>
          <button id="mobile-drawer-close" class="mobile-drawer-close" type="button" aria-label="Close menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="mobile-drawer-body">${mobileGroups}</div>
      </aside>`;
  }

  // --------------------------------------------------------------------------
  // 2. Render Shared Alert Banner (Controlled by DATA.alertBanner.enabled)
  // --------------------------------------------------------------------------
  const alertMount = document.getElementById('site-alert');
  if (alertMount && DATA.alertBanner && DATA.alertBanner.enabled) {
    const pages = DATA.alertBanner.showOnPages || [];
    if (pages.includes('all') || pages.includes(pageId)) {
      alertMount.innerHTML = `
        <div class="alert-banner" role="region" aria-label="Club Announcement">
          <div class="container">
            <div class="alert-banner-inner">
              <div class="alert-banner-content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <div><strong>${esc(DATA.alertBanner.label)}</strong> ${esc(DATA.alertBanner.message)}</div>
              </div>
              <a class="alert-banner-link" href="${esc(DATA.alertBanner.buttonUrl)}" target="_blank" rel="noopener noreferrer">
                ${esc(DATA.alertBanner.buttonLabel)}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>
        </div>`;
    }
  }

  // --------------------------------------------------------------------------
  // 3. Render Shared 3-Column Dark Footer
  // --------------------------------------------------------------------------
  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    const c = DATA.site.contacts;
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">
                <img src="assets/images/w2fha-logo.svg" alt="Fort Herkimer Amateur Radio Association (FHARA) logo" width="278" height="120">
                <div>
                  <strong>${esc(DATA.site.name)}</strong>
                  <span class="mono" style="color:#FBBF24;font-size:0.9rem;">Callsign ${esc(DATA.site.callsign)}</span>
                </div>
              </div>
              <p style="font-size:0.9rem;margin-bottom:10px;">
                ARRL Affiliated &amp; Special Service Club · 501(c)(3) Non-Profit<br>
                ${esc(DATA.site.mailingAddress)}
              </p>
              <p style="font-size:0.85rem;color:#94A3B8;">
                Monthly Meetings: ${esc(DATA.site.meetingSchedule)} · Talk-In: <span class="mono">${esc(DATA.site.primaryTalkIn)}</span>
              </p>
            </div>

            <div>
              <h3 class="footer-heading">Quick Ham Links</h3>
              <ul class="footer-links">
                <li><a href="repeaters-nets.html">Herkimer Repeaters, 440 Linked &amp; Nets</a></li>
                <li><a href="meetings-club.html">Meetings, Directions &amp; Officers</a></li>
                <li><a href="licensing-ve.html">VE Exam Sessions &amp; Licensing Classes</a></li>
                <li><a href="public-service.html">Herkimer County ARES/RACES &amp; SKYWARN</a></li>
                <li><a href="silent-keys.html">Silent Keys Memorial</a></li>
                <li><a href="other-clubs.html">Other Area Clubs</a></li>
                <li><a href="https://www.weather.gov/aly/" target="_blank" rel="noopener noreferrer">Local Weather (NWS Albany)</a></li>
                <li><a href="https://www.arrl.org/Groups/view/western-new-york" target="_blank" rel="noopener noreferrer">ARRL Western New York Section</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Contact &amp; Membership</h3>
              <ul class="footer-links">
                <li><a href="membership.html">Join or Renew Membership</a></li>
                <li>Membership / VE / Classes: ${esc(c.treasurerName)} (<span class="mono">${esc(c.treasurerCallsign)}</span>)</li>
                <li><a href="tel:${esc(c.treasurerPhoneHref)}">${esc(c.treasurerPhone)}</a> · <a href="mailto:${esc(c.treasurerEmail)}">${esc(c.treasurerEmail)}</a></li>
                <li>President: ${esc(c.presidentName)} (<span class="mono">${esc(c.presidentCallsign)}</span>) · <a href="tel:${esc(c.presidentPhoneHref)}">${esc(c.presidentPhone)}</a></li>
                <li style="font-size:0.82rem;color:#94A3B8;margin-top:4px;">Tip: Configure <span class="mono">info@fhara.net</span> forwarding to simplify club contact.</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${esc(DATA.site.copyrightYears)} ${esc(DATA.site.name)} (${esc(DATA.site.callsign)}). All rights reserved.</span>
            <span>Updated ${esc(DATA.site.lastUpdated)} · Managed via single club-data config</span>
          </div>
        </div>
      </footer>`;
  }

  // --------------------------------------------------------------------------
  // 4. Populate Data-Driven Sections Across Pages
  // --------------------------------------------------------------------------
  function renderOfficers(container, showPhone) {
    container.innerHTML = DATA.officers
      .map(
        (o) => `
        <div class="card">
          <p style="font-size:0.78rem;font-weight:700;text-transform:uppercase;color:var(--color-text-subtle);margin-bottom:6px;">${esc(o.role)}</p>
          <h3 style="margin-bottom:6px;">${esc(o.name)}</h3>
          <p style="margin-bottom:10px;"><span class="callsign">${esc(o.callsign)}</span></p>
          <p style="font-size:0.88rem;">
            <a href="mailto:${esc(o.email)}">${esc(o.email)}</a>
            ${showPhone && o.phone ? `<br><a href="tel:${esc(o.phoneHref)}">${esc(o.phone)}</a>` : ''}
          </p>
        </div>`
      )
      .join('');
  }

  function renderVhfRepeaters(tbody, homeOnly) {
    const list = homeOnly
      ? DATA.vhfRepeaters.filter((r) => r.showOnHome)
      : DATA.vhfRepeaters;

    tbody.innerHTML = list
      .map((r) => {
        const offsetText = r.duplex ? `${r.duplex}${r.offset}` : r.offset;
        const plText = r.pl === 'None' ? 'None' : `${r.pl} Hz`;
        const copyVal = r.duplex
          ? `${r.frequency}${r.duplex} PL ${r.pl}`
          : `${r.frequency} Simplex`;
        return `
          <tr>
            <td class="mono">${esc(r.frequency)} MHz</td>
            <td class="mono">${esc(offsetText)}</td>
            <td class="mono">${esc(plText)}</td>
            <td>${esc(r.location)}</td>
            <td>${esc(homeOnly ? r.homeSummary : r.fullNotes)}</td>
            <td><button class="copy-btn" type="button" data-copy="${esc(copyVal)}">Copy</button></td>
          </tr>`;
      })
      .join('');
  }

  document.querySelectorAll('[data-render]').forEach((el) => {
    const type = el.getAttribute('data-render');

    if (type === 'officers-compact') {
      renderOfficers(el, false);
    } else if (type === 'officers-full') {
      renderOfficers(el, true);
    } else if (type === 'vhf-repeaters-home') {
      renderVhfRepeaters(el, true);
    } else if (type === 'vhf-repeaters-full') {
      renderVhfRepeaters(el, false);
    } else if (type === 'linked-repeaters') {
      el.innerHTML = DATA.linkedRepeaters
        .map(
          (r) => `
          <tr>
            <td>${esc(r.band)}</td>
            <td class="mono">${esc(r.freq)}</td>
            <td class="mono">${esc(r.pl)}</td>
            <td>${esc(r.location)}</td>
            <td class="mono">${esc(r.callsign)}</td>
            <td><span class="pill pill-${esc(r.tone)}">${esc(r.status)}</span></td>
          </tr>`
        )
        .join('');
    } else if (type === 'area-nets') {
      el.innerHTML = DATA.areaNets
        .map(
          (n) => `
          <tr>
            <td><strong>${esc(n.name)}</strong></td>
            <td>${esc(n.schedule)}</td>
            <td class="mono">${esc(n.freq)}</td>
            <td>${esc(n.notes)}</td>
          </tr>`
        )
        .join('');
    } else if (type === 'packet-nodes') {
      el.innerHTML = DATA.packetNodes
        .map(
          (p) => `
          <tr>
            <td class="mono">${esc(p.freq)}</td>
            <td class="mono">${esc(p.callsign)}</td>
            <td>${esc(p.role)}</td>
          </tr>`
        )
        .join('');
    } else if (type === 'nearby-repeaters') {
      el.innerHTML = DATA.nearbyRepeaters
        .map(
          (r) => `
          <tr>
            <td>${esc(r.area)}</td>
            <td class="mono">${esc(r.freq)}</td>
            <td${/^\d/.test(r.pl) ? ' class="mono"' : ''}>${esc(r.pl)}</td>
          </tr>`
        )
        .join('');
    } else if (type === 'prorated-dues') {
      el.innerHTML = DATA.proratedDues
        .map(
          (d) => `
          <tr>
            <td>${esc(d.quarter)}</td>
            <td>${esc(d.rate)}</td>
            <td class="mono">${esc(d.full)}</td>
            <td class="mono">${esc(d.associate)}</td>
          </tr>`
        )
        .join('');
    } else if (type === 'ares-officials') {
      el.innerHTML = DATA.aresOfficials
        .map(
          (a) => `
          <tr>
            <td>${esc(a.role)}</td>
            <td>${esc(a.name)}</td>
            <td class="mono">${esc(a.callsign)}</td>
            <td>${esc(a.contact)}${a.email ? ` · <a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : ''}</td>
          </tr>`
        )
        .join('');
    } else if (type === 'club-documents') {
      el.innerHTML = DATA.documents
        .map((doc) => {
          const isExternal = /^https?:\/\//i.test(doc.href);
          const extAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<a class="btn btn-secondary btn-sm" href="${esc(doc.href)}"${extAttrs}>${esc(doc.label)}</a>`;
        })
        .join('');
    } else if (type === 'other-clubs') {
      el.innerHTML = (DATA.otherClubs || [])
        .map(
          (club) => `
          <article class="card card-accent-top" data-filter-item>
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <h2 class="card-title" style="font-size:1.15rem;">${esc(club.name)}</h2>
              ${club.callsign ? `<span class="callsign">${esc(club.callsign)}</span>` : ''}
            </div>
            ${club.shortName && club.shortName !== club.name ? `<p style="font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--color-text-subtle);margin-bottom:10px;">${esc(club.shortName)}</p>` : ''}
            <p class="card-meta" style="margin-bottom:8px;"><strong>Meetings:</strong> ${esc(club.schedule)}</p>
            <p class="card-meta" style="margin-bottom:8px;"><strong>Location:</strong> ${esc(club.location)}</p>
            ${club.repeater ? `<p class="card-meta" style="margin-bottom:8px;"><strong>Repeater / Link:</strong> <span class="mono">${esc(club.repeater)}</span></p>` : ''}
            ${club.notes ? `<p style="font-size:0.9rem;color:var(--color-text-muted);margin-bottom:12px;">${esc(club.notes)}</p>` : ''}
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px;">
              ${club.website ? `<a class="btn btn-secondary btn-sm" href="${esc(club.website)}" target="_blank" rel="noopener noreferrer">Visit ${esc(club.websiteLabel || 'Website')}</a>` : ''}
              ${club.contactEmail ? `<a class="btn btn-secondary btn-sm" href="mailto:${esc(club.contactEmail)}">Email ${esc(club.contactName || club.contactEmail)}</a>` : ''}
            </div>
          </article>`
        )
        .join('');
    } else if (type === 'silent-keys') {
      el.innerHTML = (DATA.silentKeys || [])
        .map((sk) => {
          const callsignHtml = sk.callsign
            ? sk.callsign === 'Honorary Member'
              ? `<span class="pill pill-navy">${esc(sk.callsign)}</span>`
              : `<span class="callsign">${esc(sk.callsign)}</span>`
            : `<span style="color:var(--color-text-subtle);">Unknown</span>`;
          const dateHtml = sk.date
            ? esc(sk.date)
            : `<span style="color:var(--color-text-subtle);">Date needed</span>`;
          const statusHtml = sk.needsInfo
            ? `<span class="pill pill-amber">Info Requested</span>`
            : `<span style="color:var(--color-text-subtle);font-size:0.85rem;">Recorded</span>`;
          return `
            <tr>
              <td><strong>${esc(sk.lastName)}</strong></td>
              <td>${esc(sk.firstName)}</td>
              <td>${callsignHtml}</td>
              <td>${dateHtml}</td>
              <td>${statusHtml}</td>
            </tr>`;
        })
        .join('');
    }
  });

  // Inline text tokens (e.g. mailingAddress)
  document.querySelectorAll('[data-site-field]').forEach((el) => {
    const key = el.getAttribute('data-site-field');
    if (DATA.site[key]) el.textContent = DATA.site[key];
  });

  // --------------------------------------------------------------------------
  // 5. Interactive Controls (Dropdowns, Drawer, Toast, Copy, Filter, CHIRP CSV)
  // --------------------------------------------------------------------------
  const navItems = document.querySelectorAll('.nav-item[data-dropdown]');

  function closeAllDropdowns(except) {
    navItems.forEach((item) => {
      if (item !== except) {
        item.classList.remove('open');
        const btn = item.querySelector('.nav-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  navItems.forEach((item) => {
    const btn = item.querySelector('.nav-trigger');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = item.classList.contains('open');
      closeAllDropdowns(isOpen ? null : item);
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const closeBtn = document.getElementById('mobile-drawer-close');

  function openMobileDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeMobileDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuBtn) menuBtn.addEventListener('click', openMobileDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
  if (backdrop) backdrop.addEventListener('click', closeMobileDrawer);

  document.addEventListener('click', () => closeAllDropdowns(null));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      closeMobileDrawer();
    }
  });

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('fhara-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'fhara-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  // Delegated copy-to-clipboard handler (works for dynamically rendered rows too)
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const value = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(value);
      showToast('Copied: ' + value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Copied: ' + value);
    }
  });

  // Table & card-grid search filter
  document.querySelectorAll('[data-table-search]').forEach((input) => {
    const target = document.getElementById(input.getAttribute('data-table-search'));
    if (!target) return;
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      const items = target.matches('table')
        ? target.querySelectorAll('tbody tr')
        : target.querySelectorAll('[data-filter-item]');
      items.forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  });

  // Category tabs
  const tabBtns = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        tabPanels.forEach((panel) => {
          panel.hidden = !(target === 'all' || panel.getAttribute('data-tab-panel') === target);
        });
      });
    });
  }

  // Dynamic CHIRP CSV Download built directly from DATA.vhfRepeaters
  const chirpBtn = document.getElementById('download-chirp-csv');
  if (chirpBtn) {
    chirpBtn.addEventListener('click', () => {
      const header =
        'Location,Name,Frequency,Duplex,Offset,Tone,rToneFreq,cToneFreq,DtcsCode,DtcsPolarity,Mode,TStep,Comment';
      const rows = DATA.vhfRepeaters.map((r, idx) => {
        const freq = Number(r.frequency).toFixed(6);
        const offset = r.duplex ? Number(r.offset).toFixed(6) : '0.000000';
        const hasTone = r.pl && r.pl !== 'None';
        const toneMode = hasTone ? 'Tone' : '';
        const toneFreq = hasTone ? r.pl : '88.5';
        return `${idx + 1},${r.chirpName},${freq},${r.duplex},${offset},${toneMode},${toneFreq},${toneFreq},023,NN,FM,5.00,${r.chirpComment}`;
      });
      const blob = new Blob([[header, ...rows].join('\n') + '\n'], {
        type: 'text/csv;charset=utf-8;'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'FHARA-W2FHA-Herkimer-Repeaters-CHIRP.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded CHIRP CSV for W2FHA repeaters');
    });
  }

  // --------------------------------------------------------------------------
  // 6. Front-Page Random YouTube Video Spotlight (Option 2: UU Uploads Playlist)
  // --------------------------------------------------------------------------
  const videoMount = document.querySelector('[data-render="youtube-spotlight"]');
  if (videoMount && DATA.youtubeSpotlight && Array.isArray(DATA.youtubeSpotlight.channels) && DATA.youtubeSpotlight.channels.length) {
    const channels = DATA.youtubeSpotlight.channels;
    const maxIndex = Math.max(0, Number(DATA.youtubeSpotlight.maxRecentIndex) || 15);
    let lastKey = '';

    const isLocalFile = window.location.protocol === 'file:';

    function pickVideo(forcedChannelIdx) {
      let cIdx, vIdx, key;
      let attempts = 0;
      do {
        cIdx = typeof forcedChannelIdx === 'number'
          ? forcedChannelIdx
          : Math.floor(Math.random() * channels.length);
        vIdx = Math.floor(Math.random() * (maxIndex + 1));
        key = `${cIdx}:${vIdx}`;
        attempts += 1;
      } while (key === lastKey && attempts < 8);
      lastKey = key;

      const ch = channels[cIdx];
      const embedUrl = `https://www.youtube.com/embed/?listType=playlist&list=${encodeURIComponent(ch.playlistId)}&index=${vIdx}`;
      const playlistUrl = `https://www.youtube.com/playlist?list=${encodeURIComponent(ch.playlistId)}`;

      const iframe = videoMount.querySelector('#yt-spotlight-iframe');
      const localFallback = videoMount.querySelector('#yt-local-fallback-link');
      const activeName = videoMount.querySelector('#yt-active-channel');
      const openLink = videoMount.querySelector('#yt-open-channel');
      if (iframe && !isLocalFile) {
        iframe.src = embedUrl;
        iframe.title = `${ch.name} — Featured Amateur Radio Video`;
      }
      if (localFallback) {
        localFallback.href = playlistUrl;
        localFallback.textContent = `Watch ${ch.name} Playlist on YouTube`;
      }
      if (activeName) activeName.textContent = ch.name;
      if (openLink) {
        openLink.href = ch.channelUrl || playlistUrl;
        openLink.textContent = `Open ${ch.name} on YouTube`;
      }
      videoMount.querySelectorAll('.channel-pill-btn').forEach((btn, idx) => {
        const isActive = idx === cIdx;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }

    const pillsHtml = channels
      .map(
        (ch, idx) =>
          `<button class="channel-pill-btn" type="button" data-yt-channel="${idx}" aria-pressed="false">${esc(ch.name)}</button>`
      )
      .join('');

    const playerHtml = isLocalFile
      ? `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:#F8FAFC;background:linear-gradient(135deg,#0F172A 0%,#1E3A8A 100%);">
           <p style="font-weight:700;font-size:1.05rem;margin-bottom:8px;">YouTube Embeds Require HTTP / HTTPS</p>
           <p style="font-size:0.88rem;color:#CBD5E1;max-width:46ch;margin-bottom:16px;">YouTube blocks embedded playback when an HTML file is opened directly via <code>file://</code> (Error 153). Preview over a local server (<code>python3 -m http.server</code>) or publish to GitHub Pages / your web host to play inline.</p>
           <a id="yt-local-fallback-link" class="btn btn-light btn-sm" href="#" target="_blank" rel="noopener noreferrer">Watch Playlist on YouTube</a>
         </div>`
      : `<iframe
           id="yt-spotlight-iframe"
           title="Featured Amateur Radio Video"
           referrerpolicy="strict-origin-when-cross-origin"
           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
           allowfullscreen>
         </iframe>`;

    videoMount.innerHTML = `
      <div class="video-grid">
        <div class="video-frame">
          ${playerHtml}
        </div>
        <aside class="card card-accent-top">
          <span class="pill pill-navy" style="margin-bottom:10px;">Now Showing</span>
          <h3 id="yt-active-channel" style="margin-bottom:6px;">Featured Channel</h3>
          <p class="card-meta">
            Randomly selected from recent uploads across our curated amateur radio YouTube channels. Pick a channel below or shuffle for another video.
          </p>
          <div class="channel-pills" role="group" aria-label="Choose a YouTube channel">
            ${pillsHtml}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button id="yt-shuffle-btn" class="btn btn-primary btn-sm" type="button">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
              Next Random Video
            </button>
            <a id="yt-open-channel" class="btn btn-secondary btn-sm" href="#" target="_blank" rel="noopener noreferrer">Open on YouTube</a>
          </div>
        </aside>
      </div>`;

    videoMount.querySelector('#yt-shuffle-btn').addEventListener('click', () => pickVideo());
    videoMount.querySelectorAll('[data-yt-channel]').forEach((btn) => {
      btn.addEventListener('click', () => pickVideo(Number(btn.getAttribute('data-yt-channel'))));
    });

    pickVideo();
  }
})();
