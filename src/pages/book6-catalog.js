import { createTable, createCard, createQuote, createWarning, createTabs, createAccordion, createStatCard } from '../components/helpers.js';

export default function book6() {
  return `
    <div class="page" id="page-book6">
      <div class="page-hero">
        <div class="container">
          <div class="section-label reveal" style="justify-content:center;">BOOK VI</div>
          <h1 class="section-title reveal" style="text-align:center;">The <span class="accent">Catalog</span></h1>
          <p class="section-intro reveal" style="text-align:center;margin:0 auto;">50+ Cover Songs · 75+ Public Domain Songs — The complete N o K repertoire.</p>
        </div>
      </div>
      <div class="page-section">
        <div class="container">
          ${createTabs('b6', [
            { label: 'XX · COVER SONGS (50+)', content: partXX() },
            { label: 'XXI · PUBLIC DOMAIN (75+)', content: partXXI() },
          ])}
        </div>
      </div>
    </div>`;
}

function partXX() {
  return `
    <div class="content-block">
      <div class="section-label">Part XX</div>
      <h2 class="section-title">Cover Song <span class="accent">Selection</span></h2>
      <p class="section-intro">50+ songs curated for maximum search volume, genre flexibility, and first-mover advantage.</p>

      <div class="content-block-title">Selection Criteria</div>
      <div class="card-grid">
        ${createCard('01', 'High Search Volume', 'People are actively searching for this song')}
        ${createCard('02', 'Genre-Flexible', 'Works across multiple styles (3+ genres easily)')}
        ${createCard('03', 'Strong Melodic Hook', 'Translates across genre transformations')}
        ${createCard('04', 'Cultural Relevance', 'Nostalgia factor or currently trending')}
        ${createCard('05', 'Not Over-Covered', 'First-mover advantage on the 3-version format')}
      </div>

      ${createWarning('RIGHTS HANDLING', `
        <p>All covers uploaded to <strong>YouTube ONLY</strong> (Content ID handles licensing). Do <strong>NOT</strong> distribute covers to streaming platforms without mechanical licenses. YouTube keeps majority of revenue — this is acceptable for Growth Lane.</p>
      `)}

      <!-- SEARCHABLE CATALOG -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Complete Cover Catalog</div>
      <div class="search-bar">
        <input type="text" class="search-input" placeholder="Search songs, artists..." data-target="cover-catalog">
        <button class="filter-btn active" data-filter-group="cover" data-filter="all" data-target="cover-catalog">ALL</button>
        <button class="filter-btn" data-filter-group="cover" data-filter="tier1" data-target="cover-catalog">TIER 1</button>
        <button class="filter-btn" data-filter-group="cover" data-filter="tier2" data-target="cover-catalog">TIER 2</button>
        <button class="filter-btn" data-filter-group="cover" data-filter="tier3" data-target="cover-catalog">TIER 3</button>
      </div>

      <div id="cover-catalog">
        <!-- TIER 1 -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-md);">— TIER 1: HIGH SEARCH, HIGH FLEXIBILITY —</div>
        ${[
          ['Creep', 'Radiohead', 'Alternative/Rock'],
          ['Mad World', 'Tears for Fears', 'New Wave/Synth'],
          ['Wicked Game', 'Chris Isaak', 'Rock/Dream Pop'],
          ['Hallelujah', 'Leonard Cohen', 'Folk/Art Pop'],
          ['Hurt', 'Nine Inch Nails / Johnny Cash', 'Industrial/Country'],
          ['Sound of Silence', 'Simon & Garfunkel', 'Folk/Art'],
          ['Take Me Home, Country Roads', 'John Denver', 'Country/Folk'],
          ['Jolene', 'Dolly Parton', 'Country'],
          ['Dreams', 'Fleetwood Mac', 'Soft Rock'],
          ['Landslide', 'Fleetwood Mac', 'Folk Rock'],
        ].map(([song, artist, genre]) => `
          <div class="catalog-item doctrine-card" data-tier="tier1" style="margin-bottom:8px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span style="color:var(--paper);font-size:var(--fs-body);">${song}</span>
              <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;margin-left:8px;">${artist}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-pill">${genre}</span>
              <span class="tag-pill revenue">TIER 1</span>
            </div>
          </div>
        `).join('')}

        <!-- TIER 2 -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— TIER 2: NOSTALGIC / TRENDING —</div>
        ${[
          ['Running Up That Hill', 'Kate Bush', 'Art Pop'],
          ['Africa', 'Toto', 'Pop Rock'],
          ['Everybody Wants to Rule the World', 'Tears for Fears', 'Synth Pop'],
          ['Take On Me', 'a-ha', 'Synth Pop'],
          ['Sweet Dreams', 'Eurythmics', 'Synth Pop'],
          ['Blue Monday', 'New Order', 'Electronic'],
          ['Tainted Love', 'Soft Cell', 'Synth Pop'],
          ['Bizarre Love Triangle', 'New Order', 'Electronic'],
          ['Just Like Heaven', 'The Cure', 'Alternative'],
          ['Under Pressure', 'Queen & Bowie', 'Rock'],
        ].map(([song, artist, genre]) => `
          <div class="catalog-item doctrine-card" data-tier="tier2" style="margin-bottom:8px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span style="color:var(--paper);font-size:var(--fs-body);">${song}</span>
              <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;margin-left:8px;">${artist}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-pill">${genre}</span>
              <span class="tag-pill">TIER 2</span>
            </div>
          </div>
        `).join('')}

        <!-- TIER 3 -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— TIER 3: GENRE-SPANNING CLASSICS —</div>
        ${[
          ['Stand By Me', 'Ben E. King', 'R&B/Soul'],
          ['Unchained Melody', 'Righteous Brothers', 'Pop/Soul'],
          ['Georgia on My Mind', 'Ray Charles', 'Jazz/Soul'],
          ['Summertime', 'Various (Porgy & Bess)', 'Jazz Standard'],
          ['Feeling Good', 'Nina Simone', 'Jazz/Blues'],
          ['The House of the Rising Sun', 'The Animals', 'Folk/Rock'],
          ["Ain't No Sunshine", 'Bill Withers', 'Soul'],
          ['Lean on Me', 'Bill Withers', 'Soul/Gospel'],
        ].map(([song, artist, genre]) => `
          <div class="catalog-item doctrine-card" data-tier="tier3" style="margin-bottom:8px;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span style="color:var(--paper);font-size:var(--fs-body);">${song}</span>
              <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;margin-left:8px;">${artist}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-pill">${genre}</span>
              <span class="tag-pill" style="border-color:var(--slate);">TIER 3</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function partXXI() {
  return `
    <div class="content-block">
      <div class="section-label">Part XXI</div>
      <h2 class="section-title">Public Domain <span class="accent">Catalog</span></h2>
      <p class="section-intro">75+ songs with full commercial rights. The Revenue Lane's goldmine.</p>

      <div class="content-block-title">Public Domain Verification Rules</div>
      ${createTable(
        ['RULE', 'DETAIL'],
        [
          ['Pre-1930 compositions', 'Public domain in the US (composition only)'],
          ['1930-1963 works', 'May be PD if copyright not renewed — verify'],
          ['Arrangements', 'Specific arrangements may still be copyrighted'],
          ['Sound recordings', 'Separate copyright from compositions'],
        ]
      )}

      <div class="content-block-title" style="margin-top:var(--space-md);">Verification Sources</div>
      <div class="tag-row">
        <span class="tag-pill">PDinfo.com</span>
        <span class="tag-pill">Duke Law Center</span>
        <span class="tag-pill">Library of Congress</span>
        <span class="tag-pill">Pre-1930 Sheet Music</span>
      </div>

      <!-- SEARCHABLE PD CATALOG -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Complete Public Domain Catalog</div>
      <div class="search-bar">
        <input type="text" class="search-input" placeholder="Search songs..." data-target="pd-catalog">
        <button class="filter-btn active" data-filter-group="pd" data-filter="all" data-target="pd-catalog">ALL</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="jazz" data-target="pd-catalog">JAZZ</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="blues" data-target="pd-catalog">BLUES</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="folk" data-target="pd-catalog">FOLK</button>
        <button class="filter-btn" data-filter-group="pd" data-filter="classical" data-target="pd-catalog">CLASSICAL</button>
      </div>

      <div id="pd-catalog">
        <!-- FEATURED -->
        <div class="lane-grid" style="margin-bottom:var(--space-lg);">
          <div class="lane revenue">
            <h3 style="color:var(--gold);">⭐ St. Louis Blues (1914)</h3>
            <div class="lane-tag">W.C. Handy</div>
            <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-small);line-height:1.6;">
              THE quintessential crossover blues-jazz standard. Perfect for N o K — already has noir DNA.<br>
              <strong style="color:var(--gold);">Genre Flips:</strong> Trap, Neo-Soul, Orchestral
            </p>
          </div>
          <div class="lane revenue">
            <h3 style="color:var(--gold);">⭐ St. James Infirmary Blues</h3>
            <div class="lane-tag">Traditional (pre-1928)</div>
            <p style="font-family:var(--font-body);color:var(--text-secondary);font-size:var(--fs-small);line-height:1.6;">
              THE ULTIMATE NOIR SONG — death, gambling, smoky bars. First-mover opportunity: NOT heavily AI-remixed.<br>
              <strong style="color:var(--gold);">Genre Flips:</strong> Industrial, Cinematic, Electronic
            </p>
          </div>
        </div>

        <!-- JAZZ -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);">— JAZZ STANDARDS (PRE-1930) —</div>
        ${[
          ["Ain't Misbehavin' (1929)", 'Fats Waller', 'Lo-Fi Hip-Hop, Modern R&B, Reggae'],
          ['Beale Street Blues (1917)', 'W.C. Handy', 'Trap, Neo-Soul'],
          ['Tiger Rag (1917)', 'Original Dixieland Jass Band', 'EDM, Drum & Bass'],
          ["After You've Gone (1918)", 'Layton/Creamer', 'Bossa Nova, Indie'],
          ["I Ain't Got Nobody (1916)", 'Spencer Williams', 'Jazz Hop, Synthwave'],
          ['Sweet Georgia Brown (1925)', 'Traditional', 'Funk, Disco'],
          ['Bye Bye Blackbird (1926)', 'Dixon/Henderson', 'Dark Jazz, Cinematic'],
          ['Someone to Watch Over Me (1926)', 'Gershwin', 'Neo-Soul, Ambient'],
          ['Blue Skies (1926)', 'Irving Berlin', 'Reggae, Country'],
          ['The Man I Love (1927)', 'Gershwin', 'R&B, Trip-Hop'],
          ['Stardust (1927)', 'Hoagy Carmichael', 'Dream Pop, Orchestral'],
          ["Let's Do It (Let's Fall in Love) (1928)", 'Cole Porter', 'Bossa Nova, Pop'],
          ['Mack the Knife (1928)', 'Weill/Brecht', 'Swing, Rock, Ska'],
          ['Rhapsody in Blue (1924)', 'Gershwin', 'Cinematic, Electronic'],
        ].map(([song, artist, flips]) => `
          <div class="catalog-item doctrine-card" data-category="jazz" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${song} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${artist}</span></span>
              <span class="tag-pill" style="font-size:9px;">JAZZ</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${flips}</div>
          </div>
        `).join('')}

        <!-- BLUES -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— BLUES CLASSICS (PRE-1930) —</div>
        ${[
          ["Nobody Knows You When You're Down & Out (1923)", 'Traditional', 'Soul, Acoustic, Folk'],
          ['Careless Love (pre-1900)', 'Traditional', 'Country, Indie, Pop'],
          ['Frankie & Johnny (pre-1900)', 'Traditional', 'Rock, Punk, Bluegrass'],
          ['Dead Man Blues (1926)', 'Jelly Roll Morton', 'Dark Jazz, Gothic'],
          ['Hesitation Blues', 'Traditional', 'Swing, Rockabilly'],
        ].map(([song, artist, flips]) => `
          <div class="catalog-item doctrine-card" data-category="blues" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${song} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${artist}</span></span>
              <span class="tag-pill" style="font-size:9px;border-color:var(--burgundy);">BLUES</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${flips}</div>
          </div>
        `).join('')}

        <!-- FOLK/TRADITIONAL -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— TRADITIONAL & FOLK —</div>
        ${[
          ['House of the Rising Sun', 'Traditional', 'Electronic, Metal, Orchestral'],
          ['Danny Boy (lyrics 1913)', 'Traditional Irish', 'Cinematic, R&B, Ambient'],
          ['Amazing Grace (1779)', 'Traditional', 'Gospel, Soul, Synthwave'],
          ['Greensleeves (16th c.)', 'Traditional English', 'Medieval Metal, Ambient, Jazz'],
          ['Scarborough Fair', 'Traditional English', 'Dream Pop, Folk Rock'],
          ['When the Saints Go Marching In', 'Traditional', 'Jazz, Funk, Rock'],
          ['Swing Low, Sweet Chariot (1862)', 'Traditional', 'Blues, Soul, Dub'],
          ['Deep River', 'Traditional Spiritual', 'Neo-Soul, Ambient, Orchestral'],
          ['Wade in the Water', 'Traditional Spiritual', 'Gospel, Electronic, Jazz'],
        ].map(([song, artist, flips]) => `
          <div class="catalog-item doctrine-card" data-category="folk" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${song} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${artist}</span></span>
              <span class="tag-pill" style="font-size:9px;border-color:var(--slate);">FOLK</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${flips}</div>
          </div>
        `).join('')}

        <!-- CLASSICAL -->
        <div style="margin-bottom:8px;font-size:11px;letter-spacing:4px;color:var(--gold);margin-top:var(--space-lg);">— CLASSICAL (PUBLIC DOMAIN) —</div>
        ${[
          ['The Entertainer (1902)', 'Scott Joplin', 'Jazz Hop, EDM, Trap'],
          ['Maple Leaf Rag (1899)', 'Scott Joplin', 'Drum & Bass, Funk'],
          ['Clair de Lune (1905)', 'Debussy', 'Ambient, Lo-fi, Dream Pop'],
          ['Gymnopédie No. 1 (1888)', 'Erik Satie', 'Chillwave, Ambient, Neo-Classical'],
          ['Für Elise (1810)', 'Beethoven', 'Trap, Synthwave, Rock'],
          ['Moonlight Sonata (1801)', 'Beethoven', 'Dark Jazz, Cinematic, Metal'],
          ['Ave Maria (1825)', 'Schubert', 'Gospel, Orchestral, Ambient'],
        ].map(([song, artist, flips]) => `
          <div class="catalog-item doctrine-card" data-category="classical" style="margin-bottom:6px;padding:12px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span style="color:var(--paper);font-size:var(--fs-small);">${song} <span style="color:var(--text-muted);font-family:var(--font-body);font-style:italic;">— ${artist}</span></span>
              <span class="tag-pill" style="font-size:9px;border-color:var(--paper);">CLASSICAL</span>
            </div>
            <div style="font-size:11px;color:var(--gold-dim);margin-top:4px;">Flips: ${flips}</div>
          </div>
        `).join('')}
      </div>

      <!-- COPYRIGHT CHECKLIST -->
      <div class="content-block-title" style="margin-top:var(--space-xl);">Copyright Verification Checklist</div>
      ${createWarning('BEFORE USING ANY PUBLIC DOMAIN SONG', `
        <ul>
          <li>☐ Composition year confirmed < 1930</li>
          <li>☐ Publication status verified</li>
          <li>☐ Copyright renewal checked (for 1930-1963 works)</li>
          <li>☐ Specific arrangement not under separate copyright</li>
          <li>☐ Verification source documented</li>
          <li>☐ Screened for derivative work claims</li>
        </ul>
      `)}
    </div>
  `;
}
