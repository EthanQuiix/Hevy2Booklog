/* Données de démonstration : séances FICTIVES, générées dans le navigateur au format de l'API Hevy.
   Elles passent par la même conversion que les vraies données. Aucune donnée réelle n'est incluse. */
window.DEMO_WORKOUTS = function () {
  let seed = 20240917;
  const rand = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const noise = (a) => (rand() * 2 - 1) * a;
  /* [nom, charge de départ (kg), gain sur la période (kg), pas de charge, séries] */
  const PLAN = {
    'Upper A': [
      ['Développé Couché (Barre)', 60, 22.5, 2.5, 3],
      ['Rowing Penché (Barre)', 50, 20, 2.5, 3],
      ['Développé Militaire (Haltère)', 16, 8, 2, 3],
      ['Tirage Vertical (Poulie)', 50, 17.5, 2.5, 3],
      ['Curl Biceps (Haltère)', 10, 6, 2, 3],
      ['Extension Triceps (Poulie)', 20, 10, 2.5, 3],
    ],
    'Lower A': [
      ['Squat (Barre)', 70, 35, 2.5, 4],
      ['Soulevé de Terre Roumain (Barre)', 60, 30, 2.5, 3],
      ['Presse à Cuisses (Machine)', 120, 60, 5, 3],
      ['Leg Curl Assis (Machine)', 35, 15, 2.5, 3],
      ['Mollets Debout (Machine)', 60, 25, 5, 3],
    ],
    'Upper B': [
      ['Développé Incliné (Haltère)', 20, 8, 2, 3],
      ['Rowing Assis (Machine)', 55, 22.5, 2.5, 3],
      ['Élévation Latérale (Haltère)', 8, 4, 2, 3],
      ['Tirage Poitrine Prise Serrée (Poulie)', 45, 15, 2.5, 3],
      ['Curl Marteau (Haltère)', 12, 6, 2, 3],
      ['Barre au Front (Barre)', 25, 10, 2.5, 3],
    ],
    'Lower B': [
      ['Soulevé de Terre (Barre)', 90, 40, 2.5, 3],
      ['Hack Squat (Machine)', 60, 40, 5, 3],
      ['Fentes Bulgares (Haltère)', 12, 10, 2, 3],
      ['Extension Jambes (Machine)', 40, 25, 2.5, 3],
      ['Crunch (Poulie)', 30, 15, 2.5, 3],
    ],
  };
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
    const deload = wk % 8 === 7; /* semaine plus légère */
    for (const [title, dow] of DAYS) {
      if (off || rand() < 0.07) continue; /* séance sautée */
      const t0 = new Date(start);
      t0.setDate(start.getDate() + wk * 7 + dow);
      t0.setMinutes(Math.floor(rand() * 50));
      if (t0 > end) continue;
      const exercises = PLAN[title].map(([name, base, gain, step, nsets], i) => {
        const prog = Math.sqrt(wk / (WEEKS - 1)); /* progression rapide puis plus lente */
        let w = base + gain * prog + noise(step * 0.6);
        if (deload) w *= 0.85;
        w = Math.max(step, Math.round(w / step) * step);
        const reps = 6 + Math.floor(rand() * 5);
        return {
          index: i,
          title: name,
          exercise_template_id: 'demo-' + name,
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
        start_time: t0.toISOString(),
        end_time: t1.toISOString(),
        exercises,
      });
    }
  }
  return out;
};
