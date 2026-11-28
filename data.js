// Home Dumbbell & Bodyweight Workout Split
// Mon–Wed cycle repeats Thu–Sat, and the full 6-day split repeats for Week 2.

const SPLITS = {
  chestTriceps: {
    title: "Chest & Triceps",
    shortLabel: "Chest/Tri",
    badge: "Push • Dumbbells & Floor",
    note: "Home-friendly chest & triceps session. No bench required — use the floor for pressing and flyes.",
    sections: [
      {
        id: "chest",
        name: "Chest",
        icon: "🫀",
        anatomy: [
          {
            src: "assets/images/anatomy-chest.jpg",
            caption: "Chest anatomy: Upper, Middle & Lower fibers"
          }
        ],
        groups: [
          {
            target: "Upper Chest",
            exercises: [
              {
                id: "standing-low-high-fly",
                name: "Standing Dumbbell Low-to-High Fly",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Keep a slight bend in elbows and scoop dumbbells upward from hip level to upper chest height.",
                video: "assets/videos/low-to-high-fly.mp4",
                poster: "assets/posters/low-to-high-fly.png"
              },
              {
                id: "dumbbell-floor-press",
                name: "Dumbbell Floor Press",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "12-16",
                restSec: 90,
                cue: "Tuck elbows at ~45°, pause lightly when triceps touch the floor, then drive up.",
                video: "assets/videos/floor-press.mp4",
                poster: "assets/posters/floor-press.png",
                image: "assets/images/ex-floor-press.jpg"
              }
            ]
          },
          {
            target: "Middle Chest",
            exercises: [
              {
                id: "dumbbell-squeeze-press",
                name: "Dumbbell Squeeze Press",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 75,
                cue: "Press dumbbells firmly together throughout the entire rep to keep constant tension on the inner/mid chest.",
                video: "assets/videos/squeeze-press.mp4",
                poster: "assets/posters/squeeze-press.png"
              },
              {
                id: "dumbbell-floor-fly",
                name: "Dumbbell Floor Fly",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Lower arms in a wide arc until upper arms gently touch the floor — protects your shoulders while stretching the pecs.",
                video: "assets/videos/floor-fly.mp4",
                poster: "assets/posters/floor-fly.png"
              }
            ]
          },
          {
            target: "Lower Chest",
            exercises: [
              {
                id: "standing-high-low-fly",
                name: "Standing Dumbbell High-to-Low Fly",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Start with dumbbells at shoulder height and arc downward across your lower chest, squeezing at the bottom.",
                video: "assets/videos/high-to-low-fly.mp4",
                poster: "assets/posters/high-to-low-fly.png"
              },
              {
                id: "dumbbell-pullover",
                name: "Dumbbell Pullover",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 75,
                cue: "Hold one dumbbell with both hands overhead, lower slowly behind your head with soft elbows, and pull back over your chest.",
                video: "assets/videos/pullover.mp4",
                poster: "assets/posters/pullover.png"
              }
            ]
          }
        ]
      },
      {
        id: "triceps",
        name: "Triceps",
        icon: "💪",
        anatomy: [
          {
            src: "assets/images/anatomy-triceps.jpg",
            caption: "Triceps heads: Long, Lateral & Medial (70% of arm size)"
          }
        ],
        groups: [
          {
            target: "Long Head",
            exercises: [
              {
                id: "lying-skull-crushers",
                name: "Lying Dumbbell Skull Crushers",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-14",
                restSec: 60,
                cue: "Lie on the floor, keep upper arms vertical, and bend only at the elbows to lower dumbbells beside your ears.",
                image: "assets/images/ex-skull-crushers.jpg"
              }
            ]
          },
          {
            target: "Lateral Head",
            exercises: [
              {
                id: "single-arm-kickbacks",
                name: "Single-Arm Dumbbell Kickbacks",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15 / arm",
                restSec: 45,
                cue: "Hinge forward with a flat back, lock your upper arm parallel to your torso, and extend your forearm fully."
              }
            ]
          },
          {
            target: "Medial Head",
            exercises: [
              {
                id: "close-grip-floor-press",
                name: "Close-Grip Dumbbell Floor Press",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-14",
                restSec: 75,
                cue: "Keep palms facing each other and elbows tucked close to your ribs to emphasize the triceps."
              }
            ]
          }
        ]
      }
    ]
  },

  backBicepsForearms: {
    title: "Back, Biceps & Forearms",
    shortLabel: "Back/Bi",
    badge: "Pull • Dumbbells & Bodyweight",
    note: "Build back thickness, bicep peak & brachialis, plus forearm grip strength at home.",
    sections: [
      {
        id: "back",
        name: "Back",
        icon: "🦅",
        anatomy: [
          {
            src: "assets/images/anatomy-back.jpg",
            caption: "Back anatomy: Traps, Rhomboids, Lats & Erector Spinae"
          }
        ],
        groups: [
          {
            target: "Trapezius (Traps)",
            exercises: [
              {
                id: "dumbbell-shrugs",
                name: "Dumbbell Shrugs",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "15-20",
                restSec: 60,
                cue: "Pull shoulders straight up toward your ears, pause 1 second at the top, and lower with control."
              }
            ]
          },
          {
            target: "Rhomboids",
            exercises: [
              {
                id: "supported-single-arm-row-rhomboids",
                name: "Supported Single-Arm Dumbbell Row",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                restSec: 60,
                cue: "Brace your free hand on a sturdy chair, couch, or knee. Pull the dumbbell toward your hip and squeeze your shoulder blade.",
                image: "assets/images/ex-single-arm-row.jpg"
              }
            ]
          },
          {
            target: "Latissimus Dorsi (Lats)",
            exercises: [
              {
                id: "supported-single-arm-row-lats",
                name: "Supported Single-Arm Dumbbell Row (Lat Focus)",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                restSec: 60,
                cue: "Sweep your elbow back toward your hip pocket rather than straight up to target the lats.",
                image: "assets/images/ex-single-arm-row.jpg"
              },
              {
                id: "lying-dumbbell-pullover-back",
                name: "Lying Dumbbell Pullover",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Initiate the pull from your lats and armpits rather than your triceps."
              }
            ]
          },
          {
            target: "Erector Spinae",
            exercises: [
              {
                id: "bird-dogs",
                name: "Bird Dogs",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "10-12 / side",
                restSec: 45,
                cue: "Extend opposite arm and leg slowly while keeping hips level and lower back neutral.",
                image: "assets/images/ex-bird-dogs.jpg"
              },
              {
                id: "modified-side-planks",
                name: "Modified Side Planks",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "30-45s / side",
                restSec: 45,
                cue: "Stack knees or feet, lift hips into a straight line, and brace your core without sagging."
              },
              {
                id: "gentle-abdominal-bracing",
                name: "Gentle Abdominal Bracing",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "10 × 10s holds",
                restSec: 30,
                cue: "Lie on your back with knees bent, gently draw your ribs down and brace your core while breathing steadily."
              }
            ]
          }
        ]
      },
      {
        id: "biceps",
        name: "Biceps",
        icon: "🦾",
        anatomy: [
          {
            src: "assets/images/anatomy-biceps.jpg",
            caption: "Biceps: Long Head (peak), Short Head (width) & Brachialis"
          }
        ],
        groups: [
          {
            target: "Long Head",
            exercises: [
              {
                id: "concentration-curls",
                name: "Concentration Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                restSec: 60,
                cue: "Sit and brace your elbow against your inner thigh; curl slowly without swinging."
              },
              {
                id: "alternating-dumbbell-curls",
                name: "Alternating Dumbbell Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                restSec: 60,
                cue: "Supinate (turn pinky up) as you curl, keeping elbows pinned by your sides."
              },
              {
                id: "dumbbell-drag-curls",
                name: "Dumbbell Drag Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12",
                restSec: 60,
                cue: "Pull elbows backward as you drag the dumbbells up along your torso."
              }
            ]
          },
          {
            target: "Short Head",
            exercises: [
              {
                id: "standing-wide-curls",
                name: "Standing Wide Dumbbell Curls (Lateral)",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12",
                restSec: 60,
                cue: "Angle your arms slightly outward (~30–45° from your torso) and curl to hit the inner/short head."
              }
            ]
          },
          {
            target: "Brachialis",
            exercises: [
              {
                id: "dumbbell-hammer-curls",
                name: "Dumbbell Hammer Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Use a neutral (palms-facing-each-other) grip throughout the rep."
              },
              {
                id: "dumbbell-reverse-curls",
                name: "Dumbbell Reverse Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Hold dumbbells with palms facing down (overhand) and curl smoothly."
              },
              {
                id: "cross-body-hammer-curls",
                name: "Cross-Body Hammer Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                restSec: 60,
                cue: "Curl each dumbbell diagonally across your chest toward the opposite shoulder."
              }
            ]
          }
        ]
      },
      {
        id: "forearms",
        name: "Forearms",
        icon: "✊",
        anatomy: [
          {
            src: "assets/images/anatomy-forearms.jpg",
            caption: "Forearms: Wrist Flexors, Wrist Extensors & Brachioradialis"
          }
        ],
        groups: [
          {
            target: "Wrist Flexors",
            exercises: [
              {
                id: "dumbbell-wrist-curl",
                name: "Dumbbell Wrist Curl",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "15-20",
                restSec: 45,
                cue: "Rest forearms on your thighs palms-up and curl the dumbbells using only your wrists."
              },
              {
                id: "farmers-carry",
                name: "Farmer's Carry",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "30-45s walk",
                restSec: 60,
                cue: "Hold heavy dumbbells at your sides, stand tall with shoulders packed, and walk steadily."
              }
            ]
          },
          {
            target: "Wrist Extensors",
            exercises: [
              {
                id: "reverse-wrist-curl",
                name: "Reverse Wrist Curl",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "15-20",
                restSec: 45,
                cue: "Rest forearms on thighs palms-down and lift the backs of your hands up."
              }
            ]
          },
          {
            target: "Brachioradialis",
            exercises: [
              {
                id: "forearm-hammer-curls",
                name: "Dumbbell Hammer Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 45,
                cue: "Neutral grip builds both the brachialis and brachioradialis."
              }
            ]
          }
        ]
      }
    ]
  },

  legsShouldersCore: {
    title: "Legs, Shoulders & Core",
    shortLabel: "Legs/Shld",
    badge: "Lower + Delts + Core",
    note: "Complete lower-body, 3D shoulder, and core session using dumbbells and bodyweight.",
    sections: [
      {
        id: "legs",
        name: "Legs",
        icon: "🦵",
        anatomy: [
          {
            src: "assets/images/anatomy-legs-front.jpg",
            caption: "Front leg anatomy: Quadriceps, Adductors & Tibialis"
          },
          {
            src: "assets/images/anatomy-legs-back.jpg",
            caption: "Back leg anatomy: Hamstrings, Adductors & Calves"
          }
        ],
        groups: [
          {
            target: "Quadriceps (Front Thighs)",
            exercises: [
              {
                id: "goblet-squats",
                name: "Goblet Squats",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "12-15",
                restSec: 90,
                cue: "Hold one dumbbell vertically at your chest, keep torso upright, and sit deep between your knees."
              },
              {
                id: "dumbbell-reverse-lunges-quads",
                name: "Dumbbell Reverse Lunges",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / leg",
                restSec: 75,
                cue: "Step back softly, drop back knee toward the floor, and drive up through your front heel."
              },
              {
                id: "dumbbell-split-squats",
                name: "Dumbbell Split Squats",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / leg",
                restSec: 75,
                cue: "Stay in a staggered stance and lower straight down with your front shin slightly forward."
              }
            ]
          },
          {
            target: "Hamstrings (Back Thighs)",
            exercises: [
              {
                id: "dumbbell-rdl",
                name: "Dumbbell Romanian Deadlift",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "10-12",
                restSec: 90,
                cue: "Push hips straight back with a flat back and soft knees until you feel a deep hamstring stretch."
              },
              {
                id: "single-leg-rdl",
                name: "Single-Leg Dumbbell Romanian Deadlift",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10 / leg",
                restSec: 60,
                cue: "Hinge on one leg while the back leg extends straight behind you for balance."
              },
              {
                id: "standing-hamstring-curl",
                name: "Standing Dumbbell Hamstring Curl",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15 / leg",
                restSec: 60,
                cue: "Hold a wall for balance, pinch a light dumbbell between your feet or ankle, and curl heel to glute."
              }
            ]
          },
          {
            target: "Adductors (Inner Thighs)",
            exercises: [
              {
                id: "dumbbell-sumo-squats",
                name: "Dumbbell Sumo Squats",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 75,
                cue: "Take a wide stance with toes pointed out ~45° and hold a dumbbell between your legs."
              },
              {
                id: "dumbbell-lateral-lunges",
                name: "Dumbbell Lateral Lunges",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / side",
                restSec: 60,
                cue: "Step wide to the side, sit back into that hip while keeping the trailing leg straight."
              },
              {
                id: "wide-stance-goblet-squats",
                name: "Wide-Stance Goblet Squats",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 75,
                cue: "Keep chest proud and push knees out over toes as you descend."
              }
            ]
          },
          {
            target: "Glutes (Buttocks)",
            exercises: [
              {
                id: "dumbbell-glute-bridges",
                name: "Dumbbell Glute Bridges (Floor)",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "15-20",
                restSec: 60,
                cue: "Rest a dumbbell across your hips, drive through heels, and squeeze glutes at the top."
              },
              {
                id: "dumbbell-reverse-lunges-glutes",
                name: "Dumbbell Reverse Lunges (Glute Bias)",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / leg",
                restSec: 60,
                cue: "Take a slightly longer step back and lean torso slightly forward to load the glutes."
              },
              {
                id: "dumbbell-frog-pumps",
                name: "Dumbbell Frog Pumps",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "20",
                restSec: 45,
                cue: "Press soles of feet together, knees wide, dumbbell on hips, and pulse hips up."
              }
            ]
          },
          {
            target: "Calves",
            exercises: [
              {
                id: "standing-calf-raises",
                name: "Standing Dumbbell Calf Raises",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "15-20",
                restSec: 45,
                cue: "Rise high onto the balls of your feet, pause 1 second at the top, and lower slowly."
              },
              {
                id: "single-leg-calf-raises",
                name: "Single-Leg Dumbbell Calf Raises",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15 / leg",
                restSec: 45,
                cue: "Hold a dumbbell in one hand and steady yourself on a wall with the other."
              }
            ]
          },
          {
            target: "Tibialis Anterior (Front of Lower Leg)",
            exercises: [
              {
                id: "wall-tibialis-raises",
                name: "Wall-Supported Tibialis Raises",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "15-20",
                restSec: 45,
                cue: "Lean your upper back against a wall with feet ~1.5 ft out and pull toes up toward your shins."
              },
              {
                id: "seated-tibialis-raises",
                name: "Seated Tibialis Raises",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "15-20",
                restSec: 45,
                cue: "Sit on a chair/bed edge, heels planted, and flex toes upward against a light dumbbell or bodyweight."
              }
            ]
          }
        ]
      },
      {
        id: "shoulders",
        name: "Shoulders",
        icon: "🛡️",
        anatomy: [
          {
            src: "assets/images/anatomy-shoulders.jpg",
            caption: "Shoulders: Front Delts, Side Delts & Rear Delts"
          }
        ],
        groups: [
          {
            target: "Front Delts",
            exercises: [
              {
                id: "dumbbell-front-raises",
                name: "Dumbbell Front Raises",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Raise dumbbells to eye level with straight/soft elbows; avoid swinging your torso."
              },
              {
                id: "dumbbell-shoulder-press",
                name: "Dumbbell Shoulder Press",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "10-12",
                restSec: 75,
                cue: "Brace your core, keep ribs down, and press overhead until biceps frame your ears."
              }
            ]
          },
          {
            target: "Side Delts",
            exercises: [
              {
                id: "dumbbell-lateral-raise",
                name: "Dumbbell Lateral Raise",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Lead with elbows slightly forward in the scapular plane up to shoulder height."
              }
            ]
          },
          {
            target: "Rear Delts",
            exercises: [
              {
                id: "bent-over-rear-delt-row",
                name: "Bent-Over Dumbbell Rear Delt Row",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "Hinge forward ~45–60° and row with elbows flared wide to hit the rear delts."
              },
              {
                id: "bent-over-reverse-fly",
                name: "Bent-Over Dumbbell Reverse Fly",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 60,
                cue: "With a flat back, sweep light dumbbells out to the sides in a wide arc."
              }
            ]
          }
        ]
      },
      {
        id: "core",
        name: "Core",
        icon: "🔥",
        anatomy: [
          {
            src: "assets/images/anatomy-core.jpg",
            caption: "Core: Rectus Abdominis, Obliques & Transverse Abdominis"
          }
        ],
        groups: [
          {
            target: "Rectus Abdominis (Six-Pack)",
            exercises: [
              {
                id: "dumbbell-weighted-crunch",
                name: "Dumbbell Weighted Crunch",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "15",
                restSec: 45,
                cue: "Hold a dumbbell on your upper chest and curl your ribcage toward your pelvis."
              },
              {
                id: "reverse-crunch",
                name: "Reverse Crunch",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "15",
                restSec: 45,
                cue: "Lift your hips slightly off the floor by curling your knees toward your chest."
              },
              {
                id: "dumbbell-toe-reach-crunch",
                name: "Dumbbell Toe-Reach Crunch",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                restSec: 45,
                cue: "Legs vertical, press a light dumbbell straight up toward your toes."
              }
            ]
          },
          {
            target: "Obliques (Side Abs)",
            exercises: [
              {
                id: "dumbbell-side-bends",
                name: "Dumbbell Side Bends",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15 / side",
                restSec: 45,
                cue: "Hold one dumbbell at a time, bend cleanly to the side, and pull back upright using your obliques."
              },
              {
                id: "dumbbell-russian-twists",
                name: "Dumbbell Russian Twists",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "20 total",
                restSec: 45,
                cue: "Lean back slightly with a tall spine and rotate your torso from side to side."
              },
              {
                id: "side-plank-hip-dips",
                name: "Side Plank Hip Dips",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "12 / side",
                restSec: 45,
                cue: "From a forearm side plank, tap your hip lightly toward the floor and drive back up."
              }
            ]
          },
          {
            target: "Transverse Abdominis (Deep Core)",
            exercises: [
              {
                id: "dead-bugs",
                name: "Dead Bugs",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "10-12 / side",
                restSec: 45,
                cue: "Keep your lower back pressed flat against the floor while extending opposite arm and leg."
              },
              {
                id: "forearm-plank",
                name: "Forearm Plank",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "45-60s",
                restSec: 45,
                cue: "Squeeze glutes and quads, keep shoulders over elbows, and breathe steadily."
              },
              {
                id: "core-bird-dogs",
                name: "Bird Dogs",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "10-12 / side",
                restSec: 45,
                cue: "Move slowly with zero lower-back arch; pause 1 second at full extension."
              }
            ]
          }
        ]
      }
    ]
  }
};

const WEEK_SCHEDULE = [
  { key: "mon", dayName: "Mon", fullDay: "Monday", cycleLabel: "Cycle 1", splitKey: "chestTriceps" },
  { key: "tue", dayName: "Tue", fullDay: "Tuesday", cycleLabel: "Cycle 1", splitKey: "backBicepsForearms" },
  { key: "wed", dayName: "Wed", fullDay: "Wednesday", cycleLabel: "Cycle 1", splitKey: "legsShouldersCore" },
  { key: "thu", dayName: "Thu", fullDay: "Thursday", cycleLabel: "Repeat", splitKey: "chestTriceps" },
  { key: "fri", dayName: "Fri", fullDay: "Friday", cycleLabel: "Repeat", splitKey: "backBicepsForearms" },
  { key: "sat", dayName: "Sat", fullDay: "Saturday", cycleLabel: "Repeat", splitKey: "legsShouldersCore" },
  {
    key: "sun",
    dayName: "Sun",
    fullDay: "Sunday",
    cycleLabel: "Rest",
    isRest: true,
    title: "Active Recovery & Rest",
    shortLabel: "Rest Day",
    badge: "Recovery • Repeat Next Week",
    note: "Recover, hydrate, and get ready to repeat the exact same plan in the following week."
  }
];
