/* Hevy2Booklog : onglets (Vue d'ensemble, Routines et séances, Exercices),
   réglages de méthode de progression et liens entre les vues. */
(function () {
  const C = window.CARNET,
    P = window.PROGRESS;
  const { tr, el, SESS } = C;
  const TABS = ['overview', 'routines', 'exercises'];

  function show(tab, noHash) {
    if (!TABS.includes(tab)) tab = 'overview';
    TABS.forEach((t) => (el('view-' + t).hidden = t !== tab));
    document
      .querySelectorAll('#tabs [data-tab]')
      .forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
    if (!noHash && location.hash !== '#' + tab) history.pushState(null, '', '#' + tab);
  }
  document.querySelectorAll('#tabs [data-tab]').forEach((b) =>
    b.addEventListener('click', () => {
      show(b.dataset.tab);
      window.scrollTo({ top: el('tabs').offsetTop - 8, behavior: 'smooth' });
    })
  );
  window.addEventListener('popstate', () => show(location.hash.slice(1), true));
  show(location.hash.slice(1), true);

  /* ouvrir un exercice depuis n'importe quelle vue */
  const openEx = C.open;
  C.open = (n) => {
    show('exercises');
    openEx(n);
  };

  /* clic sur un jour du calendrier : la séance dans sa routine */
  el('cal').addEventListener('click', (e) => {
    const r = e.target.closest('[data-d]');
    if (!r) return;
    let i = -1;
    SESS.forEach((s, k) => s.d === r.dataset.d && (i = k));
    if (i < 0) return;
    window.ROUTINES.openSession(i);
    show('routines');
    el('tabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* réglages : méthode de progression et seuil de stagnation (gardés sur l'appareil) */
  const mSel = el('methodSel'),
    nSel = el('nSel');
  P.METHODS.forEach((m) => {
    const o = document.createElement('option');
    o.value = m;
    o.textContent = tr('m.' + m);
    o.selected = m === P.method;
    mSel.append(o);
  });
  [2, 3, 4, 5].forEach((n) => {
    const o = document.createElement('option');
    o.value = n;
    o.textContent = tr('list.nSessions', { n });
    o.selected = n === P.N;
    nSel.append(o);
  });
  mSel.title = tr('m.help.' + P.method);
  mSel.addEventListener('change', () => {
    P.setMethod(mSel.value);
    location.reload();
  });
  nSel.addEventListener('change', () => {
    P.setN(nSel.value);
    location.reload();
  });
})();
