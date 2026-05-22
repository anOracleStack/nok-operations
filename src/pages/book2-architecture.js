import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard, createCalDay } from '../components/helpers.js';

export default function book2() {
  return `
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
          ${createTabs('b2', [
            { label: 'V · CONTENT', content: partV() },
            { label: 'VI · PLATFORM RULES', content: partVI() },
            { label: 'VII · CALENDAR', content: partVII() },
            { label: 'VIII · PUBLISHING', content: partVIII() },
          ])}
        </div>
      </div>
    </div>`;
}

function partV() {
  return `
    <div class="content-block">
      <div class="section-label">Part V</div>
      <h2 class="section-title">Content <span class="accent">Architecture</span></h2>
      <p class="section-intro">The 3-version format, dopamine engineering, and the content pillars that make the machine run.</p>

      <div class="content-block-title">The 3-Version Format — Core Rule</div>
      ${createQuote('Every song gets exactly 3 genre versions. Not 2. Not 4. Three. This is the atomic unit of N o K content.', 'Content Doctrine')}
      <div class="card-grid">
        ${createCard('#NoK1', 'Version One', 'First genre interpretation. Often the most accessible or trending style.')}
        ${createCard('#NoK2', 'Version Two', 'Second genre interpretation. Contrasting feel — if #1 is upbeat, #2 goes dark.')}
        ${createCard('#NoK3', 'Version Three', 'Third genre interpretation. The wildcard. Most experimental, most surprising.')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Genre Selection Strategy</div>
      ${createTable(
        ['RULE', 'DESCRIPTION'],
        [
          ['Contrast is king', 'All 3 versions must be AUDIBLY different within 5 seconds'],
          ['Cover full spectrum', 'Aim for: 1 upbeat/modern + 1 emotional/acoustic + 1 experimental/unexpected'],
          ['No genre repeats', 'If one version is Synthwave, no other version can be Synthwave-adjacent'],
          ['Audience training', 'Regularly introduce genres your audience hasn\'t heard — expand their palette'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Dopamine Ladder Framework</div>
      <div class="card-grid">
        ${createCard('STEP 1', 'Hook (0-3 sec)', 'Instant audio/visual grab. The scroll-stopper. Most critical 3 seconds.')}
        ${createCard('STEP 2', 'Intrigue (3-8 sec)', 'Something unexpected. Genre reveal, voice shift, visual surprise.')}
        ${createCard('STEP 3', 'Pattern (8-15 sec)', 'Establish the groove. Viewer settles in. Rhythm created.')}
        ${createCard('STEP 4', 'Break (15-25 sec)', 'Pattern disruption. New element introduced. Re-engagement spike.')}
        ${createCard('STEP 5', 'Payoff (25-45 sec)', 'Emotional climax. The moment they\'ll remember and share.')}
        ${createCard('STEP 6', 'CTA (final 5 sec)', 'Vote, subscribe, comment. Clear, single ask. Don\'t stack CTAs.')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Content Pillars</div>
      ${createTable(
        ['PILLAR', 'FORMAT', 'FREQUENCY'],
        [
          ['3-Version Drops', 'Long-form (8-15 min)', '5x/week (Mon-Fri)'],
          ['Genre Reveal Shorts', 'Shorts (15-60 sec)', '3x per video (15 per week)'],
          ['Community Voting', 'Polls + comment hashtags', 'Every drop'],
          ['Peddy Monologues', 'Short narration clips', '2-3x/week'],
          ['Behind-the-Speakeasy', 'Process/lore content', '1x/week optional'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">#NoK4 — Inner Circle Exclusive</div>
      ${createQuote('The back room of the speakeasy. Where the real ones go. Exclusive content, early access, alternate versions, and the things that don\'t make it to the main floor.', '#NoK4 Doctrine')}
      <div class="card-grid">
        ${createCard('EARLY ACCESS', 'Pre-release versions before public drop')}
        ${createCard('ALTERNATE CUTS', 'Extended versions, mashups, experiments')}
        ${createCard('VOTING POWER', 'Inner circle votes count 2x')}
        ${createCard('DIRECT LINE', 'Song requests and genre suggestions')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Genre Performance Analysis</div>
      ${createTable(
        ['PERFORMANCE', 'GENRES', 'NOTES'],
        [
          ['<span style="color:var(--gold);">HIGH POTENTIAL</span>', 'Synthwave (25% growth), Cinematic Orchestra, Dark Jazz', 'Strong engagement, growing demand'],
          ['<span style="color:var(--text-secondary);">STABLE</span>', 'Neo-Soul, R&B, Blues, Country Reimagined', 'Reliable audience, steady performance'],
          ['<span style="color:var(--blood);">OVERSATURATED</span>', 'Lo-fi Hip-Hop, Basic Pop Covers', 'Too much competition, avoid as primary'],
          ['<span style="color:var(--gold-bright);">WHITE SPACE</span>', 'Neo City Pop (+999%), Afrobeat Fusion, Baroque Trap', 'Massive opportunity, first-mover advantage'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Visual Compression</div>
      ${createCard('CONCEPT', 'Dense information in minimal visual space', 'Every thumbnail, every frame should communicate genre + mood + brand in under 2 seconds. Compress meaning into visual shorthand.')}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Creator Likability Framework</div>
      ${createTable(
        ['DIMENSION', 'STRATEGY', 'IMPLEMENTATION'],
        [
          ['Presentation', 'Professional but approachable', 'Consistent visual quality, no sloppy uploads'],
          ['Vibe', 'Confident, not arrogant', 'Peddy\'s voice: charming roast, never mean-spirited'],
          ['Joy', 'Genuine enthusiasm for music', 'Let excitement for good genre flips show through'],
          ['Problem Solving', 'Serve the audience need', '"You wanted a jazz version? The speakeasy delivers."'],
        ]
      )}
    </div>
  `;
}

function partVI() {
  return `
    <div class="content-block">
      <div class="section-label">Part VI</div>
      <h2 class="section-title">Platform Rules &amp; <span class="accent">Restrictions</span></h2>

      <div class="content-block-title">Content ID Claims vs. Copyright Strikes</div>
      ${createWarning('CRITICAL DISTINCTION', `
        <p style="margin-bottom:12px;">These are NOT the same thing. Confusing them can cost you your channel.</p>
        ${createTable(
          ['ASPECT', 'CONTENT ID CLAIM', 'COPYRIGHT STRIKE'],
          [
            ['Severity', '<span style="color:var(--gold);">LOW — Expected</span>', '<span style="color:var(--blood);">HIGH — Channel threat</span>'],
            ['What happens', 'Revenue redirected to rights holder', 'Video removed, strike on record'],
            ['Channel impact', 'None — video stays up', '3 strikes = channel terminated'],
            ['N o K protocol', 'ACCEPT on Growth Lane covers', 'AVOID at all costs'],
            ['Action needed', 'None — this is by design', 'Dispute or remove immediately'],
          ]
        )}
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">YouTube Shorts Growth Stats</div>
      <div class="stat-grid">
        ${createStatCard('SUBSCRIBER GROWTH', '3.5x more than channels without Shorts')}
        ${createStatCard('DISCOVERY', '45% of viewers discover via Shorts first')}
        ${createStatCard('NEW SUBSCRIBERS', '60% of new subs come from Shorts')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">TikTok Discovery Stats</div>
      <div class="stat-grid">
        ${createStatCard('BILLBOARD IMPACT', '84% of Billboard Global 200 first gained traction on TikTok')}
        ${createStatCard('ROLE', 'Discovery ONLY — not direct monetization for AI content')}
      </div>
      ${createWarning('TIKTOK CREATOR REWARDS — AI EXCLUSION', `
        <p>TikTok\'s Creator Rewards Program explicitly excludes AI-generated content from monetization. Use TikTok for <strong>discovery only</strong> — funnel to YouTube for revenue.</p>
      `)}

      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Disclosure Requirements</div>
      ${createTable(
        ['PLATFORM', 'REQUIREMENT', 'N o K COMPLIANCE'],
        [
          ['YouTube', 'Must label "Altered or synthetic content"', 'Apply label. Do NOT elaborate beyond requirement.'],
          ['Spotify', 'AI disclosure at upload (Sep 2025)', 'Comply with disclosure. Human lyrics = eligible.'],
          ['TikTok', 'Must disclose AI-generated content', 'Label as required. Do not over-disclose.'],
          ['Instagram', 'AI content labeling (evolving)', 'Monitor policy. Apply labels when required.'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Cross-Posting Requirements</div>
      <div class="card-grid">
        ${createCard('01', 'Remove Watermarks', 'NEVER post a TikTok-watermarked video to YouTube or vice versa. Algorithm penalty.')}
        ${createCard('02', 'Stagger by 24-48 Hours', 'Don\'t post everywhere simultaneously. Platform-specific timing.')}
        ${createCard('03', 'Platform-Native Adaptation', 'Resize, re-caption, adjust for each platform\'s native format.')}
        ${createCard('04', 'Unique Captions', 'Write platform-specific captions. Copy-paste = algorithm penalty.')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Subscriber Fatigue Statistics</div>
      ${createTable(
        ['SOURCE', 'FINDING'],
        [
          ['VidIQ', '12+ videos/month = 8x view growth compared to less frequent posters'],
          ['McKinsey', '63% retention drop when upload frequency exceeds audience absorption rate'],
          ['N o K Balance', '5 long-form/week + 15 Shorts = aggressive but within retention threshold'],
        ]
      )}
    </div>
  `;
}

function partVII() {
  return `
    <div class="content-block">
      <div class="section-label">Part VII</div>
      <h2 class="section-title">The <span class="accent">Calendar</span></h2>
      <p class="section-intro">Seven days. Two lanes. Zero ambiguity.</p>

      <div class="calendar-grid">
        ${createCalDay('MON', 'Cover Drop #1', 'GROWTH', 'growth')}
        ${createCalDay('TUE', 'Cover Drop #2', 'GROWTH', 'growth')}
        ${createCalDay('WED', 'Public Domain', 'REVENUE', 'revenue')}
        ${createCalDay('THU', 'Cover Drop #3', 'GROWTH', 'growth')}
        ${createCalDay('FRI', 'Originals', 'REVENUE', 'revenue')}
        ${createCalDay('SAT', 'Compile & Prep', 'OPERATIONS', 'compile')}
        ${createCalDay('SUN', 'Rest & Review', 'REVIEW', 'rest')}
      </div>

      <div style="margin-top:var(--space-lg);">
        ${createTable(
          ['DAY', 'LANE', 'CONTENT TYPE', 'REVENUE SPLIT', 'SHORTS'],
          [
            ['Monday', '<span style="color:var(--gold);">GROWTH</span>', 'Cover Song Drop', 'Content ID → Rights Holder', '3 cuts (15s/30s/60s)'],
            ['Tuesday', '<span style="color:var(--gold);">GROWTH</span>', 'Cover Song Drop', 'Content ID → Rights Holder', '3 cuts (15s/30s/60s)'],
            ['Wednesday', '<span style="color:#E5C893;">REVENUE</span>', 'Public Domain Reimagined', '100% Yours', '3 cuts (15s/30s/60s)'],
            ['Thursday', '<span style="color:var(--gold);">GROWTH</span>', 'Cover Song Drop', 'Content ID → Rights Holder', '3 cuts (15s/30s/60s)'],
            ['Friday', '<span style="color:#E5C893;">REVENUE</span>', 'Original Composition', '100% Yours', '3 cuts (15s/30s/60s)'],
            ['Saturday', '—', 'Compile, Prep, Schedule', '—', '—'],
            ['Sunday', '—', 'Rest, Review Analytics', '—', '—'],
          ]
        )}
      </div>

      ${createWarning('SPEND ALLOCATION RULE', `
        <p><strong>NEVER</strong> scale ad spend on cover days (Mon/Tue/Thu). <strong>ONLY</strong> scale spend on Wednesday (PD) &amp; Friday (Originals). Default: 60% TikTok, 40% YouTube.</p>
      `)}
    </div>
  `;
}

function partVIII() {
  return `
    <div class="content-block">
      <div class="section-label">Part VIII</div>
      <h2 class="section-title">Publishing <span class="accent">Schedule</span></h2>
      <p class="section-intro">When to post, where to post, and why timing is a weapon.</p>

      <div class="content-block-title">Daily Publishing Workflow</div>
      <div class="card-grid">
        ${createCard('MORNING', 'Schedule long-form YouTube video for optimal posting time (2-4 PM PT weekdays)')}
        ${createCard('AFTERNOON', 'Post first Short to TikTok at platform peak time')}
        ${createCard('EVENING', 'Post second Short + Instagram Reel during evening engagement window (7-9 PM)')}
        ${createCard('NIGHT', 'Post third Short. Engage with comments. Review metrics from morning post.')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Shorts Production Per Video</div>
      ${createTable(
        ['CUT', 'DURATION', 'CONTENT', 'PURPOSE'],
        [
          ['Cut 1', '15 seconds', 'Best hook moment', 'Maximum scroll-stop potential'],
          ['Cut 2', '30 seconds', 'Genre reveal or comparison', 'Bridge format for interested viewers'],
          ['Cut 3', '60 seconds', 'Extended preview + CTA', 'Deepest engagement before full video'],
        ]
      )}
      <div class="stat-card" style="margin-top:var(--space-sm);">
        <div class="stat-label">WEEKLY SHORTS OUTPUT</div>
        <div class="stat-value">5 videos × 3 cuts = 15 Shorts per week (minimum)</div>
      </div>
    </div>
  `;
}
