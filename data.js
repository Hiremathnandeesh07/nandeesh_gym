// Home Dumbbell & Bodyweight Workout Split
// Mon–Wed cycle repeats Thu–Sat, and the full 6-day split repeats for Week 2.

const SPLITS = {
  chestTriceps: {
    title: "Chest & Triceps",
    shortLabel: "Chest/Tri",
    badge: "Push • Dumbbells & Floor",
    note: "Home-friendly chest & triceps session. No bench required — use the floor or a yoga mat.",
    warmup: [
      "30s Arm Circles (forward & backward)",
      "10 Scapular Push-ups (warm up shoulders)",
      "10 Slow Bodyweight Push-ups or Wall Push-ups",
      "30s Band/Towel Chest Opener Stretch"
    ],
    cooldown: [
      "30s/side Doorway Chest Stretch",
      "30s/arm Overhead Triceps Stretch",
      "60s Slow Nasal Breathing"
    ],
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Keep a slight bend in elbows and scoop dumbbells upward from hip level to upper chest height.",
                homeTip: "Use lighter dumbbells so your front delts don't take over.",
                video: "assets/videos/low-to-high-fly.mp4",
                poster: "assets/posters/low-to-high-fly.png"
              },
              {
                id: "dumbbell-floor-press",
                name: "Dumbbell Floor Press",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "12-16",
                tempo: "3-1-1",
                restSec: 90,
                cue: "Tuck elbows at ~45°, pause lightly when triceps touch the floor, then drive up.",
                homeTip: "Bend knees with feet flat on the floor for lower-back stability.",
                video: "assets/videos/floor-press.mp4",
                poster: "assets/posters/floor-press.png"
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
                tempo: "3-1-1",
                restSec: 75,
                cue: "Press dumbbells firmly together throughout the entire rep to keep constant tension on the inner/mid chest.",
                homeTip: "Works great on the floor — actively crush the dumbbells inward.",
                video: "assets/videos/squeeze-press.mp4",
                poster: "assets/posters/squeeze-press.png"
              },
              {
                id: "dumbbell-floor-fly",
                name: "Dumbbell Floor Fly",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "3-1-2",
                restSec: 60,
                cue: "Lower arms in a wide arc until upper arms gently touch the floor — protects your shoulders while stretching the pecs.",
                homeTip: "The floor acts as a built-in safety stop so you don't over-stretch.",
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Start with dumbbells at shoulder height and arc downward across your lower chest, squeezing at the bottom.",
                homeTip: "Lean torso slightly forward (~15°) for a better line of pull.",
                video: "assets/videos/high-to-low-fly.mp4",
                poster: "assets/posters/high-to-low-fly.png"
              },
              {
                id: "dumbbell-pullover",
                name: "Dumbbell Pullover",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "3-1-2",
                restSec: 75,
                cue: "Hold one dumbbell with both hands overhead, lower slowly behind your head with soft elbows, and pull back over your chest.",
                homeTip: "Can be done lying on the floor or with upper back across a sturdy bed/couch.",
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
            caption: "Triceps heads: Long, Lateral & Medial"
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
                tempo: "3-1-1",
                restSec: 60,
                cue: "Lie on the floor, keep upper arms vertical, and bend only at the elbows to lower dumbbells beside your ears.",
                homeTip: "Angle upper arms slightly back (~10°) for an extra long-head stretch.",
                video: "assets/videos/Lying_Dumbbell_Tricep_Extension.mp4",
                poster: "assets/posters/Lying_Dumbbell_Tricep_Extension.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Hinge forward with a flat back, lock your upper arm parallel to your torso, and extend your forearm fully.",
                homeTip: "Brace your non-working hand on a chair or your knee.",
                video: "assets/videos/Tricep_Dumbbell_Kickback.mp4",
                poster: "assets/posters/Tricep_Dumbbell_Kickback.jpg"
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
                tempo: "3-1-1",
                restSec: 75,
                cue: "Keep palms facing each other and elbows tucked close to your ribs to emphasize the triceps.",
                homeTip: "Great finisher after chest presses using the same dumbbells.",
                video: "assets/videos/Close-Grip_Dumbbell_Press.mp4",
                poster: "assets/posters/Close-Grip_Dumbbell_Press.jpg"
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
    warmup: [
      "30s Cat-Cow Spine Mobility",
      "10 Band/Towel Pull-aparts or Y-T-W Raises",
      "10 Bodyweight Good Mornings",
      "20s Wrist Circles & Forearm Stretch"
    ],
    cooldown: [
      "30s Child's Pose (Lat Stretch)",
      "30s/arm Wall Bicep Stretch",
      "30s/side Wrist Flexor & Extensor Stretch"
    ],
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
                tempo: "2-2-2",
                restSec: 60,
                cue: "Pull shoulders straight up toward your ears, pause 1-2 seconds at the top, and lower with control.",
                homeTip: "If your dumbbells feel light, hold the top squeeze for 2 full seconds.",
                video: "assets/videos/Dumbbell_Shrug.mp4",
                poster: "assets/posters/Dumbbell_Shrug.jpg"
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Brace your free hand on a sturdy chair or knee. Pull the dumbbell up and squeeze your shoulder blade.",
                homeTip: "Flare elbow slightly (~45°) to emphasize rhomboids & mid-back.",
                video: "assets/videos/One-Arm_Dumbbell_Row.mp4",
                poster: "assets/posters/One-Arm_Dumbbell_Row.jpg"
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
                tempo: "2-1-3",
                restSec: 60,
                cue: "Sweep your elbow back toward your hip pocket rather than straight up to target the lats.",
                homeTip: "Let your shoulder blade stretch down slightly at the bottom of each rep.",
                video: "assets/videos/One-Arm_Dumbbell_Row.mp4",
                poster: "assets/posters/One-Arm_Dumbbell_Row.jpg"
              },
              {
                id: "lying-dumbbell-pullover-back",
                name: "Lying Dumbbell Pullover",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "3-1-2",
                restSec: 60,
                cue: "Initiate the pull from your lats and armpits rather than your triceps.",
                homeTip: "Keep your lower back pressed gently into the mat.",
                video: "assets/videos/Bent-Arm_Dumbbell_Pullover.mp4",
                poster: "assets/posters/Bent-Arm_Dumbbell_Pullover.jpg"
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
                tempo: "2-2-2",
                restSec: 45,
                cue: "Extend opposite arm and leg slowly while keeping hips level and lower back neutral.",
                homeTip: "Imagine balancing a glass of water on your lower back.",
                video: "assets/videos/Superman.mp4",
                poster: "assets/posters/Superman.jpg"
              },
              {
                id: "modified-side-planks",
                name: "Modified Side Planks",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "30-45s / side",
                tempo: "Isometric",
                restSec: 45,
                cue: "Stack knees or feet, lift hips into a straight line, and brace your core without sagging.",
                homeTip: "Start from knees bent (modified) and progress to straight legs.",
                video: "assets/videos/Side_Bridge.mp4",
                poster: "assets/posters/Side_Bridge.jpg"
              },
              {
                id: "gentle-abdominal-bracing",
                name: "Gentle Abdominal Bracing",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "10 × 10s holds",
                tempo: "10s hold",
                restSec: 30,
                cue: "Lie on your back with knees bent, gently draw your ribs down and brace your core while breathing steadily.",
                homeTip: "Focus on 360° core tension, not sucking your stomach in.",
                video: "assets/videos/Dead_Bug.mp4",
                poster: "assets/posters/Dead_Bug.jpg"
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
                tempo: "2-1-3",
                restSec: 60,
                cue: "Sit on a chair/bed, brace your elbow against your inner thigh, and curl slowly without swinging.",
                homeTip: "Twist your pinky slightly up at the top for maximum peak contraction.",
                video: "assets/videos/Concentration_Curls.mp4",
                poster: "assets/posters/Concentration_Curls.jpg"
              },
              {
                id: "alternating-dumbbell-curls",
                name: "Alternating Dumbbell Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                tempo: "2-1-2",
                restSec: 60,
                cue: "Supinate (turn palm up) as you curl, keeping elbows pinned by your sides.",
                homeTip: "Stand with your back lightly against a wall to eliminate body swing.",
                video: "assets/videos/Dumbbell_Alternate_Bicep_Curl.mp4",
                poster: "assets/posters/Dumbbell_Alternate_Bicep_Curl.jpg"
              },
              {
                id: "dumbbell-drag-curls",
                name: "Dumbbell Drag Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12",
                tempo: "2-1-3",
                restSec: 60,
                cue: "Pull elbows backward as you drag the dumbbells up along your torso.",
                homeTip: "Great way to overload the long head with moderate dumbbell weight.",
                video: "assets/videos/Drag_Curl.mp4",
                poster: "assets/posters/Drag_Curl.jpg"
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Angle your arms slightly outward (~30–45° from your torso) and curl to hit the inner/short head.",
                homeTip: "Keep shoulders relaxed and down away from your ears.",
                video: "assets/videos/Dumbbell_Bicep_Curl.mp4",
                poster: "assets/posters/Dumbbell_Bicep_Curl.jpg"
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Use a neutral (palms-facing-each-other) grip throughout the rep.",
                homeTip: "You can usually go slightly heavier on hammer curls than standard curls.",
                video: "assets/videos/Hammer_Curls.mp4",
                poster: "assets/posters/Hammer_Curls.jpg"
              },
              {
                id: "dumbbell-reverse-curls",
                name: "Dumbbell Reverse Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "2-1-2",
                restSec: 60,
                cue: "Hold dumbbells with palms facing down (overhand) and curl smoothly.",
                homeTip: "Use lighter weight to keep wrists straight and strong.",
                video: "assets/videos/Standing_Dumbbell_Reverse_Curl.mp4",
                poster: "assets/posters/Standing_Dumbbell_Reverse_Curl.jpg"
              },
              {
                id: "cross-body-hammer-curls",
                name: "Cross-Body Hammer Curls",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / arm",
                tempo: "2-1-2",
                restSec: 60,
                cue: "Curl each dumbbell diagonally across your chest toward the opposite shoulder.",
                homeTip: "Keep your torso still — don't twist with the weight.",
                video: "assets/videos/Cross_Body_Hammer_Curl.mp4",
                poster: "assets/posters/Cross_Body_Hammer_Curl.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Rest forearms on your thighs palms-up and curl the dumbbells using only your wrists.",
                homeTip: "Let the dumbbell roll slightly toward your fingertips at the bottom.",
                video: "assets/videos/Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench.mp4",
                poster: "assets/posters/Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench.jpg"
              },
              {
                id: "farmers-carry",
                name: "Farmer's Carry",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "30-45s walk",
                tempo: "Steady",
                restSec: 60,
                cue: "Hold heavy dumbbells at your sides, stand tall with shoulders packed, and walk steadily.",
                homeTip: "Walk laps in your hallway or march in place if space is tight.",
                video: "assets/videos/Farmers_Walk.mp4",
                poster: "assets/posters/Farmers_Walk.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Rest forearms on thighs palms-down and lift the backs of your hands up.",
                homeTip: "Use light weight — extensors fatigue fast.",
                video: "assets/videos/Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench.mp4",
                poster: "assets/posters/Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Neutral grip builds both the brachialis and brachioradialis.",
                homeTip: "Squeeze the dumbbell handle tightly on every rep.",
                video: "assets/videos/Hammer_Curls.mp4",
                poster: "assets/posters/Hammer_Curls.jpg"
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
    warmup: [
      "10 Bodyweight Squats (slow tempo)",
      "10/side Hip Circles & Leg Swings",
      "10/side Shoulder Pass-throughs / Arm Circles",
      "20s Dead Bug or Cat-Cow Core Activation"
    ],
    cooldown: [
      "30s/leg Standing Quad Stretch",
      "30s/leg Seated or Standing Hamstring Stretch",
      "30s/side Shoulder Cross-Body Stretch"
    ],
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
            caption: "Back leg anatomy: Glutes, Hamstrings, Adductors & Calves"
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
                tempo: "3-1-1",
                restSec: 90,
                cue: "Hold one dumbbell vertically at your chest, keep torso upright, and sit deep between your knees.",
                homeTip: "Elevate heels slightly on a folded mat/book if ankle mobility is tight.",
                video: "assets/videos/Goblet_Squat.mp4",
                poster: "assets/posters/Goblet_Squat.jpg"
              },
              {
                id: "dumbbell-reverse-lunges-quads",
                name: "Dumbbell Reverse Lunges",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / leg",
                tempo: "2-1-1",
                restSec: 75,
                cue: "Step back softly, drop back knee toward the floor, and drive up through your front heel.",
                homeTip: "Easier on the knees than forward lunges and needs very little floor space.",
                video: "assets/videos/Dumbbell_Lunges.mp4",
                poster: "assets/posters/Dumbbell_Lunges.jpg"
              },
              {
                id: "dumbbell-split-squats",
                name: "Dumbbell Split Squats",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / leg",
                tempo: "3-1-1",
                restSec: 75,
                cue: "Stay in a staggered stance and lower straight down with your front shin slightly forward.",
                homeTip: "Hold a wall/chair with one hand if balance limits your leg drive.",
                video: "assets/videos/Split_Squat_with_Dumbbells.mp4",
                poster: "assets/posters/Split_Squat_with_Dumbbells.jpg"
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
                tempo: "3-1-1",
                restSec: 90,
                cue: "Push hips straight back with a flat back and soft knees until you feel a deep hamstring stretch.",
                homeTip: "Stop lowering as soon as your hips stop moving backward.",
                video: "assets/videos/Stiff-Legged_Dumbbell_Deadlift.mp4",
                poster: "assets/posters/Stiff-Legged_Dumbbell_Deadlift.jpg"
              },
              {
                id: "single-leg-rdl",
                name: "Single-Leg Dumbbell Romanian Deadlift",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10 / leg",
                tempo: "3-1-1",
                restSec: 60,
                cue: "Hinge on one leg while the back leg extends straight behind you for balance.",
                homeTip: "Use a B-stance (kickstand back toe) if single-leg balance is tricky.",
                video: "assets/videos/Kettlebell_One-Legged_Deadlift.mp4",
                poster: "assets/posters/Kettlebell_One-Legged_Deadlift.jpg"
              },
              {
                id: "standing-hamstring-curl",
                name: "Standing Dumbbell Hamstring Curl",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15 / leg",
                tempo: "2-1-2",
                restSec: 60,
                cue: "Hold a wall for balance, pinch a light dumbbell between your feet or ankle, and curl heel to glute.",
                homeTip: "Alternatively, perform sliding floor hamstring curls using socks on a smooth floor.",
                video: "assets/videos/Stiff-Legged_Dumbbell_Deadlift.mp4",
                poster: "assets/posters/Stiff-Legged_Dumbbell_Deadlift.jpg"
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
                tempo: "3-1-1",
                restSec: 75,
                cue: "Take a wide stance with toes pointed out ~45° and hold a dumbbell between your legs.",
                homeTip: "Keep your knees tracking in line with your toes.",
                video: "assets/videos/Plie_Dumbbell_Squat.mp4",
                poster: "assets/posters/Plie_Dumbbell_Squat.jpg"
              },
              {
                id: "dumbbell-lateral-lunges",
                name: "Dumbbell Lateral Lunges",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / side",
                tempo: "2-1-1",
                restSec: 60,
                cue: "Step wide to the side, sit back into that hip while keeping the trailing leg straight.",
                homeTip: "Great for hip mobility as well as inner-thigh strength.",
                video: "assets/videos/Dumbbell_Lunges.mp4",
                poster: "assets/posters/Dumbbell_Lunges.jpg"
              },
              {
                id: "wide-stance-goblet-squats",
                name: "Wide-Stance Goblet Squats",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "3-1-1",
                restSec: 75,
                cue: "Keep chest proud and push knees out over toes as you descend.",
                homeTip: "Pause 1 second at the bottom to maximize adductor recruitment.",
                video: "assets/videos/Plie_Dumbbell_Squat.mp4",
                poster: "assets/posters/Plie_Dumbbell_Squat.jpg"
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
                tempo: "2-2-2",
                restSec: 60,
                cue: "Rest a dumbbell across your hips, drive through heels, and squeeze glutes at the top.",
                homeTip: "Place a folded towel under the dumbbell for hip comfort.",
                video: "assets/videos/Butt_Lift_Bridge.mp4",
                poster: "assets/posters/Butt_Lift_Bridge.jpg"
              },
              {
                id: "dumbbell-reverse-lunges-glutes",
                name: "Dumbbell Reverse Lunges (Glute Bias)",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "10-12 / leg",
                tempo: "2-1-1",
                restSec: 60,
                cue: "Take a slightly longer step back and lean torso slightly forward to load the glutes.",
                homeTip: "Keep weight in your front heel.",
                video: "assets/videos/Dumbbell_Rear_Lunge.mp4",
                poster: "assets/posters/Dumbbell_Rear_Lunge.jpg"
              },
              {
                id: "dumbbell-frog-pumps",
                name: "Dumbbell Frog Pumps",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "20",
                tempo: "1-1-1",
                restSec: 45,
                cue: "Press soles of feet together, knees wide, dumbbell on hips, and pulse hips up.",
                homeTip: "Tuck chin slightly toward chest to keep lower back neutral.",
                video: "assets/videos/Butt_Lift_Bridge.mp4",
                poster: "assets/posters/Butt_Lift_Bridge.jpg"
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
                tempo: "2-2-2",
                restSec: 45,
                cue: "Rise high onto the balls of your feet, pause 1-2 seconds at the top, and lower slowly.",
                homeTip: "Stand on a thick book or step edge for a deeper stretch.",
                video: "assets/videos/Standing_Dumbbell_Calf_Raise.mp4",
                poster: "assets/posters/Standing_Dumbbell_Calf_Raise.jpg"
              },
              {
                id: "single-leg-calf-raises",
                name: "Single-Leg Dumbbell Calf Raises",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15 / leg",
                tempo: "2-2-2",
                restSec: 45,
                cue: "Hold a dumbbell in one hand and steady yourself on a wall with the other.",
                homeTip: "Doubles the load without needing heavier dumbbells.",
                video: "assets/videos/Standing_Dumbbell_Calf_Raise.mp4",
                poster: "assets/posters/Standing_Dumbbell_Calf_Raise.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Lean your upper back against a wall with feet ~1.5 ft out and pull toes up toward your shins.",
                homeTip: "Walk feet further from the wall to make it harder.",
                video: "assets/videos/Standing_Dumbbell_Calf_Raise.mp4",
                poster: "assets/posters/Standing_Dumbbell_Calf_Raise.jpg"
              },
              {
                id: "seated-tibialis-raises",
                name: "Seated Tibialis Raises",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "15-20",
                tempo: "2-1-2",
                restSec: 45,
                cue: "Sit on a chair/bed edge, heels planted, and flex toes upward.",
                homeTip: "Rest a light dumbbell across your toes for extra resistance.",
                video: "assets/videos/Seated_Calf_Raise.mp4",
                poster: "assets/posters/Seated_Calf_Raise.jpg"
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Raise dumbbells to eye level with straight/soft elbows; avoid swinging your torso.",
                homeTip: "Alternate arms if your lower back starts to arch.",
                video: "assets/videos/Front_Dumbbell_Raise.mp4",
                poster: "assets/posters/Front_Dumbbell_Raise.jpg"
              },
              {
                id: "dumbbell-shoulder-press",
                name: "Dumbbell Shoulder Press",
                equipment: "Dumbbell",
                defaultSets: "4",
                defaultReps: "10-12",
                tempo: "3-1-1",
                restSec: 75,
                cue: "Brace your core, keep ribs down, and press overhead until biceps frame your ears.",
                homeTip: "Can be done seated on a sturdy chair or standing (more core work).",
                video: "assets/videos/Dumbbell_Shoulder_Press.mp4",
                poster: "assets/posters/Dumbbell_Shoulder_Press.jpg"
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
                tempo: "2-1-3",
                restSec: 60,
                cue: "Lead with elbows slightly forward in the scapular plane up to shoulder height.",
                homeTip: "Slow down the lowering phase (3s) to make lighter dumbbells feel heavy.",
                video: "assets/videos/Side_Lateral_Raise.mp4",
                poster: "assets/posters/Side_Lateral_Raise.jpg"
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
                tempo: "2-1-2",
                restSec: 60,
                cue: "Hinge forward ~45–60° and row with elbows flared wide to hit the rear delts.",
                homeTip: "Keep your neck neutral — look at the floor a few feet ahead.",
                video: "assets/videos/Bent_Over_Two-Dumbbell_Row_With_Palms_In.mp4",
                poster: "assets/posters/Bent_Over_Two-Dumbbell_Row_With_Palms_In.jpg"
              },
              {
                id: "bent-over-reverse-fly",
                name: "Bent-Over Dumbbell Reverse Fly",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "2-1-2",
                restSec: 60,
                cue: "With a flat back, sweep light dumbbells out to the sides in a wide arc.",
                homeTip: "Rest your forehead on the back of a chair for extra stability.",
                video: "assets/videos/Seated_Bent-Over_Rear_Delt_Raise.mp4",
                poster: "assets/posters/Seated_Bent-Over_Rear_Delt_Raise.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Hold a dumbbell on your upper chest and curl your ribcage toward your pelvis.",
                homeTip: "Exhale sharply at the top of every crunch.",
                video: "assets/videos/Crunches.mp4",
                poster: "assets/posters/Crunches.jpg"
              },
              {
                id: "reverse-crunch",
                name: "Reverse Crunch",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "15",
                tempo: "2-1-2",
                restSec: 45,
                cue: "Lift your hips slightly off the floor by curling your knees toward your chest.",
                homeTip: "Lower hips slowly without letting your lower back arch off the mat.",
                video: "assets/videos/Reverse_Crunch.mp4",
                poster: "assets/posters/Reverse_Crunch.jpg"
              },
              {
                id: "dumbbell-toe-reach-crunch",
                name: "Dumbbell Toe-Reach Crunch",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "12-15",
                tempo: "2-1-2",
                restSec: 45,
                cue: "Legs vertical, press a light dumbbell straight up toward your toes.",
                homeTip: "Keep knees slightly soft if hamstrings are tight.",
                video: "assets/videos/Toe_Touchers.mp4",
                poster: "assets/posters/Toe_Touchers.jpg"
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
                tempo: "2-1-2",
                restSec: 45,
                cue: "Hold one dumbbell at a time, bend cleanly to the side, and pull back upright using your obliques.",
                homeTip: "Avoid leaning forward or backward — move strictly side-to-side.",
                video: "assets/videos/Dumbbell_Side_Bend.mp4",
                poster: "assets/posters/Dumbbell_Side_Bend.jpg"
              },
              {
                id: "dumbbell-russian-twists",
                name: "Dumbbell Russian Twists",
                equipment: "Dumbbell",
                defaultSets: "3",
                defaultReps: "20 total",
                tempo: "Controlled",
                restSec: 45,
                cue: "Lean back slightly with a tall spine and rotate your torso from side to side.",
                homeTip: "Keep heels on the floor if your hip flexors take over.",
                video: "assets/videos/Russian_Twist.mp4",
                poster: "assets/posters/Russian_Twist.jpg"
              },
              {
                id: "side-plank-hip-dips",
                name: "Side Plank Hip Dips",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "12 / side",
                tempo: "2-1-2",
                restSec: 45,
                cue: "From a forearm side plank, tap your hip lightly toward the floor and drive back up.",
                homeTip: "Use a folded yoga mat under your forearm.",
                video: "assets/videos/Side_Bridge.mp4",
                poster: "assets/posters/Side_Bridge.jpg"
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
                tempo: "3-1-2",
                restSec: 45,
                cue: "Keep your lower back pressed flat against the floor while extending opposite arm and leg.",
                homeTip: "Only lower your leg as far as your lower back stays glued to the floor.",
                video: "assets/videos/Dead_Bug.mp4",
                poster: "assets/posters/Dead_Bug.jpg"
              },
              {
                id: "forearm-plank",
                name: "Forearm Plank",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "45-60s",
                tempo: "Isometric",
                restSec: 45,
                cue: "Squeeze glutes and quads, keep shoulders over elbows, and breathe steadily.",
                homeTip: "Focus on quality tension rather than holding with sagging hips.",
                video: "assets/videos/Plank.mp4",
                poster: "assets/posters/Plank.jpg"
              },
              {
                id: "core-bird-dogs",
                name: "Bird Dogs",
                equipment: "Bodyweight",
                defaultSets: "3",
                defaultReps: "10-12 / side",
                tempo: "2-2-2",
                restSec: 45,
                cue: "Move slowly with zero lower-back arch; pause 1 second at full extension.",
                homeTip: "Great spine-friendly finisher.",
                video: "assets/videos/Superman.mp4",
                poster: "assets/posters/Superman.jpg"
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
