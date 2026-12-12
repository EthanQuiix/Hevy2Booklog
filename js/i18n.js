/* Textes de la page, en français et en anglais.
   La langue est celle choisie avec le bouton FR / EN, sinon celle du navigateur.
   Dans index.html, les éléments à traduire portent :
     data-i18n="clé"           → texte
     data-i18n-html="clé"      → texte avec mise en forme (<b>, <a>), écrit ici uniquement
     data-i18n-attr="attribut:clé;attribut:clé" → attributs (placeholder, aria-label, title) */
window.I18N = (function () {
  const K_LANG = 'carnet.lang';
  const REPO = 'https://github.com/EthanQuiix/carnet-seances';

  const TEXTS = {
    fr: {
      'meta.title': 'Carnet de séances',
      'meta.description':
        'Tes statistiques Hevy en clair : progression, records, régularité. Tout se passe dans ton navigateur, aucune donnée collectée.',
      'title.html': 'Carnet de <span>séances</span>',

      'sync.button': 'Synchroniser Hevy',
      'sync.key': 'Clé API Hevy',
      'sync.unit': 'Unité de poids',
      'sync.lang': 'Langue',
      'sync.privacyLink': 'Tes données restent chez toi →',
      'sync.demo': 'Démo avec des séances fictives · synchronise Hevy pour voir les tiennes',
      'sync.synced': 'Tes données Hevy · synchro le {date} à {time}',
      'sync.tabOnly': ' · effacées à la fermeture de l’onglet',
      'sync.connecting': 'Connexion à Hevy…',
      'sync.reading': 'Lecture des séances Hevy… {n}/{total}',
      'sync.done': '{n} séances récupérées · mise à jour de la page…',
      'sync.checkKey': ' Vérifie ta clé.',
      'err.auth': 'Clé API refusée par Hevy.',
      'err.noKey': 'Aucune clé API.',
      'err.http': 'Hevy a répondu {status}.',
      'err.empty': 'Aucune séance avec charge trouvée sur ce compte.',
      'err.storage':
        'Le navigateur refuse de garder les données (stockage plein ou navigation privée).',
      'err.network': 'Impossible de joindre Hevy (connexion ?).',

      'stats.sessions': 'séances',
      'stats.tonnes': 'tonnes soulevées',
      'stats.klb': 'milliers de lb soulevés',
      'stats.sets': 'séries',
      'stats.hours': 'heures',
      'stats.perWeek': 'séances / sem.',

      'cal.title': 'Régularité',
      'cal.less': 'moins',
      'cal.more': 'plus de tonnage',
      'cal.aria': 'Calendrier des séances par jour',
      'cal.days': 'L,,M,,V,,',
      'cal.lifted': '{v} {u} soulevés',
      'cal.rest': 'repos',

      'list.title': 'Exercices',
      'list.search': 'Rechercher un exercice',
      'list.sortAria': 'Trier les exercices',
      'list.reverse': "Inverser l'ordre",
      'sort.freq': 'Plus pratiqués',
      'sort.prog': 'Progression (%)',
      'sort.best': 'Record',
      'sort.vol': 'Volume total',
      'sort.recent': 'Dernière séance',
      'sort.name': 'Nom (A–Z)',
      'list.empty': 'Aucun exercice trouvé.',
      'list.nSessions': '{n} séances',
      'ago.today': "aujourd'hui",
      'ago.yesterday': 'hier',
      'ago.days': 'il y a {n} j',

      'ex.range': '{n} séances · {from} → {to}',
      'kpi.best': 'Record 1RM estimé',
      'kpi.current': 'Niveau actuel',
      'kpi.vsStart': 'vs début ({v})',
      'kpi.heaviest': 'Charge la plus lourde',
      'kpi.reps': '× {n} reps',
      'kpi.volume': 'Volume cumulé',
      'kpi.sets': '{n} séries',
      'kpi.rpe': 'RPE moyen {v}',

      'metric.aria': 'Mesure',
      'metric.e': '1RM estimé',
      'metric.w': 'Charge max',
      'metric.v': 'Volume',
      'metric.p': 'RPE',
      'metric.pLong': 'RPE moyen',
      'range.aria': 'Période',
      'range.all': 'Tout',
      'range.6m': '6 mois',
      'range.3m': '3 mois',
      'chart.few': 'Pas assez de séances sur cette période.',
      'chart.aria': '{metric} de {name} dans le temps',
      'chart.records': 'nouveau record ({n})',
      'chart.avg': 'ligne épaisse : moyenne glissante sur {n} séances',
      'chart.in': ' en {u}',
      'tip.record': '● nouveau record',
      'tip.heavy': 'série lourde {w} × {r}',
      'tip.sets': '{n} séries',

      'hist.title': 'Dernières séances',
      'hist.note': 'séries de travail · en bleu : la plus lourde',

      'rank.title': 'Progression par exercice',
      'rank.aria': 'Trier le classement',
      'rank.desc': 'Plus forte hausse',
      'rank.asc': 'Plus faible',
      'rank.freq': 'Plus pratiqués',
      'rank.name': 'A–Z',
      'rank.note':
        'évolution du 1RM estimé (3 premières vs 3 dernières séances) · exercices avec 12 séances ou plus',

      'privacy.title': 'Tes données restent chez toi',
      'privacy.1':
        '<b>Tout se passe dans ton navigateur.</b> Pas de serveur, pas de compte, pas de cookies, pas de statistiques de visite.',
      'privacy.2':
        '<b>Un seul site contacté : api.hevyapp.com</b>, pour lire tes séances avec ta clé. Le navigateur bloque toute autre connexion (règle Content-Security-Policy, visible dans le code source).',
      'privacy.3':
        '<b>Ta clé et tes séances restent sur cet appareil</b>, effacées à la fermeture de l’onglet sauf si tu coches « Se souvenir ». Le bouton ⚙ → « Tout effacer » les supprime.',
      'privacy.4':
        '<b>La page ne fait que lire.</b> La clé Hevy permet aussi de modifier un compte : par prudence, tu peux la régénérer dans Hevy après usage.',
      'privacy.5': `<b>Code ouvert</b> sur <a href="${REPO}" target="_blank" rel="noopener noreferrer">GitHub</a> : tu peux le relire, ou le télécharger et l’utiliser chez toi.`,
      'privacy.6':
        'Comme pour tout site, l’hébergeur (GitHub Pages) voit passer les adresses IP des visiteurs ; l’auteur de la page n’y a pas accès.',
      foot: 'Outil non officiel, sans lien avec Hevy. 1RM estimé avec la formule d’Epley (poids × (1 + reps / 30)), séries de 1 à 12 reps. Échauffements exclus. Ces valeurs sont des estimations, pas des maxima testés.',

      'key.title': 'Clé API Hevy',
      'key.where':
        'Dans l’appli Hevy (abonnement Pro requis) : Paramètres → Developer. La clé ne quitte ton appareil que pour être envoyée à api.hevyapp.com.',
      'key.placeholderSaved': 'Clé déjà saisie · en saisir une autre',
      'key.remember': 'Se souvenir de la clé et des séances sur cet appareil',
      'key.warn':
        'Sans cette case, tout est effacé à la fermeture de l’onglet. La clé Hevy permet aussi de modifier ton compte : cette page ne fait que lire, mais tu peux régénérer ta clé dans Hevy après usage.',
      'key.forget': 'Tout effacer',
      'key.cancel': 'Annuler',
      'key.save': 'Enregistrer et synchroniser',

      'eq.barbell': 'Barre',
      'eq.dumbbell': 'Haltères',
      'eq.cable': 'Poulie',
      'eq.machine': 'Machine',
      'eq.weighted': 'Lesté',
    },

    en: {
      'meta.title': 'Training Log',
      'meta.description':
        'Your Hevy stats, made clear: progress, personal records, consistency. Everything runs in your browser; no data is collected.',
      'title.html': 'Training <span>log</span>',

      'sync.button': 'Sync Hevy',
      'sync.key': 'Hevy API key',
      'sync.unit': 'Weight unit',
      'sync.lang': 'Language',
      'sync.privacyLink': 'Your data stays with you →',
      'sync.demo': 'Demo with made-up workouts · sync Hevy to see yours',
      'sync.synced': 'Your Hevy data · synced {date} at {time}',
      'sync.tabOnly': ' · cleared when you close the tab',
      'sync.connecting': 'Connecting to Hevy…',
      'sync.reading': 'Reading Hevy workouts… {n}/{total}',
      'sync.done': '{n} workouts loaded · updating the page…',
      'sync.checkKey': ' Check your key.',
      'err.auth': 'Hevy rejected the API key.',
      'err.noKey': 'No API key.',
      'err.http': 'Hevy answered {status}.',
      'err.empty': 'No weighted workouts found on this account.',
      'err.storage': 'The browser refused to keep the data (storage full or private browsing).',
      'err.network': 'Could not reach Hevy (are you online?).',

      'stats.sessions': 'workouts',
      'stats.tonnes': 'tonnes lifted',
      'stats.klb': 'thousand lb lifted',
      'stats.sets': 'sets',
      'stats.hours': 'hours',
      'stats.perWeek': 'workouts / week',

      'cal.title': 'Consistency',
      'cal.less': 'less',
      'cal.more': 'more volume',
      'cal.aria': 'Calendar of workouts per day',
      'cal.days': 'M,,W,,F,,',
      'cal.lifted': '{v} {u} lifted',
      'cal.rest': 'rest',

      'list.title': 'Exercises',
      'list.search': 'Search exercises',
      'list.sortAria': 'Sort exercises',
      'list.reverse': 'Reverse order',
      'sort.freq': 'Most trained',
      'sort.prog': 'Progress (%)',
      'sort.best': 'Best',
      'sort.vol': 'Total volume',
      'sort.recent': 'Last workout',
      'sort.name': 'Name (A–Z)',
      'list.empty': 'No exercise found.',
      'list.nSessions': '{n} workouts',
      'ago.today': 'today',
      'ago.yesterday': 'yesterday',
      'ago.days': '{n} days ago',

      'ex.range': '{n} workouts · {from} → {to}',
      'kpi.best': 'Best estimated 1RM',
      'kpi.current': 'Current level',
      'kpi.vsStart': 'vs start ({v})',
      'kpi.heaviest': 'Heaviest weight',
      'kpi.reps': '× {n} reps',
      'kpi.volume': 'Total volume',
      'kpi.sets': '{n} sets',
      'kpi.rpe': 'avg RPE {v}',

      'metric.aria': 'Metric',
      'metric.e': 'Estimated 1RM',
      'metric.w': 'Max weight',
      'metric.v': 'Volume',
      'metric.p': 'RPE',
      'metric.pLong': 'Average RPE',
      'range.aria': 'Period',
      'range.all': 'All',
      'range.6m': '6 months',
      'range.3m': '3 months',
      'chart.few': 'Not enough workouts in this period.',
      'chart.aria': '{metric} for {name} over time',
      'chart.records': 'new record ({n})',
      'chart.avg': 'thick line: moving average over {n} workouts',
      'chart.in': ' in {u}',
      'tip.record': '● new record',
      'tip.heavy': 'top set {w} × {r}',
      'tip.sets': '{n} sets',

      'hist.title': 'Recent workouts',
      'hist.note': 'working sets · in blue: the heaviest',

      'rank.title': 'Progress by exercise',
      'rank.aria': 'Sort the ranking',
      'rank.desc': 'Biggest gain',
      'rank.asc': 'Smallest',
      'rank.freq': 'Most trained',
      'rank.name': 'A–Z',
      'rank.note':
        'change in estimated 1RM (first 3 vs last 3 workouts) · exercises with 12 workouts or more',

      'privacy.title': 'Your data stays with you',
      'privacy.1':
        '<b>Everything runs in your browser.</b> No server, no account, no cookies, no analytics.',
      'privacy.2':
        '<b>One site contacted: api.hevyapp.com</b>, to read your workouts with your key. The browser blocks every other connection (Content-Security-Policy rule, visible in the source code).',
      'privacy.3':
        '<b>Your key and workouts stay on this device</b>, cleared when you close the tab unless you tick “Remember”. The ⚙ button → “Clear everything” deletes them.',
      'privacy.4':
        '<b>The page only reads.</b> A Hevy key can also modify an account: to be safe, you can regenerate it in Hevy afterwards.',
      'privacy.5': `<b>Open source</b> on <a href="${REPO}" target="_blank" rel="noopener noreferrer">GitHub</a>: you can read it, or download it and run it yourself.`,
      'privacy.6':
        'As with any website, the host (GitHub Pages) sees visitors’ IP addresses; the author of this page has no access to them.',
      foot: 'Unofficial tool, not affiliated with Hevy. Estimated 1RM uses the Epley formula (weight × (1 + reps / 30)), on sets of 1 to 12 reps. Warm-ups excluded. These values are estimates, not tested maxes.',

      'key.title': 'Hevy API key',
      'key.where':
        'In the Hevy app (Pro subscription required): Settings → Developer. The key only leaves your device to be sent to api.hevyapp.com.',
      'key.placeholderSaved': 'Key already entered · type another one',
      'key.remember': 'Remember the key and workouts on this device',
      'key.warn':
        'Without this box, everything is cleared when you close the tab. A Hevy key can also modify your account: this page only reads, but you can regenerate your key in Hevy afterwards.',
      'key.forget': 'Clear everything',
      'key.cancel': 'Cancel',
      'key.save': 'Save and sync',

      'eq.barbell': 'Barbell',
      'eq.dumbbell': 'Dumbbell',
      'eq.cable': 'Cable',
      'eq.machine': 'Machine',
      'eq.weighted': 'Weighted',
    },
  };

  /* Format des dates et des nombres pour chaque langue */
  const LOCALES = { fr: 'fr-FR', en: 'en-US' };

  /* Langue choisie avec le bouton, sinon celle du navigateur si elle existe ici, sinon l'anglais */
  function pick() {
    try {
      const saved = localStorage.getItem(K_LANG);
      if (saved && TEXTS[saved]) return saved;
    } catch (e) {}
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return TEXTS[nav] ? nav : 'en';
  }
  const lang = pick();
  const locale = LOCALES[lang] || lang;

  /* t('clé', {n: 3}) → texte avec {n} remplacé */
  function t(key, vars) {
    let s = TEXTS[lang][key];
    if (s == null) s = TEXTS.en[key] != null ? TEXTS.en[key] : key;
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m)) : s;
  }

  /* Traduit la page (attributs data-i18n*) */
  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = t('meta.description');
    root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
    root
      .querySelectorAll('[data-i18n-html]')
      .forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    root.querySelectorAll('[data-i18n-attr]').forEach((el) =>
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      })
    );
  }

  function setLang(l) {
    try {
      localStorage.setItem(K_LANG, l);
    } catch (e) {}
  }

  return { lang, locale, t, apply, setLang };
})();
