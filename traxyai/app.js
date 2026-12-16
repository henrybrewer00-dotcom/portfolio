(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.querySelector('.__root > [data-name^="traxy"]') || document.body.firstElementChild;

  /* ---------- Folio state runtime (data-state / data-set / data-class / data-show / data-hide) ---------- */
  const scopes = new Map();
  $$('[data-state]').forEach(el => { try { scopes.set(el, JSON.parse(el.dataset.state)); } catch { scopes.set(el, {}); } });
  const scopeFor = (el, key) => { for (let n = el; n; n = n.parentElement) if (scopes.has(n) && key in scopes.get(n)) return n; return null; };
  const evalExpr = (el, expr) => {
    expr = expr.trim();
    const m = expr.match(/^(\w+)\s*==\s*(.+)$/);
    const key = m ? m[1] : expr.replace(/^!/, '');
    const sc = scopeFor(el, key); if (!sc) return false;
    const v = scopes.get(sc)[key];
    if (m) return String(v) === m[2].trim();
    return expr.startsWith('!') ? !v : !!v;
  };
  const render = () => {
    $$('[data-class]').forEach(el => el.dataset.class.split(',').forEach(p => {
      const i = p.indexOf(':'); if (i < 0) return;
      el.classList.toggle(p.slice(0, i).trim(), evalExpr(el, p.slice(i + 1)));
    }));
    $$('[data-show]').forEach(el => { el.removeAttribute('data-folio-off'); el.style.display = evalExpr(el, el.dataset.show) ? '' : 'none'; });
    $$('[data-hide]').forEach(el => { el.style.display = evalExpr(el, el.dataset.hide) ? 'none' : ''; });
  };
  const parseVal = v => v === 'true' ? true : v === 'false' ? false : v;
  $$('[data-set]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    el.dataset.set.split(',').forEach(p => {
      const [k, v] = p.split('=').map(s => s.trim());
      const sc = scopeFor(el, k); if (!sc) return;
      scopes.get(sc)[k] = parseVal(v);
      if (k === 'copied' && parseVal(v)) {
        const txt = sc.querySelector('code, pre, [data-name*="prompt" i] span')?.textContent || sc.textContent;
        navigator.clipboard?.writeText(txt.trim()).catch(() => {});
        setTimeout(() => { scopes.get(sc)[k] = false; render(); }, 1800);
      }
    });
    render();
  }));
  render();

  /* ---------- hero: type the prompt, then stream in the leads ---------- */
  const hero = $('[data-name="Hero"]');
  const typed = $('[data-name="Typed"]');
  const VIDEO = /[?&]video\b/.test(location.search);
  if (VIDEO) document.documentElement.style.scrollBehavior = 'auto';
  if (hero && typed && VIDEO) {
    const full = typed.textContent; hero.classList.add('hero-play'); typed.textContent = '';
    const rows = $$('.lead-row', hero), meta = $('.leads-meta', hero);
    window.__heroSet = (p, n) => { typed.textContent = full.slice(0, Math.round(full.length * Math.max(0, Math.min(1, p)))); meta && meta.classList.toggle('in', n > 0); rows.forEach((r, k) => r.classList.toggle('in', k < n)); };
  } else if (hero && typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const full = typed.textContent;
    hero.classList.add('hero-play');
    typed.textContent = '';
    const rows = $$('.lead-row', hero), meta = $('.leads-meta', hero);
    let i = 0;
    const type = () => {
      if (i <= full.length) { typed.textContent = full.slice(0, i++); setTimeout(type, 14 + Math.random() * 16); return; }
      setTimeout(() => { meta && meta.classList.add('in'); rows.forEach((r, k) => setTimeout(() => r.classList.add('in'), 180 + k * 160)); }, 350);
    };
    setTimeout(type, 500);
    window.__heroReplay = () => { rows.forEach(r => r.classList.remove('in')); meta && meta.classList.remove('in'); i = 0; typed.textContent = ''; setTimeout(type, 300); };
  }

  /* ---------- scroll reveal ---------- */
  const revealTargets = $$('section h2, section [data-name="Head"], section [data-name="Heading row"], [data-name="Lead discovery"], [data-name="Tracking"], [data-name="Art panel"], [data-name="Campaign stage"], [data-name="Story stage"], [data-name="Spotlight"], [data-name="Wins row"], [data-name="Destinations"], [data-name="Results"]');
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  revealTargets.forEach(el => { if (el.closest('.rv')) return; el.classList.add('rv'); io ? io.observe(el) : el.classList.add('in'); });

  /* ---------- nav links scroll to sections ---------- */
  const jump = { 'Features': 'Lead sourcing', 'Agencies': 'Testimonials', 'Pricing': 'FAQ', 'Case studies': 'Case study', 'Resources': 'FAQ', 'See it in action': 'Agent' };
  $$('a:not([href])').forEach(a => {
    const t = a.textContent.trim();
    if (jump[t]) a.addEventListener('click', e => { e.preventDefault(); $(`[data-name="${jump[t]}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    else if (/^(Get Started|Book a demo|Log in)/.test(t)) { a.href = 'https://traxy.ai'; a.target = '_blank'; a.rel = 'noopener'; }
  });

  /* ---------- concept badge ---------- */
  if (!/[?&]clean\b/.test(location.search)) {
    const b = document.createElement('div');
    b.className = 'hb-badge';
    const onBrand = location.pathname.includes('/brand');
    b.innerHTML = `<span>Concept redesign by Henry Brewer</span><a href="${onBrand ? '/traxyai/' : '/traxyai/brand/'}">${onBrand ? 'See the site' : 'Brand kit'} →</a><button class="x" aria-label="Hide">×</button>`;
    b.querySelector('.x').onclick = () => b.remove();
    document.body.appendChild(b);
  }

  /* ---------- fit the 1440 design to the screen ---------- */
  const BASE = 1440, MOBILE = 900;
  const fit = () => {
    const w = document.documentElement.clientWidth;
    document.documentElement.classList.toggle('m', w < MOBILE);
    if (w < MOBILE) { root.style.zoom = ''; root.style.width = '100%'; document.documentElement.style.setProperty('--mz', ((w - 40) / 1184).toFixed(4)); document.documentElement.style.setProperty('--mzh', ((w - 40) / 584).toFixed(4)); }
    else if (w < BASE) { root.style.zoom = (w / BASE).toFixed(4); root.style.width = BASE + 'px'; }
    else { root.style.zoom = ''; root.style.width = '100%'; }
  };
  fit(); addEventListener('resize', fit);
})();
