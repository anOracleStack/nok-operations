import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard } from '../components/helpers.js';

export default function book7() {
  return `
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
          ${createTabs('b7', [
            { label: 'XXII · TOOL STACK', content: partXXII() },
            { label: 'XXIII · MARKETING', content: partXXIII() },
            { label: 'XXIV · REVENUE', content: partXXIV() },
            { label: 'XXV · RISK & LEGAL', content: partXXV() },
          ])}
        </div>
      </div>
    </div>`;
}

function partXXII() {
  return `
    <div class="content-block">
      <div class="section-label">Part XXII</div>
      <h2 class="section-title">Complete Tool Stack &amp; <span class="accent">Monthly Costs</span></h2>

      <!-- INTERACTIVE COST CALCULATOR -->
      <div class="content-block-title">Interactive Cost Calculator</div>
      <p style="font-family:var(--font-body);color:var(--text-muted);font-size:var(--fs-small);margin-bottom:var(--space-md);">Toggle tools on/off to calculate your monthly spend.</p>

      <div style="font-size:11px;letter-spacing:3px;color:var(--gold);margin:var(--space-md) 0 8px;">— REQUIRED —</div>
      ${[
        ['Suno Premier', 30, 'Music generation'],
        ['ElevenLabs Creator', 22, 'Peddy voice'],
        ['DistroKid Musician Plus', 3, 'Distribution'],
        ['Canva Pro', 13, 'Thumbnails/art'],
      ].map(([name, cost, purpose]) => `
        <div class="calc-row">
          <label><input type="checkbox" class="calc-checkbox" data-cost="${cost}" checked> ${name} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;font-size:12px;">${purpose}</span></label>
          <span class="calc-price">$${cost}/mo</span>
        </div>
      `).join('')}

      <div style="font-size:11px;letter-spacing:3px;color:var(--gold);margin:var(--space-lg) 0 8px;">— RECOMMENDED —</div>
      ${[
        ['MidJourney Standard', 30, 'Album art'],
        ['RunwayML Standard', 15, 'Video generation'],
        ['Notion Plus', 10, 'Database/docs'],
        ['Airtable Team', 20, 'Catalog tracking'],
        ['VidIQ Pro', 7.50, 'YouTube SEO'],
      ].map(([name, cost, purpose]) => `
        <div class="calc-row">
          <label><input type="checkbox" class="calc-checkbox" data-cost="${cost}"> ${name} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;font-size:12px;">${purpose}</span></label>
          <span class="calc-price">$${cost}/mo</span>
        </div>
      `).join('')}

      <div style="font-size:11px;letter-spacing:3px;color:var(--gold);margin:var(--space-lg) 0 8px;">— OPTIONAL —</div>
      ${[
        ['ChatGPT Plus', 20, 'Lyric writing, planning'],
        ['Claude Pro', 20, 'Narrative refinement'],
        ['Gemini Pro', 20, 'Structural optimization'],
        ['Adobe Photography', 10, 'Image editing'],
        ['Artlist Music+SFX', 17, 'Sound effects'],
        ['TubeBuddy Pro', 8, 'YouTube optimization'],
      ].map(([name, cost, purpose]) => `
        <div class="calc-row">
          <label><input type="checkbox" class="calc-checkbox" data-cost="${cost}"> ${name} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;font-size:12px;">${purpose}</span></label>
          <span class="calc-price">$${cost}/mo</span>
        </div>
      `).join('')}

      <div class="calc-total">
        <span class="calc-total-label">MONTHLY TOTAL</span>
        <span class="calc-total-value" id="calc-total">$68/mo</span>
      </div>

      <!-- COST SCENARIOS -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Monthly Cost Scenarios</div>
      ${createTable(
        ['SCENARIO', 'MONTHLY', 'ANNUAL', 'INCLUDES'],
        [
          ['<span style="color:var(--gold);">Minimum Viable</span>', '$55/mo', '$660/yr', 'Suno + ElevenLabs + DistroKid + Canva Free'],
          ['<span style="color:var(--gold-bright);">Recommended</span>', '$108/mo', '$1,296/yr', 'Required + MidJourney + Notion'],
          ['Full Stack', '$210/mo', '$2,520/yr', 'All Required + Recommended + Select Optional'],
        ]
      )}

      <!-- AI TOOLS COMPARISON -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Browser Automation Agents</div>
      ${createTable(
        ['TOOL', 'AVAILABILITY', 'COST', 'RELIABILITY', 'LOGIN'],
        [
          ['Browser Use', 'Open source', 'Free', '89% (WebVoyager)', 'Via profiles'],
          ['OpenAI Operator', 'ChatGPT Pro', '$200/mo', '58-87%', 'User takeover'],
          ['Claude Computer Use', 'API only', '~$0.30/min', '~56%', 'Complex setup'],
          ['Google Mariner', 'Ultra subs', '$250/mo', '83.5%', 'Limited beta'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Coding Agents</div>
      ${createTable(
        ['TOOL', 'AUTO-DEPLOY', 'PRICE', 'BEST FOR'],
        [
          ['Replit Agent', 'One-click', '$25/mo', 'Full-stack MVPs'],
          ['bolt.new', 'Netlify', '$20/mo', 'Browser prototypes'],
          ['v0 (Vercel)', 'Vercel only', '$20/mo', 'Frontend/UI'],
          ['Cursor', 'IDE only', '$20/mo', 'Code editing'],
          ['Claude Code', 'Terminal', '$20/mo', 'Git workflows'],
          ['Devin', 'Full pipeline', '$500/mo', 'Enterprise'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Emerging AI Music Tools</div>
      ${createTable(
        ['TOOL', 'TYPE', 'NOTES'],
        [
          ['AceStep', 'Music generation', 'Alternative to Suno'],
          ['DiffRythm', 'Music generation', 'Diffusion-based'],
          ['YuE', 'Music generation', 'Emerging platform'],
          ['Moises AI', 'Stem separation', 'Superior to basic tools'],
          ['Controlla Voice', 'Voice cloning', 'Singing-specific'],
        ]
      )}

      ${createWarning('CREATIVE AI API STATUS', `
        ${createTable(
          ['PLATFORM', 'API', 'STATUS'],
          [
            ['RunwayML', 'Public', '$0.05/sec — Excellent docs'],
            ['ElevenLabs', 'Public', '$5-99/mo — Excellent docs'],
            ['MidJourney', '<span style="color:var(--blood);">NONE</span>', 'Third-party services VIOLATE TOS'],
            ['Suno', '<span style="color:var(--blood);">NONE</span>', 'Unofficial wrappers only — risky'],
          ]
        )}
        <p style="margin-top:8px;">Use DALL-E/Flux for images, RunwayML for video. Defer MidJourney &amp; Suno automation until official APIs exist.</p>
      `)}
    </div>
  `;
}

function partXXIII() {
  return `
    <div class="content-block">
      <div class="section-label">Part XXIII</div>
      <h2 class="section-title">Marketing <span class="accent">Spend</span> Tiers</h2>

      <div class="card-grid">
        ${createCard('TIER 1 — $0/mo', 'Organic Only', 'SEO, hashtag strategy, community engagement, cross-promotion. Slow growth (100-500 subs/month). Good for proof-of-concept.')}
        ${createCard('TIER 2 — $100/mo', 'Testing Phase', 'TikTok $60 | YouTube $40. ~8.5K TikTok impressions, ~400-1.3K YouTube views. Test which content resonates.')}
        ${createCard('TIER 3 — $500/mo', 'Serious Investment', 'TikTok $300 | YouTube $200. ~43K impressions, 22-227 new subs. Break-even: 10-15 months.')}
        ${createCard('TIER 4 — $1,000/mo', 'Scaled Growth', 'TikTok $600 | YouTube $400. ~86K impressions, 56-454 new subs. Promote winner videos + playlist sessions.')}
      </div>

      ${createWarning('SPEND ALLOCATION RULE', `
        <p><strong>NEVER</strong> scale spend on cover days (Mon/Tue/Thu). <strong>ONLY</strong> scale on Wednesday (PD) &amp; Friday (Originals).</p>
        <p style="margin-top:8px;">Default: 60% TikTok (discovery) / 40% YouTube (conversion)</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Social Media API Costs</div>
      ${createTable(
        ['PLATFORM', 'API COST', 'POSTING LIMITS', 'NOTES'],
        [
          ['Twitter/X', '$200/mo (Basic)', '50,000/mo', 'Significant barrier — defer'],
          ['Instagram', 'Free', '50/24 hours', 'Business account + Meta review'],
          ['LinkedIn', 'Free', 'Varies', 'Partner Program approval'],
          ['TikTok', 'Free', '~15/day', 'App audit for public posts'],
          ['YouTube', 'Free (quota)', '10,000 units/day', 'OAuth + verification'],
        ]
      )}
    </div>
  `;
}

function partXXIV() {
  return `
    <div class="content-block">
      <div class="section-label">Part XXIV</div>
      <h2 class="section-title">Revenue Model &amp; <span class="accent">Unit Economics</span></h2>

      <div class="content-block-title">Revenue Stack (By Dependability)</div>
      ${createTable(
        ['RANK', 'SOURCE', 'TIMELINE', 'DEPENDABILITY'],
        [
          ['#1', 'YouTube Ad Revenue', 'Month 6+', '<span style="color:var(--gold);">HIGH</span>'],
          ['#2', 'Streaming Royalties', 'Month 3+', 'MEDIUM'],
          ['#3', 'Direct-to-Fan Sales', 'Month 3+', 'MEDIUM'],
          ['#4', 'Merch / IP Bundles', 'Month 12+', 'MEDIUM'],
          ['#5', 'Sample Packs / Stems', 'Year 2+', 'LOW'],
          ['#6', 'Sync Licensing', 'Year 2+', 'LOW'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">YouTube CPM Deep Dive</div>
      <div class="stat-grid">
        ${createStatCard('AVERAGE CPM', '$1.36/1K views')}
        ${createStatCard('RPM RANGE', '$0.50-$2.00/1K')}
        ${createStatCard('1M VIEWS', '$1,200-$6,000')}
        ${createStatCard('BREAK-EVEN', '~80,000 views/mo')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Seasonal CPM Variation</div>
      ${createTable(
        ['PERIOD', 'CPM', 'STRATEGY'],
        [
          ['Q4 (Oct-Dec)', '<span style="color:var(--gold-bright);">$6.30+</span>', 'Schedule major releases here'],
          ['April-May', '<span style="color:var(--gold-bright);">$6.30+</span>', 'Spring ad spending surge'],
          ['January', '$1.98', 'Post-holiday — use for testing'],
          ['August', '$1.76', 'Summer slow — catalog building'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Revenue Projections by Channel Size</div>
      ${createTable(
        ['CHANNEL SIZE', 'MONTHLY REVENUE', 'NOTES'],
        [
          ['10K-50K subs', '$400-$2,050', 'Early monetization'],
          ['100K-500K subs', '$5,500-$27,000', 'Mid-tier channel'],
          ['1M+ subs', '$55,000-$320,000+', 'Major channel'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Streaming Revenue</div>
      ${createTable(
        ['PLATFORM', 'PAYOUT/STREAM'],
        [
          ['Apple Music', '$0.007-0.01'],
          ['Tidal', '$0.008-0.013'],
          ['Spotify', '$0.003-0.005'],
          ['YouTube Music', '$0.002-0.003'],
          ['Amazon Music', '$0.003-0.004'],
        ]
      )}
      <div class="stat-grid" style="margin-top:var(--space-md);">
        ${createStatCard('1,000 STREAMS', '~$4')}
        ${createStatCard('100,000 STREAMS', '~$400')}
        ${createStatCard('BREAK-EVEN (STREAMING)', '~27,000 streams/mo')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Multi-Stream Revenue Tiers</div>
      <div class="card-grid">
        ${createCard('TIER 1 — DAY 1', 'Launch', 'YouTube ad revenue + DistroKid distribution + Content ID registration')}
        ${createCard('TIER 2 — 1K SUBS', 'Monetization', 'YouTube Partner Program + Patreon/Inner Circle + Basic merch')}
        ${createCard('TIER 3 — 10K SUBS', 'Expansion', 'YouTube Merch Shelf + Royalty-free library + Brand partnerships')}
        ${createCard('TIER 4 — 100K SUBS', 'Scale', 'Sync licensing agents + Major brand deals + Multi-channel + IP licensing')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Direct-to-Fan Model</div>
      ${createQuote("Successful artists sell before they stream. I've made like $45,000 for an accumulation of 1 billion streams on Spotify... there's a real disconnect here.", 'Snoop Dogg')}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Royalty Collection Entities</div>
      ${createTable(
        ['ENTITY', 'WHAT THEY COLLECT'],
        [
          ['DistroKid', 'Streaming royalties (master recording)'],
          ['PRO (BMI/ASCAP/SESAC)', 'Performance royalties'],
          ['SoundExchange', 'Non-interactive streaming (internet radio)'],
          ['MLC', 'Mechanical royalties from DSPs (US)'],
          ['Songtrust', 'International performance royalties'],
        ]
      )}
    </div>
  `;
}

function partXXV() {
  return `
    <div class="content-block">
      <div class="section-label">Part XXV</div>
      <h2 class="section-title">Risk Playbook &amp; <span class="accent">Legal</span></h2>

      <!-- DO NOT DO -->
      <div class="content-block-title">Do-Not-Do List (Channel Health)</div>
      ${createWarning('NEVER DO THESE', `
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
      ${createTable(
        ['RISK', 'PROBABILITY', 'IMPACT', 'MITIGATION'],
        [
          ['Content ID on cover', '<span style="color:var(--gold);">HIGH</span>', 'LOW', 'Expected — Growth Lane only'],
          ['Manual copyright strike', 'LOW', '<span style="color:var(--blood);">HIGH</span>', 'Verify PD status thoroughly'],
          ['AI content demonetization', 'MEDIUM', '<span style="color:var(--blood);">HIGH</span>', 'Honest disclosure, human contribution'],
          ['Algorithm suppression', 'MEDIUM', 'MEDIUM', 'Format diversity, engagement focus'],
          ['Platform policy change', 'MEDIUM', '<span style="color:var(--blood);">HIGH</span>', 'Multi-platform presence'],
        ]
      )}

      <!-- FOUR BIG NO-NOS -->
      ${createWarning('☠ FOUR BIG NO-NOS OF SELLING SUNO SONGS', `
        ${createTable(
          ['#', 'NO-NO', 'WHY'],
          [
            ['1', 'Selling free plan songs', 'FREE tier = NO commercial rights'],
            ['2', 'Thinking upgrade fixes old songs', 'Old songs stay non-commercial FOREVER'],
            ['3', '100% AI, 0% you', 'No human contribution = no copyright'],
            ['4', 'Using stuff you don\'t own', 'Samples, lyrics, melodies without rights'],
          ]
        )}
        <p style="margin-top:12px;font-style:italic;">"You cannot just prompt Suno, pick the best output, &amp; sell it. That's not how copyright works."</p>
      `)}

      <!-- AI COVER GRAY AREA -->
      ${createWarning('AI COVER SONGS — GRAY AREA WARNING', `
        <p>"This is wrong &amp; this is going to change sooner rather than later."</p>
        <p style="margin-top:8px;"><strong>N o K POSITION:</strong> Gray area exploitation is EXPLICITLY NOT RECOMMENDED.</p>
        <p style="margin-top:8px;">Alternative: Growth Lane covers accept Content ID (legitimate). Revenue Lane uses PD + originals (clean).</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">ASCAP/BMI Policy on AI Music</div>
      ${createTable(
        ['SCENARIO', 'PRO ELIGIBILITY'],
        [
          ['100% human-created', '<span style="color:var(--gold);">Fully eligible</span>'],
          ['AI for minor tasks (titles, mastering)', '<span style="color:var(--gold);">Fully eligible</span>'],
          ['Partially AI (AI verse + human lyrics)', 'Eligible with disclosure'],
          ['Prompt-only / fully AI', '<span style="color:var(--blood);">NOT eligible</span>'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Warner Music / Suno Settlement (Dec 2025)</div>
      <div class="card-grid">
        ${createCard('ARTIST CONTROL', 'Full control over name, image, likeness, voice, and compositions in AI music')}
        ${createCard('NEW MODELS 2026', 'Suno will launch new licensed models — current models deprecated')}
        ${createCard('DOWNLOAD LIMITS', 'Downloading will require paid account with monthly caps')}
        ${createCard('SONGKICK ACQUIRED', 'Suno acquired Songkick from Warner as part of deal')}
      </div>

      ${createWarning('ACTIONABLE: DOWNLOAD ALL SUNO CONTENT NOW', `
        <p>Paid Suno users should download ALL existing commercially intended output <strong>IMMEDIATELY</strong> — before new model restrictions or deprecation is implemented.</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">The "No-AI" Directive</div>
      ${createQuote('Never mention AI or Suno in public-facing content. The speakeasy doesn\'t explain its methods. We just make music. If asked: "We don\'t discuss our production methods."', 'Official N o K Policy')}

      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Music Legal Timeline</div>
      ${createTable(
        ['DATE', 'EVENT'],
        [
          ['Dec 2023', 'Suno AI becomes widely available'],
          ['Apr 2024', 'Udio AI Beta released'],
          ['May 2024', 'Suno raises $125M ($2B+ valuation)'],
          ['Jun 2024', 'RIAA files lawsuits against Suno & Udio'],
          ['Jun 2025', 'Settlement talks begin'],
          ['Oct 2025', 'Udio-UMG settlement announced'],
          ['Nov 2025', 'Suno-WMG settlement announced'],
          ['Early 2026', 'New licensed Suno models expected'],
        ]
      )}
    </div>
  `;
}
