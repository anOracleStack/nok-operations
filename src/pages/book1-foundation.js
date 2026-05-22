import { createCard, createQuote, createWarning, createTable, createStatCard, createSwatch, createTabs, createAccordion, createFunnelRow, createVoiceCard } from '../components/helpers.js';

export default function book1() {
  return `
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
          ${createTabs('b1', [
            { label: 'I · BRAND IDENTITY', content: partI() },
            { label: 'II · PEDDY', content: partII() },
            { label: 'III · VISUAL SYSTEM', content: partIII() },
            { label: 'IV · TWO-LANE ENGINE', content: partIV() },
          ])}
        </div>
      </div>

    </div>`;
}

function partI() {
  return `
    <div class="content-block">
      <div class="section-label">Part I</div>
      <h2 class="section-title">Brand <span class="accent">Identity</span></h2>
      <p class="section-intro">The brand doctrine. The rules that govern everything from how we speak to how we glow in the dark.</p>

      <!-- BRAND DOCTRINE -->
      <div class="content-block-title">Brand Doctrine — The Ten Commandments</div>
      <div class="card-grid">
        ${createCard('01', 'N o K is a SPEAKEASY — not a studio, not a label.', 'Every touchpoint maintains exclusivity. The brand is the door, not the room.')}
        ${createCard('02', 'Peddy is ALWAYS the narrator, NEVER the artist.', 'He introduces, he curates, he roasts — he does not perform the music.')}
        ${createCard('03', 'Every release needs EXACTLY 3 genre versions.', 'Not 2. Not 4. Three. Always three. #NoK1 / #NoK2 / #NoK3.')}
        ${createCard('04', 'Cover days are Mon/Tue/Thu. PD Wednesday. Originals Friday.', 'The calendar is gospel. The algorithm learns patterns. We teach it.')}
        ${createCard('05', 'NEVER mention "AI" or "Suno" in public-facing content.', 'The speakeasy doesn\'t explain its methods. We just make music.')}
        ${createCard('06', 'EVERY video gets Shorts (15s + 30s + 60s).', 'Three cuts per video. Non-negotiable. The algorithm feeds on format diversity.')}
        ${createCard('07', 'Audience votes on WHICH genre version gets distributed.', 'Community-driven. #NoK1, #NoK2, #NoK3 — they pick the winner.')}
        ${createCard('08', 'Gold, burgundy, navy — ALWAYS. No exceptions.', 'The palette is the personality. Break it and you break the brand.')}
        ${createCard('09', 'Revenue Lane content gets FULL monetization effort.', 'Wed PD + Fri Originals = 100% yours. This is where the money lives.')}
        ${createCard('10', 'Growth Lane exists to FEED the Revenue Lane.', 'Covers build audience. Audience feeds originals. Originals build catalog. Catalog builds empire.')}
      </div>
    </div>

    <!-- OFFICIAL NOMENCLATURE -->
    <div class="content-block" style="margin-top:var(--space-xl);">
      <div class="content-block-title">Official Nomenclature</div>
      ${createTable(
        ['TERM', 'DEFINITION'],
        [
          ['—  N o K  —', 'Full brand lock-up with em dashes and spacing'],
          ['N o K', 'Shorthand reference'],
          ['@NoKafter3', 'Platform handle (all platforms)'],
          ['NoKafter3.com', 'Official domain'],
          ['After 3. You know the knock.', 'Primary tagline'],
          ['knock . . . KnocK-KNOCK', 'Audio signature'],
          ['The Speakeasy', 'Internal reference to the brand ecosystem'],
          ['The Bible / Operating Bible', 'This document'],
          ['an Oracle Vision', 'Parent company'],
        ]
      )}
    </div>

    <!-- CLANDESTINE GROOVE METAPHORS -->
    <div class="content-block" style="margin-top:var(--space-xl);">
      <div class="content-block-title">Clandestine Groove Metaphors</div>

      <div class="lane-grid" style="margin-top:var(--space-md);">
        <div class="lane growth">
          <div class="lane-num">☽</div>
          <h3>The Speakeasy Paradigm</h3>
          <div class="lane-tag">the brand as location</div>
          ${createTable(
            ['ELEMENT', 'BRAND EQUIVALENT'],
            [
              ['The Speakeasy', 'The N o K brand / channel'],
              ['The Doorman', 'Algorithm + Brand Filters'],
              ['The Knock', 'Engagement / Subscription'],
              ['The Bar', 'Content Library'],
              ['The Jukebox', 'Song Selection / Voting'],
              ['The Bartender (Peddy)', 'AI Host / Narrator'],
              ['The Regulars', 'Subscribers / Community'],
              ['The Tab', 'Revenue / Monetization'],
              ['The Back Room', '#NoK4 Inner Circle'],
              ['Bootleg', 'Cover Songs (Growth Lane)'],
              ['The Good Stuff', 'Originals (Revenue Lane)'],
              ['The Password', '"After 3. You know the knock."'],
            ]
          )}
        </div>
        <div class="lane revenue">
          <div class="lane-num">♫</div>
          <h3>The Jazz Ensemble</h3>
          <div class="lane-tag">the brand as performance</div>
          ${createTable(
            ['ELEMENT', 'BRAND EQUIVALENT'],
            [
              ['The Bandleader', 'You (Strategic Director)'],
              ['The Set List', 'Content Calendar'],
              ['The Standards', 'Cover Songs'],
              ['The Originals', 'Original Compositions'],
              ['The Arrangement', 'Genre Selection / Production'],
              ['The Audience Request', 'Community Voting System'],
              ['The Encore', 'Extended/Bonus Content'],
              ['The Afterparty', '#NoK4 Exclusive Content'],
              ['The Session Musicians', 'AI Tools (Suno, ElevenLabs)'],
              ['The Recording', 'Final Published Content'],
            ]
          )}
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
        ${createCard('PILLAR 1', 'Enhanced Reasoning', 'Multi-step planning & latent chain-of-thought processing.')}
        ${createCard('PILLAR 2', 'Vibe Coding', 'Intent expression over syntax manipulation. "Make the button blue" instead of writing CSS.')}
        ${createCard('PILLAR 3', 'Agentic AI', 'Computer Use Agents with human-like dexterity. Tools that perceive, reason, and act.')}
        ${createCard('PILLAR 4', 'General World Models', 'Physical reality simulation. AI that understands spatial relationships.')}
        ${createCard('PILLAR 5', 'Economic Wrappers', 'AI Arbitrage & Algorithmic Audience Training. The business layer.')}
      </div>
    </div>
  `;
}

function partII() {
  return `
    <div class="content-block">
      <div class="section-label">Part II</div>
      <h2 class="section-title">Paul "<span class="accent">Peddy</span>" Peddler</h2>
      <p class="section-intro">The narrator. The host. The guy who runs the speakeasy and doesn't answer questions he doesn't feel like answering.</p>

      ${createQuote(
        'You can make more noise with a kind word &amp; a hit song than you can with just a kind word.',
        'Paul "Peddy" Peddler'
      )}

      <!-- ROLE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Role Definition</div>
      <div class="stat-grid">
        ${createStatCard('ROLE', 'Narrator & Host — NEVER the artist')}
        ${createStatCard('VOICE', 'Gravel-smooth, noir storyteller')}
        ${createStatCard('PERSONA', 'Old soul, young hustle')}
        ${createStatCard('REGISTER', 'Street-smart intellectual')}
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
      ${createAccordion('LONG FORM INTRO SCRIPT', `
        <div style="font-family:var(--font-body);font-style:italic;color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>"Well, well, well... look who found their way down the back alley. Didn't think you had it in you. Name's Peddy — that's Paul 'Peddy' Peddler to anyone who still remembers manners — and this... this is N o K."</p>
          <p style="margin-top:12px;">"We do things a little different here. See, out there? They're all fighting over the same sound, same beat, same recycled garbage. In here? We take what they think they know... and we flip it. Three ways. Every single time."</p>
          <p style="margin-top:12px;">"You want in? You knock three times. After 3. You know the knock."</p>
        </div>
      `)}
      ${createAccordion('SHORT FORM INTRO SCRIPT', `
        <div style="font-family:var(--font-body);font-style:italic;color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>"Peddy here. You know the deal — three versions, you pick the winner. Let's go."</p>
        </div>
      `)}
      ${createAccordion('VOTING CTA SCRIPT', `
        <div style="font-family:var(--font-body);font-style:italic;color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p>"Alright, you heard 'em. Three doors, three flavors. Drop your pick in the comments — #NoK1, #NoK2, or #NoK3. The people's choice gets the royal treatment. Choose wisely... or don't. I'll judge you either way."</p>
        </div>
      `)}

      <!-- VOICE SETTINGS -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">ElevenLabs Voice Settings</div>
      ${createTable(
        ['PARAMETER', 'STANDARD PEDDY', 'SCARRED PEDDY'],
        [
          ['Stability', '35–45%', '25–30%'],
          ['Similarity Enhancement', '70–80%', '60–70%'],
          ['Style Exaggeration', '30–40%', '50–65%'],
          ['Speaker Boost', 'ON', 'ON'],
          ['Model', 'Eleven Multilingual v2', 'Eleven Multilingual v2'],
          ['Use Case', 'Regular intros/outros', 'Dramatic narration, lore'],
        ]
      )}

      <!-- CONTROLLA VOICE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Controlla Voice — Singing Cloning</div>
      <div class="card-grid">
        ${createCard('01', 'Record minimum 10-15 vocal samples', 'Clean recordings, varied pitch range, minimal background noise')}
        ${createCard('02', 'Upload to Controlla Voice platform', 'Follow their intake process for singing-specific voice training')}
        ${createCard('03', 'Train custom singing model', 'Singing-specific cloning preserves vocal characteristics for music')}
        ${createCard('04', 'Export & integrate', 'Use cloned singing voice in Suno outputs for brand consistency')}
      </div>
    </div>
  `;
}

function partIII() {
  return `
    <div class="content-block">
      <div class="section-label">Part III</div>
      <h2 class="section-title">Visual <span class="accent">System</span></h2>
      <p class="section-intro">The brand palette, typography, and visual language that makes N o K unmistakable in any feed.</p>

      <!-- COLOR PALETTE -->
      <div class="content-block-title">Color Palette</div>
      <div class="palette">
        ${createSwatch('#0C1E2C', '#0C1E2C', 'Deep Navy', 'Primary backgrounds, base foundation')}
        ${createSwatch('#5B1F2B', '#5B1F2B', 'Rich Burgundy', 'Accent warmth, CTA focus, focal heat')}
        ${createSwatch('#C9A66B', '#C9A66B', 'Muted Gold', 'Logos, titles, highlights, luxury signals')}
        ${createSwatch('#2E3A46', '#2E3A46', 'Slate Gray', 'Body text, secondary elements, dividers')}
        ${createSwatch('#1A1410', '#1A1410', 'Ink', 'Deepest shadows, vignette base')}
        ${createSwatch('#E8DCC4', '#E8DCC4', 'Paper', 'Primary text, readable surfaces')}
        ${createSwatch('#722121', '#722121', 'Blood', 'Warnings, prohibitions, danger states')}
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
      ${createQuote(
        'Every frame should feel like a still from a film noir that never existed — smoke, shadow, gold catching lamplight. This isn\'t decoration. It\'s atmosphere.',
        'Visual Doctrine'
      )}
      <div class="card-grid" style="margin-top:var(--space-md);">
        ${createCard('FILM GRAIN', 'Subtle noise overlay on every surface', 'Creates analog warmth. Prevents digital sterility.')}
        ${createCard('VIGNETTE', 'Radial gradient darkening edges', 'Draws eye to center. Creates depth and focus.')}
        ${createCard('SMOKE', 'Animated atmospheric particles', 'The speakeasy breathes. Movement = life.')}
        ${createCard('GOLD GLOW', 'Selective luminance on key elements', 'Luxury signal. The eye goes where the gold glows.')}
      </div>

      <!-- MIDJOURNEY PROMPT LIBRARY -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Midjourney Prompt Library</div>
      ${createAccordion('ALBUM ART — NOIR PORTRAIT', `
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;word-break:break-all;font-family:var(--font-mono);">a shadowy figure in a dimly lit speakeasy, noir lighting, smoke swirling, muted gold and deep burgundy tones, cinematic, film grain, 1940s atmosphere, moody, mysterious, high contrast, --ar 1:1 --style raw --v 6.1</code>
      `)}
      ${createAccordion('ALBUM ART — JUKEBOX', `
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;word-break:break-all;font-family:var(--font-mono);">vintage jukebox glowing in a dark speakeasy corner, warm gold light emanating, art deco details, smoke, bourbon glass on top, noir atmosphere, photorealistic, --ar 1:1 --style raw --v 6.1</code>
      `)}
      ${createAccordion('THUMBNAIL — GENRE SPLIT', `
        <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;word-break:break-all;font-family:var(--font-mono);">triptych of three contrasting music genres, split composition, left panel synthwave neon, center panel orchestral dramatic, right panel jazz noir smoky, cinematic, bold typography space, --ar 16:9 --style raw --v 6.1</code>
      `)}

      <!-- FORMAT DIVERSITY -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Format Diversity System</div>
      ${createWarning('ANTI-TEMPLATE DEFENSE', `
        <p>If every thumbnail looks the same, the algorithm learns to ignore you. Format diversity isn't just aesthetic — it's algorithmic survival.</p>
        <ul style="margin-top:12px;">
          <li>Rotate between 4–6 visual templates</li>
          <li>Alternate color emphasis (gold-dominant, burgundy-dominant, navy-dominant)</li>
          <li>Mix photography-style with illustration-style</li>
          <li>Never post 3 identical layouts in a row</li>
        </ul>
      `)}
    </div>
  `;
}

function partIV() {
  return `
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
          ${createTable(
            ['ATTRIBUTE', 'DETAIL'],
            [
              ['Days', 'Monday / Tuesday / Thursday'],
              ['Content', 'Cover songs — popular hits reimagined 3 ways'],
              ['Revenue', 'Goes to original copyright holders via Content ID'],
              ['Purpose', 'Build audience, train algorithm, generate engagement'],
              ['Hashtag', '#NoKCovers'],
              ['Expectation', 'Content ID claims are EXPECTED and acceptable'],
            ]
          )}
        </div>
        <div class="lane revenue">
          <div class="lane-num">R</div>
          <h3>REVENUE LANE</h3>
          <div class="lane-tag">monetization &amp; IP</div>
          ${createTable(
            ['ATTRIBUTE', 'DETAIL'],
            [
              ['Days', 'Wednesday (PD) / Friday (Originals)'],
              ['Content', 'Public domain reimagined + original compositions'],
              ['Revenue', '100% yours — full monetization'],
              ['Purpose', 'Build defensible catalog, sync-ready assets'],
              ['Hashtags', '#NoKOriginals / #NoKVault'],
              ['Strategy', 'Distribute via DistroKid to all platforms'],
            ]
          )}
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
        ${createFunnelRow('TikTok', 'The Street Corner', 'Top-of-funnel discovery — Shorts, trends, hooks')}
        ${createFunnelRow('Instagram', 'The Lounge Window', 'Visual branding, Reels, community warmth')}
        ${createFunnelRow('YouTube Shorts', 'The Speakeasy Door', 'Bridge format — discovery → long-form')}
        ${createFunnelRow('YouTube Long', 'The Main Stage', 'Full 3-version drops, deep engagement, ad revenue')}
        ${createFunnelRow('Streaming (DSPs)', 'The Jukebox', 'Permanent catalog, passive income, sync library')}
        ${createFunnelRow('Email / Inner Circle', 'The Back Room', '#NoK4 exclusives, direct relationship, merch')}
      </div>

      <!-- ALGORITHM RETRAINING -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Algorithm Retraining Strategy</div>
      ${createQuote(
        'The algorithm is not your enemy — it\'s your student. You just have to teach it correctly. 50 days of consistent, intentional content reprograms how the platform sees you.',
        'Growth Doctrine'
      )}
      <div class="card-grid">
        ${createCard('DAYS 1–10', 'Signal Reset', 'Post 3x daily (Shorts). Consistent format. The algorithm starts paying attention.')}
        ${createCard('DAYS 11–25', 'Pattern Training', 'Maintain cadence. Algorithm begins associating your content with specific audiences.')}
        ${createCard('DAYS 26–40', 'Momentum Build', 'Engagement compounds. The flywheel starts turning faster. Analytics improve.')}
        ${createCard('DAYS 41–50', 'Algorithmic Loyalty', 'Platform now actively pushes your content. You\'ve earned algorithmic trust.')}
      </div>

      <!-- MARKET INTELLIGENCE -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">AI Music Market Intelligence</div>
      <div class="stat-grid">
        ${createStatCard('2024 MARKET SIZE', '$5.2 Billion')}
        ${createStatCard('2033 PROJECTED', '$60.4 Billion')}
        ${createStatCard('CAGR', '~31.2%')}
        ${createStatCard('CASE STUDY', 'Masters of Prophecy: 300 → 30M subs')}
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
      ${createTable(
        ['TIMELINE', 'ACTION', 'RESULT'],
        [
          ['Day 1', 'Release on main channel', 'First-mover engagement spike'],
          ['Week 2', 'Release on alternate channel', 'Reach new audience segment'],
          ['Week 3-4', 'Release on third platform', 'Catalog depth + discovery tail'],
        ]
      )}
      <div class="stat-card" style="margin-top:var(--space-sm);">
        <div class="stat-label">DOCUMENTED RESULT</div>
        <div class="stat-value">40% more streams vs. simultaneous release</div>
      </div>
    </div>
  `;
}
