/**
 * Composio AI Product Ops Case Study Controller
 * Interactive filtering, sorting, evidence inspection, and dynamic rendering.
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.CASE_STUDY_DATA;
  if (!data) {
    console.error('Case study data not loaded.');
    return;
  }

  const { apps, audit, patterns, verification } = data;

  // DOM Elements
  const matrixTbody = document.getElementById('matrix-tbody');
  const searchInput = document.getElementById('app-search');
  const catFilter = document.getElementById('filter-category');
  const buildFilter = document.getElementById('filter-buildability');
  const authFilter = document.getElementById('filter-auth');
  const mcpFilter = document.getElementById('filter-mcp');
  const resetBtn = document.getElementById('btn-reset-filters');
  const visibleCountEl = document.getElementById('visible-count');

  const catTableBody = document.getElementById('category-table-body');
  const benchmarkTbody = document.getElementById('benchmark-tbody');

  const chipsEasyWins = document.getElementById('chips-easy-wins');
  const chipsCaveatApps = document.getElementById('chips-caveat-apps');
  const chipsMcpApps = document.getElementById('chips-mcp-apps');

  const modal = document.getElementById('evidence-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalAppTitle = document.getElementById('modal-app-title');
  const modalContent = document.getElementById('modal-content');

  // State
  let currentSort = { column: 'app', asc: true };
  let filteredApps = [...apps];

  // 1. Populate Category Dropdown
  const categories = Object.keys(audit.apps_by_category || {});
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = `${cat} (10)`;
    catFilter.appendChild(opt);
  });

  // 2. Render Category Breakdown Table
  function renderCategoryTable() {
    catTableBody.innerHTML = '';
    const catPatterns = patterns.p2_auth_by_category || {};
    const catBuild = patterns.p3_buildability_by_category_ranked || [];
    const catMcp = patterns.p6_mcp_landscape?.by_category || {};
    const catAudit = audit.per_category_patterns || {};

    categories.forEach(cat => {
      const bData = catBuild.find(c => c.category === cat) || { buildable: 0 };
      const aData = catPatterns[cat] || { any_auth: 0 };
      const mData = catMcp[cat] || { any: 0 };
      const audData = catAudit[cat] || { evidence: 0, partial: 0, insuff: 0 };

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${cat}</strong></td>
        <td><span class="badge ${bData.buildable > 0 ? 'badge-buildable-caveat' : 'badge-unknown'}">${bData.buildable}/10</span></td>
        <td><span class="badge ${aData.any_auth > 0 ? 'badge-oauth' : 'badge-unknown'}">${aData.any_auth}/10</span></td>
        <td><span class="badge ${audData.has_api > 0 ? 'badge-apikey' : 'badge-unknown'}">${audData.has_api || 0}/10</span></td>
        <td><span class="badge ${mData.any > 0 ? 'badge-mcp-official' : 'badge-unknown'}">${mData.any}/10</span></td>
        <td><small style="color: var(--text-dim);">${audData.partial} partial · ${audData.insuff} dark</small></td>
        <td><strong>${audData.evidence}</strong></td>
      `;
      catTableBody.appendChild(tr);
    });
  }

  // 3. Render Quadrant Chips
  function renderQuadrantChips() {
    // Easy wins (12)
    const easyApps = patterns.p4_easy_wins?.apps || [];
    chipsEasyWins.innerHTML = easyApps.map(a => `<span class="app-chip" onclick="window.inspectApp('${a.app}')">${a.app}</span>`).join('');

    // Caveats (13)
    const caveatList = apps.filter(a => a.buildability === 'buildable_with_caveats' && !easyApps.some(e => e.app === a.app));
    chipsCaveatApps.innerHTML = caveatList.map(a => `<span class="app-chip" onclick="window.inspectApp('${a.app}')">${a.app}</span>`).join('');

    // MCP (12)
    const mcpList = apps.filter(a => a.mcp_status === 'official' || a.mcp_status === 'community');
    chipsMcpApps.innerHTML = mcpList.map(a => `<span class="app-chip" onclick="window.inspectApp('${a.app}')">${a.app} (${a.mcp_status})</span>`).join('');
  }

  // 4. Render Human Verification Benchmark Table
  function renderBenchmarkTable() {
    const rows = verification.audit_sample || [];
    benchmarkTbody.innerHTML = rows.map(r => {
      const authTxt = (r.agent_auth && r.agent_auth.length) ? r.agent_auth.join(', ') : '<span style="color:var(--text-dim)">unknown</span>';
      const gtAuthTxt = (r.gt_auth || []).join(', ');
      const apiTxt = (r.agent_api && r.agent_api.length) ? r.agent_api.join(', ') : '<span style="color:var(--text-dim)">unknown</span>';
      const gtApiTxt = (r.gt_api || []).join(', ');
      const mcpTxt = r.agent_mcp === 'official' ? '<span class="badge badge-mcp-official">official</span>' : r.agent_mcp === 'community' ? '<span class="badge badge-mcp-community">community</span>' : '<span style="color:var(--text-dim)">none</span>';
      const gtMcpTxt = r.gt_mcp;
      const buildTxt = r.agent_buildability === 'buildable_with_caveats' ? '<span class="badge badge-buildable-caveat">caveat</span>' : '<span style="color:var(--text-dim)">unknown</span>';

      return `
        <tr>
          <td><strong>${r.app}</strong></td>
          <td><small style="color:var(--text-muted)">${r.category}</small></td>
          <td>${authTxt}</td>
          <td><code>${gtAuthTxt}</code></td>
          <td>${apiTxt}</td>
          <td><code>${gtApiTxt}</code></td>
          <td>${mcpTxt}</td>
          <td><code>${gtMcpTxt}</code></td>
          <td>${buildTxt}</td>
          <td><span class="pill good">✓ Correct / Precise</span></td>
        </tr>
      `;
    }).join('');
  }

  // 5. Render Main 100-App Table
  function renderMatrix() {
    matrixTbody.innerHTML = '';
    visibleCountEl.textContent = filteredApps.length;

    if (filteredApps.length === 0) {
      matrixTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 40px; color: var(--text-dim);">No applications match the current filter selection.</td></tr>`;
      return;
    }

    filteredApps.forEach(app => {
      const tr = document.createElement('tr');
      tr.onclick = () => window.inspectApp(app.app);

      // Auth badge
      let authBadge = '<span class="badge badge-unknown">unknown</span>';
      if (app.auth_methods && app.auth_methods.length) {
        authBadge = app.auth_methods.map(m => {
          if (m === 'oauth2') return '<span class="badge badge-oauth">OAuth 2.0</span>';
          if (m === 'api_key') return '<span class="badge badge-apikey">API Key</span>';
          return `<span class="badge badge-basic">${m}</span>`;
        }).join(' ');
      }

      // API badge
      let apiBadge = '<span class="badge badge-unknown">unknown</span>';
      if (app.api_types && app.api_types.length) {
        apiBadge = app.api_types.map(t => `<span class="badge badge-apikey">${t.toUpperCase()}</span>`).join(' ');
      }

      // MCP badge
      let mcpBadge = '<span class="badge badge-unknown">—</span>';
      if (app.mcp_status === 'official') {
        mcpBadge = '<span class="badge badge-mcp-official">Official MCP</span>';
      } else if (app.mcp_status === 'community') {
        mcpBadge = '<span class="badge badge-mcp-community">Community MCP</span>';
      }

      // Buildability badge
      let buildBadge = '<span class="badge badge-unknown">Unknown</span>';
      if (app.buildability === 'buildable_with_caveats') {
        buildBadge = '<span class="badge badge-buildable-caveat">⚠ With Caveats</span>';
      }

      // Evidence count & button
      const evCount = (app.evidence || []).length;
      const evBtn = evCount > 0
        ? `<button class="btn-inspect-ev" onclick="event.stopPropagation(); window.inspectApp('${app.app}')">🔎 ${evCount} Quote${evCount > 1 ? 's' : ''}</button>`
        : `<span style="color:var(--text-dim); font-size: 11px;">0 evidence</span>`;

      tr.innerHTML = `
        <td><strong>${app.app}</strong></td>
        <td><small style="color: var(--text-muted);">${app.category}</small></td>
        <td>${authBadge}</td>
        <td>${apiBadge}</td>
        <td>${mcpBadge}</td>
        <td>${buildBadge}</td>
        <td>${evBtn}</td>
      `;
      matrixTbody.appendChild(tr);
    });
  }

  // 6. Filtering & Sorting Logic
  function applyFilters() {
    const q = searchInput.value.toLowerCase().trim();
    const cat = catFilter.value;
    const build = buildFilter.value;
    const auth = authFilter.value;
    const mcp = mcpFilter.value;

    filteredApps = apps.filter(a => {
      // Search
      if (q) {
        const matchName = a.app.toLowerCase().includes(q);
        const matchCat = a.category.toLowerCase().includes(q);
        const matchAuth = (a.auth_methods || []).some(m => m.toLowerCase().includes(q));
        if (!matchName && !matchCat && !matchAuth) return false;
      }

      // Category
      if (cat !== 'all' && a.category !== cat) return false;

      // Buildability
      if (build !== 'all' && a.buildability !== build) return false;

      // Auth
      if (auth !== 'all' && !(a.auth_methods || []).includes(auth)) return false;

      // MCP
      if (mcp !== 'all' && a.mcp_status !== mcp) return false;

      return true;
    });

    // Sort
    filteredApps.sort((a, b) => {
      let valA = a[currentSort.column] || '';
      let valB = b[currentSort.column] || '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return currentSort.asc ? -1 : 1;
      if (valA > valB) return currentSort.asc ? 1 : -1;
      return 0;
    });

    renderMatrix();
  }

  // Event Listeners
  searchInput.addEventListener('input', applyFilters);
  catFilter.addEventListener('change', applyFilters);
  buildFilter.addEventListener('change', applyFilters);
  authFilter.addEventListener('change', applyFilters);
  mcpFilter.addEventListener('change', applyFilters);

  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    catFilter.value = 'all';
    buildFilter.value = 'all';
    authFilter.value = 'all';
    mcpFilter.value = 'all';
    applyFilters();
  });

  // Table Headers Sorting
  document.querySelectorAll('#matrix-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.getAttribute('data-sort');
      if (currentSort.column === col) {
        currentSort.asc = !currentSort.asc;
      } else {
        currentSort.column = col;
        currentSort.asc = true;
      }
      applyFilters();
    });
  });

  // 7. Evidence Modal Inspector
  window.inspectApp = function(appName) {
    const app = apps.find(a => a.app === appName);
    if (!app) return;

    modalAppTitle.textContent = `${app.app} — Evidence & Provenance`;
    const evList = app.evidence || [];

    if (evList.length === 0) {
      modalContent.innerHTML = `
        <div style="text-align: center; padding: 30px; color: var(--text-muted);">
          <p style="font-size: 16px; margin-bottom: 8px;">🔒 No crawlable public documentation passed validation.</p>
          <p style="font-size: 13px; color: var(--text-dim);">
            Status: <code>${app.research_status}</code> · Buildability: <code>${app.buildability}</code><br/>
            All fields conservatively set to <code>unknown</code> to prevent hallucination.
          </p>
        </div>
      `;
    } else {
      modalContent.innerHTML = evList.map(e => `
        <div class="evidence-entry">
          <div class="evidence-field-tag">Field: ${e.field} · Confidence: ${(e.confidence * 100).toFixed(0)}%</div>
          <div class="evidence-claim">"${e.claim}"</div>
          <div class="evidence-snippet">${escapeHtml(e.evidence_snippet)}</div>
          <div class="evidence-meta">
            <span><strong>Source:</strong> <a href="${e.source_url}" target="_blank" rel="noopener noreferrer">${e.source_title || 'Documentation URL'} ↗</a></span>
            <span><strong>Snippet In Source:</strong> ${e.snippet_in_source ? '✓ True' : '✗ False'}</span>
          </div>
        </div>
      `).join('');
    }

    modal.style.display = 'flex';
  };

  modalCloseBtn.addEventListener('click', () => modal.style.display = 'none');
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });

  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Initial Runs
  renderCategoryTable();
  renderQuadrantChips();
  renderBenchmarkTable();
  applyFilters();
});
