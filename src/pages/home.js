import { createQuote, createCard, createTable, createStatCard } from '../components/helpers.js';

export default function home() {
  return `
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

          ${createQuote(
            'The lock on the door is heavy. Cold steel. The kind that don\'t care about your sob story or your resume. Inside, the air is thick with the smell of good times, down-n-outers, winners, sinners, cheap booze, cheaper women, &amp; the ozone hum of servers runnin\' hot.',
            'Paul "Peddy" Peddler'
          )}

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
            ${createStatCard('BRAND NAME', '— N o K —')}
            ${createStatCard('HANDLE', '@NoKafter3')}
            ${createStatCard('DOMAIN', 'NoKafter3.com')}
            ${createStatCard('TEXT TAGLINE', 'After 3. You know the knock.')}
            ${createStatCard('AUDIO TAGLINE', 'knock . . . KnocK-KNOCK')}
            ${createStatCard('PARENT', 'an Oracle Vision')}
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
                    ${Array.from({length: 24}, (_, i) => `<div class="wave-bar" style="animation-delay:${(i * 0.05).toFixed(2)}s;"></div>`).join('')}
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
            ${[
              ['I', 'The Foundation', 'Brand Identity · Peddy · Visual System · Two-Lane Engine', '/book1'],
              ['II', 'The Architecture', 'Content Architecture · Platform Rules · Calendar · Publishing', '/book2'],
              ['III', 'The Operations', 'PRE-POST Checklist · POST-POST · Captions · Voting System', '/book3'],
              ['IV', 'The Distribution', 'Streaming Strategy · DDEX Metadata · Distribution Workflow', '/book4'],
              ['V', 'The Production', 'Suno Playbook · Genre Prompts · Theme Song · AI Video', '/book5'],
              ['VI', 'The Catalog', 'Cover Songs (50+) · Public Domain (75+)', '/book6'],
              ['VII', 'The Business', 'Tool Stack · Marketing Spend · Revenue Model · Legal', '/book7'],
              ['VIII', 'The Infrastructure', 'Database Schema · Rights Tracking · Workflow Automation', '/book8'],
              ['IX', 'The Voice', 'Voice & Tone Doctrine · Brand Voice Lines', '/book9'],
              ['X', 'The Execution', 'Immediate Actions · 90-Day Launch Timeline', '/book10'],
            ].map(([num, title, desc, route]) => `
              <a href="#${route}" class="doctrine-card reveal" style="text-decoration:none;cursor:pointer;">
                <div class="doctrine-num">BOOK ${num}</div>
                <div class="doctrine-text">${title}</div>
                <div class="doctrine-desc">${desc}</div>
              </a>
            `).join('')}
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
            ${createStatCard('STRATEGICALLY DESIGNED TO', 'Bring attention through cover drops → Convert to monetizable releases → Build defensible catalog')}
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

    </div>`;
}
