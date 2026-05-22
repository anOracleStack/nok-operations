import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard } from '../components/helpers.js';

export default function book3() {
  return `
    <div class="page" id="page-book3">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK III</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Operations</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">PRE-POST Checklist · POST-POST Checklist · Captions & Hashtags · Voting System</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${createTabs('b3', [
          { label: 'IX · PRE-POST', content: partIX() },
          { label: 'X · POST-POST', content: partX() },
          { label: 'XI · CAPTIONS', content: partXI() },
          { label: 'XII · VOTING', content: partXII() },
        ])}
      </div></div>
    </div>`;
}

function partIX() {
  return `
    <div class="content-block">
      <div class="section-label">Part IX</div>
      <h2 class="section-title">PRE-POST <span class="accent">Checklist</span></h2>
      <p class="section-intro">Every item checked before a single frame goes live. No exceptions.</p>
      <div class="card-grid">
        ${createCard('☐ 01', 'Audio QC Complete', 'All 3 genre versions mastered, levels balanced, no artifacts or glitches.')}
        ${createCard('☐ 02', 'Thumbnail Created', 'Noir-luxe palette. Mobile-tested. Face OR phrase, not both. Format diversity checked.')}
        ${createCard('☐ 03', 'Title Optimized', 'Includes song name + "3 Genres" or similar hook. SEO-friendly. Under 60 chars.')}
        ${createCard('☐ 04', 'Description Written', 'Peddy voice intro. Timestamps for each version. Hashtags. Links. CTA.')}
        ${createCard('☐ 05', 'Tags Set', '15-20 tags. Mix of broad (genre names) and specific (song title + genre). Include #NoKafter3.')}
        ${createCard('☐ 06', 'Shorts Cut (3x)', '15s hook cut + 30s genre reveal + 60s extended preview. All three ready.')}
        ${createCard('☐ 07', 'End Screen Added', 'Subscribe button + next video + playlist link. Non-negotiable.')}
        ${createCard('☐ 08', 'Cards Placed', 'At least 2 info cards linking to related content within the video.')}
        ${createCard('☐ 09', 'Playlist Assigned', 'Video added to correct playlist (Growth Lane covers or Revenue Lane originals).')}
        ${createCard('☐ 10', 'AI Disclosure Label', 'YouTube "Altered or synthetic content" label applied. No further elaboration.')}
        ${createCard('☐ 11', 'Schedule Confirmed', 'Posting time set to optimal window (2-4PM PT weekdays).')}
        ${createCard('☐ 12', 'Cross-Post Assets Ready', 'TikTok, Instagram, YouTube Shorts versions prepared. No watermarks.')}
      </div>
    </div>
  `;
}

function partX() {
  return `
    <div class="content-block">
      <div class="section-label">Part X</div>
      <h2 class="section-title">POST-POST <span class="accent">Checklist</span></h2>
      <p class="section-intro">What happens after the video goes live. The first 60 minutes are critical.</p>
      <div class="card-grid">
        ${createCard('☐ 01', 'Engage Comments (30 min)', 'Reply to every comment in the first 30 minutes. This signals engagement to the algorithm.')}
        ${createCard('☐ 02', 'Pin Voting CTA Comment', 'Pin a comment with voting instructions: "#NoK1, #NoK2, or #NoK3 — drop your pick."')}
        ${createCard('☐ 03', 'Share to TikTok', 'Post first Short (15s hook) to TikTok within 2 hours of YouTube upload.')}
        ${createCard('☐ 04', 'Share to Instagram Reels', 'Post second Short to Instagram. Platform-native caption. Evening timing.')}
        ${createCard('☐ 05', 'Cross-Post Remaining Shorts', 'Stagger remaining cuts over 24-48 hours. Each platform gets unique caption.')}
        ${createCard('☐ 06', 'Community Tab Post', 'If eligible, post poll or update to YouTube Community tab linking to new video.')}
        ${createCard('☐ 07', 'Log Analytics', 'Record initial metrics: CTR, avg view duration, impressions in first 24hrs.')}
        ${createCard('☐ 08', 'Vote Tally (24hr)', 'Count votes after 24 hours. Document winner for distribution decision.')}
        ${createCard('☐ 09', 'Catalog Update', 'Update Airtable/Notion with new release data, links, and status.')}
        ${createCard('☐ 10', 'Content ID Check', 'Verify Content ID claim status on covers. Flag any unexpected strikes immediately.')}
      </div>
    </div>
  `;
}

function partXI() {
  return `
    <div class="content-block">
      <div class="section-label">Part XI</div>
      <h2 class="section-title">Captions, Hashtags &amp; <span class="accent">Keywords</span></h2>

      <div class="content-block-title">Caption Formula (Peddy Voice)</div>
      ${createAccordion('YOUTUBE — LONG FORM DESCRIPTION', `
        <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.8;font-size:var(--fs-body);">
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 1:</strong> Peddy hook — "Well, well... [song name] just walked into the speakeasy. Three ways. You pick the winner."</p>
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 2:</strong> Timestamps — "0:00 #NoK1 [Genre] | 3:15 #NoK2 [Genre] | 6:30 #NoK3 [Genre]"</p>
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 3:</strong> CTA — "Drop #NoK1, #NoK2, or #NoK3 in the comments. The people's choice gets distributed."</p>
          <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Line 4:</strong> Hashtags — Full hashtag block</p>
          <p><strong style="color:var(--gold);">Line 5:</strong> Links — Streaming links, socials, subscribe</p>
        </div>
      `)}
      ${createAccordion('TIKTOK / SHORTS CAPTION', `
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
      ${createTable(
        ['CATEGORY', 'KEYWORDS'],
        [
          ['Brand', '#NoKafter3, N o K, speakeasy music, after 3'],
          ['Format', '3 genres, genre flip, song reimagined, cover 3 ways'],
          ['Discovery', '[song name] cover, [song name] [genre], [artist] reimagined'],
          ['Niche', 'AI music, genre transformation, music reimagined, noir music'],
        ]
      )}
    </div>
  `;
}

function partXII() {
  return `
    <div class="content-block">
      <div class="section-label">Part XII</div>
      <h2 class="section-title">The Voting <span class="accent">System</span></h2>
      <p class="section-intro">Community-driven. The audience picks the winner. Democracy in the speakeasy.</p>

      ${createQuote("Three doors, three flavors. Drop your pick in the comments — #NoK1, #NoK2, or #NoK3. The people's choice gets the royal treatment.", 'Peddy — Voting CTA')}

      <div class="content-block-title">How Voting Works</div>
      <div class="card-grid">
        ${createCard('01', 'Three Versions Drop', 'Each video presents the same song in 3 different genre interpretations.')}
        ${createCard('02', 'Audience Votes via Comments', 'Viewers comment #NoK1, #NoK2, or #NoK3 to cast their vote.')}
        ${createCard('03', 'Votes Tallied at 24 Hours', 'After 24 hours, the leading hashtag is declared the winner.')}
        ${createCard('04', 'Winner Gets Distributed', 'The winning version is uploaded to DistroKid and distributed to all streaming platforms.')}
        ${createCard('05', 'Results Announced', 'Peddy announces the winner in the next video or Community tab post.')}
      </div>

      <div class="content-block-title" style="margin-top:var(--space-xl);">Voting Rules</div>
      ${createTable(
        ['RULE', 'DETAIL'],
        [
          ['One vote per person', 'First hashtag in comment counts. Multiple hashtags = first one wins.'],
          ['Cover songs', 'Winner is featured but NOT distributed (Content ID). Growth Lane only.'],
          ['Revenue Lane songs', 'Winner IS distributed to streaming platforms. Full monetization.'],
          ['Tie-breaker', 'Peddy picks. "The bartender always gets the final say."'],
          ['#NoK4 votes', 'Inner Circle members get 2x vote weight (when implemented).'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-xl);">Why Voting Matters</div>
      <div class="stat-grid">
        ${createStatCard('ENGAGEMENT', 'Voting = comments = algorithm fuel. Every vote is a signal.')}
        ${createStatCard('COMMUNITY', 'Voters feel ownership. They picked the winner. They share it.')}
        ${createStatCard('DATA', 'Vote patterns reveal audience genre preferences for future content.')}
        ${createStatCard('RETENTION', 'Viewers return to see results. Built-in reason to come back.')}
      </div>
    </div>
  `;
}
