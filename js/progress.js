/* Hevy2Booklog : moteur de progression.
   Compare une séance d'un exercice à la précédente « comparable » et dit si ça progresse,
   selon la méthode choisie. Utilisé par l'onglet Routines (comparaison dans la même routine)
   et par l'onglet Exercices (comparaison avec la dernière séance à une fourchette de reps proche).

   Verdicts d'une séance :
     up     progrès          same   pareil          down   recul
     first  première séance de référence           ctx    nouvelle fourchette de reps (référence)
     gap    reprise après une pause (référence)     deload séance allégée (ignorée)

   Méthodes : ce qui compte comme un progrès
     load    surcharge progressive : seulement une hausse de charge
     double  double progression : charge, ou répétitions à la même charge
     rpe     autorégulation : charge, répétitions, ou même travail avec un RPE plus bas
     auto    tout ce qui précède, plus une série de plus au même effort */
window.PROGRESS = (function () {
  const K_METHOD = 'carnet.method',
    K_N = 'carnet.stallN';
  const METHODS = ['auto', 'load', 'double', 'rpe'];
  const DAY = 864e5,
    EPS = 1e-6;
  const pref = (k, def, ok) => {
    try {
      const v = localStorage.getItem(k);
      return v != null && ok(v) ? v : def;
    } catch (e) {
      return def;
    }
  };
  const save = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  };
  const method = pref(K_METHOD, 'auto', (v) => METHODS.includes(v));
  const N = +pref(K_N, '3', (v) => ['2', '3', '4', '5'].includes(v));

  /* Ce qu'on retient d'une séance d'un exercice */
  function stats(r) {
    const W = r.w,
      atW = r.s.filter((z) => Math.abs(z[0] - W) < EPS);
    const rp = atW.map((z) => z[2]).filter((v) => v != null);
    return {
      W,
      repsW: atW.reduce((a, z) => a + z[1], 0) /* répétitions totales à la charge de travail */,
      maxRW: Math.max(...atW.map((z) => z[1])) /* meilleure série à cette charge */,
      setsW: atW.length,
      rpeW: rp.length ? rp.reduce((a, b) => a + b, 0) / rp.length : null,
      e: r.e,
      v: r.v,
      n: r.n,
    };
  }

  /* Séances allégées voulues : au moins 3 exercices, dont la moitié ou plus ont baissé
     de charge d'au moins 8 % par rapport à leur séance précédente. Un exercice seul qui baisse
     n'en fait pas une : c'est alors un vrai recul. */
  let DELOAD = new Set();
  function init(EX, SESS) {
    const drop = {},
      cnt = {};
    Object.values(EX).forEach((rows) =>
      rows.forEach((r, k) => {
        if (r.i == null) return;
        cnt[r.i] = (cnt[r.i] || 0) + 1;
        if (k && r.w <= rows[k - 1].w * 0.92) drop[r.i] = (drop[r.i] || 0) + 1;
      })
    );
    DELOAD = new Set(
      Object.keys(cnt)
        .filter((i) => cnt[i] >= 3 && (drop[i] || 0) * 2 >= cnt[i])
        .map(Number)
    );
  }

  /* Verdict de b par rapport à a (deux séances du même exercice) */
  function compare(ra, rb, m) {
    const a = stats(ra),
      b = stats(rb);
    const out = (k, why, x) => ({ k, why, x: x || {} });
    /* séance allégée : toute la séance est plus légère, ou charge -10 % et volume -25 % */
    if ((DELOAD.has(rb.i) && b.W < a.W - EPS) || (b.W <= a.W * 0.9 && b.v <= a.v * 0.75))
      return out('deload', 'deload');
    if (b.W > a.W + EPS) {
      const dw = b.W - a.W;
      if (a.e == null || b.e == null || b.e >= a.e * 0.95) return out('up', 'load', { dw });
      return out('same', 'heavierFewer', { dw });
    }
    if (b.W < a.W - EPS) {
      const dw = a.W - b.W;
      if (m !== 'load' && a.e != null && b.e != null && b.e > a.e * 1.02)
        return out('up', 'lighterMore', { dw });
      return out('down', 'lighter', { dw });
    }
    /* même charge de travail */
    const dr = b.repsW - a.repsW;
    const moreReps = b.maxRW > a.maxRW || (dr > 0 && b.setsW >= a.setsW);
    const lessReps = dr < 0 && b.maxRW <= a.maxRW;
    if (moreReps)
      return m === 'load' ? out('same', 'repsIgnored', { dr }) : out('up', 'reps', { dr });
    if (lessReps) return out('down', 'reps', { dr });
    if (a.rpeW != null && b.rpeW != null) {
      const dp = Math.round((b.rpeW - a.rpeW) * 10) / 10;
      if (dp <= -0.5)
        return m === 'auto' || m === 'rpe'
          ? out('up', 'rpe', { dp })
          : out('same', 'rpeIgnored', { dp });
      if (dp >= 1) return out('same', 'harder', { dp });
    }
    if (b.n > a.n && m === 'auto') return out('up', 'sets', { dn: b.n - a.n });
    return out('same', 'same');
  }

  /* Verdicts d'une suite de séances d'un exercice (ordre chronologique).
     opts.sameRange : ne comparer qu'à une séance de fourchette de reps proche (±3 reps)
     opts.gapDays : au-delà, la séance sert de nouvelle référence */
  function chain(rows, opts) {
    opts = opts || {};
    const gapDays = opts.gapDays || 28;
    const refs = [],
      res = [];
    let prevDate = null;
    rows.forEach((r) => {
      const t = new Date(r.d + 'T12:00:00');
      let v;
      if (!refs.length) v = { k: 'first', why: 'first', x: {} };
      else if (prevDate && (t - prevDate) / DAY > gapDays) {
        v = { k: 'gap', why: 'gap', x: { n: Math.round((t - prevDate) / DAY) } };
        refs.length = 0;
      } else {
        const st = stats(r);
        const ref = opts.sameRange
          ? [...refs].reverse().find((q) => Math.abs(stats(q).maxRW - st.maxRW) <= 3)
          : refs[refs.length - 1];
        v = ref ? compare(ref, r, method) : { k: 'ctx', why: 'ctx', x: {} };
        if (ref) v.ref = ref;
      }
      if (v.k !== 'deload') refs.push(r);
      res.push({ r, ...v });
      prevDate = t;
    });
    return res;
  }

  /* État d'un exercice d'après ses verdicts : nombre de séances comparables d'affilée sans progrès */
  const COUNTED = ['up', 'same', 'down'];
  function status(verdicts) {
    const c = verdicts.filter((v) => COUNTED.includes(v.k));
    if (c.length < 2) return { k: 'new', n: 0 };
    let k = 0,
      downs = 0;
    for (let i = c.length - 1; i >= 0 && c[i].k !== 'up'; i--) {
      k++;
      if (c[i].k === 'down') downs++;
    }
    if (k >= N) return { k: downs * 2 >= k ? 'regress' : 'stall', n: k };
    if (c[c.length - 1].k === 'down') return { k: 'dip', n: k };
    return { k: k === 0 ? 'progress' : 'ok', n: k };
  }

  /* Taux de séances en progrès parmi les verdicts comptés */
  function rate(verdicts) {
    const c = verdicts.filter((v) => COUNTED.includes(v.k));
    return c.length ? c.filter((v) => v.k === 'up').length / c.length : null;
  }

  return {
    METHODS,
    init,
    method,
    N,
    stats,
    compare,
    chain,
    status,
    rate,
    setMethod: (m) => save(K_METHOD, m),
    setN: (n) => save(K_N, String(n)),
  };
})();
