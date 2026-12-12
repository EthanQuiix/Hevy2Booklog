/* Textes de la page : français, anglais, espagnol, allemand, italien, portugais.
   La langue est celle choisie dans le menu, sinon celle du navigateur, sinon l'anglais.
   Les dates et les nombres suivent le format régional du navigateur (en-GB, fr-CA…).
   Pour ajouter une langue : copier le bloc « en », le traduire, l'ajouter à LOCALES et NAMES.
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
    es: {
      'meta.title': 'Registro de entrenamiento',
      'meta.description':
        'Tus estadísticas de Hevy, claras: progreso, récords, constancia. Todo ocurre en tu navegador; no se recopila ningún dato.',
      'title.html': 'Registro de <span>entrenos</span>',
      'sync.button': 'Sincronizar Hevy',
      'sync.key': 'Clave API de Hevy',
      'sync.unit': 'Unidad de peso',
      'sync.lang': 'Idioma',
      'sync.privacyLink': 'Tus datos se quedan contigo →',
      'sync.demo': 'Demo con entrenamientos ficticios · sincroniza Hevy para ver los tuyos',
      'sync.synced': 'Tus datos de Hevy · sincronizado el {date} a las {time}',
      'sync.tabOnly': ' · se borran al cerrar la pestaña',
      'sync.connecting': 'Conectando con Hevy…',
      'sync.reading': 'Leyendo entrenamientos de Hevy… {n}/{total}',
      'sync.done': '{n} entrenamientos cargados · actualizando la página…',
      'sync.checkKey': ' Revisa tu clave.',
      'err.auth': 'Hevy rechazó la clave API.',
      'err.noKey': 'No hay clave API.',
      'err.http': 'Hevy respondió {status}.',
      'err.empty': 'No se encontraron entrenamientos con peso en esta cuenta.',
      'err.storage':
        'El navegador no puede guardar los datos (almacenamiento lleno o navegación privada).',
      'err.network': 'No se pudo conectar con Hevy (¿tienes conexión?).',
      'stats.sessions': 'entrenos',
      'stats.tonnes': 'toneladas levantadas',
      'stats.klb': 'miles de lb levantadas',
      'stats.sets': 'series',
      'stats.hours': 'horas',
      'stats.perWeek': 'entrenos / semana',
      'cal.title': 'Constancia',
      'cal.less': 'menos',
      'cal.more': 'más volumen',
      'cal.aria': 'Calendario de entrenamientos por día',
      'cal.days': 'L,,X,,V,,',
      'cal.lifted': '{v} {u} levantados',
      'cal.rest': 'descanso',
      'list.title': 'Ejercicios',
      'list.search': 'Buscar un ejercicio',
      'list.sortAria': 'Ordenar ejercicios',
      'list.reverse': 'Invertir el orden',
      'sort.freq': 'Más practicados',
      'sort.prog': 'Progreso (%)',
      'sort.best': 'Récord',
      'sort.vol': 'Volumen total',
      'sort.recent': 'Último entreno',
      'sort.name': 'Nombre (A–Z)',
      'list.empty': 'No se encontró ningún ejercicio.',
      'list.nSessions': '{n} entrenos',
      'ago.today': 'hoy',
      'ago.yesterday': 'ayer',
      'ago.days': 'hace {n} días',
      'ex.range': '{n} entrenos · {from} → {to}',
      'kpi.best': 'Récord de 1RM estimado',
      'kpi.current': 'Nivel actual',
      'kpi.vsStart': 'vs inicio ({v})',
      'kpi.heaviest': 'Peso más alto',
      'kpi.reps': '× {n} reps',
      'kpi.volume': 'Volumen total',
      'kpi.sets': '{n} series',
      'kpi.rpe': 'RPE medio {v}',
      'metric.aria': 'Medida',
      'metric.e': '1RM estimado',
      'metric.w': 'Peso máx.',
      'metric.v': 'Volumen',
      'metric.p': 'RPE',
      'metric.pLong': 'RPE medio',
      'range.aria': 'Periodo',
      'range.all': 'Todo',
      'range.6m': '6 meses',
      'range.3m': '3 meses',
      'chart.few': 'No hay suficientes entrenamientos en este periodo.',
      'chart.aria': '{metric} de {name} en el tiempo',
      'chart.records': 'nuevo récord ({n})',
      'chart.avg': 'línea gruesa: media móvil de {n} entrenos',
      'chart.in': ' en {u}',
      'tip.record': '● nuevo récord',
      'tip.heavy': 'serie más pesada {w} × {r}',
      'tip.sets': '{n} series',
      'hist.title': 'Últimos entrenos',
      'hist.note': 'series efectivas · en azul: la más pesada',
      'rank.title': 'Progreso por ejercicio',
      'rank.aria': 'Ordenar la clasificación',
      'rank.desc': 'Mayor subida',
      'rank.asc': 'Menor',
      'rank.freq': 'Más practicados',
      'rank.name': 'A–Z',
      'rank.note':
        'evolución del 1RM estimado (3 primeros vs 3 últimos entrenos) · ejercicios con 12 entrenos o más',
      'privacy.title': 'Tus datos se quedan contigo',
      'privacy.1':
        '<b>Todo ocurre en tu navegador.</b> Sin servidor, sin cuenta, sin cookies, sin analíticas.',
      'privacy.2':
        '<b>Un único sitio contactado: api.hevyapp.com</b>, para leer tus entrenamientos con tu clave. El navegador bloquea cualquier otra conexión (regla Content-Security-Policy, visible en el código fuente).',
      'privacy.3':
        '<b>Tu clave y tus entrenamientos se quedan en este dispositivo</b> y se borran al cerrar la pestaña, salvo que marques «Recordar». El botón ⚙ → «Borrar todo» los elimina.',
      'privacy.4':
        '<b>La página solo lee.</b> Una clave de Hevy también permite modificar una cuenta: por prudencia, puedes regenerarla en Hevy después.',
      'privacy.5': `<b>Código abierto</b> en <a href="${REPO}" target="_blank" rel="noopener noreferrer">GitHub</a>: puedes revisarlo, o descargarlo y usarlo por tu cuenta.`,
      'privacy.6':
        'Como en cualquier web, el alojamiento (GitHub Pages) ve las direcciones IP de los visitantes; el autor de la página no tiene acceso a ellas.',
      foot: 'Herramienta no oficial, sin relación con Hevy. 1RM estimado con la fórmula de Epley (peso × (1 + reps / 30)), en series de 1 a 12 reps. Calentamientos excluidos. Son estimaciones, no máximos probados.',
      'key.title': 'Clave API de Hevy',
      'key.where':
        'En la app de Hevy (requiere suscripción Pro): Ajustes → Developer. La clave solo sale de tu dispositivo para enviarse a api.hevyapp.com.',
      'key.placeholderSaved': 'Clave ya introducida · escribe otra',
      'key.remember': 'Recordar la clave y los entrenamientos en este dispositivo',
      'key.warn':
        'Sin esta casilla, todo se borra al cerrar la pestaña. Una clave de Hevy también permite modificar tu cuenta: esta página solo lee, pero puedes regenerar tu clave en Hevy después.',
      'key.forget': 'Borrar todo',
      'key.cancel': 'Cancelar',
      'key.save': 'Guardar y sincronizar',
      'eq.barbell': 'Barra',
      'eq.dumbbell': 'Mancuerna',
      'eq.cable': 'Polea',
      'eq.machine': 'Máquina',
      'eq.weighted': 'Lastre',
    },

    de: {
      'meta.title': 'Trainingstagebuch',
      'meta.description':
        'Deine Hevy-Statistiken auf einen Blick: Fortschritt, Bestleistungen, Regelmäßigkeit. Alles läuft in deinem Browser; es werden keine Daten erfasst.',
      'title.html': 'Trainings<span>tagebuch</span>',
      'sync.button': 'Hevy synchronisieren',
      'sync.key': 'Hevy-API-Schlüssel',
      'sync.unit': 'Gewichtseinheit',
      'sync.lang': 'Sprache',
      'sync.privacyLink': 'Deine Daten bleiben bei dir →',
      'sync.demo': 'Demo mit erfundenen Workouts · synchronisiere Hevy, um deine zu sehen',
      'sync.synced': 'Deine Hevy-Daten · synchronisiert am {date} um {time}',
      'sync.tabOnly': ' · werden beim Schließen des Tabs gelöscht',
      'sync.connecting': 'Verbindung zu Hevy…',
      'sync.reading': 'Hevy-Workouts werden gelesen… {n}/{total}',
      'sync.done': '{n} Workouts geladen · Seite wird aktualisiert…',
      'sync.checkKey': ' Prüfe deinen Schlüssel.',
      'err.auth': 'Hevy hat den API-Schlüssel abgelehnt.',
      'err.noKey': 'Kein API-Schlüssel.',
      'err.http': 'Hevy antwortete mit {status}.',
      'err.empty': 'Keine Workouts mit Gewicht in diesem Konto gefunden.',
      'err.storage':
        'Der Browser kann die Daten nicht speichern (Speicher voll oder privates Surfen).',
      'err.network': 'Hevy ist nicht erreichbar (bist du online?).',
      'stats.sessions': 'Workouts',
      'stats.tonnes': 'Tonnen bewegt',
      'stats.klb': 'Tausend lb bewegt',
      'stats.sets': 'Sätze',
      'stats.hours': 'Stunden',
      'stats.perWeek': 'Workouts / Woche',
      'cal.title': 'Regelmäßigkeit',
      'cal.less': 'weniger',
      'cal.more': 'mehr Volumen',
      'cal.aria': 'Kalender der Workouts pro Tag',
      'cal.days': 'Mo,,Mi,,Fr,,',
      'cal.lifted': '{v} {u} bewegt',
      'cal.rest': 'Ruhetag',
      'list.title': 'Übungen',
      'list.search': 'Übung suchen',
      'list.sortAria': 'Übungen sortieren',
      'list.reverse': 'Reihenfolge umkehren',
      'sort.freq': 'Am häufigsten',
      'sort.prog': 'Fortschritt (%)',
      'sort.best': 'Bestwert',
      'sort.vol': 'Gesamtvolumen',
      'sort.recent': 'Letztes Workout',
      'sort.name': 'Name (A–Z)',
      'list.empty': 'Keine Übung gefunden.',
      'list.nSessions': '{n} Workouts',
      'ago.today': 'heute',
      'ago.yesterday': 'gestern',
      'ago.days': 'vor {n} Tagen',
      'ex.range': '{n} Workouts · {from} → {to}',
      'kpi.best': 'Bestes geschätztes 1RM',
      'kpi.current': 'Aktuelles Niveau',
      'kpi.vsStart': 'vs. Beginn ({v})',
      'kpi.heaviest': 'Höchstes Gewicht',
      'kpi.reps': '× {n} Wdh.',
      'kpi.volume': 'Gesamtvolumen',
      'kpi.sets': '{n} Sätze',
      'kpi.rpe': 'Ø RPE {v}',
      'metric.aria': 'Messgröße',
      'metric.e': 'Geschätztes 1RM',
      'metric.w': 'Max. Gewicht',
      'metric.v': 'Volumen',
      'metric.p': 'RPE',
      'metric.pLong': 'Durchschnittliche RPE',
      'range.aria': 'Zeitraum',
      'range.all': 'Alles',
      'range.6m': '6 Monate',
      'range.3m': '3 Monate',
      'chart.few': 'Nicht genug Workouts in diesem Zeitraum.',
      'chart.aria': '{metric} für {name} im Zeitverlauf',
      'chart.records': 'neue Bestleistung ({n})',
      'chart.avg': 'dicke Linie: gleitender Durchschnitt über {n} Workouts',
      'chart.in': ' in {u}',
      'tip.record': '● neue Bestleistung',
      'tip.heavy': 'schwerster Satz {w} × {r}',
      'tip.sets': '{n} Sätze',
      'hist.title': 'Letzte Workouts',
      'hist.note': 'Arbeitssätze · blau: der schwerste',
      'rank.title': 'Fortschritt pro Übung',
      'rank.aria': 'Rangliste sortieren',
      'rank.desc': 'Größter Zuwachs',
      'rank.asc': 'Geringster',
      'rank.freq': 'Am häufigsten',
      'rank.name': 'A–Z',
      'rank.note':
        'Entwicklung des geschätzten 1RM (erste 3 vs. letzte 3 Workouts) · Übungen mit 12 Workouts oder mehr',
      'privacy.title': 'Deine Daten bleiben bei dir',
      'privacy.1':
        '<b>Alles läuft in deinem Browser.</b> Kein Server, kein Konto, keine Cookies, keine Besucherstatistik.',
      'privacy.2':
        '<b>Nur eine Website wird kontaktiert: api.hevyapp.com</b>, um deine Workouts mit deinem Schlüssel zu lesen. Der Browser blockiert jede andere Verbindung (Content-Security-Policy-Regel, im Quellcode sichtbar).',
      'privacy.3':
        '<b>Dein Schlüssel und deine Workouts bleiben auf diesem Gerät</b> und werden beim Schließen des Tabs gelöscht, außer du setzt das Häkchen bei „Merken“. Der Button ⚙ → „Alles löschen“ entfernt sie.',
      'privacy.4':
        '<b>Die Seite liest nur.</b> Ein Hevy-Schlüssel kann ein Konto auch ändern: Sicherheitshalber kannst du ihn danach in Hevy neu erzeugen.',
      'privacy.5': `<b>Open Source</b> auf <a href="${REPO}" target="_blank" rel="noopener noreferrer">GitHub</a>: Du kannst den Code lesen oder herunterladen und selbst nutzen.`,
      'privacy.6':
        'Wie bei jeder Website sieht der Hoster (GitHub Pages) die IP-Adressen der Besucher; der Autor der Seite hat keinen Zugriff darauf.',
      foot: 'Inoffizielles Tool, nicht mit Hevy verbunden. Geschätztes 1RM nach der Epley-Formel (Gewicht × (1 + Wdh. / 30)), für Sätze mit 1 bis 12 Wdh. Aufwärmsätze ausgeschlossen. Die Werte sind Schätzungen, keine getesteten Maximalwerte.',
      'key.title': 'Hevy-API-Schlüssel',
      'key.where':
        'In der Hevy-App (Pro-Abo erforderlich): Einstellungen → Developer. Der Schlüssel verlässt dein Gerät nur, um an api.hevyapp.com gesendet zu werden.',
      'key.placeholderSaved': 'Schlüssel bereits eingegeben · anderen eingeben',
      'key.remember': 'Schlüssel und Workouts auf diesem Gerät merken',
      'key.warn':
        'Ohne dieses Häkchen wird beim Schließen des Tabs alles gelöscht. Ein Hevy-Schlüssel kann dein Konto auch ändern: Diese Seite liest nur, aber du kannst deinen Schlüssel danach in Hevy neu erzeugen.',
      'key.forget': 'Alles löschen',
      'key.cancel': 'Abbrechen',
      'key.save': 'Speichern und synchronisieren',
      'eq.barbell': 'Langhantel',
      'eq.dumbbell': 'Kurzhantel',
      'eq.cable': 'Kabelzug',
      'eq.machine': 'Maschine',
      'eq.weighted': 'Mit Gewicht',
    },

    it: {
      'meta.title': 'Diario di allenamento',
      'meta.description':
        'Le tue statistiche Hevy, chiare: progressi, record, costanza. Tutto avviene nel tuo browser; nessun dato viene raccolto.',
      'title.html': 'Diario di <span>allenamento</span>',
      'sync.button': 'Sincronizza Hevy',
      'sync.key': 'Chiave API di Hevy',
      'sync.unit': 'Unità di peso',
      'sync.lang': 'Lingua',
      'sync.privacyLink': 'I tuoi dati restano con te →',
      'sync.demo': 'Demo con allenamenti fittizi · sincronizza Hevy per vedere i tuoi',
      'sync.synced': 'I tuoi dati Hevy · sincronizzati il {date} alle {time}',
      'sync.tabOnly': ' · cancellati alla chiusura della scheda',
      'sync.connecting': 'Connessione a Hevy…',
      'sync.reading': 'Lettura degli allenamenti Hevy… {n}/{total}',
      'sync.done': '{n} allenamenti caricati · aggiornamento della pagina…',
      'sync.checkKey': ' Controlla la chiave.',
      'err.auth': 'Hevy ha rifiutato la chiave API.',
      'err.noKey': 'Nessuna chiave API.',
      'err.http': 'Hevy ha risposto {status}.',
      'err.empty': 'Nessun allenamento con pesi trovato su questo account.',
      'err.storage': 'Il browser non riesce a salvare i dati (spazio pieno o navigazione privata).',
      'err.network': 'Impossibile raggiungere Hevy (sei online?).',
      'stats.sessions': 'allenamenti',
      'stats.tonnes': 'tonnellate sollevate',
      'stats.klb': 'migliaia di lb sollevate',
      'stats.sets': 'serie',
      'stats.hours': 'ore',
      'stats.perWeek': 'allenamenti / sett.',
      'cal.title': 'Costanza',
      'cal.less': 'meno',
      'cal.more': 'più volume',
      'cal.aria': 'Calendario degli allenamenti per giorno',
      'cal.days': 'L,,M,,V,,',
      'cal.lifted': '{v} {u} sollevati',
      'cal.rest': 'riposo',
      'list.title': 'Esercizi',
      'list.search': 'Cerca un esercizio',
      'list.sortAria': 'Ordina gli esercizi',
      'list.reverse': 'Inverti ordine',
      'sort.freq': 'Più praticati',
      'sort.prog': 'Progresso (%)',
      'sort.best': 'Record',
      'sort.vol': 'Volume totale',
      'sort.recent': 'Ultimo allenamento',
      'sort.name': 'Nome (A–Z)',
      'list.empty': 'Nessun esercizio trovato.',
      'list.nSessions': '{n} allenamenti',
      'ago.today': 'oggi',
      'ago.yesterday': 'ieri',
      'ago.days': '{n} giorni fa',
      'ex.range': '{n} allenamenti · {from} → {to}',
      'kpi.best': 'Record 1RM stimato',
      'kpi.current': 'Livello attuale',
      'kpi.vsStart': 'vs inizio ({v})',
      'kpi.heaviest': 'Carico più pesante',
      'kpi.reps': '× {n} rip.',
      'kpi.volume': 'Volume totale',
      'kpi.sets': '{n} serie',
      'kpi.rpe': 'RPE medio {v}',
      'metric.aria': 'Misura',
      'metric.e': '1RM stimato',
      'metric.w': 'Carico max',
      'metric.v': 'Volume',
      'metric.p': 'RPE',
      'metric.pLong': 'RPE medio',
      'range.aria': 'Periodo',
      'range.all': 'Tutto',
      'range.6m': '6 mesi',
      'range.3m': '3 mesi',
      'chart.few': 'Non ci sono abbastanza allenamenti in questo periodo.',
      'chart.aria': '{metric} di {name} nel tempo',
      'chart.records': 'nuovo record ({n})',
      'chart.avg': 'linea spessa: media mobile su {n} allenamenti',
      'chart.in': ' in {u}',
      'tip.record': '● nuovo record',
      'tip.heavy': 'serie più pesante {w} × {r}',
      'tip.sets': '{n} serie',
      'hist.title': 'Ultimi allenamenti',
      'hist.note': 'serie allenanti · in blu: la più pesante',
      'rank.title': 'Progressi per esercizio',
      'rank.aria': 'Ordina la classifica',
      'rank.desc': 'Maggiore crescita',
      'rank.asc': 'Minore',
      'rank.freq': 'Più praticati',
      'rank.name': 'A–Z',
      'rank.note':
        'evoluzione del 1RM stimato (primi 3 vs ultimi 3 allenamenti) · esercizi con almeno 12 allenamenti',
      'privacy.title': 'I tuoi dati restano con te',
      'privacy.1':
        '<b>Tutto avviene nel tuo browser.</b> Nessun server, nessun account, nessun cookie, nessuna statistica sulle visite.',
      'privacy.2':
        '<b>Un solo sito contattato: api.hevyapp.com</b>, per leggere i tuoi allenamenti con la tua chiave. Il browser blocca ogni altra connessione (regola Content-Security-Policy, visibile nel codice sorgente).',
      'privacy.3':
        '<b>La tua chiave e i tuoi allenamenti restano su questo dispositivo</b> e vengono cancellati alla chiusura della scheda, a meno che tu non spunti «Ricorda». Il pulsante ⚙ → «Cancella tutto» li elimina.',
      'privacy.4':
        '<b>La pagina legge soltanto.</b> Una chiave Hevy permette anche di modificare un account: per prudenza, puoi rigenerarla in Hevy dopo l’uso.',
      'privacy.5': `<b>Codice aperto</b> su <a href="${REPO}" target="_blank" rel="noopener noreferrer">GitHub</a>: puoi leggerlo, oppure scaricarlo e usarlo per conto tuo.`,
      'privacy.6':
        'Come per ogni sito, l’hosting (GitHub Pages) vede gli indirizzi IP dei visitatori; l’autore della pagina non vi ha accesso.',
      foot: 'Strumento non ufficiale, non affiliato a Hevy. 1RM stimato con la formula di Epley (peso × (1 + rip. / 30)), su serie da 1 a 12 ripetizioni. Riscaldamento escluso. Sono stime, non massimali testati.',
      'key.title': 'Chiave API di Hevy',
      'key.where':
        'Nell’app Hevy (abbonamento Pro richiesto): Impostazioni → Developer. La chiave lascia il tuo dispositivo solo per essere inviata a api.hevyapp.com.',
      'key.placeholderSaved': 'Chiave già inserita · inseriscine un’altra',
      'key.remember': 'Ricorda la chiave e gli allenamenti su questo dispositivo',
      'key.warn':
        'Senza questa casella, tutto viene cancellato alla chiusura della scheda. Una chiave Hevy permette anche di modificare il tuo account: questa pagina legge soltanto, ma puoi rigenerare la chiave in Hevy dopo l’uso.',
      'key.forget': 'Cancella tutto',
      'key.cancel': 'Annulla',
      'key.save': 'Salva e sincronizza',
      'eq.barbell': 'Bilanciere',
      'eq.dumbbell': 'Manubrio',
      'eq.cable': 'Cavo',
      'eq.machine': 'Macchina',
      'eq.weighted': 'Zavorrato',
    },

    pt: {
      'meta.title': 'Diário de treino',
      'meta.description':
        'Suas estatísticas do Hevy, claras: progresso, recordes, constância. Tudo acontece no seu navegador; nenhum dado é coletado.',
      'title.html': 'Diário de <span>treino</span>',
      'sync.button': 'Sincronizar Hevy',
      'sync.key': 'Chave de API do Hevy',
      'sync.unit': 'Unidade de peso',
      'sync.lang': 'Idioma',
      'sync.privacyLink': 'Seus dados ficam com você →',
      'sync.demo': 'Demo com treinos fictícios · sincronize o Hevy para ver os seus',
      'sync.synced': 'Seus dados do Hevy · sincronizado em {date} às {time}',
      'sync.tabOnly': ' · apagados ao fechar a aba',
      'sync.connecting': 'Conectando ao Hevy…',
      'sync.reading': 'Lendo treinos do Hevy… {n}/{total}',
      'sync.done': '{n} treinos carregados · atualizando a página…',
      'sync.checkKey': ' Verifique sua chave.',
      'err.auth': 'O Hevy recusou a chave de API.',
      'err.noKey': 'Nenhuma chave de API.',
      'err.http': 'O Hevy respondeu {status}.',
      'err.empty': 'Nenhum treino com carga encontrado nesta conta.',
      'err.storage':
        'O navegador não conseguiu guardar os dados (armazenamento cheio ou navegação privada).',
      'err.network': 'Não foi possível acessar o Hevy (você está online?).',
      'stats.sessions': 'treinos',
      'stats.tonnes': 'toneladas levantadas',
      'stats.klb': 'mil lb levantadas',
      'stats.sets': 'séries',
      'stats.hours': 'horas',
      'stats.perWeek': 'treinos / semana',
      'cal.title': 'Constância',
      'cal.less': 'menos',
      'cal.more': 'mais volume',
      'cal.aria': 'Calendário de treinos por dia',
      'cal.days': 'Seg,,Qua,,Sex,,',
      'cal.lifted': '{v} {u} levantados',
      'cal.rest': 'descanso',
      'list.title': 'Exercícios',
      'list.search': 'Buscar exercício',
      'list.sortAria': 'Ordenar exercícios',
      'list.reverse': 'Inverter ordem',
      'sort.freq': 'Mais praticados',
      'sort.prog': 'Progresso (%)',
      'sort.best': 'Recorde',
      'sort.vol': 'Volume total',
      'sort.recent': 'Último treino',
      'sort.name': 'Nome (A–Z)',
      'list.empty': 'Nenhum exercício encontrado.',
      'list.nSessions': '{n} treinos',
      'ago.today': 'hoje',
      'ago.yesterday': 'ontem',
      'ago.days': 'há {n} dias',
      'ex.range': '{n} treinos · {from} → {to}',
      'kpi.best': 'Recorde de 1RM estimado',
      'kpi.current': 'Nível atual',
      'kpi.vsStart': 'vs início ({v})',
      'kpi.heaviest': 'Carga mais pesada',
      'kpi.reps': '× {n} reps',
      'kpi.volume': 'Volume total',
      'kpi.sets': '{n} séries',
      'kpi.rpe': 'RPE médio {v}',
      'metric.aria': 'Medida',
      'metric.e': '1RM estimado',
      'metric.w': 'Carga máx.',
      'metric.v': 'Volume',
      'metric.p': 'RPE',
      'metric.pLong': 'RPE médio',
      'range.aria': 'Período',
      'range.all': 'Tudo',
      'range.6m': '6 meses',
      'range.3m': '3 meses',
      'chart.few': 'Treinos insuficientes neste período.',
      'chart.aria': '{metric} de {name} ao longo do tempo',
      'chart.records': 'novo recorde ({n})',
      'chart.avg': 'linha grossa: média móvel de {n} treinos',
      'chart.in': ' em {u}',
      'tip.record': '● novo recorde',
      'tip.heavy': 'série mais pesada {w} × {r}',
      'tip.sets': '{n} séries',
      'hist.title': 'Últimos treinos',
      'hist.note': 'séries válidas · em azul: a mais pesada',
      'rank.title': 'Progresso por exercício',
      'rank.aria': 'Ordenar o ranking',
      'rank.desc': 'Maior alta',
      'rank.asc': 'Menor',
      'rank.freq': 'Mais praticados',
      'rank.name': 'A–Z',
      'rank.note':
        'evolução do 1RM estimado (3 primeiros vs 3 últimos treinos) · exercícios com 12 treinos ou mais',
      'privacy.title': 'Seus dados ficam com você',
      'privacy.1':
        '<b>Tudo acontece no seu navegador.</b> Sem servidor, sem conta, sem cookies, sem estatísticas de visitas.',
      'privacy.2':
        '<b>Um único site contatado: api.hevyapp.com</b>, para ler seus treinos com sua chave. O navegador bloqueia qualquer outra conexão (regra Content-Security-Policy, visível no código-fonte).',
      'privacy.3':
        '<b>Sua chave e seus treinos ficam neste dispositivo</b> e são apagados ao fechar a aba, a menos que você marque “Lembrar”. O botão ⚙ → “Apagar tudo” os remove.',
      'privacy.4':
        '<b>A página só lê.</b> Uma chave do Hevy também permite alterar uma conta: por precaução, você pode gerar uma nova no Hevy depois.',
      'privacy.5': `<b>Código aberto</b> no <a href="${REPO}" target="_blank" rel="noopener noreferrer">GitHub</a>: você pode lê-lo, ou baixá-lo e usá-lo por conta própria.`,
      'privacy.6':
        'Como em qualquer site, a hospedagem (GitHub Pages) vê os endereços IP dos visitantes; o autor da página não tem acesso a eles.',
      foot: 'Ferramenta não oficial, sem vínculo com o Hevy. 1RM estimado pela fórmula de Epley (carga × (1 + reps / 30)), em séries de 1 a 12 repetições. Aquecimentos excluídos. São estimativas, não máximos testados.',
      'key.title': 'Chave de API do Hevy',
      'key.where':
        'No app Hevy (assinatura Pro necessária): Configurações → Developer. A chave só sai do seu dispositivo para ser enviada a api.hevyapp.com.',
      'key.placeholderSaved': 'Chave já informada · digite outra',
      'key.remember': 'Lembrar a chave e os treinos neste dispositivo',
      'key.warn':
        'Sem esta opção, tudo é apagado ao fechar a aba. Uma chave do Hevy também permite alterar sua conta: esta página só lê, mas você pode gerar uma nova chave no Hevy depois.',
      'key.forget': 'Apagar tudo',
      'key.cancel': 'Cancelar',
      'key.save': 'Salvar e sincronizar',
      'eq.barbell': 'Barra',
      'eq.dumbbell': 'Halter',
      'eq.cable': 'Polia',
      'eq.machine': 'Máquina',
      'eq.weighted': 'Com peso',
    },
  };

  /* Format des dates et des nombres pour chaque langue */
  const LOCALES = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE', it: 'it-IT', pt: 'pt-BR' };
  /* Nom de chaque langue dans le menu */
  const NAMES = {
    fr: 'Français',
    en: 'English',
    es: 'Español',
    de: 'Deutsch',
    it: 'Italiano',
    pt: 'Português',
  };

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
  const nav = navigator.language || '';
  /* Format régional du navigateur s'il correspond à la langue affichée (en-GB, pt-PT…) */
  let locale = LOCALES[lang] || lang;
  try {
    if (
      nav.slice(0, 2).toLowerCase() === lang &&
      Intl.DateTimeFormat.supportedLocalesOf([nav]).length
    )
      locale = nav;
  } catch (e) {}
  /* Unité proposée tant que Hevy n'a pas donné celle du profil : livres aux États-Unis */
  const defaultUnit = /-(US|LR|MM)$/i.test(nav) ? 'lb' : 'kg';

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

  return { lang, locale, defaultUnit, names: NAMES, t, apply, setLang };
})();
