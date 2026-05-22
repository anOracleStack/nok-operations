import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard } from '../components/helpers.js';

export default function appendices() {
  return `
    <div class="page" id="page-appendices">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">APPENDICES</div>
          <h1 class="section-title reveal" style="text-align:center;">Reference <span class="accent">Materials</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Posting Times · Glossary · Prompt Templates · Quick Reference</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${createTabs('app', [
          { label: 'A · POSTING TIMES', content: appA() },
          { label: 'B · GLOSSARY', content: appB() },
          { label: 'C · PROMPTS', content: appC() },
          { label: 'D · REFERENCES', content: appD() },
        ])}
      </div></div>
    </div>`;
}
function appA() {
  return `<div class="content-block">
    <h2 class="section-title">Posting Time <span class="accent">Optimization</span></h2>
    <div class="content-block-title">YouTube Optimal Posting Times</div>
    ${createTable(['DAY','BEST TIME (PT)','NOTES'],[
      ['Monday','2:00-3:00 PM','Post-lunch engagement'],
      ['Tuesday','2:00-4:00 PM','Midweek peak'],
      ['Wednesday','2:00-4:00 PM','Revenue Lane day'],
      ['Thursday','12:00-3:00 PM','Pre-weekend ramp'],
      ['Friday','12:00-3:00 PM','Revenue Lane — Originals'],
      ['Saturday','9:00-11:00 AM','Weekend morning viewers'],
      ['Sunday','9:00-11:00 AM','Lowest engagement — avoid major drops'],
    ])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">TikTok Optimal Posting Times</div>
    ${createTable(['DAY','BEST TIMES (ET)','NOTES'],[
      ['Monday','6 AM, 10 AM, 10 PM','Early & late spikes'],
      ['Tuesday','2 AM, 4 AM, 9 AM','Early risers dominate'],
      ['Wednesday','7 AM, 8 AM, 11 PM','Morning + late night'],
      ['Thursday','9 AM, 12 PM, 7 PM','Spread throughout day'],
      ['Friday','5 AM, 1 PM, 3 PM','Afternoon sweet spot'],
      ['Saturday','11 AM, 7 PM, 8 PM','Leisure browsing'],
      ['Sunday','7 AM, 8 AM, 4 PM','Morning + afternoon'],
    ])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Instagram Optimal Posting Times</div>
    ${createTable(['DAY','BEST TIME','NOTES'],[
      ['Monday','11 AM - 1 PM','Lunch break scrolling'],
      ['Tuesday','10 AM - 2 PM','Broadest engagement window'],
      ['Wednesday','10 AM - 1 PM','Midweek peak'],
      ['Thursday','11 AM - 2 PM','Pre-weekend ramp'],
      ['Friday','10 AM - 12 PM','End-of-week engagement'],
      ['Saturday','9 AM - 11 AM','Weekend morning'],
      ['Sunday','10 AM - 1 PM','Leisure browsing'],
    ])}
    ${createWarning('TIMEZONE NOTE', 'All YouTube times are Pacific Time. TikTok times are Eastern Time. Instagram times are in your audience\'s primary timezone. Adjust based on your analytics.')}
  </div>`;
}
function appB() {
  return `<div class="content-block">
    <h2 class="section-title">N o K <span class="accent">Glossary</span></h2>
    <div class="table-wrapper">
      <table class="noir-table">
        <thead><tr><th>TERM</th><th>DEFINITION</th></tr></thead>
        <tbody>
          ${[
            ['The Speakeasy','The N o K brand, channel, and ecosystem'],
            ['The Doorman','Algorithm + brand filters that control discovery'],
            ['The Knock','Engagement action — subscribing, commenting, voting'],
            ['The Bar','Content library — all published videos and songs'],
            ['The Jukebox','Song selection system + community voting'],
            ['The Bartender','Peddy — AI host and narrator'],
            ['The Regulars','Subscribers and loyal community members'],
            ['The Tab','Revenue and monetization tracking'],
            ['The Back Room','#NoK4 inner circle exclusive content'],
            ['Bootleg','Cover songs (Growth Lane)'],
            ['The Good Stuff','Originals and PD reimaginations (Revenue Lane)'],
            ['The Password','"After 3. You know the knock."'],
            ['The Main Stage','YouTube long-form content'],
            ['The Set List','Content calendar and publishing schedule'],
            ['Growth Lane','Cover song content (Mon/Tue/Thu) — builds audience'],
            ['Revenue Lane','PD + Originals (Wed/Fri) — builds catalog & income'],
            ['Content ID','YouTube\'s automated copyright detection system'],
            ['ISRC','International Standard Recording Code — unique per song'],
            ['UPC','Universal Product Code — unique per release'],
            ['DSP','Digital Service Provider (Spotify, Apple Music, etc.)'],
            ['PRO','Performance Rights Organization (BMI, ASCAP, SESAC)'],
            ['MLC','Mechanical Licensing Collective'],
            ['DDEX','Digital Data Exchange — metadata standard'],
            ['AVS','Audio Visual Standard — DDEX specification for AI music'],
            ['CPM','Cost Per Mille — revenue per 1,000 ad impressions'],
            ['RPM','Revenue Per Mille — actual earnings per 1,000 views'],
            ['CTR','Click-Through Rate — % of impressions that become views'],
            ['YPP','YouTube Partner Program — monetization eligibility'],
          ].map(([term, def]) => `<tr><td class="cell-highlight">${term}</td><td>${def}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}
function appC() {
  return `<div class="content-block">
    <h2 class="section-title">Quick <span class="accent">Prompt Templates</span></h2>
    <p class="section-intro">Copy-paste templates for rapid content production.</p>
    ${createAccordion('SUNO — COVER SONG TEMPLATE', `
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
    ${createAccordion('MIDJOURNEY — ALBUM ART TEMPLATE', `
      <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;font-family:var(--font-mono);">{SUBJECT} in a {SETTING}, {LIGHTING STYLE}, {COLOR PALETTE: gold, burgundy, deep navy}, {ATMOSPHERE: smoke, shadows, noir}, {ERA/STYLE}, cinematic composition, film grain --ar 1:1 --style raw --v 6.1</code>
    `)}
    ${createAccordion('YOUTUBE DESCRIPTION TEMPLATE', `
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
    ${createAccordion('ELEVENLABS — PEDDY VOICE TEMPLATE', `
      <code style="display:block;background:rgba(0,0,0,.4);padding:16px;color:var(--gold);font-size:12px;line-height:1.7;white-space:pre-wrap;font-family:var(--font-mono);">Settings:
- Model: Eleven Multilingual v2
- Stability: 35-45% (Standard) / 25-30% (Scarred)
- Similarity Enhancement: 70-80%
- Style Exaggeration: 30-40% (Standard) / 50-65% (Scarred)
- Speaker Boost: ON

Script:
{PASTE SCRIPT FROM PART XXX VOICE LINES}</code>
    `)}
  </div>`;
}
function appD() {
  return `<div class="content-block">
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
  </div>`;
}
