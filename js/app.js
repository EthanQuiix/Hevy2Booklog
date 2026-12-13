/* Carnet de séances : affichage.
   Lit les données préparées par js/hevy.js (ou la démo de js/demo.js) et dessine la page.
   Plan du fichier :
     1. Données, unité, utilitaires de format
     2. En-tête (chiffres clés)
     3. Calendrier de régularité
     4. Liste des exercices (recherche, tris)
     5. Fiche d'un exercice (indicateurs, dernières séances)
     6. Graphique de progression
     7. Classement des progressions
     8. Bouton de synchronisation Hevy et réglages */
(function () {
  /* Langue : textes, dates et nombres (js/i18n.js) */
  const tr = I18N.t,
    LOC = I18N.locale,
    PCT = I18N.lang === 'fr' ? ' %' : '%';
  I18N.apply();

  /* Source des données : celles synchronisées depuis Hevy (dans ce navigateur) ou la démo fictive. */
  const CACHED = HEVY.cached();
  const D = CACHED || HEVY.build(DEMO_WORKOUTS(), DEMO_EXTRA());
  const IS_DEMO = !CACHED;
  /* Unité d'affichage : choix explicite, sinon celle du profil Hevy, sinon kg. Les données sont toujours en kg. */
  const UNIT = HEVY.getUnit() || (CACHED && CACHED.unit) || I18N.defaultUnit;
  const BIG = UNIT === 'lb' ? { u: 'k lb', l: tr('stats.klb') } : { u: 't', l: tr('stats.tonnes') };
  if (UNIT === 'lb') {
    const F = 2.20462262,
      c = (x) => (x == null ? x : Math.round(x * F * 10) / 10);
    Object.values(D.ex).forEach((L) =>
      L.forEach((r) => {
        r.w = c(r.w);
        r.e = c(r.e);
        r.v = Math.round(r.v * F);
        r.s = r.s.map((z) => [c(z[0]), z[1], z[2]]);
      })
    );
    D.sess.forEach((x) => {
      x.v = Math.round(x.v * F);
    });
    (D.bw || []).forEach((b) => (b[1] = c(b[1])));
  }
  const META = D.meta || {}; /* groupes musculaires et matériel, par exercice (synchros récentes) */
  const BW = D.bw || []; /* poids de corps [[date, poids], …] */
  const EX = D.ex,
    SESS = D.sess;
  PROGRESS.init(EX, SESS);
  /* Les textes viennent de Hevy : on les échappe toujours avant de les insérer dans la page. */
  const esc = (x) =>
    String(x).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const fr = new Intl.NumberFormat(LOC, { maximumFractionDigits: 1 });
  const fr0 = new Intl.NumberFormat(LOC, { maximumFractionDigits: 0 });
  /* charges : jusqu'à 2 décimales (21,25 kg) */
  const fr2 = new Intl.NumberFormat(LOC, { maximumFractionDigits: 2 });
  const fmtD = (d) =>
    new Date(d + 'T12:00:00').toLocaleDateString(LOC, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  const fmtS = (d) =>
    new Date(d + 'T12:00:00').toLocaleDateString(LOC, { day: 'numeric', month: 'short' });
  const fmtM = (d) => new Date(d).toLocaleDateString(LOC, { month: 'short', year: '2-digit' });
  /* Matériel entre parenthèses dans le nom Hevy (« Squat (Barbell) », « Squat (Barre) »…), traduit dans la langue de la page */
  const EQ = {
    /* en */ barbell: 'barbell',
    dumbbell: 'dumbbell',
    cable: 'cable',
    machine: 'machine',
    weighted: 'weighted',
    /* fr */ barre: 'barbell',
    haltère: 'dumbbell',
    haltères: 'dumbbell',
    poulie: 'cable',
    lesté: 'weighted',
    /* es / pt */ barra: 'barbell',
    mancuerna: 'dumbbell',
    polea: 'cable',
    máquina: 'machine',
    halter: 'dumbbell',
    polia: 'cable',
    /* de */ langhantel: 'barbell',
    kurzhantel: 'dumbbell',
    kabelzug: 'cable',
    kabel: 'cable',
    maschine: 'machine',
    /* it */ bilanciere: 'barbell',
    manubrio: 'dumbbell',
    manubri: 'dumbbell',
    cavo: 'cable',
    macchina: 'machine',
  };
  /* Matériel tel que Hevy le range (une poulie y est une « machine ») : utilisé si le nom n'en dit rien */
  const EQ_HEVY = {
    barbell: 'barbell',
    dumbbell: 'dumbbell',
    machine: 'machine',
    kettlebell: 'kettlebell',
    plate: 'plate',
    resistance_band: 'band',
    suspension: 'suspension',
  };
  function split(name) {
    const m = name.match(/^(.*?)\s*\((.*?)\)\s*$/);
    if (!m) {
      const k = EQ_HEVY[META[name] && META[name].eq];
      return { base: name.trim(), eq: k ? tr('eq.' + k) : '' };
    }
    const k = EQ[m[2].split(' ')[0].toLowerCase()];
    return { base: m[1], eq: k ? tr('eq.' + k) : m[2] };
  }
  /* Exercices de la liste : 8 séances ou plus, ou tous si ça en laisse moins de 5 */
  const MIN_SEANCES = 8;
  const ALL = Object.keys(EX).sort((a, b) => EX[b].length - EX[a].length);
  const names =
    ALL.filter((n) => EX[n].length >= MIN_SEANCES).length >= 5
      ? ALL.filter((n) => EX[n].length >= MIN_SEANCES)
      : ALL;
  /* Poids de corps connu le plus proche avant une date (sinon la première mesure) */
  function bwAt(d) {
    if (!BW.length) return null;
    let v = BW[0][1];
    for (const [bd, kg] of BW) if (bd <= d) v = kg;
    return v;
  }
  const el = (id) => document.getElementById(id);
  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);

  /* progression d'un exercice */
  function prog(name) {
    const R = EX[name];
    const key = R.some((r) => r.e != null) ? 'e' : 'w';
    const v = R.map((r) => r[key]).filter((x) => x != null);
    if (v.length < 6) return { pct: null, key, series: v };
    const a = avg(v.slice(0, 3)),
      b = avg(v.slice(-3));
    return { pct: (b / a - 1) * 100, key, series: v, a, b };
  }
  const PROG = {};
  names.forEach((n) => (PROG[n] = prog(n)));

  /* En-tête */
  (function () {
    const first = SESS[0].d,
      last = SESS[SESS.length - 1].d;
    el('period').textContent = fmtD(first) + ' → ' + fmtD(last);
    const ton = sum(SESS, (s) => s.v) / 1000,
      sets = sum(SESS, (s) => s.n);
    const hrs =
      sum(
        SESS.filter((s) => s.m > 15 && s.m < 240),
        (s) => s.m
      ) / 60;
    const weeks = (new Date(last) - new Date(first)) / 6048e5;
    const items = [
      [SESS.length, tr('stats.sessions')],
      [fr0.format(ton), BIG.l],
      [fr0.format(sets), tr('stats.sets')],
      [fr0.format(hrs), tr('stats.hours')],
      [fr.format(SESS.length / weeks), tr('stats.perWeek')],
    ];
    el('stats').innerHTML = items
      .map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`)
      .join('');
    el('nex').textContent = names.length;
  })();

  /* Calendrier */
  (function () {
    const svg = el('cal'),
      by = {};
    SESS.forEach((s) => (by[s.d] = (by[s.d] || 0) + s.v));
    const vals = Object.values(by).sort((a, b) => a - b);
    const q = (p) => vals[Math.floor((vals.length - 1) * p)];
    const th = [q(0.2), q(0.45), q(0.7), q(0.9)];
    const start = new Date(SESS[0].d + 'T12:00:00');
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    const end = new Date(SESS[SESS.length - 1].d + 'T12:00:00');
    end.setDate(end.getDate() + 14);
    const C = 13,
      G = 3,
      L = 28,
      T = 18;
    const weeks = Math.ceil((end - start) / 6048e5);
    svg.setAttribute('width', L + weeks * (C + G));
    svg.setAttribute('height', T + 7 * (C + G) + 4);
    const fills = [
      'var(--surface2)',
      'color-mix(in srgb,var(--accent) 30%,var(--surface2))',
      'color-mix(in srgb,var(--accent) 55%,var(--surface2))',
      'color-mix(in srgb,var(--accent) 80%,var(--surface2))',
      'var(--accent)',
    ];
    let out = '',
      lastMonth = -1;
    tr('cal.days')
      .split(',')
      .forEach((t, i) => {
        if (t) out += `<text x="0" y="${T + i * (C + G) + C - 2}">${t}</text>`;
      });
    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < 7; d++) {
        const dt = new Date(start);
        dt.setDate(start.getDate() + w * 7 + d);
        if (dt > new Date(SESS[SESS.length - 1].d + 'T23:00:00')) continue;
        const k =
          dt.getFullYear() +
          '-' +
          String(dt.getMonth() + 1).padStart(2, '0') +
          '-' +
          String(dt.getDate()).padStart(2, '0');
        const v = by[k];
        let lv = 0;
        if (v) {
          lv = 1 + th.filter((t) => v > t).length;
          if (lv > 4) lv = 4;
        }
        out += `<rect x="${L + w * (C + G)}" y="${T + d * (C + G)}" width="${C}" height="${C}" rx="3" fill="${fills[lv]}"${v ? ` data-d="${k}" class="day"` : ''}><title>${fmtD(k)} · ${v ? tr('cal.lifted', { v: fr0.format(v), u: UNIT }) : tr('cal.rest')}</title></rect>`;
      }
      const m0 = new Date(start);
      m0.setDate(start.getDate() + w * 7);
      if (m0.getMonth() !== lastMonth && m0 <= new Date(SESS[SESS.length - 1].d)) {
        lastMonth = m0.getMonth();
        out += `<text x="${L + w * (C + G)}" y="10">${m0.toLocaleDateString(LOC, { month: 'short' })}</text>`;
      }
    }
    svg.innerHTML = out;
  })();

  /* Liste */
  let cur = names[0];
  let metric = 'e',
    rangeDays = 0;

  function spark(name) {
    const k = PROG[name].key,
      v = EX[name].map((r) => r[k]).filter((x) => x != null);
    if (v.length < 2) return '';
    const mn = Math.min(...v),
      mx = Math.max(...v),
      W = 64,
      H = 24;
    const pts = v.map((y, i) => [
      (i / (v.length - 1)) * (W - 2) + 1,
      H - 2 - ((y - mn) / (mx - mn || 1)) * (H - 6),
    ]);
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" points="${pts.map((p) => p.map((x) => x.toFixed(1)).join(',')).join(' ')}"/><circle cx="${pts[pts.length - 1][0].toFixed(1)}" cy="${pts[pts.length - 1][1].toFixed(1)}" r="2.4" fill="var(--accent)"/></svg>`;
  }
  /* Statistiques servant aux tris */
  const REF = new Date(SESS[SESS.length - 1].d + 'T12:00:00');
  const STAT = {};
  names.forEach((n) => {
    const R = EX[n],
      es = R.map((r) => r.e).filter((x) => x != null),
      ws = R.map((r) => r.w);
    STAT[n] = {
      freq: R.length,
      prog: PROG[n].pct,
      best: es.length ? Math.max(...es) : Math.max(...ws),
      vol: sum(R, (r) => r.v),
      recent: R[R.length - 1].d,
      name: split(n).base.toLowerCase() + ' ' + split(n).eq,
    };
  });
  const DEFDIR = { freq: -1, prog: -1, best: -1, vol: -1, recent: -1, name: 1 };
  let sortKey = 'freq',
    sortDir = -1;
  function sortInfo(n, key) {
    const S = STAT[n];
    if (key === 'best') return `${fr0.format(S.best)} ${UNIT}`;
    if (key === 'vol') return `${fr.format(S.vol / 1000)} ${BIG.u}`;
    if (key === 'recent') {
      const j = Math.round((REF - new Date(S.recent + 'T12:00:00')) / 864e5);
      return j <= 0 ? tr('ago.today') : j === 1 ? tr('ago.yesterday') : tr('ago.days', { n: j });
    }
    return tr('list.nSessions', { n: S.freq });
  }
  function sortNames(arr, key, dir) {
    return arr.slice().sort((a, b) => {
      const x = STAT[a][key],
        y = STAT[b][key];
      if (x == null && y == null) return 0;
      if (x == null) return 1; /* valeurs absentes toujours en fin de liste */
      if (y == null) return -1;
      const c = typeof x === 'string' ? x.localeCompare(y, 'fr') : x - y;
      return c * dir || STAT[b].freq - STAT[a].freq;
    });
  }
  function renderList() {
    const f = el('q').value.trim().toLowerCase();
    const html = sortNames(
      names.filter((n) => n.toLowerCase().includes(f)),
      sortKey,
      sortDir
    )
      .map((n) => {
        const s = split(n),
          p = PROG[n].pct;
        const dl =
          p == null
            ? ''
            : `<span class="${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '+' : ''}${fr0.format(p)}%</span>`;
        return `<button class="item" data-n="${esc(n)}" aria-current="${n === cur}"><span class="nm"><b>${esc(s.base)}</b><small>${s.eq ? esc(s.eq) + ' · ' : ''}${sortInfo(n, sortKey)}</small></span>${spark(n)}<span class="dl">${dl}</span></button>`;
      })
      .join('');
    el('list').innerHTML =
      html || `<div class="note" style="padding:10px">${tr('list.empty')}</div>`;
  }
  function syncDir() {
    el('dir').textContent = sortDir < 0 ? '↓' : '↑';
  }
  el('sort').addEventListener('change', (e) => {
    sortKey = e.target.value;
    sortDir = DEFDIR[sortKey];
    syncDir();
    renderList();
    el('list').scrollTop = 0;
  });
  el('dir').addEventListener('click', () => {
    sortDir = -sortDir;
    syncDir();
    renderList();
    el('list').scrollTop = 0;
  });
  el('q').addEventListener('input', renderList);
  el('list').addEventListener('click', (e) => {
    const b = e.target.closest('.item');
    if (b) {
      select(b.dataset.n);
    }
  });

  /* Sélection */
  function select(n) {
    cur = n;
    if (metric === 'e' && !EX[n].some((r) => r.e != null)) setMetric('w');
    renderList();
    renderMain();
    if (window.matchMedia('(max-width:900px)').matches)
      el('exhead').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function setMetric(m) {
    metric = m;
    document
      .querySelectorAll('#metric button')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.m === m));
  }
  el('metric').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    setMetric(b.dataset.m);
    drawChart();
  });
  el('range').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    rangeDays = +b.dataset.r;
    document
      .querySelectorAll('#range button')
      .forEach((x) => x.setAttribute('aria-pressed', x === b));
    drawChart();
  });

  /* Force relative : niveau ÷ poids de corps (si Hevy connaît ton poids) */
  function rel(v, d) {
    const b = bwAt(d);
    return b ? `<br>${tr('kpi.relative', { v: fr.format(Math.round((v / b) * 100) / 100) })}` : '';
  }
  /* Charges cibles : charge pour n répétitions d'après le 1RM estimé (formule d'Epley inversée) */
  /* ---------- Verdicts de progression (js/progress.js) : affichage commun ---------- */
  const ICON = { up: '↑', same: '=', down: '↓', first: '•', ctx: '•', gap: '•', deload: '◦' };
  const signed = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + fr.format(Math.abs(x));
  /* Explication d'un verdict, ex. « +2,5 kg de charge » */
  function describe(v) {
    const x = v.x || {};
    return tr('why.' + v.why, {
      w: x.dw != null ? fr2.format(x.dw) + ' ' + UNIT : '',
      r: x.dr != null ? signed(x.dr) : '',
      p: x.dp != null ? signed(x.dp) : '',
      n: x.dn != null ? x.dn : x.n,
    });
  }
  /* Frise des derniers verdicts : ↑ ↑ = ↓ … (infobulle : date et explication) */
  function strip(verdicts, max) {
    return verdicts
      .slice(-(max || 12))
      .map(
        (v) =>
          `<span class="vd ${v.k}" title="${esc(fmtD(v.r.d) + ' · ' + describe(v))}">${ICON[v.k]}</span>`
      )
      .join('');
  }
  /* Étiquette d'état : progresse, stagne depuis n séances… */
  function statusHtml(st) {
    return `<span class="stt ${st.k}">${esc(tr('st.' + st.k, { n: st.n }))}</span>`;
  }
  /* Panneau « Progression séance après séance » de la fiche exercice */
  function renderProgress() {
    const V = PROGRESS.chain(EX[cur], { sameRange: true, gapDays: 35 });
    const last = V[V.length - 1];
    el('exStatus').innerHTML = statusHtml(PROGRESS.status(V));
    el('exStrip').innerHTML = strip(V, 24);
    el('exWhy').textContent =
      fmtD(last.r.d) +
      ' · ' +
      describe(last) +
      (last.ref ? ' · ' + tr('why.vs', { d: fmtD(last.ref.d) }) : '');
  }

  function renderTargets(orm) {
    const box = el('targets');
    box.hidden = !orm;
    if (!orm) return;
    const step = UNIT === 'lb' ? 1 : 0.5;
    const load = (n) => Math.round((n === 1 ? orm : orm / (1 + n / 30)) / step) * step;
    el('targetNote').textContent = tr('target.note', { v: fr.format(orm) + ' ' + UNIT });
    el('targetList').innerHTML = [1, 3, 5, 8, 10, 12]
      .map(
        (n) =>
          `<div class="tg"><span>${n === 1 ? '1RM' : tr('target.reps', { n })}</span><b>${fr.format(load(n))}<small>${UNIT}</small></b></div>`
      )
      .join('');
  }

  /* Panneau principal */
  function renderMain() {
    const R = EX[cur],
      s = split(cur),
      P = PROG[cur];
    el('exhead').innerHTML =
      `<h2>${esc(s.base)}</h2>${s.eq ? `<span class="tag">${esc(s.eq)}</span>` : ''}<span class="note">${tr('ex.range', { n: R.length, from: fmtD(R[0].d), to: fmtD(R[R.length - 1].d) })}</span>`;

    const hasE = R.some((r) => r.e != null);
    const best = R.filter((r) => r.e != null).reduce((a, b) => (!a || b.e > a.e ? b : a), null);
    const heavy = R.reduce((a, b) => (!a || b.w > a.w || (b.w === a.w && b.r > a.r) ? b : a), null);
    const tonnes = sum(R, (r) => r.v) / 1000,
      nsets = sum(R, (r) => r.n);
    const rp = R.map((r) => r.p).filter((x) => x != null);
    const unit = `<small>${UNIT}</small>`;
    const k = [];
    if (hasE && best)
      k.push(
        `<div class="kpi hl"><div class="eyebrow">${tr('kpi.best')}</div><div class="v">${fr.format(best.e)}${unit}</div><div class="s">${fr.format(best.w)} × ${best.r} · ${fmtD(best.d)}</div></div>`
      );
    if (P.pct != null) {
      const up = P.pct >= 0;
      k.push(
        `<div class="kpi"><div class="eyebrow">${tr('kpi.current')}</div><div class="v">${fr.format(P.b)}${unit}</div><div class="s"><span class="${up ? 'up' : 'down'}">${up ? '▲ +' : '▼ '}${fr.format(P.pct)}${PCT}</span> ${tr('kpi.vsStart', { v: fr.format(P.a) + ' ' + UNIT })}${rel(P.b, R[R.length - 1].d)}</div></div>`
      );
    }
    k.push(
      `<div class="kpi"><div class="eyebrow">${tr('kpi.heaviest')}</div><div class="v">${fr.format(heavy.w)}${unit}</div><div class="s">${tr('kpi.reps', { n: heavy.r })} · ${fmtD(heavy.d)}</div></div>`
    );
    k.push(
      `<div class="kpi"><div class="eyebrow">${tr('kpi.volume')}</div><div class="v">${fr.format(tonnes)}<small>${BIG.u}</small></div><div class="s">${tr('kpi.sets', { n: fr0.format(nsets) })}${rp.length ? ' · ' + tr('kpi.rpe', { v: fr.format(avg(rp)) }) : ''}</div></div>`
    );
    el('kpis').innerHTML = k.join('');
    renderTargets(hasE && P.b ? P.b : null);
    renderProgress();

    const eBtn = document.querySelector('#metric [data-m="e"]');
    eBtn.hidden = !hasE;
    const pBtn = document.querySelector('#metric [data-m="p"]');
    pBtn.hidden = rp.length < 5;
    if ((metric === 'e' && !hasE) || (metric === 'p' && rp.length < 5)) setMetric('w');

    el('hist').innerHTML = R.slice(-8)
      .reverse()
      .map((r) => {
        const mx = Math.max(...r.s.map((x) => x[0]));
        const topIdx = r.s.findIndex((x) => x[0] === mx);
        return `<div class="row"><div class="dt"><em>${fmtD(r.d)}</em>${esc(r.t)}</div><div class="chips">${r.s.map((x, i) => `<span class="chip${i === topIdx ? ' hi' : ''}">${fr2.format(x[0])} × ${x[1]}</span>`).join('')}</div><div class="rp">${r.p != null ? 'RPE ' + fr.format(r.p) : ''}</div></div>`;
      })
      .join('');
    drawChart();
  }

  /* Graphique */
  const LABELS = {
    e: [tr('metric.e'), UNIT],
    w: [tr('metric.w'), UNIT],
    v: [tr('metric.v'), UNIT],
    p: [tr('metric.pLong'), ''],
  };
  function niceTicks(mn, mx, n) {
    const span = mx - mn || 1,
      s0 = span / n,
      mag = Math.pow(10, Math.floor(Math.log10(s0))),
      nm = s0 / mag;
    const step = (nm < 1.5 ? 1 : nm < 3 ? 2 : nm < 7 ? 5 : 10) * mag;
    const a = Math.floor(mn / step) * step,
      b = Math.ceil(mx / step) * step,
      t = [];
    for (let x = a; x <= b + step / 2; x += step) t.push(+x.toFixed(6));
    return t;
  }
  let PTS = [];
  function drawChart() {
    const svg = el('chart'),
      tip = el('tip');
    tip.hidden = true;
    const box = svg.parentNode,
      W = Math.max(280, box.clientWidth),
      H = W < 520 ? 280 : 360;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('height', H);
    const R = EX[cur];
    let rows = R.filter((r) => r[metric] != null);
    if (rangeDays) {
      const last = new Date(R[R.length - 1].d);
      const cut = new Date(last);
      cut.setDate(cut.getDate() - rangeDays);
      rows = rows.filter((r) => new Date(r.d) >= cut);
    }
    PTS = rows.map((r) => ({ t: new Date(r.d + 'T12:00:00').getTime(), y: r[metric], r }));
    if (PTS.length < 2) {
      svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="var(--muted)" font-family="var(--f-data)" font-size="12">${tr('chart.few')}</text>`;
      el('chartnote').textContent = '';
      return;
    }
    const m = { l: 48, r: 18, t: 16, b: 30 };
    const ys = PTS.map((p) => p.y);
    let mn = Math.min(...ys),
      mx = Math.max(...ys);
    if (metric === 'v') mn = 0;
    else if (metric === 'p') {
      mn = Math.max(5, Math.floor(mn - 0.5));
      mx = Math.min(10, Math.ceil(mx + 0.2));
    } else {
      const pad = (mx - mn) * 0.12 || mx * 0.05;
      mn -= pad;
      mx += pad;
    }
    const ticks = niceTicks(mn, mx, 5);
    const y0 = ticks[0],
      y1 = ticks[ticks.length - 1];
    const t0 = PTS[0].t,
      t1 = PTS[PTS.length - 1].t;
    const X = (t) => m.l + ((t - t0) / (t1 - t0 || 1)) * (W - m.l - m.r);
    const Y = (v) => H - m.b - ((v - y0) / (y1 - y0 || 1)) * (H - m.t - m.b);
    PTS.forEach((p) => {
      p.x = X(p.t);
      p.py = Y(p.y);
    });
    let o = `<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs><g class="axis">`;
    ticks.forEach((v) => {
      o += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1" ${v === y0 ? '' : 'stroke-dasharray="2 4"'}/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end">${fr.format(v)}</text>`;
    });
    /* mois */
    const months = [];
    const dstart = new Date(t0);
    dstart.setDate(1);
    dstart.setHours(12);
    for (let d = new Date(dstart); d.getTime() <= t1; d.setMonth(d.getMonth() + 1))
      if (d.getTime() >= t0) months.push(d.getTime());
    const every = Math.max(1, Math.ceil(months.length / Math.floor((W - m.l - m.r) / 64)));
    months.forEach((t, i) => {
      if (i % every === 0)
        o += `<text x="${X(t)}" y="${H - 8}" text-anchor="middle">${fmtM(t)}</text>`;
    });
    o += `</g>`;
    /* aire + ligne */
    const line = PTS.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.py.toFixed(1)}`).join('');
    o += `<path d="${line}L${PTS[PTS.length - 1].x},${H - m.b}L${PTS[0].x},${H - m.b}Z" fill="url(#ag)"/>`;
    o += `<path d="${line}" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-opacity=".55" stroke-linejoin="round"/>`;
    /* tendance : moyenne glissante */
    const w = Math.min(5, Math.max(3, Math.floor(PTS.length / 8)));
    const ma = PTS.map((_, i) => {
      const a = PTS.slice(Math.max(0, i - w + 1), i + 1);
      return [PTS[i].x, Y(avg(a.map((q) => q.y)))];
    });
    o += `<path d="${ma.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')}" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/>`;
    /* points + records */
    let run = -Infinity,
      nPR = 0;
    PTS.forEach((p) => {
      p.pr = metric !== 'p' && p.y > run + 1e-9;
      if (p.pr) {
        run = p.y;
        if (metric !== 'p') nPR++;
      }
    });
    PTS.forEach((p) => {
      if (p.pr)
        o += `<circle cx="${p.x}" cy="${p.py}" r="6.5" fill="var(--surface)" stroke="var(--pr)" stroke-width="2.2"/>`;
      o += `<circle cx="${p.x}" cy="${p.py}" r="3" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>`;
    });
    const lp = PTS[PTS.length - 1];
    o += `<circle cx="${lp.x}" cy="${lp.py}" r="5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>`;
    o += `<g id="xh" hidden><line id="xl" y1="${m.t}" y2="${H - m.b}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><circle id="xc" r="6" fill="none" stroke="var(--ink)" stroke-width="2"/></g>`;
    o += `<rect id="ov" x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="transparent"/>`;
    svg.innerHTML = o;
    svg.setAttribute(
      'aria-label',
      tr('chart.aria', { metric: LABELS[metric][0], name: split(cur).base })
    );
    el('chartnote').innerHTML =
      (metric !== 'p' ? `<span class="pr-dot"></span>${tr('chart.records', { n: nPR })} · ` : '') +
      `${tr('chart.avg', { n: w })} · ${LABELS[metric][0]}${LABELS[metric][1] ? tr('chart.in', { u: LABELS[metric][1] }) : ''}`;

    const ov = svg.querySelector('#ov'),
      xh = svg.querySelector('#xh'),
      xl = svg.querySelector('#xl'),
      xc = svg.querySelector('#xc');
    function move(ev) {
      const rect = svg.getBoundingClientRect(),
        sx = (ev.clientX - rect.left) * (W / rect.width);
      let best = 0,
        bd = 1e9;
      PTS.forEach((p, i) => {
        const d = Math.abs(p.x - sx);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      const p = PTS[best],
        r = p.r;
      xh.removeAttribute('hidden');
      xl.setAttribute('x1', p.x);
      xl.setAttribute('x2', p.x);
      xc.setAttribute('cx', p.x);
      xc.setAttribute('cy', p.py);
      const val = metric === 'p' ? fr.format(p.y) : fr.format(p.y) + ' ' + UNIT;
      tip.innerHTML = `<span class="d">${fmtD(r.d)} · ${esc(r.t)}</span><b>${val}</b>${p.pr ? `<span class="pr">${tr('tip.record')}</span><br>` : ''}${tr('tip.heavy', { w: fr.format(r.w), r: r.r })}<br>${tr('tip.sets', { n: r.n })} · ${fr0.format(r.v)} ${UNIT}${r.p != null ? ' · RPE ' + fr.format(r.p) : ''}`;
      tip.hidden = false;
      const tw = tip.offsetWidth,
        bw = box.clientWidth,
        px = p.x * (rect.width / W);
      let left = px + 14;
      if (left + tw > bw) left = px - tw - 14;
      if (left < 0) left = 0;
      tip.style.left = left + 'px';
      tip.style.top = Math.max(0, p.py * (rect.height / H) - tip.offsetHeight - 12) + 'px';
    }
    ov.addEventListener('pointermove', move);
    ov.addEventListener('pointerdown', move);
    ov.addEventListener('pointerleave', () => {
      xh.setAttribute('hidden', '');
      tip.hidden = true;
    });
  }
  new ResizeObserver(() => {
    if (EX[cur]) drawChart();
  }).observe(el('chart').parentNode);

  /* Classement */
  (function () {
    const base = names.filter((n) => EX[n].length >= 12 && PROG[n].pct != null);
    const mx = Math.max(...base.map((n) => Math.abs(PROG[n].pct)), 1);
    let rk = 'desc';
    function draw() {
      let arr = base.slice();
      if (rk === 'desc') arr.sort((a, b) => PROG[b].pct - PROG[a].pct);
      else if (rk === 'asc') arr.sort((a, b) => PROG[a].pct - PROG[b].pct);
      else if (rk === 'freq') arr.sort((a, b) => EX[b].length - EX[a].length);
      else arr.sort((a, b) => STAT[a].name.localeCompare(STAT[b].name, 'fr'));
      el('rank').innerHTML = arr
        .map((n) => {
          const p = PROG[n].pct,
            s = split(n);
          return `<button class="rk" data-n="${esc(n)}"><span class="nm">${esc(s.base)}${s.eq ? ' · ' + esc(s.eq) : ''}</span><span class="bar"><i style="width:${Math.max(3, (Math.abs(p) / mx) * 100)}%;${p < 0 ? 'background:var(--bad)' : ''}"></i></span><span class="pc ${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '+' : ''}${fr0.format(p)}%</span></button>`;
        })
        .join('');
    }
    draw();
    el('rsort').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      rk = b.dataset.k;
      document
        .querySelectorAll('#rsort button')
        .forEach((x) => x.setAttribute('aria-pressed', x === b));
      draw();
    });
    el('rank').addEventListener('click', (e) => {
      const b = e.target.closest('.rk');
      if (b) {
        select(b.dataset.n);
        el('exhead').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  })();

  /* Synchronisation Hevy */
  (function () {
    const btn = el('syncBtn'),
      msg = el('syncMsg'),
      dlg = el('keyDlg'),
      input = el('keyIn');
    const say = (t, err) => {
      msg.textContent = t;
      msg.classList.toggle('err', !!err);
    };
    if (CACHED) {
      const at = new Date(CACHED.at);
      say(
        tr('sync.synced', {
          date: at.toLocaleDateString(LOC, { day: 'numeric', month: 'short' }),
          time: at.toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit' }),
        }) + (HEVY.remembered() ? '' : tr('sync.tabOnly'))
      );
    } else say(tr('sync.demo'));
    /* langue */
    const langSel = el('lang');
    Object.entries(I18N.names).forEach(([code, label]) => {
      const o = document.createElement('option');
      o.value = code;
      o.lang = code;
      o.textContent = label;
      o.selected = code === I18N.lang;
      langSel.append(o);
    });
    langSel.addEventListener('change', () => {
      I18N.setLang(langSel.value);
      location.reload();
    });
    /* unité */
    document.querySelectorAll('#unit button').forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.u === UNIT);
      b.addEventListener('click', () => {
        if (b.dataset.u !== UNIT) {
          HEVY.setUnit(b.dataset.u);
          location.reload();
        }
      });
    });
    function askKey() {
      input.value = '';
      input.placeholder = HEVY.getKey()
        ? tr('key.placeholderSaved')
        : 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
      el('keyRemember').checked = HEVY.remembered();
      el('keyForget').hidden = !HEVY.getKey() && !CACHED;
      dlg.showModal();
      input.focus();
    }
    async function run() {
      if (!HEVY.getKey()) {
        askKey();
        return;
      }
      btn.disabled = true;
      btn.classList.add('busy');
      say(tr('sync.connecting'));
      try {
        const data = await HEVY.sync((n, total) => say(tr('sync.reading', { n, total })));
        say(tr('sync.done', { n: data.sess.length }));
        location.reload();
      } catch (e) {
        btn.disabled = false;
        btn.classList.remove('busy');
        /* js/hevy.js signale ses erreurs par un code, traduit ici */
        const text = e.code
          ? tr('err.' + e.code, e.vars)
          : e instanceof TypeError
            ? tr('err.network')
            : e.message;
        if (e.auth) {
          say(text + tr('sync.checkKey'), true);
          askKey();
        } else say(text, true);
      }
    }
    btn.addEventListener('click', run);
    el('keyBtn').addEventListener('click', askKey);
    el('keyCancel').addEventListener('click', () => dlg.close());
    el('keyForget').addEventListener('click', () => {
      HEVY.forget();
      dlg.close();
      location.reload();
    });
    el('keyForm').addEventListener('submit', () => {
      const k = input.value.trim();
      if (k) {
        HEVY.setKey(k, el('keyRemember').checked);
        setTimeout(run);
      }
    });
  })();

  renderList();
  renderMain();

  /* Contexte partagé avec js/insights.js (tendances, muscles, records) et js/share.js (bilan, CSV) */
  window.CARNET = {
    D,
    EX,
    SESS,
    META,
    BW,
    ALL,
    names,
    PROG,
    UNIT,
    BIG,
    PCT,
    IS_DEMO,
    LOC,
    tr,
    fr,
    fr0,
    fr2,
    fmtD,
    fmtS,
    esc,
    split,
    el,
    sum,
    avg,
    bwAt,
    describe,
    strip,
    statusHtml,
    ICON,
    open: (n) => {
      select(n);
      el('exhead').scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  };

  /* Appli installable et utilisable hors ligne (fichier sw.js), seulement en ligne (pas en file://) */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(() => {});
})();
