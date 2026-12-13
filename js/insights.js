/* Hevy2Booklog : vues d'ensemble.
   Utilise le contexte préparé par js/app.js (window.CARNET).
     1. Volume par semaine et comparaison des 4 dernières semaines avec les 4 précédentes
     2. Séries par groupe musculaire et par semaine
     3. Records récents
     4. Exercices qui stagnent */
window.INSIGHTS = (function () {
  const C = window.CARNET;
  const { EX, SESS, META, ALL, names, UNIT, BIG, PCT, tr, fr, fr0, fmtD, esc, split, el, sum } = C;
  const DAY = 864e5;
  const dt = (d) => new Date(d + 'T12:00:00');
  const REF = dt(SESS[SESS.length - 1].d); /* dernière séance */
  const monday = (d) => {
    const x = new Date(d);
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    x.setHours(12, 0, 0, 0);
    return x;
  };
  const pct = (a, b) => (b ? ((a - b) / b) * 100 : null);

  /* ---------- Records : 1RM estimé et charge max, après 3 séances de référence ---------- */
  const RECORDS = [];
  names.forEach((n) => {
    let bestE = -Infinity,
      bestW = -Infinity;
    EX[n].forEach((r, i) => {
      const base = i < 3;
      if (r.e != null && r.e > bestE + 1e-9) {
        if (!base && bestE > 0) RECORDS.push({ d: r.d, n, k: 'e', v: r.e, prev: bestE, r });
        bestE = r.e;
      }
      if (r.w > bestW + 1e-9) {
        if (!base && bestW > 0) RECORDS.push({ d: r.d, n, k: 'w', v: r.w, prev: bestW, r });
        bestW = r.w;
      }
    });
  });
  RECORDS.sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : a.k === 'e' ? -1 : 1));

  /* ---------- 1. Volume par semaine ---------- */
  function renderTrend() {
    const WEEKS = 26,
      last = monday(REF),
      vol = new Array(WEEKS).fill(0),
      cnt = new Array(WEEKS).fill(0);
    SESS.forEach((s) => {
      const i = WEEKS - 1 - Math.round((last - monday(dt(s.d))) / (7 * DAY));
      if (i >= 0 && i < WEEKS) {
        vol[i] += s.v;
        cnt[i]++;
      }
    });
    const mx = Math.max(...vol, 1);
    el('weeks').innerHTML = vol
      .map((v, i) => {
        const start = new Date(last);
        start.setDate(start.getDate() - (WEEKS - 1 - i) * 7);
        const label = `${tr('trend.week', { d: fmtD(start.toISOString().slice(0, 10)) })} · ${fr0.format(v)} ${UNIT} · ${tr('list.nSessions', { n: cnt[i] })}`;
        return `<div class="wk${i === WEEKS - 1 ? ' now' : ''}" title="${esc(label)}"><i style="height:${Math.max(v ? 3 : 0, (v / mx) * 100)}%"></i></div>`;
      })
      .join('');
    const first = new Date(last);
    first.setDate(first.getDate() - (WEEKS - 1) * 7);
    el('weeksAxis').innerHTML =
      `<span>${fmtD(first.toISOString().slice(0, 10))}</span><span>${fmtD(last.toISOString().slice(0, 10))}</span>`;

    /* 28 derniers jours vs les 28 précédents */
    const win = (from, to) => SESS.filter((s) => dt(s.d) > from && dt(s.d) <= to);
    const a = win(new Date(REF - 28 * DAY), REF),
      b = win(new Date(REF - 56 * DAY), new Date(REF - 28 * DAY));
    const items = [
      [a.length, b.length, tr('stats.sessions'), (x) => fr0.format(x)],
      [sum(a, (s) => s.n), sum(b, (s) => s.n), tr('stats.sets'), (x) => fr0.format(x)],
      [sum(a, (s) => s.v) / 1000, sum(b, (s) => s.v) / 1000, BIG.l, (x) => fr.format(x)],
    ];
    el('compare').innerHTML = items
      .map(([x, y, label, f]) => {
        const p = pct(x, y);
        const d =
          p == null
            ? ''
            : `<span class="${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '+' : ''}${fr0.format(p)}${PCT}</span>`;
        return `<div class="cmp"><b>${f(x)}</b><span>${esc(label)}</span>${d}<small>${f(y)}</small></div>`;
      })
      .join('');
  }

  /* ---------- 2. Séries par muscle et par semaine (moyenne sur 4 semaines) ---------- */
  const MAIN = [
    'chest',
    'shoulders',
    'lats',
    'upper_back',
    'biceps',
    'triceps',
    'quadriceps',
    'hamstrings',
    'glutes',
    'calves',
    'abdominals',
  ];
  function renderMuscles() {
    const box = el('muscles');
    if (!Object.keys(META).length) {
      box.innerHTML = `<div class="note">${tr('muscle.resync')}</div>`;
      return;
    }
    const from = new Date(REF - 28 * DAY);
    const sets = {};
    ALL.forEach((n) => {
      const M = META[n];
      if (!M || !M.m || M.m === 'cardio' || M.m === 'full_body' || M.m === 'other') return;
      EX[n].forEach((r) => {
        if (dt(r.d) <= from) return;
        sets[M.m] = (sets[M.m] || 0) + r.n;
        (M.m2 || []).forEach((m) => (sets[m] = (sets[m] || 0) + r.n / 2));
      });
    });
    MAIN.forEach((m) => (sets[m] = sets[m] || 0));
    const rows = Object.entries(sets)
      .map(([m, v]) => [m, v / 4])
      .filter(([m, v]) => v > 0 || MAIN.includes(m))
      .sort((a, b) => b[1] - a[1]);
    if (!rows.some(([, v]) => v > 0)) {
      box.innerHTML = `<div class="note">${tr('muscle.none')}</div>`;
      return;
    }
    const top = Math.max(24, ...rows.map(([, v]) => v));
    const zone = `left:${(10 / top) * 100}%;width:${(10 / top) * 100}%`;
    box.innerHTML = rows
      .map(([m, v]) => {
        const cls = v < 10 ? 'low' : v > 20 ? 'high' : 'ok';
        return `<div class="mu ${cls}"><span class="nm">${esc(tr('mg.' + m))}</span><span class="track"><em style="${zone}"></em><i style="width:${(v / top) * 100}%"></i></span><b>${fr.format(Math.round(v * 2) / 2)}</b></div>`;
      })
      .join('');
  }

  /* ---------- 3. Records récents ---------- */
  function renderRecords() {
    const seen = new Set(),
      list = [];
    for (const R of RECORDS) {
      const key = R.n + R.d;
      if (seen.has(key))
        continue; /* un seul record par exercice et par séance (1RM estimé en priorité) */
      seen.add(key);
      list.push(R);
      if (list.length >= 8) break;
    }
    el('records').innerHTML = list.length
      ? list
          .map((R) => {
            const s = split(R.n);
            const gain = R.v - R.prev;
            return `<button class="rec" type="button" data-n="${esc(R.n)}"><span class="dt">${fmtD(R.d)}</span><span class="nm"><b>${esc(s.base)}</b><small>${esc(tr(R.k === 'e' ? 'metric.e' : 'metric.w'))}</small></span><span class="val">${fr.format(R.v)} ${UNIT}<small>+${fr.format(gain)} · ${tr('pr.prev', { v: fr.format(R.prev) })}</small></span></button>`;
          })
          .join('')
      : `<div class="note">${tr('pr.none')}</div>`;
  }

  /* ---------- 4. À surveiller : exercices encore pratiqués qui ne progressent plus
     depuis N séances comparables, selon la méthode choisie (js/progress.js) ---------- */
  function renderStalls() {
    el('stallNote').textContent = tr('stall.note', { n: PROGRESS.N });
    const out = [];
    names.forEach((n) => {
      const R = EX[n];
      if ((REF - dt(R[R.length - 1].d)) / DAY > 21) return; /* plus pratiqué récemment */
      const V = PROGRESS.chain(R, { sameRange: true, gapDays: 35 });
      const st = PROGRESS.status(V);
      if (st.k === 'stall' || st.k === 'regress') out.push({ n, V, st });
    });
    out.sort((a, b) => (a.st.k === b.st.k ? b.st.n - a.st.n : a.st.k === 'regress' ? -1 : 1));
    el('stalls').innerHTML = out.length
      ? out
          .map(({ n, V, st }) => {
            const s = split(n),
              last = V[V.length - 1];
            return `<button class="st" type="button" data-n="${esc(n)}"><b>${esc(s.base)}</b>${C.statusHtml(st)}<span class="strip">${C.strip(V, 10)}</span><small>${s.eq ? esc(s.eq) + ' · ' : ''}${esc(fmtD(last.r.d) + ' · ' + last.r.t + ' · ' + C.describe(last))}</small></button>`;
          })
          .join('')
      : `<div class="note">${tr('stall.none')}</div>`;
  }

  renderTrend();
  renderMuscles();
  renderRecords();
  renderStalls();
  ['records', 'stalls'].forEach((id) =>
    el(id).addEventListener('click', (e) => {
      const b = e.target.closest('[data-n]');
      if (b) C.open(b.dataset.n);
    })
  );

  /* Pour js/share.js */
  return { RECORDS, monday, dt };
})();
