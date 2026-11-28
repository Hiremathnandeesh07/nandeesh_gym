// Lightweight animated SVG form visualizers for exercises without MP4 videos.
// Renders crisp, responsive vector motion loops tailored to each movement pattern.

(() => {
  const MOTION_PATTERNS = {
    // Upper-body pressing / triceps
    skullCrusher: {
      title: "Floor Skull Crusher Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Lying dumbbell skull crusher animation">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <!-- Body lying on floor -->
          <circle cx="62" cy="108" r="12" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="74" y1="112" x2="155" y2="112" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <polyline points="155,112 185,84 210,122" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Upper arm vertical -->
          <line x1="88" y1="108" x2="88" y2="66" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
          <!-- Moving forearm + dumbbell -->
          <g class="anim-hinge" style="transform-origin: 88px 66px;">
            <line x1="88" y1="66" x2="88" y2="30" stroke="#f87171" stroke-width="6" stroke-linecap="round"/>
            <rect x="76" y="22" width="24" height="10" rx="3" fill="#38bdf8"/>
          </g>
          <text x="130" y="22" fill="#94a3b8" font-size="10" font-family="sans-serif">Keep upper arm vertical • hinge at elbow</text>
        </svg>
      `
    },
    kickback: {
      title: "Single-Arm Kickback Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell tricep kickback animation">
          <line x1="20" y1="135" x2="240" y2="135" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <polyline points="110,132 102,96 146,72" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="162" cy="65" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <!-- Upper arm locked parallel -->
          <line x1="142" y1="74" x2="112" y2="74" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
          <g class="anim-kickback" style="transform-origin: 112px 74px;">
            <line x1="112" y1="74" x2="112" y2="108" stroke="#f87171" stroke-width="6" stroke-linecap="round"/>
            <rect x="102" y="104" width="20" height="9" rx="3" fill="#38bdf8"/>
          </g>
          <text x="125" y="24" fill="#94a3b8" font-size="10" font-family="sans-serif">Pin elbow high • extend forearm back</text>
        </svg>
      `
    },
    closeGripPress: {
      title: "Close-Grip Floor Press Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Close grip dumbbell floor press animation">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <circle cx="62" cy="108" r="12" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="74" y1="112" x2="155" y2="112" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <polyline points="155,112 185,84 210,122" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <g class="anim-press-up">
            <line x1="96" y1="108" x2="96" y2="60" stroke="#f87171" stroke-width="7" stroke-linecap="round"/>
            <rect x="82" y="52" width="28" height="10" rx="3" fill="#38bdf8"/>
          </g>
          <text x="122" y="24" fill="#94a3b8" font-size="10" font-family="sans-serif">Elbows tucked • press straight up</text>
        </svg>
      `
    },

    // Back & Pull
    shrugs: {
      title: "Dumbbell Shrugs Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell shrugs animation">
          <circle cx="130" cy="34" r="12" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <rect x="112" y="52" width="36" height="54" rx="8" fill="#475569"/>
          <g class="anim-shrug">
            <line x1="106" y1="56" x2="154" y2="56" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
            <line x1="104" y1="56" x2="98" y2="108" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
            <line x1="156" y1="56" x2="162" y2="108" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
            <rect x="86" y="106" width="22" height="10" rx="3" fill="#38bdf8"/>
            <rect x="152" y="106" width="22" height="10" rx="3" fill="#38bdf8"/>
          </g>
          <text x="64" y="138" fill="#94a3b8" font-size="10" font-family="sans-serif">Elevate shoulders straight up • pause 1s</text>
        </svg>
      `
    },
    row: {
      title: "Supported Single-Arm Row Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Single arm dumbbell row animation">
          <line x1="20" y1="135" x2="240" y2="135" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <rect x="160" y="92" width="52" height="8" rx="3" fill="#2a3444"/>
          <line x1="168" y1="100" x2="168" y2="135" stroke="#2a3444" stroke-width="5"/>
          <line x1="204" y1="100" x2="204" y2="135" stroke="#2a3444" stroke-width="5"/>
          <polyline points="82,132 94,94 152,70" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="152" y1="70" x2="178" y2="92" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
          <circle cx="166" cy="58" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <g class="anim-row">
            <line x1="136" y1="74" x2="136" y2="116" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
            <rect x="124" y="114" width="24" height="10" rx="3" fill="#22c55e"/>
          </g>
          <text x="26" y="22" fill="#94a3b8" font-size="10" font-family="sans-serif">Pull elbow toward hip • squeeze back</text>
        </svg>
      `
    },
    pullover: {
      title: "Lying Dumbbell Pullover Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Lying dumbbell pullover animation">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <circle cx="72" cy="108" r="11" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="84" y1="112" x2="162" y2="112" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <polyline points="162,112 190,86 212,122" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <g class="anim-pullover" style="transform-origin: 96px 108px;">
            <line x1="96" y1="108" x2="96" y2="52" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
            <rect x="84" y="44" width="24" height="10" rx="3" fill="#22c55e"/>
          </g>
          <text x="120" y="24" fill="#94a3b8" font-size="10" font-family="sans-serif">Arc overhead with soft elbows</text>
        </svg>
      `
    },

    // Biceps & Forearms
    bicepCurl: {
      title: "Dumbbell Curl Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell bicep curl animation">
          <circle cx="115" cy="30" r="11" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="115" y1="44" x2="115" y2="104" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <line x1="115" y1="104" x2="115" y2="138" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
          <!-- Upper arm pinned -->
          <line x1="115" y1="52" x2="115" y2="86" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
          <!-- Forearm curling -->
          <g class="anim-curl" style="transform-origin: 115px 86px;">
            <line x1="115" y1="86" x2="115" y2="122" stroke="#f87171" stroke-width="6" stroke-linecap="round"/>
            <rect x="104" y="118" width="22" height="9" rx="3" fill="#38bdf8"/>
          </g>
          <text x="142" y="65" fill="#94a3b8" font-size="10" font-family="sans-serif">Elbows pinned</text>
          <text x="142" y="80" fill="#94a3b8" font-size="10" font-family="sans-serif">Controlled lower</text>
        </svg>
      `
    },
    hammerCurl: {
      title: "Neutral Hammer / Forearm Curl",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Hammer curl animation">
          <circle cx="115" cy="30" r="11" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="115" y1="44" x2="115" y2="104" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <line x1="115" y1="104" x2="115" y2="138" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
          <line x1="115" y1="52" x2="115" y2="86" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
          <g class="anim-curl" style="transform-origin: 115px 86px;">
            <line x1="115" y1="86" x2="115" y2="122" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
            <rect x="108" y="112" width="14" height="20" rx="3" fill="#22c55e"/>
          </g>
          <text x="142" y="65" fill="#94a3b8" font-size="10" font-family="sans-serif">Palms facing in</text>
          <text x="142" y="80" fill="#94a3b8" font-size="10" font-family="sans-serif">Hits brachialis</text>
        </svg>
      `
    },
    wristCurl: {
      title: "Wrist Curl Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell wrist curl animation">
          <line x1="40" y1="96" x2="150" y2="96" stroke="#475569" stroke-width="12" stroke-linecap="round"/>
          <g class="anim-wrist" style="transform-origin: 150px 96px;">
            <line x1="150" y1="96" x2="188" y2="96" stroke="#f87171" stroke-width="7" stroke-linecap="round"/>
            <rect x="182" y="86" width="18" height="20" rx="4" fill="#38bdf8"/>
          </g>
          <text x="48" y="34" fill="#94a3b8" font-size="10" font-family="sans-serif">Forearm braced on thigh • curl wrist only</text>
        </svg>
      `
    },

    // Legs
    squat: {
      title: "Goblet / Sumo Squat Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell squat animation">
          <line x1="20" y1="135" x2="240" y2="135" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <g class="anim-squat">
            <circle cx="130" cy="30" r="11" fill="#334155" stroke="#64748b" stroke-width="2"/>
            <line x1="130" y1="43" x2="130" y2="86" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
            <rect x="120" y="54" width="20" height="12" rx="3" fill="#38bdf8"/>
            <polyline points="130,86 110,110 110,132" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="130,86 150,110 150,132" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <text x="158" y="36" fill="#94a3b8" font-size="10" font-family="sans-serif">Chest tall • knees out</text>
        </svg>
      `
    },
    lunge: {
      title: "Lunge / Split Squat Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell lunge animation">
          <line x1="20" y1="135" x2="240" y2="135" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <g class="anim-squat">
            <circle cx="128" cy="28" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
            <line x1="128" y1="40" x2="128" y2="84" stroke="#475569" stroke-width="9" stroke-linecap="round"/>
            <polyline points="128,84 156,104 156,132" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="128,84 96,112 82,132" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="116" y="72" width="12" height="18" rx="3" fill="#38bdf8"/>
          </g>
          <text x="160" y="36" fill="#94a3b8" font-size="10" font-family="sans-serif">Drive through front heel</text>
        </svg>
      `
    },
    rdl: {
      title: "Romanian Deadlift (Hip Hinge)",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell Romanian deadlift animation">
          <line x1="20" y1="135" x2="240" y2="135" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <line x1="120" y1="132" x2="118" y2="84" stroke="#f87171" stroke-width="8" stroke-linecap="round"/>
          <g class="anim-hinge-torso" style="transform-origin: 118px 84px;">
            <line x1="118" y1="84" x2="118" y2="38" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
            <circle cx="118" cy="24" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
            <line x1="124" y1="46" x2="132" y2="92" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
            <rect x="122" y="90" width="20" height="10" rx="3" fill="#38bdf8"/>
          </g>
          <text x="148" y="34" fill="#94a3b8" font-size="10" font-family="sans-serif">Push hips back • flat back</text>
        </svg>
      `
    },
    gluteBridge: {
      title: "Floor Glute Bridge / Frog Pump",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell glute bridge animation">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <circle cx="56" cy="112" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <g class="anim-bridge">
            <line x1="68" y1="116" x2="146" y2="92" stroke="#f87171" stroke-width="10" stroke-linecap="round"/>
            <rect x="134" y="78" width="22" height="10" rx="3" fill="#38bdf8"/>
            <line x1="146" y1="92" x2="188" y2="122" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
          </g>
          <text x="118" y="30" fill="#94a3b8" font-size="10" font-family="sans-serif">Squeeze glutes at top</text>
        </svg>
      `
    },
    calfTibialis: {
      title: "Calf / Tibialis Raise Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Calf and tibialis raise animation">
          <line x1="20" y1="132" x2="240" y2="132" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <g class="anim-calf">
            <line x1="130" y1="30" x2="130" y2="122" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
            <line x1="130" y1="122" x2="156" y2="128" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>
          </g>
          <text x="58" y="24" fill="#94a3b8" font-size="10" font-family="sans-serif">Full range of motion • 1s pause</text>
        </svg>
      `
    },

    // Shoulders
    shoulderPress: {
      title: "Dumbbell Shoulder Press Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell shoulder press animation">
          <circle cx="130" cy="48" r="11" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="130" y1="62" x2="130" y2="126" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <g class="anim-press-up">
            <polyline points="116,66 96,66 96,42" fill="none" stroke="#f87171" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="144,66 164,66 164,42" fill="none" stroke="#f87171" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="84" y="34" width="24" height="9" rx="3" fill="#38bdf8"/>
            <rect x="152" y="34" width="24" height="9" rx="3" fill="#38bdf8"/>
          </g>
          <text x="68" y="142" fill="#94a3b8" font-size="10" font-family="sans-serif">Brace core • press overhead smoothly</text>
        </svg>
      `
    },
    lateralRaise: {
      title: "Dumbbell Raise Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Dumbbell lateral raise animation">
          <circle cx="130" cy="34" r="11" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="130" y1="48" x2="130" y2="126" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
          <g class="anim-raise-l" style="transform-origin: 118px 54px;">
            <line x1="118" y1="54" x2="114" y2="98" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
            <rect x="104" y="96" width="18" height="9" rx="3" fill="#38bdf8"/>
          </g>
          <g class="anim-raise-r" style="transform-origin: 142px 54px;">
            <line x1="142" y1="54" x2="146" y2="98" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
            <rect x="138" y="96" width="18" height="9" rx="3" fill="#38bdf8"/>
          </g>
          <text x="62" y="142" fill="#94a3b8" font-size="10" font-family="sans-serif">Raise to shoulder height • soft elbows</text>
        </svg>
      `
    },

    // Core
    crunch: {
      title: "Crunch / Core Curl Motion",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Core crunch animation">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <polyline points="140,116 176,86 206,122" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <g class="anim-crunch" style="transform-origin: 140px 116px;">
            <line x1="140" y1="116" x2="72" y2="112" stroke="#f87171" stroke-width="10" stroke-linecap="round"/>
            <circle cx="58" cy="108" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
          </g>
          <text x="64" y="30" fill="#94a3b8" font-size="10" font-family="sans-serif">Exhale as ribs curl toward pelvis</text>
        </svg>
      `
    },
    plank: {
      title: "Plank / Isometric Brace",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Forearm plank form diagram">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <circle cx="58" cy="84" r="10" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="70" y1="88" x2="205" y2="118" stroke="#22c55e" stroke-width="9" stroke-linecap="round"/>
          <polyline points="78,92 78,120 98,120" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="64" y="30" fill="#94a3b8" font-size="10" font-family="sans-serif">Straight line head-to-heel • brace abs & glutes</text>
        </svg>
      `
    },
    birdDog: {
      title: "Bird Dog / Dead Bug Core Stability",
      svg: `
        <svg viewBox="0 0 260 150" class="motion-svg" role="img" aria-label="Bird dog core animation">
          <line x1="20" y1="125" x2="240" y2="125" stroke="#2a3444" stroke-width="3" stroke-linecap="round"/>
          <circle cx="88" cy="68" r="9" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="98" y1="74" x2="158" y2="74" stroke="#22c55e" stroke-width="9" stroke-linecap="round"/>
          <line x1="102" y1="76" x2="102" y2="122" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
          <line x1="154" y1="76" x2="154" y2="122" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
          <g class="anim-extend">
            <line x1="98" y1="72" x2="48" y2="66" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
            <line x1="158" y1="74" x2="210" y2="70" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
          </g>
          <text x="58" y="26" fill="#94a3b8" font-size="10" font-family="sans-serif">Extend opposite arm & leg • keep hips level</text>
        </svg>
      `
    }
  };

  window.getMotionDemoHtml = function (motionKey) {
    const item = MOTION_PATTERNS[motionKey];
    if (!item) return "";
    return `
      <div class="motion-box">
        <div class="motion-header">
          <span class="motion-badge">Animated Form Guide</span>
          <span class="motion-title">${item.title}</span>
        </div>
        ${item.svg}
      </div>
    `;
  };
})();
