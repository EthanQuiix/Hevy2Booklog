/* Synchronisation Hevy, entièrement dans le navigateur.
   - La page n'appelle qu'un seul site : l'API publique de Hevy (api.hevyapp.com).
     La règle Content-Security-Policy de index.html interdit toute autre connexion.
   - La clé API et les séances restent sur l'appareil : en mémoire de l'onglet par défaut
     (sessionStorage, effacée à la fermeture), ou sur l'appareil si « Se souvenir » est coché
     (localStorage). Rien n'est envoyé ailleurs, il n'y a ni serveur ni statistiques de visite.
   - La page ne fait que LIRE (requêtes GET). */
window.HEVY = (function () {
  const API = 'https://api.hevyapp.com/v1';
  const K_KEY = 'carnet.hevy.key',
    K_DATA = 'carnet.hevy.data',
    K_UNIT = 'carnet.unit';
  const MIN_SEANCES = 8; /* un exercice apparaît s'il a au moins 8 séances (abaissé pour les petits historiques) */

  /* Convertit les séances Hevy (format de l'API) en données de la page. */
  function hevyBuild(workouts, minSessions) {
    const pad = (n) => String(n).padStart(2, '0');
    const day = (iso) => {
      const t = new Date(iso);
      return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
    };
    /* arrondi « au pair » : 382,5 → 382 */
    const rnd = (x, k = 1) => {
      const y = x * k,
        f = Math.floor(y);
      return (y - f === 0.5 ? (f % 2 ? f + 1 : f) : Math.round(y)) / k;
    };
    const r1 = (x) => rnd(x, 10);
    const num = (x) => {
      const n = Number(x);
      return isFinite(n) ? n : 0;
    };
    const txt = (x) => String(x == null ? '' : x).slice(0, 120);
    const W = (workouts || [])
      .filter((w) => w && w.start_time && !isNaN(new Date(w.start_time)))
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time));
    const byEx = new Map(),
      sess = [];
    W.forEach((w) => {
      const d = day(w.start_time),
        title = txt(w.title) || 'Séance';
      let sv = 0,
        sn = 0;
      const perEx = new Map();
      (w.exercises || []).forEach((e) => {
        const sets = (e.sets || [])
          .filter((s) => s && s.type !== 'warmup')
          .map((s) => ({
            w: num(s.weight_kg),
            r: Math.round(num(s.reps)),
            p: s.rpe == null ? null : num(s.rpe),
          }))
          .filter((s) => s.r > 0 && s.w > 0);
        if (!sets.length) return;
        sets.forEach((s) => {
          sv += s.w * s.r;
          sn++;
        });
        const k = txt(e.exercise_template_id || e.title);
        if (!perEx.has(k)) perEx.set(k, { title: txt(e.title) || 'Exercice', sets: [] });
        perEx.get(k).sets.push(...sets);
      });
      if (!sn) return; /* séance sans charge (cardio…) : ignorée */
      const m = w.end_time
        ? Math.max(
            0,
            Math.floor(new Date(w.end_time) / 6e4) - Math.floor(new Date(w.start_time) / 6e4)
          )
        : 0;
      sess.push({ d, t: title, v: rnd(sv), n: sn, m });
      perEx.forEach((x, k) => {
        const s = x.sets.map((z) => [Math.round(z.w * 100) / 100, z.r]);
        const w0 = Math.max(...s.map((z) => z[0]));
        const es = s.filter((z) => z[1] >= 1 && z[1] <= 12).map((z) => z[0] * (1 + z[1] / 30));
        const rp = x.sets.map((z) => z.p).filter((v) => v != null);
        const row = {
          d,
          w: w0,
          r: s.find((z) => z[0] === w0)[1],
          e: es.length ? r1(Math.max(...es)) : null,
          v: rnd(s.reduce((a, z) => a + z[0] * z[1], 0)),
          n: s.length,
          p: rp.length ? r1(rp.reduce((a, b) => a + b, 0) / rp.length) : null,
          s,
          t: title,
        };
        if (!byEx.has(k)) byEx.set(k, { title: x.title, rows: [] });
        const B = byEx.get(k);
        B.title = x.title;
        B.rows.push(row);
      });
    });
    /* seuil : 8 séances si ça laisse au moins 5 exercices, sinon on montre tout */
    let min = minSessions || 1;
    if ([...byEx.values()].filter((B) => B.rows.length >= min).length < 5) min = 1;
    const ex = {};
    byEx.forEach((B) => {
      if (B.rows.length < min) return;
      let name = B.title;
      while (ex[name]) name += ' ';
      ex[name] = B.rows;
    });
    return { ex, sess };
  }

  /* Stockage : la clé et les données vont au même endroit, selon le choix « Se souvenir ». */
  const stores = () => [sessionStorage, localStorage];
  const read = (k) => {
    for (const st of stores()) {
      try {
        const v = st.getItem(k);
        if (v != null) return v;
      } catch (e) {}
    }
    return null;
  };
  const remembered = () => {
    try {
      return localStorage.getItem(K_KEY) != null;
    } catch (e) {
      return false;
    }
  };

  async function get(key, path, tries) {
    const res = await fetch(API + path, {
      headers: { 'api-key': key, accept: 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
    });
    if (res.status === 429 && (tries || 0) < 5) {
      await new Promise((r) => setTimeout(r, 2000 * ((tries || 0) + 1)));
      return get(key, path, (tries || 0) + 1);
    }
    if (res.status === 401 || res.status === 403)
      throw Object.assign(new Error('Clé API refusée par Hevy.'), { auth: true });
    if (!res.ok) throw new Error(`Hevy a répondu ${res.status}.`);
    return res.json();
  }
  /* L'API renvoie au plus 10 séances par page, sans ordre chronologique garanti : on lit tout. */
  async function fetchAll(key, onProgress) {
    const first = await get(key, '/workouts?page=1&pageSize=10'),
      total = first.page_count || 1,
      all = first.workouts || [];
    let done = 1;
    onProgress && onProgress(done, total);
    const pages = [];
    for (let p = 2; p <= total; p++) pages.push(p);
    async function worker() {
      while (pages.length) {
        const p = pages.shift();
        const r = await get(key, `/workouts?page=${p}&pageSize=10`);
        all.push(...(r.workouts || []));
        onProgress && onProgress(++done, total);
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    const seen = new Set();
    return all.filter((w) => w && !seen.has(w.id) && seen.add(w.id));
  }
  function cached() {
    try {
      const x = JSON.parse(read(K_DATA));
      return x && x.sess && x.sess.length && x.ex ? x : null;
    } catch (e) {
      return null;
    }
  }
  async function sync(onProgress) {
    const key = read(K_KEY);
    if (!key) throw Object.assign(new Error('Aucune clé API.'), { auth: true });
    let unit = 'kg';
    try {
      const u = await get(key, '/user/info');
      if (/^lb/i.test(u && u.data && u.data.weight_unit)) unit = 'lb';
    } catch (e) {
      if (e.auth) throw e;
    }
    const data = hevyBuild(await fetchAll(key, onProgress), MIN_SEANCES);
    if (!data.sess.length) throw new Error('Aucune séance avec charge trouvée sur ce compte.');
    data.at = new Date().toISOString();
    data.unit = unit;
    const st = remembered() ? localStorage : sessionStorage;
    try {
      st.setItem(K_DATA, JSON.stringify(data));
    } catch (e) {
      throw new Error(
        'Le navigateur refuse de garder les données (stockage plein ou navigation privée).'
      );
    }
    return data;
  }
  function setKey(k, remember) {
    forget();
    (remember ? localStorage : sessionStorage).setItem(K_KEY, k.trim());
  }
  function forget() {
    stores().forEach((st) => {
      try {
        st.removeItem(K_KEY);
        st.removeItem(K_DATA);
      } catch (e) {}
    });
  }
  function forgetAll() {
    forget();
    try {
      localStorage.removeItem(K_UNIT);
    } catch (e) {}
  }
  return {
    sync,
    cached,
    build: hevyBuild,
    setKey,
    forget: forgetAll,
    remembered,
    getKey: () => read(K_KEY),
    getUnit: () => {
      try {
        return localStorage.getItem(K_UNIT);
      } catch (e) {
        return null;
      }
    },
    setUnit: (u) => {
      try {
        localStorage.setItem(K_UNIT, u);
      } catch (e) {}
    },
  };
})();
