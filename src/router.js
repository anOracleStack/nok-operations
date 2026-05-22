/* — N o K — Hash Router */

export class Router {
  constructor(routes, container) {
    this.routes = routes;
    this.container = container;
    this.currentRoute = null;

    window.addEventListener('hashchange', () => this.resolve());
    window.addEventListener('load', () => this.resolve());
  }

  resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const route = this.routes[hash] || this.routes['/'];

    if (this.currentRoute === hash) return;
    this.currentRoute = hash;

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.route === hash);
    });

    // Render page
    const content = route();
    this.container.innerHTML = content;

    // Scroll to top
    this.container.scrollTop = 0;
    window.scrollTo(0, 0);

    // Initialize reveals
    requestAnimationFrame(() => this.initReveals());

    // Initialize interactive components
    requestAnimationFrame(() => this.initInteractive());
  }

  initReveals() {
    const reveals = this.container.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), idx * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
  }

  initInteractive() {
    // Sub-nav tabs
    this.container.querySelectorAll('.sub-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.group;
        const target = btn.dataset.tab;
        // Deactivate siblings
        this.container.querySelectorAll(`.sub-nav-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
        this.container.querySelectorAll(`.tab-content[data-group="${group}"]`).forEach(t => t.classList.remove('active'));
        // Activate target
        btn.classList.add('active');
        const tabEl = this.container.querySelector(`#${target}`);
        if (tabEl) tabEl.classList.add('active');
      });
    });

    // Accordions
    this.container.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        header.closest('.accordion-item').classList.toggle('open');
      });
    });

    // Cost calculator
    this.initCalculator();

    // Jukebox
    this.initJukebox();

    // Catalog search
    this.initSearch();
  }

  initCalculator() {
    const checkboxes = this.container.querySelectorAll('.calc-checkbox');
    const totalEl = this.container.querySelector('#calc-total');
    if (!checkboxes.length || !totalEl) return;

    const update = () => {
      let total = 0;
      checkboxes.forEach(cb => {
        if (cb.checked) total += parseFloat(cb.dataset.cost || 0);
      });
      totalEl.textContent = `$${total.toFixed(0)}/mo`;
    };

    checkboxes.forEach(cb => cb.addEventListener('change', update));
    update();
  }

  initJukebox() {
    const btns = this.container.querySelectorAll('.juke-btn');
    const titleEl = this.container.querySelector('#juke-title');
    const genreEl = this.container.querySelector('#juke-genre');
    if (!btns.length || !titleEl) return;

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        titleEl.style.opacity = '0';
        genreEl.style.opacity = '0';
        setTimeout(() => {
          titleEl.textContent = btn.dataset.title || titleEl.textContent;
          genreEl.textContent = btn.dataset.genre || genreEl.textContent;
          titleEl.style.opacity = '1';
          genreEl.style.opacity = '1';
        }, 200);
        // Randomize waveform
        this.container.querySelectorAll('.wave-bar').forEach(bar => {
          bar.style.animationDuration = (0.7 + Math.random() * 0.7) + 's';
        });
      });
    });
  }

  initSearch() {
    const inputs = this.container.querySelectorAll('.search-input');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        const query = input.value.toLowerCase();
        const targetId = input.dataset.target;
        const items = this.container.querySelectorAll(`#${targetId} .catalog-item`);
        items.forEach(item => {
          const text = item.textContent.toLowerCase();
          item.style.display = text.includes(query) ? '' : 'none';
        });
      });
    });

    // Filter buttons
    this.container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.filterGroup;
        const value = btn.dataset.filter;
        // Toggle active
        this.container.querySelectorAll(`.filter-btn[data-filter-group="${group}"]`).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        // Filter items
        const targetId = btn.dataset.target;
        const items = this.container.querySelectorAll(`#${targetId} .catalog-item`);
        items.forEach(item => {
          if (value === 'all' || item.dataset.tier === value || item.dataset.genre === value || item.dataset.category === value) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  navigate(hash) {
    window.location.hash = hash;
  }
}
