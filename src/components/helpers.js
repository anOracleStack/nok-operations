/* — N o K — Component Helpers */

export function createTable(headers, rows, options = {}) {
  const { compact, highlight } = options;
  return `
    <div class="table-wrapper">
      <table class="noir-table${compact ? ' compact' : ''}">
        <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(row => `<tr>${row.map((cell, i) => 
          `<td${i === 0 && highlight !== false ? ' class="cell-highlight"' : ''}>${cell}</td>`
        ).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
}

export function createCard(num, text, desc = '') {
  return `
    <div class="doctrine-card reveal">
      <div class="doctrine-num">— ${num} —</div>
      <div class="doctrine-text">${text}</div>
      ${desc ? `<div class="doctrine-desc">${desc}</div>` : ''}
    </div>`;
}

export function createQuote(text, attribution = '') {
  return `
    <div class="noir-quote reveal">
      ${text}
      ${attribution ? `<span class="attribution">— ${attribution} —</span>` : ''}
    </div>`;
}

export function createWarning(title, content) {
  return `
    <div class="noir-warning reveal">
      <div class="noir-warning-title">${title}</div>
      ${typeof content === 'string' ? `<p>${content}</p>` : content}
    </div>`;
}

export function createStatCard(label, value) {
  return `
    <div class="stat-card">
      <div class="stat-label">${label}</div>
      <div class="stat-value">${value}</div>
    </div>`;
}

export function createVoiceCard(scenario, line) {
  return `
    <div class="voice-card reveal">
      <div class="voice-scenario">— ${scenario} —</div>
      <div class="voice-line">${line}</div>
    </div>`;
}

export function createSwatch(color, hex, name, usage) {
  return `
    <div class="swatch reveal">
      <div class="swatch-color" style="background:${hex};"></div>
      <div class="swatch-info">
        <div class="swatch-name">${name}</div>
        <div class="swatch-hex">${hex}</div>
        <div class="swatch-usage">${usage}</div>
      </div>
    </div>`;
}

export function createAccordion(title, content) {
  return `
    <div class="accordion-item">
      <button class="accordion-header">${title}</button>
      <div class="accordion-body">
        <div class="accordion-body-inner">${content}</div>
      </div>
    </div>`;
}

export function createTabs(groupId, tabs) {
  const nav = tabs.map((t, i) => 
    `<button class="sub-nav-btn${i === 0 ? ' active' : ''}" data-group="${groupId}" data-tab="${groupId}-${i}">${t.label}</button>`
  ).join('');
  const content = tabs.map((t, i) => 
    `<div class="tab-content${i === 0 ? ' active' : ''}" data-group="${groupId}" id="${groupId}-${i}">${t.content}</div>`
  ).join('');
  return `<div class="sub-nav">${nav}</div>${content}`;
}

export function createFunnelRow(platform, role, fn) {
  return `
    <div class="funnel-row reveal">
      <div class="funnel-platform">${platform}</div>
      <div class="funnel-role">"${role}"</div>
      <div class="funnel-function">${fn}</div>
    </div>`;
}

export function createCalDay(name, type, tag, cls) {
  return `
    <div class="cal-day ${cls} reveal">
      <div class="cal-day-name">${name}</div>
      <div class="cal-day-type">${type}</div>
      <div class="cal-day-tag">— ${tag} —</div>
    </div>`;
}
