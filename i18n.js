/* Dicele in English and German.

The game writes English. In German, every text that lands on the page (messages, toasts,
buttons, alarms, tables, the help) is swapped for its German version as it appears: exact
texts through DE_TEXT, texts with numbers in them through DE_RULES. A text with no German
version simply stays English. Loaded before script.js, so it sees everything the game writes. */

const LANG_KEY = "dicele-lang";
let lang = (() => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "de") return saved;
  } catch {
    // Storage unavailable: go by the browser
  }
  return /^de\b/i.test(navigator.language || "") ? "de" : "en";
})();

// Exact texts, English -> German
const DE_TEXT = new Map(
  Object.entries({
    // ---------- Page ----------
    "Multi": "Multi",
    "Multiplier from the Wheel of Wealth": "Multiplikator vom Glücksrad",
    "Leaderboard": "Bestenliste",
    "How to play": "Spielanleitung",
    "Toggle flashy animations": "Grelle Animationen an/aus",
    "Flashy animations (screen flashes & strobing)": "Grelle Animationen (Bildschirmblitze & Stroboskop)",
    "Slow text: messages stay twice as long": "Langsamer Text: Meldungen bleiben doppelt so lange",
    "STFU: hide all messages and the elevator": "STFU: alle Meldungen und den Aufzug ausblenden",
    "STFU: no messages, hints or elevator": "STFU: keine Meldungen, Tipps oder Aufzug",
    "Toggle sound": "Ton an/aus",
    "THE INFINITE CASINO TOWER": "DER UNENDLICHE CASINO-TURM",
    "▲ ENTER ▲": "▲ EINTRETEN ▲",
    "? HOW TO PLAY": "? SPIELANLEITUNG",
    "tap to enter · sound on · one game every 8 hours": "tippen zum Eintreten · Ton an · ein Spiel alle 8 Stunden",
    "CASHING OUT": "AUSZAHLUNG",
    "vs. 6 million simulated games": "gegen 6 Millionen simulierte Spiele",
    "Chips": "Chips",
    "Floors": "Etagen",
    "Rounds": "Runden",
    "WHERE YOU LANDED": "WO DU GELANDET BIST",
    "🍀 VERY BAD LUCK! 🍀": "🍀 SO EIN PECH! 🍀",
    "BRONZE or worse? The house feels bad and lets you try again. It doesn't use up your next game.":
      "BRONZE oder schlechter? Das Haus hat Mitleid und lässt dich nochmal spielen. Dein nächstes Spiel bleibt dir trotzdem.",
    "🍀 TRY AGAIN! 🍀": "🍀 NOCHMAL VERSUCHEN! 🍀",
    "HIGH SCORE!": "HIGHSCORE!",
    "save as": "speichern als",
    "SAVE": "SPEICHERN",
    "EDIT": "ÄNDERN",
    "SKIP": "ÜBERSPRINGEN",
    "your initials": "deine Initialen",
    "▲ NEW GAME ▲": "▲ NEUES SPIEL ▲",
    "Close": "Schließen",
    "🏆 LEADERBOARD": "🏆 BESTENLISTE",
    "top 10 on this device": "Top 10 auf diesem Gerät",
    "clear leaderboard": "Bestenliste löschen",
    "History": "Verlauf",
    "📜 HISTORY": "📜 VERLAUF",
    "every round this game: R = round, white = dice total, gold = bonus chips, ▲ = floors climbed":
      "jede Runde dieses Spiels: R = Runde, weiß = Augensumme, gold = Bonus-Chips, ▲ = Etagen hoch",
    "no rounds yet": "noch keine Runden",
    "HOW TO PLAY": "SPIELANLEITUNG",
    "HOW THE TABLE GROWS": "SO WÄCHST DER TISCH",
    "TIERS": "RÄNGE",
    "Shares come from 6,000,000 simulated games (tools/simulate.py).": "Die Anteile stammen aus 6.000.000 simulierten Spielen (tools/simulate.py).",
    "Floor": "Etage",
    "Dice": "Würfel",
    "Score": "Punkte",
    "Best": "Rekord",
    "Bonuses: unlocked by rolling a yazzy of that number": "Boni: freigeschaltet durch ein Yazzy dieser Zahl",
    "d4 shelf": "d4-Regal",
    "Golden d10": "Goldener d10",
    "Drifting die": "Fallender Würfel",
    "Where your score sits among 6 million simulated games": "Wo deine Punkte unter 6 Millionen simulierten Spielen liegen",
    "> place your bets": "> machen Sie Ihr Spiel",
    "Tap NEW GAME to play. New here? The ? button explains everything.": "Tippe auf NEUES SPIEL. Neu hier? Der ?-Knopf erklärt alles.",
    "★ SILVER REROLL ★": "★ SILBER-NEUWURF ★",
    "⏩ INSTA-AUTOROLL: OFF": "⏩ SOFORT-AUTOWURF: AUS",
    "⏩ INSTA-AUTOROLL: ON": "⏩ SOFORT-AUTOWURF: AN",
    "📜 HISTORY": "📜 VERLAUF",
    "TOP FLOOR": "HÖCHSTE ETAGE",
    "· tap the falling dice ·": "· tippe die fallenden Würfel an ·",
    "▲ FL": "▲ ET",
    "WHEEL OF WEALTH": "GLÜCKSRAD",
    "MULTI": "MULTI",
    "■ STOP ■": "■ STOPP ■",

    // ---------- Buttons and hints ----------
    "☟ TAP YOUR DICE ☟": "☟ TIPP DEINE WÜRFEL ☟",
    "every die rolls with its own tap": "jeder Würfel rollt mit seinem eigenen Tipp",
    "✔ CONTINUE ✔": "✔ WEITER ✔",
    "or tap a glowing 1 to reroll it": "oder tippe eine leuchtende 1 zum Neuwurf",
    "✔ KEEP ALL & CONTINUE ✔": "✔ ALLE BEHALTEN & WEITER ✔",
    "tap dice to hold them": "tippe Würfel zum Halten an",
    "✗ CASH OUT ✗": "✗ AUSZAHLEN ✗",
    "one game every 8 hours": "ein Spiel alle 8 Stunden",
    "Tap the dice themselves to roll them!": "Tippe die Würfel selbst an, um sie zu werfen!",
    "Tap STOP (or the wheel) to stop the Wheel of Wealth. A high number = big multiplier.":
      "Tippe STOPP (oder das Rad), um das Glücksrad anzuhalten. Hohe Zahl = großer Multiplikator.",
    "The golden one is your CLUTCH TAP: hand-rollers' last die feels luckier...":
      "Der goldene ist dein CLUTCH-TIPP: der letzte Würfel von Handwürflern hat mehr Glück...",
    "Happy? Tap CONTINUE.": "Zufrieden? Tippe WEITER.",
    "Very bad luck! Tap the clover for another game on the house.": "So ein Pech! Tippe auf das Kleeblatt für ein Spiel aufs Haus.",
    "Tap NEW GAME to play again. The trophy at the top shows your leaderboard.":
      "Tippe auf NEUES SPIEL für noch eine Runde. Der Pokal oben zeigt deine Bestenliste.",
    "One game every 8 hours. Rumor says the logo hides a secret door...":
      "Ein Spiel alle 8 Stunden. Gerüchten zufolge versteckt das Logo eine Geheimtür...",
    "Rough start? The house is buying you another game.": "Holpriger Start? Das Haus spendiert dir noch ein Spiel.",

    // ---------- Dice ----------
    "BAD d20": "BÖSER d20",
    "GOOD d20 ☺": "GUTER d20 ☺",
    "GHOST d20": "GEISTER-d20",
    "STREET d8": "STRASSEN-d8",
    "BLOCKED!": "GEBLOCKT!",
    "SHIELD!": "SCHILD!",
    "-1/5 DICE!": "-1/5 WÜRFEL!",
    "-1 DIE!": "-1 WÜRFEL!",
    "6 BANKED": "6 GESICHERT",
    "poof": "puff",
    "*crunch*": "*knirsch*",
    "rip die": "RIP Würfel",
    "gone": "weg",
    "yikes": "autsch",
    "REROLL 1s": "1er NEU WÜRFELN",
    "GREEN DIE FOR 2s": "GRÜNER WÜRFEL FÜR 2er",
    "SACRIFICE 3s": "3er OPFERN",
    "d4 SHELF": "d4-REGAL",

    // ---------- Toasts and messages ----------
    "HAND-ROLLER'S\nSECOND CHANCE": "HANDWÜRFLERS\nZWEITE CHANCE",
    "> you rolled it all by hand. the house respects that: roll the round again":
      "> alles von Hand gewürfelt. Das Haus respektiert das: würfle die Runde nochmal",
    "SILVER JACKPOT": "SILBER-JACKPOT",
    "GOLD JACKPOT": "GOLD-JACKPOT",
    "A GOLDEN d10 JOINS YOUR TABLE FOR GOOD": "EIN GOLDENER d10 BLEIBT FÜR IMMER AUF DEINEM TISCH",
    "YAZZY = +1 SIX\nYOU CLIMB ON": "YAZZY = +1 SECHS\nDU STEIGST WEITER",
    "CHIPS ×2 THIS ROUND": "CHIPS ×2 DIESE RUNDE",
    "MULTI ×2 THIS ROUND": "MULTI ×2 DIESE RUNDE",
    "CHIPS & MULTI ×2": "CHIPS & MULTI ×2",
    "A RANDOM DIE ROLLS AGAIN": "EIN ZUFÄLLIGER WÜRFEL ROLLT NOCHMAL",
    "A RANDOM d8 ROLLS AGAIN": "EIN ZUFÄLLIGER d8 ROLLT NOCHMAL",
    "A TEMPORARY DIE JOINS": "EIN GAST-WÜRFEL KOMMT DAZU",
    "A GHOST BAD d20 JOINS": "EIN GEISTER-d20 KOMMT DAZU",
    "BLOCKS A BAD d20": "BLOCKT EINEN BÖSEN d20",
    "MANAGER FROWNS\nNOTHING TO TAKE": "DER MANAGER RUNZELT DIE STIRN\nNICHTS ZU HOLEN",
    "> the others roll again...": "> die anderen rollen nochmal...",
    "SAVED BY SACRIFICE!\nA SIX!": "GERETTET DURCH OPFER!\nEINE SECHS!",
    "> it's... teetering... on a 6...": "> er... wackelt... auf der 6...",
    "LUCKY TIP!\nIT'S A SIX!": "GLÜCKSTIPP!\nES IST EINE SECHS!",
    "100!!!\nSPIN AGAIN": "100!!!\nNOCHMAL DREHEN",
    "> a d1?! it's a 1. it's always a 1.": "> ein d1?! Es ist eine 1. Es ist immer eine 1.",
    "THE END DIE": "DER ENDWÜRFEL",
    "★ ONE MORE ROUND ★": "★ NOCH EINE RUNDE ★",
    "> step right up to the Wheel of Wealth...": "> hereinspaziert zum Glücksrad...",
    "GOOD d20 ROLLED 20!\nBAD d20s IGNORED": "GUTER d20 WIRFT 20!\nBÖSE d20 ZÄHLEN NICHT",
    "> the good d20 smiles: the manager's dice don't count this round":
      "> der gute d20 lächelt: die Würfel des Managers zählen diese Runde nicht",
    "SIX!": "SECHS!",
    "ALL YOUR DICE ARE GONE\nGAME OVER": "ALLE DEINE WÜRFEL SIND WEG\nSPIEL VORBEI",
    "> the CEO sweeps your last dice off the table. the table is empty":
      "> der CEO fegt deine letzten Würfel vom Tisch. Der Tisch ist leer",
    "> the Casino Manager pockets your last die. the table is empty":
      "> der Casino-Manager steckt deinen letzten Würfel ein. Der Tisch ist leer",
    "> uh oh. management is watching": "> oh oh. Die Geschäftsleitung schaut zu",
    "> the President. on the phone. on the table. this is it": "> der Präsident. Am Telefon. Auf dem Tisch. Das war's",
    "☢ THE NUKE DIE ROLLED 1 ☢\nGAME OVER": "☢ DER ATOMWÜRFEL ZEIGT 1 ☢\nSPIEL VORBEI",
    "> the President kept his word. the tower is gone": "> der Präsident hat Wort gehalten. Der Turm ist weg",
    "> the CEO. in person. this is bad": "> der CEO. Persönlich. Das ist schlecht",
    "NOBODY CAME...\nBUT A GOOD d20 DID!": "NIEMAND KAM...\nABER EIN GUTER d20!",
    "> a happy yellow d20 joins your table for good: on a 20, the bad d20s don't count":
      "> ein fröhlicher gelber d20 bleibt für immer auf deinem Tisch: bei einer 20 zählen die bösen d20 nicht",
    "> the mechanic kicked the panel. the elevator moves again!": "> der Mechaniker hat gegen die Tafel getreten. Der Aufzug fährt wieder!",
    "6 x 6 !!!\nTHE TOWER IS SHAKING": "6 x 6 !!!\nDER TURM BEBT",
    "> SECURITY! SECURITY!! (they're dancing too)": "> SECURITY! SECURITY!! (die tanzen auch)",
    "END DICE:\nONE MORE ROUND!": "ENDWÜRFEL:\nNOCH EINE RUNDE!",
    "> an end die beat its bar: one more round. next time every bar is one step higher":
      "> ein Endwürfel hat seine Hürde geschafft: noch eine Runde. Nächstes Mal liegt jede Hürde eine Stufe höher",
    "NEW BEST!": "NEUER REKORD!",
    "🍀 VERY BAD LUCK!\nTRY AGAIN!": "🍀 SO EIN PECH!\nNOCHMAL!",
    "NEW #1 HIGH SCORE!": "NEUER #1 HIGHSCORE!",
    "No scores yet. Go make some bad decisions!": "Noch keine Punkte. Los, triff ein paar schlechte Entscheidungen!",
    "Clear this device's leaderboard?": "Die Bestenliste auf diesem Gerät löschen?",
    "SECRET DOOR!\nONE MORE GAME": "GEHEIMTÜR!\nNOCH EIN SPIEL",
    "> psst. the bouncer looks the other way...": "> psst. Der Türsteher schaut weg...",
    "BEGINNER'S LUCK\nON THE HOUSE": "ANFÄNGERGLÜCK\nAUFS HAUS",

    // ---------- Alarms and the stuck elevator ----------
    "🚨 ALARM 🚨": "🚨 ALARM 🚨",
    "🚨👔 CEO ALERT 👔🚨": "🚨👔 CEO-ALARM 👔🚨",
    "The casino CEO enters the room, your winstreak HAS to end now!": "Der Casino-CEO betritt den Raum, deine Glückssträhne MUSS jetzt enden!",
    "☢ DEFCON 1 ☢": "☢ DEFCON 1 ☢",
    '"This is the President, this game has to end, now!"': "„Hier spricht der Präsident, dieses Spiel muss enden, sofort!“",
    "OH-OH, YOU ARE STUCK IN THE ELEVATOR!": "OH-OH, DU STECKST IM AUFZUG FEST!",
    "Click HELP to call the mechanic": "Klick auf HILFE, um den Mechaniker zu rufen",
    "HELP!": "HILFE!",
    "HELP IS COMING": "HILFE KOMMT",

    // ---------- End screen ----------
    "Rank": "Rang",
    "Sixes": "Sechsen",
    "Biggest table": "Größter Tisch",
    "Wheel": "Glücksrad",
    "Losses": "Verluste",
    "Bonus chips": "Bonus-Chips",
    "Expected game": "Erwartetes Spiel",
    "of all games": "aller Spiele",

    // ---------- Rules tables ----------
    "table": "Tisch",
    "yazzy": "Yazzy",
    "what changes": "was sich ändert",
    "no yazzy": "kein Yazzy",
    "start: every bonus locked": "Start: alle Boni gesperrt",
    "yazzy now needs dice − 5": "Yazzy braucht jetzt Würfel − 5",
    "floor 0": "Etage 0",
    "no bad d20s yet": "noch keine bösen d20",
    "a 1 destroys a fifth of your red dice": "eine 1 zerstört ein Fünftel deiner roten Würfel",
    "no red dice left": "keine roten Würfel mehr",
    "game over": "Spiel vorbei",
  })
);

// Lists the game picks from, line by line
const DE_LISTS = [
  // SIX_LINES
  ["> six! the pit boss is sweating", "> Sechs! Der Pit-Boss schwitzt"],
  ["> going up! the elevator guy salutes you", "> aufwärts! Der Liftboy salutiert"],
  ["> a six! a slot machine fainted", "> eine Sechs! Ein Spielautomat ist ohnmächtig geworden"],
  ["> the high rollers are watching", "> die High Roller schauen zu"],
  ["> six detected. climb, legend", "> Sechs erkannt. Klettere, Legende"],
  ["> security is 'just checking' on you", "> die Security schaut 'nur mal kurz' nach dir"],
  ["> a cocktail waitress started a fan club", "> eine Cocktailkellnerin hat einen Fanclub gegründet"],
  ["> the penthouse smells your luck", "> das Penthouse riecht dein Glück"],
  // MISS_LINES
  ["> no sixes. the house always wins", "> keine Sechsen. Das Haus gewinnt immer"],
  ["> the croupier yawned at you", "> der Croupier hat dich angegähnt"],
  ["> a slot machine laughed. out loud.", "> ein Spielautomat hat gelacht. Laut."],
  ["> no six. grandma at table 3 saw everything", "> keine Sechs. Oma an Tisch 3 hat alles gesehen"],
  ["> the elevator music got sadder", "> die Aufzugsmusik wurde trauriger"],
  ["> the dealer offers you a free mint", "> der Dealer bietet dir ein Pfefferminz an"],
  ["> a pigeon on the roof stole your luck", "> eine Taube auf dem Dach hat dein Glück geklaut"],
  ["> skill issue (casino-certified)", "> Skill Issue (casino-zertifiziert)"],
  // JOKES
  ["the house always wins. the house is also on fire.", "das Haus gewinnt immer. Das Haus brennt auch."],
  ["our ATMs accept tears", "unsere Geldautomaten nehmen Tränen an"],
  ["free buffet* (*the buffet is one grape)", "Gratis-Buffet* (*das Buffet ist eine Traube)"],
  ["the elevator has a minimum bet", "der Aufzug hat einen Mindesteinsatz"],
  ["floor 13 is a slot machine that judges you", "Etage 13 ist ein Spielautomat, der dich verurteilt"],
  ["dress code: lucky socks only", "Dresscode: nur Glückssocken"],
  ["the dealer is three raccoons in a vest", "der Dealer ist drei Waschbären in einer Weste"],
  ["no clocks. no windows. no exits. enjoy!", "keine Uhren. Keine Fenster. Keine Ausgänge. Viel Spaß!"],
  ["tipping the dice is encouraged", "Trinkgeld für die Würfel ist erwünscht"],
  ["the penthouse is just a rumor", "das Penthouse ist nur ein Gerücht"],
  ["comp drinks: tap water with a tiny umbrella", "Gratisdrinks: Leitungswasser mit Mini-Schirmchen"],
  ["the roulette wheel is just vibing", "das Roulette-Rad chillt einfach"],
  ["our pit boss is a literal pit", "unser Pit-Boss ist eine echte Grube"],
  ["strict no-math policy on all floors", "strenges Mathe-Verbot auf allen Etagen"],
  ["loyalty program: we forget you instantly", "Treueprogramm: wir vergessen dich sofort"],
  ["lost & found: mostly hope", "Fundbüro: hauptsächlich Hoffnung"],
  ["the valet parked your car on floor 40", "der Parkservice hat dein Auto auf Etage 40 geparkt"],
  ["card counting is fine. we can't count either.", "Kartenzählen ist okay. Wir können auch nicht zählen."],
  // LOW / HIGH multiplier, the elevator drop
  ["> x1... even the doorman pities you", "> x1... sogar der Portier hat Mitleid"],
  ["> a tiny multiplier for a tiny bet", "> ein winziger Multiplikator für einen winzigen Einsatz"],
  ["> THE HOUSE IS IN DANGER", "> DAS HAUS IST IN GEFAHR"],
  ["> multiplier go brrrr", "> Multiplikator macht brrrr"],
  ["> the d100 has chosen you", "> der d100 hat dich auserwählt"],
  ["> elevator plummets to the lobby...", "> der Aufzug stürzt in die Lobby..."],
  ["> back to the lobby. mind the doors", "> zurück in die Lobby. Vorsicht an den Türen"],
  ["> *elevator music intensifies*", "> *Aufzugsmusik wird intensiver*"],
  // WHEEL_JOKES
  ["the Wheel of Wealth accepts tips", "das Glücksrad nimmt Trinkgeld"],
  ["spun by a certified wheel technician (he's 9)", "gedreht von einem zertifizierten Radtechniker (er ist 9)"],
  ["warning: wheel may contain traces of luck", "Achtung: Rad kann Spuren von Glück enthalten"],
  ["the wheel has never paid taxes", "das Rad hat noch nie Steuern gezahlt"],
  ["studies show 100% of spins end somewhere", "Studien zeigen: 100 % aller Drehungen enden irgendwo"],
  ["low number? the dice will pity you later", "niedrige Zahl? Die Würfel haben später Mitleid"],
  ["this wheel was won in a poker game", "dieses Rad wurde beim Poker gewonnen"],
  ["do not feed the wheel after midnight", "das Rad nach Mitternacht nicht füttern"],
  ["the house wheel. the house always wins. hm.", "das Rad des Hauses. Das Haus gewinnt immer. Hm."],
  ["every spin is a new bad decision", "jede Drehung ist eine neue schlechte Entscheidung"],
  ["the wheel is rigged (to be a circle)", "das Rad ist manipuliert (es ist rund)"],
  ["press STOP like you mean it", "drück STOPP, als würdest du es ernst meinen"],
  ["100 spins again. the wheel loves drama", "100 dreht nochmal. Das Rad liebt Drama"],
  ["a high roll = big multi. a low roll = more luck", "hohe Zahl = großer Multi. Niedrige Zahl = mehr Glück"],
  // EVENTS
  ["LUCKY CAT WAVES\n+15 CHIPS", "GLÜCKSKATZE WINKT\n+15 CHIPS"],
  ["A PIGEON STOLE\n5 CHIPS", "EINE TAUBE KLAUTE\n5 CHIPS"],
  ["FREE COCKTAIL\n+3 MULTI", "GRATIS-COCKTAIL\n+3 MULTI"],
  ["SLOT MACHINE\nEXPLODED +25", "SPIELAUTOMAT\nEXPLODIERT +25"],
  ["GRANDMA TIPPED YOU\n+10 CHIPS", "OMA GIBT DIR TRINKGELD\n+10 CHIPS"],
  ["THE DEALER SNEEZED\n+1 MULTI", "DER DEALER NIEST\n+1 MULTI"],
  ["ELEVATOR MUSIC SOLO\n+0 (but nice)", "AUFZUGSMUSIK-SOLO\n+0 (aber schön)"],
  ["RACCOON IN A VEST\nBOWS. +7", "WASCHBÄR IN WESTE\nVERBEUGT SICH. +7"],
  ["YOU FOUND A COIN\nIN THE CARPET +1", "MÜNZE IM TEPPICH\nGEFUNDEN +1"],
  ["MAGICIAN PULLS\n+2 MULTI FROM YOUR EAR", "ZAUBERER ZIEHT\n+2 MULTI AUS DEINEM OHR"],
  // FLOOR_NAMES
  ["The Lobby Bar", "Die Lobby-Bar"], ["Penny Slot Swamp", "Pfennig-Automaten-Sumpf"], ["The Buffet of Regret", "Das Buffet der Reue"],
  ["Chip Laundromat", "Chip-Waschsalon"], ["Craps Canyon", "Craps-Canyon"], ["Lucky Seven Alley", "Glückssieben-Gasse"],
  ["The Mint Room", "Das Pfefferminzzimmer"], ["Poker Face Gym", "Pokerface-Fitnessstudio"], ["Tip Jar Tower", "Trinkgeldglas-Turm"],
  ["The Dice Spa", "Das Würfel-Spa"], ["Floor 13 (Don't Ask)", "Etage 13 (Frag nicht)"], ["Roulette Roundabout", "Roulette-Kreisverkehr"],
  ["Jackpot Junction", "Jackpot-Kreuzung"], ["The Velvet Rope", "Die Samtkordel"], ["Comp Drinks Club", "Gratisdrink-Club"],
  ["The Cashier Cage", "Der Kassenkäfig"],
  // MILESTONES: names
  ["The Neon Lounge", "Die Neon-Lounge"], ["The High Roller Suite", "Die High-Roller-Suite"], ["The Sky Bar", "Die Sky Bar"],
  ["The Golden Vault", "Der Goldene Tresor"], ["The Penthouse", "Das Penthouse"], ["The Helipad", "Der Hubschrauberlandeplatz"],
  ["Cloud Nine Casino", "Wolke-Sieben-Casino"], ["Low Orbit Lounge", "Lounge im niedrigen Orbit"], ["Space Station Slots", "Raumstations-Automaten"],
  ["Moon Base Blackjack", "Mondbasis-Blackjack"], ["Mars Poker Room", "Mars-Pokerraum"], ["Asteroid Belt Bingo", "Asteroidengürtel-Bingo"],
  ["Jupiter's Jackpot", "Jupiters Jackpot"], ["The Comet Club", "Der Kometen-Club"], ["Neutron Star Nightclub", "Neutronenstern-Nachtclub"],
  ["Black Hole Baccarat", "Schwarzes-Loch-Baccarat"], ["The Edge of the Universe", "Der Rand des Universums"], ["The Multiverse Lobby", "Die Multiversum-Lobby"],
  ["The House Itself", "Das Haus selbst"], ["The Century Club", "Der Hunderter-Club"], ["The Afterparty", "Die Afterparty"],
  ["The Lost Sock Dimension", "Die Dimension der verlorenen Socken"], ["The Infinite Buffet", "Das unendliche Buffet"],
  ["The Waiting Room of Time", "Das Wartezimmer der Zeit"], ["The Hall of Mirrors", "Das Spiegelkabinett"], ["The Dragon's Hoard", "Der Drachenhort"],
  ["The Wizard's Tower", "Der Zauberturm"], ["The Sunken Arcade", "Die versunkene Spielhalle"], ["The Robot Union Hall", "Das Roboter-Gewerkschaftshaus"],
  ["Hotel Halfway to Heaven", "Hotel Halbweg zum Himmel"], ["The Pyramid Scheme", "Das Pyramidensystem"], ["The Fortune Cookie Factory", "Die Glückskeksfabrik"],
  ["Dino Disco", "Dino-Disco"], ["The Clockwork Casino", "Das Uhrwerk-Casino"], ["The Volcano Vault", "Der Vulkantresor"],
  ["The Ghost Lounge", "Die Geister-Lounge"], ["Cat Café Royale", "Katzencafé Royale"], ["The Quantum Room", "Der Quantenraum"],
  ["The Topsy-Turvy Floor", "Die Kopfüber-Etage"], ["The Bicentennial Ballroom", "Der Zweihundert-Ballsaal"], ["The Glitch Garden", "Der Glitch-Garten"],
  ["Pirate Port Casino", "Piratenhafen-Casino"], ["The Library of Odds", "Die Bibliothek der Chancen"], ["Candy Cosmos", "Süßigkeiten-Kosmos"],
  ["The Thunder Pit", "Die Donnergrube"], ["The Snow Globe", "Die Schneekugel"], ["Spaghetti Junction", "Spaghetti-Kreuzung"],
  ["The Ninja Night Market", "Der Ninja-Nachtmarkt"], ["The Royal Throne Room", "Der königliche Thronsaal"], ["The Quarter-Thousand Club", "Der Viertel-Tausend-Club"],
  ["The Fungus Lounge", "Die Pilz-Lounge"], ["Bubble Wrap Boulevard", "Luftpolsterfolien-Boulevard"], ["The Kraken's Table", "Der Tisch des Kraken"],
  ["The Neon Noodle Bar", "Die Neon-Nudelbar"], ["The Rainbow Bridge", "Die Regenbogenbrücke"], ["The Moonwalk Mezzanine", "Das Moonwalk-Zwischengeschoss"],
  ["The Dusty Saloon", "Der staubige Saloon"], ["The Unicorn Stables", "Die Einhornställe"], ["The Ice Palace", "Der Eispalast"],
  ["The Legend Lobby", "Die Legenden-Lobby"], ["The Sandcastle Casino", "Das Sandburg-Casino"], ["Beehive Bingo", "Bienenstock-Bingo"],
  ["The Mad Tea Room", "Die verrückte Teestube"], ["The Clown Car Garage", "Die Clownauto-Garage"], ["The Origami Observatory", "Die Origami-Sternwarte"],
  ["The Lava Lamp Lounge", "Die Lavalampen-Lounge"], ["The Treasure Map Room", "Das Schatzkartenzimmer"], ["The Dream Sequence", "Die Traumsequenz"],
  ["The Space Whale Aquarium", "Das Weltraumwal-Aquarium"], ["The Golden Ratio Gallery", "Die Goldener-Schnitt-Galerie"], ["The Toaster Temple", "Der Toaster-Tempel"],
  ["The Full Circle", "Der volle Kreis"], ["The Year-Round Party", "Die Ganzjahresparty"], ["The Cyber Lounge", "Die Cyber-Lounge"],
  ["The Haunted Arcade", "Die Spukspielhalle"], ["The Chess Club", "Der Schachclub"], ["The Jungle Gym", "Das Dschungel-Klettergerüst"],
  ["The Thunderstorm Terrace", "Die Gewitterterrasse"], ["The Pizza Galaxy", "Die Pizza-Galaxie"], ["The Four Hundred Club", "Der Vierhunderter-Club"],
  ["The Opposite Universe", "Das Gegenteil-Universum"], ["The Sock Puppet Theater", "Das Sockenpuppentheater"], ["The Paradox Parlor", "Der Paradox-Salon"],
  ["The Lucky Clover Patch", "Das Glücksklee-Beet"], ["The Dragon's Second Home", "Das Zweitzuhause des Drachen"], ["The Disco Furnace", "Der Disco-Hochofen"],
  ["The Telescope Tower", "Der Teleskopturm"], ["The Last Arcade", "Die letzte Spielhalle"], ["The Golden Elevator Shaft", "Der goldene Aufzugsschacht"],
  ["The Crown Jewel Casino", "Das Kronjuwelen-Casino"], ["The Starlight Ballroom", "Der Sternenlicht-Ballsaal"], ["The Big Bang Bar", "Die Urknall-Bar"],
  ["The Wormhole Waiting Room", "Das Wurmloch-Wartezimmer"], ["The Cosmic Coin Toss", "Der kosmische Münzwurf"], ["The Phoenix Nest", "Das Phönixnest"],
  ["The Gods' Game Night", "Der Spieleabend der Götter"], ["The Deep Space Foyer", "Das Foyer im tiefen All"], ["Dice Heaven", "Würfelhimmel"],
  ["The Almost-Top Floor", "Die Fast-oberste-Etage"], ["The End of the Tower", "Das Ende des Turms"],
  // MILESTONES: jokes
  ["Free drinks! (They're $14.)", "Gratisdrinks! (Sie kosten 14 €.)"],
  ["Dress code: at least one sock.", "Dresscode: mindestens eine Socke."],
  ["Cocktails with a view of your debt.", "Cocktails mit Blick auf deine Schulden."],
  ["Look, don't touch. Security is right there.", "Gucken, nicht anfassen. Die Security steht direkt da."],
  ["The minibar costs more than the room.", "Die Minibar kostet mehr als das Zimmer."],
  ["Your exit strategy, if you had one.", "Deine Exit-Strategie, falls du eine hättest."],
  ["The carpet is literally fluffy. Mind your step.", "Der Teppich ist wirklich flauschig. Pass auf, wo du hintrittst."],
  ["Gravity is optional. Losses are not.", "Schwerkraft ist optional. Verluste nicht."],
  ["In space, nobody hears your chips fall.", "Im Weltall hört niemand deine Chips fallen."],
  ["The dealer is always one small step ahead.", "Der Dealer ist immer einen kleinen Schritt voraus."],
  ["The red planet. Also your bank account.", "Der rote Planet. Genau wie dein Konto."],
  ["B-12! That one just hit the window.", "B-12! Der ist gerade gegen das Fenster geknallt."],
  ["Big planet. Bigger buy-in.", "Großer Planet. Größerer Einsatz."],
  ["Comes around every 76 years. So do your wins.", "Kommt alle 76 Jahre vorbei. Genau wie deine Gewinne."],
  ["One spoonful of this dance floor weighs a billion tons.", "Ein Löffel dieser Tanzfläche wiegt eine Milliarde Tonnen."],
  ["Chips go in. Nothing comes out.", "Chips gehen rein. Nichts kommt raus."],
  ["Please keep your hands inside reality.", "Bitte die Hände innerhalb der Realität lassen."],
  ["In one universe you quit while ahead. Not this one.", "In einem Universum hörst du im Plus auf. Nicht in diesem."],
  ["The house always wins. Hi, I'm the house.", "Das Haus gewinnt immer. Hallo, ich bin das Haus."],
  ["Floor 100! The Manager's d20 just learned to count to 2.", "Etage 100! Der d20 des Managers kann jetzt bis 2 zählen."],
  ["Nobody remembers how they got here.", "Niemand weiß mehr, wie er hergekommen ist."],
  ["Found: 4 million left socks. Right socks: zero.", "Gefunden: 4 Millionen linke Socken. Rechte Socken: null."],
  ["All you can eat. Forever. That's the catch.", "Essen, so viel du kannst. Für immer. Das ist der Haken."],
  ["Please take a number. Your number is infinity.", "Bitte eine Nummer ziehen. Deine Nummer ist unendlich."],
  ["Everyone here is you, and all of you are broke.", "Alle hier sind du, und alle sind pleite."],
  ["He doesn't want your chips. He wants all the chips.", "Er will nicht deine Chips. Er will alle Chips."],
  ["He turned a 1 into a 6 once. Never again.", "Er hat einmal eine 1 in eine 6 verwandelt. Nie wieder."],
  ["Underwater, yet somehow still above floor 135.", "Unter Wasser und trotzdem irgendwie über Etage 135."],
  ["The machines have unionized. They want tips.", "Die Maschinen haben eine Gewerkschaft. Sie wollen Trinkgeld."],
  ["Check-out time is never.", "Check-out ist nie."],
  ["It's not a scheme, it's a pyramid. Totally different.", "Das ist kein System, das ist eine Pyramide. Völlig anders."],
  ["Your fortune: \"roll better.\"", "Dein Glück: „Würfel besser.“"],
  ["Tiny arms. Huge dance moves.", "Winzige Ärmchen. Riesige Tanzmoves."],
  ["Every second counts. Every second costs.", "Jede Sekunde zählt. Jede Sekunde kostet."],
  ["Your chips are hot. Literally melting.", "Deine Chips sind heiß. Sie schmelzen wirklich."],
  ["Previous players. They never cashed out.", "Frühere Spieler. Sie haben nie ausgezahlt."],
  ["The cat knocked your dice off the table. Again.", "Die Katze hat deine Würfel vom Tisch geschubst. Schon wieder."],
  ["Your dice are sixes until you look at them.", "Deine Würfel sind Sechsen, bis du hinschaust."],
  ["From here, floor 1 looks like the top.", "Von hier sieht Etage 1 wie die Spitze aus."],
  ["Floor 200: the Manager's d20 now fears 1, 2 and 3.", "Etage 200: der d20 des Managers fürchtet jetzt 1, 2 und 3."],
  ["Th1s fl00r is p3rfectly n0rmal.", "D1ese Et4ge ist v0llkommen n0rmal."],
  ["Arrr, that be a natural 20. For the Manager.", "Arrr, das ist eine natürliche 20. Für den Manager."],
  ["Shhh. The probabilities are studying.", "Pssst. Die Wahrscheinlichkeiten lernen."],
  ["Sugar rush plus dice rush equals no sleep.", "Zuckerrausch plus Würfelrausch ergibt keinen Schlaf."],
  ["Two dice enter. One die leaves.", "Zwei Würfel gehen rein. Einer kommt raus."],
  ["Somebody shook it. Again.", "Jemand hat sie geschüttelt. Schon wieder."],
  ["Every hallway leads back to the buffet.", "Jeder Flur führt zurück zum Buffet."],
  ["The dealer was here a second ago.", "Der Dealer war gerade eben noch hier."],
  ["Sit down, Your Majesty. Your Majesty owes $40.", "Nehmt Platz, Majestät. Majestät schulden 40 €."],
  ["250 floors. The elevator wants a raise.", "250 Etagen. Der Aufzug will eine Gehaltserhöhung."],
  ["A real fun guy kind of place.", "Hier ist der Pilz echt los."],
  ["Pop. Pop. Pop. You won't leave either.", "Plopp. Plopp. Plopp. Du gehst auch nicht."],
  ["Eight arms, eight dice, zero mercy.", "Acht Arme, acht Würfel, null Gnade."],
  ["Slurp loud. Roll louder.", "Laut schlürfen. Lauter würfeln."],
  ["At the end: a pot of gold. Taxed.", "Am Ende: ein Topf voll Gold. Versteuert."],
  ["Everyone here moves backwards. Except your score.", "Alle hier bewegen sich rückwärts. Außer deinem Punktestand."],
  ["This town ain't big enough for two d20s.", "Diese Stadt ist nicht groß genug für zwei d20."],
  ["Rarer than your sixes.", "Seltener als deine Sechsen."],
  ["Cool heads only. Literally.", "Nur kühle Köpfe. Wörtlich."],
  ["Only legends get here. And elevator mechanics.", "Nur Legenden kommen hierher. Und Aufzugsmechaniker."],
  ["Built at low tide. Hurry.", "Bei Ebbe gebaut. Beeil dich."],
  ["Buzzwords only. B-6!", "Nur Summwörter. B-6!"],
  ["Everyone's late, and everyone's cross.", "Alle sind zu spät, und alle sind sauer."],
  ["There's always room for one more die.", "Für einen Würfel ist immer noch Platz."],
  ["Fold 'em? Wrong game, but nice try.", "Aussteigen? Falsches Spiel, aber netter Versuch."],
  ["Groovy. Very slow. Very groovy.", "Groovy. Sehr langsam. Sehr groovy."],
  ["X marks the spot. The spot is the exit.", "X markiert die Stelle. Die Stelle ist der Ausgang."],
  ["You're dreaming. The losses are real, though.", "Du träumst. Die Verluste sind aber echt."],
  ["It sings in floor numbers.", "Er singt in Etagennummern."],
  ["Everything here is 1.618 times fancier.", "Alles hier ist 1,618-mal schicker."],
  ["All toast is sacred. All dice are crumbs.", "Jeder Toast ist heilig. Alle Würfel sind Krümel."],
  ["360 floors. You've turned completely around.", "360 Etagen. Du hast dich einmal komplett gedreht."],
  ["One floor for every day of the year.", "Eine Etage für jeden Tag im Jahr."],
  ["Please insert floppy disk to continue.", "Bitte Diskette einlegen, um fortzufahren."],
  ["High score holder: a ghost called AAA.", "Highscore-Halter: ein Geist namens AAA."],
  ["The bishop is cheating. Diagonally.", "Der Läufer schummelt. Diagonal."],
  ["The monkey owns the slot machine now.", "Der Affe besitzt jetzt den Spielautomaten."],
  ["Lightning never strikes twice. Bad d20s do.", "Der Blitz schlägt nie zweimal ein. Böse d20 schon."],
  ["Every slice is a pie chart of your odds.", "Jedes Stück ist ein Tortendiagramm deiner Chancen."],
  ["Top hats mandatory. Wallets optional.", "Zylinder Pflicht. Geldbörse optional."],
  ["Here the Manager is nice. Just kidding.", "Hier ist der Manager nett. Kleiner Scherz."],
  ["Starring: the left sock from floor 110.", "In der Hauptrolle: die linke Socke aus Etage 110."],
  ["You've always been here. You'll always be rolling.", "Du warst schon immer hier. Du wirst immer würfeln."],
  ["Four leaves, three dice, two sixes, one you.", "Vier Blätter, drei Würfel, zwei Sechsen, ein Du."],
  ["He moved up from floor 130. The rent was too high.", "Er ist aus Etage 130 hochgezogen. Die Miete war zu hoch."],
  ["Burn, baby, roll.", "Burn, Baby, roll."],
  ["You can see floor 1 from here. It's waving.", "Von hier sieht man Etage 1. Sie winkt."],
  ["Insert coin. And another. And another.", "Münze einwerfen. Und noch eine. Und noch eine."],
  ["The elevator is tired. It wants a vacation.", "Der Aufzug ist müde. Er will Urlaub."],
  ["450 floors. Even the Manager is impressed.", "450 Etagen. Sogar der Manager ist beeindruckt."],
  ["Every star is a six someone rolled.", "Jeder Stern ist eine Sechs, die jemand gewürfelt hat."],
  ["Where it all began. Last call: 13.8 billion years.", "Wo alles begann. Letzte Runde: vor 13,8 Milliarden Jahren."],
  ["Your next floor is in another century.", "Deine nächste Etage liegt in einem anderen Jahrhundert."],
  ["Heads you win. Tails you roll again.", "Kopf: du gewinnst. Zahl: du würfelst nochmal."],
  ["Lose everything, rise again. Literally.", "Alles verlieren, wieder aufsteigen. Wörtlich."],
  ["Zeus brought snacks. Hades brought the d20.", "Zeus hat Snacks mitgebracht. Hades den d20."],
  ["Aliens. Tourists, mostly.", "Aliens. Hauptsächlich Touristen."],
  ["Retired dice go here. They all show 6.", "Rentnerwürfel kommen hierher. Alle zeigen 6."],
  ["Five more floors. Probably.", "Noch fünf Etagen. Wahrscheinlich."],
  ["Floor 500. There is no floor 501. ...or is there?", "Etage 500. Es gibt keine Etage 501. ...oder doch?"],
  ["Past the top floor. The elevator is improvising.", "Über der obersten Etage. Der Aufzug improvisiert."],
  // STUCK_LINES
  ["the mechanic is on the way", "der Mechaniker ist unterwegs"],
  ["the manager is furious", "der Manager ist stinksauer"],
  ["please stand by", "bitte warten"],
  ["your call is important to us", "Ihr Anruf ist uns wichtig"],
  ["the mechanic stopped for a sandwich", "der Mechaniker hält für ein Sandwich an"],
  ["someone pressed every button", "jemand hat alle Knöpfe gedrückt"],
  ["the elevator is having a moment", "der Aufzug hat gerade einen Moment"],
  ["have you tried turning the casino off and on again?", "schon versucht, das Casino aus- und wieder einzuschalten?"],
  ["the hamster that runs the motor is on a break", "der Hamster, der den Motor antreibt, hat Pause"],
  ["this elevator was inspected in 1987. probably", "dieser Aufzug wurde 1987 geprüft. Wahrscheinlich"],
  ["the mechanic took the stairs. all of them", "der Mechaniker nimmt die Treppe. Alle Stufen"],
  ["the manager blames you personally", "der Manager gibt dir persönlich die Schuld"],
  ["the emergency phone plays this same song", "das Notruftelefon spielt dasselbe Lied"],
  ["please do not jump. it makes it worse", "bitte nicht springen. Das macht es schlimmer"],
  ["the cables are fine. mostly", "die Seile sind in Ordnung. Größtenteils"],
  ["a pigeon is negotiating with the motor", "eine Taube verhandelt mit dem Motor"],
  ["the casino apologises for nothing", "das Casino entschuldigt sich für nichts"],
  ["security is watching. and humming along", "die Security schaut zu. Und summt mit"],
  ["the mechanic's GPS says: turn left into the shaft", "das Navi des Mechanikers sagt: links abbiegen in den Schacht"],
  ["do not lick the buttons", "bitte nicht die Knöpfe ablecken"],
  ["this is a great time to reflect on your choices", "ein guter Moment, über deine Entscheidungen nachzudenken"],
  ["the elevator would like to talk about its feelings", "der Aufzug möchte über seine Gefühle reden"],
  ["the dealer bets you'll be here till floor 0", "der Dealer wettet, dass du bis Etage 0 hier bleibst"],
  ["the manager is counting your chips. slowly", "der Manager zählt deine Chips. Langsam"],
  ["the light is flickering on purpose. for the mood", "das Licht flackert absichtlich. Für die Stimmung"],
  ["the mechanic found the wrong elevator", "der Mechaniker hat den falschen Aufzug gefunden"],
  ["the saxophone player refuses to stop", "der Saxophonist weigert sich aufzuhören"],
  ["fun fact: elevators are just vertical trains", "Fun Fact: Aufzüge sind nur senkrechte Züge"],
  ["please hold. the hold music is holding too", "bitte warten. Die Wartemusik wartet auch"],
  ["somebody upstairs dropped a d20 into the shaft", "jemand oben hat einen d20 in den Schacht fallen lassen"],
  ["the motor is buffering", "der Motor puffert"],
  ["the fire department says: it's not a fire", "die Feuerwehr sagt: es brennt nicht"],
  ["the elevator has unionized. it's on strike", "der Aufzug ist in der Gewerkschaft. Er streikt"],
  ["the manager offers 2% off your next loss", "der Manager bietet 2 % Rabatt auf deinen nächsten Verlust"],
  ["the mechanic has a toolbox. and hope", "der Mechaniker hat einen Werkzeugkasten. Und Hoffnung"],
  ["rolling dice in here voids the warranty", "Würfeln hier drin lässt die Garantie erlöschen"],
  ["your dice are getting claustrophobic", "deine Würfel bekommen Platzangst"],
  ["the button for 'faster' is decorative", "der Knopf für 'schneller' ist Deko"],
  ["the casino cat is supervising the repair", "die Casinokatze beaufsichtigt die Reparatur"],
  ["the elevator thinks it's floor 13. it isn't", "der Aufzug hält sich für Etage 13. Ist er nicht"],
  ["the mechanic is reading the manual. page 1", "der Mechaniker liest die Anleitung. Seite 1"],
  ["a raccoon in a vest is also stuck in here", "ein Waschbär in Weste steckt hier auch fest"],
  ["the manager says this counts as entertainment", "der Manager sagt, das zählt als Unterhaltung"],
  ["this song has 4,000 verses. we're on 12", "dieses Lied hat 4.000 Strophen. Wir sind bei 12"],
  ["the mechanic asks: is it plugged in?", "der Mechaniker fragt: ist der Stecker drin?"],
  ["the elevator is just resting its eyes", "der Aufzug ruht nur kurz die Augen aus"],
  ["smile, the security camera loves you", "lächeln, die Überwachungskamera liebt dich"],
  ["the emergency brake is enjoying itself", "die Notbremse amüsiert sich prächtig"],
  ["somewhere, a cable sighs", "irgendwo seufzt ein Seil"],
  ["please remain calm. the elevator is calm. ish", "bitte bleiben Sie ruhig. Der Aufzug ist ruhig. Irgendwie"],
  ["the mechanic found the right floor. wrong building", "der Mechaniker hat die richtige Etage gefunden. Falsches Gebäude"],
  ["nobody is coming. just kidding. probably", "niemand kommt. Kleiner Scherz. Wahrscheinlich"],
  // TIERS: titles and verdicts
  ["Lifesavings Better", "Ersparnis-Verzocker"], ["Rent Is Due", "Die Miete ist fällig"],
  ["Casual Gambler", "Gelegenheitszocker"], ["Professional Button Masher", "Professioneller Knopfdrücker"],
  ["Weekend High Roller", "Wochenend-High-Roller"], ["The Occasional Bad Decision", "Die gelegentliche schlechte Entscheidung"],
  ["The Risk Addict", "Der Risiko-Junkie"], ["The ATM's Biggest Fan", "Der größte Fan des Geldautomaten"],
  ["Silver Stake Player", "Silbereinsatz-Spieler"], ["Financially Unsupervised", "Finanziell unbeaufsichtigt"],
  ["Gold Table Regular", "Stammgast am Goldtisch"], ["The House's Favorite Charity", "Die Lieblingsspende des Hauses"],
  ["Diamond High Roller", "Diamant-High-Roller"], ["Certified Bad Decision Maker", "Zertifizierter Fehlentscheider"],
  ["Millionaire Maverick", "Millionärs-Draufgänger"], ["Tax Bracket Speedrunner", "Steuerklassen-Speedrunner"],
  ["Billionaire Elite", "Milliardärs-Elite"], ["Bankruptcy? Never Heard of Her", "Pleite? Nie gehört"],
  ["Trillion Connoisseur", "Billionen-Kenner"], ["Just an Ordinary Trillionaire", "Nur ein ganz normaler Billionär"],
];
for (const [en, de] of DE_LISTS) DE_TEXT.set(en, de);

const deT = (en) => DE_TEXT.get(en) ?? en;
const dePl = (n, one, many) => (Number(n) === 1 ? one : many);
const deLc = (en) => deT(en.toUpperCase()).toLowerCase();
const deName = (en) => DE_TEXT.get(en) ?? en.replace(/^Beyond Reason (\d+)$/, "Jenseits der Vernunft $1");

// Texts with numbers in them: [pattern, German]
const DE_RULES = [
  // Yazzy
  [/^> (\d+) × (\d)\.\.\. one more for a YAZZY! \(([\d.]+)%\)$/, "> $1 × $2... noch einer für ein YAZZY! ($3%)"],
  [/^Near yazzy: the odd die gets one slow-motion chance to become a (\d): 1\/6 \+ your wheel luck\.$/, "Fast ein Yazzy: der Ausreißer bekommt eine Zeitlupen-Chance auf eine $1: 1/6 + dein Glücksrad-Bonus."],
  [/^NEAR YAZZY!\n([\d.]+)% FOR A (\d)$/, "FAST YAZZY!\n$1% FÜR EINE $2"],
  [/^YAZZY!\n(PERFECT )?(\d)s$/, (m, p, v) => `YAZZY!\n${p ? "PERFEKTE " : ""}${v}er`],
  [/^> YAZZY of (\d)s!$/, "> YAZZY aus $1ern!"],
  [/^UNLOCKED\n(.+)$/, (m, b) => `FREIGESCHALTET\n${deT(b)}`],
  [/^> (.+) unlocked for the rest of the game$/, (m, b) => `> ${deLc(b)} freigeschaltet für den Rest des Spiels`],
  [/^ALREADY UNLOCKED\n\+(\d+) CHIPS$/, "SCHON FREIGESCHALTET\n+$1 CHIPS"],
  [/^MULTIPLIER DOUBLED · x(\d+)$/, "MULTIPLIKATOR VERDOPPELT · x$1"],
  [/^\+10 MULTIPLIER · x(\d+)$/, "+10 MULTIPLIKATOR · x$1"],
  [/^PERFECT YAZZY!\n\+1 DIE · NOW (\d+)$/, "PERFEKTES YAZZY!\n+1 WÜRFEL · JETZT $1"],
  // Street d8
  [/^STREET d8 ROLLED (\d)\n(.+)$/, (m, v, x) => `STRASSEN-d8 ZEIGT ${v}\n${deT(x)}`],
  [/^STREET ×(\d+)\n\+([\d,]+) CHIPS$/, "STRASSE ×$1\n+$2 CHIPS"],
  [/^STREET!\nAN ULTRAVIOLET d(\d+) JOINS$/, "STRASSE!\nEIN ULTRAVIOLETTER d$1 KOMMT DAZU"],
  [/^> a street! the ultraviolet d(\d+) rolls with you from now on$/, "> eine Straße! Der ultraviolette d$1 würfelt ab jetzt mit dir"],
  // Silver rerolls
  [/^★ SILVER REROLL \((\d+) LEFT\) ★$/, "★ SILBER-NEUWURF ($1 ÜBRIG) ★"],
  [/^↻ REROLL (\d+) UNHELD \((\d+) LEFT\) ↻$/, "↻ $1 NICHT GEHALTENE NEU ($2 ÜBRIG) ↻"],
  [/^> keep what you like, reroll the rest \((\d+) left\)(?: · (\d+) sixe?s? banked)?$/, (m, l, b) => `> behalte, was du magst, wirf den Rest neu (${l} übrig)${b ? ` · ${b} ${dePl(b, "Sechs", "Sechsen")} gesichert` : ""}`],
  [/^Silver reroll: tap the dice you want to KEEP \(they show HOLD; a 6 you reroll still counts\), then reroll the (\d+) others\. (\d+) rerolls? left this round\.$/, (m, o, l) => `Silber-Neuwurf: tippe die Würfel an, die du BEHALTEN willst (sie zeigen HOLD; eine neu geworfene 6 zählt trotzdem), dann wirf die ${o} anderen neu. Noch ${l} ${dePl(l, "Neuwurf", "Neuwürfe")} diese Runde.`],
  [/^SILVER REROLL: (\d+) more reroll left, your holds are kept(?: and (\d+) banked sixe?s? still count)?\.$/, (m, l, b) => `SILBER-NEUWURF: noch ${l} Neuwurf, deine gehaltenen Würfel bleiben${b ? ` und ${b} gesicherte ${dePl(b, "Sechs zählt", "Sechsen zählen")} weiter` : ""}.`],
  [/^Enough silver 5s (.+)$/, "Genug silberne 5er: du bekommst einen SILBER-NEUWURF mit 2 Neuwürfen, um ein Yazzy zu jagen."],
  // Sacrifice
  [/^or tap a 3: sacrifice (it|all (\d+)) to reroll the other (\d+)$/, (m, w, n, o) => `oder tippe eine 3: ${n ? `opfere alle ${n}` : "opfere sie"}, um die anderen ${o} neu zu werfen`],
  [/^> game over\.\.\. unless you sacrifice your 3s?$/, "> Spiel vorbei... außer du opferst deine 3er"],
  [/^Tap a glowing 3: ALL your 3s are destroyed for good \(-(\d+) dic?e\) and your other (\d+) dice are rerolled\. A 6 saves you\.$/, (m, n, o) => `Tippe eine leuchtende 3: ALLE deine 3er werden für immer zerstört (-${n} Würfel) und deine anderen ${o} Würfel neu geworfen. Eine 6 rettet dich.`],
  [/^SACRIFICE\?\n(\d+) × 3 → REROLL (\d+)$/, "OPFERN?\n$1 × 3 → $2 NEU WERFEN"],
  [/^SACRIFICE!\n-(\d+) DIC?E$/, "OPFER!\n-$1 WÜRFEL"],
  // Last chance and luck
  [/^> no six\.\.\. LAST CHANCE: ([\d.]+)% for a 6$/, "> keine Sechs... LETZTE CHANCE: $1% auf eine 6"],
  [/^Last chance: the last die is rerolled\. A fair 1\/6 \(16\.7%\)(?: \+ ([\d.]+)% from your Wheel of Wealth)?\.$/, (m, l) => `Letzte Chance: der letzte Würfel wird neu geworfen. Faire 1/6 (16,7 %)${l ? ` + ${l}% von deinem Glücksrad` : ""}.`],
  [/^LAST CHANCE\n([\d.]+)% FOR A 6$/, "LETZTE CHANCE\n$1% AUF EINE 6"],
  [/^last chance ([\d.]+)%(?:, (\d+)\/(\d+) hit)?$/, (m, c, a, b) => `letzte Chance ${c}%${a ? `, ${a}/${b} getroffen` : ""}`],
  [/^big multiplier, tiny luck: last chances stay at a fair 1\/6$/, "großer Multiplikator, wenig Glück: letzte Chancen bleiben bei fairen 1/6"],
  [/^tiny multiplier, but last chances hit ([\d.]+)% instead of 16\.7%$/, "winziger Multiplikator, aber letzte Chancen treffen zu $1 % statt 16,7 %"],
  [/^last chances hit ([\d.]+)%(.*)$/, "letzte Chancen treffen zu $1 %"],
  // Wheel
  [/^x(\d+) SO FAR\.\.\. SPIN AGAIN!$/, "BISHER x$1... NOCHMAL DREHEN!"],
  // End dice
  [/^> (\d+) sixes forged (?:(\d+) d(\d+)s|a d(\d+))!$/, (m, x, n, a, b) => `> ${x} Sechsen haben ${n ? `${n} d${a}` : `einen d${b}`} geschmiedet!`],
  [/^(\d+) END DICE$/, "$1 ENDWÜRFEL"],
  [/^END DIE (\d+) OF (\d+)$/, "ENDWÜRFEL $1 VON $2"],
  [/^END DIE (?:(\d+)\/(\d+) )?d(\d+)\n\+(\d+) MULTI$/, (m, k, c, d, v) => `ENDWÜRFEL ${k ? `${k}/${c} ` : ""}d${d}\n+${v} MULTI`],
  [/^(nuked|no dice left) · it only adds to the multiplier$/, (m, w) => `${w === "nuked" ? "atomisiert" : "keine Würfel mehr"} · er zählt nur noch zum Multiplikator`],
  [/^(die \d+: )?a d(\d+) can't beat (\d+)\/(\d+)( · counts ×\d+)?$/, (m, k, d, a, b, x) => `${k ? k.replace("die", "Würfel") : ""}ein d${d} schafft ${a}/${b} nicht${x ? x.replace("counts", "zählt") : ""}`],
  [/^(die \d+: )?beat (\d+)\/(\d+): roll (\d+)\+ for ONE MORE ROUND( · counts ×\d+)?$/, (m, k, a, b, n, x) => `${k ? k.replace("die", "Würfel") : ""}schaffe ${a}/${b}: ${n}+ für NOCH EINE RUNDE${x ? x.replace("counts", "zählt") : ""}`],
  // Rounds, floors, chips
  [/^Tap each die to roll it \((\d+) left\)\. Every 6 = one floor up\. No 6 at all = game over\.(.*)$/, (m, n, rest) => `Tippe jeden Würfel an (${n} übrig). Jede 6 = eine Etage höher. Gar keine 6 = Spiel vorbei.` + rest
    .replace(/ Bad d20: (.+?) costs you a die!/, " Böser d20: $1 kostet dich einen Würfel!")
    .replace(" CEO d100: a 1 costs a fifth of your dice!", " CEO-d100: eine 1 kostet ein Fünftel deiner Würfel!")
    .replace(/ NUKE d(\d+): a 1 ends the game!/, " ATOM-d$1: eine 1 beendet das Spiel!")],
  [/^> your (\d+) dice are on the table$/, "> deine $1 Würfel liegen auf dem Tisch"],
  [/^> round (\d+) · floor (\d+) · (\d+) dice$/, "> Runde $1 · Etage $2 · $3 Würfel"],
  [/^d4 SHELF ×(\d+)\n\+(\d+) CHIPS$/, "d4-REGAL ×$1\n+$2 CHIPS"],
  [/^ROUND (\d+) BONUS\n\+(\d+)$/, "RUNDENBONUS $1\n+$2"],
  [/^FLOOR (\d+) PAYS\n\+(\d+)$/, "ETAGE $1 ZAHLT\n+$2"],
  [/^STRAIGHT TO VEGAS \+100$/, "STRASSE NACH VEGAS +100"],
  [/^FIVE OF A KIND \+200$/, "FÜNFLING +200"],
  [/^FOUR OF A KIND \+80$/, "VIERLING +80"],
  [/^TRIPLE (\d)s \+30$/, "DRILLING $1er +30"],
  [/^(\d+) OF A KIND\?! \+(\d+)$/, "$1 GLEICHE?! +$2"],
  [/^GOLDEN d10\n\+(\d+) MULTI · x(\d+)$/, "GOLDENER d10\n+$1 MULTI · x$2"],
  [/^(\d+) SIXES!\nUP (\d+) FLOORS? · END DIE d(\d+)$/, "$1 SECHSEN!\n$2 ETAGEN HOCH · ENDWÜRFEL d$3"],
  [/^SIX!\nUP 1 FLOOR · END DIE d(\d+)$/, "SECHS!\n1 ETAGE HOCH · ENDWÜRFEL d$1"],
  [/^(CEO d100 ROLLED 1!|BAD d20 STRUCK!)\n-(\d+) DIC?E · NOW (\d+)(?: · NUKE d(\d+))?$/, (m, w, n, now, nk) => `${w.startsWith("CEO") ? "CEO-d100 ZEIGT 1!" : "BÖSER d20 TRIFFT!"}\n-${n} WÜRFEL · JETZT ${now}${nk ? ` · ATOM-d${nk}` : ""}`],
  [/^> the CEO sweeps a fifth of your dice off the table: (\d+) gone$/, "> der CEO fegt ein Fünftel deiner Würfel vom Tisch: $1 weg"],
  [/^> the Casino Manager pockets (a die|(\d+) dice) with a smile$/, (m, w, n) => `> der Casino-Manager steckt lächelnd ${n ? `${n} Würfel` : "einen Würfel"} ein`],
  [/^\+(\d+) RED DIE · NOW (\d+)$/, "+$1 ROTER WÜRFEL · JETZT $2"],
  [/^FLOOR (\d+)$/, "ETAGE $1"],
  [/^Floor (\d+)$/, "Etage $1"],
  [/^Beyond Reason (\d+)$/, "Jenseits der Vernunft $1"],
  [/^> \*ding\* floor (\d+) · (.+) · (\w+)$/, (m, f, n, tier) => `> *ding* Etage ${f} · ${deName(n)} · ${tier}`],
  [/^> \*ding\* floor (\d+): (.+)! the elevator gifts you die #(\d+)$/, (m, f, n, d) => `> *ding* Etage ${f}: ${deName(n)}! Der Aufzug schenkt dir Würfel Nr. ${d}`],
  [/^> \.?(.+)\.\.\.$/, (m, line) => (DE_TEXT.has(line) ? `> ${deT(line)}...` : m)],
  [/^MECHANIC ARRIVES IN (\d+)s$/, "MECHANIKER KOMMT IN $1 s"],
  // Alarms
  [/^Casino Manager notices your winstreak, he is adding a bad dice on the table, don't roll a (.+)!$/, "Der Casino-Manager bemerkt deine Glückssträhne und legt einen bösen Würfel auf den Tisch. Würfel bloß keine $1!"],
  [/^bad d20s on the table: (\d+)$/, "böse d20 auf dem Tisch: $1"],
  [/^(?:(\d+) CEO d100s|a CEO d100) on your table for good: a 1 destroys a fifth of your red dice$/, (m, n) => `${n ? `${n} CEO-d100` : "ein CEO-d100"} für immer auf deinem Tisch: eine 1 zerstört ein Fünftel deiner roten Würfel`],
  [/^the ☢ NUKE d(\d+) joins your table: a 1 ends the game\. It loses a face for every floor you climb and gains one for every die you lose$/, "der ☢ ATOM-d$1 kommt auf deinen Tisch: eine 1 beendet das Spiel. Er verliert eine Seite für jede Etage, die du steigst, und gewinnt eine für jeden Würfel, den du verlierst"],
  // End of game
  [/^> ([\d,]+) chips x(\d+) = (.+)$/, "> $1 Chips x$2 = $3"],
  [/^> new best: (\d+)$/, "> neuer Rekord: $1"],
  [/^beats ([\d.]+)% · off the charts$/, "besser als $1 % · jenseits jeder Skala"],
  [/^beats ([\d.]+)% of games$/, "besser als $1 % der Spiele"],
  [/^beats ([\d.]+)% · only 1 in ([\d,]+) games score this high$/, "besser als $1 % · nur 1 von $2 Spielen kommt so hoch"],
  [/^beats ([\d.]+)%$/, "besser als $1 %"],
  [/^only 1 in ([\d,]+) games score this$/, "nur 1 von $1 Spielen schafft das"],
  [/^expected ([\d.]+): (lucky!|unlucky|about average)$/, (m, e, l) => `erwartet ${e}: ${{ "lucky!": "Glück gehabt!", unlucky: "Pech", "about average": "etwa Durchschnitt" }[l]}`],
  [/^(\d+) dice$/, "$1 Würfel"],
  [/^(\d+) from five of a kind$/, "$1 von Fünflingen"],
  [/^(\d+) rolls in total$/, "$1 Würfe insgesamt"],
  [/^(\d+) sacrificed, (\d+) to bad d20s$/, "$1 geopfert, $2 durch böse d20"],
  [/^from d4s · (\d+) combos?$/, (m, n) => `von d4s · ${n} ${dePl(n, "Kombi", "Kombis")}`],
  [/^median score · you got ([\d.]+)x$/, "Median · du hast $1x"],
  [/^YOU (.+)$/, "DU $1"],
  [/^“(.+)”$/, (m, v) => `„${deT(v)}“`],
  [/^♠ (.+) ♠$/, (m, j) => `♠ ${deT(j)} ♠`],
  [/^HIGH SCORE #(\d+)!$/, "HIGHSCORE #$1!"],
  [/^NEXT GAME IN ([\d:]+)$/, "NÄCHSTES SPIEL IN $1"],
  [/^SEE YOU IN ([\d:]+)$/, "BIS IN $1"],
  [/^> the casino is closed for you\. come back in ([\d:]+)$/, "> das Casino ist für dich geschlossen. Komm wieder in $1"],
  [/^GOLDEN DIE! \+(\d+) MULTI$/, "GOLDENER WÜRFEL! +$1 MULTI"],
  // Rules tables
  [/^(\d+) of (\d+)$/, "$1 von $2"],
  [/^floor (\d+)$/, "Etage $1"],
  [/^(\d+) bad d20s?: (a 1|1–(\d+)) destroys a red die(?: · 👔 (\d+) CEO d100s?)?$/, (m, b, w, n, c) => `${b} ${dePl(b, "böser", "böse")} d20: ${n ? `1–${n}` : "eine 1"} zerstört einen roten Würfel${c ? ` · 👔 ${c} CEO-d100` : ""}`],
  [/^(\d+)% each$/, "je $1 %"],
  [/^every (\d+) floors$/, "alle $1 Etagen"],
  [/^one more bad d20, for good \((\d+) at most\)$/, "ein böser d20 mehr, für immer (höchstens $1)"],
  [/^CEO d(\d+)$/, "CEO-d$1"],
  [/^☢ NUKE d(\d+)$/, "☢ ATOM-d$1"],
  [/^STREET d(\d+)$/, "STRASSEN-d$1"],
  [/^☢ the President's NUKE d(\d+): a 1 ends the game\. One face less for every floor you climb, one more for every die you lose$/, "☢ der ATOM-d$1 des Präsidenten: eine 1 beendet das Spiel. Eine Seite weniger für jede Etage, die du steigst, eine mehr für jeden Würfel, den du verlierst"],
];

// German for one text, or the text itself
function tr(text) {
  if (lang !== "de" || typeof text !== "string") return text;
  const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  if (!/[A-Za-z]{2}/.test(core)) return text;
  if (DE_TEXT.has(core)) return lead + DE_TEXT.get(core) + trail;
  for (const [re, to] of DE_RULES) {
    if (re.test(core)) return lead + core.replace(re, to) + trail;
  }
  return text;
}

// ---------- Swapping the page's texts ----------

const TR_ATTRS = ["title", "aria-label", "placeholder"];
function translateNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const p = node.parentElement;
    if (!p || p.closest("script, style, [data-lang]")) return;
    const de = tr(node.nodeValue);
    if (de !== node.nodeValue) node.nodeValue = de;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.closest("[data-lang]")) return;
  for (const a of TR_ATTRS) {
    const v = node.getAttribute(a);
    if (v) {
      const de = tr(v);
      if (de !== v) node.setAttribute(a, de);
    }
  }
  for (const child of node.childNodes) translateNode(child);
}

const langObserver = new MutationObserver((records) => {
  for (const r of records) {
    if (r.type === "characterData") translateNode(r.target);
    else if (r.type === "attributes") translateNode(r.target);
    else for (const n of r.addedNodes) translateNode(n);
  }
});

// Blocks marked data-lang="en" / "de" (the help text) show only in their language
function applyLang() {
  document.documentElement.lang = lang;
  langObserver.disconnect();
  if (lang === "de") {
    translateNode(document.body);
    langObserver.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: TR_ATTRS });
  }
  const btn = document.getElementById("lang");
  if (btn) {
    btn.textContent = lang === "de" ? "EN" : "DE";
    btn.title = lang === "de" ? "Switch to English" : "Auf Deutsch spielen";
  }
}

function setLang(next) {
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage unavailable: this visit only
  }
  // Between games a reload redraws everything in the new language; mid-game the new
  // language takes over from the next text on
  if (typeof phase === "undefined" || phase === "idle") location.reload();
  else applyLang();
}

document.getElementById("lang")?.addEventListener("click", () => setLang(lang === "de" ? "en" : "de"));
applyLang();
