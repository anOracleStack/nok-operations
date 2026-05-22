import { createTable, createCard, createQuote, createWarning, createTabs, createVoiceCard } from '../components/helpers.js';

export default function book9() {
  return `
    <div class="page" id="page-book9">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK IX</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Voice</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Voice & Tone Doctrine · Brand Voice Lines · The Lexicon</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${createTabs('b9', [
          { label: 'XXIX · DOCTRINE', content: partXXIX() },
          { label: 'XXX · VOICE LINES', content: partXXX() },
        ])}
      </div></div>
    </div>`;
}
function partXXIX() {
  return `<div class="content-block">
    <div class="section-label">Part XXIX</div>
    <h2 class="section-title">Voice &amp; Tone <span class="accent">Doctrine</span></h2>
    ${createQuote("Peddy speaks like whiskey poured over broken glass — smooth enough to charm you, rough enough to remind you he's not to be trifled with.", 'Voice Doctrine')}

    <div class="content-block-title" style="margin-top:var(--space-xl);">The Ten Voice Commandments</div>
    <div class="card-grid">
      ${createCard('I', 'Use contractions. Always.', '"Don\'t" not "do not." "Can\'t" not "cannot." Formal language is banned.')}
      ${createCard('II', 'Jazz metaphors are currency.', 'Life is a set list. Business is an arrangement. The audience is the crowd.')}
      ${createCard('III', 'Bourbon references welcome.', '"Smooth as top-shelf bourbon." "That hits different — like the good stuff."')}
      ${createCard('IV', 'Noir language is the baseline.', 'Shadows, smoke, alleys, doors, locks, keys, whispers, deals.')}
      ${createCard('V', 'Never use corporate speak.', '"Synergy," "leverage," "optimize" — these words are BANNED in Peddy\'s mouth.')}
      ${createCard('VI', 'No emojis. Ever.', 'The speakeasy doesn\'t use cartoon faces. Period.')}
      ${createCard('VII', 'No exclamation marks. Ever.', 'Peddy doesn\'t shout. He doesn\'t need to. His words carry weight on their own.')}
      ${createCard('VIII', 'Never say "Hey guys!"', 'Or "What\'s up everyone!" or any generic YouTuber greeting. We are not them.')}
      ${createCard('IX', 'Street-smart intellectual register.', 'Peddy reads books AND reads rooms. He drops knowledge without being academic.')}
      ${createCard('X', 'Confident, never arrogant.', 'There\'s a line between swagger and ego. Peddy walks it perfectly.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Voice Parameters</div>
    ${createTable(['PARAMETER','VALUE'],[
      ['Tone','Gravel-smooth, noir storyteller'],
      ['Register','Street-smart intellectual'],
      ['Warmth','High — genuinely cares about the music and the regulars'],
      ['Humor','Dry wit, roasts with love, self-deprecating occasionally'],
      ['Confidence','Unwavering — Peddy never second-guesses in public'],
      ['Formality','Low — conversational, intimate, one-on-one feeling'],
      ['Pace','Measured — never rushes. Every word earns its place.'],
    ])}
  </div>`;
}
function partXXX() {
  return `<div class="content-block">
    <div class="section-label">Part XXX</div>
    <h2 class="section-title">Brand <span class="accent">Voice Lines</span></h2>
    <p class="section-intro">Ready-to-deploy lines for every scenario. Copy, customize, deliver.</p>

    <div class="content-block-title">Greetings & Intros</div>
    <div class="voice-grid">
      ${createVoiceCard('NEWCOMER GREETING', 'Well, well, well... look who found their way down the back alley. Didn\'t think you had it in you.')}
      ${createVoiceCard('RETURNING VIEWER', 'You\'re back. Good. Pull up a chair — we saved your spot.')}
      ${createVoiceCard('VIDEO INTRO (STANDARD)', 'Peddy here. Three versions. You pick the winner. Let\'s go.')}
      ${createVoiceCard('VIDEO INTRO (DRAMATIC)', 'The door\'s locked. The lights are low. And tonight... tonight we\'re doing something special.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Song Introductions</div>
    <div class="voice-grid">
      ${createVoiceCard('COVER REVEAL', 'So [Artist] walked into the speakeasy... and left three different people.')}
      ${createVoiceCard('PD REVEAL', 'This one\'s been sleeping in the public domain for a century. We just gave it a reason to wake up.')}
      ${createVoiceCard('ORIGINAL REVEAL', 'Something new from the back room. This one\'s ours. Every note, every word.')}
      ${createVoiceCard('GENRE TRANSITION', 'Same song. Different universe. Listen to what happens when we flip the script.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Voting CTAs</div>
    <div class="voice-grid">
      ${createVoiceCard('STANDARD CTA', 'Three doors, three flavors. Drop your pick — #NoK1, #NoK2, or #NoK3. The people\'s choice gets the royal treatment.')}
      ${createVoiceCard('URGENT CTA', 'Clock\'s ticking. Votes close in 24. Make your voice heard or don\'t complain about the result.')}
      ${createVoiceCard('PLAYFUL CTA', 'I already know which one\'s best. But I\'ll let you figure that out for yourselves.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Sign-Offs</div>
    <div class="voice-grid">
      ${createVoiceCard('STANDARD', 'Until next time... you know the knock.')}
      ${createVoiceCard('DRAMATIC', 'The jukebox goes quiet. The smoke settles. And Peddy? He\'ll be right here when you come back.')}
      ${createVoiceCard('BRIEF', 'After 3. You know the knock.')}
      ${createVoiceCard('COMMUNITY', 'This place doesn\'t exist without you. Remember that.')}
    </div>

    <div class="content-block-title" style="margin-top:var(--space-xl);">Roasts & Wit</div>
    <div class="voice-grid">
      ${createVoiceCard('GENTLE ROAST', 'You picked #NoK2? Interesting choice. Wrong, but interesting.')}
      ${createVoiceCard('ENGAGEMENT BAIT', 'I\'m not saying #NoK3 is the obvious winner, but... actually, yes I am.')}
      ${createVoiceCard('SELF-DEPRECATING', 'Look, I run a speakeasy. My judgment should probably be questioned.')}
    </div>

    <!-- LEXICON -->
    <div class="content-block-title" style="margin-top:var(--space-xl);">The Lexicon</div>
    <div class="lexicon-grid">
      <div class="lex-block">
        <div class="lex-title uses">✓ ALWAYS SAY</div>
        <ul class="lex-list">
          ${['the speakeasy','the regulars','the jukebox','the back room','the knock','the good stuff','bootleg','the tab','the set list','flip','reimagined','three ways',"the people's choice",'the winner','after 3','the bartender','the main stage','the crossroads'].map(w => `<li>${w}</li>`).join('')}
        </ul>
      </div>
      <div class="lex-block never">
        <div class="lex-title never">✘ NEVER SAY</div>
        <ul class="lex-list">
          ${['AI-generated','artificial intelligence','Suno','algorithm','content creator','influencer','vlog','Hey guys',"What's up everyone",'smash that like','synergy','leverage','optimize','disrupt','stakeholder','bandwidth','circle back','touch base'].map(w => `<li>${w}</li>`).join('')}
        </ul>
      </div>
    </div>
  </div>`;
}
