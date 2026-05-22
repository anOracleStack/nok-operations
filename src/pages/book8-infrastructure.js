import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard } from '../components/helpers.js';

export default function book8() {
  return `
    <div class="page" id="page-book8">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK VIII</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Infrastructure</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Database Schema · Rights Tracking · Workflow Automation & AI</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${createTabs('b8', [
          { label: 'XXVI · DATABASE', content: partXXVI() },
          { label: 'XXVII · RIGHTS', content: partXXVII() },
          { label: 'XXVIII · AUTOMATION', content: partXXVIII() },
        ])}
      </div></div>
    </div>`;
}
function partXXVI() {
  return `<div class="content-block">
    <div class="section-label">Part XXVI</div>
    <h2 class="section-title">Database <span class="accent">Schema</span></h2>
    <p class="section-intro">Notion for docs and wiki. Airtable for structured catalog tracking.</p>
    <div class="content-block-title">Airtable Catalog Schema</div>
    ${createTable(['FIELD','TYPE','PURPOSE'],[
      ['Song Title','Text','Primary identifier'],
      ['Original Artist','Text','Source artist for covers / "N o K" for originals'],
      ['Type','Select (Cover/PD/Original)','Lane classification'],
      ['Genre Version 1','Text','#NoK1 genre name'],
      ['Genre Version 2','Text','#NoK2 genre name'],
      ['Genre Version 3','Text','#NoK3 genre name'],
      ['Winner','Select (#NoK1/#NoK2/#NoK3)','Community vote result'],
      ['YouTube URL','URL','Link to published video'],
      ['Streaming Links','URL','DistroKid/Spotify/Apple Music links'],
      ['ISRC','Text','International Standard Recording Code'],
      ['Content ID Status','Select','Claimed / Clean / Pending'],
      ['Copyright Status','Select','PD Verified / Original / Cover'],
      ['Revenue (YouTube)','Currency','Monthly ad revenue from this video'],
      ['Revenue (Streaming)','Currency','Monthly streaming royalties'],
      ['Release Date','Date','Publication date'],
      ['Suno Prompt','Long Text','Prompt used for generation (documentation)'],
      ['Human Lyrics','Checkbox','Confirms human-written lyrics exist'],
      ['Notes','Long Text','Additional context, issues, ideas'],
    ])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Notion Workspace Structure</div>
    <div class="card-grid">
      ${createCard('📋', 'Operations Wiki', 'This Bible, SOPs, checklists, brand guidelines — living documents.')}
      ${createCard('📊', 'Analytics Dashboard', 'Weekly metrics: views, subs, revenue, vote patterns, top performers.')}
      ${createCard('🎵', 'Song Pipeline', 'Kanban board: Idea → In Production → QC → Scheduled → Published → Distributed.')}
      ${createCard('📝', 'Content Calendar', 'Linked database view showing weekly publishing schedule.')}
      ${createCard('💡', 'Song Ideas', 'Backlog of potential covers, PD reimaginations, and original concepts.')}
      ${createCard('📁', 'Asset Library', 'Templates, prompts, thumbnails, brand assets organized by type.')}
    </div>
  </div>`;
}
function partXXVII() {
  return `<div class="content-block">
    <div class="section-label">Part XXVII</div>
    <h2 class="section-title">Rights <span class="accent">Tracking</span></h2>
    <div class="content-block-title">Copyright Status by Content Type</div>
    ${createTable(['TYPE','COPYRIGHT STATUS','DISTRIBUTION','REVENUE'],[
      ['Cover Songs','Belongs to original rights holder','YouTube ONLY','Content ID → rights holder'],
      ['Public Domain','Composition = PD. YOUR arrangement = yours','All platforms via DistroKid','100% yours'],
      ['Originals','Fully yours (with human contribution)','All platforms via DistroKid','100% yours'],
    ])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Royalty Collection Map</div>
    ${createTable(['ENTITY','COLLECTS','SPLIT/NOTES'],[
      ['DistroKid','Streaming royalties (master)','Primary revenue source — all platforms'],
      ['PRO (BMI/ASCAP)','Performance royalties','Public performance, broadcast, venues'],
      ['SoundExchange','Non-interactive streaming','50% owner / 45% artist / 5% fund'],
      ['MLC','Mechanical royalties from DSPs','US-specific collection'],
      ['Songtrust','International performance','Admin service — 15-20% of collected'],
    ])}
    ${createWarning('PUBLISHING ADMIN FEE', 'Publishing administrators typically take 15-20% of collected royalties. Factor this into revenue projections.')}
    <div class="content-block-title" style="margin-top:var(--space-xl);">DIY Royalty Audit Process</div>
    <div class="card-grid">
      ${createCard('Q1', 'Quarterly Statement Review', 'Download reports from DistroKid, PRO, and SoundExchange. Compare totals.')}
      ${createCard('Q2', 'Cross-Reference Streams', 'Match stream counts from Spotify for Artists / Apple Music Analytics against distributor reports.')}
      ${createCard('Q3', 'Identify Discrepancies', 'Flag any songs with 0 revenue but confirmed streams. Contact distributor.')}
      ${createCard('Q4', 'Annual Tax Prep', 'Consolidate all 1099s. Document expenses. Calculate net income.')}
    </div>
  </div>`;
}
function partXXVIII() {
  return `<div class="content-block">
    <div class="section-label">Part XXVIII</div>
    <h2 class="section-title">Workflow Automation &amp; <span class="accent">AI Infrastructure</span></h2>

    <div class="content-block-title">AI-Native Integration Doctrine</div>
    ${createQuote("Don't put a calculator on your desk \u2014 hire a mathematician for your strategy team. AI should be embedded in your workflows, not bolted on as an afterthought.", 'Integration Principle')}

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
    ${createTable(['LAYER','ROLE','N o K APPLICATION'],[
      ['Directive','Sets goals & constraints','You — strategic vision, brand rules, quality standards'],
      ['Orchestration','Coordinates agents & workflows','AI workflow manager — routes tasks, manages pipelines'],
      ['Execution','Performs specific tasks','Individual AI tools — Suno, ElevenLabs, MidJourney, etc.'],
    ])}

    <div class="content-block-title" style="margin-top:var(--space-xl);">7 Building Blocks of AI Agents</div>
    <div class="card-grid">
      ${createCard('01', 'Perception', 'Ability to observe and interpret inputs (text, images, data).')}
      ${createCard('02', 'Memory', 'Short-term (conversation) and long-term (knowledge base) context.')}
      ${createCard('03', 'Reasoning', 'Chain-of-thought, planning, and decision-making capabilities.')}
      ${createCard('04', 'Tool Use', 'Ability to call external APIs, databases, and services.')}
      ${createCard('05', 'Action', 'Execute tasks in the real world (post content, send emails).')}
      ${createCard('06', 'Learning', 'Adapt from feedback and improve over iterations.')}
      ${createCard('07', 'Communication', 'Report results, ask clarifying questions, coordinate with other agents.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">N o K Automation Workflows</div>
    ${createAccordion('Brand Identity Generator', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Input: Song title + genre → Output: Complete brand-compliant caption, hashtags, description, thumbnail brief.</p>
        <p style="margin-top:8px;">Uses Gemini Gems or Claude with brand guidelines context loaded.</p>
      </div>
    `)}
    ${createAccordion('Voice Note Pipeline', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Record voice note → Whisper transcription → LLM formatting → Notion page creation.</p>
        <p style="margin-top:8px;">Capture ideas on-the-go and automatically convert to structured content plans.</p>
      </div>
    `)}
    ${createAccordion('Newsletter Aggregator', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>NotebookLM ingests AI/music industry newsletters → Extracts relevant insights → Generates weekly intelligence brief.</p>
      </div>
    `)}

    <div class="content-block-title" style="margin-top:var(--space-xl);">AI Second Brain Methodology</div>
    ${createCard('CONCEPT', 'Build persistent AI context', 'Feed your AI tools with your complete brand bible, past decisions, analytics, and creative preferences. The AI becomes a "second brain" that knows your operation intimately.')}
  </div>`;
}
