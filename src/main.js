/* — N o K — Main Entry Point */
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import { Router } from './router.js';

// Page imports
import home from './pages/home.js';
import book1 from './pages/book1-foundation.js';
import book2 from './pages/book2-architecture.js';
import book3 from './pages/book3-operations.js';
import book4 from './pages/book4-distribution.js';
import book5 from './pages/book5-production.js';
import book6 from './pages/book6-catalog.js';
import book7 from './pages/book7-business.js';
import book8 from './pages/book8-infrastructure.js';
import book9 from './pages/book9-voice.js';
import book10 from './pages/book10-execution.js';
import appendices from './pages/appendices.js';

/* ═══ NAVIGATION DATA ═══ */
const NAV_ITEMS = [
  { route: '/', icon: '🗝️', label: 'Entrance', group: '' },
  { route: '/book1', icon: 'I', label: 'The Foundation', group: 'BOOKS' },
  { route: '/book2', icon: 'II', label: 'The Architecture', group: 'BOOKS' },
  { route: '/book3', icon: 'III', label: 'The Operations', group: 'BOOKS' },
  { route: '/book4', icon: 'IV', label: 'The Distribution', group: 'BOOKS' },
  { route: '/book5', icon: 'V', label: 'The Production', group: 'BOOKS' },
  { route: '/book6', icon: 'VI', label: 'The Catalog', group: 'BOOKS' },
  { route: '/book7', icon: 'VII', label: 'The Business', group: 'BOOKS' },
  { route: '/book8', icon: 'VIII', label: 'The Infrastructure', group: 'BOOKS' },
  { route: '/book9', icon: 'IX', label: 'The Voice', group: 'BOOKS' },
  { route: '/book10', icon: 'X', label: 'The Execution', group: 'BOOKS' },
  { route: '/appendices', icon: '⧫', label: 'Appendices', group: 'REFERENCE' },
];

/* ═══ ROUTES ═══ */
const routes = {
  '/': home,
  '/book1': book1,
  '/book2': book2,
  '/book3': book3,
  '/book4': book4,
  '/book5': book5,
  '/book6': book6,
  '/book7': book7,
  '/book8': book8,
  '/book9': book9,
  '/book10': book10,
  '/appendices': appendices,
};

/* ═══ INIT ═══ */
function init() {
  buildNavigation();
  setupPreloader();
  setupMobileMenu();
  setupParallaxSmoke();
}

/* ═══ BUILD SIDEBAR NAVIGATION ═══ */
function buildNavigation() {
  const nav = document.getElementById('sidebarNav');
  let currentGroup = '';
  let html = '';

  NAV_ITEMS.forEach(item => {
    if (item.group && item.group !== currentGroup) {
      currentGroup = item.group;
      html += `<div class="nav-group"><div class="nav-group-label">${currentGroup}</div>`;
    }
    html += `
      <a class="nav-item" data-route="${item.route}" href="#${item.route}">
        <span class="nav-num">${item.icon}</span>
        <span>${item.label}</span>
      </a>`;
  });
  html += '</div>';
  nav.innerHTML = html;
}

/* ═══ PRELOADER — KNOCK SEQUENCE ═══ */
function setupPreloader() {
  const preloader = document.getElementById('preloader');
  const door = document.getElementById('door');
  const appShell = document.getElementById('app-shell');
  let entered = false;

  function enter() {
    if (entered) return;
    entered = true;

    // Show knock indicator
    const indicator = document.getElementById('knockIndicator');
    indicator.classList.add('show');
    
    // Animate knock dots sequentially
    const dots = indicator.querySelectorAll('.knock-dot');
    dots.forEach((dot, i) => {
      setTimeout(() => dot.classList.add('active'), i === 0 ? 0 : i === 1 ? 500 : 650);
    });

    // Door opens
    setTimeout(() => {
      door.classList.add('opening');
    }, 1200);

    // Reveal app
    setTimeout(() => {
      preloader.classList.add('hidden');
      appShell.classList.remove('hidden');
      document.body.style.overflow = '';

      // Initialize router
      const container = document.getElementById('app');
      const router = new Router(routes, container);
      router.resolve();
    }, 1800);
  }

  // Click or touch to enter
  preloader.addEventListener('click', enter);
  preloader.addEventListener('touchstart', enter, { passive: true });

  // Keyboard enter
  document.addEventListener('keydown', (e) => {
    if (!entered && (e.key === 'Enter' || e.key === ' ')) enter();
  });

  // Auto-enter after 7 seconds
  setTimeout(() => { if (!entered) enter(); }, 7000);

  // Prevent scroll while preloader visible
  document.body.style.overflow = 'hidden';
}

/* ═══ MOBILE MENU ═══ */
function setupMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  let overlay = null;

  hamburger.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    hamburger.classList.toggle('active');

    if (isOpen) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay show';
      overlay.addEventListener('click', closeMenu);
      document.body.appendChild(overlay);
    } else {
      closeMenu();
    }
  });

  // Close menu on nav click
  sidebar.addEventListener('click', (e) => {
    if (e.target.closest('.nav-item')) closeMenu();
  });

  function closeMenu() {
    sidebar.classList.remove('open');
    hamburger.classList.remove('active');
    if (overlay) { overlay.remove(); overlay = null; }
  }

  // Escape key closes
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ═══ PARALLAX SMOKE ═══ */
function setupParallaxSmoke() {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelectorAll('.smoke').forEach((smoke, i) => {
      const speed = (i + 1) * 0.4;
      smoke.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });
}

// Boot
init();
