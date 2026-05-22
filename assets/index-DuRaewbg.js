(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e,t){this.routes=e,this.container=t,this.currentRoute=null,window.addEventListener(`hashchange`,()=>this.resolve()),window.addEventListener(`load`,()=>this.resolve())}resolve(){let e=window.location.hash.slice(1)||`/`,t=this.routes[e]||this.routes[`/`];if(this.currentRoute===e)return;this.currentRoute=e,document.querySelectorAll(`.nav-item`).forEach(t=>{t.classList.toggle(`active`,t.dataset.route===e)});let n=t();this.container.innerHTML=n,this.container.scrollTop=0,window.scrollTo(0,0),requestAnimationFrame(()=>this.initReveals()),requestAnimationFrame(()=>this.initInteractive())}initReveals(){let e=this.container.querySelectorAll(`.reveal`);if(!e.length)return;let t=new IntersectionObserver(e=>{e.forEach((e,n)=>{e.isIntersecting&&(setTimeout(()=>e.target.classList.add(`visible`),n*60),t.unobserve(e.target))})},{threshold:.1});e.forEach(e=>t.observe(e))}initInteractive(){this.container.querySelectorAll(`.sub-nav-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.group,n=e.dataset.tab;this.container.querySelectorAll(`.sub-nav-btn[data-group="${t}"]`).forEach(e=>e.classList.remove(`active`)),this.container.querySelectorAll(`.tab-content[data-group="${t}"]`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let r=this.container.querySelector(`#${n}`);r&&r.classList.add(`active`)})}),this.container.querySelectorAll(`.accordion-header`).forEach(e=>{e.addEventListener(`click`,()=>{e.closest(`.accordion-item`).classList.toggle(`open`)})}),this.initCalculator(),this.initJukebox(),this.initSearch()}initCalculator(){let e=this.container.querySelectorAll(`.calc-checkbox`),t=this.container.querySelector(`#calc-total`);if(!e.length||!t)return;let n=()=>{let n=0;e.forEach(e=>{e.checked&&(n+=parseFloat(e.dataset.cost||0))}),t.textContent=`$${n.toFixed(0)}/mo`};e.forEach(e=>e.addEventListener(`change`,n)),n()}initJukebox(){let e=this.container.querySelectorAll(`.juke-btn`),t=this.container.querySelector(`#juke-title`),n=this.container.querySelector(`#juke-genre`);if(!e.length||!t)return;let r=null,i=null,a=!1,o={JAZZ:{wave:`triangle`,notes:[261.6,311.1,349.2,392,440,349.2,311.1,261.6],tempo:320,gain:.12,filterFreq:800,detune:5},SYNTH:{wave:`sawtooth`,notes:[164.8,196,220,261.6,329.6,261.6,220,196],tempo:200,gain:.08,filterFreq:1200,detune:15},SOUL:{wave:`sine`,notes:[293.7,349.2,392,440,523.3,440,392,349.2],tempo:280,gain:.14,filterFreq:1e3,detune:3},ORCH:{wave:`triangle`,notes:[196,246.9,293.7,349.2,392,440,392,349.2],tempo:400,gain:.1,filterFreq:2e3,detune:8},"LO-FI":{wave:`sine`,notes:[220,261.6,293.7,329.6,293.7,261.6,220,196],tempo:350,gain:.11,filterFreq:600,detune:2},BOSSA:{wave:`triangle`,notes:[329.6,392,440,523.3,587.3,523.3,440,392],tempo:260,gain:.12,filterFreq:900,detune:4}},s=(e,t,n,r,i)=>{let a=e.createOscillator(),o=e.createGain(),s=e.createBiquadFilter();a.type=i.wave,a.frequency.setValueAtTime(t,n),a.detune.setValueAtTime(i.detune,n),s.type=`lowpass`,s.frequency.setValueAtTime(i.filterFreq,n),s.Q.setValueAtTime(1,n),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i.gain,n+.04),o.gain.setValueAtTime(i.gain*.8,n+r*.3),o.gain.linearRampToValueAtTime(0,n+r-.02),a.connect(s),s.connect(o),o.connect(e.destination),a.start(n),a.stop(n+r)},c=e=>{r||=new(window.AudioContext||window.webkitAudioContext),i&&=(clearTimeout(i),null),a=!0;let t=o[e]||o.JAZZ,n=t.tempo/1e3,c=0,l=()=>{if(!a||c>3)return;let e=r.currentTime;t.notes.forEach((i,a)=>{s(r,i,e+a*n,n*.9,t),a%2==0&&s(r,i*1.5,e+a*n,n*.7,{...t,gain:t.gain*.3})}),c++,i=setTimeout(l,t.notes.length*t.tempo)};l()};e.forEach(r=>{r.addEventListener(`click`,()=>{e.forEach(e=>e.classList.remove(`active`)),r.classList.add(`active`),t.style.opacity=`0`,n.style.opacity=`0`,setTimeout(()=>{t.textContent=r.dataset.title||t.textContent,n.textContent=r.dataset.genre||n.textContent,t.style.opacity=`1`,n.style.opacity=`1`},200),this.container.querySelectorAll(`.wave-bar`).forEach(e=>{e.style.animationDuration=.7+Math.random()*.7+`s`}),c(r.textContent.trim())})})}initSearch(){this.container.querySelectorAll(`.search-input`).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.value.toLowerCase(),n=e.dataset.target;this.container.querySelectorAll(`#${n} .catalog-item`).forEach(e=>{let n=e.textContent.toLowerCase();e.style.display=n.includes(t)?``:`none`})})}),this.container.querySelectorAll(`.filter-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.filterGroup,n=e.dataset.filter;this.container.querySelectorAll(`.filter-btn[data-filter-group="${t}"]`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let r=e.dataset.target;this.container.querySelectorAll(`#${r} .catalog-item`).forEach(e=>{n===`all`||e.dataset.tier===n||e.dataset.genre===n||e.dataset.category===n?e.style.display=``:e.style.display=`none`})})})}navigate(e){window.location.hash=e}};function t(e,t,n={}){let{compact:r,highlight:i}=n;return`
    <div class="table-wrapper">
      <table class="noir-table${r?` compact`:``}">
        <thead><tr>${e.map(e=>`<th>${e}</th>`).join(``)}</tr></thead>
        <tbody>${t.map(e=>`<tr>${e.map((e,t)=>`<td${t===0&&i!==!1?` class="cell-highlight"`:``}>${e}</td>`).join(``)}</tr>`).join(``)}</tbody>
      </table>
    </div>`}function n(e,t,n=``){return`
    <div class="doctrine-card reveal">
      <div class="doctrine-num">— ${e} —</div>
      <div class="doctrine-text">${t}</div>
      ${n?`<div class="doctrine-desc">${n}</div>`:``}
    </div>`}function r(e,t=``){return`
    <div class="noir-quote reveal">
      ${e}
      ${t?`<span class="attribution">— ${t} —</span>`:``}
    </div>`}function i(e,t){return`
    <div class="noir-warning reveal">
      <div class="noir-warning-title">${e}</div>
      ${typeof t==`string`?`<p>${t}</p>`:t}
    </div>`}function a(e,t){return`
    <div class="stat-card">
      <div class="stat-label">${e}</div>
      <div class="stat-value">${t}</div>
    </div>`}function o(e,t){return`
    <div class="voice-card reveal">
      <div class="voice-scenario">— ${e} —</div>
      <div class="voice-line">${t}</div>
    </div>`}function s(e,t,n,r){return`
    <div class="swatch reveal">
      <div class="swatch-color" style="background:${t};"></div>
      <div class="swatch-info">
        <div class="swatch-name">${n}</div>
        <div class="swatch-hex">${t}</div>
        <div class="swatch-usage">${r}</div>
      </div>
    </div>`}function c(e,t){return`
    <div class="accordion-item">
      <button class="accordion-header">${e}</button>
      <div class="accordion-body">
        <div class="accordion-body-inner">${t}</div>
      </div>
    </div>`}function l(e,t){return`<div class="sub-nav">${t.map((t,n)=>`<button class="sub-nav-btn${n===0?` active`:``}" data-group="${e}" data-tab="${e}-${n}">${t.label}</button>`).join(``)}</div>${t.map((t,n)=>`<div class="tab-content${n===0?` active`:``}" data-group="${e}" id="${e}-${n}">${t.content}</div>`).join(``)}`}function u(e,t,n){return`
    <div class="funnel-row reveal">
      <div class="funnel-platform">${e}</div>
      <div class="funnel-role">"${t}"</div>
      <div class="funnel-function">${n}</div>
    </div>`}function d(e,t,n,r){return`
    <div class="cal-day ${r} reveal">
      <div class="cal-day-name">${e}</div>
      <div class="cal-day-type">${t}</div>
      <div class="cal-day-tag">— ${n} —</div>
    </div>`}function ee(){return`
    <div class="page" id="page-home">

      <!-- HERO -->
      <div class="page-hero">
        <div class="container" style="max-width:900px;">
          <div class="section-label reveal" style="justify-content:center;">— an Oracle Vision —</div>

          <div class="brand-mark reveal" style="font-size:var(--fs-hero);letter-spacing:clamp(8px,2vw,24px);line-height:1;margin:30px 0;text-shadow:0 0 30px rgba(201,166,107,0.3),0 0 60px rgba(201,166,107,0.15);">
            <span style="color:var(--gold);">—</span> N <span style="color:var(--gold);margin:0 .15em;"> </span> o <span style="color:var(--gold);margin:0 .15em;"> </span> K <span style="color:var(--gold);">—</span>
          </div>

          <div class="reveal" style="font-family:var(--font-body);font-style:italic;font-size:clamp(20px,3vw,32px);color:var(--gold);margin:30px 0;letter-spacing:1px;font-weight:300;">
            After 3. You know the knock.
          </div>

          ${r(`The lock on the door is heavy. Cold steel. The kind that don't care about your sob story or your resume. Inside, the air is thick with the smell of good times, down-n-outers, winners, sinners, cheap booze, cheaper women, &amp; the ozone hum of servers runnin' hot.`,`Paul "Peddy" Peddler`)}

          <div class="reveal" style="margin-top:40px;display:flex;gap:30px;justify-content:center;flex-wrap:wrap;font-size:11px;letter-spacing:3px;color:var(--gold-dim);">
            <span style="display:flex;align-items:center;gap:8px;"><span style="width:4px;height:4px;background:var(--gold);border-radius:50%;display:inline-block;"></span>@NoKafter3</span>
            <span style="display:flex;align-items:center;gap:8px;"><span style="width:4px;height:4px;background:var(--gold);border-radius:50%;display:inline-block;"></span>NoKafter3.com</span>
            <span style="display:flex;align-items:center;gap:8px;"><span style="width:4px;height:4px;background:var(--gold);border-radius:50%;display:inline-block;"></span>v 1 4 . 1</span>
          </div>
        </div>
      </div>

      <!-- QUICK REFERENCE -->
      <div class="page-section">
        <div class="container">
          <div class="section-label reveal">Quick Reference</div>
          <h2 class="section-title reveal">The <span class="accent">Essentials</span></h2>

          <div class="stat-grid reveal" style="margin-bottom:var(--space-xl);">
            ${a(`BRAND NAME`,`— N o K —`)}
            ${a(`HANDLE`,`@NoKafter3`)}
            ${a(`DOMAIN`,`NoKafter3.com`)}
            ${a(`TEXT TAGLINE`,`After 3. You know the knock.`)}
            ${a(`AUDIO TAGLINE`,`knock . . . KnocK-KNOCK`)}
            ${a(`PARENT`,`an Oracle Vision`)}
          </div>

          <!-- TWO-LANE ENGINE SUMMARY -->
          <div class="content-block reveal">
            <div class="content-block-title">The Two-Lane Engine</div>
            <div class="lane-grid" style="margin-top:var(--space-md);">
              <div class="lane growth">
                <div class="lane-num">I</div>
                <h3>GROWTH LANE</h3>
                <div class="lane-tag">attention &amp; discovery</div>
                <div class="tag-row">
                  <span class="tag-pill">MON</span>
                  <span class="tag-pill">TUE</span>
                  <span class="tag-pill">THU</span>
                </div>
                <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-small);line-height:1.6;">Song Covers — Builds Audience. Revenue goes to copyright holders via Content ID.</p>
              </div>
              <div class="lane revenue">
                <div class="lane-num">II</div>
                <h3>REVENUE LANE</h3>
                <div class="lane-tag">monetization &amp; catalog</div>
                <div class="tag-row">
                  <span class="tag-pill revenue">WED · PD</span>
                  <span class="tag-pill revenue">FRI · ORIGINALS</span>
                </div>
                <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-small);line-height:1.6;">Public Domain + Originals — Full 100% revenue. Builds defensible IP &amp; sync-ready catalog.</p>
              </div>
            </div>
          </div>

          <!-- JUKEBOX -->
          <div class="content-block reveal">
            <div class="content-block-title">The Jukebox</div>
            <div class="jukebox">
              <div class="jukebox-body">
                <div class="jukebox-screen">
                  <div class="now-playing">— NOW PLAYING —</div>
                  <div class="track-title" id="juke-title">St. James Infirmary</div>
                  <div class="track-genre" id="juke-genre">Dark Jazz Noir</div>
                  <div class="waveform">
                    ${Array.from({length:24},(e,t)=>`<div class="wave-bar" style="animation-delay:${(t*.05).toFixed(2)}s;"></div>`).join(``)}
                  </div>
                </div>
                <div class="jukebox-buttons">
                  <button class="juke-btn active" data-title="St. James Infirmary" data-genre="Dark Jazz Noir">JAZZ</button>
                  <button class="juke-btn" data-title="Wicked Game" data-genre="Synthwave">SYNTH</button>
                  <button class="juke-btn" data-title="Jolene" data-genre="Neo-Soul R&amp;B">SOUL</button>
                  <button class="juke-btn" data-title="Feeling Good" data-genre="Cinematic Orchestra">ORCH</button>
                  <button class="juke-btn" data-title="Mad World" data-genre="Lo-fi Trip-Hop">LO-FI</button>
                  <button class="juke-btn" data-title="Dreams" data-genre="Bossa Nova">BOSSA</button>
                </div>
              </div>
            </div>
          </div>

          <!-- CRITICAL WARNINGS -->
          <div class="noir-warning reveal">
            <div class="noir-warning-title">☠ CRITICAL WARNINGS</div>
            <ul>
              <li><strong>NEVER</strong> sell free-tier Suno songs commercially</li>
              <li>100% AI-generated works are <strong>NOT</strong> eligible for copyright</li>
              <li>TikTok Creator Rewards <strong>EXCLUDES</strong> AI content</li>
              <li>Content ID claims are <strong>NOT</strong> the same as copyright strikes</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- TABLE OF CONTENTS -->
      <div class="page-section">
        <div class="container">
          <div class="section-label reveal">Navigate</div>
          <h2 class="section-title reveal">Table of <span class="accent">Contents</span></h2>
          <p class="section-intro reveal">The bada-bing to the entire damn thing. Ten books. Every protocol, every workflow, every secret — organized.</p>

          <div class="card-grid">
            ${[[`I`,`The Foundation`,`Brand Identity · Peddy · Visual System · Two-Lane Engine`,`/book1`],[`II`,`The Architecture`,`Content Architecture · Platform Rules · Calendar · Publishing`,`/book2`],[`III`,`The Operations`,`PRE-POST Checklist · POST-POST · Captions · Voting System`,`/book3`],[`IV`,`The Distribution`,`Streaming Strategy · DDEX Metadata · Distribution Workflow`,`/book4`],[`V`,`The Production`,`Suno Playbook · Genre Prompts · Theme Song · AI Video`,`/book5`],[`VI`,`The Catalog`,`Cover Songs (50+) · Public Domain (75+)`,`/book6`],[`VII`,`The Business`,`Tool Stack · Marketing Spend · Revenue Model · Legal`,`/book7`],[`VIII`,`The Infrastructure`,`Database Schema · Rights Tracking · Workflow Automation`,`/book8`],[`IX`,`The Voice`,`Voice & Tone Doctrine · Brand Voice Lines`,`/book9`],[`X`,`The Execution`,`Immediate Actions · 90-Day Launch Timeline`,`/book10`]].map(([e,t,n,r])=>`
              <a href="#${r}" class="doctrine-card reveal" style="text-decoration:none;cursor:pointer;">
                <div class="doctrine-num">BOOK ${e}</div>
                <div class="doctrine-text">${t}</div>
                <div class="doctrine-desc">${n}</div>
              </a>
            `).join(``)}
          </div>

          <div style="text-align:center;margin-top:var(--space-xl);">
            <a href="#/appendices" style="font-size:var(--fs-small);letter-spacing:var(--ls-normal);color:var(--gold-dim);text-decoration:none;">⧫ Appendices A–K ⧫</a>
          </div>
        </div>
      </div>

      <!-- MISSION -->
      <div class="page-section" style="background:radial-gradient(ellipse at center,rgba(91,31,43,0.1) 0%,transparent 60%);">
        <div class="container" style="text-align:center;max-width:800px;">
          <div class="section-label reveal" style="justify-content:center;">Mission Statement</div>
          <p class="reveal" style="font-family:var(--font-body);font-style:italic;font-size:clamp(16px,2.2vw,22px);color:var(--text-secondary);line-height:1.8;margin-bottom:var(--space-lg);">
            — N o K — is an Oracle Vision, high-velocity AI-driven music syndicate moving in the shadows of a dim-lit after-hours seedy speakeasy. We are a production system turning popular hits into 3 completely different styles of music — 3 fresh unique covers of the songs everyone loves. <strong style="color:var(--paper);">We are a community-driven voting platform that shapes what gets released.</strong>
          </p>

          <div class="stat-grid reveal">
            ${a(`STRATEGICALLY DESIGNED TO`,`Bring attention through cover drops → Convert to monetizable releases → Build defensible catalog`)}
          </div>

          <div style="margin-top:var(--space-xl);" class="reveal">
            <div style="font-size:var(--fs-small);letter-spacing:var(--ls-wide);color:var(--gold-dim);margin-bottom:var(--space-md);">— WHAT WE ARE NOT —</div>
            <div class="tag-row" style="justify-content:center;">
              <span class="tag-pill danger">A karaoke channel</span>
              <span class="tag-pill danger">A generic "AI music" brand</span>
              <span class="tag-pill danger">A cover band</span>
            </div>
          </div>

          <div style="width:80px;height:1px;background:var(--gold);margin:var(--space-xl) auto;opacity:0.4;" class="reveal"></div>

          <div class="reveal" style="font-family:var(--font-body);font-style:italic;font-size:clamp(14px,1.6vw,18px);color:var(--text-muted);line-height:1.7;">
            "You do this. I do that. We see when we back."
          </div>

          <div class="reveal" style="margin-top:var(--space-lg);font-size:var(--fs-label);letter-spacing:var(--ls-wide);color:var(--gold-dim);">
            knock . . . KnocK-KNOCK
          </div>
        </div>
      </div>

    </div>`}function f(){return`
    <div class="page" id="page-book1">

      <!-- HERO -->
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK I</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Foundation</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Brand Identity · Paul "Peddy" Peddler · Visual System · The Two-Lane Engine</p>
        </div>
      </div>

      <!-- TABS -->
      <div class="page-section">
        <div class="container">
          ${l(`b1`,[{label:`I · BRAND IDENTITY`,content:p()},{label:`II · PEDDY`,content:m()},{label:`III · VISUAL SYSTEM`,content:h()},{label:`IV · TWO-LANE ENGINE`,content:g()}])}
        </div>
      </div>

    </div>`}function p(){return`
    <div class="content-block">
      <div class="section-label">Part I</div>
      <h2 class="section-title">Brand <span class="accent">Identity</span></h2>
      <p class="section-intro">The brand doctrine. The rules that govern everything from how we speak to how we glow in the dark.</p>

      <!-- BRAND DOCTRINE -->
      <div class="content-block-title">Brand Doctrine — The Ten Commandments</div>
      <div class="card-grid">
        ${n(`01`,`N o K is a SPEAKEASY — not a studio, not a label.`,`Every touchpoint maintains exclusivity. The brand is the door, not the room.`)}
        ${n(`02`,`Peddy is ALWAYS the narrator, NEVER the artist.`,`He introduces, he curates, he roasts — he does not perform the music.`)}
        ${n(`03`,`Every release needs EXACTLY 3 genre versions.`,`Not 2. Not 4. Three. Always three. #NoK1 / #NoK2 / #NoK3.`)}
        ${n(`04`,`Cover days are Mon/Tue/Thu. PD Wednesday. Originals Friday.`,`The calendar is gospel. The algorithm learns patterns. We teach it.`)}
        ${n(`05`,`NEVER mention "AI" or "Suno" in public-facing content.`,`The speakeasy doesn't explain its methods. We just make music.`)}
        ${n(`06`,`EVERY video gets Shorts (15s + 30s + 60s).`,`Three cuts per video. Non-negotiable. The algorithm feeds on format diversity.`)}
        ${n(`07`,`Audience votes on WHICH genre version gets distributed.`,`Community-driven. #NoK1, #NoK2, #NoK3 — they pick the winner.`)}
        ${n(`08`,`Gold, burgundy, navy — ALWAYS. No exceptions.`,`The palette is the personality. Break it and you break the brand.`)}
        ${n(`09`,`Revenue Lane content gets FULL monetization effort.`,`Wed PD + Fri Originals = 100% yours. This is where the money lives.`)}
        ${n(`10`,`Growth Lane exists to FEED the Revenue Lane.`,`Covers build audience. Audience feeds originals. Originals build catalog. Catalog builds empire.`)}
      </div>
    </div>

    <!-- OFFICIAL NOMENCLATURE -->
    <div class="content-block" style="margin-top:var(--space-xl);">
      <div class="content-block-title">Official Nomenclature</div>
      ${t([`TERM`,`DEFINITION`],[[`—  N o K  —`,`Full brand lock-up with em dashes and spacing`],[`N o K`,`Shorthand reference`],[`@NoKafter3`,`Platform handle (all platforms)`],[`NoKafter3.com`,`Official domain`],[`After 3. You know the knock.`,`Primary tagline`],[`knock . . . KnocK-KNOCK`,`Audio signature`],[`The Speakeasy`,`Internal reference to the brand ecosystem`],[`The Bible / Operating Bible`,`This document`],[`an Oracle Vision`,`Parent company`]])}
    </div>

    <!-- CLANDESTINE GROOVE METAPHORS -->
    <div class="content-block" style="margin-top:var(--space-xl);">
      <div class="content-block-title">Clandestine Groove Metaphors</div>

      <div class="lane-grid" style="margin-top:var(--space-md);">
        <div class="lane growth">
          <div class="lane-num">☽</div>
          <h3>The Speakeasy Paradigm</h3>
          <div class="lane-tag">the brand as location</div>
          ${t([`ELEMENT`,`BRAND EQUIVALENT`],[[`The Speakeasy`,`The N o K brand / channel`],[`The Doorman`,`Algorithm + Brand Filters`],[`The Knock`,`Engagement / Subscription`],[`The Bar`,`Content Library`],[`The Jukebox`,`Song Selection / Voting`],[`The Bartender (Peddy)`,`AI Host / Narrator`],[`The Regulars`,`Subscribers / Community`],[`The Tab`,`Revenue / Monetization`],[`The Back Room`,`#NoK4 Inner Circle`],[`Bootleg`,`Cover Songs (Growth Lane)`],[`The Good Stuff`,`Originals (Revenue Lane)`],[`The Password`,`"After 3. You know the knock."`]])}
        </div>
        <div class="lane revenue">
          <div class="lane-num">♫</div>
          <h3>The Jazz Ensemble</h3>
          <div class="lane-tag">the brand as performance</div>
          ${t([`ELEMENT`,`BRAND EQUIVALENT`],[[`The Bandleader`,`You (Strategic Director)`],[`The Set List`,`Content Calendar`],[`The Standards`,`Cover Songs`],[`The Originals`,`Original Compositions`],[`The Arrangement`,`Genre Selection / Production`],[`The Audience Request`,`Community Voting System`],[`The Encore`,`Extended/Bonus Content`],[`The Afterparty`,`#NoK4 Exclusive Content`],[`The Session Musicians`,`AI Tools (Suno, ElevenLabs)`],[`The Recording`,`Final Published Content`]])}
        </div>
      </div>
    </div>

    <!-- AGENTIC SHIFT -->
    <div class="content-block" style="margin-top:var(--space-xl);">
      <div class="content-block-title">The Agentic Shift — Five Strategic Pillars</div>
      <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-body);line-height:1.7;margin-bottom:var(--space-md);">
        The evolution from stochastic generation → agentic reasoning. AI that plans, executes, adapts.
      </p>
      <div class="card-grid">
        ${n(`PILLAR 1`,`Enhanced Reasoning`,`Multi-step planning & latent chain-of-thought processing.`)}
        ${n(`PILLAR 2`,`Vibe Coding`,`Intent expression over syntax manipulation. "Make the button blue" instead of writing CSS.`)}
        ${n(`PILLAR 3`,`Agentic AI`,`Computer Use Agents with human-like dexterity. Tools that perceive, reason, and act.`)}
        ${n(`PILLAR 4`,`General World Models`,`Physical reality simulation. AI that understands spatial relationships.`)}
        ${n(`PILLAR 5`,`Economic Wrappers`,`AI Arbitrage & Algorithmic Audience Training. The business layer.`)}
      </div>
    </div>
  `}function m(){return`
    <div class="content-block">
      <div class="section-label">Part II</div>
      <h2 class="section-title">Paul "<span class="accent">Peddy</span>" Peddler</h2>
      <p class="section-intro">The narrator. The host. The guy who runs the speakeasy and doesn't answer questions he doesn't feel like answering.</p>

      ${r(`You can make more noise with a kind word &amp; a hit song than you can with just a kind word.`,`Paul "Peddy" Peddler`)}

      <!-- ROLE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Role Definition</div>
      <div class="stat-grid">
        ${a(`ROLE`,`Narrator & Host — NEVER the artist`)}
        ${a(`VOICE`,`Gravel-smooth, noir storyteller`)}
        ${a(`PERSONA`,`Old soul, young hustle`)}
        ${a(`REGISTER`,`Street-smart intellectual`)}
      </div>

      <!-- BACKSTORY -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Backstory & Lore</div>
      <div style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-body);line-height:1.8;">
        <p style="margin-bottom:14px;">Peddy grew up in the kind of neighborhood where you learned to read people before you learned to read books. He's been running this place — the speakeasy — since before it had a name. Some say he won it in a card game. Others say he built it from the ground up with nothing but good taste and a mean left hook.</p>
        <p style="margin-bottom:14px;">He's got a voice like whiskey poured over broken glass — smooth enough to charm you, rough enough to remind you he's not to be trifled with. He doesn't sing. He doesn't perform. He <em>introduces</em>. He <em>curates</em>. And sometimes, when the mood strikes, he <em>roasts</em>.</p>
        <p>Legend has it that Robert Johnson's crossroads? This is it. Some even say he's still here sitting in one of the back booths, tuning a guitar that never stays in tune, just waiting for <em>Him</em> to bring the check.</p>
      </div>

      <!-- SCRIPTS -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Narrator Scripts</div>
      ${c(`LONG FORM INTRO SCRIPT`,`
        <div style="font-family:var(--font-body);font-style:italic;color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>"Well, well, well... look who found their way down the back alley. Didn't think you had it in you. Name's Peddy — that's Paul 'Peddy' Peddler to anyone who still remembers manners — and this... this is N o K."</p>
          <p style="margin-top:12px;">"We do things a little different here. See, out there? They're all fighting over the same sound, same beat, same recycled garbage. In here? We take what they think they know... and we flip it. Three ways. Every single time."</p>
          <p style="margin-top:12px;">"You want in? You knock three times. After 3. You know the knock."</p>
        </div>
      `)}
      ${c(`SHORT FORM INTRO SCRIPT`,`
        <div style="font-family:var(--font-body);font-style:italic;color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>"Peddy here. You know the deal — three versions, you pick the winner. Let's go."</p>
        </div>
      `)}
      ${c(`VOTING CTA SCRIPT`,`
        <div style="font-family:var(--font-body);font-style:italic;color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>"Alright, you heard 'em. Three doors, three flavors. Drop your pick in the comments — #NoK1, #NoK2, or #NoK3. The people's choice gets the royal treatment. Choose wisely... or don't. I'll judge you either way."</p>
        </div>
      `)}

      <!-- VOICE SETTINGS -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">ElevenLabs Voice Settings</div>
      ${t([`PARAMETER`,`STANDARD PEDDY`,`SCARRED PEDDY`],[[`Stability`,`35–45%`,`25–30%`],[`Similarity Enhancement`,`70–80%`,`60–70%`],[`Style Exaggeration`,`30–40%`,`50–65%`],[`Speaker Boost`,`ON`,`ON`],[`Model`,`Eleven Multilingual v2`,`Eleven Multilingual v2`],[`Use Case`,`Regular intros/outros`,`Dramatic narration, lore`]])}

      <!-- CONTROLLA VOICE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Controlla Voice — Singing Cloning</div>
      <div class="card-grid">
        ${n(`01`,`Record minimum 10-15 vocal samples`,`Clean recordings, varied pitch range, minimal background noise`)}
        ${n(`02`,`Upload to Controlla Voice platform`,`Follow their intake process for singing-specific voice training`)}
        ${n(`03`,`Train custom singing model`,`Singing-specific cloning preserves vocal characteristics for music`)}
        ${n(`04`,`Export & integrate`,`Use cloned singing voice in Suno outputs for brand consistency`)}
      </div>
    </div>
  `}function h(){return`
    <div class="content-block">
      <div class="section-label">Part III</div>
      <h2 class="section-title">Visual <span class="accent">System</span></h2>
      <p class="section-intro">The brand palette, typography, and visual language that makes N o K unmistakable in any feed.</p>

      <!-- COLOR PALETTE -->
      <div class="content-block-title">Color Palette</div>
      <div class="palette">
        ${s(`#0C1E2C`,`#0C1E2C`,`Deep Navy`,`Primary backgrounds, base foundation`)}
        ${s(`#5B1F2B`,`#5B1F2B`,`Rich Burgundy`,`Accent warmth, CTA focus, focal heat`)}
        ${s(`#C9A66B`,`#C9A66B`,`Muted Gold`,`Logos, titles, highlights, luxury signals`)}
        ${s(`#2E3A46`,`#2E3A46`,`Slate Gray`,`Body text, secondary elements, dividers`)}
        ${s(`#1A1410`,`#1A1410`,`Ink`,`Deepest shadows, vignette base`)}
        ${s(`#E8DCC4`,`#E8DCC4`,`Paper`,`Primary text, readable surfaces`)}
        ${s(`#722121`,`#722121`,`Blood`,`Warnings, prohibitions, danger states`)}
      </div>

      <!-- TYPOGRAPHY -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Typography</div>
      <div class="lane-grid">
        <div class="lane growth">
          <h3 style="font-size:28px;">Special Elite</h3>
          <div class="lane-tag">Headers, UI, Navigation</div>
          <p style="font-family:'Special Elite';font-size:var(--fs-body);color:var(--text-secondary);">
            The typewriter. Noir DNA. Every header, every label, every piece of UI that says "this is N o K" uses this face.
          </p>
        </div>
        <div class="lane revenue">
          <h3 style="font-family:var(--font-body);font-weight:400;font-size:28px;">Cormorant Garamond</h3>
          <div class="lane-tag">Body, Quotes, Narrative</div>
          <p style="font-family:var(--font-body);font-size:var(--fs-body);color:var(--text-secondary);">
            The elegant serif. Peddy's voice. Everything that needs to feel spoken, felt, or contemplated.
          </p>
        </div>
      </div>

      <!-- NOIR-LUXE AESTHETIC -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Noir-Luxe Aesthetic Philosophy</div>
      ${r(`Every frame should feel like a still from a film noir that never existed — smoke, shadow, gold catching lamplight. This isn't decoration. It's atmosphere.`,`Visual Doctrine`)}
      <div class="card-grid" style="margin-top:var(--space-md);">
        ${n(`FILM GRAIN`,`Subtle noise overlay on every surface`,`Creates analog warmth. Prevents digital sterility.`)}
        ${n(`VIGNETTE`,`Radial gradient darkening edges`,`Draws eye to center. Creates depth and focus.`)}
        ${n(`SMOKE`,`Animated atmospheric particles`,`The speakeasy breathes. Movement = life.`)}
        ${n(`GOLD GLOW`,`Selective luminance on key elements`,`Luxury signal. The eye goes where the gold glows.`)}
      </div>

      <!-- MIDJOURNEY PROMPT LIBRARY -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Midjourney Prompt Library</div>
      ${c(`ALBUM ART — NOIR PORTRAIT`,`
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;word-break:break-all;font-family:var(--font-mono);">a shadowy figure in a dimly lit speakeasy, noir lighting, smoke swirling, muted gold and deep burgundy tones, cinematic, film grain, 1940s atmosphere, moody, mysterious, high contrast, --ar 1:1 --style raw --v 6.1</code>
      `)}
      ${c(`ALBUM ART — JUKEBOX`,`
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;word-break:break-all;font-family:var(--font-mono);">vintage jukebox glowing in a dark speakeasy corner, warm gold light emanating, art deco details, smoke, bourbon glass on top, noir atmosphere, photorealistic, --ar 1:1 --style raw --v 6.1</code>
      `)}
      ${c(`THUMBNAIL — GENRE SPLIT`,`
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;word-break:break-all;font-family:var(--font-mono);">triptych of three contrasting music genres, split composition, left panel synthwave neon, center panel orchestral dramatic, right panel jazz noir smoky, cinematic, bold typography space, --ar 16:9 --style raw --v 6.1</code>
      `)}

      <!-- FORMAT DIVERSITY -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Format Diversity System</div>
      ${i(`ANTI-TEMPLATE DEFENSE`,`
        <p>If every thumbnail looks the same, the algorithm learns to ignore you. Format diversity isn't just aesthetic — it's algorithmic survival.</p>
        <ul style="margin-top:12px;">
          <li>Rotate between 4–6 visual templates</li>
          <li>Alternate color emphasis (gold-dominant, burgundy-dominant, navy-dominant)</li>
          <li>Mix photography-style with illustration-style</li>
          <li>Never post 3 identical layouts in a row</li>
        </ul>
      `)}
    </div>
  `}function g(){return`
    <div class="content-block">
      <div class="section-label">Part IV</div>
      <h2 class="section-title">The Two-Lane <span class="accent">Engine</span></h2>
      <p class="section-intro">The strategic machine. Growth feeds Revenue. Revenue builds Empire.</p>

      <!-- LANE COMPARISON -->
      <div class="lane-grid">
        <div class="lane growth">
          <div class="lane-num">G</div>
          <h3>GROWTH LANE</h3>
          <div class="lane-tag">attention &amp; discovery</div>
          ${t([`ATTRIBUTE`,`DETAIL`],[[`Days`,`Monday / Tuesday / Thursday`],[`Content`,`Cover songs — popular hits reimagined 3 ways`],[`Revenue`,`Goes to original copyright holders via Content ID`],[`Purpose`,`Build audience, train algorithm, generate engagement`],[`Hashtag`,`#NoKCovers`],[`Expectation`,`Content ID claims are EXPECTED and acceptable`]])}
        </div>
        <div class="lane revenue">
          <div class="lane-num">R</div>
          <h3>REVENUE LANE</h3>
          <div class="lane-tag">monetization &amp; IP</div>
          ${t([`ATTRIBUTE`,`DETAIL`],[[`Days`,`Wednesday (PD) / Friday (Originals)`],[`Content`,`Public domain reimagined + original compositions`],[`Revenue`,`100% yours — full monetization`],[`Purpose`,`Build defensible catalog, sync-ready assets`],[`Hashtags`,`#NoKOriginals / #NoKVault`],[`Strategy`,`Distribute via DistroKid to all platforms`]])}
        </div>
      </div>

      <!-- FLYWHEEL -->
      <div class="flywheel-box reveal" style="margin-top:var(--space-xl);">
        <div class="flywheel-title">THE N o K FLYWHEEL</div>
        <div class="flywheel-steps">
          <div class="flywheel-step"><span class="step-num">1.</span> Generate 3 Versions</div>
          <div class="flywheel-step"><span class="step-num">2.</span> Post Covers (Growth)</div>
          <div class="flywheel-step"><span class="step-num">3.</span> Community Votes</div>
          <div class="flywheel-step"><span class="step-num">4.</span> Winner Distributed</div>
          <div class="flywheel-step"><span class="step-num">5.</span> Streaming Revenue</div>
          <div class="flywheel-step"><span class="step-num">6.</span> YouTube Ad Revenue</div>
          <div class="flywheel-step"><span class="step-num">7.</span> Repeat → Scale</div>
        </div>
      </div>

      <!-- PLATFORM FUNNEL -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Platform Funnel</div>
      <div class="funnel">
        ${u(`TikTok`,`The Street Corner`,`Top-of-funnel discovery — Shorts, trends, hooks`)}
        ${u(`Instagram`,`The Lounge Window`,`Visual branding, Reels, community warmth`)}
        ${u(`YouTube Shorts`,`The Speakeasy Door`,`Bridge format — discovery → long-form`)}
        ${u(`YouTube Long`,`The Main Stage`,`Full 3-version drops, deep engagement, ad revenue`)}
        ${u(`Streaming (DSPs)`,`The Jukebox`,`Permanent catalog, passive income, sync library`)}
        ${u(`Email / Inner Circle`,`The Back Room`,`#NoK4 exclusives, direct relationship, merch`)}
      </div>

      <!-- ALGORITHM RETRAINING -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Algorithm Retraining Strategy</div>
      ${r(`The algorithm is not your enemy — it's your student. You just have to teach it correctly. 50 days of consistent, intentional content reprograms how the platform sees you.`,`Growth Doctrine`)}
      <div class="card-grid">
        ${n(`DAYS 1–10`,`Signal Reset`,`Post 3x daily (Shorts). Consistent format. The algorithm starts paying attention.`)}
        ${n(`DAYS 11–25`,`Pattern Training`,`Maintain cadence. Algorithm begins associating your content with specific audiences.`)}
        ${n(`DAYS 26–40`,`Momentum Build`,`Engagement compounds. The flywheel starts turning faster. Analytics improve.`)}
        ${n(`DAYS 41–50`,`Algorithmic Loyalty`,`Platform now actively pushes your content. You've earned algorithmic trust.`)}
      </div>

      <!-- MARKET INTELLIGENCE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Music Market Intelligence</div>
      <div class="stat-grid">
        ${a(`2024 MARKET SIZE`,`$5.2 Billion`)}
        ${a(`2033 PROJECTED`,`$60.4 Billion`)}
        ${a(`CAGR`,`~31.2%`)}
        ${a(`CASE STUDY`,`Masters of Prophecy: 300 → 30M subs`)}
      </div>

      <!-- TWO CHANNEL ARCHITECTURE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Two-Channel Strategy Architecture</div>
      <div class="lane-grid">
        <div class="lane growth">
          <h3>MAIN CHANNEL</h3>
          <div class="lane-tag">discovery & engagement</div>
          <ul style="list-style:none;font-family:var(--font-body);color:var(--text-secondary);line-height:2;">
            <li>⋆ Cover songs (Growth Lane)</li>
            <li>⋆ Community voting</li>
            <li>⋆ Shorts & clips</li>
            <li>⋆ Audience building</li>
          </ul>
        </div>
        <div class="lane revenue">
          <h3>SECONDARY CHANNEL</h3>
          <div class="lane-tag">catalog & monetization</div>
          <ul style="list-style:none;font-family:var(--font-body);color:var(--text-secondary);line-height:2;">
            <li>⋆ Original compositions</li>
            <li>⋆ Public domain reimaginations</li>
            <li>⋆ Full-length listening sessions</li>
            <li>⋆ Sync-ready catalog</li>
          </ul>
        </div>
      </div>

      <!-- STAGGERED RELEASE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Staggered Release Protocol</div>
      ${t([`TIMELINE`,`ACTION`,`RESULT`],[[`Day 1`,`Release on main channel`,`First-mover engagement spike`],[`Week 2`,`Release on alternate channel`,`Reach new audience segment`],[`Week 3-4`,`Release on third platform`,`Catalog depth + discovery tail`]])}
      <div class="stat-card" style="margin-top:var(--space-sm);">
        <div class="stat-label">DOCUMENTED RESULT</div>
        <div class="stat-value">40% more streams vs. simultaneous release</div>
      </div>
    </div>
  `}function _(){return`
    <div class="page" id="page-book2">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK II</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Architecture</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Content Architecture · Platform Rules · The Calendar · Publishing Schedule</p>
        </div>
      </div>
      <div class="page-section">
        <div class="container">
          ${l(`b2`,[{label:`V · CONTENT`,content:v()},{label:`VI · PLATFORM RULES`,content:y()},{label:`VII · CALENDAR`,content:b()},{label:`VIII · PUBLISHING`,content:x()}])}
        </div>
      </div>
    </div>`}function v(){return`
    <div class="content-block">
      <div class="section-label">Part V</div>
      <h2 class="section-title">Content <span class="accent">Architecture</span></h2>
      <p class="section-intro">The 3-version format, dopamine engineering, and the content pillars that make the machine run.</p>

      <div class="content-block-title">The 3-Version Format — Core Rule</div>
      ${r(`Every song gets exactly 3 genre versions. Not 2. Not 4. Three. This is the atomic unit of N o K content.`,`Content Doctrine`)}
      <div class="card-grid">
        ${n(`#NoK1`,`Version One`,`First genre interpretation. Often the most accessible or trending style.`)}
        ${n(`#NoK2`,`Version Two`,`Second genre interpretation. Contrasting feel — if #1 is upbeat, #2 goes dark.`)}
        ${n(`#NoK3`,`Version Three`,`Third genre interpretation. The wildcard. Most experimental, most surprising.`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Genre Selection Strategy</div>
      ${t([`RULE`,`DESCRIPTION`],[[`Contrast is king`,`All 3 versions must be AUDIBLY different within 5 seconds`],[`Cover full spectrum`,`Aim for: 1 upbeat/modern + 1 emotional/acoustic + 1 experimental/unexpected`],[`No genre repeats`,`If one version is Synthwave, no other version can be Synthwave-adjacent`],[`Audience training`,`Regularly introduce genres your audience hasn't heard — expand their palette`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Dopamine Ladder Framework</div>
      <div class="card-grid">
        ${n(`STEP 1`,`Hook (0-3 sec)`,`Instant audio/visual grab. The scroll-stopper. Most critical 3 seconds.`)}
        ${n(`STEP 2`,`Intrigue (3-8 sec)`,`Something unexpected. Genre reveal, voice shift, visual surprise.`)}
        ${n(`STEP 3`,`Pattern (8-15 sec)`,`Establish the groove. Viewer settles in. Rhythm created.`)}
        ${n(`STEP 4`,`Break (15-25 sec)`,`Pattern disruption. New element introduced. Re-engagement spike.`)}
        ${n(`STEP 5`,`Payoff (25-45 sec)`,`Emotional climax. The moment they'll remember and share.`)}
        ${n(`STEP 6`,`CTA (final 5 sec)`,`Vote, subscribe, comment. Clear, single ask. Don't stack CTAs.`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Content Pillars</div>
      ${t([`PILLAR`,`FORMAT`,`FREQUENCY`],[[`3-Version Drops`,`Long-form (8-15 min)`,`5x/week (Mon-Fri)`],[`Genre Reveal Shorts`,`Shorts (15-60 sec)`,`3x per video (15 per week)`],[`Community Voting`,`Polls + comment hashtags`,`Every drop`],[`Peddy Monologues`,`Short narration clips`,`2-3x/week`],[`Behind-the-Speakeasy`,`Process/lore content`,`1x/week optional`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">#NoK4 — Inner Circle Exclusive</div>
      ${r(`The back room of the speakeasy. Where the real ones go. Exclusive content, early access, alternate versions, and the things that don't make it to the main floor.`,`#NoK4 Doctrine`)}
      <div class="card-grid">
        ${n(`EARLY ACCESS`,`Pre-release versions before public drop`)}
        ${n(`ALTERNATE CUTS`,`Extended versions, mashups, experiments`)}
        ${n(`VOTING POWER`,`Inner circle votes count 2x`)}
        ${n(`DIRECT LINE`,`Song requests and genre suggestions`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Genre Performance Analysis</div>
      ${t([`PERFORMANCE`,`GENRES`,`NOTES`],[[`<span style="color:var(--gold);">HIGH POTENTIAL</span>`,`Synthwave (25% growth), Cinematic Orchestra, Dark Jazz`,`Strong engagement, growing demand`],[`<span style="color:var(--text-secondary);">STABLE</span>`,`Neo-Soul, R&B, Blues, Country Reimagined`,`Reliable audience, steady performance`],[`<span style="color:var(--blood);">OVERSATURATED</span>`,`Lo-fi Hip-Hop, Basic Pop Covers`,`Too much competition, avoid as primary`],[`<span style="color:var(--gold-bright);">WHITE SPACE</span>`,`Neo City Pop (+999%), Afrobeat Fusion, Baroque Trap`,`Massive opportunity, first-mover advantage`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Visual Compression</div>
      ${n(`CONCEPT`,`Dense information in minimal visual space`,`Every thumbnail, every frame should communicate genre + mood + brand in under 2 seconds. Compress meaning into visual shorthand.`)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Creator Likability Framework</div>
      ${t([`DIMENSION`,`STRATEGY`,`IMPLEMENTATION`],[[`Presentation`,`Professional but approachable`,`Consistent visual quality, no sloppy uploads`],[`Vibe`,`Confident, not arrogant`,`Peddy's voice: charming roast, never mean-spirited`],[`Joy`,`Genuine enthusiasm for music`,`Let excitement for good genre flips show through`],[`Problem Solving`,`Serve the audience need`,`"You wanted a jazz version? The speakeasy delivers."`]])}
    </div>
  `}function y(){return`
    <div class="content-block">
      <div class="section-label">Part VI</div>
      <h2 class="section-title">Platform Rules &amp; <span class="accent">Restrictions</span></h2>

      <div class="content-block-title">Content ID Claims vs. Copyright Strikes</div>
      ${i(`CRITICAL DISTINCTION`,`
        <p style="margin-bottom:12px;">These are NOT the same thing. Confusing them can cost you your channel.</p>
        ${t([`ASPECT`,`CONTENT ID CLAIM`,`COPYRIGHT STRIKE`],[[`Severity`,`<span style="color:var(--gold);">LOW — Expected</span>`,`<span style="color:var(--blood);">HIGH — Channel threat</span>`],[`What happens`,`Revenue redirected to rights holder`,`Video removed, strike on record`],[`Channel impact`,`None — video stays up`,`3 strikes = channel terminated`],[`N o K protocol`,`ACCEPT on Growth Lane covers`,`AVOID at all costs`],[`Action needed`,`None — this is by design`,`Dispute or remove immediately`]])}
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">YouTube Shorts Growth Stats</div>
      <div class="stat-grid">
        ${a(`SUBSCRIBER GROWTH`,`3.5x more than channels without Shorts`)}
        ${a(`DISCOVERY`,`45% of viewers discover via Shorts first`)}
        ${a(`NEW SUBSCRIBERS`,`60% of new subs come from Shorts`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">TikTok Discovery Stats</div>
      <div class="stat-grid">
        ${a(`BILLBOARD IMPACT`,`84% of Billboard Global 200 first gained traction on TikTok`)}
        ${a(`ROLE`,`Discovery ONLY — not direct monetization for AI content`)}
      </div>
      ${i(`TIKTOK CREATOR REWARDS — AI EXCLUSION`,`
        <p>TikTok's Creator Rewards Program explicitly excludes AI-generated content from monetization. Use TikTok for <strong>discovery only</strong> — funnel to YouTube for revenue.</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Disclosure Requirements</div>
      ${t([`PLATFORM`,`REQUIREMENT`,`N o K COMPLIANCE`],[[`YouTube`,`Must label "Altered or synthetic content"`,`Apply label. Do NOT elaborate beyond requirement.`],[`Spotify`,`AI disclosure at upload (Sep 2025)`,`Comply with disclosure. Human lyrics = eligible.`],[`TikTok`,`Must disclose AI-generated content`,`Label as required. Do not over-disclose.`],[`Instagram`,`AI content labeling (evolving)`,`Monitor policy. Apply labels when required.`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Cross-Posting Requirements</div>
      <div class="card-grid">
        ${n(`01`,`Remove Watermarks`,`NEVER post a TikTok-watermarked video to YouTube or vice versa. Algorithm penalty.`)}
        ${n(`02`,`Stagger by 24-48 Hours`,`Don't post everywhere simultaneously. Platform-specific timing.`)}
        ${n(`03`,`Platform-Native Adaptation`,`Resize, re-caption, adjust for each platform's native format.`)}
        ${n(`04`,`Unique Captions`,`Write platform-specific captions. Copy-paste = algorithm penalty.`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Subscriber Fatigue Statistics</div>
      ${t([`SOURCE`,`FINDING`],[[`VidIQ`,`12+ videos/month = 8x view growth compared to less frequent posters`],[`McKinsey`,`63% retention drop when upload frequency exceeds audience absorption rate`],[`N o K Balance`,`5 long-form/week + 15 Shorts = aggressive but within retention threshold`]])}
    </div>
  `}function b(){return`
    <div class="content-block">
      <div class="section-label">Part VII</div>
      <h2 class="section-title">The <span class="accent">Calendar</span></h2>
      <p class="section-intro">Seven days. Two lanes. Zero ambiguity.</p>

      <div class="calendar-grid">
        ${d(`MON`,`Cover Drop #1`,`GROWTH`,`growth`)}
        ${d(`TUE`,`Cover Drop #2`,`GROWTH`,`growth`)}
        ${d(`WED`,`Public Domain`,`REVENUE`,`revenue`)}
        ${d(`THU`,`Cover Drop #3`,`GROWTH`,`growth`)}
        ${d(`FRI`,`Originals`,`REVENUE`,`revenue`)}
        ${d(`SAT`,`Compile & Prep`,`OPERATIONS`,`compile`)}
        ${d(`SUN`,`Rest & Review`,`REVIEW`,`rest`)}
      </div>

      <div style="margin-top:var(--space-lg);">
        ${t([`DAY`,`LANE`,`CONTENT TYPE`,`REVENUE SPLIT`,`SHORTS`],[[`Monday`,`<span style="color:var(--gold);">GROWTH</span>`,`Cover Song Drop`,`Content ID → Rights Holder`,`3 cuts (15s/30s/60s)`],[`Tuesday`,`<span style="color:var(--gold);">GROWTH</span>`,`Cover Song Drop`,`Content ID → Rights Holder`,`3 cuts (15s/30s/60s)`],[`Wednesday`,`<span style="color:#E5C893;">REVENUE</span>`,`Public Domain Reimagined`,`100% Yours`,`3 cuts (15s/30s/60s)`],[`Thursday`,`<span style="color:var(--gold);">GROWTH</span>`,`Cover Song Drop`,`Content ID → Rights Holder`,`3 cuts (15s/30s/60s)`],[`Friday`,`<span style="color:#E5C893;">REVENUE</span>`,`Original Composition`,`100% Yours`,`3 cuts (15s/30s/60s)`],[`Saturday`,`—`,`Compile, Prep, Schedule`,`—`,`—`],[`Sunday`,`—`,`Rest, Review Analytics`,`—`,`—`]])}
      </div>

      ${i(`SPEND ALLOCATION RULE`,`
        <p><strong>NEVER</strong> scale ad spend on cover days (Mon/Tue/Thu). <strong>ONLY</strong> scale spend on Wednesday (PD) &amp; Friday (Originals). Default: 60% TikTok, 40% YouTube.</p>
      `)}
    </div>
  `}function x(){return`
    <div class="content-block">
      <div class="section-label">Part VIII</div>
      <h2 class="section-title">Publishing <span class="accent">Schedule</span></h2>
      <p class="section-intro">When to post, where to post, and why timing is a weapon.</p>

      <div class="content-block-title">Daily Publishing Workflow</div>
      <div class="card-grid">
        ${n(`MORNING`,`Schedule long-form YouTube video for optimal posting time (2-4 PM PT weekdays)`)}
        ${n(`AFTERNOON`,`Post first Short to TikTok at platform peak time`)}
        ${n(`EVENING`,`Post second Short + Instagram Reel during evening engagement window (7-9 PM)`)}
        ${n(`NIGHT`,`Post third Short. Engage with comments. Review metrics from morning post.`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Shorts Production Per Video</div>
      ${t([`CUT`,`DURATION`,`CONTENT`,`PURPOSE`],[[`Cut 1`,`15 seconds`,`Best hook moment`,`Maximum scroll-stop potential`],[`Cut 2`,`30 seconds`,`Genre reveal or comparison`,`Bridge format for interested viewers`],[`Cut 3`,`60 seconds`,`Extended preview + CTA`,`Deepest engagement before full video`]])}
      <div class="stat-card" style="margin-top:var(--space-sm);">
        <div class="stat-label">WEEKLY SHORTS OUTPUT</div>
        <div class="stat-value">5 videos × 3 cuts = 15 Shorts per week (minimum)</div>
      </div>
    </div>
  `}function S(){return`
    <div class="page" id="page-book3">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK III</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Operations</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">PRE-POST Checklist · POST-POST Checklist · Captions & Hashtags · Voting System</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`b3`,[{label:`IX · PRE-POST`,content:C()},{label:`X · POST-POST`,content:w()},{label:`XI · CAPTIONS`,content:T()},{label:`XII · VOTING`,content:E()}])}
      </div></div>
    </div>`}function C(){return`
    <div class="content-block">
      <div class="section-label">Part IX</div>
      <h2 class="section-title">PRE-POST <span class="accent">Checklist</span></h2>
      <p class="section-intro">Every item checked before a single frame goes live. No exceptions.</p>
      <div class="card-grid">
        ${n(`☐ 01`,`Audio QC Complete`,`All 3 genre versions mastered, levels balanced, no artifacts or glitches.`)}
        ${n(`☐ 02`,`Thumbnail Created`,`Noir-luxe palette. Mobile-tested. Face OR phrase, not both. Format diversity checked.`)}
        ${n(`☐ 03`,`Title Optimized`,`Includes song name + "3 Genres" or similar hook. SEO-friendly. Under 60 chars.`)}
        ${n(`☐ 04`,`Description Written`,`Peddy voice intro. Timestamps for each version. Hashtags. Links. CTA.`)}
        ${n(`☐ 05`,`Tags Set`,`15-20 tags. Mix of broad (genre names) and specific (song title + genre). Include #NoKafter3.`)}
        ${n(`☐ 06`,`Shorts Cut (3x)`,`15s hook cut + 30s genre reveal + 60s extended preview. All three ready.`)}
        ${n(`☐ 07`,`End Screen Added`,`Subscribe button + next video + playlist link. Non-negotiable.`)}
        ${n(`☐ 08`,`Cards Placed`,`At least 2 info cards linking to related content within the video.`)}
        ${n(`☐ 09`,`Playlist Assigned`,`Video added to correct playlist (Growth Lane covers or Revenue Lane originals).`)}
        ${n(`☐ 10`,`AI Disclosure Label`,`YouTube "Altered or synthetic content" label applied. No further elaboration.`)}
        ${n(`☐ 11`,`Schedule Confirmed`,`Posting time set to optimal window (2-4PM PT weekdays).`)}
        ${n(`☐ 12`,`Cross-Post Assets Ready`,`TikTok, Instagram, YouTube Shorts versions prepared. No watermarks.`)}
      </div>
    </div>
  `}function w(){return`
    <div class="content-block">
      <div class="section-label">Part X</div>
      <h2 class="section-title">POST-POST <span class="accent">Checklist</span></h2>
      <p class="section-intro">What happens after the video goes live. The first 60 minutes are critical.</p>
      <div class="card-grid">
        ${n(`☐ 01`,`Engage Comments (30 min)`,`Reply to every comment in the first 30 minutes. This signals engagement to the algorithm.`)}
        ${n(`☐ 02`,`Pin Voting CTA Comment`,`Pin a comment with voting instructions: "#NoK1, #NoK2, or #NoK3 — drop your pick."`)}
        ${n(`☐ 03`,`Share to TikTok`,`Post first Short (15s hook) to TikTok within 2 hours of YouTube upload.`)}
        ${n(`☐ 04`,`Share to Instagram Reels`,`Post second Short to Instagram. Platform-native caption. Evening timing.`)}
        ${n(`☐ 05`,`Cross-Post Remaining Shorts`,`Stagger remaining cuts over 24-48 hours. Each platform gets unique caption.`)}
        ${n(`☐ 06`,`Community Tab Post`,`If eligible, post poll or update to YouTube Community tab linking to new video.`)}
        ${n(`☐ 07`,`Log Analytics`,`Record initial metrics: CTR, avg view duration, impressions in first 24hrs.`)}
        ${n(`☐ 08`,`Vote Tally (24hr)`,`Count votes after 24 hours. Document winner for distribution decision.`)}
        ${n(`☐ 09`,`Catalog Update`,`Update Airtable/Notion with new release data, links, and status.`)}
        ${n(`☐ 10`,`Content ID Check`,`Verify Content ID claim status on covers. Flag any unexpected strikes immediately.`)}
      </div>
    </div>
  `}function T(){return`
    <div class="content-block">
      <div class="section-label">Part XI</div>
      <h2 class="section-title">Captions, Hashtags &amp; <span class="accent">Keywords</span></h2>

      <div class="content-block-title">Caption Formula (Peddy Voice)</div>
      ${c(`YOUTUBE — LONG FORM DESCRIPTION`,`
        <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 1:</strong> Peddy hook — "Well, well... [song name] just walked into the speakeasy. Three ways. You pick the winner."</p>
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 2:</strong> Timestamps — "0:00 #NoK1 [Genre] | 3:15 #NoK2 [Genre] | 6:30 #NoK3 [Genre]"</p>
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 3:</strong> CTA — "Drop #NoK1, #NoK2, or #NoK3 in the comments. The people's choice gets distributed."</p>
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 4:</strong> Hashtags — Full hashtag block</p>
          <p><strong style="color:var(--gold);">Line 5:</strong> Links — Streaming links, socials, subscribe</p>
        </div>
      `)}
      ${c(`TIKTOK / SHORTS CAPTION`,`
        <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>Keep it short. Under 150 characters. One hook + one CTA.</p>
          <p style="margin-top:8px;">Formula: "[Song name] just got the speakeasy treatment 🎶 #NoK1 #NoK2 or #NoK3? #NoKafter3"</p>
        </div>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Required Hashtags</div>
      <div class="tag-row">
        <span class="tag-pill">#NoKafter3</span>
        <span class="tag-pill">#NoK1</span>
        <span class="tag-pill">#NoK2</span>
        <span class="tag-pill">#NoK3</span>
        <span class="tag-pill">#NoKCovers</span>
        <span class="tag-pill revenue">#NoKOriginals</span>
        <span class="tag-pill revenue">#NoKVault</span>
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">SEO Keyword Strategy</div>
      ${t([`CATEGORY`,`KEYWORDS`],[[`Brand`,`#NoKafter3, N o K, speakeasy music, after 3`],[`Format`,`3 genres, genre flip, song reimagined, cover 3 ways`],[`Discovery`,`[song name] cover, [song name] [genre], [artist] reimagined`],[`Niche`,`AI music, genre transformation, music reimagined, noir music`]])}
    </div>
  `}function E(){return`
    <div class="content-block">
      <div class="section-label">Part XII</div>
      <h2 class="section-title">The Voting <span class="accent">System</span></h2>
      <p class="section-intro">Community-driven. The audience picks the winner. Democracy in the speakeasy.</p>

      ${r(`Three doors, three flavors. Drop your pick in the comments — #NoK1, #NoK2, or #NoK3. The people's choice gets the royal treatment.`,`Peddy — Voting CTA`)}

      <div class="content-block-title">How Voting Works</div>
      <div class="card-grid">
        ${n(`01`,`Three Versions Drop`,`Each video presents the same song in 3 different genre interpretations.`)}
        ${n(`02`,`Audience Votes via Comments`,`Viewers comment #NoK1, #NoK2, or #NoK3 to cast their vote.`)}
        ${n(`03`,`Votes Tallied at 24 Hours`,`After 24 hours, the leading hashtag is declared the winner.`)}
        ${n(`04`,`Winner Gets Distributed`,`The winning version is uploaded to DistroKid and distributed to all streaming platforms.`)}
        ${n(`05`,`Results Announced`,`Peddy announces the winner in the next video or Community tab post.`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Voting Rules</div>
      ${t([`RULE`,`DETAIL`],[[`One vote per person`,`First hashtag in comment counts. Multiple hashtags = first one wins.`],[`Cover songs`,`Winner is featured but NOT distributed (Content ID). Growth Lane only.`],[`Revenue Lane songs`,`Winner IS distributed to streaming platforms. Full monetization.`],[`Tie-breaker`,`Peddy picks. "The bartender always gets the final say."`],[`#NoK4 votes`,`Inner Circle members get 2x vote weight (when implemented).`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Why Voting Matters</div>
      <div class="stat-grid">
        ${a(`ENGAGEMENT`,`Voting = comments = algorithm fuel. Every vote is a signal.`)}
        ${a(`COMMUNITY`,`Voters feel ownership. They picked the winner. They share it.`)}
        ${a(`DATA`,`Vote patterns reveal audience genre preferences for future content.`)}
        ${a(`RETENTION`,`Viewers return to see results. Built-in reason to come back.`)}
      </div>
    </div>
  `}function D(){return`
    <div class="page" id="page-book4">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK IV</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Distribution</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Streaming Strategy · DDEX Metadata · Distribution Workflow</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`b4`,[{label:`XIII · STREAMING`,content:O()},{label:`XIV · DDEX`,content:k()},{label:`XV · WORKFLOW`,content:A()}])}
      </div></div>
    </div>`}function O(){return`<div class="content-block">
    <div class="section-label">Part XIII</div>
    <h2 class="section-title">Streaming Platform <span class="accent">Strategy</span></h2>
    ${i(`DISTRIBUTOR AI POLICY COMPARISON`,`
      ${t([`DISTRIBUTOR`,`AI POLICY`,`STATUS`],[[`DistroKid`,`<span style="color:var(--gold);">ACCEPTS</span> AI-generated music`,`Recommended — Full support`],[`TuneCore`,`Limits — requires human contribution`,`Restricted`],[`CD Baby`,`<span style="color:var(--blood);">PROHIBITS</span> fully AI content`,`Do not use for AI`],[`LANDR`,`Restricted — varies by content`,`Limited support`]])}
    `)}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Distribution Rules by Lane</div>
    ${t([`LANE`,`DISTRIBUTE TO STREAMING?`,`REASON`],[[`Growth (Covers)`,`<span style="color:var(--blood);">NO — YouTube ONLY</span>`,`No mechanical license. Content ID handles YouTube.`],[`Revenue (PD)`,`<span style="color:var(--gold);">YES — Full distribution</span>`,`Public domain. 100% yours. All platforms.`],[`Revenue (Originals)`,`<span style="color:var(--gold);">YES — Full distribution</span>`,`Original composition. Full rights. All platforms.`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Platform Market Share</div>
    ${t([`PLATFORM`,`GLOBAL SHARE`,`PAYOUT/STREAM`],[[`Spotify`,`~31%`,`$0.003-0.005`],[`Apple Music`,`~15%`,`$0.007-0.01`],[`Amazon Music`,`~13%`,`$0.003-0.004`],[`YouTube Music`,`~8%`,`$0.002-0.003`],[`Tencent Music`,`~13%`,`Varies`]])}
  </div>`}function k(){return`<div class="content-block">
    <div class="section-label">Part XIV</div>
    <h2 class="section-title">DDEX Metadata <span class="accent">Protocol</span></h2>
    <p class="section-intro">The AVS v006 specification for properly tagging AI-generated music metadata.</p>
    <div class="content-block-title">Required Metadata Fields</div>
    ${t([`FIELD`,`VALUE`,`NOTES`],[[`Artist Name`,`N o K / — N o K —`,`Consistent across all platforms`],[`Label`,`an Oracle Vision`,`Parent company`],[`Genre`,`Primary genre of winning version`,`Match to platform taxonomy`],[`ISRC`,`Auto-generated by DistroKid`,`Unique per recording`],[`UPC`,`Auto-generated by DistroKid`,`Unique per release`],[`Copyright`,`© [Year] an Oracle Vision`,`Standard format`],[`AI Disclosure`,`Yes — AI-assisted production`,`Where required by platform`],[`Human Contribution`,`Lyrics, arrangement, curation`,`Document for copyright eligibility`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Metadata Best Practices</div>
    <div class="card-grid">
      ${n(`01`,`Consistency`,`Same artist name, same label, same format across every platform. No variations.`)}
      ${n(`02`,`Completeness`,`Fill every available field. Empty metadata = missed discovery.`)}
      ${n(`03`,`Genre Accuracy`,`Use platform-specific genre taxonomy. Don't invent genres.`)}
      ${n(`04`,`AI Transparency`,`Disclose where required. Don't over-disclose where not required.`)}
    </div>
  </div>`}function A(){return`<div class="content-block">
    <div class="section-label">Part XV</div>
    <h2 class="section-title">Distribution <span class="accent">Workflow</span></h2>
    <p class="section-intro">From Suno output to streaming platforms — the complete pipeline.</p>
    <div class="card-grid">
      ${n(`STEP 1`,`Generate in Suno`,`Create track using paid tier. Document prompt, lyrics, and creative decisions.`)}
      ${n(`STEP 2`,`Quality Control`,`Listen critically. Check for artifacts, timing issues, audio quality.`)}
      ${n(`STEP 3`,`Export & Master`,`Download WAV. Apply light mastering (loudness normalization, limiting).`)}
      ${n(`STEP 4`,`Create Artwork`,`Generate album art via MidJourney or Canva. Noir-luxe palette. 3000x3000 minimum.`)}
      ${n(`STEP 5`,`Upload to DistroKid`,`Fill all metadata fields. Select all platforms. Set release date.`)}
      ${n(`STEP 6`,`Content ID Registration`,`Register with YouTube Content ID via DistroKid for revenue protection.`)}
      ${n(`STEP 7`,`PRO Registration`,`Register composition with BMI/ASCAP for performance royalties.`)}
      ${n(`STEP 8`,`Catalog Update`,`Log in Airtable: song title, genre, ISRC, UPC, links, revenue tracking.`)}
    </div>
    ${i(`COVER SONGS — DIFFERENT WORKFLOW`,`
      <p>Cover songs follow a <strong>shorter</strong> workflow: Generate → QC → Upload to YouTube ONLY. No DistroKid. No streaming distribution. Content ID handles licensing automatically.</p>
    `)}
  </div>`}function j(){return`
    <div class="page" id="page-book5">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK V</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Production</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Suno Playbook · Genre Prompt Library · Theme Song · AI Video Production</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`b5`,[{label:`XVI · SUNO`,content:M()},{label:`XVII · GENRE PROMPTS`,content:N()},{label:`XVIII · AUDIO`,content:P()},{label:`XIX · VIDEO`,content:F()}])}
      </div></div>
    </div>`}function M(){return`<div class="content-block">
    <div class="section-label">Part XVI</div>
    <h2 class="section-title">Suno <span class="accent">Playbook</span></h2>
    ${i(`SUNO TIER COMPARISON`,`
      ${t([`TIER`,`PRICE`,`CREDITS`,`COMMERCIAL RIGHTS`],[[`Free`,`$0`,`50 credits/day`,`<span style="color:var(--blood);">NONE — Cannot sell or distribute</span>`],[`Pro`,`$10/mo`,`2,500/mo`,`Yes — Personal commercial use`],[`Premier`,`$30/mo`,`10,000/mo`,`Yes — Full commercial use. REQUIRED for N o K.`]])}
      <p style="margin-top:8px;"><strong>Upgrading does NOT retroactively grant commercial rights to free-tier songs.</strong></p>
    `)}
    <div class="content-block-title" style="margin-top:var(--space-xl);">7-Step Prompting Framework</div>
    <div class="card-grid">
      ${n(`1`,`Define Genre`,`Be specific: "dark jazz noir with smoky saxophone" not just "jazz"`)}
      ${n(`2`,`Set Mood/Energy`,`Emotional direction: "melancholic, late-night, reflective"`)}
      ${n(`3`,`Specify Instruments`,`Key instruments: "upright bass, muted trumpet, brushed drums"`)}
      ${n(`4`,`Tempo/Feel`,`BPM range or feel: "slow swing, 80 BPM, rubato sections"`)}
      ${n(`5`,`Vocal Direction`,`Vocal style: "raspy male vocal, crooner, intimate delivery"`)}
      ${n(`6`,`Production Style`,`Mix aesthetic: "vintage recording, warm analog, room reverb"`)}
      ${n(`7`,`Reference Points`,`Sound-alikes: "think Chet Baker meets Portishead"`)}
    </div>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Advanced Techniques</div>
    ${c(`XML SANDWICH TECHNIQUE`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Wrap Suno prompts in structured XML-like tags for more precise control:</p>
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;margin-top:12px;white-space:pre-wrap;font-family:var(--font-mono);">[Genre: Dark Jazz Noir]
[Mood: Melancholic, smoky, late-night confessional]
[Instruments: Muted trumpet, upright bass, brushed drums, piano]
[Tempo: 75 BPM, slow swing]
[Vocals: Raspy baritone, intimate, storyteller delivery]
[Production: Vintage analog warmth, room reverb, slight tape hiss]</code>
      </div>
    `)}
    ${c(`META-PROMPTING`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Use an LLM to generate your Suno prompts. Feed it the song details and ask it to create an optimized Suno prompt using the 7-Step Framework. Then paste into Suno.</p>
        <p style="margin-top:8px;color:var(--gold);">This is "prompting about prompting" — leverage AI to optimize AI.</p>
      </div>
    `)}
    ${c(`VERBOSITY CONTROL`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Too many instructions = confused output. Start minimal, add detail iteratively:</p>
        <p style="margin-top:8px;"><strong>Pass 1:</strong> Genre + mood (2-3 words each)</p>
        <p><strong>Pass 2:</strong> Add instruments and tempo</p>
        <p><strong>Pass 3:</strong> Add vocal direction and production style</p>
        <p style="margin-top:8px;color:var(--gold);">If output is wrong, simplify the prompt — don't add more words.</p>
      </div>
    `)}
  </div>`}function N(){return`<div class="content-block">
    <div class="section-label">Part XVII</div>
    <h2 class="section-title">Genre Prompt <span class="accent">Library</span></h2>
    <p class="section-intro">40+ genre templates ready to deploy in Suno. Copy, paste, customize.</p>
    <div class="search-bar">
      <input type="text" class="search-input" placeholder="Search genres..." data-target="genre-lib">
    </div>
    <div id="genre-lib">
    ${[[`Synthwave`,`dark synthwave, retro 80s, pulsing analog synths, driving beat, 120 BPM, neon-noir atmosphere, cinematic pads`,`HIGH — 25% growth`],[`Dark Jazz`,`dark jazz noir, smoky saxophone, muted trumpet, upright bass, brushed drums, slow swing, 75 BPM, vintage recording`,`HIGH — Noir DNA`],[`Neo-Soul`,`neo-soul, warm Rhodes piano, mellow bass guitar, soft drums, vocal harmonies, 90 BPM, intimate production`,`STABLE`],[`Cinematic Orchestra`,`cinematic orchestral, sweeping strings, French horns, timpani, dramatic builds, film score energy, 100 BPM`,`HIGH — Strong engagement`],[`Lo-fi Hip-Hop`,`lo-fi hip hop, vinyl crackle, mellow piano chords, boom bap drums, 85 BPM, chill late-night study vibe`,`OVERSATURATED — Avoid as primary`],[`Baroque Trap`,`baroque trap, harpsichord leads, heavy 808 bass, hi-hat rolls, orchestral stabs, 140 BPM, opulent aesthetic`,`WHITE SPACE — First-mover`],[`Neo City Pop`,`neo city pop, Japanese funk influence, bright synths, slap bass, groovy drums, 110 BPM, nostalgic summer night`,`WHITE SPACE — +999% growth`],[`Afrobeat Fusion`,`afrobeat fusion, polyrhythmic drums, talking drum, horn section, guitar chops, 115 BPM, danceable, Fela Kuti meets modern production`,`WHITE SPACE`],[`Country Reimagined`,`modern country, steel guitar, acoustic guitar picking, light drums, 95 BPM, storytelling vocal, front porch authenticity`,`STABLE`],[`Bossa Nova`,`bossa nova, nylon guitar, soft brushed percussion, gentle bass, 120 BPM, Rio sunset warmth, breathy vocal`,`STABLE`],[`Trip-Hop`,`trip hop, heavy breakbeats, dark atmospheric pads, vinyl samples, scratchy textures, 90 BPM, Bristol sound, moody`,`HIGH`],[`Reggae`,`roots reggae, offbeat guitar skank, deep bass, one-drop drums, organ stabs, 80 BPM, island warmth, rebel spirit`,`STABLE`],[`Blues Rock`,`blues rock, overdriven guitar, shuffle drums, walking bass line, 110 BPM, gritty, raw, Texas roadhouse energy`,`STABLE`],[`Dream Pop`,`dream pop, ethereal reverb guitars, shimmering synths, soft drums, 100 BPM, shoegaze influence, oceanic, vast`,`STABLE`],[`Trap`,`trap, heavy 808s, rapid hi-hats, dark pads, vocal chops, 145 BPM, aggressive, Atlanta sound`,`OVERSATURATED`],[`Gospel Soul`,`gospel soul, choir harmonies, organ, piano, uplifting, 85 BPM, Sunday morning church energy, powerful vocal`,`STABLE`],[`Electro Swing`,`electro swing, vintage jazz samples, modern electronic beats, brass stabs, 130 BPM, Prohibition party vibe`,`HIGH — Brand aligned`],[`Indie Folk`,`indie folk, acoustic guitar, banjo, soft harmonies, hand percussion, 100 BPM, campfire warmth, Bon Iver meets Fleet Foxes`,`STABLE`],[`Funk`,`funk, slap bass, wah-wah guitar, tight drums, horn stabs, 105 BPM, Parliament meets Vulfpeck, groove-first`,`STABLE`],[`Ambient`,`ambient, atmospheric pads, field recordings, gentle drones, no percussion, spacious, meditative, Brian Eno influence`,`NICHE`]].map(([e,t,n])=>`
      <div class="catalog-item" style="margin-bottom:10px;">
        ${c(`<span style="display:flex;justify-content:space-between;width:100%;"><span>${e}</span><span style="font-size:10px;color:${n.includes(`HIGH`)||n.includes(`WHITE`)?`var(--gold)`:n.includes(`OVER`)?`var(--blood)`:`var(--text-muted)`};letter-spacing:2px;">${n}</span></span>`,`
          <code style="display:block;background:rgba(0,0,0,.4);padding:14px;color:var(--gold);font-size:12px;line-height:1.6;white-space:pre-wrap;font-family:var(--font-mono);">${t}</code>
          <p style="margin-top:8px;font-size:12px;color:var(--text-muted);font-family:var(--font-body);">Copy this prompt into Suno. Customize the vocal direction and reference points for each song.</p>
        `)}
      </div>
    `).join(``)}
    </div>
  </div>`}function P(){return`<div class="content-block">
    <div class="section-label">Part XVIII</div>
    <h2 class="section-title">Theme Song &amp; <span class="accent">Audio</span> Production</h2>
    <div class="content-block-title">Audio Branding Elements</div>
    <div class="card-grid">
      ${n(`THE KNOCK`,`knock . . . KnocK-KNOCK`,`3-beat audio signature. Appears at start of every video. The sonic equivalent of the door.`)}
      ${n(`INTRO MUSIC`,`Dark jazz loop — 8-12 seconds`,`Smoky, noir atmosphere. Plays under Peddy's opening narration.`)}
      ${n(`OUTRO MUSIC`,`Fade variation of intro`,`Bookend closure. Plays under voting CTA and sign-off.`)}
      ${n(`TRANSITION STINGS`,`Genre-shift audio cues`,`Brief 2-3 second musical stings between genre versions within a video.`)}
    </div>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Peddy Voice Integration</div>
    ${t([`ELEMENT`,`AUDIO TREATMENT`,`TIMING`],[[`Intro narration`,`ElevenLabs Standard Peddy + subtle reverb`,`First 15-30 seconds of video`],[`Genre introductions`,`Brief one-liner between versions`,`2-5 seconds between each version`],[`Voting CTA`,`Peddy voice with music bed underneath`,`Final 15-30 seconds`],[`Sign-off`,`Signature line + knock sound`,`Last 5 seconds`]])}
  </div>`}function F(){return`<div class="content-block">
    <div class="section-label">Part XIX</div>
    <h2 class="section-title">AI Video <span class="accent">Production</span></h2>
    <div class="content-block-title">Universal Prompt Structure</div>
    ${r(`Subject + Action + Scene + Style + Camera. Camera at beginning increases its prominence in the output.`,`Video Prompt Doctrine`)}
    <div class="card-grid">
      ${n(`SUBJECT`,`What/who is in the frame`,`A shadowy figure, a vintage jukebox, smoke-filled room`)}
      ${n(`ACTION`,`What is happening`,`Walking through a dim corridor, playing piano, pouring bourbon`)}
      ${n(`SCENE`,`Environment and context`,`Prohibition-era speakeasy, rain-slicked alley, backstage`)}
      ${n(`STYLE`,`Visual aesthetic`,`Film noir, cinematic, noir-luxe, 1940s atmosphere`)}
      ${n(`CAMERA`,`Shot composition`,`Slow dolly in, low angle, extreme close-up, tracking shot`)}
    </div>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Production Methods</div>
    ${c(`HERO SHOT METHOD`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p><strong>The most important step.</strong> Generate one perfect hero image that defines the entire video's visual direction.</p>
        <p style="margin-top:8px;">1. Generate hero image in MidJourney<br>2. Animate with Runway/Kling (5-10 sec)<br>3. Extend and build sequence from this anchor</p>
      </div>
    `)}
    ${c(`FRAME CHAINING`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Use the last frame of one clip as the first frame of the next. Creates seamless visual continuity across cuts.</p>
      </div>
    `)}
    ${c(`VIDEO EXTENSION PROCESS`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Creating 30+ second animations from 8-second clips:</p>
        <p style="margin-top:8px;">1. Generate initial 8-second clip<br>2. Extract last frame<br>3. Use as input for next generation<br>4. Repeat until desired length<br>5. Assemble in editing software</p>
      </div>
    `)}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Video Tool Comparison</div>
    ${t([`TOOL`,`BEST FOR`,`COST`,`NOTES`],[[`Runway Gen-4.5`,`Multi-shot consistency`,`$15-95/mo`,`Best for character consistency across clips`],[`Kling 01/02`,`General video generation`,`Credits-based`,`Good quality, limitations on object replacement`],[`VEO 3/4`,`Google ecosystem`,`Gemini subscription`,`Rumored 15-30s, multi-angle generation`],[`Higgsfield`,`Draw-to-video`,`$0-80/mo`,`WARNING: Avoid most presets, use General/iPhone/Realistic only`],[`LTX2`,`Open source`,`Free`,`4K, 50fps, 15 seconds — runs locally`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Three-Step AI Filmmaking</div>
    <div class="card-grid">
      ${n(`STEP 1`,`Hero Shot`,`Generate the defining image. This sets everything.`)}
      ${n(`STEP 2`,`Animate`,`Bring the hero shot to life with AI video generation.`)}
      ${n(`STEP 3`,`Post-Production`,`"Maybe the most important step." Color grade, add grain, music sync, transitions.`)}
    </div>
  </div>`}function te(){return`
    <div class="page" id="page-book6">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK VI</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Catalog</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">50+ Cover Songs · 75+ Public Domain Songs — The complete N o K repertoire.</p>
        </div>
      </div>
      <div class="page-section">
        <div class="container">
          ${l(`b6`,[{label:`XX · COVER SONGS (50+)`,content:I()},{label:`XXI · PUBLIC DOMAIN (75+)`,content:L()}])}
        </div>
      </div>
    </div>`}function I(){return`
    <div class="content-block">
      <div class="section-label">Part XX</div>
      <h2 class="section-title">Cover Song <span class="accent">Selection</span></h2>
      <p class="section-intro">50+ songs curated for maximum search volume, genre flexibility, and first-mover advantage.</p>

      <div class="content-block-title">Selection Criteria</div>
      <div class="card-grid">
        ${n(`01`,`High Search Volume`,`People are actively searching for this song`)}
        ${n(`02`,`Genre-Flexible`,`Works across multiple styles (3+ genres easily)`)}
        ${n(`03`,`Strong Melodic Hook`,`Translates across genre transformations`)}
        ${n(`04`,`Cultural Relevance`,`Nostalgia factor or currently trending`)}
        ${n(`05`,`Not Over-Covered`,`First-mover advantage on the 3-version format`)}
      </div>

      ${i(`RIGHTS HANDLING`,`
        <p>All covers uploaded to <strong>YouTube ONLY</strong> (Content ID handles licensing). Do <strong>NOT</strong> distribute covers to streaming platforms without mechanical licenses. YouTube keeps majority of revenue — this is acceptable for Growth Lane.</p>
      `)}

      <!-- SEARCHABLE CATALOG -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Complete Cover Catalog</div>
      <div class="search-bar">
        <input type="text" class="search-input" placeholder="Search songs, artists..." data-target="cover-catalog">
        <button class="filter-btn active" data-filter-group="cover" data-filter="all" data-target="cover-catalog">ALL</button>
        <button class="filter-btn" data-filter-group="cover" data-filter="tier1" data-target="cover-catalog">TIER 1</button>
        <button class="filter-btn" data-filter-group="cover" data-filter="tier2" data-target="cover-catalog">TIER 2</button>
        <button class="filter-btn" data-filter-group="cover" data-filter="tier3" data-target="cover-catalog">TIER 3</button>
      </div>

      <div id="cover-catalog">
        <!-- TIER 1 -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-md);">— TIER 1: HIGH SEARCH, HIGH FLEXIBILITY —</div>
        ${[[`Creep`,`Radiohead`,`Alternative/Rock`],[`Mad World`,`Tears for Fears`,`New Wave/Synth`],[`Wicked Game`,`Chris Isaak`,`Rock/Dream Pop`],[`Hallelujah`,`Leonard Cohen`,`Folk/Art Pop`],[`Hurt`,`Nine Inch Nails / Johnny Cash`,`Industrial/Country`],[`Sound of Silence`,`Simon & Garfunkel`,`Folk/Art`],[`Take Me Home, Country Roads`,`John Denver`,`Country/Folk`],[`Jolene`,`Dolly Parton`,`Country`],[`Dreams`,`Fleetwood Mac`,`Soft Rock`],[`Landslide`,`Fleetwood Mac`,`Folk Rock`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-tier="tier1" style="margin-bottom:8px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span style="color:var(--paper);font-size:var(--fs-body);">${e}</span>
              <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;margin-left:8px;">${t}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-pill">${n}</span>
              <span class="tag-pill revenue">TIER 1</span>
            </div>
          </div>
        `).join(``)}

        <!-- TIER 2 -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— TIER 2: NOSTALGIC / TRENDING —</div>
        ${[[`Running Up That Hill`,`Kate Bush`,`Art Pop`],[`Africa`,`Toto`,`Pop Rock`],[`Everybody Wants to Rule the World`,`Tears for Fears`,`Synth Pop`],[`Take On Me`,`a-ha`,`Synth Pop`],[`Sweet Dreams`,`Eurythmics`,`Synth Pop`],[`Blue Monday`,`New Order`,`Electronic`],[`Tainted Love`,`Soft Cell`,`Synth Pop`],[`Bizarre Love Triangle`,`New Order`,`Electronic`],[`Just Like Heaven`,`The Cure`,`Alternative`],[`Under Pressure`,`Queen & Bowie`,`Rock`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-tier="tier2" style="margin-bottom:8px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span style="color:var(--paper);font-size:var(--fs-body);">${e}</span>
              <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;margin-left:8px;">${t}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-pill">${n}</span>
              <span class="tag-pill">TIER 2</span>
            </div>
          </div>
        `).join(``)}

        <!-- TIER 3 -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— TIER 3: GENRE-SPANNING CLASSICS —</div>
        ${[[`Stand By Me`,`Ben E. King`,`R&B/Soul`],[`Unchained Melody`,`Righteous Brothers`,`Pop/Soul`],[`Georgia on My Mind`,`Ray Charles`,`Jazz/Soul`],[`Summertime`,`Various (Porgy & Bess)`,`Jazz Standard`],[`Feeling Good`,`Nina Simone`,`Jazz/Blues`],[`The House of the Rising Sun`,`The Animals`,`Folk/Rock`],[`Ain't No Sunshine`,`Bill Withers`,`Soul`],[`Lean on Me`,`Bill Withers`,`Soul/Gospel`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-tier="tier3" style="margin-bottom:8px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span style="color:var(--paper);font-size:var(--fs-body);">${e}</span>
              <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;margin-left:8px;">${t}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-pill">${n}</span>
              <span class="tag-pill" style="border-color:var(--slate);">TIER 3</span>
            </div>
          </div>
        `).join(``)}
      </div>
    </div>
  `}function L(){return`
    <div class="content-block">
      <div class="section-label">Part XXI</div>
      <h2 class="section-title">Public Domain <span class="accent">Catalog</span></h2>
      <p class="section-intro">75+ songs with full commercial rights. The Revenue Lane's goldmine.</p>

      <div class="content-block-title">Public Domain Verification Rules</div>
      ${t([`RULE`,`DETAIL`],[[`Pre-1930 compositions`,`Public domain in the US (composition only)`],[`1930-1963 works`,`May be PD if copyright not renewed — verify`],[`Arrangements`,`Specific arrangements may still be copyrighted`],[`Sound recordings`,`Separate copyright from compositions`]])}

      <div class="content-block-title" style="margin-top:var(--space-md);">Verification Sources</div>
      <div class="tag-row">
        <span class="tag-pill">PDinfo.com</span>
        <span class="tag-pill">Duke Law Center</span>
        <span class="tag-pill">Library of Congress</span>
        <span class="tag-pill">Pre-1930 Sheet Music</span>
      </div>

      <!-- SEARCHABLE PD CATALOG -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Complete Public Domain Catalog</div>
      <div class="search-bar">
        <input type="text" class="search-input" placeholder="Search songs..." data-target="pd-catalog">
        <button class="filter-btn active" data-filter-group="pd" data-filter="all" data-target="pd-catalog">ALL</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="jazz" data-target="pd-catalog">JAZZ</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="blues" data-target="pd-catalog">BLUES</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="folk" data-target="pd-catalog">FOLK</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="classical" data-target="pd-catalog">CLASSICAL</button>
      </div>

      <div id="pd-catalog">
        <!-- FEATURED -->
        <div class="lane-grid" style="margin-bottom:var(--space-lg);">
          <div class="lane revenue">
            <h3 style="color:var(--gold);">⭐ St. Louis Blues (1914)</h3>
            <div class="lane-tag">W.C. Handy</div>
            <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-small);line-height:1.6;">
              THE quintessential crossover blues-jazz standard. Perfect for N o K — already has noir DNA.<br>
              <strong style="color:var(--gold);">Genre Flips:</strong> Trap, Neo-Soul, Orchestral
            </p>
          </div>
          <div class="lane revenue">
            <h3 style="color:var(--gold);">⭐ St. James Infirmary Blues</h3>
            <div class="lane-tag">Traditional (pre-1928)</div>
            <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-small);line-height:1.6;">
              THE ULTIMATE NOIR SONG — death, gambling, smoky bars. First-mover opportunity: NOT heavily AI-remixed.<br>
              <strong style="color:var(--gold);">Genre Flips:</strong> Industrial, Cinematic, Electronic
            </p>
          </div>
        </div>

        <!-- JAZZ -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);">— JAZZ STANDARDS (PRE-1930) —</div>
        ${[[`Ain't Misbehavin' (1929)`,`Fats Waller`,`Lo-Fi Hip-Hop, Modern R&B, Reggae`],[`Beale Street Blues (1917)`,`W.C. Handy`,`Trap, Neo-Soul`],[`Tiger Rag (1917)`,`Original Dixieland Jass Band`,`EDM, Drum & Bass`],[`After You've Gone (1918)`,`Layton/Creamer`,`Bossa Nova, Indie`],[`I Ain't Got Nobody (1916)`,`Spencer Williams`,`Jazz Hop, Synthwave`],[`Sweet Georgia Brown (1925)`,`Traditional`,`Funk, Disco`],[`Bye Bye Blackbird (1926)`,`Dixon/Henderson`,`Dark Jazz, Cinematic`],[`Someone to Watch Over Me (1926)`,`Gershwin`,`Neo-Soul, Ambient`],[`Blue Skies (1926)`,`Irving Berlin`,`Reggae, Country`],[`The Man I Love (1927)`,`Gershwin`,`R&B, Trip-Hop`],[`Stardust (1927)`,`Hoagy Carmichael`,`Dream Pop, Orchestral`],[`Let's Do It (Let's Fall in Love) (1928)`,`Cole Porter`,`Bossa Nova, Pop`],[`Mack the Knife (1928)`,`Weill/Brecht`,`Swing, Rock, Ska`],[`Rhapsody in Blue (1924)`,`Gershwin`,`Cinematic, Electronic`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-category="jazz" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${t}</span></span>
              <span class="tag-pill" style="font-size:9px;">JAZZ</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${n}</div>
          </div>
        `).join(``)}

        <!-- BLUES -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— BLUES CLASSICS (PRE-1930) —</div>
        ${[[`Nobody Knows You When You're Down & Out (1923)`,`Traditional`,`Soul, Acoustic, Folk`],[`Careless Love (pre-1900)`,`Traditional`,`Country, Indie, Pop`],[`Frankie & Johnny (pre-1900)`,`Traditional`,`Rock, Punk, Bluegrass`],[`Dead Man Blues (1926)`,`Jelly Roll Morton`,`Dark Jazz, Gothic`],[`Hesitation Blues`,`Traditional`,`Swing, Rockabilly`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-category="blues" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${t}</span></span>
              <span class="tag-pill" style="font-size:9px;border-color:var(--burgundy);">BLUES</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${n}</div>
          </div>
        `).join(``)}

        <!-- FOLK/TRADITIONAL -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— TRADITIONAL & FOLK —</div>
        ${[[`House of the Rising Sun`,`Traditional`,`Electronic, Metal, Orchestral`],[`Danny Boy (lyrics 1913)`,`Traditional Irish`,`Cinematic, R&B, Ambient`],[`Amazing Grace (1779)`,`Traditional`,`Gospel, Soul, Synthwave`],[`Greensleeves (16th c.)`,`Traditional English`,`Medieval Metal, Ambient, Jazz`],[`Scarborough Fair`,`Traditional English`,`Dream Pop, Folk Rock`],[`When the Saints Go Marching In`,`Traditional`,`Jazz, Funk, Rock`],[`Swing Low, Sweet Chariot (1862)`,`Traditional`,`Blues, Soul, Dub`],[`Deep River`,`Traditional Spiritual`,`Neo-Soul, Ambient, Orchestral`],[`Wade in the Water`,`Traditional Spiritual`,`Gospel, Electronic, Jazz`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-category="folk" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${t}</span></span>
              <span class="tag-pill" style="font-size:9px;border-color:var(--slate);">FOLK</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${n}</div>
          </div>
        `).join(``)}

        <!-- CLASSICAL -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— CLASSICAL (PUBLIC DOMAIN) —</div>
        ${[[`The Entertainer (1902)`,`Scott Joplin`,`Jazz Hop, EDM, Trap`],[`Maple Leaf Rag (1899)`,`Scott Joplin`,`Drum & Bass, Funk`],[`Clair de Lune (1905)`,`Debussy`,`Ambient, Lo-fi, Dream Pop`],[`Gymnopédie No. 1 (1888)`,`Erik Satie`,`Chillwave, Ambient, Neo-Classical`],[`Für Elise (1810)`,`Beethoven`,`Trap, Synthwave, Rock`],[`Moonlight Sonata (1801)`,`Beethoven`,`Dark Jazz, Cinematic, Metal`],[`Ave Maria (1825)`,`Schubert`,`Gospel, Orchestral, Ambient`]].map(([e,t,n])=>`
          <div class="catalog-item doctrine-card" data-category="classical" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${t}</span></span>
              <span class="tag-pill" style="font-size:9px;border-color:var(--paper);">CLASSICAL</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${n}</div>
          </div>
        `).join(``)}
      </div>

      <!-- COPYRIGHT CHECKLIST -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Copyright Verification Checklist</div>
      ${i(`BEFORE USING ANY PUBLIC DOMAIN SONG`,`
        <ul>
          <li>☐ Composition year confirmed < 1930</li>
          <li>☐ Publication status verified</li>
          <li>☐ Copyright renewal checked (for 1930-1963 works)</li>
          <li>☐ Specific arrangement not under separate copyright</li>
          <li>☐ Verification source documented</li>
          <li>☐ Screened for derivative work claims</li>
        </ul>
      `)}
    </div>
  `}function R(){return`
    <div class="page" id="page-book7">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK VII</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Business</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Tool Stack · Marketing Spend · Revenue Model · Risk & Legal</p>
        </div>
      </div>
      <div class="page-section">
        <div class="container">
          ${l(`b7`,[{label:`XXII · TOOL STACK`,content:z()},{label:`XXIII · MARKETING`,content:B()},{label:`XXIV · REVENUE`,content:V()},{label:`XXV · RISK & LEGAL`,content:H()}])}
        </div>
      </div>
    </div>`}function z(){return`
    <div class="content-block">
      <div class="section-label">Part XXII</div>
      <h2 class="section-title">Complete Tool Stack &amp; <span class="accent">Monthly Costs</span></h2>

      <!-- INTERACTIVE COST CALCULATOR -->
      <div class="content-block-title">Interactive Cost Calculator</div>
      <p style="font-family:var(--font-body);color:var(--text-muted);font-size:var(--fs-small);margin-bottom:var(--space-md);">Toggle tools on/off to calculate your monthly spend.</p>

      <div style="font-size:11px;letter-spacing:3px;color:var(--gold);margin:var(--space-md) 0 8px;">— REQUIRED —</div>
      ${[[`Suno Premier`,30,`Music generation`],[`ElevenLabs Creator`,22,`Peddy voice`],[`DistroKid Musician Plus`,3,`Distribution`],[`Canva Pro`,13,`Thumbnails/art`]].map(([e,t,n])=>`
        <div class="calc-row">
          <label><input type="checkbox" class="calc-checkbox" data-cost="${t}" checked> ${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;font-size:12px;">${n}</span></label>
          <span class="calc-price">$${t}/mo</span>
        </div>
      `).join(``)}

      <div style="font-size:11px;letter-spacing:3px;color:var(--gold);margin:var(--space-lg) 0 8px;">— RECOMMENDED —</div>
      ${[[`MidJourney Standard`,30,`Album art`],[`RunwayML Standard`,15,`Video generation`],[`Notion Plus`,10,`Database/docs`],[`Airtable Team`,20,`Catalog tracking`],[`VidIQ Pro`,7.5,`YouTube SEO`]].map(([e,t,n])=>`
        <div class="calc-row">
          <label><input type="checkbox" class="calc-checkbox" data-cost="${t}"> ${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;font-size:12px;">${n}</span></label>
          <span class="calc-price">$${t}/mo</span>
        </div>
      `).join(``)}

      <div style="font-size:11px;letter-spacing:3px;color:var(--gold);margin:var(--space-lg) 0 8px;">— OPTIONAL —</div>
      ${[[`ChatGPT Plus`,20,`Lyric writing, planning`],[`Claude Pro`,20,`Narrative refinement`],[`Gemini Pro`,20,`Structural optimization`],[`Adobe Photography`,10,`Image editing`],[`Artlist Music+SFX`,17,`Sound effects`],[`TubeBuddy Pro`,8,`YouTube optimization`]].map(([e,t,n])=>`
        <div class="calc-row">
          <label><input type="checkbox" class="calc-checkbox" data-cost="${t}"> ${e} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;font-size:12px;">${n}</span></label>
          <span class="calc-price">$${t}/mo</span>
        </div>
      `).join(``)}

      <div class="calc-total">
        <span class="calc-total-label">MONTHLY TOTAL</span>
        <span class="calc-total-value" id="calc-total">$68/mo</span>
      </div>

      <!-- COST SCENARIOS -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Monthly Cost Scenarios</div>
      ${t([`SCENARIO`,`MONTHLY`,`ANNUAL`,`INCLUDES`],[[`<span style="color:var(--gold);">Minimum Viable</span>`,`$55/mo`,`$660/yr`,`Suno + ElevenLabs + DistroKid + Canva Free`],[`<span style="color:var(--gold-bright);">Recommended</span>`,`$108/mo`,`$1,296/yr`,`Required + MidJourney + Notion`],[`Full Stack`,`$210/mo`,`$2,520/yr`,`All Required + Recommended + Select Optional`]])}

      <!-- AI TOOLS COMPARISON -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Browser Automation Agents</div>
      ${t([`TOOL`,`AVAILABILITY`,`COST`,`RELIABILITY`,`LOGIN`],[[`Browser Use`,`Open source`,`Free`,`89% (WebVoyager)`,`Via profiles`],[`OpenAI Operator`,`ChatGPT Pro`,`$200/mo`,`58-87%`,`User takeover`],[`Claude Computer Use`,`API only`,`~$0.30/min`,`~56%`,`Complex setup`],[`Google Mariner`,`Ultra subs`,`$250/mo`,`83.5%`,`Limited beta`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Coding Agents</div>
      ${t([`TOOL`,`AUTO-DEPLOY`,`PRICE`,`BEST FOR`],[[`Replit Agent`,`One-click`,`$25/mo`,`Full-stack MVPs`],[`bolt.new`,`Netlify`,`$20/mo`,`Browser prototypes`],[`v0 (Vercel)`,`Vercel only`,`$20/mo`,`Frontend/UI`],[`Cursor`,`IDE only`,`$20/mo`,`Code editing`],[`Claude Code`,`Terminal`,`$20/mo`,`Git workflows`],[`Devin`,`Full pipeline`,`$500/mo`,`Enterprise`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Emerging AI Music Tools</div>
      ${t([`TOOL`,`TYPE`,`NOTES`],[[`AceStep`,`Music generation`,`Alternative to Suno`],[`DiffRythm`,`Music generation`,`Diffusion-based`],[`YuE`,`Music generation`,`Emerging platform`],[`Moises AI`,`Stem separation`,`Superior to basic tools`],[`Controlla Voice`,`Voice cloning`,`Singing-specific`]])}

      ${i(`CREATIVE AI API STATUS`,`
        ${t([`PLATFORM`,`API`,`STATUS`],[[`RunwayML`,`Public`,`$0.05/sec — Excellent docs`],[`ElevenLabs`,`Public`,`$5-99/mo — Excellent docs`],[`MidJourney`,`<span style="color:var(--blood);">NONE</span>`,`Third-party services VIOLATE TOS`],[`Suno`,`<span style="color:var(--blood);">NONE</span>`,`Unofficial wrappers only — risky`]])}
        <p style="margin-top:8px;">Use DALL-E/Flux for images, RunwayML for video. Defer MidJourney &amp; Suno automation until official APIs exist.</p>
      `)}
    </div>
  `}function B(){return`
    <div class="content-block">
      <div class="section-label">Part XXIII</div>
      <h2 class="section-title">Marketing <span class="accent">Spend</span> Tiers</h2>

      <div class="card-grid">
        ${n(`TIER 1 — $0/mo`,`Organic Only`,`SEO, hashtag strategy, community engagement, cross-promotion. Slow growth (100-500 subs/month). Good for proof-of-concept.`)}
        ${n(`TIER 2 — $100/mo`,`Testing Phase`,`TikTok $60 | YouTube $40. ~8.5K TikTok impressions, ~400-1.3K YouTube views. Test which content resonates.`)}
        ${n(`TIER 3 — $500/mo`,`Serious Investment`,`TikTok $300 | YouTube $200. ~43K impressions, 22-227 new subs. Break-even: 10-15 months.`)}
        ${n(`TIER 4 — $1,000/mo`,`Scaled Growth`,`TikTok $600 | YouTube $400. ~86K impressions, 56-454 new subs. Promote winner videos + playlist sessions.`)}
      </div>

      ${i(`SPEND ALLOCATION RULE`,`
        <p><strong>NEVER</strong> scale spend on cover days (Mon/Tue/Thu). <strong>ONLY</strong> scale on Wednesday (PD) &amp; Friday (Originals).</p>
        <p style="margin-top:8px;">Default: 60% TikTok (discovery) / 40% YouTube (conversion)</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Social Media API Costs</div>
      ${t([`PLATFORM`,`API COST`,`POSTING LIMITS`,`NOTES`],[[`Twitter/X`,`$200/mo (Basic)`,`50,000/mo`,`Significant barrier — defer`],[`Instagram`,`Free`,`50/24 hours`,`Business account + Meta review`],[`LinkedIn`,`Free`,`Varies`,`Partner Program approval`],[`TikTok`,`Free`,`~15/day`,`App audit for public posts`],[`YouTube`,`Free (quota)`,`10,000 units/day`,`OAuth + verification`]])}
    </div>
  `}function V(){return`
    <div class="content-block">
      <div class="section-label">Part XXIV</div>
      <h2 class="section-title">Revenue Model &amp; <span class="accent">Unit Economics</span></h2>

      <div class="content-block-title">Revenue Stack (By Dependability)</div>
      ${t([`RANK`,`SOURCE`,`TIMELINE`,`DEPENDABILITY`],[[`#1`,`YouTube Ad Revenue`,`Month 6+`,`<span style="color:var(--gold);">HIGH</span>`],[`#2`,`Streaming Royalties`,`Month 3+`,`MEDIUM`],[`#3`,`Direct-to-Fan Sales`,`Month 3+`,`MEDIUM`],[`#4`,`Merch / IP Bundles`,`Month 12+`,`MEDIUM`],[`#5`,`Sample Packs / Stems`,`Year 2+`,`LOW`],[`#6`,`Sync Licensing`,`Year 2+`,`LOW`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">YouTube CPM Deep Dive</div>
      <div class="stat-grid">
        ${a(`AVERAGE CPM`,`$1.36/1K views`)}
        ${a(`RPM RANGE`,`$0.50-$2.00/1K`)}
        ${a(`1M VIEWS`,`$1,200-$6,000`)}
        ${a(`BREAK-EVEN`,`~80,000 views/mo`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Seasonal CPM Variation</div>
      ${t([`PERIOD`,`CPM`,`STRATEGY`],[[`Q4 (Oct-Dec)`,`<span style="color:var(--gold-bright);">$6.30+</span>`,`Schedule major releases here`],[`April-May`,`<span style="color:var(--gold-bright);">$6.30+</span>`,`Spring ad spending surge`],[`January`,`$1.98`,`Post-holiday — use for testing`],[`August`,`$1.76`,`Summer slow — catalog building`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Revenue Projections by Channel Size</div>
      ${t([`CHANNEL SIZE`,`MONTHLY REVENUE`,`NOTES`],[[`10K-50K subs`,`$400-$2,050`,`Early monetization`],[`100K-500K subs`,`$5,500-$27,000`,`Mid-tier channel`],[`1M+ subs`,`$55,000-$320,000+`,`Major channel`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Streaming Revenue</div>
      ${t([`PLATFORM`,`PAYOUT/STREAM`],[[`Apple Music`,`$0.007-0.01`],[`Tidal`,`$0.008-0.013`],[`Spotify`,`$0.003-0.005`],[`YouTube Music`,`$0.002-0.003`],[`Amazon Music`,`$0.003-0.004`]])}
      <div class="stat-grid" style="margin-top:var(--space-md);">
        ${a(`1,000 STREAMS`,`~$4`)}
        ${a(`100,000 STREAMS`,`~$400`)}
        ${a(`BREAK-EVEN (STREAMING)`,`~27,000 streams/mo`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Multi-Stream Revenue Tiers</div>
      <div class="card-grid">
        ${n(`TIER 1 — DAY 1`,`Launch`,`YouTube ad revenue + DistroKid distribution + Content ID registration`)}
        ${n(`TIER 2 — 1K SUBS`,`Monetization`,`YouTube Partner Program + Patreon/Inner Circle + Basic merch`)}
        ${n(`TIER 3 — 10K SUBS`,`Expansion`,`YouTube Merch Shelf + Royalty-free library + Brand partnerships`)}
        ${n(`TIER 4 — 100K SUBS`,`Scale`,`Sync licensing agents + Major brand deals + Multi-channel + IP licensing`)}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Direct-to-Fan Model</div>
      ${r(`Successful artists sell before they stream. I've made like $45,000 for an accumulation of 1 billion streams on Spotify... there's a real disconnect here.`,`Snoop Dogg`)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Royalty Collection Entities</div>
      ${t([`ENTITY`,`WHAT THEY COLLECT`],[[`DistroKid`,`Streaming royalties (master recording)`],[`PRO (BMI/ASCAP/SESAC)`,`Performance royalties`],[`SoundExchange`,`Non-interactive streaming (internet radio)`],[`MLC`,`Mechanical royalties from DSPs (US)`],[`Songtrust`,`International performance royalties`]])}
    </div>
  `}function H(){return`
    <div class="content-block">
      <div class="section-label">Part XXV</div>
      <h2 class="section-title">Risk Playbook &amp; <span class="accent">Legal</span></h2>

      <!-- DO NOT DO -->
      <div class="content-block-title">Do-Not-Do List (Channel Health)</div>
      ${i(`NEVER DO THESE`,`
        <ul>
          <li>Mass-upload identical content</li>
          <li>Use misleading thumbnails/titles</li>
          <li>Buy fake views, subs, or engagement</li>
          <li>Spam comments on other channels</li>
          <li>Ignore copyright claims</li>
          <li>Upload without QC</li>
          <li>Post more than 1 long-form per day</li>
          <li>Use clickbait that doesn't deliver</li>
        </ul>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Platform Risk Matrix</div>
      ${t([`RISK`,`PROBABILITY`,`IMPACT`,`MITIGATION`],[[`Content ID on cover`,`<span style="color:var(--gold);">HIGH</span>`,`LOW`,`Expected — Growth Lane only`],[`Manual copyright strike`,`LOW`,`<span style="color:var(--blood);">HIGH</span>`,`Verify PD status thoroughly`],[`AI content demonetization`,`MEDIUM`,`<span style="color:var(--blood);">HIGH</span>`,`Honest disclosure, human contribution`],[`Algorithm suppression`,`MEDIUM`,`MEDIUM`,`Format diversity, engagement focus`],[`Platform policy change`,`MEDIUM`,`<span style="color:var(--blood);">HIGH</span>`,`Multi-platform presence`]])}

      <!-- FOUR BIG NO-NOS -->
      ${i(`☠ FOUR BIG NO-NOS OF SELLING SUNO SONGS`,`
        ${t([`#`,`NO-NO`,`WHY`],[[`1`,`Selling free plan songs`,`FREE tier = NO commercial rights`],[`2`,`Thinking upgrade fixes old songs`,`Old songs stay non-commercial FOREVER`],[`3`,`100% AI, 0% you`,`No human contribution = no copyright`],[`4`,`Using stuff you don't own`,`Samples, lyrics, melodies without rights`]])}
        <p style="margin-top:12px;font-style:italic;">"You cannot just prompt Suno, pick the best output, &amp; sell it. That's not how copyright works."</p>
      `)}

      <!-- AI COVER GRAY AREA -->
      ${i(`AI COVER SONGS — GRAY AREA WARNING`,`
        <p>"This is wrong &amp; this is going to change sooner rather than later."</p>
        <p style="margin-top:8px;"><strong>N o K POSITION:</strong> Gray area exploitation is EXPLICITLY NOT RECOMMENDED.</p>
        <p style="margin-top:8px;">Alternative: Growth Lane covers accept Content ID (legitimate). Revenue Lane uses PD + originals (clean).</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">ASCAP/BMI Policy on AI Music</div>
      ${t([`SCENARIO`,`PRO ELIGIBILITY`],[[`100% human-created`,`<span style="color:var(--gold);">Fully eligible</span>`],[`AI for minor tasks (titles, mastering)`,`<span style="color:var(--gold);">Fully eligible</span>`],[`Partially AI (AI verse + human lyrics)`,`Eligible with disclosure`],[`Prompt-only / fully AI`,`<span style="color:var(--blood);">NOT eligible</span>`]])}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Warner Music / Suno Settlement (Dec 2025)</div>
      <div class="card-grid">
        ${n(`ARTIST CONTROL`,`Full control over name, image, likeness, voice, and compositions in AI music`)}
        ${n(`NEW MODELS 2026`,`Suno will launch new licensed models — current models deprecated`)}
        ${n(`DOWNLOAD LIMITS`,`Downloading will require paid account with monthly caps`)}
        ${n(`SONGKICK ACQUIRED`,`Suno acquired Songkick from Warner as part of deal`)}
      </div>

      ${i(`ACTIONABLE: DOWNLOAD ALL SUNO CONTENT NOW`,`
        <p>Paid Suno users should download ALL existing commercially intended output <strong>IMMEDIATELY</strong> — before new model restrictions or deprecation is implemented.</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">The "No-AI" Directive</div>
      ${r(`Never mention AI or Suno in public-facing content. The speakeasy doesn't explain its methods. We just make music. If asked: "We don't discuss our production methods."`,`Official N o K Policy`)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Music Legal Timeline</div>
      ${t([`DATE`,`EVENT`],[[`Dec 2023`,`Suno AI becomes widely available`],[`Apr 2024`,`Udio AI Beta released`],[`May 2024`,`Suno raises $125M ($2B+ valuation)`],[`Jun 2024`,`RIAA files lawsuits against Suno & Udio`],[`Jun 2025`,`Settlement talks begin`],[`Oct 2025`,`Udio-UMG settlement announced`],[`Nov 2025`,`Suno-WMG settlement announced`],[`Early 2026`,`New licensed Suno models expected`]])}
    </div>
  `}function U(){return`
    <div class="page" id="page-book8">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK VIII</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Infrastructure</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Database Schema · Rights Tracking · Workflow Automation & AI</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`b8`,[{label:`XXVI · DATABASE`,content:W()},{label:`XXVII · RIGHTS`,content:G()},{label:`XXVIII · AUTOMATION`,content:K()}])}
      </div></div>
    </div>`}function W(){return`<div class="content-block">
    <div class="section-label">Part XXVI</div>
    <h2 class="section-title">Database <span class="accent">Schema</span></h2>
    <p class="section-intro">Notion for docs and wiki. Airtable for structured catalog tracking.</p>
    <div class="content-block-title">Airtable Catalog Schema</div>
    ${t([`FIELD`,`TYPE`,`PURPOSE`],[[`Song Title`,`Text`,`Primary identifier`],[`Original Artist`,`Text`,`Source artist for covers / "N o K" for originals`],[`Type`,`Select (Cover/PD/Original)`,`Lane classification`],[`Genre Version 1`,`Text`,`#NoK1 genre name`],[`Genre Version 2`,`Text`,`#NoK2 genre name`],[`Genre Version 3`,`Text`,`#NoK3 genre name`],[`Winner`,`Select (#NoK1/#NoK2/#NoK3)`,`Community vote result`],[`YouTube URL`,`URL`,`Link to published video`],[`Streaming Links`,`URL`,`DistroKid/Spotify/Apple Music links`],[`ISRC`,`Text`,`International Standard Recording Code`],[`Content ID Status`,`Select`,`Claimed / Clean / Pending`],[`Copyright Status`,`Select`,`PD Verified / Original / Cover`],[`Revenue (YouTube)`,`Currency`,`Monthly ad revenue from this video`],[`Revenue (Streaming)`,`Currency`,`Monthly streaming royalties`],[`Release Date`,`Date`,`Publication date`],[`Suno Prompt`,`Long Text`,`Prompt used for generation (documentation)`],[`Human Lyrics`,`Checkbox`,`Confirms human-written lyrics exist`],[`Notes`,`Long Text`,`Additional context, issues, ideas`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Notion Workspace Structure</div>
    <div class="card-grid">
      ${n(`📋`,`Operations Wiki`,`This Bible, SOPs, checklists, brand guidelines — living documents.`)}
      ${n(`📊`,`Analytics Dashboard`,`Weekly metrics: views, subs, revenue, vote patterns, top performers.`)}
      ${n(`🎵`,`Song Pipeline`,`Kanban board: Idea → In Production → QC → Scheduled → Published → Distributed.`)}
      ${n(`📝`,`Content Calendar`,`Linked database view showing weekly publishing schedule.`)}
      ${n(`💡`,`Song Ideas`,`Backlog of potential covers, PD reimaginations, and original concepts.`)}
      ${n(`📁`,`Asset Library`,`Templates, prompts, thumbnails, brand assets organized by type.`)}
    </div>
  </div>`}function G(){return`<div class="content-block">
    <div class="section-label">Part XXVII</div>
    <h2 class="section-title">Rights <span class="accent">Tracking</span></h2>
    <div class="content-block-title">Copyright Status by Content Type</div>
    ${t([`TYPE`,`COPYRIGHT STATUS`,`DISTRIBUTION`,`REVENUE`],[[`Cover Songs`,`Belongs to original rights holder`,`YouTube ONLY`,`Content ID → rights holder`],[`Public Domain`,`Composition = PD. YOUR arrangement = yours`,`All platforms via DistroKid`,`100% yours`],[`Originals`,`Fully yours (with human contribution)`,`All platforms via DistroKid`,`100% yours`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Royalty Collection Map</div>
    ${t([`ENTITY`,`COLLECTS`,`SPLIT/NOTES`],[[`DistroKid`,`Streaming royalties (master)`,`Primary revenue source — all platforms`],[`PRO (BMI/ASCAP)`,`Performance royalties`,`Public performance, broadcast, venues`],[`SoundExchange`,`Non-interactive streaming`,`50% owner / 45% artist / 5% fund`],[`MLC`,`Mechanical royalties from DSPs`,`US-specific collection`],[`Songtrust`,`International performance`,`Admin service — 15-20% of collected`]])}
    ${i(`PUBLISHING ADMIN FEE`,`Publishing administrators typically take 15-20% of collected royalties. Factor this into revenue projections.`)}
    <div class="content-block-title" style="margin-top:var(--space-xl);">DIY Royalty Audit Process</div>
    <div class="card-grid">
      ${n(`Q1`,`Quarterly Statement Review`,`Download reports from DistroKid, PRO, and SoundExchange. Compare totals.`)}
      ${n(`Q2`,`Cross-Reference Streams`,`Match stream counts from Spotify for Artists / Apple Music Analytics against distributor reports.`)}
      ${n(`Q3`,`Identify Discrepancies`,`Flag any songs with 0 revenue but confirmed streams. Contact distributor.`)}
      ${n(`Q4`,`Annual Tax Prep`,`Consolidate all 1099s. Document expenses. Calculate net income.`)}
    </div>
  </div>`}function K(){return`<div class="content-block">
    <div class="section-label">Part XXVIII</div>
    <h2 class="section-title">Workflow Automation &amp; <span class="accent">AI Infrastructure</span></h2>

    <div class="content-block-title">AI-Native Integration Doctrine</div>
    ${r(`Don't put a calculator on your desk — hire a mathematician for your strategy team. AI should be embedded in your workflows, not bolted on as an afterthought.`,`Integration Principle`)}

    <div class="content-block-title" style="margin-top:var(--space-xl);">Agentic AI Workflow</div>
    <div class="flywheel-box">
      <div class="flywheel-title">THE AGENTIC LOOP</div>
      <div class="flywheel-steps">
        <div class="flywheel-step"><span class="step-num">1.</span> PERCEIVE — Observe environment & inputs</div>
        <div class="flywheel-step"><span class="step-num">2.</span> REASON — Analyze, plan, decide</div>
        <div class="flywheel-step"><span class="step-num">3.</span> ACT — Execute with tools & function calls</div>
        <div class="flywheel-step"><span class="step-num">4.</span> OBSERVE — Evaluate results & feedback</div>
      </div>
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">DOE Framework</div>
    ${t([`LAYER`,`ROLE`,`N o K APPLICATION`],[[`Directive`,`Sets goals & constraints`,`You — strategic vision, brand rules, quality standards`],[`Orchestration`,`Coordinates agents & workflows`,`AI workflow manager — routes tasks, manages pipelines`],[`Execution`,`Performs specific tasks`,`Individual AI tools — Suno, ElevenLabs, MidJourney, etc.`]])}

    <div class="content-block-title" style="margin-top:var(--space-xl);">7 Building Blocks of AI Agents</div>
    <div class="card-grid">
      ${n(`01`,`Perception`,`Ability to observe and interpret inputs (text, images, data).`)}
      ${n(`02`,`Memory`,`Short-term (conversation) and long-term (knowledge base) context.`)}
      ${n(`03`,`Reasoning`,`Chain-of-thought, planning, and decision-making capabilities.`)}
      ${n(`04`,`Tool Use`,`Ability to call external APIs, databases, and services.`)}
      ${n(`05`,`Action`,`Execute tasks in the real world (post content, send emails).`)}
      ${n(`06`,`Learning`,`Adapt from feedback and improve over iterations.`)}
      ${n(`07`,`Communication`,`Report results, ask clarifying questions, coordinate with other agents.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">N o K Automation Workflows</div>
    ${c(`Brand Identity Generator`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Input: Song title + genre → Output: Complete brand-compliant caption, hashtags, description, thumbnail brief.</p>
        <p style="margin-top:8px;">Uses Gemini Gems or Claude with brand guidelines context loaded.</p>
      </div>
    `)}
    ${c(`Voice Note Pipeline`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Record voice note → Whisper transcription → LLM formatting → Notion page creation.</p>
        <p style="margin-top:8px;">Capture ideas on-the-go and automatically convert to structured content plans.</p>
      </div>
    `)}
    ${c(`Newsletter Aggregator`,`
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>NotebookLM ingests AI/music industry newsletters → Extracts relevant insights → Generates weekly intelligence brief.</p>
      </div>
    `)}

    <div class="content-block-title" style="margin-top:var(--space-xl);">AI Second Brain Methodology</div>
    ${n(`CONCEPT`,`Build persistent AI context`,`Feed your AI tools with your complete brand bible, past decisions, analytics, and creative preferences. The AI becomes a "second brain" that knows your operation intimately.`)}
  </div>`}function q(){return`
    <div class="page" id="page-book9">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK IX</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Voice</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Voice & Tone Doctrine · Brand Voice Lines · The Lexicon</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`b9`,[{label:`XXIX · DOCTRINE`,content:J()},{label:`XXX · VOICE LINES`,content:Y()}])}
      </div></div>
    </div>`}function J(){return`<div class="content-block">
    <div class="section-label">Part XXIX</div>
    <h2 class="section-title">Voice &amp; Tone <span class="accent">Doctrine</span></h2>
    ${r(`Peddy speaks like whiskey poured over broken glass — smooth enough to charm you, rough enough to remind you he's not to be trifled with.`,`Voice Doctrine`)}

    <div class="content-block-title" style="margin-top:var(--space-xl);">The Ten Voice Commandments</div>
    <div class="card-grid">
      ${n(`I`,`Use contractions. Always.`,`"Don't" not "do not." "Can't" not "cannot." Formal language is banned.`)}
      ${n(`II`,`Jazz metaphors are currency.`,`Life is a set list. Business is an arrangement. The audience is the crowd.`)}
      ${n(`III`,`Bourbon references welcome.`,`"Smooth as top-shelf bourbon." "That hits different — like the good stuff."`)}
      ${n(`IV`,`Noir language is the baseline.`,`Shadows, smoke, alleys, doors, locks, keys, whispers, deals.`)}
      ${n(`V`,`Never use corporate speak.`,`"Synergy," "leverage," "optimize" — these words are BANNED in Peddy's mouth.`)}
      ${n(`VI`,`No emojis. Ever.`,`The speakeasy doesn't use cartoon faces. Period.`)}
      ${n(`VII`,`No exclamation marks. Ever.`,`Peddy doesn't shout. He doesn't need to. His words carry weight on their own.`)}
      ${n(`VIII`,`Never say "Hey guys!"`,`Or "What's up everyone!" or any generic YouTuber greeting. We are not them.`)}
      ${n(`IX`,`Street-smart intellectual register.`,`Peddy reads books AND reads rooms. He drops knowledge without being academic.`)}
      ${n(`X`,`Confident, never arrogant.`,`There's a line between swagger and ego. Peddy walks it perfectly.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Voice Parameters</div>
    ${t([`PARAMETER`,`VALUE`],[[`Tone`,`Gravel-smooth, noir storyteller`],[`Register`,`Street-smart intellectual`],[`Warmth`,`High — genuinely cares about the music and the regulars`],[`Humor`,`Dry wit, roasts with love, self-deprecating occasionally`],[`Confidence`,`Unwavering — Peddy never second-guesses in public`],[`Formality`,`Low — conversational, intimate, one-on-one feeling`],[`Pace`,`Measured — never rushes. Every word earns its place.`]])}
  </div>`}function Y(){return`<div class="content-block">
    <div class="section-label">Part XXX</div>
    <h2 class="section-title">Brand <span class="accent">Voice Lines</span></h2>
    <p class="section-intro">Ready-to-deploy lines for every scenario. Copy, customize, deliver.</p>

    <div class="content-block-title">Greetings & Intros</div>
    <div class="voice-grid">
      ${o(`NEWCOMER GREETING`,`Well, well, well... look who found their way down the back alley. Didn't think you had it in you.`)}
      ${o(`RETURNING VIEWER`,`You're back. Good. Pull up a chair — we saved your spot.`)}
      ${o(`VIDEO INTRO (STANDARD)`,`Peddy here. Three versions. You pick the winner. Let's go.`)}
      ${o(`VIDEO INTRO (DRAMATIC)`,`The door's locked. The lights are low. And tonight... tonight we're doing something special.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Song Introductions</div>
    <div class="voice-grid">
      ${o(`COVER REVEAL`,`So [Artist] walked into the speakeasy... and left three different people.`)}
      ${o(`PD REVEAL`,`This one's been sleeping in the public domain for a century. We just gave it a reason to wake up.`)}
      ${o(`ORIGINAL REVEAL`,`Something new from the back room. This one's ours. Every note, every word.`)}
      ${o(`GENRE TRANSITION`,`Same song. Different universe. Listen to what happens when we flip the script.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Voting CTAs</div>
    <div class="voice-grid">
      ${o(`STANDARD CTA`,`Three doors, three flavors. Drop your pick — #NoK1, #NoK2, or #NoK3. The people's choice gets the royal treatment.`)}
      ${o(`URGENT CTA`,`Clock's ticking. Votes close in 24. Make your voice heard or don't complain about the result.`)}
      ${o(`PLAYFUL CTA`,`I already know which one's best. But I'll let you figure that out for yourselves.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Sign-Offs</div>
    <div class="voice-grid">
      ${o(`STANDARD`,`Until next time... you know the knock.`)}
      ${o(`DRAMATIC`,`The jukebox goes quiet. The smoke settles. And Peddy? He'll be right here when you come back.`)}
      ${o(`BRIEF`,`After 3. You know the knock.`)}
      ${o(`COMMUNITY`,`This place doesn't exist without you. Remember that.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Roasts & Wit</div>
    <div class="voice-grid">
      ${o(`GENTLE ROAST`,`You picked #NoK2? Interesting choice. Wrong, but interesting.`)}
      ${o(`ENGAGEMENT BAIT`,`I'm not saying #NoK3 is the obvious winner, but... actually, yes I am.`)}
      ${o(`SELF-DEPRECATING`,`Look, I run a speakeasy. My judgment should probably be questioned.`)}
    </div>

    <!-- LEXICON -->
    <div class="content-block-title" style="margin-top:var(--space-xl);">The Lexicon</div>
    <div class="lexicon-grid">
      <div class="lex-block">
        <div class="lex-title uses">✓ ALWAYS SAY</div>
        <ul class="lex-list">
          ${[`the speakeasy`,`the regulars`,`the jukebox`,`the back room`,`the knock`,`the good stuff`,`bootleg`,`the tab`,`the set list`,`flip`,`reimagined`,`three ways`,`the people's choice`,`the winner`,`after 3`,`the bartender`,`the main stage`,`the crossroads`].map(e=>`<li>${e}</li>`).join(``)}
        </ul>
      </div>
      <div class="lex-block never">
        <div class="lex-title never">✘ NEVER SAY</div>
        <ul class="lex-list">
          ${[`AI-generated`,`artificial intelligence`,`Suno`,`algorithm`,`content creator`,`influencer`,`vlog`,`Hey guys`,`What's up everyone`,`smash that like`,`synergy`,`leverage`,`optimize`,`disrupt`,`stakeholder`,`bandwidth`,`circle back`,`touch base`].map(e=>`<li>${e}</li>`).join(``)}
        </ul>
      </div>
    </div>
  </div>`}function X(){return`
    <div class="page" id="page-book10">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK X</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Execution</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Immediate Actions · 90-Day Launch Timeline</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`b10`,[{label:`XXXI · IMMEDIATE ACTIONS`,content:Z()},{label:`XXXII · 90-DAY TIMELINE`,content:Q()}])}
      </div></div>
    </div>`}function Z(){return`<div class="content-block">
    <div class="section-label">Part XXXI</div>
    <h2 class="section-title">Immediate <span class="accent">Actions</span></h2>
    <p class="section-intro">The pre-launch checklist. Everything that must be done before a single video goes live.</p>

    <div class="content-block-title">Pre-Launch Building Strategy</div>
    ${r(`Have 3-5 videos ready on Day 1. Establish TikTok/Instagram presence BEFORE YouTube. Set an announced launch date and build anticipation.`,`Launch Doctrine`)}

    <div class="content-block-title" style="margin-top:var(--space-xl);">Platform Setup</div>
    <div class="card-grid">
      ${n(`☐ 01`,`Create @NoKafter3 on ALL platforms`,`YouTube, TikTok, Instagram, Twitter/X, Spotify for Artists, Apple Music for Artists`)}
      ${n(`☐ 02`,`Set up YouTube channel`,`Banner, profile pic, description, links, channel keywords. All noir-luxe branded.`)}
      ${n(`☐ 03`,`Configure YouTube playlists`,`Create: "Growth Lane — Covers," "Revenue Lane — Originals," "Revenue Lane — Public Domain"`)}
      ${n(`☐ 04`,`Set up TikTok profile`,`Bio, profile pic, link to YouTube. This is the discovery engine.`)}
      ${n(`☐ 05`,`Set up Instagram profile`,`Bio, profile pic, Linktree or link-in-bio to YouTube + streaming.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Production Setup</div>
    <div class="card-grid">
      ${n(`☐ 06`,`Register Suno Premier ($30/mo)`,`Paid tier REQUIRED for commercial rights. Free tier = no distribution.`)}
      ${n(`☐ 07`,`Set up ElevenLabs ($22/mo)`,`Clone Peddy voice. Configure Standard + Scarred settings per Part II.`)}
      ${n(`☐ 08`,`Register DistroKid ($3/mo)`,`Musician Plus tier. This is your distribution pipeline.`)}
      ${n(`☐ 09`,`Set up Canva Pro ($13/mo)`,`Create thumbnail templates. Set up brand kit with N o K colors + fonts.`)}
      ${n(`☐ 10`,`Create MidJourney account`,`Standard tier ($30/mo) for album art and visual assets.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Content Banking</div>
    <div class="card-grid">
      ${n(`☐ 11`,`Produce 3-5 complete videos`,`Full 3-version drops with Shorts cuts. Ready to post on Day 1.`)}
      ${n(`☐ 12`,`Create 10+ Shorts`,`Mix of genre reveals, hooks, and teasers. Pre-launch content for TikTok/IG.`)}
      ${n(`☐ 13`,`Design 5+ thumbnails`,`Diverse formats. Test the noir-luxe aesthetic in practice.`)}
      ${n(`☐ 14`,`Write Peddy scripts`,`Intro, outro, voting CTA, and 3 unique intro scripts. Record with ElevenLabs.`)}
      ${n(`☐ 15`,`Create the knock audio`,`The signature "knock . . . KnocK-KNOCK" sound effect.`)}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Business Setup</div>
    <div class="card-grid">
      ${n(`☐ 16`,`Build Notion workspace`,`Operations wiki, content calendar, analytics dashboard, song pipeline.`)}
      ${n(`☐ 17`,`Set up Airtable catalog`,`Use schema from Part XXVI. Start logging songs immediately.`)}
      ${n(`☐ 18`,`Register with a PRO`,`BMI or ASCAP for performance royalties on original compositions.`)}
      ${n(`☐ 19`,`Set announced launch date`,`Public commitment. "The speakeasy opens on [DATE]."`)}
      ${n(`☐ 20`,`Read this entire Bible`,`Every part. No skipping. Know the operation inside and out.`)}
    </div>
  </div>`}function Q(){return`<div class="content-block">
    <div class="section-label">Part XXXII</div>
    <h2 class="section-title">90-Day Launch <span class="accent">Timeline</span></h2>
    <p class="section-intro">Week by week. Phase by phase. From zero to operating speakeasy.</p>

    <!-- PHASE 1 -->
    <div class="lane revenue" style="margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 1 — SETUP & CONTENT BANKING</h3>
      <div class="lane-tag">Weeks 1-2</div>
    </div>
    ${t([`WEEK`,`TASKS`,`MILESTONE`],[[`Week 1`,`Complete all platform setup (Actions 1-5). Register all tools (Actions 6-10). Start producing first videos.`,`All accounts live. Tools configured.`],[`Week 2`,`Produce 3-5 complete videos. Create 10+ Shorts. Design thumbnails. Record Peddy scripts. Build Notion workspace.`,`Content bank ready. Launch date announced.`]])}
    <div class="stat-grid" style="margin-top:8px;">
      ${a(`KPI`,`3-5 videos banked, all platforms configured`)}
      ${a(`DECISION GATE`,`Content quality meets brand standard? → Proceed to Phase 2`)}
    </div>

    <!-- PHASE 2 -->
    <div class="lane growth" style="margin-top:var(--space-xl);margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 2 — SOFT LAUNCH</h3>
      <div class="lane-tag">Weeks 3-4</div>
    </div>
    ${t([`WEEK`,`TASKS`,`MILESTONE`],[[`Week 3`,`Launch TikTok/Instagram with Shorts. Post 2-3 Shorts per day. Build initial following. Tease YouTube launch.`,`Social presence established. First followers.`],[`Week 4`,`YouTube launch. Post first 3 videos (M/W/F). Full publishing schedule begins. Start 3x daily Shorts cadence.`,`YouTube channel live. First votes cast.`]])}
    <div class="stat-grid" style="margin-top:8px;">
      ${a(`KPI`,`First 100 subscribers. First vote cycle complete.`)}
      ${a(`DECISION GATE`,`Engagement signals positive? → Proceed to Phase 3`)}
    </div>

    <!-- PHASE 3 -->
    <div class="lane growth" style="margin-top:var(--space-xl);margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 3 — CONSISTENCY & ALGORITHM TRAINING</h3>
      <div class="lane-tag">Weeks 5-8</div>
    </div>
    ${t([`WEEK`,`TASKS`,`MILESTONE`],[[`Week 5-6`,`Full 5-day publishing schedule. 15 Shorts/week. Engage every comment. Track analytics. First Revenue Lane distribution.`,`Algorithm begins recognizing patterns.`],[`Week 7-8`,`Continue cadence. Analyze vote patterns. Identify top-performing genres. First revenue from streaming (if eligible).`,`500+ subscribers. Revenue trickle begins.`]])}
    <div class="stat-grid" style="margin-top:8px;">
      ${a(`KPI`,`500+ subs. Consistent view counts. First streaming revenue.`)}
      ${a(`DECISION GATE`,`Algorithm showing loyalty? CTR improving? → Proceed to Phase 4`)}
    </div>

    <!-- PHASE 4 -->
    <div class="lane revenue" style="margin-top:var(--space-xl);margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 4 — OPTIMIZATION & SCALING</h3>
      <div class="lane-tag">Weeks 9-12</div>
    </div>
    ${t([`WEEK`,`TASKS`,`MILESTONE`],[[`Week 9-10`,`Introduce Tier 2 ad spend ($100/mo). A/B test thumbnails. Optimize posting times based on analytics. Expand genre palette.`,`Paid amplification begins. Data-driven decisions.`],[`Week 11-12`,`Scale what works. Cut what doesn't. Consider secondary channel. Apply for YouTube Partner Program if eligible. Plan Month 4+ strategy.`,`1,000+ subscribers. Clear revenue trajectory.`]])}
    <div class="stat-grid" style="margin-top:8px;">
      ${a(`KPI`,`1,000+ subs. YPP application. Positive ROI trajectory.`)}
      ${a(`90-DAY GOAL`,`Operational speakeasy. Consistent content. Growing audience. Revenue pipeline active.`)}
    </div>

    ${r(`The first 90 days aren't about going viral. They're about proving the machine works. Build the system. Trust the flywheel. The results come.`,`Execution Doctrine`)}
  </div>`}function ne(){return`
    <div class="page" id="page-appendices">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">APPENDICES</div>
          <h1 class="section-title reveal" style="text-align:center;">Reference <span class="accent">Materials</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Posting Times · Glossary · Prompt Templates · Quick Reference</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${l(`app`,[{label:`A · POSTING TIMES`,content:re()},{label:`B · GLOSSARY`,content:ie()},{label:`C · PROMPTS`,content:ae()},{label:`D · REFERENCES`,content:oe()}])}
      </div></div>
    </div>`}function re(){return`<div class="content-block">
    <h2 class="section-title">Posting Time <span class="accent">Optimization</span></h2>
    <div class="content-block-title">YouTube Optimal Posting Times</div>
    ${t([`DAY`,`BEST TIME (PT)`,`NOTES`],[[`Monday`,`2:00-3:00 PM`,`Post-lunch engagement`],[`Tuesday`,`2:00-4:00 PM`,`Midweek peak`],[`Wednesday`,`2:00-4:00 PM`,`Revenue Lane day`],[`Thursday`,`12:00-3:00 PM`,`Pre-weekend ramp`],[`Friday`,`12:00-3:00 PM`,`Revenue Lane — Originals`],[`Saturday`,`9:00-11:00 AM`,`Weekend morning viewers`],[`Sunday`,`9:00-11:00 AM`,`Lowest engagement — avoid major drops`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">TikTok Optimal Posting Times</div>
    ${t([`DAY`,`BEST TIMES (ET)`,`NOTES`],[[`Monday`,`6 AM, 10 AM, 10 PM`,`Early & late spikes`],[`Tuesday`,`2 AM, 4 AM, 9 AM`,`Early risers dominate`],[`Wednesday`,`7 AM, 8 AM, 11 PM`,`Morning + late night`],[`Thursday`,`9 AM, 12 PM, 7 PM`,`Spread throughout day`],[`Friday`,`5 AM, 1 PM, 3 PM`,`Afternoon sweet spot`],[`Saturday`,`11 AM, 7 PM, 8 PM`,`Leisure browsing`],[`Sunday`,`7 AM, 8 AM, 4 PM`,`Morning + afternoon`]])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Instagram Optimal Posting Times</div>
    ${t([`DAY`,`BEST TIME`,`NOTES`],[[`Monday`,`11 AM - 1 PM`,`Lunch break scrolling`],[`Tuesday`,`10 AM - 2 PM`,`Broadest engagement window`],[`Wednesday`,`10 AM - 1 PM`,`Midweek peak`],[`Thursday`,`11 AM - 2 PM`,`Pre-weekend ramp`],[`Friday`,`10 AM - 12 PM`,`End-of-week engagement`],[`Saturday`,`9 AM - 11 AM`,`Weekend morning`],[`Sunday`,`10 AM - 1 PM`,`Leisure browsing`]])}
    ${i(`TIMEZONE NOTE`,`All YouTube times are Pacific Time. TikTok times are Eastern Time. Instagram times are in your audience's primary timezone. Adjust based on your analytics.`)}
  </div>`}function ie(){return`<div class="content-block">
    <h2 class="section-title">N o K <span class="accent">Glossary</span></h2>
    <div class="table-wrapper">
      <table class="noir-table">
        <thead><tr><th>TERM</th><th>DEFINITION</th></tr></thead>
        <tbody>
          ${[[`The Speakeasy`,`The N o K brand, channel, and ecosystem`],[`The Doorman`,`Algorithm + brand filters that control discovery`],[`The Knock`,`Engagement action — subscribing, commenting, voting`],[`The Bar`,`Content library — all published videos and songs`],[`The Jukebox`,`Song selection system + community voting`],[`The Bartender`,`Peddy — AI host and narrator`],[`The Regulars`,`Subscribers and loyal community members`],[`The Tab`,`Revenue and monetization tracking`],[`The Back Room`,`#NoK4 inner circle exclusive content`],[`Bootleg`,`Cover songs (Growth Lane)`],[`The Good Stuff`,`Originals and PD reimaginations (Revenue Lane)`],[`The Password`,`"After 3. You know the knock."`],[`The Main Stage`,`YouTube long-form content`],[`The Set List`,`Content calendar and publishing schedule`],[`Growth Lane`,`Cover song content (Mon/Tue/Thu) — builds audience`],[`Revenue Lane`,`PD + Originals (Wed/Fri) — builds catalog & income`],[`Content ID`,`YouTube's automated copyright detection system`],[`ISRC`,`International Standard Recording Code — unique per song`],[`UPC`,`Universal Product Code — unique per release`],[`DSP`,`Digital Service Provider (Spotify, Apple Music, etc.)`],[`PRO`,`Performance Rights Organization (BMI, ASCAP, SESAC)`],[`MLC`,`Mechanical Licensing Collective`],[`DDEX`,`Digital Data Exchange — metadata standard`],[`AVS`,`Audio Visual Standard — DDEX specification for AI music`],[`CPM`,`Cost Per Mille — revenue per 1,000 ad impressions`],[`RPM`,`Revenue Per Mille — actual earnings per 1,000 views`],[`CTR`,`Click-Through Rate — % of impressions that become views`],[`YPP`,`YouTube Partner Program — monetization eligibility`]].map(([e,t])=>`<tr><td class="cell-highlight">${e}</td><td>${t}</td></tr>`).join(``)}
        </tbody>
      </table>
    </div>
  </div>`}function ae(){return`<div class="content-block">
    <h2 class="section-title">Quick <span class="accent">Prompt Templates</span></h2>
    <p class="section-intro">Copy-paste templates for rapid content production.</p>
    ${c(`SUNO — COVER SONG TEMPLATE`,`
      <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;font-family:var(--font-mono);">[Genre: {GENRE}]
[Style: {SUBSTYLE}]
[Mood: {MOOD}, {ENERGY LEVEL}]
[Instruments: {PRIMARY}, {SECONDARY}, {RHYTHM}]
[Tempo: {BPM} BPM, {FEEL}]
[Vocals: {VOCAL TYPE}, {DELIVERY STYLE}]
[Production: {MIX AESTHETIC}, {ERA/REFERENCE}]

Lyrics:
{PASTE LYRICS HERE — ensure you have rights or they are PD}</code>
    `)}
    ${c(`MIDJOURNEY — ALBUM ART TEMPLATE`,`
      <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;font-family:var(--font-mono);">{SUBJECT} in a {SETTING}, {LIGHTING STYLE}, {COLOR PALETTE: gold, burgundy, deep navy}, {ATMOSPHERE: smoke, shadows, noir}, {ERA/STYLE}, cinematic composition, film grain --ar 1:1 --style raw --v 6.1</code>
    `)}
    ${c(`YOUTUBE DESCRIPTION TEMPLATE`,`
      <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;font-family:var(--font-mono);">{PEDDY INTRO LINE — See Part XXX for options}

🎵 "{SONG TITLE}" — reimagined three ways at the speakeasy.

⏰ Timestamps:
0:00 #NoK1 — {Genre 1}
{TIME} #NoK2 — {Genre 2}
{TIME} #NoK3 — {Genre 3}

🗳 VOTE: Drop #NoK1, #NoK2, or #NoK3 in the comments.
The people's choice gets distributed to all platforms.

🔗 Listen on streaming: {LINK}
📱 Follow: @NoKafter3 everywhere

#NoKafter3 #NoKCovers #MusicReimaginged #{GENRE1} #{GENRE2} #{GENRE3}</code>
    `)}
    ${c(`ELEVENLABS — PEDDY VOICE TEMPLATE`,`
      <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;font-family:var(--font-mono);">Settings:
- Model: Eleven Multilingual v2
- Stability: 35-45% (Standard) / 25-30% (Scarred)
- Similarity Enhancement: 70-80%
- Style Exaggeration: 30-40% (Standard) / 50-65% (Scarred)
- Speaker Boost: ON

Script:
{PASTE SCRIPT FROM PART XXX VOICE LINES}</code>
    `)}
  </div>`}function oe(){return`<div class="content-block">
    <h2 class="section-title">Works Cited &amp; <span class="accent">References</span></h2>
    <div class="content-block-title">Legal & Policy Sources</div>
    <ul style="list-style:none;font-family:var(--font-body);color:var(--text-secondary);line-height:2.2;font-size:var(--fs-small);">
      <li>⋆ ASCAP Policy on AI-Generated Music (2025)</li>
      <li>⋆ BMI AI Music Guidelines (2025)</li>
      <li>⋆ SOCAN AI-Assisted Composition Policy (2025)</li>
      <li>⋆ RIAA v. Suno Litigation Documents (2024)</li>
      <li>⋆ Warner Music / Suno Settlement Announcement (December 2025)</li>
      <li>⋆ Suno Terms of Service (current)</li>
      <li>⋆ YouTube AI Content Policy (September 2025)</li>
      <li>⋆ Spotify AI Disclosure Requirements (September 2025)</li>
    </ul>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Industry Data</div>
    <ul style="list-style:none;font-family:var(--font-body);color:var(--text-secondary);line-height:2.2;font-size:var(--fs-small);">
      <li>⋆ IFPI Global Music Report (2024)</li>
      <li>⋆ Digital Music News</li>
      <li>⋆ Music Business Worldwide</li>
    </ul>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Technical Documentation</div>
    <ul style="list-style:none;font-family:var(--font-body);color:var(--text-secondary);line-height:2.2;font-size:var(--fs-small);">
      <li>⋆ Suno Official Documentation</li>
      <li>⋆ DDEX AVS v006 Specification</li>
      <li>⋆ ElevenLabs API Documentation</li>
      <li>⋆ DistroKid Help Center</li>
      <li>⋆ Copyright.gov Registration Guidelines</li>
    </ul>

    <!-- DOCUMENT VERSION -->
    <div style="margin-top:var(--space-3xl);text-align:center;padding:var(--space-xl);border:1px solid var(--gold-dim);">
      <div style="font-size:var(--fs-label);letter-spacing:var(--ls-wide);color:var(--gold);">— N o K — ORGANIZED OPERATIONS</div>
      <div style="font-family:var(--font-body);font-size:var(--fs-body);color:var(--text-secondary);margin-top:8px;">Version 14.1 — Comprehensive Operating Bible</div>
      <div style="font-family:var(--font-body);font-style:italic;font-size:var(--fs-small);color:var(--text-muted);margin-top:8px;">an Oracle Vision</div>
      <div style="margin-top:var(--space-md);font-size:var(--fs-micro);letter-spacing:4px;color:var(--gold-dim);">knock . . . KnocK-KNOCK</div>
    </div>
  </div>`}var $=[{route:`/`,icon:`🗝️`,label:`Entrance`,group:``},{route:`/book1`,icon:`I`,label:`The Foundation`,group:`BOOKS`},{route:`/book2`,icon:`II`,label:`The Architecture`,group:`BOOKS`},{route:`/book3`,icon:`III`,label:`The Operations`,group:`BOOKS`},{route:`/book4`,icon:`IV`,label:`The Distribution`,group:`BOOKS`},{route:`/book5`,icon:`V`,label:`The Production`,group:`BOOKS`},{route:`/book6`,icon:`VI`,label:`The Catalog`,group:`BOOKS`},{route:`/book7`,icon:`VII`,label:`The Business`,group:`BOOKS`},{route:`/book8`,icon:`VIII`,label:`The Infrastructure`,group:`BOOKS`},{route:`/book9`,icon:`IX`,label:`The Voice`,group:`BOOKS`},{route:`/book10`,icon:`X`,label:`The Execution`,group:`BOOKS`},{route:`/appendices`,icon:`⧫`,label:`Appendices`,group:`REFERENCE`}],se={"/":ee,"/book1":f,"/book2":_,"/book3":S,"/book4":D,"/book5":j,"/book6":te,"/book7":R,"/book8":U,"/book9":q,"/book10":X,"/appendices":ne};function ce(){le(),ue(),de(),fe()}function le(){let e=document.getElementById(`sidebarNav`),t=``,n=``;$.forEach(e=>{e.group&&e.group!==t&&(t=e.group,n+=`<div class="nav-group"><div class="nav-group-label">${t}</div>`),n+=`
      <a class="nav-item" data-route="${e.route}" href="#${e.route}">
        <span class="nav-num">${e.icon}</span>
        <span>${e.label}</span>
      </a>`}),n+=`</div>`,e.innerHTML=n}function ue(){let t=document.getElementById(`preloader`),n=document.getElementById(`door`),r=document.getElementById(`app-shell`),i=!1;function a(){if(i)return;i=!0;let a=document.getElementById(`knockIndicator`);a.classList.add(`show`),a.querySelectorAll(`.knock-dot`).forEach((e,t)=>{setTimeout(()=>e.classList.add(`active`),t===0?0:t===1?500:650)}),setTimeout(()=>{n.classList.add(`opening`)},1200),setTimeout(()=>{t.classList.add(`hidden`),r.classList.remove(`hidden`),document.body.style.overflow=``,new e(se,document.getElementById(`app`)).resolve()},1800)}t.addEventListener(`click`,a),t.addEventListener(`touchstart`,a,{passive:!0}),document.addEventListener(`keydown`,e=>{!i&&(e.key===`Enter`||e.key===` `)&&a()}),setTimeout(()=>{i||a()},7e3),document.body.style.overflow=`hidden`}function de(){let e=document.getElementById(`hamburger`),t=document.getElementById(`sidebar`),n=null;e.addEventListener(`click`,()=>{let i=t.classList.toggle(`open`);e.classList.toggle(`active`),i?(n=document.createElement(`div`),n.className=`sidebar-overlay show`,n.addEventListener(`click`,r),document.body.appendChild(n)):r()}),t.addEventListener(`click`,e=>{e.target.closest(`.nav-item`)&&r()});function r(){t.classList.remove(`open`),e.classList.remove(`active`),n&&=(n.remove(),null)}document.addEventListener(`keydown`,e=>{e.key===`Escape`&&r()})}function fe(){document.addEventListener(`mousemove`,e=>{let t=(e.clientX/window.innerWidth-.5)*20,n=(e.clientY/window.innerHeight-.5)*20;document.querySelectorAll(`.smoke`).forEach((e,r)=>{let i=(r+1)*.4;e.style.transform=`translate(${t*i}px, ${n*i}px)`})})}ce();