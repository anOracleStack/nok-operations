import { createTable, createCard, createQuote, createWarning, createTabs, createStatCard } from '../components/helpers.js';

export default function book10() {
  return `
    <div class="page" id="page-book10">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK X</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Execution</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Immediate Actions · 90-Day Launch Timeline</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${createTabs('b10', [
          { label: 'XXXI · IMMEDIATE ACTIONS', content: partXXXI() },
          { label: 'XXXII · 90-DAY TIMELINE', content: partXXXII() },
        ])}
      </div></div>
    </div>`;
}
function partXXXI() {
  return `<div class="content-block">
    <div class="section-label">Part XXXI</div>
    <h2 class="section-title">Immediate <span class="accent">Actions</span></h2>
    <p class="section-intro">The pre-launch checklist. Everything that must be done before a single video goes live.</p>

    <div class="content-block-title">Pre-Launch Building Strategy</div>
    ${createQuote('Have 3-5 videos ready on Day 1. Establish TikTok/Instagram presence BEFORE YouTube. Set an announced launch date and build anticipation.', 'Launch Doctrine')}

    <div class="content-block-title" style="margin-top:var(--space-xl);">Platform Setup</div>
    <div class="card-grid">
      ${createCard('☐ 01', 'Create @NoKafter3 on ALL platforms', 'YouTube, TikTok, Instagram, Twitter/X, Spotify for Artists, Apple Music for Artists')}
      ${createCard('☐ 02', 'Set up YouTube channel', 'Banner, profile pic, description, links, channel keywords. All noir-luxe branded.')}
      ${createCard('☐ 03', 'Configure YouTube playlists', 'Create: "Growth Lane — Covers," "Revenue Lane — Originals," "Revenue Lane — Public Domain"')}
      ${createCard('☐ 04', 'Set up TikTok profile', 'Bio, profile pic, link to YouTube. This is the discovery engine.')}
      ${createCard('☐ 05', 'Set up Instagram profile', 'Bio, profile pic, Linktree or link-in-bio to YouTube + streaming.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Production Setup</div>
    <div class="card-grid">
      ${createCard('☐ 06', 'Register Suno Premier ($30/mo)', 'Paid tier REQUIRED for commercial rights. Free tier = no distribution.')}
      ${createCard('☐ 07', 'Set up ElevenLabs ($22/mo)', 'Clone Peddy voice. Configure Standard + Scarred settings per Part II.')}
      ${createCard('☐ 08', 'Register DistroKid ($3/mo)', 'Musician Plus tier. This is your distribution pipeline.')}
      ${createCard('☐ 09', 'Set up Canva Pro ($13/mo)', 'Create thumbnail templates. Set up brand kit with N o K colors + fonts.')}
      ${createCard('☐ 10', 'Create MidJourney account', 'Standard tier ($30/mo) for album art and visual assets.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Content Banking</div>
    <div class="card-grid">
      ${createCard('☐ 11', 'Produce 3-5 complete videos', 'Full 3-version drops with Shorts cuts. Ready to post on Day 1.')}
      ${createCard('☐ 12', 'Create 10+ Shorts', 'Mix of genre reveals, hooks, and teasers. Pre-launch content for TikTok/IG.')}
      ${createCard('☐ 13', 'Design 5+ thumbnails', 'Diverse formats. Test the noir-luxe aesthetic in practice.')}
      ${createCard('☐ 14', 'Write Peddy scripts', 'Intro, outro, voting CTA, and 3 unique intro scripts. Record with ElevenLabs.')}
      ${createCard('☐ 15', 'Create the knock audio', 'The signature "knock . . . KnocK-KNOCK" sound effect.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Business Setup</div>
    <div class="card-grid">
      ${createCard('☐ 16', 'Build Notion workspace', 'Operations wiki, content calendar, analytics dashboard, song pipeline.')}
      ${createCard('☐ 17', 'Set up Airtable catalog', 'Use schema from Part XXVI. Start logging songs immediately.')}
      ${createCard('☐ 18', 'Register with a PRO', 'BMI or ASCAP for performance royalties on original compositions.')}
      ${createCard('☐ 19', 'Set announced launch date', 'Public commitment. "The speakeasy opens on [DATE]."')}
      ${createCard('☐ 20', 'Read this entire Bible', 'Every part. No skipping. Know the operation inside and out.')}
    </div>
  </div>`;
}
function partXXXII() {
  return `<div class="content-block">
    <div class="section-label">Part XXXII</div>
    <h2 class="section-title">90-Day Launch <span class="accent">Timeline</span></h2>
    <p class="section-intro">Week by week. Phase by phase. From zero to operating speakeasy.</p>

    <!-- PHASE 1 -->
    <div class="lane revenue" style="margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 1 — SETUP & CONTENT BANKING</h3>
      <div class="lane-tag">Weeks 1-2</div>
    </div>
    ${createTable(['WEEK','TASKS','MILESTONE'],[
      ['Week 1','Complete all platform setup (Actions 1-5). Register all tools (Actions 6-10). Start producing first videos.','All accounts live. Tools configured.'],
      ['Week 2','Produce 3-5 complete videos. Create 10+ Shorts. Design thumbnails. Record Peddy scripts. Build Notion workspace.','Content bank ready. Launch date announced.'],
    ])}
    <div class="stat-grid" style="margin-top:8px;">
      ${createStatCard('KPI', '3-5 videos banked, all platforms configured')}
      ${createStatCard('DECISION GATE', 'Content quality meets brand standard? → Proceed to Phase 2')}
    </div>

    <!-- PHASE 2 -->
    <div class="lane growth" style="margin-top:var(--space-xl);margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 2 — SOFT LAUNCH</h3>
      <div class="lane-tag">Weeks 3-4</div>
    </div>
    ${createTable(['WEEK','TASKS','MILESTONE'],[
      ['Week 3','Launch TikTok/Instagram with Shorts. Post 2-3 Shorts per day. Build initial following. Tease YouTube launch.','Social presence established. First followers.'],
      ['Week 4','YouTube launch. Post first 3 videos (M/W/F). Full publishing schedule begins. Start 3x daily Shorts cadence.','YouTube channel live. First votes cast.'],
    ])}
    <div class="stat-grid" style="margin-top:8px;">
      ${createStatCard('KPI', 'First 100 subscribers. First vote cycle complete.')}
      ${createStatCard('DECISION GATE', 'Engagement signals positive? → Proceed to Phase 3')}
    </div>

    <!-- PHASE 3 -->
    <div class="lane growth" style="margin-top:var(--space-xl);margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 3 — CONSISTENCY & ALGORITHM TRAINING</h3>
      <div class="lane-tag">Weeks 5-8</div>
    </div>
    ${createTable(['WEEK','TASKS','MILESTONE'],[
      ['Week 5-6','Full 5-day publishing schedule. 15 Shorts/week. Engage every comment. Track analytics. First Revenue Lane distribution.','Algorithm begins recognizing patterns.'],
      ['Week 7-8','Continue cadence. Analyze vote patterns. Identify top-performing genres. First revenue from streaming (if eligible).','500+ subscribers. Revenue trickle begins.'],
    ])}
    <div class="stat-grid" style="margin-top:8px;">
      ${createStatCard('KPI', '500+ subs. Consistent view counts. First streaming revenue.')}
      ${createStatCard('DECISION GATE', 'Algorithm showing loyalty? CTR improving? → Proceed to Phase 4')}
    </div>

    <!-- PHASE 4 -->
    <div class="lane revenue" style="margin-top:var(--space-xl);margin-bottom:var(--space-md);">
      <h3 style="color:var(--gold);">PHASE 4 — OPTIMIZATION & SCALING</h3>
      <div class="lane-tag">Weeks 9-12</div>
    </div>
    ${createTable(['WEEK','TASKS','MILESTONE'],[
      ['Week 9-10','Introduce Tier 2 ad spend ($100/mo). A/B test thumbnails. Optimize posting times based on analytics. Expand genre palette.','Paid amplification begins. Data-driven decisions.'],
      ['Week 11-12','Scale what works. Cut what doesn\'t. Consider secondary channel. Apply for YouTube Partner Program if eligible. Plan Month 4+ strategy.','1,000+ subscribers. Clear revenue trajectory.'],
    ])}
    <div class="stat-grid" style="margin-top:8px;">
      ${createStatCard('KPI', '1,000+ subs. YPP application. Positive ROI trajectory.')}
      ${createStatCard('90-DAY GOAL', 'Operational speakeasy. Consistent content. Growing audience. Revenue pipeline active.')}
    </div>

    ${createQuote("The first 90 days aren't about going viral. They're about proving the machine works. Build the system. Trust the flywheel. The results come.", 'Execution Doctrine')}
  </div>`;
}
