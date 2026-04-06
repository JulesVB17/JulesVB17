// UTMB Julian Alps 120K — Training Data for Jules
// 124km | 5.893m D+ | 18 september 2026 | Start 21:00

const RACE_INFO = {
  name: "UTMB Julian Alps 120K",
  date: "2026-09-18",
  startTime: "21:00",
  distance: 124,
  elevation: 5893,
  cutoff: "32 uur",
  location: "Radovljica, Slovenië"
};

const SESSION_TYPES = {
  "easy": { emoji: "🟢", label: "Easy", color: "#22c55e" },
  "medium": { emoji: "🟠", label: "Medium/Tempo", color: "#f97316" },
  "hard": { emoji: "🔴", label: "Hard/Heuvels", color: "#ef4444" },
  "long": { emoji: "🔵", label: "Lange run", color: "#3b82f6" },
  "gym": { emoji: "🟣", label: "Gym", color: "#a855f7" },
  "bike": { emoji: "🚴", label: "Fiets", color: "#06b6d4" },
  "rest": { emoji: "⚪", label: "Rust", color: "#9ca3af" },
  "race": { emoji: "🏁", label: "Race", color: "#fbbf24" }
};

const TRAINING_PLAN = [
  // FASE: FUNDAMENT
  {
    week: 1, phase: "FUNDAMENT", dates: "06 Apr – 12 Apr", totalKm: 41, totalElevation: 250,
    note: "Rustig opbouwen. Cadence focus: korte pasjes.",
    days: [
      { day: "Ma", date: "2026-04-06", type: "easy", title: "Easy run", desc: "10km easy. Cadence tellen: doel 80 stappen/min.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-04-07", type: "rest", title: "Rust", desc: "Renswoude. Foam roll.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-04-08", type: "hard", title: "Heuvels", desc: "8km met 3x 2 min bergop, jog terug. ~100m hoogte.", km: 8, elevation: 100 },
      { day: "Do", date: "2026-04-09", type: "rest", title: "Rust", desc: "Renswoude. 15 min core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-04-10", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-04-11", type: "long", title: "Lange run", desc: "15km. ~150m hoogte.", km: 15, elevation: 150 },
      { day: "Zo", date: "2026-04-12", type: "gym", title: "Gym", desc: "Squats 4x8, RDL 3x10, step-ups 3x10, core.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 2, phase: "FUNDAMENT", dates: "13 Apr – 19 Apr", totalKm: 51, totalElevation: 400,
    note: "Intro heuvels. Langer weekend.",
    days: [
      { day: "Ma", date: "2026-04-13", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-04-14", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-04-15", type: "hard", title: "Heuvels", desc: "10km met 4x 2 min bergop. ~150m hoogte.", km: 10, elevation: 150 },
      { day: "Do", date: "2026-04-16", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-04-17", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-04-18", type: "long", title: "Lange run", desc: "18km. ~250m hoogte.", km: 18, elevation: 250 },
      { day: "Zo", date: "2026-04-19", type: "gym", title: "Gym + easy", desc: "Gym + 5km easy jog.", km: 5, elevation: 0 }
    ]
  },
  {
    week: 3, phase: "FUNDAMENT", dates: "20 Apr – 26 Apr", totalKm: 34, totalElevation: 0,
    note: "RECOVERY WEEK. Rustig.",
    days: [
      { day: "Ma", date: "2026-04-20", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-04-21", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-04-22", type: "easy", title: "Easy run", desc: "8km easy. Relaxed.", km: 8, elevation: 0 },
      { day: "Do", date: "2026-04-23", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-04-24", type: "easy", title: "Easy run", desc: "6km easy.", km: 6, elevation: 0 },
      { day: "Za", date: "2026-04-25", type: "long", title: "Lange run", desc: "12km. Vlak. Relaxed.", km: 12, elevation: 0 },
      { day: "Zo", date: "2026-04-26", type: "gym", title: "Gym light", desc: "Gym light + stretch.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 4, phase: "FUNDAMENT", dates: "27 Apr – 03 May", totalKm: 45, totalElevation: 550,
    note: "Volume omhoog. Eerste serieuze long run.",
    days: [
      { day: "Ma", date: "2026-04-27", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-04-28", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-04-29", type: "hard", title: "Heuvels", desc: "10km met 5x 2 min bergop. ~200m hoogte.", km: 10, elevation: 200 },
      { day: "Do", date: "2026-04-30", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-05-01", type: "bike", title: "Fietsen", desc: "60km fietsen.", km: 0, elevation: 0 },
      { day: "Za", date: "2026-05-02", type: "long", title: "Lange run", desc: "20km. ~350m hoogte. Neem een gel mee.", km: 20, elevation: 350 },
      { day: "Zo", date: "2026-05-03", type: "gym", title: "Gym + easy", desc: "Gym + 5km easy.", km: 5, elevation: 0 }
    ]
  },
  {
    week: 5, phase: "FUNDAMENT", dates: "04 May – 10 May", totalKm: 36, totalElevation: 250,
    note: "9 mei: Elfstedentocht fietstocht 225km.",
    days: [
      { day: "Ma", date: "2026-05-04", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-05-05", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-05-06", type: "hard", title: "Heuvels", desc: "10km met 5x 3 min bergop. ~250m hoogte.", km: 10, elevation: 250 },
      { day: "Do", date: "2026-05-07", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-05-08", type: "easy", title: "Easy run", desc: "8km easy. Benen sparen voor morgen.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-05-09", type: "bike", title: "Elfstedentocht fietstocht", desc: "225km fietsen met vrienden!", km: 0, elevation: 0 },
      { day: "Zo", date: "2026-05-10", type: "easy", title: "Easy run", desc: "8km herstelrun. Rustig.", km: 8, elevation: 0 }
    ]
  },
  {
    week: 6, phase: "FUNDAMENT", dates: "11 May – 17 May", totalKm: 37, totalElevation: 200,
    note: "RECOVERY WEEK.",
    days: [
      { day: "Ma", date: "2026-05-11", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-05-12", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-05-13", type: "medium", title: "Medium run", desc: "8km met 10 min tempo in het midden.", km: 8, elevation: 0 },
      { day: "Do", date: "2026-05-14", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-05-15", type: "easy", title: "Easy run", desc: "6km easy.", km: 6, elevation: 0 },
      { day: "Za", date: "2026-05-16", type: "long", title: "Lange run", desc: "15km. ~200m hoogte. Relaxed.", km: 15, elevation: 200 },
      { day: "Zo", date: "2026-05-17", type: "gym", title: "Gym", desc: "Gym + stretch.", km: 0, elevation: 0 }
    ]
  },
  // FASE: OPBOUW
  {
    week: 7, phase: "OPBOUW", dates: "18 May – 24 May", totalKm: 65, totalElevation: 1250,
    note: "ARDENNEN weekend. Eerste berg-long run.",
    days: [
      { day: "Ma", date: "2026-05-18", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-05-19", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-05-20", type: "hard", title: "Heuvelherhalingen", desc: "10km met 6x 3 min steil bergop. ~350m hoogte.", km: 10, elevation: 350 },
      { day: "Do", date: "2026-05-21", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-05-22", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-05-23", type: "long", title: "Lange trail run — Ardennen", desc: "25km trail. ~700m hoogte. Oefen gels elke 45 min.", km: 25, elevation: 700 },
      { day: "Zo", date: "2026-05-24", type: "medium", title: "Back-to-back — Ardennen", desc: "12km op vermoeide benen. ~200m hoogte.", km: 12, elevation: 200 }
    ]
  },
  {
    week: 8, phase: "OPBOUW", dates: "25 May – 31 May", totalKm: 54, totalElevation: 900,
    note: "Opbouw naar Bouillon. Tempo intro.",
    days: [
      { day: "Ma", date: "2026-05-25", type: "medium", title: "Medium run", desc: "12km met 3x 6 min tempo.", km: 12, elevation: 0 },
      { day: "Di", date: "2026-05-26", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-05-27", type: "hard", title: "Heuvelherhalingen", desc: "12km met 7x 3 min bergop. ~400m hoogte.", km: 12, elevation: 400 },
      { day: "Do", date: "2026-05-28", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-05-29", type: "bike", title: "Fietsen", desc: "75km fietsen.", km: 0, elevation: 0 },
      { day: "Za", date: "2026-05-30", type: "long", title: "Lange run", desc: "25km. ~500m hoogte.", km: 25, elevation: 500 },
      { day: "Zo", date: "2026-05-31", type: "gym", title: "Gym + easy", desc: "Gym + 5km easy.", km: 5, elevation: 0 }
    ]
  },
  {
    week: 9, phase: "OPBOUW", dates: "01 Jun – 07 Jun", totalKm: 73, totalElevation: 1800,
    note: "30 mei: Limburg Mooiste. 6 jun: RACE Bouillon 53K.",
    days: [
      { day: "Ma", date: "2026-06-01", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-06-02", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-06-03", type: "medium", title: "Medium run", desc: "10km met 15 min tempo.", km: 10, elevation: 0 },
      { day: "Do", date: "2026-06-04", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-06-05", type: "bike", title: "Limburg Mooiste fietstocht", desc: "Heuvelachtig fietsen Limburg.", km: 0, elevation: 0 },
      { day: "Za", date: "2026-06-06", type: "race", title: "RACE: Trail Bouillon 53K", desc: "Prep race. 80% effort. Test alles.", km: 53, elevation: 1800 },
      { day: "Zo", date: "2026-06-07", type: "rest", title: "Herstel", desc: "Rust. Wandelen. Evalueren.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 10, phase: "OPBOUW", dates: "08 Jun – 14 Jun", totalKm: 39, totalElevation: 0,
    note: "Post-Bouillon recovery.",
    days: [
      { day: "Ma", date: "2026-06-08", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-06-09", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-06-10", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Do", date: "2026-06-11", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-06-12", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-06-13", type: "long", title: "Lange run", desc: "15km easy. Vlak.", km: 15, elevation: 0 },
      { day: "Zo", date: "2026-06-14", type: "rest", title: "Rust", desc: "Volledige rust.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 11, phase: "OPBOUW", dates: "15 Jun – 21 Jun", totalKm: 59, totalElevation: 1000,
    note: "Volume terug. Power hike intro.",
    days: [
      { day: "Ma", date: "2026-06-15", type: "medium", title: "Medium run", desc: "12km met 3x 8 min tempo.", km: 12, elevation: 0 },
      { day: "Di", date: "2026-06-16", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-06-17", type: "hard", title: "Heuvelherhalingen", desc: "12km met 8x 3 min bergop. ~400m hoogte.", km: 12, elevation: 400 },
      { day: "Do", date: "2026-06-18", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-06-19", type: "easy", title: "Easy + power hike", desc: "5km easy + 20 min power hike.", km: 5, elevation: 100 },
      { day: "Za", date: "2026-06-20", type: "long", title: "Lange run", desc: "25km. ~500m hoogte.", km: 25, elevation: 500 },
      { day: "Zo", date: "2026-06-21", type: "gym", title: "Gym + easy", desc: "Gym + 5km easy.", km: 5, elevation: 0 }
    ]
  },
  {
    week: 12, phase: "OPBOUW", dates: "22 Jun – 28 Jun", totalKm: 44, totalElevation: 400,
    note: "RECOVERY WEEK.",
    days: [
      { day: "Ma", date: "2026-06-22", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-06-23", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-06-24", type: "medium", title: "Medium run", desc: "10km met 10 min tempo.", km: 10, elevation: 100 },
      { day: "Do", date: "2026-06-25", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-06-26", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-06-27", type: "long", title: "Lange run", desc: "18km. ~300m hoogte.", km: 18, elevation: 300 },
      { day: "Zo", date: "2026-06-28", type: "gym", title: "Gym light", desc: "Gym light.", km: 0, elevation: 0 }
    ]
  },
  // FASE: SPECIFIEK
  {
    week: 13, phase: "SPECIFIEK", dates: "29 Jun – 05 Jul", totalKm: 70, totalElevation: 1450,
    note: "Piektraining start. Power hike + bergaf focus.",
    days: [
      { day: "Ma", date: "2026-06-29", type: "medium", title: "Medium run + tempo", desc: "15km met 3x 8 min tempo.", km: 15, elevation: 0 },
      { day: "Di", date: "2026-06-30", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-07-01", type: "hard", title: "Vert stacking", desc: "12km heuvelwerk. ~500m hoogte. Bergop: power hike. Bergaf: techniek.", km: 12, elevation: 500 },
      { day: "Do", date: "2026-07-02", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-07-03", type: "easy", title: "Easy + power hike", desc: "5km easy + 25 min power hike bergop.", km: 5, elevation: 150 },
      { day: "Za", date: "2026-07-04", type: "long", title: "Lange run", desc: "30km. ~800m hoogte. Volledige race nutrition oefenen.", km: 30, elevation: 800 },
      { day: "Zo", date: "2026-07-05", type: "gym", title: "Easy + gym light", desc: "8km easy + gym: step-ups, calves, core.", km: 8, elevation: 0 }
    ]
  },
  {
    week: 14, phase: "SPECIFIEK", dates: "06 Jul – 12 Jul", totalKm: 88, totalElevation: 1850,
    note: "ARDENNEN piekweekend. Biggest weekend.",
    days: [
      { day: "Ma", date: "2026-07-06", type: "medium", title: "Medium run", desc: "15km met 20 min tempo.", km: 15, elevation: 0 },
      { day: "Di", date: "2026-07-07", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-07-08", type: "hard", title: "Vert stacking + bergaf", desc: "15km heuvelwerk. ~550m hoogte. Focus bergaf: korte pasjes, voorover leunen.", km: 15, elevation: 550 },
      { day: "Do", date: "2026-07-09", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-07-10", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-07-11", type: "long", title: "Lange trail run — Ardennen", desc: "35km trail. ~1.000m hoogte. Race simulatie.", km: 35, elevation: 1000 },
      { day: "Zo", date: "2026-07-12", type: "medium", title: "Back-to-back — Ardennen", desc: "15km op vermoeide benen. ~300m hoogte.", km: 15, elevation: 300 }
    ]
  },
  {
    week: 15, phase: "SPECIFIEK", dates: "13 Jul – 19 Jul", totalKm: 48, totalElevation: 500,
    note: "RECOVERY WEEK.",
    days: [
      { day: "Ma", date: "2026-07-13", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-07-14", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-07-15", type: "medium", title: "Medium run", desc: "10km met 10 min tempo.", km: 10, elevation: 100 },
      { day: "Do", date: "2026-07-16", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-07-17", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-07-18", type: "long", title: "Lange run", desc: "20km. ~400m hoogte.", km: 20, elevation: 400 },
      { day: "Zo", date: "2026-07-19", type: "rest", title: "Rust", desc: "Rust of wandelen.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 16, phase: "SPECIFIEK", dates: "20 Jul – 26 Jul", totalKm: 80, totalElevation: 1550,
    note: "PIEKWEEK. Hoogste volume.",
    days: [
      { day: "Ma", date: "2026-07-20", type: "medium", title: "Medium run + tempo", desc: "15km met 3x 10 min tempo.", km: 15, elevation: 150 },
      { day: "Di", date: "2026-07-21", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-07-22", type: "hard", title: "Vert stacking", desc: "15km heuvelwerk. ~600m hoogte.", km: 15, elevation: 600 },
      { day: "Do", date: "2026-07-23", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-07-24", type: "easy", title: "Easy + strides", desc: "10km easy + 6x 20 sec snel.", km: 10, elevation: 0 },
      { day: "Za", date: "2026-07-25", type: "long", title: "Lange run — nachtstart 20:00", desc: "30km. ~800m hoogte. START 20:00. Koplamp aan.", km: 30, elevation: 800 },
      { day: "Zo", date: "2026-07-26", type: "gym", title: "Easy + gym", desc: "10km easy + gym maintenance.", km: 10, elevation: 0 }
    ]
  },
  {
    week: 17, phase: "SPECIFIEK", dates: "27 Jul – 02 Aug", totalKm: 83, totalElevation: 1800,
    note: "RACE: UTHA 60K Vielsalm.",
    days: [
      { day: "Ma", date: "2026-07-27", type: "easy", title: "Easy run", desc: "10km easy.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-07-28", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-07-29", type: "medium", title: "Medium run", desc: "8km met 10 min tempo.", km: 8, elevation: 0 },
      { day: "Do", date: "2026-07-30", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-07-31", type: "easy", title: "Easy + strides", desc: "5km easy + 4x strides.", km: 5, elevation: 0 },
      { day: "Za", date: "2026-08-01", type: "race", title: "RACE: UTHA 60K", desc: "Final dress rehearsal.", km: 60, elevation: 1800 },
      { day: "Zo", date: "2026-08-02", type: "rest", title: "Herstel", desc: "Rust. Wandelen. Evaluatie.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 18, phase: "SPECIFIEK", dates: "03 Aug – 09 Aug", totalKm: 42, totalElevation: 0,
    note: "Post-UTHA recovery.",
    days: [
      { day: "Ma", date: "2026-08-03", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-08-04", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-08-05", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Do", date: "2026-08-06", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-08-07", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-08-08", type: "long", title: "Lange run", desc: "18km easy. Relaxed.", km: 18, elevation: 0 },
      { day: "Zo", date: "2026-08-09", type: "rest", title: "Rust", desc: "Volledige rust.", km: 0, elevation: 0 }
    ]
  },
  // FASE: SCHERPSLIJPEN
  {
    week: 19, phase: "SCHERPSLIJPEN", dates: "10 Aug – 16 Aug", totalKm: 65, totalElevation: 1150,
    note: "ARDENNEN nachtloop. Laatste bergcontact.",
    days: [
      { day: "Ma", date: "2026-08-10", type: "medium", title: "Tempo run", desc: "12km met 20 min tempo.", km: 12, elevation: 0 },
      { day: "Di", date: "2026-08-11", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-08-12", type: "hard", title: "Heuvels", desc: "10km met 6x 3 min bergop. ~350m hoogte.", km: 10, elevation: 350 },
      { day: "Do", date: "2026-08-13", type: "rest", title: "Rust", desc: "Renswoude. Core.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-08-14", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-08-15", type: "long", title: "Lange run — Ardennen nachtstart", desc: "25km. ~600m hoogte. Start 20:00. Koplampen testen.", km: 25, elevation: 600 },
      { day: "Zo", date: "2026-08-16", type: "medium", title: "Back-to-back", desc: "10km op vermoeide benen. ~200m hoogte.", km: 10, elevation: 200 }
    ]
  },
  {
    week: 20, phase: "SCHERPSLIJPEN", dates: "17 Aug – 23 Aug", totalKm: 53, totalElevation: 700,
    note: "Scherp blijven. Volume omlaag.",
    days: [
      { day: "Ma", date: "2026-08-17", type: "medium", title: "Tempo run", desc: "10km met 15 min tempo.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-08-18", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-08-19", type: "hard", title: "Heuvels", desc: "10km met 5x 3 min bergop. ~300m hoogte.", km: 10, elevation: 300 },
      { day: "Do", date: "2026-08-20", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-08-21", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-08-22", type: "long", title: "Lange run", desc: "20km. ~400m hoogte.", km: 20, elevation: 400 },
      { day: "Zo", date: "2026-08-23", type: "easy", title: "Easy run", desc: "5km easy.", km: 5, elevation: 0 }
    ]
  },
  {
    week: 21, phase: "SCHERPSLIJPEN", dates: "24 Aug – 30 Aug", totalKm: 44, totalElevation: 600,
    note: "Laatste harde week.",
    days: [
      { day: "Ma", date: "2026-08-24", type: "medium", title: "Tempo run", desc: "10km met 15 min tempo.", km: 10, elevation: 0 },
      { day: "Di", date: "2026-08-25", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-08-26", type: "hard", title: "Heuvels", desc: "8km met 4x 3 min bergop. ~250m hoogte.", km: 8, elevation: 250 },
      { day: "Do", date: "2026-08-27", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-08-28", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Za", date: "2026-08-29", type: "long", title: "Lange run", desc: "18km. ~350m hoogte. Laatste lange run.", km: 18, elevation: 350 },
      { day: "Zo", date: "2026-08-30", type: "rest", title: "Rust", desc: "Rust.", km: 0, elevation: 0 }
    ]
  },
  // FASE: TAPER
  {
    week: 22, phase: "TAPER", dates: "31 Aug – 06 Sep", totalKm: 37, totalElevation: 350,
    note: "Taper start. Minder volume, zelfde ritme.",
    days: [
      { day: "Ma", date: "2026-08-31", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-09-01", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-09-02", type: "medium", title: "Medium run + strides", desc: "8km met 10 min tempo + 4x strides.", km: 8, elevation: 100 },
      { day: "Do", date: "2026-09-03", type: "rest", title: "Rust", desc: "Renswoude.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-09-04", type: "easy", title: "Easy run", desc: "6km easy.", km: 6, elevation: 0 },
      { day: "Za", date: "2026-09-05", type: "long", title: "Lange run", desc: "15km. ~250m hoogte.", km: 15, elevation: 250 },
      { day: "Zo", date: "2026-09-06", type: "rest", title: "Rust", desc: "Rust.", km: 0, elevation: 0 }
    ]
  },
  {
    week: 23, phase: "TAPER", dates: "07 Sep – 13 Sep", totalKm: 27, totalElevation: 100,
    note: "Easy week. Gear check. GPX bestuderen.",
    days: [
      { day: "Ma", date: "2026-09-07", type: "easy", title: "Easy run", desc: "8km easy.", km: 8, elevation: 0 },
      { day: "Di", date: "2026-09-08", type: "rest", title: "Rust", desc: "Rust.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-09-09", type: "easy", title: "Easy + strides", desc: "6km easy + 4x 20 sec strides.", km: 6, elevation: 0 },
      { day: "Do", date: "2026-09-10", type: "rest", title: "Rust", desc: "Gear checklist doornemen.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-09-11", type: "easy", title: "Easy run", desc: "5km easy.", km: 5, elevation: 0 },
      { day: "Za", date: "2026-09-12", type: "easy", title: "Easy run", desc: "8km easy. ~100m hoogte.", km: 8, elevation: 100 },
      { day: "Zo", date: "2026-09-13", type: "rest", title: "Rust", desc: "Carb loading start (3 dagen voor race).", km: 0, elevation: 0 }
    ]
  },
  {
    week: 24, phase: "TAPER", dates: "14 Sep – 20 Sep", totalKm: 136, totalElevation: 5893,
    note: "RACE WEEK. 18 sept 21:00.",
    days: [
      { day: "Ma", date: "2026-09-14", type: "easy", title: "Easy run", desc: "5km easy.", km: 5, elevation: 0 },
      { day: "Di", date: "2026-09-15", type: "rest", title: "Rust", desc: "Rust. Eten. Hydrateren.", km: 0, elevation: 0 },
      { day: "Wo", date: "2026-09-16", type: "easy", title: "Shakeout + strides", desc: "4km easy + 3x strides.", km: 4, elevation: 0 },
      { day: "Do", date: "2026-09-17", type: "rest", title: "Rust", desc: "Carb loading dag 2. Tas inpakken.", km: 0, elevation: 0 },
      { day: "Vr", date: "2026-09-18", type: "rest", title: "Reisdag", desc: "Reis naar Slovenië. Benen omhoog.", km: 0, elevation: 0 },
      { day: "Za", date: "2026-09-19", type: "easy", title: "Shakeout", desc: "3km easy. Startgebied verkennen. Bib ophalen.", km: 3, elevation: 0 },
      { day: "Zo", date: "2026-09-20", type: "race", title: "RACE: UTMB Julian Alps 120K", desc: "Start 21:00 Radovljica. 124km. 5.893m. DIT IS HET.", km: 124, elevation: 5893 }
    ]
  }
];
