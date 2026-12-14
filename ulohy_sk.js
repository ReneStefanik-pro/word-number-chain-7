/* ============================================================================
   JAZYKOVÝ BALÍK PRE HRU REŤAZOVÁ REAKCIA – SLOVENČINA (ulohy_sk.js)
   ============================================================================
   ŠTRUKTÚRA SÚBORU A AKO PRIDÁVAŤ NOVÉ ÚLOHY:

   1. Objekt `window.JAZYKY.sk` obsahuje 4 hlavné časti:
      - `meta`      : základné informácie o jazyku (názov, vlajka, kód pre HTML)
      - `ui`        : všetky texty rozhrania, tlačidiel, hlášok a pravidiel
      - `generator` : operácie pre tlačidlo "Náhodná reťaz"
      - `puzzles`   : zoznam vstavaných úloh rozdelený na `numbers` a `words`

   2. Ako pridať novú úlohu do `puzzles.numbers` alebo `puzzles.words`:
      Skopíruj nasledujúcu šablónu a vlož ju do poľa:

      {
        id: "sk-num-4",               // jedinečné ID úlohy (napr. sk-num-4, sk-word-4)
        title: "Názov mojej úlohy",   // názov zobrazený v zozname
        start: "10",                  // počiatočná hodnota (číslo alebo slovo)
        steps: [                      // MUSÍ obsahovať PRESNE 7 krokov!
          ["Zadanie 1. kroku", "správna odpoveď", "Text nápovedy"],
          ["Zadanie 2. kroku", "správna odpoveď", "Text nápovedy"],
          ["Zadanie 3. kroku", "správna odpoveď", "Text nápovedy"],
          ["Zadanie 4. kroku", "správna odpoveď", "Text nápovedy"],
          ["Zadanie 5. kroku", "správna odpoveď", "Text nápovedy"],
          ["Zadanie 6. kroku", "správna odpoveď", "Text nápovedy"],
          ["Zadanie 7. kroku", "správna odpoveď", "Text nápovedy"]
        ]
      }

   3. Pravidlá porovnávania odpovedí v hre:
      - Veľké a malé písmená sa nerozlišujú (napr. "pes" == "PES").
      - Diakritika a medzery sa ignorujú (napr. "čučoriedka" == "cucoriedka").
      - Pri číslach sa desatinná čiarka automaticky mení na bodku (2,5 == 2.5).
   ============================================================================ */

window.JAZYKY = window.JAZYKY || {};

window.JAZYKY.sk = {
  // ===== 1. METADÁTA JAZYKA =====
  meta: {
    nazov: "Slovenčina",
    vlajka: "🇸🇰",
    htmlLang: "sk"
  },

  // ===== 2. TEXTY POUŽÍVATEĽSKÉHO ROZHRANIA (UI) =====
  ui: {
    pageTitle: "Reťazová reakcia",
    gameName: "Reťazová reakcia",
    subtitle: "Vyrieš 7 nadväzujúcich krokov od štartu až do cieľa",

    // Úvodná obrazovka
    welcomeText: "Logická hra, v ktorej každý výsledok slúži ako vstup pre ďalší krok. Vyber si jazyk a pusti sa do riešenia.",
    langLabel: "Jazyk hry",
    playBtn: "Hrať",
    langNote: "Jazyk môžeš kedykoľvek zmeniť v hornej lište alebo cez ikonu ⚙️.",

    // Navigácia a záložky
    rules: "Pravidlá",
    tabNumbers: "🔢 Číselné",
    tabWords: "🔤 Slovné",
    tabGenerator: "✨ Vlastná reťaz",
    deleteCustom: "Zmazať vlastnú",
    nextPuzzle: "Ďalšia úloha ➔",

    // Pravidlá (môžu obsahovať základné HTML značky)
    rulesHtml: `
      <strong>Ako hrať Reťazovú reakciu:</strong><br>
      1. Na začiatku vidíš <strong>štartovaciu hodnotu</strong> (číslo alebo slovo).<br>
      2. Tvojou úlohou je postupne vyriešiť <strong>7 krokov</strong>. Výsledok 1. kroku použiješ ako vstup do 2. kroku, výsledok 2. kroku do 3. kroku atď.<br>
      3. Na overenie celej reťaze máš <strong>3 pokusy</strong>. Ak urobíš chybu v niektorom kroku, chyba sa prenesie aj do ďalších krokov.<br>
      4. Pri každom kroku môžeš využiť <strong>Nápovedu</strong> bez straty pokusu.
    `,

    // Herná plocha
    startLabel: "Štartovacia hodnota",
    attemptsLeft: "Zostávajúce pokusy:",
    clearFields: "Vymazať polia",
    check: "Overiť reťaz",
    noPuzzles: "V tejto kategórii zatiaľ nie sú žiadne úlohy.",

    // Karty krokov
    stepBadge: "Krok {n} / 7",
    inputStart: "Vstup: štart ({v})",
    inputPrev: "Vstup: výsledok z kroku {n}",
    stepPlaceholder: "Tvoja odpoveď pre krok {n}...",
    hintBtn: "💡 Nápoveda",
    noHint: "Pre tento krok nie je k dispozícii nápoveda.",

    // Vyhodnotenie a spätná väzba
    fillAll: "Najprv vyplň všetkých 7 krokov!",
    correct: "✓ Správne!",
    wrongFirst: "✕ Tu nastala prvá chyba v reťazi.",
    wrongAfter: "✕ Nesprávne (ovplyvnené chybou v kroku {n}).",
    revealed: "Správna odpoveď: {answer}",

    // Výsledkové okno
    winTitle: "🎉 Výborne! Reťaz je kompletná!",
    winDesc: "Zvládol si to na {used}. pokus. Cieľová hodnota bola: {answer}.",
    loseTitle: "💥 Pokusy sa minuli",
    loseDesc: "Nevadí, skús si odhaliť správne riešenie alebo vyber inú úlohu.",
    copyResult: "📋 Kopírovať výsledok",
    reveal: "👁️ Odhaliť riešenie",
    shareText: "🔗 Reťazová reakcia: {title}\nVýsledok: {score}/3\n{rows}",

    // Generátor vlastných reťazí
    genHead: "Vytvor vlastnú reťazovú úlohu",
    genSub: "Zadaj štart a 7 nadväzujúcich krokov. Úlohu si môžeš uložiť alebo poslať kamarátovi cez odkaz.",
    randomBtn: "🎲 Náhodná číselná reťaz",
    genNameLabel: "Názov úlohy",
    genNamePh: "Napr. Moja matematická výzva",
    genStartLabel: "Štartovacia hodnota",
    genStartPh: "Napr. 12 alebo KNIHA",
    genCatLabel: "Kategória",
    catNumbers: "🔢 Číselná reťaz",
    catWords: "🔤 Slovná reťaz",
    genStepLabel: "KROK {n} z 7",
    genCluePh: "Zadanie pre krok {n} (napr. Pripočítaj 5)",
    genAnsPh: "Správna odpoveď",
    genHintPh: "Nepovinná nápoveda pre hráča",
    savePlay: "💾 Uložiť a hrať",
    exportLink: "🔗 Kopírovať odkaz na zdieľanie",
    clearForm: "Vyčistiť formulár",

    // Hlášky generátora a notifikácie (toast)
    randomTitle: "Náhodná reťaz (štart {start})",
    defaultTitle: "Vlastná reťaz",
    defaultHint: "Bez nápovedy.",
    needStart: "Zadaj štartovaciu hodnotu!",
    needStep: "Vyplň zadanie aj správnu odpoveď v kroku {n}!",
    toastRandom: "Náhodná číselná reťaz bola vygenerovaná!",
    customDeleted: "Vlastná úloha bola zmazaná.",
    resultCopied: "Výsledok bol skopírovaný do schránky!",
    savedPlay: "Úloha bola uložená a spustená!",
    linkCopied: "Odkaz s úlohou bol skopírovaný do schránky!",
    sharedLoaded: "Zdieľaná úloha bola načítaná!"
  },

  // ===== 3. NÁHODNÝ GENERÁTOR ČÍSELNÝCH OPERÁCIÍ =====
  // {n} = vstupné číslo z predchádzajúceho kroku, {r} = vypočítaný výsledok
  generator: {
    ops: [
      { typ: "add", hodnota: 7,  zadanie: "Pripočítaj číslo 7.",            napoveda: "Výpočet: {n} + 7 = {r}" },
      { typ: "add", hodnota: 12, zadanie: "Zväčši číslo o 12.",             napoveda: "Výpočet: {n} + 12 = {r}" },
      { typ: "add", hodnota: 15, zadanie: "Pridaj k výsledku 15.",          napoveda: "Výpočet: {n} + 15 = {r}" },
      { typ: "sub", hodnota: 4,  zadanie: "Odpočítaj číslo 4.",             napoveda: "Výpočet: {n} - 4 = {r}" },
      { typ: "sub", hodnota: 9,  zadanie: "Zmenši číslo o 9.",              napoveda: "Výpočet: {n} - 9 = {r}" },
      { typ: "mul", hodnota: 2,  zadanie: "Vynásob číslo dvomi (zdvojnásob).", napoveda: "Výpočet: {n} × 2 = {r}" },
      { typ: "mul", hodnota: 3,  zadanie: "Vynásob číslo tromi.",            napoveda: "Výpočet: {n} × 3 = {r}" }
    ]
  },

  // ===== 4. VSTAVANÉ ÚLOHY (KAŽDÁ MÁ PRESNE 7 KROKOV) =====
  puzzles: {
    // --- ČÍSELNÉ ÚLOHY ---
    numbers: [
      {
        id: "sk-num-1",
        title: "Rozcvička s číslami",
        start: "8",
        steps: [
          ["Vynásob štartovacie číslo tromi.", "24", "8 × 3 = 24"],
          ["Pripočítaj počet mesiacov v roku.", "36", "Rok má 12 mesiacov. 24 + 12 = 36"],
          ["Vydel výsledok štyrmi.", "9", "36 ÷ 4 = 9"],
          ["Umocni toto číslo na druhú.", "81", "9 × 9 = 81"],
          ["Odpočítaj počet hodín v jednom dni.", "57", "Deň má 24 hodín. 81 - 24 = 57"],
          ["Pripočítaj najmenšie dvojciferné prvočíslo.", "68", "Najmenšie dvojciferné prvočíslo je 11. 57 + 11 = 68"],
          ["Vydel výsledok dvomi.", "34", "Polovica zo 68 je 34."]
        ]
      },
      {
        id: "sk-num-2",
        title: "Kalendár a čas",
        start: "5",
        steps: [
          ["Vynásob počtom prstov na oboch rukách.", "50", "Na oboch rukách máme 10 prstov. 5 × 10 = 50"],
          ["Pripočítaj počet dní v priestupnom roku.", "416", "Priestupný rok má 366 dní. 50 + 366 = 416"],
          ["Odpočítaj číslo 16.", "400", "416 - 16 = 400"],
          ["Vypočítaj druhú odmocninu z tohto čísla.", "20", "20 × 20 = 400"],
          ["Vynásob počtom minút v jednej hodine.", "1200", "Hodina má 60 minút. 20 × 60 = 1200"],
          ["Vydel číslom 100.", "12", "Škrtni dve nuly: 1200 ÷ 100 = 12"],
          ["Pripočítaj počet týždňov v bežnom roku.", "64", "Rok má 52 týždňov. 12 + 52 = 64"]
        ]
      },
      {
        id: "sk-num-3",
        title: "Geometria a logika",
        start: "100",
        steps: [
          ["Odpočítaj súčet vnútorných uhlov v trojuholníku (v stupňoch).", "-80", "Súčet uhlov v trojuholníku je 180°. 100 - 180 = -80"],
          ["Pripočítaj okrúhlu stovku.", "20", "-80 + 100 = 20"],
          ["Vynásob počtom strán štvorca.", "80", "Štvorec má 4 strany. 20 × 4 = 80"],
          ["Odpočítaj počet sekúnd v jednej minúte.", "20", "Minúta má 60 sekúnd. 80 - 60 = 20"],
          ["Vynásob číslom 5.", "100", "20 × 5 = 100"],
          ["Vydel číslom 4.", "25", "Štvrtina zo 100 je 25."],
          ["Pripočítaj počet nôh pavúka.", "33", "Pavúk má 8 nôh. 25 + 8 = 33"]
        ]
      }
    ],

    // --- SLOVNÉ ÚLOHY ---
    words: [
      {
        id: "sk-word-1",
        title: "Z kuchyne do lesa",
        start: "MÚKA",
        steps: [
          ["Zmeň prvé písmeno tak, aby vzniklo miesto plné trávy a kvetov pri lese.", "LÚKA", "Zmeň M na L a dostaneš slovo LÚKA."],
          ["Vymeň prvé písmeno za R a dostaneš časť tela s prstami.", "RUKA", "Namiesto L daj R -> RUKA."],
          ["Zmeň posledné písmeno za Y a dostaneš množné číslo od predchádzajúceho slova.", "RUKY", "Z RUKA urob množné číslo: RUKY."],
          ["Zmeň prvé písmeno za B a dostaneš lesné stromy s hladkou sivou kôrou (v množnom čísle).", "BUKY", "Strom buk v množnom čísle -> BUKY."],
          ["Vymeň prvé písmeno za L a dostaneš zbrane na strieľanie šípov.", "LUKY", "Šípy sa strieľajú z LUKOV -> LUKY."],
          ["Zmeň prvé písmeno za S a dostaneš uzly na šnúrkach alebo v dreve.", "SUKY", "Uzly na dreve alebo šnúrke sú SUKY."],
          ["Zmeň posledné písmeno na A a dostaneš samicu psa.", "SUKA", "Z SUKY zmeň Y na A -> SUKA."]
        ]
      },
      {
        id: "sk-word-2",
        title: "Premeny slov",
        start: "LES",
        steps: [
          ["Zmeň prvé písmeno za P a dostaneš domáce zviera, ktoré šteká.", "PES", "L -> P = PES."],
          ["Pridaj na koniec slova písmeno Ť a dostaneš zovretú dlaň.", "PESŤ", "PES + Ť = PESŤ."],
          ["Zmeň prvé písmeno za Š a dostaneš číslovku medzi 5 a 7.", "ŠESŤ", "PESŤ -> ŠESŤ."],
          ["Odstráň prvé písmeno Š a dostaneš sloveso (čo robíš, keď máš hlad).", "ESŤ", "ŠESŤ bez Š je ESŤ (jesť)."],
          ["Pridaj na začiatok písmená ZV a dostaneš staršie slovo pre správu alebo novinu.", "ZVESŤ", "ZV + ESŤ = ZVESŤ."],
          ["Odstráň prvé dve písmená (ZV) a pridaj na začiatok písmeno Č.", "ČESŤ", "ZVESŤ -> ČESŤ."],
          ["Zmeň prvé písmeno na V a dostaneš správu alebo chýr.", "VESŤ", "ČESŤ -> VESŤ."]
        ]
      },
      {
        id: "sk-word-3",
        title: "Asociácie a pojmy",
        start: "SLNKO",
        steps: [
          ["Napíš opačnú dennú dobu, kedy slnko nesvieti a na oblohe sú hviezdy.", "NOC", "Opak dňa so slnkom je NOC."],
          ["Ktorý nočný vták je symbolom múdrosti a húka?", "SOVA", "Nočný vták múdrosti je SOVA."],
          ["Aký veľký lesný cicavec má parohy a je príbuzný srnca?", "JELEŇ", "Lesný kráľ s parohmi je JELEŇ."],
          ["Čo padá v zime z oblohy a je to biele a studené?", "SNEH", "V zime padá SNEH."],
          ["Čo postavíš zo snehu z troch gulí a mrkvy namiesto nosa?", "SNEHULIAK", "Postava zo snehu je SNEHULIAK."],
          ["Ktoré ročné obdobie nasleduje hneď po zime?", "JAR", "Po zime prichádza JAR."],
          ["Ktorý jarný cibuľový kvet kvitne na jar (začína na T)?", "TULIPÁN", "Obľúbený jarný cibuľový kvet je TULIPÁN."]
        ]
      }
    ]
  }
};

