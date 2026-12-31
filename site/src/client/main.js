import '../k-ui/tokens.css';
import '../k-ui/primitives.css';
import 'katex/dist/katex.min.css';
import './style.css';
import { initPiField } from '../k-ui/pi-field.js';

const root = document.documentElement;
const BASE = root.dataset.base || '';
const THEME_KEY = 'pi-ui-theme';
const NAV_STATE_KEY = 'sciencurious-nav-state';
const themeToggle = document.getElementById('theme-toggle');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const menuToggle = document.getElementById('menu-toggle');
const drawerClose = document.getElementById('drawer-close');
const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

/* --------------------------------- theme --------------------------------- */
// Law 8 (OS-first): default to prefers-color-scheme with a live listener while
// no manual 'pi-ui-theme' override exists. Only a toggle click writes storage.
const colorSchemeMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
const readSavedTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch (_) { return null; }
};
const osTheme = () => (colorSchemeMq && !colorSchemeMq.matches ? 'light' : 'dark');
function applyTheme(theme, persist = false) {
  root.dataset.theme = theme;
  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }
  window.dispatchEvent(new CustomEvent('sciencurious:theme', { detail: { theme } }));
}
applyTheme(readSavedTheme() || osTheme(), false);
if (colorSchemeMq) {
  const onOsChange = () => { if (!readSavedTheme()) applyTheme(osTheme(), false); };
  if (colorSchemeMq.addEventListener) colorSchemeMq.addEventListener('change', onOsChange);
  else if (colorSchemeMq.addListener) colorSchemeMq.addListener(onOsChange);
}
themeToggle?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

/* ------------------------------ π background ----------------------------- */
const piCanvas = document.getElementById('pi-canvas');
if (piCanvas) {
  initPiField({
    canvas: piCanvas,
    shapesBaseUrl: `${BASE}assets/shapes`,
    logosBaseUrl: `${BASE}assets`,
    // Sculptural footprint sized to peek into the open atmospheric margins of the reading grid
    coverageW: 1.45,
    coverageH: 1.2,
  });
}

/* ------------------------------ mobile sidebar --------------------------- */
function setSidebar(open) {
  document.body.classList.toggle('sidebar-open', open);
  menuToggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
}
menuToggle?.addEventListener('click', () => setSidebar(!document.body.classList.contains('sidebar-open')));
drawerClose?.addEventListener('click', () => setSidebar(false));
backdrop?.addEventListener('click', () => setSidebar(false));
if (window.matchMedia('(max-width: 900px)').matches) {
  sidebar?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setSidebar(false)));
}

/* ------------------- sidebar collapse state & active nav ------------------ */
// Collapsed/expanded state is owned by the user and persisted in localStorage.
// Navigating to another article only reveals the active item's ancestors when
// the user has not explicitly collapsed them; unrelated sections never change.
let navState = {};
try { navState = JSON.parse(localStorage.getItem(NAV_STATE_KEY) || '{}'); } catch (_) { navState = {}; }
const navGroups = Array.from(document.querySelectorAll('.sidebar-nav .nav-group'));
navGroups.forEach((g, i) => {
  if (!g.dataset.navId) {
    const label = g.querySelector(':scope > summary')?.textContent?.trim() || `group-${i}`;
    g.dataset.navId = label.toLowerCase().replace(/\s+/g, '-');
  }
});
const setGroupOpen = (g, open) => {
  g.dataset.restoring = 'true';
  g.open = open;
  delete g.dataset.restoring;
};
// Restore explicit user choices; default stays expanded (server-rendered `open`)
for (const g of navGroups) {
  if (navState[g.dataset.navId] === false) setGroupOpen(g, false);
  else if (navState[g.dataset.navId] === true) setGroupOpen(g, true);
}
for (const g of navGroups) {
  g.addEventListener('toggle', () => {
    if (g.dataset.restoring) return;
    navState[g.dataset.navId] = g.open;
    try { localStorage.setItem(NAV_STATE_KEY, JSON.stringify(navState)); } catch (_) {}
  });
}
const normalizePath = (p) => p.replace(/\/index\.html$/, '/').replace(/\/+/g, '/');
const currentPath = normalizePath(location.pathname);
const navLinks = Array.from(document.querySelectorAll('.sidebar-nav .nav-link'));
for (const a of navLinks) {
  const target = normalizePath(new URL(a.getAttribute('href'), location.href).pathname);
  if (target === currentPath || (currentPath.endsWith('/') && target === '/')) {
    a.classList.add('active');
    a.setAttribute('aria-current', 'page');
    let el = a.parentElement;
    while (el && el !== sidebar) {
      if (el.tagName === 'DETAILS' && navState[el.dataset.navId] !== false) setGroupOpen(el, true);
      el = el.parentElement;
    }
  }
}

/* ----------------------------- scroll progress --------------------------- */
const progress = document.getElementById('scroll-progress');
const updateProgress = () => {
  if (!progress) return;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

/* ----------------------------- active TOC -------------------------------- */
const tocLinks = Array.from(document.querySelectorAll('.page-toc a, .toc-inline a'));
const tocTargets = tocLinks
  .map((a) => ({ a, el: document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))) }))
  .filter((x) => x.el);
if (tocTargets.length) {
  let ticking = false;
  const updateActiveToc = () => {
    ticking = false;
    const threshold = 140;
    let activeId = tocTargets[0].el.id;
    for (const { el } of tocTargets) {
      if (el.getBoundingClientRect().top <= threshold) activeId = el.id;
      else break;
    }
    for (const { a, el } of tocTargets) {
      const active = el.id === activeId;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  };
  const scheduleToc = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActiveToc);
    }
  };
  window.addEventListener('scroll', scheduleToc, { passive: true });
  window.addEventListener('resize', scheduleToc, { passive: true });
  updateActiveToc();
}

/* ------------------------------- lightbox -------------------------------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.addEventListener('click', (e) => {
  const img = e.target.closest('.prose img');
  if (img && lightbox && lightboxImg) {
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
  }
});
const closeLightbox = () => {
  if (lightbox) lightbox.hidden = true;
  document.body.classList.remove('lightbox-open');
};
document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

/* --------------------------- copy code buttons --------------------------- */
for (const pre of document.querySelectorAll('.prose pre:not(.mermaid)')) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-code';
  btn.textContent = 'Copy';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code')?.innerText || pre.innerText);
      btn.textContent = 'Copied ✓';
      setTimeout(() => (btn.textContent = 'Copy'), 1400);
    } catch (_) {}
  });
  pre.appendChild(btn);
}

/* -------------------------------- search --------------------------------- */
let indexPromise = null;
const loadIndex = () => (indexPromise ||= fetch(`${BASE}search-index.json`).then((r) => r.json()));
let selected = 0;
let currentMatches = [];

function renderResults(query) {
  if (!searchResults) return;
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = '<div class="search-empty">Type to search across all articles</div>';
    currentMatches = [];
    return;
  }
  const terms = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of window.__searchIndex || []) {
    const title = item.title.toLowerCase();
    const text = item.text.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += 10;
      if (text.includes(t)) score += 1;
    }
    if (score) scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  currentMatches = scored.slice(0, 25).map((s) => s.item);
  selected = 0;
  searchResults.innerHTML = currentMatches.length
    ? currentMatches
        .map((m, i) => {
          const at = m.text.toLowerCase().indexOf(terms[0]);
          const snippet = at >= 0
            ? `${at > 40 ? '…' : ''}${m.text.slice(Math.max(0, at - 40), at + 140)}${at + 140 < m.text.length ? '…' : ''}`
            : m.text.slice(0, 160);
          return `<a class="search-hit${i === 0 ? ' selected' : ''}" href="${BASE}${m.url}"><div class="search-hit-title">${m.title.replace(/</g, '&lt;')}</div><div class="search-hit-snippet">${snippet.replace(/</g, '&lt;')}</div></a>`;
        })
        .join('')
    : '<div class="search-empty">No results found.</div>';
}

async function openSearch() {
  if (!searchModal) return;
  searchModal.hidden = false;
  setSidebar(false);
  if (!window.__searchIndex) {
    searchResults.innerHTML = '<div class="search-empty">Loading index…</div>';
    window.__searchIndex = await loadIndex();
  }
  renderResults(searchInput?.value || '');
  searchInput?.focus();
}
function closeSearch() { if (searchModal) searchModal.hidden = true; }

document.querySelectorAll('.js-search-trigger').forEach((btn) => btn.addEventListener('click', openSearch));
document.getElementById('search-close')?.addEventListener('click', closeSearch);
searchModal?.addEventListener('click', (e) => { if (e.target === searchModal) closeSearch(); });
searchInput?.addEventListener('input', () => renderResults(searchInput.value));
searchModal?.addEventListener('keydown', (e) => {
  const hits = Array.from(searchResults?.querySelectorAll('.search-hit') || []);
  if (e.key === 'ArrowDown' && hits.length) {
    e.preventDefault();
    selected = (selected + 1) % hits.length;
    hits.forEach((h, i) => h.classList.toggle('selected', i === selected));
    hits[selected].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp' && hits.length) {
    e.preventDefault();
    selected = (selected - 1 + hits.length) % hits.length;
    hits.forEach((h, i) => h.classList.toggle('selected', i === selected));
    hits[selected].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && currentMatches[selected]) {
    location.href = `${BASE}${currentMatches[selected].url}`;
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') { closeSearch(); closeLightbox(); setSidebar(false); }
});

/* ------------------------------ D3 support ------------------------------- */
// Expose D3 + theme-aware ColorPalettes for interactive HTML embeds (HtmlEmbed pattern).
import('d3').then((d3) => {
  window.d3 = d3;
  window.ColorPalettes = {
    getPrimary: () => getComputedStyle(root).getPropertyValue('--k-accent').trim() || '#1d6f96',
    getColors: (kind = 'categorical', n = 6) => {
      const primary = window.ColorPalettes.getPrimary();
      if (kind === 'categorical') return d3.schemeTableau10.slice(0, n);
      const base = d3.color(primary) || d3.rgb('#1d6f96');
      const seq = d3.range(n).map((i) => d3.interpolateRgb('#e2eff7', base.formatHex())(n > 1 ? i / (n - 1) : 0.5));
      return kind === 'diverging' ? [...seq.slice(0, Math.ceil(n / 2)).reverse(), ...seq.slice(Math.ceil(n / 2))] : seq;
    },
    refresh: () => window.dispatchEvent(new Event('sciencurious:theme')),
  };
  window.dispatchEvent(new Event('sciencurious:d3-ready'));
});

/* --------------------------- interactive embeds -------------------------- */
async function mountEmbeds() {
  for (const el of document.querySelectorAll('.interactive-embed[data-src]')) {
    if (el.dataset.loaded === 'true') continue;
    el.dataset.loaded = 'true';
    const src = el.getAttribute('data-src');
    try {
      const html = await fetch(src).then((r) => r.text());
      el.innerHTML = html;
      for (const s of el.querySelectorAll('script')) {
        const script = document.createElement('script');
        if (s.src) script.src = s.src;
        else script.textContent = s.textContent;
        s.replaceWith(script);
      }
      el.setAttribute('data-theme', root.dataset.theme);
    } catch (err) {
      el.innerHTML = `<em>Could not load embed ${src}: ${err.message}</em>`;
    }
  }
}
mountEmbeds();
window.addEventListener('sciencurious:theme', () => {
  for (const el of document.querySelectorAll('.interactive-embed[data-src]')) el.setAttribute('data-theme', root.dataset.theme);
});

/* ------------------------------- Mermaid --------------------------------- */
let mermaidPromise = null;
async function renderMermaid() {
  const diagrams = Array.from(document.querySelectorAll('pre.mermaid'));
  if (!diagrams.length) return;
  try {
    mermaidPromise ||= import('mermaid').then(({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        theme: root.dataset.theme === 'dark' ? 'dark' : 'default',
        themeVariables: { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '15px' },
      });
      return mermaid;
    });
    const mermaid = await mermaidPromise;
    // Mermaid.run reads element.innerHTML (which HTML-escapes `>` to `&gt;`,
    // breaking arrows). Use mermaid.render with the decoded textContent instead.
    for (const [i, el] of diagrams.entries()) {
      if (!el.dataset.source) el.dataset.source = el.textContent.trim();
      delete el.dataset.processed;
      const { svg } = await mermaid.render(`sc-mermaid-${i}-${Date.now()}`, el.dataset.source);
      el.innerHTML = svg;
      el.dataset.rendered = 'true';
    }
  } catch (err) {
    console.error('Mermaid render failed:', err);
  }
}
renderMermaid();
window.addEventListener('sciencurious:theme', () => renderMermaid());
