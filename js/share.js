/* Hevy2Booklog : bilan à partager en image et export CSV.
   Tout est fabriqué dans le navigateur (canvas, Blob) : rien n'est envoyé nulle part. */
(function () {
  const C = window.CARNET,
    I = window.INSIGHTS;
  const { EX, SESS, ALL, UNIT, BIG, IS_DEMO, tr, fr, fr0, split, el, sum } = C;
  const DAY = 864e5;

  /* ---------- Période du bilan : l'année de la dernière séance si elle en compte au moins 8,
     sinon les 12 derniers mois ---------- */
  function period() {
    const last = SESS[SESS.length - 1].d,
      y = last.slice(0, 4);
    const inYear = SESS.filter((s) => s.d.slice(0, 4) === y).length;
    if (inYear >= 8) return { from: y + '-01-01', to: last, title: tr('img.year', { y }) };
    const f = new Date(I.dt(last) - 365 * DAY).toISOString().slice(0, 10);
    return { from: f, to: last, title: tr('img.last12') };
  }

  function recap() {
    const P = period(),
      inP = (d) => d >= P.from && d <= P.to;
    const S = SESS.filter((s) => inP(s.d));
    /* plus longue série de semaines consécutives avec au moins une séance */
    const weeks = [...new Set(S.map((s) => +I.monday(I.dt(s.d))))].sort((a, b) => a - b);
    let streak = 0,
      run = 0;
    weeks.forEach((w, i) => {
      run = i && Math.round((w - weeks[i - 1]) / (7 * DAY)) === 1 ? run + 1 : 1;
      streak = Math.max(streak, run);
    });
    /* plus forte progression du 1RM estimé sur la période (au moins 6 séances) */
    let prog = null;
    C.names.forEach((n) => {
      const v = EX[n].filter((r) => inP(r.d) && r.e != null).map((r) => r.e);
      if (v.length < 6) return;
      const a = (v[0] + v[1] + v[2]) / 3,
        b = (v[v.length - 1] + v[v.length - 2] + v[v.length - 3]) / 3;
      const p = (b / a - 1) * 100;
      if (!prog || p > prog.p) prog = { n, p };
    });
    /* charge la plus lourde */
    let heavy = null;
    ALL.forEach((n) =>
      EX[n].forEach((r) => {
        if (inP(r.d) && (!heavy || r.w > heavy.w)) heavy = { n, w: r.w, r: r.r };
      })
    );
    const days = new Set(S.map((s) => s.d));
    return {
      P,
      S,
      days,
      sessions: S.length,
      volume: sum(S, (s) => s.v) / 1000,
      sets: sum(S, (s) => s.n),
      hours:
        sum(
          S.filter((s) => s.m > 15 && s.m < 240),
          (s) => s.m
        ) / 60,
      streak,
      records: I.RECORDS.filter((R) => inP(R.d) && R.k === 'e').length,
      prog,
      heavy,
    };
  }

  /* ---------- Dessin (1080 × 1350, format portrait pour les réseaux) ---------- */
  async function draw() {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const R = recap();
    const W = 1080,
      H = 1350,
      cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const g = cv.getContext('2d');
    const BG = '#0a0d13',
      INK = '#eef1f8',
      MUTED = '#8e9ab0',
      ACC = '#7d97ff',
      PR = '#ff7b57',
      CARD = '#121722';
    const DISP = '"Barlow Condensed", "Arial Narrow", sans-serif',
      DATA = '"IBM Plex Mono", monospace',
      BODY = 'Barlow, system-ui, sans-serif';
    const fit = (text, font, size, max) => {
      g.font = `${font.replace('{s}', size)}`;
      while (g.measureText(text).width > max && size > 20) g.font = font.replace('{s}', --size);
    };
    g.fillStyle = BG;
    g.fillRect(0, 0, W, H);
    const pad = 72;

    /* titre */
    g.fillStyle = MUTED;
    g.font = `500 26px ${DATA}`;
    g.fillText('HEVY2BOOKLOG', pad, 110);
    g.fillStyle = INK;
    fit(R.P.title.toUpperCase(), `700 {s}px ${DISP}`, 96, W - 2 * pad);
    g.fillText(R.P.title.toUpperCase(), pad, 210);

    /* 4 grands chiffres */
    const stats = [
      [fr0.format(R.sessions), tr('stats.sessions')],
      [fr0.format(R.volume), BIG.l],
      [fr0.format(R.sets), tr('stats.sets')],
      [fr0.format(R.hours), tr('stats.hours')],
    ];
    stats.forEach(([v, l], i) => {
      const x = pad + (i % 2) * ((W - 2 * pad) / 2),
        y = 370 + Math.floor(i / 2) * 160;
      g.fillStyle = i === 1 ? ACC : INK;
      g.font = `600 120px ${DISP}`;
      g.fillText(v, x, y);
      g.fillStyle = MUTED;
      g.font = `500 24px ${DATA}`;
      g.fillText(l.toUpperCase(), x + 4, y + 42);
    });

    /* cartes : série, records, progression, charge la plus lourde */
    const card = (x, y, w, h, label, value, sub, color) => {
      g.fillStyle = CARD;
      g.beginPath();
      g.roundRect(x, y, w, h, 22);
      g.fill();
      g.fillStyle = color || MUTED;
      g.font = `500 22px ${DATA}`;
      g.fillText(label.toUpperCase(), x + 30, y + 48);
      g.fillStyle = INK;
      fit(value, `600 {s}px ${DISP}`, 64, w - 60);
      g.fillText(value, x + 30, y + 118);
      if (sub) {
        g.fillStyle = MUTED;
        fit(sub, `500 {s}px ${BODY}`, 26, w - 60);
        g.fillText(sub, x + 30, y + 158);
      }
    };
    const cw = (W - 2 * pad - 24) / 2;
    card(pad, 680, cw, 180, tr('img.streak'), fr0.format(R.streak), '', ACC);
    card(pad + cw + 24, 680, cw, 180, tr('img.records'), fr0.format(R.records), '', PR);
    if (R.prog)
      card(
        pad,
        884,
        cw,
        180,
        tr('img.topProg'),
        `+${fr0.format(R.prog.p)} %`.replace(' %', C.PCT),
        split(R.prog.n).base
      );
    if (R.heavy)
      card(
        pad + cw + 24,
        884,
        cw,
        180,
        tr('kpi.heaviest'),
        `${fr.format(R.heavy.w)} ${UNIT}`,
        split(R.heavy.n).base
      );

    /* calendrier de la période */
    const from = I.monday(I.dt(R.P.from)),
      cols = Math.min(53, Math.ceil((I.dt(R.P.to) - from) / (7 * DAY)) + 1);
    const cell = Math.min(16, (W - 2 * pad) / cols - 3),
      gap = 3,
      top = 1110;
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < 7; r++) {
        const d = new Date(from.getTime() + (c * 7 + r) * DAY).toISOString().slice(0, 10);
        if (d > R.P.to) continue;
        g.fillStyle = R.days.has(d) ? ACC : '#1a2130';
        g.beginPath();
        g.roundRect(pad + c * (cell + gap), top + r * (cell + gap), cell, cell, 3);
        g.fill();
      }

    /* pied : adresse du site (celle de la page), mention démo */
    g.fillStyle = MUTED;
    g.font = `500 22px ${DATA}`;
    const url = /^https?:$/.test(location.protocol)
      ? (location.host + location.pathname).replace(/index\.html$/, '').replace(/\/$/, '')
      : 'github.com/EthanQuiix/Hevy2Booklog';
    g.fillText(url, pad, H - 60);
    if (IS_DEMO) {
      g.fillStyle = PR;
      g.textAlign = 'right';
      g.fillText(tr('img.demo').toUpperCase(), W - pad, H - 60);
      g.textAlign = 'left';
    }
    return new Promise((res) => cv.toBlob(res, 'image/png'));
  }

  /* ---------- Fenêtre « Ton bilan » ---------- */
  let url = null;
  el('shareBtn').addEventListener('click', async () => {
    const dlg = el('shareDlg');
    const blob = await draw();
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    el('shareImg').src = url;
    const a = el('shareDl');
    a.href = url;
    a.download = `hevy2booklog-${period().to.slice(0, 4)}.png`;
    dlg.showModal();
  });
  el('shareClose').addEventListener('click', () => el('shareDlg').close());

  /* ---------- Export CSV : une ligne par série ---------- */
  el('csvBtn').addEventListener('click', () => {
    const q = (x) => {
      const s = String(x == null ? '' : x);
      return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const rows = [['date', 'workout', 'exercise', 'set', 'weight_' + UNIT, 'reps', 'avg_rpe']];
    const all = [];
    ALL.forEach((n) => EX[n].forEach((r) => all.push([n.trim(), r])));
    all.sort((a, b) => (a[1].d < b[1].d ? -1 : a[1].d > b[1].d ? 1 : 0));
    all.forEach(([n, r]) =>
      r.s.forEach((x, i) => rows.push([r.d, r.t, n, i + 1, x[0], x[1], r.p == null ? '' : r.p]))
    );
    const blob = new Blob(['﻿' + rows.map((r) => r.map(q).join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hevy2booklog-${SESS[SESS.length - 1].d}.csv`;
    document.body.append(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1000);
  });
})();
