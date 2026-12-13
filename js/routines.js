/* Hevy2Booklog : onglet « Routines et séances ».
   Programmes (dossiers Hevy) → routines → séances. Chaque séance est comparée à la séance
   précédente de la même routine, exercice par exercice, avec la méthode choisie (js/progress.js). */
window.ROUTINES = (function () {
  const C = window.CARNET;
  const { D, EX, SESS, UNIT, PCT, tr, fr, fr0, fr2, fmtD, esc, split, el, avg } = C;
  const P = window.PROGRESS;
  const ROUT = D.routines || {};
  const ok = SESS.length && SESS[0].rk && SESS[0].x && Object.keys(ROUT).length;

  /* séances (index dans SESS) de chaque routine, dans l'ordre chronologique */
  const BY = {};
  if (ok) SESS.forEach((s, i) => (BY[s.rk] = BY[s.rk] || []).push(i));

  /* verdicts d'un exercice à l'intérieur d'une routine */
  const cache = {};
  function verdicts(rk, n) {
    const key = rk + '|' + n;
    if (!cache[key]) cache[key] = P.chain(EX[n].filter((r) => SESS[r.i].rk === rk));
    return cache[key];
  }
  /* verdict de chaque exercice d'une séance */
  function sessionVerdicts(i) {
    const S = SESS[i];
    return S.x
      .filter((n) => EX[n])
      .map((n) => {
        const V = verdicts(S.rk, n);
        const at = V.findIndex((v) => v.r.i === i);
        return { n, V: V.slice(0, at + 1), v: V[at] };
      })
      .filter((x) => x.v);
  }
  /* taux de progrès d'une routine sur ses 8 dernières séances */
  function routineRate(rk) {
    const all = [];
    BY[rk].slice(-8).forEach((i) => sessionVerdicts(i).forEach((x) => all.push(x.v)));
    return P.rate(all);
  }
  const pctTxt = (p) => (p == null ? '—' : fr0.format(p * 100) + PCT);

  let curRk = null,
    curI = null;

  /* ---------- Liste : programmes puis routines, les plus récents d'abord ---------- */
  function renderList() {
    const groups = {};
    Object.keys(BY).forEach((rk) => {
      const g = ROUT[rk].prog || '';
      (groups[g] = groups[g] || []).push(rk);
    });
    const lastOf = (rk) => BY[rk][BY[rk].length - 1];
    const order = Object.keys(groups).sort(
      (a, b) => Math.max(...groups[b].map(lastOf)) - Math.max(...groups[a].map(lastOf))
    );
    el('rtList').innerHTML = order
      .map((g) => {
        const items = groups[g]
          .sort((a, b) => lastOf(b) - lastOf(a))
          .map((rk) => {
            const rate = routineRate(rk);
            const cls = rate == null ? '' : rate >= 0.5 ? 'up' : rate >= 0.3 ? '' : 'down';
            return `<button class="item" data-rk="${esc(rk)}" aria-current="${rk === curRk}"><span class="nm"><b>${esc(ROUT[rk].name)}</b><small>${esc(tr('rt.count', { n: BY[rk].length, d: fmtD(SESS[lastOf(rk)].d) }))}</small></span><span class="dl"><span class="${cls}" title="${esc(tr('rt.rateTip'))}">${pctTxt(rate)}</span></span></button>`;
          })
          .join('');
        return `<div class="grp">${esc(g || tr('rt.noProg'))}</div>${items}`;
      })
      .join('');
  }

  /* ---------- Routine choisie : en-tête et choix de la séance ---------- */
  function renderRoutine() {
    const ids = BY[curRk],
      R = ROUT[curRk];
    el('rtHead').innerHTML =
      `<h2>${esc(R.name)}</h2>${R.prog ? `<span class="tag">${esc(R.prog)}</span>` : ''}<span class="note">${esc(tr('ex.range', { n: ids.length, from: fmtD(SESS[ids[0]].d), to: fmtD(SESS[ids[ids.length - 1]].d) }))}</span>`;
    el('rtRate').textContent = tr('rt.rate', { p: pctTxt(routineRate(curRk)) });
    el('rtPick').innerHTML = ids
      .slice()
      .reverse()
      .map((i) => {
        const V = sessionVerdicts(i).map((x) => x.v);
        const c = V.filter((v) => ['up', 'same', 'down'].includes(v.k));
        const up = c.filter((v) => v.k === 'up').length;
        return `<button type="button" class="sp" data-i="${i}" aria-pressed="${i === curI}"><b>${fmtD(SESS[i].d)}</b><small>${c.length ? `${up}/${c.length} ↑` : '•'}</small></button>`;
      })
      .join('');
  }

  /* ---------- Séance choisie : chiffres, comparaison, exercices ---------- */
  function renderSession() {
    const S = SESS[curI],
      ids = BY[curRk],
      pos = ids.indexOf(curI),
      prev = pos > 0 ? SESS[ids[pos - 1]] : null;
    const rpeOf = (s) =>
      avg(
        s.x
          .filter((n) => EX[n])
          .map((n) => EX[n].find((r) => r.i === SESS.indexOf(s)))
          .filter((r) => r && r.p != null)
          .map((r) => r.p)
      );
    const kp = (label, val, unit, cur, old, fmt) => {
      let d = '';
      if (old != null && cur != null && old !== 0) {
        const p = ((cur - old) / old) * 100;
        d = `<span class="${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '+' : ''}${fr0.format(p)}${PCT}</span> ${esc(tr('rt.vsPrev'))}`;
      }
      return `<div class="kpi"><div class="eyebrow">${esc(label)}</div><div class="v">${val}${unit ? `<small>${unit}</small>` : ''}</div><div class="s">${d || '&nbsp;'}</div></div>`;
    };
    const rpe = rpeOf(S),
      rpeP = prev ? rpeOf(prev) : null;
    const dens = S.m ? S.v / S.m : null,
      densP = prev && prev.m ? prev.v / prev.m : null;
    el('rtKpis').innerHTML = [
      kp(tr('rt.duration'), S.m ? fr0.format(S.m) : '—', S.m ? 'min' : '', S.m, prev && prev.m),
      kp(tr('metric.v'), fr0.format(S.v), UNIT, S.v, prev && prev.v),
      kp(tr('rt.sets'), fr0.format(S.n), '', S.n, prev && prev.n),
      kp(tr('rt.density'), dens ? fr.format(dens) : '—', dens ? UNIT + '/min' : '', dens, densP),
      rpe != null ? kp(tr('metric.pLong'), fr.format(rpe), '', rpe, rpeP) : '',
    ].join('');

    const X = sessionVerdicts(curI);
    const c = X.filter((x) => ['up', 'same', 'down'].includes(x.v.k));
    el('rtScore').textContent =
      prev && !c.length
        ? tr('rt.deloadSession')
        : prev
          ? tr('rt.score', {
              up: c.filter((x) => x.v.k === 'up').length,
              n: c.length,
              down: c.filter((x) => x.v.k === 'down').length,
              d: fmtD(prev.d),
            })
          : tr('rt.firstSession');
    el('rtEx').innerHTML = X.map(({ n, V, v }) => {
      const s = split(n),
        r = v.r;
      const mx = Math.max(...r.s.map((z) => z[0]));
      const same = r.s.every(
        (z) => z[0] === mx
      ); /* toutes à la même charge : pas de mise en avant */
      const sets = r.s
        .map(
          (z) =>
            `<span class="chip${z[0] === mx && !same ? ' hi' : ''}">${fr2.format(z[0])} × ${z[1]}${z[2] != null ? `<i>@${fr.format(z[2])}</i>` : ''}</span>`
        )
        .join('');
      return `<div class="rx"><button type="button" class="rx-nm" data-n="${esc(n)}" title="${esc(tr('rt.open'))}"><b>${esc(s.base)}</b><small>${s.eq ? esc(s.eq) : ''}</small></button><div class="chips">${sets}</div><div class="rx-v"><span class="vd ${v.k}">${C.ICON[v.k]}</span><span>${esc(C.describe(v))}</span></div><div class="rx-h"><span class="strip" title="${esc(tr('rt.history'))}">${C.strip(V, 8)}</span>${C.statusHtml(P.status(V))}</div></div>`;
    }).join('');
    el('rtLegend').textContent = tr('m.help.' + P.method);
  }

  function show(rk, i) {
    curRk = rk;
    curI = i != null ? i : BY[rk][BY[rk].length - 1];
    renderList();
    renderRoutine();
    renderSession();
  }

  if (!ok) {
    el('rtList').innerHTML = `<div class="note" style="padding:10px">${tr('rt.resync')}</div>`;
    return { openSession: () => {} };
  }
  show(SESS[SESS.length - 1].rk);

  el('rtList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rk]');
    if (b) show(b.dataset.rk);
  });
  el('rtPick').addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    curI = +b.dataset.i;
    renderRoutine();
    renderSession();
  });
  el('rtEx').addEventListener('click', (e) => {
    const b = e.target.closest('[data-n]');
    if (b) C.open(b.dataset.n);
  });

  /* ouvre la séance d'un jour (clic sur le calendrier) */
  function openSession(i) {
    show(SESS[i].rk, i);
  }
  return { openSession };
})();
