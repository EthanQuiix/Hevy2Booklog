/* Données de démonstration : séances FICTIVES, générées dans le navigateur au format de l'API Hevy.
   Elles passent par la même conversion que les vraies données. Aucune donnée réelle n'est incluse. */
window.DEMO_WORKOUTS = function () {
  let seed = 20240917;
  const rand = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const noise = (a) => (rand() * 2 - 1) * a;
  /* [[noms : fr, en, es, de, it, pt], charge de départ (kg), gain sur la période (kg), pas de charge, séries] */
  const PLAN = {
    'Upper A': [
      [
        [
          'Développé Couché (Barre)',
          'Bench Press (Barbell)',
          'Press de banca (Barra)',
          'Bankdrücken (Langhantel)',
          'Panca piana (Bilanciere)',
          'Supino reto (Barra)',
        ],
        60,
        22.5,
        2.5,
        3,
      ],
      [
        [
          'Rowing Penché (Barre)',
          'Bent Over Row (Barbell)',
          'Remo inclinado (Barra)',
          'Vorgebeugtes Rudern (Langhantel)',
          'Rematore (Bilanciere)',
          'Remada curvada (Barra)',
        ],
        50,
        20,
        2.5,
        3,
      ],
      [
        [
          'Développé Militaire (Haltère)',
          'Shoulder Press (Dumbbell)',
          'Press de hombros (Mancuerna)',
          'Schulterdrücken (Kurzhantel)',
          'Lento avanti (Manubrio)',
          'Desenvolvimento (Halter)',
        ],
        16,
        8,
        2,
        3,
      ],
      [
        [
          'Tirage Vertical (Poulie)',
          'Lat Pulldown (Cable)',
          'Jalón al pecho (Polea)',
          'Latziehen (Kabelzug)',
          'Lat machine (Cavo)',
          'Puxada frontal (Polia)',
        ],
        50,
        17.5,
        2.5,
        3,
      ],
      [
        [
          'Curl Biceps (Haltère)',
          'Bicep Curl (Dumbbell)',
          'Curl de bíceps (Mancuerna)',
          'Bizepscurl (Kurzhantel)',
          'Curl bicipiti (Manubrio)',
          'Rosca direta (Halter)',
        ],
        10,
        6,
        2,
        3,
      ],
      [
        [
          'Extension Triceps (Poulie)',
          'Triceps Pushdown (Cable)',
          'Extensión de tríceps (Polea)',
          'Trizepsdrücken (Kabelzug)',
          'Pushdown tricipiti (Cavo)',
          'Tríceps na polia (Polia)',
        ],
        20,
        10,
        2.5,
        3,
      ],
    ],
    'Lower A': [
      [
        [
          'Squat (Barre)',
          'Squat (Barbell)',
          'Sentadilla (Barra)',
          'Kniebeuge (Langhantel)',
          'Squat (Bilanciere)',
          'Agachamento (Barra)',
        ],
        70,
        35,
        2.5,
        4,
      ],
      [
        [
          'Soulevé de Terre Roumain (Barre)',
          'Romanian Deadlift (Barbell)',
          'Peso muerto rumano (Barra)',
          'Rumänisches Kreuzheben (Langhantel)',
          'Stacco rumeno (Bilanciere)',
          'Levantamento terra romeno (Barra)',
        ],
        60,
        30,
        2.5,
        3,
      ],
      [
        [
          'Presse à Cuisses (Machine)',
          'Leg Press (Machine)',
          'Prensa de piernas (Máquina)',
          'Beinpresse (Maschine)',
          'Leg press (Macchina)',
          'Leg press (Máquina)',
        ],
        120,
        60,
        5,
        3,
      ],
      [
        [
          'Leg Curl Assis (Machine)',
          'Seated Leg Curl (Machine)',
          'Curl femoral sentado (Máquina)',
          'Beinbeuger sitzend (Maschine)',
          'Leg curl seduto (Macchina)',
          'Mesa flexora sentada (Máquina)',
        ],
        35,
        15,
        2.5,
        3,
      ],
      [
        [
          'Mollets Debout (Machine)',
          'Standing Calf Raise (Machine)',
          'Elevación de talones de pie (Máquina)',
          'Wadenheben stehend (Maschine)',
          'Calf raise in piedi (Macchina)',
          'Panturrilha em pé (Máquina)',
        ],
        60,
        25,
        5,
        3,
      ],
    ],
    'Upper B': [
      [
        [
          'Développé Incliné (Haltère)',
          'Incline Bench Press (Dumbbell)',
          'Press inclinado (Mancuerna)',
          'Schrägbankdrücken (Kurzhantel)',
          'Panca inclinata (Manubrio)',
          'Supino inclinado (Halter)',
        ],
        20,
        8,
        2,
        3,
      ],
      [
        [
          'Rowing Assis (Machine)',
          'Seated Row (Machine)',
          'Remo sentado (Máquina)',
          'Rudern sitzend (Maschine)',
          'Pulley basso (Macchina)',
          'Remada sentada (Máquina)',
        ],
        55,
        22.5,
        2.5,
        3,
      ],
      [
        [
          'Élévation Latérale (Haltère)',
          'Lateral Raise (Dumbbell)',
          'Elevación lateral (Mancuerna)',
          'Seitheben (Kurzhantel)',
          'Alzate laterali (Manubrio)',
          'Elevação lateral (Halter)',
        ],
        8,
        4,
        2,
        3,
      ],
      [
        [
          'Tirage Poitrine Prise Serrée (Poulie)',
          'Close Grip Lat Pulldown (Cable)',
          'Jalón agarre cerrado (Polea)',
          'Latziehen enger Griff (Kabelzug)',
          'Lat machine presa stretta (Cavo)',
          'Puxada pegada fechada (Polia)',
        ],
        45,
        15,
        2.5,
        3,
      ],
      [
        [
          'Curl Marteau (Haltère)',
          'Hammer Curl (Dumbbell)',
          'Curl martillo (Mancuerna)',
          'Hammercurl (Kurzhantel)',
          'Curl a martello (Manubrio)',
          'Rosca martelo (Halter)',
        ],
        12,
        6,
        2,
        3,
      ],
      [
        [
          'Barre au Front (Barre)',
          'Skullcrusher (Barbell)',
          'Press francés (Barra)',
          'French Press (Langhantel)',
          'French press (Bilanciere)',
          'Tríceps testa (Barra)',
        ],
        25,
        10,
        2.5,
        3,
      ],
    ],
    'Lower B': [
      [
        [
          'Soulevé de Terre (Barre)',
          'Deadlift (Barbell)',
          'Peso muerto (Barra)',
          'Kreuzheben (Langhantel)',
          'Stacco da terra (Bilanciere)',
          'Levantamento terra (Barra)',
        ],
        90,
        40,
        2.5,
        3,
      ],
      [
        [
          'Hack Squat (Machine)',
          'Hack Squat (Machine)',
          'Sentadilla hack (Máquina)',
          'Hackenschmidt-Kniebeuge (Maschine)',
          'Hack squat (Macchina)',
          'Agachamento hack (Máquina)',
        ],
        60,
        40,
        5,
        3,
      ],
      [
        [
          'Fentes Bulgares (Haltère)',
          'Bulgarian Split Squat (Dumbbell)',
          'Sentadilla búlgara (Mancuerna)',
          'Bulgarische Kniebeuge (Kurzhantel)',
          'Affondi bulgari (Manubrio)',
          'Agachamento búlgaro (Halter)',
        ],
        12,
        10,
        2,
        3,
      ],
      [
        [
          'Extension Jambes (Machine)',
          'Leg Extension (Machine)',
          'Extensión de piernas (Máquina)',
          'Beinstrecker (Maschine)',
          'Leg extension (Macchina)',
          'Cadeira extensora (Máquina)',
        ],
        40,
        25,
        2.5,
        3,
      ],
      [
        [
          'Crunch (Poulie)',
          'Cable Crunch (Cable)',
          'Crunch en polea (Polea)',
          'Kabel-Crunch (Kabelzug)',
          'Crunch al cavo (Cavo)',
          'Abdominal na polia (Polia)',
        ],
        30,
        15,
        2.5,
        3,
      ],
    ],
  };
  const STALL = new Set(['Lateral Raise (Dumbbell)', 'Skullcrusher (Barbell)']);
  const DAYS = [
    ['Upper A', 0],
    ['Lower A', 1],
    ['Upper B', 3],
    ['Lower B', 5],
  ]; /* lun, mar, jeu, sam */
  const WEEKS = 40,
    end = new Date();
  end.setHours(18, 0, 0, 0);
  const start = new Date(end);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - (WEEKS - 1) * 7);
  const out = [];
  let id = 0;
  for (let wk = 0; wk < WEEKS; wk++) {
    const off = wk === 14 || wk === 15 || wk === 31; /* vacances */
    const deload =
      wk % 8 === 7 && wk < WEEKS - 2; /* semaine plus légère, jamais en toute fin de démo */
    for (const [title, dow] of DAYS) {
      if (off || rand() < 0.07) continue; /* séance sautée */
      const t0 = new Date(start);
      t0.setDate(start.getDate() + wk * 7 + dow);
      t0.setMinutes(Math.floor(rand() * 50));
      if (t0 > end) continue;
      const exercises = PLAN[title].map(([names, base, gain, step, nsets], i) => {
        const name = names[Math.max(0, ['fr', 'en', 'es', 'de', 'it', 'pt'].indexOf(I18N.lang))];
        /* progression rapide puis plus lente ; quelques exercices plafonnent, pour montrer la stagnation */
        const prog = STALL.has(names[1])
          ? Math.min(1, wk / (WEEKS * 0.5))
          : Math.sqrt(wk / (WEEKS - 1));
        let w = base + gain * prog + noise(step * 0.6);
        if (deload) w *= 0.85;
        w = Math.max(step, Math.round(w / step) * step);
        const reps = 6 + Math.floor(rand() * 5);
        return {
          index: i,
          title: name,
          exercise_template_id: 'demo-' + names[1],
          sets: [
            {
              index: 0,
              type: 'warmup',
              weight_kg: Math.round((w * 0.5) / step) * step,
              reps: 10,
              rpe: null,
            },
            ...Array.from({ length: nsets }, (_, j) => ({
              index: j + 1,
              type: 'normal',
              weight_kg: w,
              reps: Math.max(4, reps - (j > 1 && rand() < 0.4 ? 1 : 0)),
              rpe: deload ? 7 : Math.min(10, 7.5 + Math.round(rand() * 4) / 2 + j * 0.5),
            })),
          ],
        };
      });
      const t1 = new Date(t0.getTime() + (48 + Math.floor(rand() * 30)) * 6e4);
      out.push({
        id: 'demo-' + id++,
        title,
        routine_id: 'demo-' + title,
        start_time: t0.toISOString(),
        end_time: t1.toISOString(),
        exercises,
      });
    }
  }
  return out;
};

/* Groupes musculaires et matériel des exercices de la démo (format des modèles Hevy),
   et poids de corps fictif qui baisse doucement. */
window.DEMO_EXTRA = function () {
  const M = {
    'Bench Press (Barbell)': ['chest', ['triceps', 'shoulders'], 'barbell'],
    'Bent Over Row (Barbell)': ['upper_back', ['lats', 'biceps'], 'barbell'],
    'Shoulder Press (Dumbbell)': ['shoulders', ['triceps'], 'dumbbell'],
    'Lat Pulldown (Cable)': ['lats', ['upper_back', 'biceps'], 'machine'],
    'Bicep Curl (Dumbbell)': ['biceps', [], 'dumbbell'],
    'Triceps Pushdown (Cable)': ['triceps', [], 'machine'],
    'Squat (Barbell)': ['quadriceps', ['glutes', 'hamstrings'], 'barbell'],
    'Romanian Deadlift (Barbell)': ['hamstrings', ['glutes', 'lower_back'], 'barbell'],
    'Leg Press (Machine)': ['quadriceps', ['glutes'], 'machine'],
    'Seated Leg Curl (Machine)': ['hamstrings', [], 'machine'],
    'Standing Calf Raise (Machine)': ['calves', [], 'machine'],
    'Incline Bench Press (Dumbbell)': ['chest', ['shoulders', 'triceps'], 'dumbbell'],
    'Seated Row (Machine)': ['upper_back', ['lats', 'biceps'], 'machine'],
    'Lateral Raise (Dumbbell)': ['shoulders', [], 'dumbbell'],
    'Close Grip Lat Pulldown (Cable)': ['lats', ['upper_back', 'biceps'], 'machine'],
    'Hammer Curl (Dumbbell)': ['biceps', ['forearms'], 'dumbbell'],
    'Skullcrusher (Barbell)': ['triceps', [], 'barbell'],
    'Deadlift (Barbell)': ['glutes', ['hamstrings', 'lower_back', 'traps'], 'barbell'],
    'Hack Squat (Machine)': ['quadriceps', ['glutes'], 'machine'],
    'Bulgarian Split Squat (Dumbbell)': ['quadriceps', ['glutes', 'hamstrings'], 'dumbbell'],
    'Leg Extension (Machine)': ['quadriceps', [], 'machine'],
    'Cable Crunch (Cable)': ['abdominals', [], 'machine'],
  };
  const templates = {};
  Object.entries(M).forEach(([name, [m, m2, eq]]) => {
    templates['demo-' + name] = {
      id: 'demo-' + name,
      primary_muscle_group: m,
      secondary_muscle_groups: m2,
      equipment: eq,
    };
  });
  const bw = [];
  const d = new Date();
  for (let i = 0; i < 20; i++) {
    const t = new Date(d);
    t.setDate(d.getDate() - (19 - i) * 14);
    bw.push({
      date: t.toISOString().slice(0, 10),
      weight_kg: Math.round((84 - i * 0.25) * 10) / 10,
    });
  }
  /* routines de la démo, rangées dans un programme (dossier Hevy) */
  const routines = {};
  ['Upper A', 'Lower A', 'Upper B', 'Lower B'].forEach(
    (t) => (routines['demo-' + t] = { id: 'demo-' + t, title: t, folder_id: 1 })
  );
  return { templates, bw, routines, folders: { 1: 'Upper / Lower' } };
};
