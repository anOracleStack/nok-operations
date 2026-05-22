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

    // Web Audio context (lazy init on first user gesture)
    let audioCtx = null;
    let currentLoop = null;
    let isPlaying = false;

    // Genre sound definitions — notes as frequencies (Hz)
    const genres = {
      JAZZ: {
        wave: 'triangle',
        notes: [261.6, 311.1, 349.2, 392.0, 440.0, 349.2, 311.1, 261.6],
        tempo: 320,
        gain: 0.12,
        filterFreq: 800,
        detune: 5,
      },
      SYNTH: {
        wave: 'sawtooth',
        notes: [164.8, 196.0, 220.0, 261.6, 329.6, 261.6, 220.0, 196.0],
        tempo: 200,
        gain: 0.08,
        filterFreq: 1200,
        detune: 15,
      },
      SOUL: {
        wave: 'sine',
        notes: [293.7, 349.2, 392.0, 440.0, 523.3, 440.0, 392.0, 349.2],
        tempo: 280,
        gain: 0.14,
        filterFreq: 1000,
        detune: 3,
      },
      ORCH: {
        wave: 'triangle',
        notes: [196.0, 246.9, 293.7, 349.2, 392.0, 440.0, 392.0, 349.2],
        tempo: 400,
        gain: 0.10,
        filterFreq: 2000,
        detune: 8,
      },
      'LO-FI': {
        wave: 'sine',
        notes: [220.0, 261.6, 293.7, 329.6, 293.7, 261.6, 220.0, 196.0],
        tempo: 350,
        gain: 0.11,
        filterFreq: 600,
        detune: 2,
      },
      BOSSA: {
        wave: 'triangle',
        notes: [329.6, 392.0, 440.0, 523.3, 587.3, 523.3, 440.0, 392.0],
        tempo: 260,
        gain: 0.12,
        filterFreq: 900,
        detune: 4,
      },
    };

    const playNote = (ctx, freq, startTime, duration, config) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = config.wave;
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(config.detune, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(config.filterFreq, startTime);
      filter.Q.setValueAtTime(1, startTime);

      // ADSR envelope
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(config.gain, startTime + 0.04);
      gainNode.gain.setValueAtTime(config.gain * 0.8, startTime + duration * 0.3);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration - 0.02);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    const playSequence = (genreName) => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      // Stop previous loop
      if (currentLoop) {
        clearTimeout(currentLoop);
        currentLoop = null;
      }
      isPlaying = true;

      const config = genres[genreName] || genres.JAZZ;
      const noteDuration = config.tempo / 1000;
      let loopCount = 0;

      const loop = () => {
        if (!isPlaying || loopCount > 3) return; // Play 4 loops then stop
        const now = audioCtx.currentTime;
        config.notes.forEach((freq, i) => {
          playNote(audioCtx, freq, now + i * noteDuration, noteDuration * 0.9, config);
          // Add subtle harmony note (fifth above, quieter)
          if (i % 2 === 0) {
            playNote(audioCtx, freq * 1.5, now + i * noteDuration, noteDuration * 0.7, {
              ...config,
              gain: config.gain * 0.3,
            });
          }
        });
        loopCount++;
        currentLoop = setTimeout(loop, config.notes.length * config.tempo);
      };
      loop();
    };

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Fade text transition
        titleEl.style.opacity = '0';
        genreEl.style.opacity = '0';
        setTimeout(() => {
          titleEl.textContent = btn.dataset.title || titleEl.textContent;
          genreEl.textContent = btn.dataset.genre || genreEl.textContent;
          titleEl.style.opacity = '1';
          genreEl.style.opacity = '1';
        }, 200);

        // Randomize waveform bars
        this.container.querySelectorAll('.wave-bar').forEach(bar => {
          bar.style.animationDuration = (0.7 + Math.random() * 0.7) + 's';
        });

        // Play audio
        playSequence(btn.textContent.trim());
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
