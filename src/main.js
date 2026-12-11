import { SITE_CONFIG } from './config.js';

const PROJECTS = [
  {
    id: 'vehicare',
    repo: 'andweigo/VehiCare',
    mediaUrl: '',
    index: '01',
    title: 'VehiCare',
    category: 'apps',
    categoryLabel: 'Apps & UI',
    role: 'Lead Full-Stack, Mobile & AI Developer',
    year: '2025–2026',
    status: 'Deployed · Android APK & Render Cloud API',
    tagline: 'Intelligent multi-vehicle diagnostics & repair assistant powered by Gemini AI.',
    stack: 'React Native · Laravel · MySQL · Gemini API · Firebase · OpenStreetMap',
    palette: ['#111114', '#F5501C', '#FF6B42', '#E4E4E7'],
    mascot: 'Rev — Pit-Crew Mechanic Fox (5 animated poses)',
    liveUrl: 'https://vehicare-website.onrender.com/',
    links: [
      { label: 'Live Site', url: 'https://vehicare-website.onrender.com/' },
      { label: 'GitHub Repo', url: 'https://github.com/andweigo/VehiCare' }
    ],
    problem: 'Drivers and riders often miss early maintenance warning signs or struggle to interpret mechanical symptoms before a breakdown.',
    outcome: 'Shipped a deployed Android APK and web platform combining Gemini AI diagnostics, service logging, and a live vehicle health dial.',
    summary: 'Capstone multi-vehicle diagnostics and repair assistance system supporting cars, motorcycles, and bicycles. Integrates Google Gemini AI for multimodal troubleshooting (text, photo, audio, video), preventive maintenance, estimated repair costs, and nearby shop discovery.',
    highlights: [
      'Deployed Android APK backed by Laravel REST API and Render Cloud AI microservice',
      'Open hairline dark-mode UI with floating radial odometer health dial and pill dock',
      'Custom 2D soft-shaded vector mascot Rev with 5 interactive states'
    ]
  },
  {
    id: 'tracely',
    repo: 'andweigo/tracely',
    mediaUrl: '',
    index: '02',
    title: 'Tracely',
    category: 'apps',
    categoryLabel: 'Apps & UI',
    role: 'Lead Full-Stack & Mobile Developer',
    year: '2026',
    status: 'Live on Railway · Web, Admin & Android APK',
    tagline: 'QR-powered document tracking and routing platform across web, admin, and mobile.',
    stack: 'Laravel 13 · React 19 · React Native · Blade · Railway · QR Vision',
    palette: ['#0F172A', '#38BDF8', '#10B981', '#F8FAFC'],
    mascot: 'Minimal QR Routing Telemetry System',
    liveUrl: 'https://tracely-site.up.railway.app/',
    links: [
      { label: 'Live Site', url: 'https://tracely-site.up.railway.app/' },
      { label: 'GitHub', url: 'https://github.com/andweigo/tracely' }
    ],
    problem: 'Manual paper routing slips across multi-department organizations make it hard to locate active documents, verify handoffs, and catch overdue SLAs.',
    outcome: 'Deployed a unified Laravel 13, React 19, and Android QR scanning system on Railway with live routing history and SLA alerts.',
    summary: 'Independent, organization-ready QR document tracking and routing platform. Connects a Laravel 13 API and Blade Admin Portal with a React 19 web client and React Native mobile scanner for real-time handoff logs and multi-office audit trails.',
    highlights: [
      'Unified Laravel 13 backend serving Blade admin, React 19 web app, and Android APK',
      'Instant QR code scan-to-route tracking with live status history',
      'Production deployment hosted on Railway'
    ]
  },
  {
    id: 'examiq',
    repo: 'andweigo/examiq',
    mediaUrl: '',
    index: '03',
    title: 'ExamIQ',
    category: 'apps',
    categoryLabel: 'Apps & UI',
    role: 'Solo Creator — Mobile Developer & UI/UX Designer',
    year: '2026',
    status: 'v1.0 Released · Offline React Native APK',
    tagline: 'Offline-first OMR exam builder & on-device bubble scanner for teachers.',
    stack: 'React Native · SQLite · OpenCV OMR · Minimal Flat UI',
    palette: ['#F5F5F2', '#111111', '#C8FF00', '#6D28D9'],
    mascot: 'Purple 3D Owl (5 classroom action poses)',
    liveUrl: 'https://examiq-z8hv.onrender.com/',
    links: [
      { label: 'Live Site', url: 'https://examiq-z8hv.onrender.com/' },
      { label: 'GitHub Repo', url: 'https://github.com/andweigo/examiq' },
      { label: 'v1.0 Releases', url: 'https://github.com/andweigo/examiq/releases' }
    ],
    problem: 'Teachers in low- or zero-connectivity classrooms spend hours manually grading paper bubble sheets without reliable internet.',
    outcome: 'Released v1.0 offline-first React Native APK with on-device OpenCV OMR scanning, printable paper templates, and local SQLite backups.',
    summary: 'Released offline-first mobile app engineered for zero-connectivity classrooms. Combines local SQLite .db backup and restore, A–D answer key builders, and on-device OpenCV perspective-aligned OMR bubble scanning.',
    highlights: [
      'Warm #F5F5F2 minimalist flat UI with solid #111111 pill CTAs and Acid Lime accents',
      'On-device OpenCV perspective alignment and instant bubble-sheet grading',
      'Local teacher onboarding with optional 4-digit Device PIN and .db backups'
    ]
  },
  {
    id: 'after-midnight',
    repo: '',
    mediaUrl: '',
    index: '04',
    title: 'After Midnight: The Rules',
    category: 'games',
    categoryLabel: 'Games',
    role: 'Solo Game Developer, Character & UI Designer',
    year: '2026',
    status: 'Playable HTML5 Prototype · Sunny Mart v2',
    tagline: '2D Thai convenience-store night-shift horror prototype.',
    stack: 'HTML5 Canvas · Web Audio API · Indie-Comic 2D Sprites',
    palette: ['#09090D', '#EAB308', '#EF4444', '#94A3B8'],
    mascot: 'Cashier Metha + 16 normal/monster sprite pairs',
    links: [],
    problem: 'Exploring how tense rule-based horror pacing can stay readable and tactile on a one-handed vertical mobile screen.',
    outcome: 'Built a playable HTML5 Canvas cashier-POV prototype with 16 normal/monster sprite pairs, dynamic heartbeat audio, and 3 game modes.',
    summary: 'Eye-level mobile cashier POV set in Sunny Mart. Survive a 7-Night Loan-Shark Debt Campaign by following supernatural store rules using floating Glasses and Look Down toggles, CCTV Bestiary, and secret radio frequencies.',
    highlights: [
      'Uncluttered floating HUD with CCTV corner brackets and stained yellow Rules Notebook',
      'Dynamic heartbeat pulse linked directly to the shivering cashier portrait',
      'Story Shift, Endless Night, and Hardcore No-Hints modes'
    ]
  },
  {
    id: 'ihaw-ihaw',
    repo: '',
    mediaUrl: '',
    index: '05',
    title: 'KantoGrill',
    category: 'games',
    categoryLabel: 'Games',
    role: 'Game Designer, Pixel/UI Artist & Frontend Dev',
    year: '2026',
    status: 'Playable HTML5 Prototype · 2D & 3D Shift',
    tagline: 'Filipino street-food charcoal grilling & exact-change rush game.',
    stack: 'HTML5 Canvas · Three.js 3D · Pixel Art · LiveOps',
    palette: ['#291810', '#F59E0B', '#EA580C', '#FEF3C7'],
    mascot: 'Stylized 3D street vendor emblem with bamboo pamaypay',
    links: [],
    problem: 'Capturing the fast rhythm of a Filipino street-food ihaw-ihaw stall—grilling, fanning embers, and exact sukli math—in a cozy offline loop.',
    outcome: 'Built a 5-screen pixel-art Canvas loop alongside a Three.js 3D grilling shift prototype with full stall upgrades.',
    summary: 'A 16:9 illustrated counter-view grilling game serving isaw, pork BBQ, kwek-kwek, and fishballs with fast sukli math—paired with a 3D first-person KantoGrill vendor prototype.',
    highlights: [
      'Five unified Canvas screens including Stall Shop, Daily Ranks, and Admin LiveOps',
      'Warm cream, wood-gold, and glowing ember counter art avoiding SaaS boxes',
      '3D Three.js prototype with pamaypay fanning and suka/sarsa dipping'
    ]
  },
  {
    id: 'boboiboy-motion',
    repo: '',
    mediaUrl: '',
    index: '06',
    title: 'BoBoiBoy "What If" Series',
    category: 'motion',
    categoryLabel: 'Motion',
    role: 'Creator, Animator, Storyboarder & Editor',
    year: '2026',
    status: 'Completed 5-Part Animation Series',
    tagline: 'Code-driven animated stickman storytelling studio.',
    stack: 'Remotion · React · SVG · HTML Canvas · CapCut',
    palette: ['#18181B', '#FACC15', '#EA580C', '#78350F'],
    mascot: 'Thick-outline stickman rigs with golden rim-light arcs',
    links: [],
    problem: 'Traditional frame-by-frame animation is slow for a solo creator shipping multi-part storytelling episodes.',
    outcome: 'Engineered a reusable Remotion + React SVG/Canvas rig pipeline and completed a full 5-part series with synced voiceover and captions.',
    summary: 'Completed 5-part animated "What If" series built with code-driven SVG/Canvas rigs, synchronized voiceover, subtitles, warm textured backdrops, and golden rim-light storytelling.',
    highlights: [
      'Signature golden rim-light arcs and long angled cast shadows',
      'Full aspect-ratio storytelling with subtle weigo watermark',
      'Reusable programmatic animation pipeline for rapid episode production'
    ]
  }
];

const ARROW_UP_RIGHT_SM = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="w-4 h-4 text-zinc-500"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`;
const ARROW_UP_RIGHT_MD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="w-5 h-5 text-zinc-500 group-hover:text-current transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`;

let activeFilter = 'all';
let reelPulse = 0;
let bgConfig = { speed: 1.0, particleCount: 24 };

// ---------- THEME ----------
function applyTheme(isDark) {
  const html = document.documentElement;
  const metaTheme = document.getElementById('metaThemeColor');
  if (isDark) {
    html.classList.add('dark');
    if (metaTheme) metaTheme.setAttribute('content', '#08080A');
  } else {
    html.classList.remove('dark');
    if (metaTheme) metaTheme.setAttribute('content', '#F5F5F2');
  }
  try { localStorage.setItem('weigo_theme', isDark ? 'dark' : 'light'); } catch (_) {}
}

// ---------- TOAST & COPY ----------
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('opacity-0', 'translate-y-2');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-2');
    el.classList.remove('opacity-100', 'translate-y-0');
  }, 2300);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(label); } catch (_) { showToast(text); }
  document.body.removeChild(ta);
}

// ---------- UNIFIED ACCESSIBLE DIALOG / OVERLAY MANAGER ----------
const OVERLAY_IDS = ['overlayMenu', 'projectModal', 'briefModal', 'cvModal'];
const overlayTriggers = new Map();

function getTopOpenOverlay() {
  for (let i = OVERLAY_IDS.length - 1; i >= 0; i--) {
    const el = document.getElementById(OVERLAY_IDS[i]);
    if (el && el.classList.contains('is-open')) return el;
  }
  return null;
}

function syncBodyScrollLock() {
  const anyOpen = OVERLAY_IDS.some(id => {
    const el = document.getElementById(id);
    return el && el.classList.contains('is-open');
  });
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

function getFocusableElements(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(el => !el.classList.contains('hidden') && el.offsetParent !== null);
}

function openOverlay(id, triggerEl = document.activeElement) {
  const el = document.getElementById(id);
  if (!el) return;
  if (triggerEl && triggerEl !== document.body && !el.contains(triggerEl)) {
    overlayTriggers.set(id, triggerEl);
  }
  el.inert = false;
  el.setAttribute('aria-hidden', 'false');
  el.classList.add('is-open');
  if (id === 'overlayMenu') {
    const menuBtn = document.getElementById('menuOpenBtn');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }
  syncBodyScrollLock();

  requestAnimationFrame(() => {
    const focusables = getFocusableElements(el);
    const preferred = id === 'briefModal'
      ? (document.getElementById('briefName') || focusables[0])
      : focusables[0];
    if (preferred && typeof preferred.focus === 'function') {
      preferred.focus({ preventScroll: true });
    }
  });
}

function closeModal(id, { restoreFocus = true } = {}) {
  const el = document.getElementById(id);
  if (!el || !el.classList.contains('is-open')) return;
  el.classList.remove('is-open');
  el.inert = true;
  el.setAttribute('aria-hidden', 'true');

  if (id === 'overlayMenu') {
    const menuBtn = document.getElementById('menuOpenBtn');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (id === 'projectModal') {
    activeModalProjectId = null;
    modalCtx = null;
    modalCanvasEl = null;
  }
  syncBodyScrollLock();

  const trigger = overlayTriggers.get(id);
  overlayTriggers.delete(id);
  if (restoreFocus && !getTopOpenOverlay() && trigger && typeof trigger.focus === 'function') {
    trigger.focus({ preventScroll: true });
  }
}

// Focus trap inside active modal
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const activeOverlay = getTopOpenOverlay();
  if (!activeOverlay) return;
  const focusables = getFocusableElements(activeOverlay);
  if (!focusables.length) {
    e.preventDefault();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first || !activeOverlay.contains(document.activeElement)) {
      e.preventDefault();
      last.focus();
    }
  } else if (document.activeElement === last || !activeOverlay.contains(document.activeElement)) {
    e.preventDefault();
    first.focus();
  }
});

// ---------- REACT BITS: DECRYPTED TEXT ON HOVER ----------
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/';
function bindDecryptHover() {
  document.querySelectorAll('.decrypt-hover').forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = '1';
    el.addEventListener('mouseenter', () => {
      const target = el.dataset.text || el.textContent;
      let iter = 0;
      clearInterval(el._decTimer);
      el._decTimer = setInterval(() => {
        el.textContent = target.split('').map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < iter) return target[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join('');
        iter += 0.6;
        if (iter >= target.length) {
          clearInterval(el._decTimer);
          el.textContent = target;
        }
      }, 24);
    });
  });
}

// ---------- REACT BITS: MAGNET + SPECULAR CURSOR ----------
function bindMagnetButtons() {
  document.querySelectorAll('.magnet-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
      btn.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      btn.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// ---------- REACT BITS: POOLED CLICK SPARK (ZERO DOM CHURN) ----------
const SPARK_COUNT = 6;
const SPARK_POOL_SIZE = 24;
const sparkPool = [];
let sparkPoolCursor = 0;

function getSparkEl() {
  if (sparkPool.length < SPARK_POOL_SIZE) {
    const s = document.createElement('span');
    s.className = 'click-spark';
    s.setAttribute('aria-hidden', 'true');
    document.body.appendChild(s);
    sparkPool.push(s);
    return s;
  }
  const el = sparkPool[sparkPoolCursor];
  sparkPoolCursor = (sparkPoolCursor + 1) % SPARK_POOL_SIZE;
  return el;
}

document.addEventListener('click', (e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Ignore synthesized keyboard clicks at (0, 0)
  if (e.clientX === 0 && e.clientY === 0) return;
  for (let i = 0; i < SPARK_COUNT; i++) {
    const s = getSparkEl();
    s.classList.remove('is-firing');
    s.style.left = e.clientX + 'px';
    s.style.top = e.clientY + 'px';
    s.style.setProperty('--ang', ((360 / SPARK_COUNT) * i + Math.random() * 18) + 'deg');
    // Force reflow on reused node so animation restarts cleanly
    void s.offsetWidth;
    s.classList.add('is-firing');
  }
});

// ---------- FRAMELESS EDITORIAL PROJECT LIST ----------
function renderProjects() {
  const list = document.getElementById('projectList');
  if (!list) return;
  const items = activeFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === activeFilter);
  list.innerHTML = items.map((p, idx) => `
    <article data-project="${p.id}" role="button" tabindex="0" aria-label="View case study: ${p.title}" style="animation-delay:${idx * 45}ms" class="flowing-row row-morph group cursor-pointer py-6 sm:py-9 md:py-10 flex flex-col md:flex-row md:items-baseline justify-between gap-2.5 md:gap-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500/60 rounded-sm">
      <div class="flex items-center justify-between md:hidden mb-0.5">
        <span class="font-mono text-[11px] uppercase tracking-widest text-zinc-500">${p.index} · ${p.categoryLabel}</span>
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" data-live-link="true" class="relative z-10 font-mono text-[11px] underline underline-offset-4 text-current hover:opacity-75">Visit Site ↗</a>` : ARROW_UP_RIGHT_SM}
      </div>
      <div class="flex items-baseline gap-0 md:gap-8">
        <span class="hidden md:inline font-mono text-xs text-zinc-500 shrink-0">${p.index}</span>
        <div>
          <h3 class="font-display text-[1.45rem] sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-tight group-hover:text-current transition-colors">
            ${p.title}
          </h3>
          <p class="text-[13.5px] sm:text-base text-zinc-400 font-light mt-1.5 sm:mt-2 max-w-xl leading-relaxed">
            ${p.tagline}
          </p>
        </div>
      </div>
      <div class="work-preview-reveal md:hidden">
        <div class="work-preview-inner">
          <div class="work-preview-stage w-full aspect-[16/10] rounded-xl overflow-hidden border border-zinc-800/70 bg-zinc-950">
            <canvas class="mobile-proj-canvas w-full h-full block" data-proj="${p.id}"></canvas>
          </div>
        </div>
      </div>
      <div class="hidden md:flex items-center justify-end gap-6 shrink-0">
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" data-live-link="true" class="relative z-10 font-mono text-xs uppercase tracking-widest underline underline-offset-4 text-current hover:opacity-70 transition-opacity">Visit Site ↗</a>` : ''}
        <span class="font-mono text-xs uppercase tracking-widest text-zinc-500">${p.categoryLabel}</span>
        ${ARROW_UP_RIGHT_MD}
      </div>
    </article>
  `).join('');

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  list.querySelectorAll('article').forEach(row => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openProjectModal(row.dataset.project, row);
    });
    row.addEventListener('keydown', (e) => {
      if (e.target.closest('a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(row.dataset.project, row);
      }
    });
    if (canHover) {
      row.addEventListener('mouseenter', (e) => {
        clearTimeout(hoverHideTimer);
        const hp = document.getElementById('hoverPreview');
        const wasActive = hp && hp.classList.contains('is-active');
        hoverProjectId = row.dataset.project;
        lastHoverProjectId = hoverProjectId;
        if (!wasActive) {
          const target = getHoverTarget(e.clientX, e.clientY);
          hoverX = target.x;
          hoverY = target.y;
          hoverVX = 0;
          if (hp) hp.style.transform = `translate3d(${hoverX.toFixed(1)}px, ${hoverY.toFixed(1)}px, 0)`;
        }
        if (hp) hp.classList.add('is-active');
      });
      row.addEventListener('mouseleave', () => {
        clearTimeout(hoverHideTimer);
        hoverHideTimer = setTimeout(() => {
          hoverProjectId = null;
          const hp = document.getElementById('hoverPreview');
          if (hp) hp.classList.remove('is-active');
        }, 65);
      });
    }
  });

  list.querySelectorAll('a[data-live-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.self !== window.top) {
        e.preventDefault();
        let opened = null;
        try {
          opened = window.open(link.href, '_blank', 'noopener,noreferrer');
        } catch (_) {}
        if (!opened) {
          copyText(link.href, 'Preview blocked new tab — URL copied');
        }
      }
    });
  });

  setupWorkPreviewReveals();
}

let workPreviewObserver = null;
let cachedMobileCanvases = [];
let lastScrollActivityTs = 0;
let lastMobileCanvasDrawTs = 0;
window.addEventListener('scroll', () => { lastScrollActivityTs = performance.now(); }, { passive: true });

function setupWorkPreviewReveals() {
  if (workPreviewObserver) {
    workPreviewObserver.disconnect();
    workPreviewObserver = null;
  }
  cachedMobileCanvases = Array.from(document.querySelectorAll('.work-preview-reveal .mobile-proj-canvas'));

  const rows = Array.from(document.querySelectorAll('#projectList article[data-project]'));
  if (!rows.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    rows.forEach(r => {
      const pv = r.querySelector('.work-preview-reveal');
      if (pv) pv.classList.add('is-revealed');
    });
    return;
  }

  workPreviewObserver = new IntersectionObserver((entries) => {
    let batchIdx = 0;
    entries.forEach(entry => {
      const pv = entry.target.querySelector('.work-preview-reveal');
      if (!pv) return;
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        const stage = pv.querySelector('.work-preview-stage');
        if (stage) {
          const delay = Math.min(batchIdx, 2) * 50;
          stage.style.transitionDelay = delay ? delay + 'ms' : '';
        }
        pv.classList.add('is-revealed');
        batchIdx++;
        workPreviewObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04, rootMargin: '60px 0px -8% 0px' });

  rows.forEach(r => workPreviewObserver.observe(r));
}

let activeModalProjectId = null;
let modalCtx = null;
let modalCanvasEl = null;

function openProjectModal(id, triggerEl) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  ensurePreviewImagesLoaded();
  activeModalProjectId = p.id;
  const gh = githubStats[p.repo];
  const ghMeta = gh ? ` · ★ ${gh.stars}${gh.lang ? ' · ' + gh.lang : ''}` : '';
  document.getElementById('modalIndex').textContent = `${p.index} · ${p.year} · ${p.status.toUpperCase()}${ghMeta}`;
  document.getElementById('modalTitle').textContent = p.title;
  const linksHtml = p.links && p.links.length
    ? p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="font-mono text-xs underline underline-offset-4 text-zinc-200 hover:opacity-75">${l.label} ↗</a>`).join('')
    : `<button type="button" data-request-demo="${p.title.replace(/"/g, '&quot;')}" class="font-mono text-xs underline underline-offset-4 text-zinc-300 hover:text-white transition-colors">Request Demo ↗</button><span class="font-mono text-[11px] text-zinc-500">Prototype · Private build</span>`;

  const mediaHtml = p.mediaUrl
    ? (/\.(mp4|webm)$/i.test(p.mediaUrl)
        ? `<video src="${p.mediaUrl}" autoplay muted loop playsinline class="w-full aspect-[16/10] object-cover rounded-xl border border-zinc-800/80"></video>`
        : `<img src="${p.mediaUrl}" alt="${p.title} preview" class="w-full aspect-[16/10] object-cover rounded-xl border border-zinc-800/80" />`)
    : `<div>
         <div class="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-2.5">
           <span>Live System Preview</span>
           <span>${p.categoryLabel}</span>
         </div>
         <div class="relative aspect-[16/10] rounded-xl overflow-hidden border border-zinc-800/80 bg-obsidian">
           <canvas id="modalPreviewCanvas" class="w-full h-full block"></canvas>
         </div>
       </div>`;

  document.getElementById('modalBody').innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <div class="lg:col-span-5 space-y-6">
        ${mediaHtml}
        <div class="grid grid-cols-2 lg:grid-cols-1 gap-5 pt-5 border-t border-zinc-800/70">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-2.5">Palette</p>
            <div class="flex items-center gap-2.5">
              ${p.palette.map(c => `<span class="w-5 h-5 rounded-full border border-zinc-700" style="background:${c}" title="${c}"></span>`).join('')}
            </div>
          </div>
          <div>
            <p class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-2">Visual Identity</p>
            <p class="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">${p.mascot}</p>
          </div>
        </div>
        <div class="pt-4 border-t border-zinc-800/70">
          <p class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-2">Tech Stack</p>
          <p class="font-mono text-[11px] text-zinc-400 leading-relaxed">${p.stack}</p>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-6">
        <div>
          <p class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-2">Role</p>
          <p class="font-mono text-xs sm:text-sm text-zinc-200">${p.role}</p>
        </div>
        <p class="text-zinc-300 leading-relaxed font-light text-sm sm:text-base">${p.summary}</p>
        ${(p.problem || p.outcome) ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-zinc-800/70">
          ${p.problem ? `<div><p class="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5">Challenge</p><p class="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">${p.problem}</p></div>` : ''}
          ${p.outcome ? `<div><p class="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5">What Shipped</p><p class="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">${p.outcome}</p></div>` : ''}
        </div>` : ''}
        <div class="pt-2">
          <p class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-3">Highlights</p>
          <ul class="space-y-3 text-sm text-zinc-300 font-light leading-relaxed">
            ${p.highlights.map(h => `<li class="flex items-start gap-3"><span class="w-1.5 h-1.5 rounded-full accent-bg mt-2 shrink-0"></span><span>${h}</span></li>`).join('')}
          </ul>
        </div>
        <div class="pt-6 flex flex-wrap items-center gap-6 border-t border-zinc-800/70">
          ${linksHtml}
        </div>
      </div>
    </div>
  `;

  const priorTrigger = triggerEl || document.activeElement;
  openOverlay('projectModal', priorTrigger);

  const reqBtn = document.querySelector('#modalBody [data-request-demo]');
  if (reqBtn) {
    reqBtn.addEventListener('click', () => {
      const title = reqBtn.getAttribute('data-request-demo');
      closeModal('projectModal', { restoreFocus: false });
      openOverlay('briefModal', priorTrigger);
      const msg = document.getElementById('briefMsg');
      if (msg && !msg.value.trim()) {
        msg.value = `Hi Andrei, I'd love to see a demo of ${title}.`;
      }
    });
  }

  const mc = document.getElementById('modalPreviewCanvas');
  modalCanvasEl = mc || null;
  modalCtx = mc ? mc.getContext('2d') : null;
}

// ---------- STATIC PREVIEW SCREENSHOTS (LAZY HYDRATED) ----------
const PREVIEW_IMGS = {
  vehicare: new Image(),
  tracely: new Image(),
  examiq: new Image(),
  'ihaw-ihaw': new Image()
};
let previewImgsLoaded = false;

function ensurePreviewImagesLoaded() {
  if (previewImgsLoaded) return;
  previewImgsLoaded = true;
  const markRepaint = () => {
    for (let i = 0; i < cachedMobileCanvases.length; i++) {
      cachedMobileCanvases[i]._paintedOnce = false;
    }
  };
  PREVIEW_IMGS.vehicare.onload = markRepaint;
  PREVIEW_IMGS.tracely.onload = markRepaint;
  PREVIEW_IMGS.examiq.onload = markRepaint;
  PREVIEW_IMGS['ihaw-ihaw'].onload = markRepaint;

  PREVIEW_IMGS.vehicare.src = './images/preview-vehicare.webp';
  PREVIEW_IMGS.tracely.src = './images/preview-tracely.webp';
  PREVIEW_IMGS.examiq.src = './images/preview-examiq.webp';
  PREVIEW_IMGS['ihaw-ihaw'].src = './images/preview-kantogrill.webp';
}

function rrPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawPhoneScreenshot(ctx, img, w, h, sec, s, opts) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, opts.bg0);
  bg.addColorStop(1, opts.bg1);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10 * s, w * 0.5, h * 0.5, w * 0.46);
  rg.addColorStop(0, opts.glow);
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);

  if (!img || !img.complete || !img.naturalWidth) return null;

  const aspect = img.naturalWidth / img.naturalHeight;
  const dh = h * 0.91;
  const dw = dh * aspect;
  const floatY = Math.sin(sec * 1.5) * 2.2 * s;
  const dx = (w - dw) * 0.5;
  const dy = (h - dh) * 0.5 + floatY;
  const radius = Math.max(8, 13 * s);

  ctx.save();
  ctx.shadowColor = opts.shadow;
  ctx.shadowBlur = 24 * s;
  ctx.shadowOffsetY = 10 * s;
  rrPath(ctx, dx, dy, dw, dh, radius);
  ctx.fillStyle = opts.frameBg;
  ctx.fill();
  ctx.restore();

  ctx.save();
  rrPath(ctx, dx, dy, dw, dh, radius);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, dx, dy, dw, dh);
  if (opts.overlay) opts.overlay(ctx, dx, dy, dw, dh, sec, s);
  ctx.restore();

  rrPath(ctx, dx, dy, dw, dh, radius);
  ctx.strokeStyle = opts.rim;
  ctx.lineWidth = Math.max(1, 1.3 * s);
  ctx.stroke();

  return { dx, dy, dw, dh };
}

function drawProjectCanvas(rCtx, targetId, w, h, t) {
  rCtx.clearRect(0, 0, w, h);
  const sec = t * 0.001;
  const s = Math.min(w / 440, h / 275);

  if (targetId === 'vehicare') {
    drawPhoneScreenshot(rCtx, PREVIEW_IMGS.vehicare, w, h, sec, s, {
      bg0: '#09090B',
      bg1: '#141010',
      glow: 'rgba(255, 90, 31, 0.18)',
      shadow: 'rgba(0, 0, 0, 0.65)',
      frameBg: '#09090B',
      rim: 'rgba(255, 255, 255, 0.14)',
      overlay: (ctx, dx, dy, dw, dh, secVal) => {
        const gx = dx + dw * 0.50;
        const gy = dy + dh * 0.405;
        const pulse = 0.08 + (Math.sin(secVal * 2.4) + 1) * 0.06;
        const g = ctx.createRadialGradient(gx, gy, dw * 0.12, gx, gy, dw * 0.34);
        g.addColorStop(0, `rgba(255, 90, 31, ${pulse.toFixed(3)})`);
        g.addColorStop(1, 'rgba(255, 90, 31, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(dx, dy + dh * 0.22, dw, dh * 0.38);
      }
    });

  } else if (targetId === 'tracely') {
    drawPhoneScreenshot(rCtx, PREVIEW_IMGS.tracely, w, h, sec, s, {
      bg0: '#0C1A36',
      bg1: '#142952',
      glow: 'rgba(245, 184, 46, 0.16)',
      shadow: 'rgba(6, 14, 32, 0.55)',
      frameBg: '#FFFFFF',
      rim: 'rgba(255, 255, 255, 0.22)',
      overlay: (ctx, dx, dy, dw, dh, secVal) => {
        const vx = dx + dw * 0.16;
        const vw = dw * 0.68;
        const topY = dy + dh * 0.405;
        const botY = dy + dh * 0.525;
        const ly = topY + ((Math.sin(secVal * 2.2) + 1) * 0.5) * (botY - topY);
        const lg = ctx.createLinearGradient(vx, ly - 8, vx, ly + 8);
        lg.addColorStop(0, 'rgba(245, 184, 46, 0)');
        lg.addColorStop(0.5, 'rgba(245, 184, 46, 0.32)');
        lg.addColorStop(1, 'rgba(245, 184, 46, 0)');
        ctx.fillStyle = lg;
        ctx.fillRect(vx, ly - 8, vw, 16);
        ctx.strokeStyle = 'rgba(245, 184, 46, 0.85)';
        ctx.lineWidth = Math.max(1, 1.4 * s);
        ctx.beginPath();
        ctx.moveTo(vx, ly);
        ctx.lineTo(vx + vw, ly);
        ctx.stroke();
      }
    });

  } else if (targetId === 'examiq') {
    drawPhoneScreenshot(rCtx, PREVIEW_IMGS.examiq, w, h, sec, s, {
      bg0: '#161614',
      bg1: '#1E1F1A',
      glow: 'rgba(196, 245, 44, 0.16)',
      shadow: 'rgba(0, 0, 0, 0.55)',
      frameBg: '#F5F5F0',
      rim: 'rgba(255, 255, 255, 0.22)',
      overlay: (ctx, dx, dy, dw, dh, secVal) => {
        const gx = dx + dw * 0.11;
        const gw = dw * 0.78;
        const topY = dy + dh * 0.555;
        const botY = dy + dh * 0.725;
        const prog = (secVal * 0.42) % 1.3;
        if (prog <= 1) {
          const ly = topY + prog * (botY - topY);
          const og = ctx.createLinearGradient(gx, ly - 7, gx, ly + 7);
          og.addColorStop(0, 'rgba(132, 204, 22, 0)');
          og.addColorStop(0.5, 'rgba(184, 242, 39, 0.34)');
          og.addColorStop(1, 'rgba(132, 204, 22, 0)');
          ctx.fillStyle = og;
          ctx.fillRect(gx, ly - 7, gw, 14);
          ctx.strokeStyle = 'rgba(101, 163, 13, 0.85)';
          ctx.lineWidth = Math.max(1, 1.3 * s);
          ctx.beginPath();
          ctx.moveTo(gx, ly);
          ctx.lineTo(gx + gw, ly);
          ctx.stroke();
        }
      }
    });

  } else if (targetId === 'after-midnight') {
    const cycle = sec % 5.5;
    const isAnomaly = cycle > 3.6 && cycle < 4.7;
    const glitchJitter = isAnomaly ? Math.sin(sec * 55) * 1.8 * s : 0;

    const bg = rCtx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, isAnomaly ? '#16070A' : '#080A10');
    bg.addColorStop(1, '#050508');
    rCtx.fillStyle = bg;
    rCtx.fillRect(0, 0, w, h);

    const rg = rCtx.createRadialGradient(w * 0.5, h * 0.5, 10 * s, w * 0.5, h * 0.5, w * 0.48);
    rg.addColorStop(0, isAnomaly ? 'rgba(220, 38, 38, 0.24)' : 'rgba(56, 189, 248, 0.14)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    rCtx.fillStyle = rg;
    rCtx.fillRect(0, 0, w, h);

    const fh = h * 0.91;
    const fw = fh * (9 / 16);
    const fx = (w - fw) * 0.5;
    const fy = (h - fh) * 0.5;
    const u = fw / 180;
    const rad = Math.max(8, 11 * s);

    rCtx.save();
    rCtx.shadowColor = 'rgba(0,0,0,0.72)';
    rCtx.shadowBlur = 24 * s;
    rCtx.shadowOffsetY = 8 * s;
    rrPath(rCtx, fx, fy, fw, fh, rad);
    rCtx.fillStyle = '#090C12';
    rCtx.fill();
    rCtx.restore();

    rCtx.save();
    rrPath(rCtx, fx, fy, fw, fh, rad);
    rCtx.clip();

    const storeGrad = rCtx.createLinearGradient(fx, fy, fx, fy + fh);
    storeGrad.addColorStop(0, isAnomaly ? '#1C0A0E' : '#0F1824');
    storeGrad.addColorStop(0.62, isAnomaly ? '#280D12' : '#162433');
    storeGrad.addColorStop(1, '#090A0E');
    rCtx.fillStyle = storeGrad;
    rCtx.fillRect(fx, fy, fw, fh);

    const doorX = fx + 44 * u, doorY = fy + 44 * u, doorW = 92 * u, doorH = 128 * u;
    rCtx.fillStyle = '#060910';
    rCtx.fillRect(doorX, doorY, doorW, doorH);
    rCtx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    rCtx.lineWidth = Math.max(1, 1.4 * u);
    rCtx.strokeRect(doorX, doorY, doorW, doorH);
    rCtx.beginPath();
    rCtx.moveTo(doorX + doorW / 2, doorY);
    rCtx.lineTo(doorX + doorW / 2, doorY + doorH);
    rCtx.stroke();

    rCtx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
    rCtx.lineWidth = Math.max(0.8, 1 * u);
    for (let i = 0; i < 16; i++) {
      const rx = doorX + ((i * 23 + sec * 18) % doorW);
      const ry = doorY + ((i * 31 + sec * 110) % doorH);
      rCtx.beginPath();
      rCtx.moveTo(rx, ry);
      rCtx.lineTo(rx - 2 * u, ry + 10 * u);
      rCtx.stroke();
    }

    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    rCtx.fillStyle = isAnomaly ? '#EF4444' : '#38BDF8';
    rCtx.font = `800 ${Math.round(Math.max(6, 8 * u))}px "JetBrains Mono", monospace`;
    rCtx.fillText(isAnomaly ? 'SINNY MART' : 'SUNNY MART', fx + fw / 2, fy + 34 * u);

    const tubeFlicker = (Math.sin(sec * 23) > 0.92) ? 0.35 : 0.85;
    rCtx.fillStyle = isAnomaly ? `rgba(239, 68, 68, ${tubeFlicker})` : `rgba(224, 242, 254, ${tubeFlicker})`;
    rCtx.fillRect(fx + 32 * u, fy + 16 * u, fw - 64 * u, 3.5 * u);

    rCtx.fillStyle = '#0D131D';
    rCtx.fillRect(fx, fy + 52 * u, 34 * u, 130 * u);
    rCtx.fillRect(fx + fw - 34 * u, fy + 52 * u, 34 * u, 130 * u);

    const cx = fx + fw * 0.5 + glitchJitter;
    const cy = fy + fh * 0.50 + Math.sin(sec * 2.2) * 1.8 * u;
    const headTilt = isAnomaly ? 0.24 : 0;

    if (isAnomaly) {
      rCtx.fillStyle = 'rgba(220, 38, 38, 0.22)';
      rCtx.beginPath();
      rCtx.arc(cx, cy - 16 * u, 42 * u, 0, Math.PI * 2);
      rCtx.fill();
    }

    rCtx.fillStyle = '#14131A';
    rCtx.strokeStyle = '#09090B';
    rCtx.lineWidth = Math.max(1.4, 2 * u);
    rrPath(rCtx, cx - 24 * u, cy - 42 * u, 48 * u, 66 * u, 18 * u);
    rCtx.fill();
    rCtx.stroke();

    rCtx.fillStyle = isAnomaly ? '#991B1B' : '#DC2626';
    rCtx.beginPath();
    rCtx.moveTo(cx - 26 * u, cy + 56 * u);
    rCtx.lineTo(cx - 20 * u, cy + 8 * u);
    rCtx.quadraticCurveTo(cx, cy + 2 * u, cx + 20 * u, cy + 8 * u);
    rCtx.lineTo(cx + 26 * u, cy + 56 * u);
    rCtx.closePath();
    rCtx.fill();
    rCtx.stroke();

    rCtx.fillStyle = '#E5D5C8';
    rCtx.fillRect(cx - 5.5 * u, cy - 4 * u, 11 * u, 14 * u);
    rCtx.fillStyle = 'rgba(15, 23, 42, 0.26)';
    rCtx.fillRect(cx - 5.5 * u, cy - 4 * u, 11 * u, 6 * u);

    rCtx.save();
    rCtx.translate(cx, cy - 18 * u);
    rCtx.rotate(headTilt);
    rCtx.fillStyle = isAnomaly ? '#D6CFCB' : '#F3E5DA';
    rCtx.beginPath();
    rCtx.ellipse(0, 0, 17 * u, 19 * u, 0, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.stroke();

    rCtx.fillStyle = '#14131A';
    rCtx.beginPath();
    rCtx.arc(0, -4 * u, 17.5 * u, Math.PI, Math.PI * 2);
    rCtx.lineTo(14 * u, -2 * u);
    rCtx.lineTo(6 * u, -8 * u);
    rCtx.lineTo(0, -1 * u);
    rCtx.lineTo(-7 * u, -7 * u);
    rCtx.lineTo(-15 * u, -2 * u);
    rCtx.closePath();
    rCtx.fill();

    if (isAnomaly) {
      rCtx.fillStyle = '#09090B';
      rCtx.beginPath();
      rCtx.ellipse(-6 * u, 1 * u, 3.8 * u, 5.2 * u, 0, 0, Math.PI * 2);
      rCtx.ellipse(6 * u, 1 * u, 3.8 * u, 5.2 * u, 0, 0, Math.PI * 2);
      rCtx.fill();
      rCtx.fillStyle = '#EF4444';
      rCtx.beginPath();
      rCtx.arc(-6 * u, 1 * u, 1.3 * u, 0, Math.PI * 2);
      rCtx.arc(6 * u, 1 * u, 1.3 * u, 0, Math.PI * 2);
      rCtx.fill();
      rCtx.strokeStyle = '#09090B';
      rCtx.lineWidth = Math.max(1.2, 1.6 * u);
      rCtx.beginPath();
      rCtx.arc(0, 7 * u, 6.5 * u, 0.1 * Math.PI, 0.9 * Math.PI);
      rCtx.stroke();
    } else {
      rCtx.fillStyle = '#09090B';
      rrPath(rCtx, -7.5 * u, -2 * u, 3 * u, 6.5 * u, 1.5 * u); rCtx.fill();
      rrPath(rCtx, 4.5 * u, -2 * u, 3 * u, 6.5 * u, 1.5 * u); rCtx.fill();
      rCtx.fillStyle = 'rgba(239, 68, 68, 0.25)';
      rCtx.beginPath();
      rCtx.ellipse(-10 * u, 5 * u, 2.8 * u, 1.5 * u, 0, 0, Math.PI * 2);
      rCtx.ellipse(10 * u, 5 * u, 2.8 * u, 1.5 * u, 0, 0, Math.PI * 2);
      rCtx.fill();
    }
    rCtx.restore();

    const cntY = fy + fh * 0.67;
    rCtx.fillStyle = '#1E2430';
    rCtx.fillRect(fx, cntY, fw, fh - (cntY - fy));
    rCtx.fillStyle = '#2C3546';
    rCtx.fillRect(fx, cntY, fw, 7 * u);
    rCtx.strokeStyle = '#DC2626';
    rCtx.lineWidth = Math.max(2.2, 3.2 * u);
    rCtx.lineCap = 'round';
    rCtx.beginPath();
    rCtx.moveTo(fx + 52 * u, cntY + 15 * u);
    rCtx.lineTo(fx + 106 * u, cntY + 11 * u);
    rCtx.stroke();
    rCtx.strokeStyle = '#A1A1AA';
    rCtx.lineWidth = Math.max(1.2, 1.6 * u);
    rCtx.beginPath();
    rCtx.arc(fx + 48 * u, cntY + 16 * u, 4 * u, 0, Math.PI * 1.1);
    rCtx.stroke();

    const bp = 7 * u, bl = 10 * u;
    rCtx.strokeStyle = isAnomaly ? 'rgba(239, 68, 68, 0.7)' : 'rgba(226, 232, 240, 0.45)';
    rCtx.lineWidth = Math.max(1, 1.3 * u);
    rCtx.beginPath();
    rCtx.moveTo(fx + bp, fy + bp + bl); rCtx.lineTo(fx + bp, fy + bp); rCtx.lineTo(fx + bp + bl, fy + bp);
    rCtx.moveTo(fx + fw - bp - bl, fy + bp); rCtx.lineTo(fx + fw - bp, fy + bp); rCtx.lineTo(fx + fw - bp, fy + bp + bl);
    rCtx.stroke();

    if (Math.floor(sec * 2) % 2 === 0) {
      rCtx.fillStyle = '#EF4444';
      rCtx.beginPath();
      rCtx.arc(fx + 14 * u, fy + 15 * u, 2.6 * u, 0, Math.PI * 2);
      rCtx.fill();
    }
    rCtx.textAlign = 'left';
    rCtx.textBaseline = 'middle';
    rCtx.fillStyle = '#E2E8F0';
    rCtx.font = `600 ${Math.round(Math.max(5.5, 6.8 * u))}px "JetBrains Mono", monospace`;
    rCtx.fillText('02:14 · NIGHT 1', fx + 20 * u, fy + 15.5 * u);

    rrPath(rCtx, fx + fw - 52 * u, fy + 9 * u, 43 * u, 14 * u, 3 * u);
    rCtx.fillStyle = '#EAB308';
    rCtx.fill();
    rCtx.fillStyle = '#18181B';
    rCtx.textAlign = 'center';
    rCtx.font = `800 ${Math.round(Math.max(5, 6 * u))}px "JetBrains Mono", monospace`;
    rCtx.fillText('13 RULES', fx + fw - 30.5 * u, fy + 16 * u);

    rrPath(rCtx, fx + fw - 54 * u, cntY - 32 * u, 46 * u, 13 * u, 6.5 * u);
    rCtx.fillStyle = isAnomaly ? 'rgba(220, 38, 38, 0.85)' : 'rgba(15, 23, 42, 0.78)';
    rCtx.fill();
    rCtx.strokeStyle = isAnomaly ? '#FCA5A5' : 'rgba(148, 163, 184, 0.4)';
    rCtx.lineWidth = 0.8;
    rCtx.stroke();
    rCtx.fillStyle = '#F8FAFC';
    rCtx.font = `600 ${Math.round(Math.max(5, 6 * u))}px "Manrope", sans-serif`;
    rCtx.fillText('Glasses', fx + fw - 31 * u, cntY - 25.5 * u);

    rrPath(rCtx, fx + fw - 54 * u, cntY - 15 * u, 46 * u, 13 * u, 6.5 * u);
    rCtx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    rCtx.fill();
    rCtx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    rCtx.stroke();
    rCtx.fillStyle = '#CBD5E1';
    rCtx.fillText('Look Down', fx + fw - 31 * u, cntY - 8.5 * u);

    const shiv = isAnomaly ? Math.sin(sec * 65) * 1.4 * u : 0;
    const mBoxX = fx + 8 * u + shiv, mBoxY = fy + fh - 44 * u;
    rrPath(rCtx, mBoxX, mBoxY, 26 * u, 34 * u, 5 * u);
    rCtx.fillStyle = '#111827';
    rCtx.fill();
    rCtx.strokeStyle = isAnomaly ? '#EF4444' : 'rgba(148,163,184,0.35)';
    rCtx.lineWidth = 1;
    rCtx.stroke();

    rCtx.fillStyle = '#2563EB';
    rCtx.fillRect(mBoxX + 5 * u, mBoxY + 21 * u, 16 * u, 12 * u);
    rCtx.fillStyle = '#F3E5DA';
    rCtx.beginPath();
    rCtx.arc(mBoxX + 13 * u, mBoxY + 13 * u, 7 * u, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.fillStyle = '#18181B';
    rCtx.beginPath();
    rCtx.arc(mBoxX + 13 * u, mBoxY + 11 * u, 7.2 * u, Math.PI, Math.PI * 2);
    rCtx.fill();
    rCtx.fillRect(mBoxX + 10 * u, mBoxY + 12 * u, 1.8 * u, 3 * u);
    rCtx.fillRect(mBoxX + 14.5 * u, mBoxY + 12 * u, 1.8 * u, 3 * u);

    rrPath(rCtx, fx + 39 * u, fy + fh - 44 * u, fw - 47 * u, 34 * u, 6 * u);
    rCtx.fillStyle = 'rgba(9, 11, 16, 0.88)';
    rCtx.fill();
    rCtx.strokeStyle = isAnomaly ? 'rgba(239, 68, 68, 0.55)' : 'rgba(148, 163, 184, 0.25)';
    rCtx.stroke();
    rCtx.textAlign = 'left';
    rCtx.fillStyle = isAnomaly ? '#EF4444' : '#FACC15';
    rCtx.font = `700 ${Math.round(Math.max(5.2, 6.2 * u))}px "JetBrains Mono", monospace`;
    rCtx.fillText('WOMAN IN RED', fx + 45 * u, fy + fh - 34 * u);
    rCtx.fillStyle = '#E2E8F0';
    rCtx.font = `400 ${Math.round(Math.max(5.2, 6.3 * u))}px "Manrope", sans-serif`;
    rCtx.fillText(isAnomaly ? `"Don't say my name..."` : `"Do you know my name?"`, fx + 45 * u, fy + fh - 21 * u);
    rCtx.textBaseline = 'alphabetic';

    rCtx.restore();

    rrPath(rCtx, fx, fy, fw, fh, rad);
    rCtx.strokeStyle = isAnomaly ? 'rgba(239, 68, 68, 0.45)' : 'rgba(255, 255, 255, 0.18)';
    rCtx.lineWidth = Math.max(1, 1.3 * s);
    rCtx.stroke();

  } else if (targetId === 'ihaw-ihaw') {
    const skyGrad = rCtx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, '#2B1B4E');
    skyGrad.addColorStop(0.5, '#3E2B57');
    skyGrad.addColorStop(1, '#544C63');
    rCtx.fillStyle = skyGrad;
    rCtx.fillRect(0, 0, w, h);

    const kImg = PREVIEW_IMGS['ihaw-ihaw'];
    if (kImg && kImg.complete && kImg.naturalWidth > 0) {
      const imgRatio = kImg.naturalWidth / kImg.naturalHeight;
      const dw = w;
      const dh = w / imgRatio;
      const dy = (h - dh) * 0.5;
      rCtx.save();
      rCtx.imageSmoothingEnabled = false;
      rCtx.drawImage(kImg, 0, dy, dw, dh);
      rCtx.restore();

      const bulbX = dw * 0.50;
      const bulbY = dy + dh * 0.105;
      const flicker = 0.24 + Math.sin(sec * 7.5) * 0.04 + Math.sin(sec * 19) * 0.025;
      const bGrad = rCtx.createRadialGradient(bulbX, bulbY, 2 * s, bulbX, bulbY, 44 * s);
      bGrad.addColorStop(0, `rgba(254, 240, 138, ${(flicker + 0.25).toFixed(2)})`);
      bGrad.addColorStop(0.45, `rgba(251, 191, 36, ${flicker.toFixed(2)})`);
      bGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      rCtx.fillStyle = bGrad;
      rCtx.fillRect(bulbX - 46 * s, bulbY - 46 * s, 92 * s, 92 * s);

      const gx = dw * 0.305;
      const gy = dy + dh * 0.65;
      const px = Math.max(2, Math.round(3.2 * s));
      for (let i = 0; i < 7; i++) {
        const life = (sec * 0.55 + i * 0.143) % 1;
        const sx = gx + Math.sin(sec * 2.2 + i * 1.7) * 9 * s + (i % 3 - 1) * 5 * s;
        const sy = gy - life * 38 * s;
        const alpha = (1 - life) * 0.42;
        const sz = px * (1 + Math.floor(life * 2));
        rCtx.fillStyle = `rgba(244, 244, 245, ${alpha.toFixed(2)})`;
        rCtx.fillRect(Math.round(sx / px) * px, Math.round(sy / px) * px, sz, sz);
      }
      for (let i = 0; i < 6; i++) {
        const life = (sec * 0.9 + i * 0.17) % 1;
        const ex = gx + Math.sin(sec * 3.5 + i * 2.1) * 11 * s + (i - 2.5) * 3 * s;
        const ey = gy + 3 * s - life * 28 * s;
        const alpha = (1 - life) * 0.9;
        rCtx.fillStyle = i % 2 === 0 ? `rgba(251, 191, 36, ${alpha.toFixed(2)})` : `rgba(249, 115, 22, ${alpha.toFixed(2)})`;
        rCtx.fillRect(Math.round(ex), Math.round(ey), Math.max(1.5, 2.2 * s), Math.max(1.5, 2.2 * s));
      }

      const bx = dw * 0.665, by = dy + dh * 0.428, bw = dw * 0.275, bh = dh * 0.095;
      const sweepT = (sec * 0.55) % 1.8;
      if (sweepT < 0.7) {
        const prog = sweepT / 0.7;
        rCtx.save();
        rCtx.beginPath();
        rCtx.rect(bx, by, bw, bh);
        rCtx.clip();
        const sx = bx - bw * 0.3 + prog * bw * 1.5;
        rCtx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        rCtx.beginPath();
        rCtx.moveTo(sx, by);
        rCtx.lineTo(sx + 14 * s, by);
        rCtx.lineTo(sx + 4 * s, by + bh);
        rCtx.lineTo(sx - 10 * s, by + bh);
        rCtx.closePath();
        rCtx.fill();
        rCtx.restore();
      }

      const lx5 = dw * 0.793, ly5 = dy + dh * 0.792;
      const p5 = (sec * 1.4) % 1;
      rCtx.strokeStyle = `rgba(239, 68, 68, ${(1 - p5) * 0.7})`;
      rCtx.lineWidth = Math.max(1, 1.5 * s);
      rCtx.beginPath();
      rCtx.arc(lx5, ly5, (3.5 + p5 * 7) * s, 0, Math.PI * 2);
      rCtx.stroke();
    }
  } else {
    const bg = rCtx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1A120E');
    bg.addColorStop(1, '#0E0A08');
    rCtx.fillStyle = bg;
    rCtx.fillRect(0, 0, w, h);

    const rg = rCtx.createRadialGradient(w * 0.5, h * 0.5, 10 * s, w * 0.5, h * 0.5, w * 0.48);
    rg.addColorStop(0, 'rgba(245, 158, 11, 0.22)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    rCtx.fillStyle = rg;
    rCtx.fillRect(0, 0, w, h);

    const fh = h * 0.91;
    const fw = fh * (9 / 16);
    const fx = (w - fw) * 0.5;
    const fy = (h - fh) * 0.5;
    const u = fw / 180;
    const rad = Math.max(8, 11 * s);

    rCtx.save();
    rCtx.shadowColor = 'rgba(0,0,0,0.6)';
    rCtx.shadowBlur = 22 * s;
    rCtx.shadowOffsetY = 8 * s;
    rrPath(rCtx, fx, fy, fw, fh, rad);
    rCtx.fillStyle = '#E6A97C';
    rCtx.fill();
    rCtx.restore();

    rCtx.save();
    rrPath(rCtx, fx, fy, fw, fh, rad);
    rCtx.clip();

    const wallGrad = rCtx.createLinearGradient(fx, fy, fx, fy + fh);
    wallGrad.addColorStop(0, '#F1BA8E');
    wallGrad.addColorStop(0.58, '#DF9668');
    wallGrad.addColorStop(0.68, '#B86E47');
    wallGrad.addColorStop(1, '#7C452B');
    rCtx.fillStyle = wallGrad;
    rCtx.fillRect(fx, fy, fw, fh);

    const floorY = fy + fh * 0.69;
    rCtx.fillStyle = '#9C5E3B';
    rCtx.fillRect(fx, floorY, fw, fh - (floorY - fy));
    rCtx.strokeStyle = 'rgba(58, 28, 14, 0.45)';
    rCtx.lineWidth = Math.max(1, 1.5 * u);
    rCtx.beginPath();
    rCtx.moveTo(fx, floorY);
    rCtx.lineTo(fx + fw, floorY);
    rCtx.stroke();

    const shopY = fy + fh * 0.27;
    rCtx.fillStyle = '#6B3A1E';
    rCtx.fillRect(fx + 10 * u, shopY, 9 * u, floorY - shopY);
    rCtx.fillRect(fx + fw - 19 * u, shopY, 9 * u, floorY - shopY);

    rrPath(rCtx, fx + 22 * u, shopY - 12 * u, fw - 44 * u, 16 * u, 3 * u);
    rCtx.fillStyle = '#5B2E16';
    rCtx.fill();
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1, 1.4 * u);
    rCtx.stroke();
    rCtx.fillStyle = '#FEF08A';
    rCtx.font = `800 ${Math.round(Math.max(5.5, 7.2 * u))}px "Manrope", sans-serif`;
    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    rCtx.fillText("TOK ABA'S KOKOTIAM", fx + fw / 2, shopY - 4 * u);

    const stripes = 8;
    const sw = (fw - 14 * u) / stripes;
    for (let i = 0; i < stripes; i++) {
      rCtx.fillStyle = i % 2 === 0 ? '#EA580C' : '#5C2C16';
      rCtx.fillRect(fx + 7 * u + i * sw, shopY + 4 * u, sw + 0.5, 16 * u);
      rCtx.strokeStyle = '#18181B';
      rCtx.lineWidth = Math.max(0.8, 1.1 * u);
      rCtx.strokeRect(fx + 7 * u + i * sw, shopY + 4 * u, sw, 16 * u);
    }

    rCtx.fillStyle = '#783E20';
    rCtx.fillRect(fx + 19 * u, floorY - 26 * u, fw - 38 * u, 26 * u);
    rCtx.fillStyle = '#A85C32';
    rCtx.fillRect(fx + 16 * u, floorY - 30 * u, fw - 32 * u, 5 * u);
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(0.9, 1.2 * u);
    rCtx.strokeRect(fx + 16 * u, floorY - 30 * u, fw - 32 * u, 5 * u);

    rCtx.fillStyle = 'rgba(255, 240, 185, 0.14)';
    rCtx.beginPath();
    rCtx.moveTo(fx + fw * 0.55, fy);
    rCtx.lineTo(fx + fw * 0.92, fy);
    rCtx.lineTo(fx + fw * 0.36, fy + fh);
    rCtx.lineTo(fx + fw * 0.05, fy + fh);
    rCtx.closePath();
    rCtx.fill();

    const blink = (sec % 3.4) > 3.25;
    const breathe = Math.sin(sec * 3.2) * 1.6 * u;

    rCtx.fillStyle = 'rgba(42, 18, 10, 0.34)';
    rCtx.beginPath();
    rCtx.ellipse(fx + 44 * u, floorY + 28 * u, 28 * u, 6.5 * u, -0.18, 0, Math.PI * 2);
    rCtx.ellipse(fx + 124 * u, floorY + 28 * u, 30 * u, 7 * u, -0.18, 0, Math.PI * 2);
    rCtx.fill();

    const prX = fx + 142 * u;
    const prY = fy + fh * 0.43 + Math.sin(sec * 2.8) * 4 * u;
    rCtx.fillStyle = `rgba(56, 189, 248, ${(0.45 + Math.sin(sec * 16) * 0.25).toFixed(2)})`;
    rCtx.beginPath();
    rCtx.moveTo(prX - 6 * u, prY + 9 * u);
    rCtx.lineTo(prX + 6 * u, prY + 9 * u);
    rCtx.lineTo(prX, prY + 19 * u);
    rCtx.closePath();
    rCtx.fill();

    rCtx.fillStyle = '#7C3AED';
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1.2, 1.8 * u);
    rCtx.beginPath();
    rCtx.ellipse(prX, prY, 17 * u, 11 * u, 0, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.stroke();

    rCtx.beginPath();
    rCtx.moveTo(prX, prY - 11 * u);
    rCtx.quadraticCurveTo(prX + 6 * u, prY - 20 * u, prX + 11 * u, prY - 16 * u);
    rCtx.stroke();

    rCtx.fillStyle = '#EF4444';
    rCtx.beginPath();
    rCtx.moveTo(prX - 9 * u, prY - 3 * u); rCtx.lineTo(prX - 2 * u, prY - 1 * u); rCtx.lineTo(prX - 8 * u, prY + 2 * u); rCtx.closePath();
    rCtx.moveTo(prX + 9 * u, prY - 3 * u); rCtx.lineTo(prX + 2 * u, prY - 1 * u); rCtx.lineTo(prX + 8 * u, prY + 2 * u); rCtx.closePath();
    rCtx.fill();

    const ocX = fx + 36 * u;
    const ocY = fy + fh * 0.45 + Math.sin(sec * 3.1 + 1) * 4.5 * u;
    rCtx.fillStyle = '#FACC15';
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1.2, 1.8 * u);
    rCtx.beginPath();
    rCtx.arc(ocX, ocY, 11.5 * u, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.stroke();
    rCtx.fillStyle = '#27272A';
    rCtx.beginPath();
    rCtx.arc(ocX, ocY, 11 * u, 0.15 * Math.PI, 0.85 * Math.PI);
    rCtx.fill();
    rCtx.fillStyle = '#22D3EE';
    rCtx.beginPath();
    rCtx.arc(ocX - 4 * u, ocY - 1 * u, 3.2 * u, 0, Math.PI * 2);
    rCtx.arc(ocX + 4 * u, ocY - 1 * u, 3.2 * u, 0, Math.PI * 2);
    rCtx.fill();

    const bx = fx + 54 * u;
    const by = floorY + 24 * u;
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1.5, 2.2 * u);
    rCtx.lineCap = 'round';
    rCtx.beginPath();
    rCtx.moveTo(bx - 6 * u, by - 22 * u); rCtx.lineTo(bx - 10 * u, by);
    rCtx.moveTo(bx + 6 * u, by - 22 * u); rCtx.lineTo(bx + 10 * u, by);
    rCtx.stroke();
    rCtx.fillStyle = '#9A3412';
    rrPath(rCtx, bx - 15 * u, by - 4 * u, 10 * u, 5 * u, 2 * u); rCtx.fill(); rCtx.stroke();
    rrPath(rCtx, bx + 6 * u, by - 4 * u, 10 * u, 5 * u, 2 * u); rCtx.fill(); rCtx.stroke();

    rCtx.beginPath();
    rCtx.moveTo(bx - 11 * u, by - 42 * u + breathe);
    rCtx.quadraticCurveTo(bx - 21 * u, by - 32 * u + breathe, bx - 15 * u, by - 23 * u + breathe);
    rCtx.moveTo(bx + 11 * u, by - 42 * u + breathe);
    rCtx.quadraticCurveTo(bx + 22 * u, by - 38 * u + breathe, bx + 26 * u, by - 45 * u + breathe);
    rCtx.stroke();

    rrPath(rCtx, bx - 12 * u, by - 48 * u + breathe, 24 * u, 28 * u, 7 * u);
    rCtx.fillStyle = '#EA580C';
    rCtx.fill();
    rCtx.stroke();
    rCtx.strokeStyle = '#FEF3C7';
    rCtx.lineWidth = Math.max(1, 1.5 * u);
    rCtx.beginPath();
    rCtx.moveTo(bx, by - 47 * u + breathe);
    rCtx.lineTo(bx, by - 21 * u + breathe);
    rCtx.stroke();

    const bhY = by - 62 * u + breathe;
    rCtx.fillStyle = '#FDE6C4';
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1.5, 2.2 * u);
    rCtx.beginPath();
    rCtx.arc(bx, bhY, 13 * u, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.stroke();

    rCtx.fillStyle = '#EA580C';
    rCtx.beginPath();
    rCtx.arc(bx, bhY - 2 * u, 13.5 * u, Math.PI, Math.PI * 2);
    rCtx.closePath();
    rCtx.fill();
    rCtx.stroke();
    rCtx.beginPath();
    rCtx.moveTo(bx - 12 * u, bhY - 3 * u);
    rCtx.lineTo(bx - 22 * u, bhY - 1 * u);
    rCtx.lineTo(bx - 13 * u, bhY + 2 * u);
    rCtx.closePath();
    rCtx.fill();
    rCtx.stroke();
    rCtx.fillStyle = '#FACC15';
    rCtx.beginPath();
    rCtx.arc(bx - 3 * u, bhY - 9 * u, 2.2 * u, 0, Math.PI * 2);
    rCtx.arc(bx + 5 * u, bhY - 7 * u, 2 * u, 0, Math.PI * 2);
    rCtx.fill();

    rCtx.fillStyle = '#18181B';
    if (blink) {
      rCtx.fillRect(bx - 5 * u, bhY + 1 * u, 3.5 * u, 1.2 * u);
      rCtx.fillRect(bx + 3 * u, bhY + 1 * u, 3.5 * u, 1.2 * u);
    } else {
      rCtx.beginPath();
      rCtx.arc(bx - 3 * u, bhY + 1 * u, 1.8 * u, 0, Math.PI * 2);
      rCtx.arc(bx + 5 * u, bhY + 1 * u, 1.8 * u, 0, Math.PI * 2);
      rCtx.fill();
    }

    const ax = fx + 126 * u;
    const ay = floorY + 24 * u;
    const aBreathe = Math.sin(sec * 3.2 + 1.2) * 1.6 * u;
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1.5, 2.2 * u);
    rCtx.beginPath();
    rCtx.moveTo(ax - 6 * u, ay - 22 * u); rCtx.lineTo(ax - 9 * u, ay);
    rCtx.moveTo(ax + 6 * u, ay - 22 * u); rCtx.lineTo(ax + 9 * u, ay);
    rCtx.stroke();
    rCtx.fillStyle = '#2563EB';
    rrPath(rCtx, ax - 14 * u, ay - 4 * u, 9 * u, 5 * u, 2 * u); rCtx.fill(); rCtx.stroke();
    rrPath(rCtx, ax + 5 * u, ay - 4 * u, 9 * u, 5 * u, 2 * u); rCtx.fill(); rCtx.stroke();

    const watchX = ax - 24 * u;
    const watchY = ay - 48 * u + aBreathe;
    rCtx.beginPath();
    rCtx.moveTo(ax - 12 * u, ay - 41 * u + aBreathe);
    rCtx.quadraticCurveTo(ax - 22 * u, ay - 39 * u + aBreathe, watchX, watchY);
    rCtx.moveTo(ax + 12 * u, ay - 41 * u + aBreathe);
    rCtx.quadraticCurveTo(ax + 20 * u, ay - 31 * u + aBreathe, ax + 15 * u, ay - 23 * u + aBreathe);
    rCtx.stroke();

    rrPath(rCtx, ax - 13 * u, ay - 48 * u + aBreathe, 26 * u, 28 * u, 7 * u);
    rCtx.fillStyle = '#F59E0B';
    rCtx.fill();
    rCtx.stroke();
    rCtx.fillStyle = '#2563EB';
    rCtx.fillRect(ax - 12 * u, ay - 29 * u + aBreathe, 24 * u, 5 * u);
    rCtx.strokeRect(ax - 12 * u, ay - 29 * u + aBreathe, 24 * u, 5 * u);

    const ahY = ay - 63 * u + aBreathe;
    rCtx.fillStyle = '#14B8A6';
    rCtx.beginPath();
    rCtx.moveTo(ax - 15 * u, ahY - 12 * u);
    rCtx.lineTo(ax + 15 * u, ahY - 12 * u);
    rCtx.lineTo(ax + 11 * u, ahY + 12 * u);
    rCtx.lineTo(ax - 11 * u, ahY + 12 * u);
    rCtx.closePath();
    rCtx.fill();
    rCtx.stroke();

    rCtx.beginPath();
    rCtx.moveTo(ax - 7 * u, ahY - 12 * u); rCtx.lineTo(ax - 11 * u, ahY - 21 * u);
    rCtx.moveTo(ax + 7 * u, ahY - 12 * u); rCtx.lineTo(ax + 11 * u, ahY - 21 * u);
    rCtx.stroke();
    rCtx.fillStyle = '#0D9488';
    rCtx.fillRect(ax - 14 * u, ahY - 24 * u, 5 * u, 4 * u);
    rCtx.fillRect(ax + 9 * u, ahY - 24 * u, 5 * u, 4 * u);

    rCtx.fillStyle = '#18181B';
    rCtx.beginPath();
    rCtx.arc(ax - 5 * u, ahY - 1 * u, 2 * u, 0, Math.PI * 2);
    rCtx.arc(ax + 4 * u, ahY - 1 * u, 2 * u, 0, Math.PI * 2);
    rCtx.fill();

    const wGlow = rCtx.createRadialGradient(watchX, watchY, 1 * u, watchX, watchY, 18 * u);
    wGlow.addColorStop(0, 'rgba(250, 204, 21, 0.92)');
    wGlow.addColorStop(0.45, 'rgba(34, 211, 238, 0.45)');
    wGlow.addColorStop(1, 'rgba(34, 211, 238, 0)');
    rCtx.fillStyle = wGlow;
    rCtx.beginPath();
    rCtx.arc(watchX, watchY, 18 * u, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.fillStyle = '#FACC15';
    rCtx.strokeStyle = '#18181B';
    rCtx.lineWidth = Math.max(1, 1.3 * u);
    rCtx.beginPath();
    rCtx.arc(watchX, watchY, 4.5 * u, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.stroke();

    rCtx.strokeStyle = '#FEF08A';
    rCtx.lineWidth = Math.max(1, 1.4 * u);
    for (let k = 0; k < 3; k++) {
      const ang = sec * 4.5 + k * 2.1;
      const r1 = 6 * u, r2 = (12 + Math.sin(sec * 18 + k) * 4) * u;
      rCtx.beginPath();
      rCtx.moveTo(watchX + Math.cos(ang) * r1, watchY + Math.sin(ang) * r1);
      rCtx.lineTo(watchX + Math.cos(ang + 0.2) * (r1 + r2) * 0.5, watchY + Math.sin(ang + 0.2) * (r1 + r2) * 0.5);
      rCtx.lineTo(watchX + Math.cos(ang) * r2, watchY + Math.sin(ang) * r2);
      rCtx.stroke();
    }

    rCtx.textAlign = 'right';
    rCtx.textBaseline = 'top';
    rCtx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    rCtx.font = `600 ${Math.round(Math.max(6, 7.5 * u))}px "JetBrains Mono", monospace`;
    rCtx.fillText('weigo', fx + fw - 8 * u, fy + 8 * u);

    const capWords = ['WHAT IF', 'ADU DU', 'GOT THE', 'WATCH?'];
    const activeWord = Math.floor(sec * 2.1) % capWords.length;
    const capY = fy + fh * 0.87;
    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    rCtx.font = `800 ${Math.round(Math.max(7.5, 10.5 * u))}px "Manrope", sans-serif`;
    const fullTxt = capWords[activeWord];
    rCtx.lineWidth = Math.max(2, 3.2 * u);
    rCtx.strokeStyle = '#18181B';
    rCtx.strokeText(fullTxt, fx + fw * 0.5, capY);
    rCtx.fillStyle = '#FACC15';
    rCtx.fillText(fullTxt, fx + fw * 0.5, capY);
    rCtx.textBaseline = 'alphabetic';

    rCtx.restore();

    rrPath(rCtx, fx, fy, fw, fh, rad);
    rCtx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    rCtx.lineWidth = Math.max(1, 1.3 * s);
    rCtx.stroke();
  }
}

// ---------- TOPOGRAPHY BACKGROUND CANVAS ----------
const bgCanvas = document.getElementById('bgCanvas');
const bCtx = bgCanvas.getContext('2d');
let particles = [];

function initParticles() {
  particles = [];
  for (let i = 0; i < 64; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      a: Math.random() * 0.32 + 0.1
    });
  }
}

function resizeBgCanvas() {
  const isMobile = window.innerWidth < 768;
  const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
  bgCanvas.width = Math.floor(window.innerWidth * dpr);
  bgCanvas.height = Math.floor(window.innerHeight * dpr);
  bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

let lastFrameTime = performance.now();
let lastBgDrawTs = 0;
let prevScrollY = window.scrollY;
let smoothSkew = 0;
let animRafId = null;
const reduceMotionGlobal = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hpEl = document.getElementById('hoverPreview');
const hpInnerEl = document.getElementById('hoverPreviewInner');
const projectListEl = document.getElementById('projectList');
const feedbackListEl = document.getElementById('feedbackList');

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (animRafId) {
      cancelAnimationFrame(animRafId);
      animRafId = null;
    }
  } else if (!animRafId) {
    lastFrameTime = performance.now();
    animRafId = requestAnimationFrame(animate);
  }
});

function animate(now) {
  if (document.hidden) {
    animRafId = null;
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) * 0.001));
  lastFrameTime = now;

  const w = window.innerWidth;
  const h = window.innerHeight;
  const isMobile = w < 768;
  const isDark = document.documentElement.classList.contains('dark');

  if (!isMobile || (now - lastBgDrawTs >= 32)) {
    lastBgDrawTs = now;
    bCtx.clearRect(0, 0, w, h);

    const time = now * 0.0003 * bgConfig.speed;
    bCtx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.038)' : 'rgba(9, 9, 11, 0.045)';
    bCtx.lineWidth = 1;
    const bands = isMobile ? 6 : 8;
    const stepX = isMobile ? 42 : 32;
    for (let i = 0; i < bands; i++) {
      bCtx.beginPath();
      const baseY = (h / (bands - 1)) * i;
      for (let x = 0; x <= w; x += stepX) {
        const wave = Math.sin(x * 0.0028 + time + i * 0.7) * 32 + Math.cos(x * 0.0016 - time * 0.7 + i) * 20;
        const y = baseY + wave;
        if (x === 0) bCtx.moveTo(x, y);
        else bCtx.lineTo(x, y);
      }
      bCtx.stroke();
    }

    const pCount = isMobile ? Math.min(32, bgConfig.particleCount) : bgConfig.particleCount;
    for (let i = 0; i < pCount; i++) {
      const p = particles[i];
      p.x = (p.x + p.vx * bgConfig.speed + w) % w;
      p.y = (p.y + p.vy * bgConfig.speed + h) % h;
      bCtx.fillStyle = isDark ? `rgba(244, 244, 245, ${p.a})` : `rgba(24, 24, 27, ${p.a * 0.75})`;
      bCtx.beginPath();
      bCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  reelPulse = Math.max(0, reelPulse - 0.015);

  if (hpEl && hCtx && lastHoverProjectId && !isMobile) {
    const isActive = hpEl.classList.contains('is-active');
    const target = getHoverTarget(mouseX, mouseY);
    const ease = 1 - Math.exp(-11.5 * dt);
    const prevX = hoverX;
    hoverX += (target.x - hoverX) * ease;
    hoverY += (target.y - hoverY) * ease;
    hoverVX += ((hoverX - prevX) - hoverVX) * (1 - Math.exp(-10 * dt));
    const tilt = Math.max(-4.5, Math.min(4.5, hoverVX * 0.32));
    hpEl.style.transform = `translate3d(${hoverX.toFixed(2)}px, ${hoverY.toFixed(2)}px, 0)`;
    if (hpInnerEl) hpInnerEl.style.setProperty('--tilt', tilt.toFixed(2) + 'deg');
    if (isActive || hoverFadeFrames > 0) {
      ensurePreviewImagesLoaded();
      hoverFadeFrames = isActive ? 22 : hoverFadeFrames - 1;
      drawProjectCanvas(hCtx, hoverProjectId || lastHoverProjectId, 288, 176, now);
    }
  }

  if (isMobile && !activeModalProjectId && cachedMobileCanvases.length) {
    const isFastScrolling = (now - lastScrollActivityTs) < 85;
    const allowAnimatedFrame = !isFastScrolling && (now - lastMobileCanvasDrawTs >= 32);
    if (allowAnimatedFrame) lastMobileCanvasDrawTs = now;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    for (let i = 0; i < cachedMobileCanvases.length; i++) {
      const cv = cachedMobileCanvases[i];
      if (cv._paintedOnce && !allowAnimatedFrame) continue;
      const cw = cv.clientWidth;
      const ch = cv.clientHeight;
      if (cw <= 0 || ch <= 0) continue;
      const rect = cv.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > h + 160) continue;
      ensurePreviewImagesLoaded();
      const tw = Math.floor(cw * dpr);
      const th = Math.floor(ch * dpr);
      if (cv.width !== tw || cv.height !== th) {
        cv.width = tw;
        cv.height = th;
      }
      const mCtx = cv._ctx || (cv._ctx = cv.getContext('2d'));
      if (mCtx) {
        mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawProjectCanvas(mCtx, cv.dataset.proj, cw, ch, now);
        cv._paintedOnce = true;
      }
    }
  }

  if (activeModalProjectId && modalCtx) {
    if (!modalCanvasEl || !modalCanvasEl.isConnected) {
      modalCanvasEl = document.getElementById('modalPreviewCanvas');
      modalCtx = modalCanvasEl ? modalCanvasEl.getContext('2d') : null;
    }
    const mc = modalCanvasEl;
    if (mc && modalCtx && mc.clientWidth > 0 && mc.clientHeight > 0) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.floor(mc.clientWidth * dpr);
      const th = Math.floor(mc.clientHeight * dpr);
      if (mc.width !== tw || mc.height !== th) {
        mc.width = tw;
        mc.height = th;
      }
      modalCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawProjectCanvas(modalCtx, activeModalProjectId, mc.clientWidth, mc.clientHeight, now);
    }
  }

  if (finePointer && cursorRing && ringReady) {
    const ease = 1 - Math.exp(-15 * dt);
    ringX += (mouseX - ringX) * ease;
    ringY += (mouseY - ringY) * ease;
    cursorRing.style.transform = `translate3d(${(ringX - cursorRing.offsetWidth * 0.5).toFixed(1)}px, ${(ringY - cursorRing.offsetHeight * 0.5).toFixed(1)}px, 0)`;
  }

  if (!reduceMotionGlobal && !isMobile && finePointer) {
    const curY = window.scrollY;
    const dy = curY - prevScrollY;
    prevScrollY = curY;
    const targetSkew = Math.max(-1.15, Math.min(1.15, dy * 0.045));
    smoothSkew += (targetSkew - smoothSkew) * (1 - Math.exp(-9 * dt));
    if (Math.abs(smoothSkew) < 0.01) smoothSkew = 0;
    const skewStr = smoothSkew === 0 ? '' : `skewY(${smoothSkew.toFixed(3)}deg)`;
    if (projectListEl && projectListEl.style.transform !== skewStr) projectListEl.style.transform = skewStr;
    if (feedbackListEl && feedbackListEl.style.transform !== skewStr) feedbackListEl.style.transform = skewStr;
  }

  if (!activeModalProjectId && window.scrollY <= h + 80) {
    drawHero3D(now, dt);
  }
  animRafId = requestAnimationFrame(animate);
}

// ---------- CURSOR-FOLLOWING HOVER PREVIEW (SPRING SMOOTH) ----------
let hoverProjectId = null;
let lastHoverProjectId = null;
let hoverHideTimer = null;
let hoverFadeFrames = 0;
let mouseX = -500, mouseY = -500, hoverX = -500, hoverY = -500, hoverVX = 0;
const hoverCanvas = document.getElementById('hoverCanvas');
const hCtx = hoverCanvas ? hoverCanvas.getContext('2d') : null;
if (hoverCanvas && hCtx) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  hoverCanvas.width = 288 * dpr;
  hoverCanvas.height = 176 * dpr;
  hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function getHoverTarget(mx, my) {
  const pw = 288, ph = 176, pad = 20;
  let tx = mx + 28;
  if (tx + pw + pad > window.innerWidth) tx = mx - pw - 28;
  let ty = my - ph * 0.5;
  ty = Math.max(76, Math.min(window.innerHeight - ph - pad, ty));
  return { x: tx, y: ty };
}
window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
}, { passive: true });

// ---------- BESPOKE KINETIC 3D TORUS-KNOT RIBBON SCULPTURE (HERO) ----------
const hero3d = document.getElementById('hero3dCanvas');
const ctx3d = hero3d ? hero3d.getContext('2d') : null;
const state3d = {
  rx: 0.45, ry: 0.3,
  vx: 0, vy: 0,
  tx: 0, ty: 0,
  hover: false,
  dragging: false,
  moved: false,
  lastX: 0, lastY: 0,
  scale: 1,
  formIdx: 0,
  morph: 1,
  fromForm: 0,
  pulse: 0
};

const KNOT_FORMS = [
  { p: 2, q: 3, R: 0.62, r: 0.27, w: 0.145, twist: 2 },
  { p: 3, q: 5, R: 0.60, r: 0.25, w: 0.115, twist: 3 },
  { p: 2, q: 5, R: 0.58, r: 0.28, w: 0.125, twist: 4 }
];

const SEG_U = 96;
const RIBBON_SEGS = 3;

function evalKnotPoint(form, u) {
  const { p, q, R, r } = form;
  const cu = Math.cos(q * u), su = Math.sin(q * u);
  const cp = Math.cos(p * u), sp = Math.sin(p * u);
  const rad = R + r * cu;
  return [rad * cp, r * su, rad * sp];
}

function buildKnotMesh(form) {
  const rings = [];
  const eps = 0.002;
  for (let i = 0; i < SEG_U; i++) {
    const u = (i / SEG_U) * Math.PI * 2;
    const c = evalKnotPoint(form, u);
    const cNext = evalKnotPoint(form, u + eps);
    let tx = cNext[0] - c[0], ty = cNext[1] - c[1], tz = cNext[2] - c[2];
    const tl = Math.hypot(tx, ty, tz) || 1;
    tx /= tl; ty /= tl; tz /= tl;

    let nx = c[0], ny = c[1], nz = c[2];
    const dot = nx * tx + ny * ty + nz * tz;
    nx -= dot * tx; ny -= dot * ty; nz -= dot * tz;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;

    const bx = ty * nz - tz * ny;
    const by = tz * nx - tx * nz;
    const bz = tx * ny - ty * nx;

    const tw = u * form.twist * 0.5;
    const ct = Math.cos(tw), st = Math.sin(tw);
    const rx = nx * ct + bx * st;
    const ry = ny * ct + by * st;
    const rz = nz * ct + bz * st;

    const strip = [];
    for (let j = 0; j <= RIBBON_SEGS; j++) {
      const v = (j / RIBBON_SEGS - 0.5) * 2;
      const bulge = Math.cos(v * Math.PI * 0.5) * form.w * 0.22;
      const bnx = bx * ct - nx * st;
      const bny = by * ct - ny * st;
      const bnz = bz * ct - nz * st;
      strip.push([
        c[0] + rx * (v * form.w) + bnx * bulge,
        c[1] + ry * (v * form.w) + bny * bulge,
        c[2] + rz * (v * form.w) + bnz * bulge
      ]);
    }
    rings.push(strip);
  }
  return rings;
}

const KNOT_MESHES = KNOT_FORMS.map(buildKnotMesh);

const ORBIT_DOTS = Array.from({ length: 28 }, (_, i) => ({
  a: (i / 28) * Math.PI * 2,
  inc: (Math.sin(i * 2.17) * 0.9),
  rad: 0.96 + (i % 5) * 0.08,
  spd: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 4) * 0.07),
  size: i % 5 === 0 ? 2.4 : 1.35,
  accent: i % 5 === 0
}));

function resizeHero3D() {
  if (!hero3d || !ctx3d) return;
  const rect = hero3d.getBoundingClientRect();
  const size = Math.max(180, Math.floor(rect.width || 300));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  hero3d.width = size * dpr;
  hero3d.height = size * dpr;
  ctx3d.setTransform(dpr, 0, 0, dpr, 0, 0);
}

if (hero3d) {
  hero3d.title = 'Drag to spin · Click to morph sculpture';
  hero3d.addEventListener('pointerdown', (e) => {
    state3d.dragging = true;
    state3d.moved = false;
    state3d.lastX = e.clientX;
    state3d.lastY = e.clientY;
    hero3d.setPointerCapture(e.pointerId);
  });
  hero3d.addEventListener('pointermove', (e) => {
    const r = hero3d.getBoundingClientRect();
    state3d.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    state3d.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    state3d.hover = true;
    if (state3d.dragging) {
      const dx = e.clientX - state3d.lastX;
      const dy = e.clientY - state3d.lastY;
      if (Math.hypot(dx, dy) > 2) state3d.moved = true;
      state3d.vy = dx * 0.011;
      state3d.vx = dy * 0.011;
      state3d.ry += state3d.vy;
      state3d.rx += state3d.vx;
      state3d.lastX = e.clientX;
      state3d.lastY = e.clientY;
    }
  });
  const endDrag = () => {
    if (state3d.dragging && !state3d.moved) {
      state3d.fromForm = state3d.formIdx;
      state3d.formIdx = (state3d.formIdx + 1) % KNOT_FORMS.length;
      state3d.morph = 0;
      state3d.pulse = 1;
    }
    state3d.dragging = false;
  };
  hero3d.addEventListener('pointerup', endDrag);
  hero3d.addEventListener('pointercancel', () => { state3d.dragging = false; });
  hero3d.addEventListener('pointerleave', () => {
    state3d.hover = false;
    state3d.dragging = false;
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => resizeHero3D()).observe(hero3d);
  }
}

function rot3D(x, y, z, cosX, sinX, cosY, sinY) {
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y2, z2];
}

function drawHero3D(now, dt) {
  if (!hero3d || !ctx3d) return;
  const w = hero3d.clientWidth || 300;
  const h = hero3d.clientHeight || 300;
  if (w === 0) return;
  ctx3d.clearRect(0, 0, w, h);

  const isDark = document.documentElement.classList.contains('dark');
  const t = now * 0.001;

  if (!state3d.dragging) {
    state3d.ry += (0.34 * dt) + state3d.vy;
    state3d.rx += (0.16 * dt) + state3d.vx;
    const damp = Math.exp(-3.2 * dt);
    state3d.vx *= damp;
    state3d.vy *= damp;
  }
  if (state3d.morph < 1) {
    state3d.morph = Math.min(1, state3d.morph + dt * 1.65);
  }
  state3d.pulse = Math.max(0, state3d.pulse - dt * 1.8);

  const targetScale = state3d.hover ? 1.055 : 1.0;
  state3d.scale += (targetScale - state3d.scale) * (1 - Math.exp(-6.5 * dt));

  const rotY = state3d.ry + (state3d.hover ? state3d.tx * 0.42 : 0);
  const rotX = state3d.rx + (state3d.hover ? state3d.ty * 0.42 : 0);
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

  const cx = w / 2, cy = h / 2;
  const baseR = Math.min(w, h) * 0.41 * state3d.scale;
  const fov = 3.1;

  const glow = ctx3d.createRadialGradient(cx, cy, baseR * 0.04, cx, cy, baseR * 1.15);
  glow.addColorStop(0, isDark ? `rgba(200, 255, 0, ${0.12 + state3d.pulse * 0.1})` : `rgba(77, 124, 15, ${0.09 + state3d.pulse * 0.08})`);
  glow.addColorStop(0.5, isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(9, 9, 11, 0.02)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx3d.fillStyle = glow;
  ctx3d.beginPath();
  ctx3d.arc(cx, cy, baseR * 1.15, 0, Math.PI * 2);
  ctx3d.fill();

  const m = state3d.morph < 0.5
    ? 4 * state3d.morph * state3d.morph * state3d.morph
    : 1 - Math.pow(-2 * state3d.morph + 2, 3) / 2;
  const meshA = KNOT_MESHES[state3d.fromForm];
  const meshB = KNOT_MESHES[state3d.formIdx];

  const projRings = new Array(SEG_U);
  for (let i = 0; i < SEG_U; i++) {
    const ring = new Array(RIBBON_SEGS + 1);
    const wave = 1 + Math.sin(t * 2.1 + (i / SEG_U) * Math.PI * 6) * 0.025;
    for (let j = 0; j <= RIBBON_SEGS; j++) {
      const a = meshA[i][j], b = meshB[i][j];
      const x = (a[0] + (b[0] - a[0]) * m) * wave;
      const y = (a[1] + (b[1] - a[1]) * m) * wave;
      const z = (a[2] + (b[2] - a[2]) * m) * wave;
      const [rx, ry, rz] = rot3D(x, y, z, cosX, sinX, cosY, sinY);
      const p = fov / (fov - rz);
      ring[j] = { x: cx + rx * baseR * p, y: cy + ry * baseR * p, z: rz, rx, ry, rz };
    }
    projRings[i] = ring;
  }

  const drawList = [];
  const lx = -0.52, ly = -0.64, lz = 0.56;

  for (let i = 0; i < SEG_U; i++) {
    const iNext = (i + 1) % SEG_U;
    const r0 = projRings[i];
    const r1 = projRings[iNext];
    for (let j = 0; j < RIBBON_SEGS; j++) {
      const p00 = r0[j], p01 = r0[j + 1], p11 = r1[j + 1], p10 = r1[j];
      const avgZ = (p00.z + p01.z + p11.z + p10.z) * 0.25;

      const ux = p10.rx - p00.rx, uy = p10.ry - p00.ry, uz = p10.rz - p00.rz;
      const vx = p01.rx - p00.rx, vy = p01.ry - p00.ry, vz = p01.rz - p00.rz;
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;

      if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const diff = Math.max(0, nx * lx + ny * ly + nz * lz);
      const rim = Math.pow(1 - Math.abs(nz), 2.2);
      const spec = Math.pow(Math.max(0, (nx * -0.35 + ny * -0.5 + nz * 0.79)), 14);
      const isEdgeStrip = (j === 0 || j === RIBBON_SEGS - 1);

      drawList.push({
        type: 'quad',
        z: avgZ,
        p00, p01, p11, p10,
        diff, rim, spec, isEdgeStrip,
        rib: (i % 4 === 0)
      });
    }
  }

  ORBIT_DOTS.forEach(d => {
    const a = d.a + t * d.spd;
    const ox = Math.cos(a) * d.rad;
    const oy = Math.sin(a) * Math.sin(d.inc) * d.rad;
    const oz = Math.sin(a) * Math.cos(d.inc) * d.rad;
    const [rx, ry, rz] = rot3D(ox, oy, oz, cosX, sinX, cosY, sinY);
    const p = fov / (fov - rz);
    drawList.push({
      type: 'dot',
      z: rz,
      x: cx + rx * baseR * p,
      y: cy + ry * baseR * p,
      r: d.size * (0.7 + (rz + 1) * 0.35),
      accent: d.accent
    });
  });

  drawList.sort((a, b) => a.z - b.z);
  const accentStroke = isDark ? '200, 255, 0' : '77, 124, 15';

  for (let k = 0; k < drawList.length; k++) {
    const item = drawList[k];
    if (item.type === 'dot') {
      const depth = Math.max(0, Math.min(1, (item.z + 1) * 0.5));
      ctx3d.fillStyle = item.accent
        ? `rgba(${accentStroke}, ${0.35 + depth * 0.65})`
        : (isDark ? `rgba(244, 244, 245, ${0.12 + depth * 0.45})` : `rgba(24, 24, 27, ${0.12 + depth * 0.45})`);
      ctx3d.beginPath();
      ctx3d.arc(item.x, item.y, item.r, 0, Math.PI * 2);
      ctx3d.fill();
      continue;
    }

    const { p00, p01, p11, p10, diff, rim, spec, isEdgeStrip, rib } = item;
    ctx3d.beginPath();
    ctx3d.moveTo(p00.x, p00.y);
    ctx3d.lineTo(p10.x, p10.y);
    ctx3d.lineTo(p11.x, p11.y);
    ctx3d.lineTo(p01.x, p01.y);
    ctx3d.closePath();

    if (isDark) {
      const base = Math.round(16 + diff * 54 + spec * 130);
      const gBoost = Math.round(rim * 42);
      ctx3d.fillStyle = `rgb(${Math.min(245, base + Math.round(rim * 22))}, ${Math.min(255, base + gBoost)}, ${Math.min(245, base + 4)})`;
      ctx3d.fill();
      if (isEdgeStrip) {
        ctx3d.strokeStyle = `rgba(${accentStroke}, ${(0.12 + rim * 0.48 + state3d.pulse * 0.2).toFixed(2)})`;
        ctx3d.lineWidth = 0.9;
        ctx3d.beginPath();
        if (p00.z > -1) {
          ctx3d.moveTo(p00.x, p00.y);
          ctx3d.lineTo(p10.x, p10.y);
        }
        ctx3d.stroke();
      } else if (rib) {
        ctx3d.strokeStyle = `rgba(255, 255, 255, ${(0.05 + diff * 0.14).toFixed(2)})`;
        ctx3d.lineWidth = 0.6;
        ctx3d.stroke();
      }
    } else {
      const shade = Math.round(28 + diff * 88 + spec * 90);
      ctx3d.fillStyle = `rgb(${shade}, ${Math.min(255, shade + Math.round(rim * 18))}, ${Math.min(255, shade + 4)})`;
      ctx3d.fill();
      if (isEdgeStrip) {
        ctx3d.strokeStyle = `rgba(${accentStroke}, ${(0.18 + rim * 0.5).toFixed(2)})`;
        ctx3d.lineWidth = 0.95;
        ctx3d.beginPath();
        ctx3d.moveTo(p00.x, p00.y);
        ctx3d.lineTo(p10.x, p10.y);
        ctx3d.stroke();
      } else if (rib) {
        ctx3d.strokeStyle = `rgba(255, 255, 255, ${(0.08 + diff * 0.16).toFixed(2)})`;
        ctx3d.lineWidth = 0.6;
        ctx3d.stroke();
      }
    }
  }
}

// ---------- 0.8s INTRO CURTAIN + SCROLL PROGRESS + REVEALS ----------
function runIntroCurtain() {
  const curtain = document.getElementById('introCurtain');
  const counter = document.getElementById('introCounter');
  if (!curtain) return;
  const dismiss = () => curtain.classList.add('is-done');
  curtain.addEventListener('click', dismiss);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dismiss();
    return;
  }
  try {
    if (sessionStorage.getItem('weigo_intro_seen')) {
      dismiss();
      return;
    }
    sessionStorage.setItem('weigo_intro_seen', '1');
  } catch (_) {}
  const bar = document.getElementById('introBar');
  const start = performance.now();
  const duration = 580;
  let skipped = false;
  curtain.addEventListener('click', () => { skipped = true; });
  function step(now) {
    if (skipped) return;
    const raw = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - raw, 3);
    const val = Math.round(eased * 100);
    if (counter) counter.textContent = String(val).padStart(3, '0');
    if (bar) bar.style.width = val + '%';
    if (raw < 1) requestAnimationFrame(step);
    else setTimeout(dismiss, 120);
  }
  requestAnimationFrame(step);
}

// ---------- MINIMALIST TRAILING CURSOR RING ----------
const cursorRing = document.getElementById('cursorRing');
const cursorRingLabel = document.getElementById('cursorRingLabel');
let ringX = -100, ringY = -100, ringReady = false;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer && cursorRing) {
  window.addEventListener('mousemove', (e) => {
    if (!ringReady) {
      ringX = e.clientX;
      ringY = e.clientY;
      ringReady = true;
      cursorRing.classList.add('is-visible');
    }
    const t = e.target;
    const isHero3d = t && t.closest && t.closest('#hero3dCanvas');
    const isProjRow = t && t.closest && t.closest('#projectList article');
    const isInteractive = t && t.closest && t.closest('a, button, input, textarea, [role="button"]');
    if (isHero3d) {
      cursorRing.classList.add('is-labeled');
      cursorRing.classList.remove('is-hover');
      if (cursorRingLabel) cursorRingLabel.textContent = 'DRAG';
    } else if (isProjRow) {
      cursorRing.classList.add('is-labeled');
      cursorRing.classList.remove('is-hover');
      if (cursorRingLabel) cursorRingLabel.textContent = 'VIEW';
    } else if (isInteractive) {
      cursorRing.classList.remove('is-labeled');
      cursorRing.classList.add('is-hover');
    } else {
      cursorRing.classList.remove('is-labeled', 'is-hover');
    }
  }, { passive: true });
  document.addEventListener('mouseleave', () => cursorRing.classList.remove('is-visible'));
  document.addEventListener('mouseenter', () => { if (ringReady) cursorRing.classList.add('is-visible'); });
}

function initScrollFeatures() {
  const bar = document.getElementById('scrollProgress');
  const header = document.getElementById('mainHeader');
  const heroWrap = document.getElementById('hero3dWrap');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const quoteEl = document.getElementById('personalQuote');
  let quoteWords = [];
  if (quoteEl && !quoteEl.dataset.split) {
    quoteEl.dataset.split = '1';
    const words = quoteEl.textContent.trim().split(/\s+/);
    quoteEl.innerHTML = words.map(w => `<span class="quote-word">${w}</span>`).join(' ');
    quoteWords = Array.from(quoteEl.querySelectorAll('.quote-word'));
  }

  let scrollTicking = false;
  const updateScroll = () => {
    scrollTicking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const pct = max > 0 ? (y / max) * 100 : 0;
    if (bar) bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (heroWrap && !reduceMotion && y < vh) {
      heroWrap.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
    }
    if (quoteEl && quoteWords.length) {
      if (reduceMotion) {
        quoteWords.forEach(w => w.classList.add('is-lit'));
      } else {
        const rect = quoteEl.getBoundingClientRect();
        if (rect.top < vh + 120 && rect.bottom > -120) {
          const prog = Math.max(0, Math.min(1, (vh * 0.84 - rect.top) / (vh * 0.48)));
          const litCount = Math.round(prog * quoteWords.length);
          for (let i = 0; i < quoteWords.length; i++) {
            quoteWords[i].classList.toggle('is-lit', i < litCount);
          }
        }
      }
    }
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  const els = document.querySelectorAll('.reveal-el');
  const hairlines = document.querySelectorAll('.hairline-section');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('reveal-el')) entry.target.classList.add('is-visible');
          if (entry.target.classList.contains('hairline-section')) entry.target.classList.add('is-drawn');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    hairlines.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('is-visible'));
    hairlines.forEach(el => el.classList.add('is-drawn'));
  }
}

// ---------- CLOCK ----------
function updateClock() {
  const str = new Date().toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila', hour12: false });
  const fc = document.getElementById('footerClock');
  const oc = document.getElementById('overlayClock');
  if (fc) fc.textContent = str;
  if (oc) oc.textContent = str;
}

// ---------- CACHED GITHUB STATS (6-HOUR LOCALSTORAGE TTL) ----------
const GH_CACHE_KEY = 'weigo_gh_stats_v1';
const githubStats = {};

function fetchGitHubStats() {
  const ttl = SITE_CONFIG.GITHUB_CACHE_TTL_MS || 21600000;
  try {
    const raw = localStorage.getItem(GH_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.ts && (Date.now() - parsed.ts < ttl) && parsed.data) {
        Object.assign(githubStats, parsed.data);
        return;
      }
    }
  } catch (_) {}

  const repos = PROJECTS.filter(p => p.repo).map(p => p.repo);
  Promise.all(
    repos.map(repo =>
      fetch(`https://api.github.com/repos/${repo}`)
        .then(r => (r.ok ? r.json() : null))
        .then(data => {
          if (data && typeof data.stargazers_count === 'number') {
            githubStats[repo] = {
              stars: data.stargazers_count,
              lang: data.language || ''
            };
          }
        })
        .catch(() => {})
    )
  ).then(() => {
    if (Object.keys(githubStats).length > 0) {
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: githubStats }));
      } catch (_) {}
    }
  });
}

// ---------- INIT ----------
function boot() {
  initParticles();
  resizeBgCanvas();
  resizeHero3D();
  runIntroCurtain();
  initScrollFeatures();
  renderProjects();
  moveFilterIndicator(document.querySelector('.filter-tab[data-filter="all"]'));
  bindDecryptHover();
  bindMagnetButtons();
  updateClock();
  setInterval(updateClock, 1000);
  animRafId = requestAnimationFrame(animate);

  // Defer non-critical network fetches until browser is idle
  const runDeferred = () => {
    ensurePreviewImagesLoaded();
    fetchGitHubStats();
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(runDeferred, { timeout: 1500 });
  } else {
    setTimeout(runDeferred, 350);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

window.addEventListener('load', () => {
  moveFilterIndicator(document.querySelector(`.filter-tab[data-filter="${activeFilter}"]`));
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    resizeBgCanvas();
    resizeHero3D();
    moveFilterIndicator(document.querySelector(`.filter-tab[data-filter="${activeFilter}"]`));
  }, 100);
}, { passive: true });

// Morphing Filter Indicator
function moveFilterIndicator(btn) {
  const ind = document.getElementById('filterIndicator');
  if (!ind || !btn) return;
  ind.style.left = btn.offsetLeft + 'px';
  ind.style.width = btn.offsetWidth + 'px';
}

document.getElementById('filterBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-tab');
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  document.querySelectorAll('.filter-tab').forEach(b => {
    const active = b.dataset.filter === activeFilter;
    b.setAttribute('aria-selected', active ? 'true' : 'false');
    b.className = active
      ? 'filter-tab whitespace-nowrap text-current font-medium pb-1.5'
      : 'filter-tab whitespace-nowrap text-zinc-500 hover:text-current pb-1.5';
  });
  moveFilterIndicator(btn);
  renderProjects();
});

// React Bits Glide Select Dropdown (with ARIA + Keyboard Support)
const glideTrigger = document.getElementById('glideTrigger');
const glideMenu = document.getElementById('glideMenu');
const glideChevron = document.getElementById('glideChevron');
const glideValue = document.getElementById('glideValue');
const briefTypeInput = document.getElementById('briefType');
const glideOptions = Array.from(document.querySelectorAll('.glide-opt'));

function setGlideOpen(open) {
  glideMenu.classList.toggle('is-open', open);
  glideTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  glideChevron.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
}

function selectGlideOption(opt) {
  const val = opt.dataset.option;
  glideValue.textContent = val;
  briefTypeInput.value = val;
  glideOptions.forEach(o => {
    const selected = o === opt;
    o.setAttribute('aria-selected', selected ? 'true' : 'false');
    o.classList.toggle('text-zinc-200', selected);
    o.classList.toggle('text-zinc-400', !selected);
  });
  setGlideOpen(false);
  glideTrigger.focus({ preventScroll: true });
}

glideTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const nextOpen = !glideMenu.classList.contains('is-open');
  setGlideOpen(nextOpen);
  if (nextOpen) {
    const current = glideOptions.find(o => o.getAttribute('aria-selected') === 'true') || glideOptions[0];
    requestAnimationFrame(() => current && current.focus({ preventScroll: true }));
  }
});

glideTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    setGlideOpen(true);
    const current = glideOptions.find(o => o.getAttribute('aria-selected') === 'true') || glideOptions[0];
    requestAnimationFrame(() => current && current.focus({ preventScroll: true }));
  }
});

glideOptions.forEach((opt, idx) => {
  opt.addEventListener('click', () => selectGlideOption(opt));
  opt.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      glideOptions[(idx + 1) % glideOptions.length].focus({ preventScroll: true });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      glideOptions[(idx - 1 + glideOptions.length) % glideOptions.length].focus({ preventScroll: true });
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      setGlideOpen(false);
      glideTrigger.focus({ preventScroll: true });
    }
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('#glideSelectWrap')) {
    setGlideOpen(false);
  }
});

// Theme (Circular View Transition wipe from button origin) & Morphing Overlay Menu
document.getElementById('themeToggle').addEventListener('click', (e) => {
  const nextDark = !document.documentElement.classList.contains('dark');
  if (!document.startViewTransition || reduceMotionGlobal) {
    applyTheme(nextDark);
    return;
  }
  const rect = e.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width * 0.5;
  const y = rect.top + rect.height * 0.5;
  const endR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(() => applyTheme(nextDark));
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endR}px at ${x}px ${y}px)`] },
      { duration: 540, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => {});
});

document.getElementById('menuOpenBtn').addEventListener('click', (e) => {
  openOverlay('overlayMenu', e.currentTarget);
});
document.getElementById('menuCloseBtn').addEventListener('click', () => closeModal('overlayMenu'));
document.querySelectorAll('.overlay-link').forEach(link => {
  link.addEventListener('click', () => closeModal('overlayMenu', { restoreFocus: false }));
});

// Lab Controls
const labToggleBtn = document.getElementById('labToggleBtn');
const labDrawer = document.getElementById('labDrawer');
labToggleBtn.addEventListener('click', () => {
  const hidden = labDrawer.classList.toggle('hidden');
  labToggleBtn.setAttribute('aria-expanded', hidden ? 'false' : 'true');
});
document.getElementById('labCloseBtn').addEventListener('click', () => {
  labDrawer.classList.add('hidden');
  labToggleBtn.setAttribute('aria-expanded', 'false');
  labToggleBtn.focus({ preventScroll: true });
});
document.getElementById('ctrlSpeed').addEventListener('input', (e) => {
  bgConfig.speed = parseFloat(e.target.value);
  document.getElementById('valSpeed').textContent = bgConfig.speed.toFixed(1) + 'x';
});
document.getElementById('ctrlParticles').addEventListener('input', (e) => {
  bgConfig.particleCount = parseInt(e.target.value, 10);
  document.getElementById('valParticles').textContent = bgConfig.particleCount;
});
document.getElementById('ctrlGrain').addEventListener('input', (e) => {
  const val = parseFloat(e.target.value);
  document.documentElement.style.setProperty('--grain-opacity', (val / 100).toFixed(3));
  document.getElementById('valGrain').textContent = val.toFixed(1) + '%';
});

// Copy & Modals
document.getElementById('copyEmailBtn').addEventListener('click', () => copyText(SITE_CONFIG.CONTACT_EMAIL, 'Email copied'));
document.getElementById('overlayCopyEmail').addEventListener('click', () => copyText(SITE_CONFIG.CONTACT_EMAIL, 'Email copied'));
document.getElementById('copyPhoneBtn').addEventListener('click', () => copyText(SITE_CONFIG.CONTACT_PHONE_COPY, 'Phone number copied'));
document.getElementById('modalCloseBtn').addEventListener('click', () => closeModal('projectModal'));
document.getElementById('projectModal').addEventListener('click', (e) => { if (e.target.id === 'projectModal') closeModal('projectModal'); });

const openBrief = (e) => openOverlay('briefModal', e.currentTarget);
document.getElementById('openBriefHero').addEventListener('click', openBrief);
document.getElementById('openBriefFooter').addEventListener('click', openBrief);
document.getElementById('briefCloseBtn').addEventListener('click', () => closeModal('briefModal'));
document.getElementById('briefModal').addEventListener('click', (e) => { if (e.target.id === 'briefModal') closeModal('briefModal'); });

// Printable CV Modal bindings
const openCv = (e) => {
  const trigger = e.currentTarget;
  closeModal('overlayMenu', { restoreFocus: false });
  openOverlay('cvModal', trigger);
};
['openCvHero', 'openCvOverlay', 'openCvAbout', 'openCvFooter'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openCv);
});
document.getElementById('cvCloseBtn').addEventListener('click', () => closeModal('cvModal'));
document.getElementById('cvModal').addEventListener('click', (e) => { if (e.target.id === 'cvModal') closeModal('cvModal'); });
document.getElementById('cvPrintBtn').addEventListener('click', () => {
  window.print();
});

// Hardened Project Brief Delivery (Web3Forms / Formspree / Custom Webhook + Safe Fallback)
document.getElementById('briefForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const botField = document.getElementById('briefBotcheck');
  if (botField && botField.value) return;

  const submitBtn = document.getElementById('briefSubmitBtn');
  const origLabel = submitBtn ? submitBtn.textContent : 'Send Brief';
  const name = document.getElementById('briefName').value.trim();
  const email = document.getElementById('briefEmail').value.trim();
  const focus = document.getElementById('briefType').value;
  const notes = document.getElementById('briefMsg').value.trim();
  const summary = `Project Brief from ${name} (${email})\nFocus: ${focus}\n\n${notes}`;

  const endpoint = SITE_CONFIG.WEB3FORMS_ACCESS_KEY
    ? 'https://api.web3forms.com/submit'
    : SITE_CONFIG.FORM_ENDPOINT;

  if (endpoint) {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    try {
      const payload = SITE_CONFIG.WEB3FORMS_ACCESS_KEY
        ? {
            access_key: SITE_CONFIG.WEB3FORMS_ACCESS_KEY,
            subject: `[weigodev] ${focus} — ${name}`,
            from_name: name,
            email,
            focus,
            message: notes
          }
        : { name, email, focus, notes };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        e.target.reset();
        selectGlideOption(glideOptions[0]);
        closeModal('briefModal');
        showToast('Brief delivered to Andrei!');
        return;
      }
      showToast('Delivery failed — copying brief to clipboard');
    } catch (_) {
      showToast('Network error — copying brief to clipboard');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
    }
  }

  copyText(summary, 'Brief copied · Opening email client');
  const subject = encodeURIComponent(`[weigodev] ${focus} — ${name}`);
  const body = encodeURIComponent(summary);
  window.location.href = `mailto:${SITE_CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  closeModal('briefModal');
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (glideMenu.classList.contains('is-open')) {
      setGlideOpen(false);
      glideTrigger.focus({ preventScroll: true });
      return;
    }
    const top = getTopOpenOverlay();
    if (top) {
      closeModal(top.id);
    }
  }
});

// Interactive Portrait 3D Tilt + Candid Scroll Parallax & Touch Color Toggle
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const portraitEl = document.querySelector('.portrait-reveal');
  if (portraitEl) {
    const portraitColorHint = document.getElementById('portraitColorHint');
    const togglePortraitColor = () => {
      const active = portraitEl.classList.toggle('is-color');
      portraitEl.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (portraitColorHint) {
        portraitColorHint.textContent = active ? '· Color' : '· Tap for color';
      }
    };
    portraitEl.addEventListener('click', togglePortraitColor);
    portraitEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePortraitColor();
      }
    });
  }
  const portraitStage = portraitEl ? portraitEl.querySelector('.portrait-stage') : null;
  if (portraitEl && portraitStage && hasFinePointer && !reduced) {
    portraitEl.addEventListener('mousemove', (e) => {
      const r = portraitStage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rotY = (x - 0.5) * 9;
      const rotX = (0.5 - y) * 7;
      portraitStage.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      portraitStage.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      portraitStage.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });
    portraitEl.addEventListener('mouseleave', () => {
      portraitStage.style.transform = 'rotateX(0deg) rotateY(0deg)';
      portraitStage.style.setProperty('--mx', '50%');
      portraitStage.style.setProperty('--my', '50%');
    });
  }

  const candidCards = Array.from(document.querySelectorAll('.candid-card'));
  candidCards.forEach(card => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-pressed', 'false');
    const toggleCandidColor = () => {
      const isNowColor = card.classList.toggle('is-color');
      card.classList.toggle('is-mono-override', !isNowColor);
      card.setAttribute('aria-pressed', isNowColor ? 'true' : 'false');
    };
    card.addEventListener('click', toggleCandidColor);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCandidColor();
      }
    });
    if (hasFinePointer) {
      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-mono-override');
      });
    }
  });

  if (candidCards.length && !reduced) {
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      candidCards.forEach((card, i) => {
        const img = card.querySelector('.candid-img');
        if (!img) return;
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const progress = ((rect.top + rect.height * 0.5) / vh) - 0.5;
        const offset = progress * (i % 2 === 0 ? -18 : -24);
        img.style.setProperty('--py', offset.toFixed(1) + 'px');
      });
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    }, { passive: true });
    updateParallax();
  }
})();
