// Shared Trion shell — title bar, topbar, sidebar, status bar.
// Each page calls TrionShell.render({ active: 'dashboard' | 'portfolio' | ... })
// after setting <body data-accent="..." data-density="...">

(function () {
  const NAV = [
    { group: 'Trading', items: [
      { id: 'dashboard',  label: 'Dashboard',     href: 'Trion Dashboard.html',
        icon: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>' },
      { id: 'signal-flow', label: 'Signal Flow', href: 'Trion Signal Flow.html', badge: 'LIVE', badgeLive: true,
        icon: '<path d="M3 12h4l3-7 4 14 3-7h4"/>' },
      { id: 'signals',    label: 'Signals',  href: 'Trion Signals.html',   badge: '12',
        icon: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l5 3"/>' },
      { id: 'portfolio',  label: 'Portfolio',   href: 'Trion Portfolio.html',
        icon: '<path d="M3 17V7l6 4 6-6 6 4v8z"/>' },
      { id: 'strategies', label: 'Strategies', href: 'Trion Strategies.html', badge: '4',
        icon: '<path d="M4 20V4M4 20h16M8 16V8M12 16v-6M16 16v-9"/>' },
      { id: 'backtests',  label: 'Backtests',   href: 'Trion Backtests.html',
        icon: '<path d="M21 12a9 9 0 11-9-9"/><path d="M21 4l-9 9-3-3"/>' },
      { id: 'risk',       label: 'Risk Manager',href: 'Trion Risk Manager.html',
        icon: '<path d="M12 2l9 4v6c0 5-3.5 9-9 10-5.5-1-9-5-9-10V6z"/>' },
      { id: 'history',    label: 'Trade History', href: 'Trion Trade History.html',
        icon: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M8 4v16"/>' },
    ]},
    { group: 'System', items: [
      { id: 'workers', label: 'Workers', href: 'Trion Workers.html', badge: '6/7',
        icon: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6.5L10 11M17 6.5L14 11M7 17.5L10 13M17 17.5L14 13"/>' },
      { id: 'traces',  label: 'Traces', href: 'Trion Traces.html',
        icon: '<path d="M3 6h18M3 12h18M3 18h18"/>' },
      { id: 'logs',    label: 'Logs', href: 'Trion Logs.html',
        icon: '<path d="M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z"/>' },
      { id: 'settings',label: 'Settings', href: 'Trion Settings.html',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1.2l2-1.5-2-3.5-2.4.9a7 7 0 00-2-1.2L14 3h-4l-.5 2.5a7 7 0 00-2 1.2l-2.4-.9-2 3.5 2 1.5A7 7 0 005 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.5 2.4-.9a7 7 0 002 1.2L10 21h4l.5-2.5a7 7 0 002-1.2l2.4.9 2-3.5-2-1.5c.1-.4.1-.8.1-1.2z"/>' },
    ]},
  ];

  const TICKER = [
    { s: 'BTC/USD', p: '63,841.20', c: '+1.24%', dir: 'pos' },
    { s: 'ETH/USD', p: '3,178.80',  c: '+0.82%', dir: 'pos' },
    { s: 'SOL/USD', p: '146.10',    c: '-1.41%', dir: 'neg' },
    { s: 'AVAX/USD',p: '38.42',     c: '+2.10%', dir: 'pos' },
    { s: 'LINK/USD',p: '17.20',     c: '-0.34%', dir: 'neg' },
    { s: 'ARB/USD', p: '1.082',     c: '+3.18%', dir: 'pos' },
    { s: 'DOGE/USD',p: '0.1641',    c: '+0.94%', dir: 'pos' },
    { s: 'XRP/USD', p: '0.5318',    c: '-0.42%', dir: 'neg' },
  ];

  function navHtml(active) {
    return NAV.map(g => `
      <div class="nav-group">
        <div class="nav-group-title">// ${g.group}</div>
        ${g.items.map(it => {
          const cls = it.id === active ? 'nav-item active' : 'nav-item';
          const tag = it.href ? 'a' : 'div';
          const href = it.href ? `href="${it.href}"` : '';
          const badge = it.badge
            ? `<span class="nav-badge${it.badgeLive ? ' live' : ''}">${it.badge}</span>`
            : '';
          return `<${tag} ${href} class="${cls}" style="text-decoration:none">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">${it.icon}</svg>
            ${it.label}
            ${badge}
          </${tag}>`;
        }).join('')}
      </div>
    `).join('');
  }

  function tickerHtml() {
    const make = () => TICKER.map(x =>
      `<span class="tk"><b>${x.s}</b><span>${x.p}</span><span class="${x.dir}">${x.c}</span></span>`
    ).join('');
    return make() + make();
  }

  window.TrionShell = {
    render(opts = {}) {
      const active = opts.active || 'dashboard';
      const root = document.getElementById('shell-root');
      if (!root) return;
      root.innerHTML = `
        <div class="titlebar">
          <div class="traffic"><span></span><span></span><span></span></div>
          <span style="color: var(--txt-1)">Trion — AI Trading System</span>
          <div class="menu">
            <span>File</span><span>Edit</span><span>View</span><span>Strategy</span><span>Window</span>
          </div>
        </div>

        <div class="topbar">
          <div class="brand">
            <div class="brand-mark"></div>
            <div class="brand-name">TRI<b>○</b>N</div>
          </div>
          <div class="ticker-strip">
            <div class="ticker">${tickerHtml()}</div>
          </div>
          <div class="topbar-right">
            <div class="stat-pill">
              <span class="lbl">Engine</span>
              <span class="val live">Live</span>
            </div>
            <div class="stat-pill">
              <span class="lbl">Mode</span>
              <span class="val">PAPER</span>
            </div>
            <div class="stat-pill">
              <span class="lbl">Latency</span>
              <span class="val" id="lat">42<span class="dim" style="font-size:10px">ms</span></span>
            </div>
            <div class="stat-pill">
              <span class="lbl">Equity</span>
              <span class="val pos">$10,247.18</span>
            </div>
            <div class="stat-pill">
              <span class="lbl">P&amp;L Today</span>
              <span class="val pos">+$247.18</span>
            </div>
          </div>
        </div>

        <aside class="sidebar">
          ${navHtml(active)}
          <div class="sidebar-foot">
            <div class="row"><span>build</span><span>v0.4.2-alpha</span></div>
            <div class="row"><span>node</span><span class="pos">● online</span></div>
            <div class="row"><span>region</span><span>eu-north-1</span></div>
            <div class="row"><span>ws</span><span>binance</span></div>
          </div>
        </aside>
      `;

      // latency jitter
      const latEl = document.getElementById('lat');
      if (latEl) {
        setInterval(() => {
          const v = 38 + Math.floor(Math.random() * 12);
          latEl.innerHTML = v + '<span class="dim" style="font-size:10px">ms</span>';
        }, 1500);
      }
    }
  };
})();
