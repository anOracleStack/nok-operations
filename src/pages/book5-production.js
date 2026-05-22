import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard } from '../components/helpers.js';

export default function book5() {
  return `
    <div class="page" id="page-book5">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK V</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Production</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">Suno Playbook · Genre Prompt Library · Theme Song · AI Video Production</p>
        </div>
      </div>
      <div class="page-section"><div class="container">
        ${createTabs('b5', [
          { label: 'XVI · SUNO', content: partXVI() },
          { label: 'XVII · GENRE PROMPTS', content: partXVII() },
          { label: 'XVIII · AUDIO', content: partXVIII() },
          { label: 'XIX · VIDEO', content: partXIX() },
        ])}
      </div></div>
    </div>`;
}
function partXVI() {
  return `<div class="content-block">
    <div class="section-label">Part XVI</div>
    <h2 class="section-title">Suno <span class="accent">Playbook</span></h2>
    ${createWarning('SUNO TIER COMPARISON', `
      ${createTable(['TIER','PRICE','CREDITS','COMMERCIAL RIGHTS'],[
        ['Free','$0','50 credits/day','<span style="color:var(--blood);">NONE — Cannot sell or distribute</span>'],
        ['Pro','$10/mo','2,500/mo','Yes — Personal commercial use'],
        ['Premier','$30/mo','10,000/mo','Yes — Full commercial use. REQUIRED for N o K.'],
      ])}
      <p style="margin-top:8px;"><strong>Upgrading does NOT retroactively grant commercial rights to free-tier songs.</strong></p>
    `)}
    <div class="content-block-title" style="margin-top:var(--space-xl);">7-Step Prompting Framework</div>
    <div class="card-grid">
      ${createCard('1', 'Define Genre', 'Be specific: "dark jazz noir with smoky saxophone" not just "jazz"')}
      ${createCard('2', 'Set Mood/Energy', 'Emotional direction: "melancholic, late-night, reflective"')}
      ${createCard('3', 'Specify Instruments', 'Key instruments: "upright bass, muted trumpet, brushed drums"')}
      ${createCard('4', 'Tempo/Feel', 'BPM range or feel: "slow swing, 80 BPM, rubato sections"')}
      ${createCard('5', 'Vocal Direction', 'Vocal style: "raspy male vocal, crooner, intimate delivery"')}
      ${createCard('6', 'Production Style', 'Mix aesthetic: "vintage recording, warm analog, room reverb"')}
      ${createCard('7', 'Reference Points', 'Sound-alikes: "think Chet Baker meets Portishead"')}
    </div>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Advanced Techniques</div>
    ${createAccordion('XML SANDWICH TECHNIQUE', `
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
    ${createAccordion('META-PROMPTING', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Use an LLM to generate your Suno prompts. Feed it the song details and ask it to create an optimized Suno prompt using the 7-Step Framework. Then paste into Suno.</p>
        <p style="margin-top:8px;color:var(--gold);">This is "prompting about prompting" — leverage AI to optimize AI.</p>
      </div>
    `)}
    ${createAccordion('VERBOSITY CONTROL', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Too many instructions = confused output. Start minimal, add detail iteratively:</p>
        <p style="margin-top:8px;"><strong>Pass 1:</strong> Genre + mood (2-3 words each)</p>
        <p><strong>Pass 2:</strong> Add instruments and tempo</p>
        <p><strong>Pass 3:</strong> Add vocal direction and production style</p>
        <p style="margin-top:8px;color:var(--gold);">If output is wrong, simplify the prompt — don't add more words.</p>
      </div>
    `)}
  </div>`;
}
function partXVII() {
  return `<div class="content-block">
    <div class="section-label">Part XVII</div>
    <h2 class="section-title">Genre Prompt <span class="accent">Library</span></h2>
    <p class="section-intro">40+ genre templates ready to deploy in Suno. Copy, paste, customize.</p>
    <div class="search-bar">
      <input type="text" class="search-input" placeholder="Search genres..." data-target="genre-lib">
    </div>
    <div id="genre-lib">
    ${[
      ['Synthwave','dark synthwave, retro 80s, pulsing analog synths, driving beat, 120 BPM, neon-noir atmosphere, cinematic pads','HIGH — 25% growth'],
      ['Dark Jazz','dark jazz noir, smoky saxophone, muted trumpet, upright bass, brushed drums, slow swing, 75 BPM, vintage recording','HIGH — Noir DNA'],
      ['Neo-Soul','neo-soul, warm Rhodes piano, mellow bass guitar, soft drums, vocal harmonies, 90 BPM, intimate production','STABLE'],
      ['Cinematic Orchestra','cinematic orchestral, sweeping strings, French horns, timpani, dramatic builds, film score energy, 100 BPM','HIGH — Strong engagement'],
      ['Lo-fi Hip-Hop','lo-fi hip hop, vinyl crackle, mellow piano chords, boom bap drums, 85 BPM, chill late-night study vibe','OVERSATURATED — Avoid as primary'],
      ['Baroque Trap','baroque trap, harpsichord leads, heavy 808 bass, hi-hat rolls, orchestral stabs, 140 BPM, opulent aesthetic','WHITE SPACE — First-mover'],
      ['Neo City Pop','neo city pop, Japanese funk influence, bright synths, slap bass, groovy drums, 110 BPM, nostalgic summer night','WHITE SPACE — +999% growth'],
      ['Afrobeat Fusion','afrobeat fusion, polyrhythmic drums, talking drum, horn section, guitar chops, 115 BPM, danceable, Fela Kuti meets modern production','WHITE SPACE'],
      ['Country Reimagined','modern country, steel guitar, acoustic guitar picking, light drums, 95 BPM, storytelling vocal, front porch authenticity','STABLE'],
      ['Bossa Nova','bossa nova, nylon guitar, soft brushed percussion, gentle bass, 120 BPM, Rio sunset warmth, breathy vocal','STABLE'],
      ['Trip-Hop','trip hop, heavy breakbeats, dark atmospheric pads, vinyl samples, scratchy textures, 90 BPM, Bristol sound, moody','HIGH'],
      ['Reggae','roots reggae, offbeat guitar skank, deep bass, one-drop drums, organ stabs, 80 BPM, island warmth, rebel spirit','STABLE'],
      ['Blues Rock','blues rock, overdriven guitar, shuffle drums, walking bass line, 110 BPM, gritty, raw, Texas roadhouse energy','STABLE'],
      ['Dream Pop','dream pop, ethereal reverb guitars, shimmering synths, soft drums, 100 BPM, shoegaze influence, oceanic, vast','STABLE'],
      ['Trap','trap, heavy 808s, rapid hi-hats, dark pads, vocal chops, 145 BPM, aggressive, Atlanta sound','OVERSATURATED'],
      ['Gospel Soul','gospel soul, choir harmonies, organ, piano, uplifting, 85 BPM, Sunday morning church energy, powerful vocal','STABLE'],
      ['Electro Swing','electro swing, vintage jazz samples, modern electronic beats, brass stabs, 130 BPM, Prohibition party vibe','HIGH — Brand aligned'],
      ['Indie Folk','indie folk, acoustic guitar, banjo, soft harmonies, hand percussion, 100 BPM, campfire warmth, Bon Iver meets Fleet Foxes','STABLE'],
      ['Funk','funk, slap bass, wah-wah guitar, tight drums, horn stabs, 105 BPM, Parliament meets Vulfpeck, groove-first','STABLE'],
      ['Ambient','ambient, atmospheric pads, field recordings, gentle drones, no percussion, spacious, meditative, Brian Eno influence','NICHE'],
    ].map(([genre, prompt, status]) => `
      <div class="catalog-item" style="margin-bottom:10px;">
        ${createAccordion(`<span style="display:flex;justify-content:space-between;width:100%;"><span>${genre}</span><span style="font-size:10px;color:${status.includes('HIGH')||status.includes('WHITE')?'var(--gold)':status.includes('OVER')?'var(--blood)':'var(--text-muted)'};letter-spacing:2px;">${status}</span></span>`, `
          <code style="display:block;background:rgba(0,0,0,.4);padding:14px;color:var(--gold);font-size:12px;line-height:1.6;white-space:pre-wrap;font-family:var(--font-mono);">${prompt}</code>
          <p style="margin-top:8px;font-size:12px;color:var(--text-muted);font-family:var(--font-body);">Copy this prompt into Suno. Customize the vocal direction and reference points for each song.</p>
        `)}
      </div>
    `).join('')}
    </div>
  </div>`;
}
function partXVIII() {
  return `<div class="content-block">
    <div class="section-label">Part XVIII</div>
    <h2 class="section-title">Theme Song &amp; <span class="accent">Audio</span> Production</h2>
    <div class="content-block-title">Audio Branding Elements</div>
    <div class="card-grid">
      ${createCard('THE KNOCK', 'knock . . . KnocK-KNOCK', '3-beat audio signature. Appears at start of every video. The sonic equivalent of the door.')}
      ${createCard('INTRO MUSIC', 'Dark jazz loop — 8-12 seconds', 'Smoky, noir atmosphere. Plays under Peddy\'s opening narration.')}
      ${createCard('OUTRO MUSIC', 'Fade variation of intro', 'Bookend closure. Plays under voting CTA and sign-off.')}
      ${createCard('TRANSITION STINGS', 'Genre-shift audio cues', 'Brief 2-3 second musical stings between genre versions within a video.')}
    </div>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Peddy Voice Integration</div>
    ${createTable(['ELEMENT','AUDIO TREATMENT','TIMING'],[
      ['Intro narration','ElevenLabs Standard Peddy + subtle reverb','First 15-30 seconds of video'],
      ['Genre introductions','Brief one-liner between versions','2-5 seconds between each version'],
      ['Voting CTA','Peddy voice with music bed underneath','Final 15-30 seconds'],
      ['Sign-off','Signature line + knock sound','Last 5 seconds'],
    ])}
  </div>`;
}
function partXIX() {
  return `<div class="content-block">
    <div class="section-label">Part XIX</div>
    <h2 class="section-title">AI Video <span class="accent">Production</span></h2>
    <div class="content-block-title">Universal Prompt Structure</div>
    ${createQuote('Subject + Action + Scene + Style + Camera. Camera at beginning increases its prominence in the output.', 'Video Prompt Doctrine')}
    <div class="card-grid">
      ${createCard('SUBJECT', 'What/who is in the frame', 'A shadowy figure, a vintage jukebox, smoke-filled room')}
      ${createCard('ACTION', 'What is happening', 'Walking through a dim corridor, playing piano, pouring bourbon')}
      ${createCard('SCENE', 'Environment and context', 'Prohibition-era speakeasy, rain-slicked alley, backstage')}
      ${createCard('STYLE', 'Visual aesthetic', 'Film noir, cinematic, noir-luxe, 1940s atmosphere')}
      ${createCard('CAMERA', 'Shot composition', 'Slow dolly in, low angle, extreme close-up, tracking shot')}
    </div>
    <div class="content-block-title" style="margin-top:var(--space-xl);">Production Methods</div>
    ${createAccordion('HERO SHOT METHOD', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p><strong>The most important step.</strong> Generate one perfect hero image that defines the entire video\'s visual direction.</p>
        <p style="margin-top:8px;">1. Generate hero image in MidJourney<br>2. Animate with Runway/Kling (5-10 sec)<br>3. Extend and build sequence from this anchor</p>
      </div>
    `)}
    ${createAccordion('FRAME CHAINING', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Use the last frame of one clip as the first frame of the next. Creates seamless visual continuity across cuts.</p>
      </div>
    `)}
    ${createAccordion('VIDEO EXTENSION PROCESS', `
      <div style="font-family:var(--font-body);color:var(--text-secondary);line-height:1.7;">
        <p>Creating 30+ second animations from 8-second clips:</p>
        <p style="margin-top:8px;">1. Generate initial 8-second clip<br>2. Extract last frame<br>3. Use as input for next generation<br>4. Repeat until desired length<br>5. Assemble in editing software</p>
      </div>
    `)}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Video Tool Comparison</div>
    ${createTable(['TOOL','BEST FOR','COST','NOTES'],[
      ['Runway Gen-4.5','Multi-shot consistency','$15-95/mo','Best for character consistency across clips'],
      ['Kling 01/02','General video generation','Credits-based','Good quality, limitations on object replacement'],
      ['VEO 3/4','Google ecosystem','Gemini subscription','Rumored 15-30s, multi-angle generation'],
      ['Higgsfield','Draw-to-video','$0-80/mo','WARNING: Avoid most presets, use General/iPhone/Realistic only'],
      ['LTX2','Open source','Free','4K, 50fps, 15 seconds — runs locally'],
    ])}
    <div class="content-block-title" style="margin-top:var(--space-xl);">Three-Step AI Filmmaking</div>
    <div class="card-grid">
      ${createCard('STEP 1', 'Hero Shot', 'Generate the defining image. This sets everything.')}
      ${createCard('STEP 2', 'Animate', 'Bring the hero shot to life with AI video generation.')}
      ${createCard('STEP 3', 'Post-Production', '"Maybe the most important step." Color grade, add grain, music sync, transitions.')}
    </div>
  </div>`;
}
