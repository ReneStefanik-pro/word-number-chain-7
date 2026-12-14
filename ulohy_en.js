/* ============================================================================
   LANGUAGE PACK FOR CHAIN REACTION GAME – ENGLISH (ulohy_en.js)
   ============================================================================
   FILE STRUCTURE AND HOW TO ADD NEW PUZZLES:

   1. The object `window.JAZYKY.en` contains 4 main sections:
      - `meta`      : basic language metadata (name, flag, HTML lang code)
      - `ui`        : all user interface texts, buttons, alerts, and rules
      - `generator` : math operations for the "Random number chain" button
      - `puzzles`   : built-in puzzles divided into `numbers` and `words`

   2. How to add a new puzzle to `puzzles.numbers` or `puzzles.words`:
      Copy the following template and paste it into the array:

      {
        id: "en-num-4",               // unique puzzle ID (e.g., en-num-4, en-word-4)
        title: "My Custom Puzzle",    // title displayed in the dropdown list
        start: "10",                  // starting value (number or word)
        steps: [                      // MUST contain EXACTLY 7 steps!
          ["Step 1 clue", "correct answer", "Hint text"],
          ["Step 2 clue", "correct answer", "Hint text"],
          ["Step 3 clue", "correct answer", "Hint text"],
          ["Step 4 clue", "correct answer", "Hint text"],
          ["Step 5 clue", "correct answer", "Hint text"],
          ["Step 6 clue", "correct answer", "Hint text"],
          ["Step 7 clue", "correct answer", "Hint text"]
        ]
      }

   3. Answer comparison rules in the game:
      - Case-insensitive (e.g., "dog" == "DOG").
      - Accents/diacritics and spaces are ignored.
      - Decimal commas are automatically converted to dots (2,5 == 2.5).
   ============================================================================ */

window.JAZYKY = window.JAZYKY || {};

window.JAZYKY.en = {
  // ===== 1. LANGUAGE METADATA =====
  meta: {
    nazov: "English",
    vlajka: "🇬🇧",
    htmlLang: "en"
  },

  // ===== 2. USER INTERFACE TEXTS (UI) =====
  ui: {
    pageTitle: "Chain Reaction",
    gameName: "Chain Reaction",
    subtitle: "Solve 7 connected steps from start to finish",

    // Welcome overlay
    welcomeText: "A logic puzzle game where each answer becomes the input for the next step. Choose your language and start playing.",
    langLabel: "Game Language",
    playBtn: "Play",
    langNote: "You can change the language anytime in the top bar or via the ⚙️ icon.",

    // Navigation and tabs
    rules: "Rules",
    tabNumbers: "🔢 Numbers",
    tabWords: "🔤 Words",
    tabGenerator: "✨ Custom Chain",
    deleteCustom: "Delete Custom",
    nextPuzzle: "Next Puzzle ➔",

    // Rules (may contain basic HTML tags)
    rulesHtml: `
      <strong>How to play Chain Reaction:</strong><br>
      1. At the top, you see a <strong>starting value</strong> (a number or a word).<br>
      2. Your goal is to solve <strong>7 connected steps</strong>. The result of step 1 serves as the input for step 2, step 2 for step 3, and so on.<br>
      3. You have <strong>3 attempts</strong> to verify the entire chain. A mistake in an earlier step will carry over to the following steps.<br>
      4. You can use a <strong>Hint</strong> on any step without losing an attempt.
    `,

    // Game board
    startLabel: "Starting Value",
    attemptsLeft: "Attempts left:",
    clearFields: "Clear Fields",
    check: "Check Chain",
    noPuzzles: "There are no puzzles in this category yet.",

    // Step cards
    stepBadge: "Step {n} / 7",
    inputStart: "Input: start ({v})",
    inputPrev: "Input: result from step {n}",
    stepPlaceholder: "Your answer for step {n}...",
    hintBtn: "💡 Hint",
    noHint: "No hint available for this step.",

    // Evaluation and feedback
    fillAll: "Please fill in all 7 steps first!",
    correct: "✓ Correct!",
    wrongFirst: "✕ First mistake in the chain occurred here.",
    wrongAfter: "✕ Incorrect (affected by mistake in step {n}).",
    revealed: "Correct answer: {answer}",

    // Result modal
    winTitle: "🎉 Awesome! The chain is complete!",
    winDesc: "You solved it in attempt #{used}. The final value was: {answer}.",
    loseTitle: "💥 Out of attempts",
    loseDesc: "Don't worry, reveal the solution to see the chain or try another puzzle.",
    copyResult: "📋 Copy Result",
    reveal: "👁️ Reveal Solution",
    shareText: "🔗 Chain Reaction: {title}\nScore: {score}/3\n{rows}",

    // Custom chain generator
    genHead: "Create Your Own Chain Puzzle",
    genSub: "Enter a starting value and 7 connected steps. You can save it locally or share it with a friend via link.",
    randomBtn: "🎲 Random Number Chain",
    genNameLabel: "Puzzle Title",
    genNamePh: "e.g. My Math Challenge",
    genStartLabel: "Starting Value",
    genStartPh: "e.g. 12 or BOOK",
    genCatLabel: "Category",
    catNumbers: "🔢 Number Chain",
    catWords: "🔤 Word Chain",
    genStepLabel: "STEP {n} of 7",
    genCluePh: "Clue for step {n} (e.g. Add 5)",
    genAnsPh: "Correct answer",
    genHintPh: "Optional hint for the player",
    savePlay: "💾 Save & Play",
    exportLink: "🔗 Copy Share Link",
    clearForm: "Clear Form",

    // Generator alerts and toast notifications
    randomTitle: "Random Chain (start {start})",
    defaultTitle: "Custom Chain",
    defaultHint: "No hint provided.",
    needStart: "Please enter a starting value!",
    needStep: "Please fill in both the clue and the answer for step {n}!",
    toastRandom: "Random number chain generated!",
    customDeleted: "Custom puzzle deleted.",
    resultCopied: "Result copied to clipboard!",
    savedPlay: "Puzzle saved and loaded!",
    linkCopied: "Shareable puzzle link copied to clipboard!",
    sharedLoaded: "Shared puzzle loaded!"
  },

  // ===== 3. RANDOM NUMBER GENERATOR OPERATIONS =====
  // {n} = input number from previous step, {r} = calculated result
  generator: {
    ops: [
      { typ: "add", hodnota: 7,  zadanie: "Add 7 to the number.",               napoveda: "Calculation: {n} + 7 = {r}" },
      { typ: "add", hodnota: 12, zadanie: "Increase the number by 12.",         napoveda: "Calculation: {n} + 12 = {r}" },
      { typ: "add", hodnota: 15, zadanie: "Add 15 to the result.",              napoveda: "Calculation: {n} + 15 = {r}" },
      { typ: "sub", hodnota: 4,  zadanie: "Subtract 4 from the number.",        napoveda: "Calculation: {n} - 4 = {r}" },
      { typ: "sub", hodnota: 9,  zadanie: "Decrease the number by 9.",          napoveda: "Calculation: {n} - 9 = {r}" },
      { typ: "mul", hodnota: 2,  zadanie: "Multiply the number by 2 (double).", napoveda: "Calculation: {n} × 2 = {r}" },
      { typ: "mul", hodnota: 3,  zadanie: "Multiply the number by 3.",          napoveda: "Calculation: {n} × 3 = {r}" }
    ]
  },

  // ===== 4. BUILT-IN PUZZLES (EACH HAS EXACTLY 7 STEPS) =====
  puzzles: {
    // --- NUMBER PUZZLES ---
    numbers: [
      {
        id: "en-num-1",
        title: "Number Warm-Up",
        start: "8",
        steps: [
          ["Multiply the starting number by 3.", "24", "8 × 3 = 24"],
          ["Add the number of months in a year.", "36", "There are 12 months in a year. 24 + 12 = 36"],
          ["Divide the result by 4.", "9", "36 ÷ 4 = 9"],
          ["Square this number (multiply it by itself).", "81", "9 × 9 = 81"],
          ["Subtract the number of hours in a single day.", "57", "A day has 24 hours. 81 - 24 = 57"],
          ["Add the smallest two-digit prime number.", "68", "The smallest two-digit prime number is 11. 57 + 11 = 68"],
          ["Divide the result by 2.", "34", "Half of 68 is 34."]
        ]
      },
      {
        id: "en-num-2",
        title: "Calendar & Time",
        start: "5",
        steps: [
          ["Multiply by the total number of fingers on both hands.", "50", "There are 10 fingers on both hands. 5 × 10 = 50"],
          ["Add the number of days in a leap year.", "416", "A leap year has 366 days. 50 + 366 = 416"],
          ["Subtract 16.", "400", "416 - 16 = 400"],
          ["Find the square root of this number.", "20", "20 × 20 = 400"],
          ["Multiply by the number of minutes in one hour.", "1200", "There are 60 minutes in an hour. 20 × 60 = 1200"],
          ["Divide by 100.", "12", "Drop two zeros: 1200 ÷ 100 = 12"],
          ["Add the number of weeks in a standard year.", "64", "A year has 52 weeks. 12 + 52 = 64"]
        ]
      },
      {
        id: "en-num-3",
        title: "Geometry & Logic",
        start: "100",
        steps: [
          ["Subtract the sum of interior angles in a triangle (in degrees).", "-80", "Angles in a triangle add up to 180°. 100 - 180 = -80"],
          ["Add a full hundred.", "20", "-80 + 100 = 20"],
          ["Multiply by the number of sides in a square.", "80", "A square has 4 sides. 20 × 4 = 80"],
          ["Subtract the number of seconds in one minute.", "20", "A minute has 60 seconds. 80 - 60 = 20"],
          ["Multiply by 5.", "100", "20 × 5 = 100"],
          ["Divide by 4.", "25", "A quarter of 100 is 25."],
          ["Add the number of legs on a spider.", "33", "A spider has 8 legs. 25 + 8 = 33"]
        ]
      }
    ],

    // --- WORD PUZZLES ---
    words: [
      {
        id: "en-word-1",
        title: "Word Ladder: Cold to Hare",
        start: "COLD",
        steps: [
          ["Change the third letter to get a thin rope or electrical cable.", "CORD", "Replace L with R -> CORD."],
          ["Change the first letter to get a single unit of language.", "WORD", "Replace C with W -> WORD."],
          ["Change the second letter to get a hospital room or division.", "WARD", "Replace O with A -> WARD."],
          ["Change the last letter to get the opposite of cool.", "WARM", "Replace D with M -> WARM."],
          ["Change the first letter to get agricultural land with crops and animals.", "FARM", "Replace W with F -> FARM."],
          ["Change the last letter to get the price paid for a bus or train ticket.", "FARE", "Replace M with E -> FARE."],
          ["Change the first letter to get a fast, long-eared rabbit-like animal.", "HARE", "Replace F with H -> HARE."]
        ]
      },
      {
        id: "en-word-2",
        title: "Letter Transformations",
        start: "CAT",
        steps: [
          ["Change the first letter to get something you wear on your head.", "HAT", "Replace C with H -> HAT."],
          ["Add the letter E to the end to get a strong feeling of dislike.", "HATE", "HAT + E = HATE."],
          ["Change the first letter to get a swinging door in a fence.", "GATE", "Replace H with G -> GATE."],
          ["Change the first letter to get a time on the calendar (month and day).", "DATE", "Replace G with D -> DATE."],
          ["Remove the first letter to get the past tense of 'eat'.", "ATE", "DATE without D is ATE."],
          ["Add the letter L to the beginning to get the opposite of early.", "LATE", "L + ATE = LATE."],
          ["Change the first letter to get a companion or friend.", "MATE", "Replace L with M -> MATE."]
        ]
      },
      {
        id: "en-word-3",
        title: "Associations & Concepts",
        start: "SUN",
        steps: [
          ["Write the opposite time of day when stars appear in the dark sky.", "NIGHT", "The opposite of daytime with the sun is NIGHT."],
          ["Which nocturnal bird is a symbol of wisdom and hoots?", "OWL", "The wise night bird is an OWL."],
          ["What large forest mammal has antlers and is related to the elk?", "DEER", "A forest animal with antlers is a DEER."],
          ["What white, cold flakes fall from the sky in winter?", "SNOW", "In winter, SNOW falls from the clouds."],
          ["What figure do you build out of three snowballs and a carrot nose?", "SNOWMAN", "A person built of snow is a SNOWMAN."],
          ["Which season comes immediately after winter?", "SPRING", "After winter comes SPRING."],
          ["Which famous cup-shaped spring flower grows from a bulb (starts with T)?", "TULIP", "A popular spring bulb flower is a TULIP."]
        ]
      }
    ]
  }
};

