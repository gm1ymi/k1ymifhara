/* ==========================================================================
   FHARA (W2FHA) Interactive UI Helpers
   - Accessible Dropdown Menus & Mobile Drawer
   - One-Click Frequency Copy with Toast Feedback
   - Repeater/Net Search & Tab Filtering
   - One-Click CHIRP CSV Download for Herkimer County VHF Repeaters
   ========================================================================== */

(function () {
  'use strict';

  // 1. Desktop Dropdown Menus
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

  document.addEventListener('click', () => closeAllDropdowns(null));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      closeMobileDrawer();
    }
  });

  // 2. Mobile Slide-Out Drawer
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

  // 3. Toast Notification Helper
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
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  // 4. Copy-to-Clipboard Buttons (Frequencies, Addresses)
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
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
  });

  // 5. Table Search Filter
  document.querySelectorAll('[data-table-search]').forEach((input) => {
    const targetId = input.getAttribute('data-table-search');
    const table = document.getElementById(targetId);
    if (!table) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      table.querySelectorAll('tbody tr').forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(q) ? '' : 'none';
      });
    });
  });

  // 6. Repeater / Net Category Tabs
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
          const show = target === 'all' || panel.getAttribute('data-tab-panel') === target;
          panel.hidden = !show;
        });
      });
    });
  }

  // 7. One-Click CHIRP CSV Download for Herkimer County VHF Repeaters
  const chirpBtn = document.getElementById('download-chirp-csv');
  if (chirpBtn) {
    chirpBtn.addEventListener('click', () => {
      const csvRows = [
        'Location,Name,Frequency,Duplex,Offset,Tone,rToneFreq,cToneFreq,DtcsCode,DtcsPolarity,Mode,TStep,Comment',
        '1,W2FHA-Spohn,145.110000,-,0.600000,Tone,167.9,167.9,023,NN,FM,5.00,Herkimer Co Primary / NWS Alerts / Talk-In',
        '2,W2FHA-Dairy,147.045000,+,0.600000,Tone,167.9,167.9,023,NN,FM,5.00,Dairy Hill North of Mohawk Valley',
        '3,W2FHA-911,147.090000,+,0.600000,Tone,167.9,167.9,023,NN,FM,5.00,Herkimer 911 Center / EOC',
        '4,W2FHA-Aney,146.805000,-,0.600000,Tone,71.9,71.9,023,NN,FM,5.00,Aney Hill Herkimer Co',
        '5,W2FHA-McCauley,147.315000,+,0.600000,Tone,71.9,71.9,023,NN,FM,5.00,McCauley Mountain Northern Herkimer Co',
        '6,HERK-Simplex,146.580000,,0.000000,,88.5,88.5,023,NN,FM,5.00,Herkimer County ARES/RACES Alternate Simplex'
      ];
      const blob = new Blob([csvRows.join('\n') + '\n'], { type: 'text/csv;charset=utf-8;' });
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
})();
