// All site text and tasks live here. It is plain JavaScript, no build step.
const DATA = {
  // Short workshops work at home too. Times below are suggested learning time.
  "workshops": {
    "web": {
      "title": { "no": "Lag ditt eget spillerkort", "en": "Build your own player card" },
      "age": "10–16",
      "level": { "no": "Nybegynner", "en": "Beginner" },
      "partner": { "no": "Kodeklubben – veiledning i programmering", "en": "Kodeklubben – programming mentoring" },
      "time": "15–20 min",
      "tools": { "no": "Alt utstyr får du på stedet – PC og programvare står klart.", "en": "Everything is provided on site – computers and software are ready." },
      "lesson": { "no": "HTML bestemmer innholdet, CSS bestemmer utseendet, og JavaScript reagerer på det du gjør. Et spillerkort er et fint første prosjekt.", "en": "HTML defines the content, CSS defines the look, and JavaScript reacts to what you do. A player card is a great first project." },
      "steps": [
        { "no": "Lag en fil som heter kort.html. Skriv <h1>Mitt spillnavn</h1> og <p>Min superkraft er …</p>.", "en": "Create a file called card.html. Write <h1>My game name</h1> and <p>My superpower is …</p>." },
        { "no": "Legg til <style>body { background: #fcebdd; color: #1e1a4d; }</style>. Åpne filen i nettleseren.", "en": "Add <style>body { background: #fcebdd; color: #1e1a4d; }</style>. Open the file in your browser." },
        { "no": "Endre en farge, lagre og oppdater nettleseren. Prøv så HTML-puslespillet under.", "en": "Change a colour, save and refresh the browser. Then try the HTML puzzle below." }
      ],
      "question": { "no": "Du vil gjøre bakgrunnen lilla. Hva bruker du?", "en": "You want a purple background. What do you use?" },
      "options": [{ "no": "HTML", "en": "HTML" }, { "no": "CSS", "en": "CSS" }, { "no": "Et lengre passord", "en": "A longer password" }],
      "correct": 1,
      "explanation": { "no": "CSS styrer blant annet farger, skrifter og avstander.", "en": "CSS controls colours, fonts and spacing." },
      "bonus": { "no": "Legg til en knapp som endrer teksten på kortet med JavaScript.", "en": "Add a button that changes the card text with JavaScript." }
    },
    "ai": {
      "title": { "no": "Bli en prompt-detektiv", "en": "Become a prompt detective" },
      "age": "10–16",
      "level": { "no": "Nybegynner", "en": "Beginner" },
      "partner": { "no": "Hamar katedralskole / KTT – medielinje og veiledere", "en": "Hamar Cathedral School / KTT – media studies and mentors" },
      "time": "10–15 min",
      "tools": { "no": "Alt du trenger får du på stedet. Du trenger ingen KI-konto.", "en": "Everything you need is provided on site. No AI account needed." },
      "lesson": { "no": "En prompt er en beskjed til en KI. En tydelig beskjed hjelper, men et selvsikkert svar kan fortsatt være feil. Ikke legg inn navn, passord eller bilder av andre.", "en": "A prompt is an instruction to an AI. Clear instructions help, but even a confident answer can be wrong. Never include names, passwords or pictures of others." },
      "steps": [
        { "no": "Sammenlign «Lag noe» med «Foreslå tre spillideer om resirkulering for 10–16-åringer, med én setning per idé».", "en": "Compare “Make something” with “Suggest three recycling game ideas for ages 10–16, one sentence per idea.”" },
        { "no": "Finn målet, målgruppen og formatet i den tydeligste beskjeden. Skriv din egen variant uten personopplysninger.", "en": "Find the goal, audience and format in the clearer instruction. Write your own version without personal information." },
        { "no": "Tenk at KI svarer «Hamar er Norges hovedstad». Finn en pålitelig kilde som kan sjekke påstanden. Ikke stol bare på KI.", "en": "Imagine AI says “Hamar is Norway's capital.” Find a reliable source to check the claim. Do not rely on AI alone." }
      ],
      "question": { "no": "KI gir deg et overraskende faktasvar. Hva gjør du først?", "en": "AI gives you a surprising fact. What do you do first?" },
      "options": [{ "no": "Deler det med alle", "en": "Share it with everyone" }, { "no": "Antar at det er sant", "en": "Assume it is true" }, { "no": "Sjekker en pålitelig kilde", "en": "Check a reliable source" }],
      "correct": 2,
      "explanation": { "no": "KI kan finne på ting. Sjekk viktige påstander mot pålitelige kilder.", "en": "AI can make things up. Check important claims against reliable sources." },
      "bonus": { "no": "Skriv samme prompt for en nybegynner og en ekspert. Hva endrer du?", "en": "Rewrite the prompt for a beginner and an expert. What changes?" }
    },
    "gaming": {
      "title": { "no": "Design et spill", "en": "Design a game" },
      "age": "10–16",
      "level": { "no": "Nybegynner", "en": "Beginner" },
      "partner": { "no": "Hamar Game Collective og Spillskolen – spillutvikling og game jam på Hamar campus", "en": "Hamar Game Collective and Spillskolen – game development and game jam at the Hamar campus" },
      "time": "15–20 min",
      "tools": { "no": "Alt utstyr får du på stedet – nettbrett, PC og spillverktøy.", "en": "Everything is provided on site – tablets, computers and game tools." },
      "lesson": { "no": "Et spill trenger et mål, regler og tilbakemelding. Spillmekanikk er det spilleren gjør, som å hoppe, samle eller samarbeide.", "en": "A game needs a goal, rules and feedback. A game mechanic is what the player does, such as jumping, collecting or cooperating." },
      "steps": [
        { "no": "Åpne det digitale brettet du får på stedet. Lag start, mål, tre mynter og to hindringer.", "en": "Open the digital board provided on site. Create a start, a finish, three coins and two obstacles." },
        { "no": "Skriv reglene i verktøyet: flytt én rute per tur, samle alle myntene og nå målet. Bestem hva en hindring gjør.", "en": "Write the rules in the tool: move one square per turn, collect all coins and reach the finish. Decide what an obstacle does." },
        { "no": "La en venn teste uten forklaring. Finn én uklar regel og forbedre den.", "en": "Let a friend play without extra explanation. Find one unclear rule and improve it." }
      ],
      "question": { "no": "Hva er en tydelig spillregel?", "en": "Which is a clear game rule?" },
      "options": [{ "no": "Samle tre mynter for å åpne døren", "en": "Collect three coins to open the door" }, { "no": "Spillet skal være kult", "en": "The game should be cool" }, { "no": "Bruk mange farger", "en": "Use lots of colours" }],
      "correct": 0,
      "explanation": { "no": "En god regel forteller spilleren hva som skjer og hvorfor.", "en": "A good rule tells the player what happens and why." },
      "bonus": { "no": "Lag en samarbeidsversjon der to spillere må hjelpe hverandre.", "en": "Create a cooperative version where two players help each other." }
    },
    "vr": {
      "title": { "no": "Bygg en virtuell utstilling", "en": "Build a virtual exhibition" },
      "age": "10–16",
      "level": { "no": "Nybegynner", "en": "Beginner" },
      "partner": { "no": "VRINN – VR, AR og virtuelle rom på PARK Hamar", "en": "VRINN – VR, AR and virtual spaces at PARK Hamar" },
      "time": "10–15 min",
      "tools": { "no": "VR-briller, nettbrett og alt du trenger får du på stedet.", "en": "VR headsets, tablets and everything you need are provided on site." },
      "lesson": { "no": "VR er en digital verden du kan se deg rundt i. God romdesign gjør det enkelt å finne frem. Her øver du på skjerm med utstyr du får på stedet.", "en": "VR is a digital world you can look around in. Good spatial design makes it easy to find your way. Here you practise on a screen with equipment provided on site." },
      "steps": [
        { "no": "Bygg et rom ovenfra i det digitale verktøyet du får. Marker en inngang og en utgang med både tekst og symbol.", "en": "Build a room from above in the digital tool provided. Mark an entrance and an exit with both text and a symbol." },
        { "no": "Plasser tre utstillingsobjekter. La det være en tydelig vei mellom dem.", "en": "Place three exhibits. Leave a clear path between them." },
        { "no": "Test om en ny besøkende lett finner utgangen. Prøv så plassering i VR-puslespillet.", "en": "Check whether a new visitor can easily find the exit. Then try the VR placement puzzle." }
      ],
      "question": { "no": "Hva gjør et virtuelt rom lettere å bruke?", "en": "What makes a virtual room easier to use?" },
      "options": [{ "no": "Skjulte utganger", "en": "Hidden exits" }, { "no": "Tydelige skilt og fri vei", "en": "Clear signs and an open path" }, { "no": "Flest mulig blinkende lys", "en": "As many flashing lights as possible" }],
      "correct": 1,
      "explanation": { "no": "Tydelig navigasjon gjør opplevelsen enklere for flere.", "en": "Clear navigation makes the experience easier for more people." },
      "bonus": { "no": "Hvordan kan noen som sitter, eller bruker tastatur, oppleve utstillingen?", "en": "How could someone who is seated or uses a keyboard explore the exhibition?" }
    },
    "design": {
      "title": { "no": "Lag en plakat som virker", "en": "Make a poster that works" },
      "age": "10–16",
      "level": { "no": "Nybegynner", "en": "Beginner" },
      "partner": { "no": "Fabelaktiv – designverksted i Stangevegen 15", "en": "Fabelaktiv – design workshop at Stangevegen 15" },
      "time": "15–20 min",
      "tools": { "no": "Nettbrett og designverktøy får du på stedet.", "en": "Tablets and design tools are provided on site." },
      "lesson": { "no": "Design er ikke bare pynt. Det hjelper andre å forstå. En tydelig overskrift, lesbar tekst og god kontrast gjør en stor forskjell.", "en": "Design is not just decoration. It helps people understand. A clear heading, readable text and good contrast make a big difference." },
      "steps": [
        { "no": "Lag en plakat for en tenkt spillkveld i designverktøyet du får. Ha med hva, hvem, hvor og når. Merk den som et forslag.", "en": "Make a poster for an imaginary game night in the design tool provided. Include what, who, where and when. Label it as a proposal." },
        { "no": "Bruk én stor overskrift og høyst to skrifttyper. Velg mørk tekst på lys bakgrunn.", "en": "Use one large heading and no more than two typefaces. Choose dark text on a light background." },
        { "no": "Vis plakaten til en venn i fem sekunder. Kan vennen si hva som skjer og hvem det er for?", "en": "Show the poster to a friend for five seconds. Can they tell what is happening and who it is for?" }
      ],
      "question": { "no": "Hvordan viser du at et svar er riktig uten bare å bruke grønt?", "en": "How do you show a correct answer without relying only on green?" },
      "options": [{ "no": "Gjør teksten mindre", "en": "Make the text smaller" }, { "no": "Fjern all tekst", "en": "Remove all text" }, { "no": "Legg til ✓ og ordet «Riktig»", "en": "Add ✓ and the word “Correct”" }],
      "correct": 2,
      "explanation": { "no": "Bruk tekst og symboler i tillegg til farge, slik at flere forstår.", "en": "Use text and symbols as well as colour so more people understand." },
      "bonus": { "no": "Lag en mobilversjon. Hva må bli større eller flyttes?", "en": "Make a mobile version. What needs to be larger or moved?" }
    }
  },
  "i18n": {
    "no": {
      "map.illustration": "Illustrert kart",
      "map.live": "Ekte kart",
      "map.load": "Last inn ekte kart",
      "map.loading": "Laster kart …",
      "map.privacy": "Kartet hentes fra Kartverket og Leaflet fra jsDelivr. De mottar IP-adressen din når du laster kartet. Vi spør aldri etter posisjonen din. Du kan bruke stedslisten uten å laste kartet.",
      "map.places": "steder",
      "map.cluster": "{count} steder — trykk for å zoome inn",
      "map.error": "Kartet kunne ikke lastes. Prøv igjen, eller åpne Google Maps fra stedskortet.",
      "map.google": "Åpne i Google Maps ↗",
      "map.external": "Åpnes i ny fane.",
      "map.all": "Vis alle stedene",
      "map.region": "Teknologikartet i Hamar",
      "map.tip": "Dra for å flytte kartet. Zoom med +/−. Trykk på en gruppe for å se stedene hver for seg. Du kan også velge et sted i listen.",
      "map.visit": "Digital utforsking gir XP. Du trenger ikke reise noe sted for å fullføre oppdragene.",
      "workshop.steps": "Lag det selv",
      "workshop.challenge": "Miniutfordring",
      "workshop.tryAgain": "Nesten! Prøv igjen — det er lov å teste.",
      "workshop.correct": "Riktig! ",
      "workshop.tools": "Utstyr på stedet",
      "workshop.level": "10–16 år · nybegynner",
      "workshop.ageSuffix": "år",
      "workshop.partnerLabel": "Partner",
      "workshop.partnerNote": "Del av programmet.",
      "workshop.bonus": "Vil du prøve mer?",
      "signup.title": "Mine påmeldinger",
      "signup.note": "Påmeldingen lagres på denne enheten. Du får praktisk info på stedet.",
      "signup.join": "Meld meg på",
      "signup.cancel": "Avmeld",
      "signup.joined": "Påmelding sendt",
      "signup.login": "Meld deg på",
      "signup.saved": "Påmeldingen er lagret på denne enheten.",
      "signup.removed": "Påmeldingen er fjernet.",
      "signup.empty": "Ingen påmeldinger ennå. Velg en aktivitet.",
      "signup.pageTitle": "Bli med!",
      "signup.send": "Send påmelding",
      "signup.nickname": "Ditt kallenavn",
      "signup.confirm": "Jeg ønsker å delta på denne aktiviteten.",
      "signup.accountTitle": "Påmelding",
      "signup.success": "Takk! Du er påmeldt. Du kan se eller trekke påmeldingen på Min side.",
      "signup.stepsTitle": "Slik går påmeldingen",
      "signup.step1Title": "Send forespørsel",
      "signup.step1Text": "Fyll ut og send påmeldingen.",
      "signup.step2Title": "Du ser den på Min side",
      "signup.step2Text": "Påmeldingen din ligger klart med aktivitet og sted.",
      "signup.step3Title": "Forespørselen lagres",
      "signup.step3Text": "Du kan trekke påmeldingen når som helst.",
      "organizer.title": "Påmeldinger",
      "organizer.link": "For arrangøren",
      "organizer.password": "Arrangørpassord",
      "organizer.login": "Åpne oversikten",
      "organizer.logout": "Lukk oversikten",
      "organizer.refresh": "Oppdater",
      "organizer.empty": "Ingen påmeldinger ennå.",
      "organizer.error": "Innloggingen gikk ikke gjennom. Kontroller opplysningene og prøv igjen.",
      "organizer.disabled": "Arrangørtilgang er ikke satt opp. Se php/config.php og README.md.",
      "organizer.mailHint": "«Accepted» betyr at PHP mail() rapporterte vellykket sending, ikke at brevet er levert. Oversikten her er fasiten.",
      "organizer.columns": "Tid / deltaker / aktivitet / handling / e-post",
      "organizer.configuration": "E-postvarsler er ikke konfigurert. Påmeldingene lagres likevel her.",
      "signup.busy": "Lagrer …",
      "signup.error": "Vi fikk ikke sendt forespørselen. Prøv igjen om litt.",
      "account.privacy": "Bruk kallenavn. Vi lagrer ikke e-post eller telefon.",
      "account.delete": "Slett kontoen min",
      "account.deleteTitle": "Slette kontoen?",
      "account.deleteText": "Kontoen, fremgangen på serveren og påmeldingene slettes permanent. Dette kan ikke angres.",
      "account.deleted": "Kontoen er slettet. Du er nå gjest.",
      "account.rate": "For mange forsøk. Vent 15 minutter før du prøver igjen.",
      "account.storage": "Det oppstod en liten feil. Prøv igjen om litt.",
      "common.xp": "XP",
      "common.level": "Nivå",
      "common.totalXp": "XP totalt",
      "common.of": "av",
      "common.close": "Lukk",
      "common.cancel": "Avbryt",
      "common.next": "Neste",
      "common.back": "Tilbake",
      "common.retry": "Prøv igjen",
      "common.reset": "Nullstill",
      "common.guest": "Gjest",
      "common.localOnly": "Fremgangen lagres bare på denne enheten.",
      "common.quiz": "Quiz",
      "common.puzzle": "Puslelab",
      "common.map": "Kart",
      "common.day": "Dag",
      "common.theme": "Tema",
      "common.place": "Sted",
      "common.difficulty": "Vanskelighetsgrad",
      "common.firstTimeOnly": "XP gis bare første gang.",
      "common.you": "Deg",
      "common.guide": "Guide",
      "nav.home": "Hjem",
      "nav.explore": "Utforsk Hamar",
      "nav.activities": "Aktiviteter",
      "nav.quiz": "Quiz",
      "nav.puzzles": "Puslelab",
      "nav.ai": "KI-guide",
      "nav.quests": "Oppdrag",
      "nav.profile": "Min side",
      "nav.menu": "Meny",
      "nav.closeMenu": "Lukk menyen",
      "nav.mainAria": "Hovedmeny",
      "nav.languageAria": "Velg språk",
      "nav.xpAria": "Din totale XP: {xp}. Gå til profilen.",
      "nav.profileAria": "Gå til din side",
      "nav.logoAria": "HamarTech Digital Playground – gå til hjem",
      "nav.langNo": "Norsk",
      "nav.langEn": "Engelsk",
      "nav.openMenu": "Åpne menyen",
      "footer.tagline": "Et digitalt lekested for nysgjerrige hjerner i Hamar.",
      "footer.exploreTitle": "Utforsk",
      "footer.learnTitle": "Lær",
      "footer.aboutTitle": "Om siden",
      "footer.map": "Kartet over Hamar",
      "footer.activities": "Temaprogrammet",
      "footer.quests": "Digitale oppdrag",
      "footer.quiz": "Temaquizzer",
      "footer.puzzles": "Puslelab",
      "footer.ai": "Glint, KI-guiden",
      "footer.profile": "Min side og XP",
      "footer.concept": "HamarTech 2027 er et hybrid temaprogram i Hamar for unge 10–16 år. Her finner du program, steder og oppgaver.",
      "footer.storage": "Fremgangen din lagres i denne nettleseren.",
      "footer.rights": "© 2027 HamarTech Digital Playground",
      "footer.language": "Språk",
      "home.eyebrow": "HamarTech 2027 · Digital Playground",
      "home.unesco": "Hamar · UNESCO Creative City of Media Arts",
      "home.title1": "Utforsk.",
      "home.title2": "Spill.",
      "home.title3": "Lær.",
      "home.lead": "10–16 år og nysgjerrig på teknologi? Lag noe kult, prøv en quiz og løs små oppdrag. Start her — du trenger ingen forkunnskaper.",
      "home.ctaExplore": "Utforsk kartet",
      "home.ctaActivities": "Se aktiviteter",
      "home.audienceBadge": "10–16 år",
      "home.freeBadge": "Gratis",
      "home.noExperienceBadge": "Ingen forkunnskaper",
      "home.stepsEyebrow": "Slik funker det",
      "home.stepsTitle": "Tre steg til første XP",
      "home.step1Title": "Velg et tema",
      "home.step1Text": "Web, KI, spill, VR eller design. Start med det du er nysgjerrig på.",
      "home.step2Title": "Prøv en miniutfordring",
      "home.step2Text": "Følg tre korte steg. Alt utstyr får du på stedet.",
      "home.step3Title": "Få XP eller bli med",
      "home.step3Text": "Ta quizen, løs puslespillet eller send en påmelding til en aktivitet.",
      "home.conceptSummary": "Om HamarTech: bakgrunn, målgruppe og partnere",
      "home.projectEyebrow": "Konseptet",
      "home.projectTitle": "Teknologi du kan prøve selv",
      "home.projectLead": "HamarTech 2027 er et hybrid arrangement for ungdom i Hamar. Det bygger på Hamars status som UNESCO Creative City of Media Arts og kobler praktiske verksteder med denne digitale lekeplassen.",
      "home.trackWebTitle": "Web & apputvikling",
      "home.trackWebText": "Lag en enkel nettside eller prototype. Utforsk HTML, CSS, JavaScript og hvordan digitale tjenester blir bygget.",
      "home.trackAiTitle": "KI & automatisering",
      "home.trackAiText": "Test hvordan KI kan hjelpe med idéutvikling og enkle arbeidsflyter. Lær samtidig å kontrollere svar og tenke kritisk om data.",
      "home.audienceTitle": "Hvem er det for?",
      "home.audienceText": "For deg fra 10 til 16 år. Start på ditt nivå, prøv alene eller sammen med en venn, og lær i ditt eget tempo. Ingen forkunnskaper nødvendig.",
      "home.hybridTitle": "Slik kommer du i gang",
      "home.hybridStep1": "Velg et tema: web, KI, spill, virtuelle rom eller design.",
      "home.hybridStep2": "Følg tre korte steg og prøv miniutfordringen. Start hjemme eller sammen med en venn.",
      "home.hybridStep3": "Fullfør quiz eller minioppgave, og få tilbakemelding og XP på din egen enhet.",
      "home.partnersTitle": "Våre partnere",
      "home.partnersText": "Disse organisasjonene er allerede partnere i HamarTech 2027. De bidrar med fagfolk, steder og praktiske oppgaver.",
      "home.partner1": "Kodeklubben – veiledning i programmering",
      "home.partner2": "Hamar Game Collective – spillutvikling og game jam",
      "home.partner3": "VRINN – VR, AR og virtuelle rom",
      "home.partner4": "Hamar katedralskole / KTT – medielinje og veiledere",
      "home.partner5": "Fabelaktiv – design, film og historiefortelling",
      "home.goalTitle": "Hva skal deltakerne sitte igjen med?",
      "home.goalText": "En liten digital prototype, bedre forståelse av KI og konkrete erfaringer med å skape teknologi – ikke bare bruke den.",
      "home.innovationTitle": "Hva er nytt?",
      "home.innovationText": "Et lavterskel hybridformat der fysiske verksteder og den digitale lekeplassen deler samme temaer, oppgaver og progresjon. Deltakerne kan starte hjemme og fortsette på stedet – eller omvendt.",
      "home.sticker": "Laget for nysgjerrige hjerner",
      "home.heroPhotoAlt": "Kode på to skjermer foran et regnvått vindu, med tastatur og mus i varmt lys.",
      "home.heroPhotoTag": "Kode · HamarTech",
      "home.illustrationAria": "Isometrisk illustrasjon av en digital lekeplass med skjerm, spillkontroller, VR-briller og stjerner.",
      "home.quickEyebrow": "Hurtigstart",
      "home.quickTitle": "Hva vil du gjøre nå?",
      "home.quick.quiz.title": "Ta en quiz",
      "home.quick.quiz.desc": "Test kunnskapen din og tjen XP.",
      "home.quick.puzzle.title": "Puslelab",
      "home.quick.puzzle.desc": "Løs små oppgaver fra hvert tema.",
      "home.quick.ai.title": "KI-guide",
      "home.quick.ai.desc": "Spør Glint om programmet, kartet og XP.",
      "home.quick.program.title": "Aktiviteter",
      "home.quick.program.desc": "Utforsk verksteder og fem tematiske aktivitetsområder.",
      "home.quick.map.title": "Utforsk Hamar",
      "home.quick.map.desc": "Se hvor hver dag foregår i Hamar.",
      "home.quick.quests.title": "Oppdrag",
      "home.quick.quests.desc": "Fullfør oppdrag og lås opp prestasjoner.",
      "home.quick.cta": "Åpne",
      "home.themesEyebrow": "Programmet",
      "home.themesTitle": "Ukens temaer",
      "home.themesLead": "Fem temaer du kan prøve: web, KI, spill, VR og design.",
      "home.themesLink": "Se dagen",
      "home.progressEyebrow": "Din fremgang",
      "home.progressTitle": "Fortsett der du slapp",
      "home.progressLevel": "Nivå {level} · {title}",
      "home.progressXp": "{xp} XP",
      "home.progressNext": "{xp} XP til nivå {level}",
      "home.progressQuizzes": "Quizzer",
      "home.progressPuzzles": "Puslespill",
      "home.progressQuests": "Oppdrag",
      "home.progressProfile": "Se profilen",
      "home.nextQuestEyebrow": "Neste oppdrag",
      "home.nextQuestNone": "Alle oppdrag er fullført. Utrolig!",
      "home.nextQuestNoneBody": "Du har gjort alt på listen. Utforsk kartet eller prøv en quiz på nytt.",
      "home.nextQuestGo": "Ta oppdraget",
      "home.nextQuestAll": "Se alle oppdrag",
      "home.ctaTitle": "Bli med i praksis",
      "home.ctaText": "Utforsk aktivitetene, test kunnskapen din og samle XP – alt utstyr er klart på stedet.",
      "home.ctaQuiz": "Ta en quiz",
      "home.quickLabel": "Hurtigvalg",
      "home.nextQuest": "Neste oppdrag",
      "explore.eyebrow": "Interaktivt kart",
      "explore.title": "Utforsk Hamar!",
      "explore.lead": "Velg et sted i Hamar. Se aktiviteten, meld deg på eller åpne stedet i Google Maps.",
      "explore.mapAria": "Kart over Hamar med stedene i programmet",
      "explore.openDay": "Gå til {day}",
      "explore.viewActivity": "Se aktiviteten",
      "explore.close": "Lukk informasjonskortet",
      "explore.quests": "Dine oppdrag: {done} av 7",
      "explore.sticker": "La oss utforske Hamar!",
      "explore.zoomIn": "Zoom inn",
      "explore.zoomOut": "Zoom ut",
      "explore.zoomReset": "Tilbakestill kartet",
      "explore.selected": "Valgt sted",
      "explore.hint": "Trykk på en markør for å åpne stedet.",
      "explore.infoAria": "Informasjon om {place}",
      "explore.photoAlt": "Foto av {place}",
      "explore.markerAria": "{name}. {day}. {topic}. Åpne informasjon.",
      "explore.mapHint": "Bruk kartet som en tematisk oversikt over programmet.",
      "activities.eyebrow": "HamarTech · Aktiviteter",
      "activities.title": "Aktiviteter",
      "activities.lead": "Fem temaer for deg som er 10–16 år. Åpne et kort, følg tre enkle steg og prøv miniutfordringen. Alt utstyr får du på stedet.",
      "activities.ctaMap": "Utforsk på kartet",
      "activities.sticker": "Samle XP for hver aktivitet!",
      "activities.bannerAria": "Workshop, kreativitet og teknologi i tre runde bilder",
      "activities.programEyebrow": "Program",
      "activities.programTitle": "Program for uka",
      "activities.programLead": "HamarTech 2027 – programmet for uka. Åpning mandag, så fem dager med fem temaer: web, KI, spill, VR og design, og avslutning med foredrag på fredag. Alt utstyr får du på stedet.",
      "activities.programNote": "Forslag til ukeprogram · stedene må bekreftes",
      "activities.programDay": "Dag",
      "activities.programTime": "Tid",
      "activities.programWhen": "Når",
      "activities.programFormat": "Format",
      "activities.programActivity": "Aktivitet",
      "activities.programPlace": "Sted",
      "activities.programSpeaker": "Foredragsholder",
      "activities.programTheme": "Tema",
      "activities.programPartner": "Partner",
      "activities.programType": "Type",
      "activities.programShow": "Vis hele programmet ({count} punkter)",
      "activities.programHide": "Skjul programmet",
      "activities.glossaryTitle": "Ordliste",
      "activities.glossaryLead": "Nye ord? Åpne listen og slå opp.",
      "activities.illustrationAria": "Illustrasjon av en spillkontroller, stjerner og en XP-sticker.",
      "activities.learn": "Du lærer:",
      "activities.try": "Du kan prøve:",
      "activities.place": "Sted på kartet:",
      "activities.quiz": "Quiz",
      "activities.puzzle": "Puslelab",
      "activities.showDetails": "Vis detaljer",
      "activities.hideDetails": "Skjul detaljer",
      "activities.showDetailsAria": "Vis detaljer for {day}",
      "activities.hideDetailsAria": "Skjul detaljer for {day}",
      "activities.startQuiz": "Start Quiz",
      "activities.tryPuzzle": "Prøv Puslelab",
      "activities.map": "Se på kartet",
      "activities.explored": "Utforsket",
      "activities.lessonLabel": "Dette lærer du",
      "activities.tryLabel": "Dette kan du prøve",
      "activities.multiplePlaces": "Steder på kartet",
      "activities.expandHint": "Trykk for detaljer",
      "activities.dayOverview": "Temadag {day}",
      "quiz.eyebrow": "Quiz · Steg 1 av 2",
      "quiz.title": "Velg tema",
      "quiz.lead": "Velg et tema eller ta en blandet quiz. Hvert tema har fem spørsmål, og du får 10 XP for hvert riktige svar på første gjennomføring.",
      "quiz.best": "Beste: {best} av 5",
      "quiz.notTaken": "Ikke tatt ennå",
      "quiz.start": "Start quiz",
      "quiz.meta": "5 spørsmål · +50 XP",
      "quiz.allTopics": "Alle temaer",
      "quiz.attempts": "{count} forsøk",
      "quiz.attemptOne": "1 forsøk",
      "quiz.selectAgain": "Velg tema",
      "quiz.play.eyebrow": "Quiz · {topic} · Spørsmål {current} av {total}",
      "quiz.play.xpPerCorrect": "+10 XP per riktig",
      "quiz.play.xpThisQuiz": "XP i denne quizen",
      "quiz.play.correctSoFar": "{correct} / 5 riktige",
      "quiz.play.totalXp": "Totalt: {xp} XP · Nivå {level} ({toNext} XP til nivå {nextLevel})",
      "quiz.play.totalXpMax": "Totalt: {xp} XP · Nivå {level}",
      "quiz.play.rewardTitle": "Belønning ved fullført quiz",
      "quiz.play.rewardBody": "Fullfør en quiz med minst 4 av 5 riktige.",
      "quiz.play.correctAnswers": "Riktige svar",
      "quiz.play.next": "Neste spørsmål",
      "quiz.play.finish": "Se resultat",
      "quiz.play.feedbackCorrect": "Riktig! +10 XP",
      "quiz.play.feedbackCorrectReplay": "Riktig!",
      "quiz.play.feedbackWrong": "Ikke helt riktig",
      "quiz.play.feedbackReplayNote": "Du har allerede fått XP for denne quizen. Svaret teller i beste resultat.",
      "quiz.play.yourAnswer": "Du svarte: «{answer}»",
      "quiz.play.correctAnswer": "Riktig svar: «{answer}»",
      "quiz.play.answered": "Besvart",
      "quiz.play.notAnswered": "Ikke besvart",
      "quiz.play.current": "Pågår",
      "quiz.play.questionLabel": "Spørsmål {n}",
      "quiz.play.changeTheme": "Bytt tema",
      "quiz.play.statusCorrect": "Riktig",
      "quiz.play.statusWrong": "Feil",
      "quiz.play.replayBanner": "Reprise: nye svar teller i beste resultat, men gir ikke ny XP.",
      "quiz.play.questionProgress": "Spørsmål {current} av {total}",
      "quiz.play.answerOption": "{letter}: {answer}",
      "quiz.play.progressAria": "Spørsmålsfremgang: {current} av {total}",
      "quiz.result.eyebrow": "Quiz · Resultat · {topic}",
      "quiz.result.perfect": "Perfekt!",
      "quiz.result.great": "Bra jobbet!",
      "quiz.result.tryAgain": "God innsats!",
      "quiz.result.youGot": "Du fikk",
      "quiz.result.correct": "riktige svar",
      "quiz.result.correctOne": "riktig svar",
      "quiz.result.percent": "{percent} % riktige",
      "quiz.result.xp": "+{xp} XP opptjent",
      "quiz.result.xpReplay": "Ingen ny XP denne gangen",
      "quiz.result.xpReplayBody": "Temaet er allerede fullført. Beste resultat er lagret.",
      "quiz.result.total": "Totalt: {xp} XP · Nivå {level}",
      "quiz.result.questsTitle": "Oppdrag fullført",
      "quiz.result.questXp": "+{xp} XP fra oppdrag",
      "quiz.result.achievementsTitle": "Nye prestasjoner",
      "quiz.result.noAchievements": "Ingen nye prestasjoner denne gangen – neste er innen rekkevidde.",
      "quiz.result.retry": "Prøv igjen",
      "quiz.result.changeTheme": "Velg annet tema",
      "quiz.result.puzzleLab": "Puslelab",
      "quiz.result.explanations": "Svar og forklaringer",
      "quiz.result.best": "Beste resultat: {best} av 5",
      "quiz.result.newBest": "Ny personlig rekord!",
      "quiz.result.correctAnswer": "Riktig svar",
      "quiz.result.yourAnswer": "Ditt svar",
      "quiz.result.saved": "Resultatet er lagret på denne enheten.",
      "quiz.result.topicMixed": "blandet quiz",
      "puzzles.eyebrow": "Puslelab",
      "puzzles.title": "Løs oppgaver fra hvert tema!",
      "puzzles.lead": "Fem små, lærerike utfordringer. Velg et tema og prøv deg.",
      "puzzles.categories": "Velg tema",
      "puzzles.progressTitle": "Fremgang",
      "puzzles.progress": "{solved} av 5 løst",
      "puzzles.progressAria": "Puslespillfremgang: {solved} av 5 løst",
      "puzzles.allSolved": "Alle temapuslespill er løst!",
      "puzzles.tipsEyebrow": "Tips",
      "puzzles.tipsTitle": "Trenger du hjelp?",
      "puzzles.tipsText": "Få et hint fra Glint. Det koster 10 XP.",
      "puzzles.hintButton": "Bruk tips (–10 XP)",
      "puzzles.hintConfirm": "Bekreft tips (–10 XP)",
      "puzzles.hintCancel": "Avbryt",
      "puzzles.hintUsed": "Tips er brukt",
      "puzzles.hintNotEnough": "Du trenger minst 10 XP for å kjøpe et tips.",
      "puzzles.hintLabel": "Hint fra Glint",
      "puzzles.rewardTitle": "Belønning",
      "puzzles.rewardText": "{xp} XP første gang du løser oppgaven.",
      "puzzles.solved": "Løst",
      "puzzles.check": "Sjekk svar",
      "puzzles.instructions": "Slik gjør du",
      "puzzles.wrongTitle": "Ikke helt riktig",
      "puzzles.wrongText": "Ingen feil teller mot deg. Se på hintet og prøv igjen.",
      "puzzles.correctTitle": "Riktig!",
      "puzzles.correctText": "Du har løst oppgaven.",
      "puzzles.alreadySolved": "Allerede løst – ingen ny XP.",
      "puzzles.earned": "+{xp} XP",
      "puzzles.next": "Neste tema",
      "puzzles.retry": "Prøv igjen",
      "puzzles.sequenceEmpty": "Tom plass",
      "puzzles.sequenceSlot": "Plass {n}",
      "puzzles.sequenceRemoveAria": "Fjern {item} fra plass {n}",
      "puzzles.poolLabel": "Brikker",
      "puzzles.selectObject": "Velg et objekt, deretter en rute.",
      "puzzles.selectedObject": "Valgt: {object}",
      "puzzles.cellEmpty": "Rute {n}, tom",
      "puzzles.cellFilled": "Rute {n}, {object}",
      "puzzles.placeInCell": "Plasser {object} i rute {n}",
      "puzzles.removeFromCell": "Fjern {object} fra rute {n}",
      "puzzles.gridAria": "3 ganger 3-rutenett sett ovenfra",
      "puzzles.you": "Du",
      "puzzles.correctPlacement": "Plasseringen er riktig.",
      "puzzles.attemptHint": "Alle objekter må være plassert før du kan sjekke.",
      "puzzles.timer": "Tid",
      "puzzles.noAnswer": "Velg et svar først.",
      "puzzles.answerChosen": "Svar valgt",
      "puzzles.notSolved": "Ikke løst",
      "puzzles.readyToCheck": "Klar til å sjekke svaret.",
      "puzzles.promptTask": "Oppgave",
      "puzzles.solvedAllNote": "Du kan prøve igjen, men XP gis bare én gang.",
      "puzzles.chooseAnother": "Velg et annet tema",
      "puzzles.backRow": "Bak",
      "puzzles.middleRow": "Midt",
      "puzzles.frontRow": "Foran",
      "puzzles.left": "Venstre",
      "puzzles.center": "Midt",
      "puzzles.right": "Høyre",
      "puzzles.instructionsAria": "Instruksjoner for puslespillet",
      "ai.eyebrow": "KI-guide",
      "ai.title": "Glint",
      "ai.subtitle": "Din KI-guide på HamarTech",
      "ai.role1": "Arrangementsassistent",
      "ai.role2": "Vennlig guide",
      "ai.role3": "Spillleder",
      "ai.suggested": "Foreslåtte spørsmål",
      "ai.suggested.q1": "Hva lærer jeg på mandag?",
      "ai.suggested.q2": "Forklar HTML og CSS",
      "ai.suggested.q3": "Gi meg et oppdrag!",
      "ai.suggested.q4": "Hva er en god prompt?",
      "ai.chatAria": "Samtale med Glint",
      "ai.inputPlaceholder": "Skriv en melding til Glint ...",
      "ai.send": "Send melding",
      "ai.clear": "Tøm samtalen",
      "ai.clearConfirm": "Tømme samtalen?",
      "ai.clearConfirmBody": "Alle meldingene i denne samtalen forsvinner. Fremgangen din beholdes.",
      "ai.newChat": "Ny samtale",
      "ai.you": "Deg",
      "ai.guide": "Guide",
      "ai.typing": "Glint skriver",
      "ai.error": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.phpRequired": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.missingKey": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.invalidKey": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.permission": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.modelUnavailable": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.quota": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.rateLimit": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.network": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.providerBusy": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.csrf": "Glint tar en liten pause akkurat nå. Prøv igjen om litt.",
      "ai.genericFailure": "Glint tar en liten pause akkurat nå. Prøv igjen om litt." ,
      "ai.messageTooLong": "Meldingen er for lang. Maks {max} tegn.",
      "ai.charCount": "{count}/{max}",
      "ai.emptyChat": "Velg et spørsmål eller skriv din egen melding for å begynne.",
      "ai.actionQuiz": "Ta quiz",
      "ai.actionPuzzle": "Åpne puslelab",
      "ai.chatLabel": "Chat med Glint",
      "ai.quickLinks": "Foreslåtte handlinger",
      "ai.privacyNote": "Meldinger sendes til OpenAI for å lage svar. Ikke del fullt navn, passord eller andre private opplysninger.",
      "quests.eyebrow": "Digitalt oppdrag · {done} av {total} fullført",
      "quests.title": "Digitalt oppdrag",
      "quests.lead": "Fullfør tematiske oppdrag, tjen XP og lås opp prestasjoner. Alt du gjør på sidene teller her.",
      "quests.note": "Oppdragene fullføres automatisk når du faktisk gjør handlingen. Du kan ikke trykke deg til belønningen.",
      "quests.reward": "+{xp} XP",
      "quests.statusNotStarted": "Ikke startet",
      "quests.statusInProgress": "Pågår",
      "quests.statusCompleted": "Fullført",
      "quests.progressEyebrow": "Fremgang",
      "quests.progressCount": "{done} av {total}",
      "quests.progressDetail": "{done} fullført · {xp} av {totalXp} XP fra oppdrag",
      "quests.themesTitle": "Temaer utforsket: {done} av 5",
      "quests.themesNote": "Åpne en dag under Aktiviteter for å utforske temaet.",
      "quests.nextAchievement": "Neste prestasjon",
      "quests.nextAchievementProgress": "Fullfør {need} oppdrag. Du har fullført {done}.",
      "quests.achievementDone": "Alle prestasjoner er låst opp!",
      "quests.go": "Gå til",
      "quests.questLabel": "Oppdrag {n}",
      "quests.questDoneAria": "{title} er fullført",
      "quests.listAria": "Digitale oppdrag",
      "quests.progressAria": "Oppdragsfremgang: {done} av {total}",
      "quests.exploreTheme": "Åpne {day}",
      "quests.locked": "Låst",
      "quests.xpFromQuests": "XP fra oppdrag",
      "quests.allComplete": "Alt fullført!",
      "profile.pageTitle": "Min side",
      "profile.pageEyebrow": "Profil",
      "profile.heroEyebrow": "Din fremgang",
      "profile.guestBadge": "Gjestemodus",
      "profile.guestNote": "Fremgangen lagres i denne nettleseren.",
      "profile.editName": "Rediger kallenavn",
      "profile.nameLabel": "Kallenavn",
      "profile.namePlaceholder": "Skriv et kallenavn",
      "profile.saveName": "Lagre",
      "profile.cancelName": "Avbryt",
      "profile.nameSaved": "Kallenavnet er lagret.",
      "profile.accountEyebrow": "Konto",
      "profile.accountTitle": "Lagre fremgangen",
      "profile.accountLead": "Logg inn eller lag konto for å lagre XP og påmeldinger.",
      "profile.accountChip": "Gratis · ingen e-post",
      "profile.accountBadge": "Konto",
      "profile.accountGuest": "Gjest",
      "profile.accountOnline": "Pålogget",
      "profile.accountLoggedInTitle": "Kontoen din",
      "profile.accountSavedNote": "Fremgangen lagres på kontoen.",
      "profile.login": "Logg inn",
      "profile.register": "Ny konto",
      "profile.username": "Brukernavn",
      "profile.password": "Passord",
      "profile.usernameHint": "3–20 tegn: a–z, 0–9, _",
      "profile.passwordHint": "Minst 10 tegn (maks. 72 byte)",
      "profile.loginButton": "Logg inn",
      "profile.registerButton": "Opprett konto",
      "profile.accountBusy": "Vent litt ...",
      "profile.logout": "Logg ut",
      "profile.accountCreated": "Kontoen er opprettet. Du er logget inn.",
      "profile.accountLoggedInToast": "Velkommen tilbake, {name}!",
      "profile.accountLoggedOut": "Du er logget ut.",
      "profile.accountExists": "Brukernavnet er allerede tatt.",
      "profile.accountWrong": "Feil brukernavn eller passord.",
      "profile.accountInvalid": "Bruk 3–20 bokstaver, tall eller _ i kallenavnet. Passordet må ha minst 10 tegn og høyst 72 byte. Æ, ø og å bruker mer enn én byte.",
      "profile.accountNetwork": "Får ikke kontakt med lagringen. Prøv igjen om litt.",
      "profile.accountSyncError": "Kunne ikke lagre på kontoen. Fremgangen er trygg i nettleseren.",
      "profile.accountPhpNote": "Innlogging krever PHP-server.",
      "profile.levelPill": "Nivå {level} · {title}",
      "profile.xpProgress": "{xp} / {next} XP",
      "profile.toNextLevel": "{xp} XP til nivå {level}",
      "profile.maxLevel": "Toppnivå",
      "profile.statistics": "Statistikk",
      "profile.quizzesTaken": "Quizzer fullført",
      "profile.puzzlesSolved": "Puslespill løst",
      "profile.questsCompleted": "Oppdrag fullført",
      "profile.xpTotal": "XP totalt",
      "profile.themesExplored": "Temaer utforsket",
      "profile.themesValue": "{done} av 5",
      "profile.achievements": "Prestasjoner",
      "profile.achievementsCount": "{unlocked} av {total} låst opp",
      "profile.locked": "Låst",
      "profile.unlocked": "Låst opp",
      "profile.achievementUnlockedAria": "{title} er låst opp",
      "profile.achievementLockedAria": "{title} er låst",
      "profile.themesTitle": "Temaer i programmet",
      "profile.notStarted": "Ikke startet",
      "profile.quizScore": "Quiz {best}/5",
      "profile.explored": "Utforsket",
      "profile.recentTitle": "Siste fullførte oppdrag",
      "profile.noRecent": "Ingen oppdrag fullført ennå.",
      "profile.reset": "Nullstill fremgang",
      "profile.resetTitle": "Nullstille all fremgang?",
      "profile.resetBody": "XP, quiz, puslespill og oppdrag slettes. Kallenavnet beholdes.",
      "profile.resetConfirm": "Ja, nullstill",
      "profile.resetCancel": "Behold fremgangen",
      "profile.avatarAria": "Profilavatar: en stjerne",
      "profile.achievementsHint": "Prestasjoner låses opp automatisk når du fullfører handlingene.",
      "profile.viewQuests": "Se oppdragene",
      "profile.edit": "Endre",
      "profile.statAria": "{label}: {value}",
      "notFound.eyebrow": "HamarTech · 404",
      "notFound.title": "Oi, denne siden fant vi ikke",
      "notFound.lead": "Lenken kan være utdatert, eller siden kan ha flyttet seg. Ta deg en tur tilbake til lekeplassen.",
      "notFound.home": "Tilbake til hjem",
      "notFound.explore": "Utforsk kartet",
      "toast.questComplete": "Oppdrag fullført!",
      "toast.achievement": "Ny prestasjon!",
      "toast.xp": "+{xp} XP",
      "toast.close": "Lukk varsel",
      "toast.quizSaved": "Quizresultatet er lagret.",
      "toast.hintBought": "Tips kjøpt for 10 XP.",
      "toast.profileReset": "Fremgangen er nullstilt.",
      "toast.landed": "Oppdrag fullført!"
    },
    "en": {
      "map.illustration": "Illustrated map",
      "map.live": "Real map",
      "map.load": "Load real map",
      "map.loading": "Loading map …",
      "map.privacy": "The map comes from Kartverket and Leaflet from jsDelivr. They receive your IP address when you load it. We never ask for your location. You can use the place list without loading the map.",
      "map.places": "places",
      "map.cluster": "{count} places — select to zoom in",
      "map.error": "The map could not load. Try again, or open Google Maps from a place card.",
      "map.google": "Open in Google Maps ↗",
      "map.external": "Opens in a new tab.",
      "map.all": "Show all places",
      "map.region": "The Hamar tech map",
      "map.tip": "Drag to move the map. Use +/− to zoom. Select a group to see its individual places. You can also choose a place from the list.",
      "map.visit": "Exploring digitally earns XP. You do not need to travel to complete quests.",
      "workshop.steps": "Make it yourself",
      "workshop.challenge": "Mini challenge",
      "workshop.tryAgain": "Almost! Try again — experimenting is part of learning.",
      "workshop.correct": "Correct! ",
      "workshop.tools": "Equipment on site",
      "workshop.level": "Ages 10–16 · beginner",
      "workshop.ageSuffix": "years",
      "workshop.partnerLabel": "Partner",
      "workshop.partnerNote": "Part of the programme.",
      "workshop.bonus": "Want to go further?",
      "signup.title": "My sign-ups",
      "signup.note": "Your sign-up is saved on this device. You will get practical information on site.",
      "signup.join": "Sign me up",
      "signup.cancel": "Cancel sign-up",
      "signup.joined": "Sign-up submitted",
      "signup.login": "Sign up",
      "signup.saved": "Your sign-up is saved on this device.",
      "signup.removed": "Your sign-up was removed.",
      "signup.empty": "No sign-ups yet. Choose an activity.",
      "signup.pageTitle": "Join in!",
      "signup.send": "Submit sign-up",
      "signup.nickname": "Your nickname",
      "signup.confirm": "I would like to take part in this activity.",
      "signup.accountTitle": "Sign-up",
      "signup.success": "Thank you! You are signed up. You can see or withdraw it on My page.",
      "signup.stepsTitle": "How the sign-up works",
      "signup.step1Title": "Send a request",
      "signup.step1Text": "Fill in and send your sign-up.",
      "signup.step2Title": "You see it on My page",
      "signup.step2Text": "Your sign-up is listed with the activity and place.",
      "signup.step3Title": "Your request is saved",
      "signup.step3Text": "You can withdraw your sign-up at any time.",
      "organizer.title": "Sign-ups",
      "organizer.link": "For the organizer",
      "organizer.password": "Organizer password",
      "organizer.login": "Open dashboard",
      "organizer.logout": "Close dashboard",
      "organizer.refresh": "Refresh",
      "organizer.empty": "No sign-ups yet.",
      "organizer.error": "Sign-in did not work. Check the details and try again.",
      "organizer.disabled": "Organizer access is not configured. See php/config.php and README.md.",
      "organizer.mailHint": "“Accepted” means PHP mail() reported success, not that the message was delivered. This dashboard is the source of truth.",
      "organizer.columns": "Time / participant / activity / action / email",
      "organizer.configuration": "Email notifications are not configured. Sign-ups are still saved here.",
      "signup.busy": "Saving …",
      "signup.error": "The request could not be sent. Please try again in a moment.",
      "account.privacy": "Use a nickname. We do not store email or phone.",
      "account.delete": "Delete my account",
      "account.deleteTitle": "Delete this account?",
      "account.deleteText": "Your account, server progress and sign-ups will be permanently deleted. This cannot be undone.",
      "account.deleted": "Your account was deleted. You are now a guest.",
      "account.rate": "Too many attempts. Wait 15 minutes before trying again.",
      "account.storage": "Something went wrong. Please try again in a moment.",
      "common.xp": "XP",
      "common.level": "Level",
      "common.totalXp": "Total XP",
      "common.of": "of",
      "common.close": "Close",
      "common.cancel": "Cancel",
      "common.next": "Next",
      "common.back": "Back",
      "common.retry": "Try again",
      "common.reset": "Reset",
      "common.guest": "Guest",
      "common.localOnly": "Your progress is saved on this device only.",
      "common.quiz": "Quiz",
      "common.puzzle": "Puzzle Lab",
      "common.map": "Map",
      "common.day": "Day",
      "common.theme": "Theme",
      "common.place": "Place",
      "common.difficulty": "Difficulty",
      "common.firstTimeOnly": "XP is only awarded the first time.",
      "common.you": "You",
      "common.guide": "Guide",
      "nav.home": "Home",
      "nav.explore": "Explore Hamar",
      "nav.activities": "Activities",
      "nav.quiz": "Quiz",
      "nav.puzzles": "Puzzle Lab",
      "nav.ai": "AI Guide",
      "nav.quests": "Quests",
      "nav.profile": "My page",
      "nav.menu": "Menu",
      "nav.closeMenu": "Close menu",
      "nav.mainAria": "Main navigation",
      "nav.languageAria": "Choose language",
      "nav.xpAria": "Your total XP: {xp}. Go to your profile.",
      "nav.profileAria": "Go to your page",
      "nav.logoAria": "HamarTech Digital Playground – go to home",
      "nav.langNo": "Norwegian",
      "nav.langEn": "English",
      "nav.openMenu": "Open menu",
      "footer.tagline": "A digital playground for curious minds in Hamar.",
      "footer.exploreTitle": "Explore",
      "footer.learnTitle": "Learn",
      "footer.aboutTitle": "About",
      "footer.map": "The map of Hamar",
      "footer.activities": "The theme programme",
      "footer.quests": "Digital quests",
      "footer.quiz": "Theme quizzes",
      "footer.puzzles": "Puzzle Lab",
      "footer.ai": "Glint, the AI guide",
      "footer.profile": "My page and XP",
      "footer.concept": "HamarTech 2027 is a hybrid theme programme in Hamar for young people aged 10–16. Here you find the programme, places and tasks.",
      "footer.storage": "Your progress is saved in this browser.",
      "footer.rights": "© 2027 HamarTech Digital Playground",
      "footer.language": "Language",
      "home.eyebrow": "HamarTech 2027 · Digital Playground",
      "home.unesco": "Hamar · UNESCO Creative City of Media Arts",
      "home.title1": "Explore.",
      "home.title2": "Play.",
      "home.title3": "Learn.",
      "home.lead": "Aged 10–16 and curious about tech? Make something cool, try a quiz and solve small challenges. Start here — no experience needed.",
      "home.ctaExplore": "Explore the map",
      "home.ctaActivities": "View activities",
      "home.audienceBadge": "Ages 10–16",
      "home.freeBadge": "Free",
      "home.noExperienceBadge": "No experience needed",
      "home.stepsEyebrow": "How it works",
      "home.stepsTitle": "Three steps to your first XP",
      "home.step1Title": "Pick a theme",
      "home.step1Text": "Web, AI, gaming, VR or design. Start with what makes you curious.",
      "home.step2Title": "Try a mini challenge",
      "home.step2Text": "Follow three short steps. All equipment is provided on site.",
      "home.step3Title": "Earn XP or join in",
      "home.step3Text": "Take the quiz, solve the puzzle or send a sign-up request for an activity.",
      "home.conceptSummary": "About HamarTech: background, audience and partners",
      "home.projectEyebrow": "The concept",
      "home.projectTitle": "Technology you can try yourself",
      "home.projectLead": "HamarTech 2027 is a hybrid event for young people in Hamar. It builds on Hamar's status as a UNESCO Creative City of Media Arts and connects practical workshops with this digital playground.",
      "home.trackWebTitle": "Web & app development",
      "home.trackWebText": "Build a simple website or prototype. Explore HTML, CSS, JavaScript and how digital services are made.",
      "home.trackAiTitle": "AI & automation",
      "home.trackAiText": "Test how AI can support idea development and simple workflows. Learn to check answers and think critically about data.",
      "home.audienceTitle": "Who is it for?",
      "home.audienceText": "For ages 10–16. Start at your level, try it on your own or with a friend, and learn at your own pace. No experience needed.",
      "home.hybridTitle": "How to get started",
      "home.hybridStep1": "Pick a topic: web, AI, gaming, virtual spaces or design.",
      "home.hybridStep2": "Follow three short steps and try the mini challenge. Start at home or with a friend.",
      "home.hybridStep3": "Complete a quiz or mini-task and receive feedback and XP on your own device.",
      "home.partnersTitle": "Our partners",
      "home.partnersText": "These organisations are already partners in HamarTech 2027. They contribute experts, venues and practical tasks.",
      "home.partner1": "Kodeklubben – programming mentoring",
      "home.partner2": "Hamar Game Collective – game development and game jams",
      "home.partner3": "VRINN – VR, AR and virtual spaces",
      "home.partner4": "Hamar Cathedral School / KTT – media studies and mentors",
      "home.partner5": "Fabelaktiv – design, film and storytelling",
      "home.goalTitle": "What should participants take away?",
      "home.goalText": "A small digital prototype, a better understanding of AI and practical experience creating technology – not just using it.",
      "home.innovationTitle": "What is new?",
      "home.innovationText": "A low-threshold hybrid format where physical workshops and the digital playground share the same themes, tasks and progression. Participants can start at home and continue on site – or the other way around.",
      "home.sticker": "Made for curious minds",
      "home.heroPhotoAlt": "Code on two monitors in front of a rainy window, with a keyboard and mouse in warm light.",
      "home.heroPhotoTag": "Code · HamarTech",
      "home.illustrationAria": "Isometric illustration of a digital playground with a screen, game controller, VR headset and stars.",
      "home.quickEyebrow": "Quick start",
      "home.quickTitle": "What do you want to do?",
      "home.quick.quiz.title": "Take a quiz",
      "home.quick.quiz.desc": "Test your knowledge and earn XP.",
      "home.quick.puzzle.title": "Puzzle Lab",
      "home.quick.puzzle.desc": "Solve small challenges from every theme.",
      "home.quick.ai.title": "AI Guide",
      "home.quick.ai.desc": "Ask Glint about the programme, map and XP.",
      "home.quick.program.title": "Activities",
      "home.quick.program.desc": "Explore workshops and five thematic activity areas.",
      "home.quick.map.title": "Explore Hamar",
      "home.quick.map.desc": "See where each day takes place in Hamar.",
      "home.quick.quests.title": "Quests",
      "home.quick.quests.desc": "Complete quests and unlock achievements.",
      "home.quick.cta": "Open",
      "home.themesEyebrow": "The programme",
      "home.themesTitle": "Themes of the week",
      "home.themesLead": "Five themes you can try: web, AI, gaming, VR and design.",
      "home.themesLink": "View the day",
      "home.progressEyebrow": "Your progress",
      "home.progressTitle": "Pick up where you left off",
      "home.progressLevel": "Level {level} · {title}",
      "home.progressXp": "{xp} XP",
      "home.progressNext": "{xp} XP to level {level}",
      "home.progressQuizzes": "Quizzes",
      "home.progressPuzzles": "Puzzles",
      "home.progressQuests": "Quests",
      "home.progressProfile": "View profile",
      "home.nextQuestEyebrow": "Next quest",
      "home.nextQuestNone": "All quests are complete. Amazing!",
      "home.nextQuestNoneBody": "You have done everything on the list. Explore the map or retake a quiz.",
      "home.nextQuestGo": "Take the quest",
      "home.nextQuestAll": "See all quests",
      "home.ctaTitle": "Join in practice",
      "home.ctaText": "Explore the activities, test your knowledge and collect XP – all equipment is ready on site.",
      "home.ctaQuiz": "Take a quiz",
      "home.quickLabel": "Quick links",
      "home.nextQuest": "Next quest",
      "explore.eyebrow": "Interactive map",
      "explore.title": "Explore Hamar!",
      "explore.lead": "Choose a place in Hamar. Explore its activity, sign up or open the place in Google Maps.",
      "explore.mapAria": "Map of Hamar with the programme venues",
      "explore.openDay": "Go to {day}",
      "explore.viewActivity": "View the activity",
      "explore.close": "Close the information card",
      "explore.quests": "Your quests: {done} of 7",
      "explore.sticker": "Let’s explore Hamar!",
      "explore.zoomIn": "Zoom in",
      "explore.zoomOut": "Zoom out",
      "explore.zoomReset": "Reset the map",
      "explore.selected": "Selected place",
      "explore.hint": "Tap a marker to open the place.",
      "explore.infoAria": "Information about {place}",
      "explore.photoAlt": "Photo of {place}",
      "explore.markerAria": "{name}. {day}. {topic}. Open information.",
      "explore.mapHint": "Use the map as a thematic overview of the programme.",
      "activities.eyebrow": "HamarTech · Activities",
      "activities.title": "Activities",
      "activities.lead": "Five topics for ages 10–16. Open a card, follow three simple steps and try the mini challenge. All equipment is provided on site.",
      "activities.ctaMap": "Explore on the map",
      "activities.sticker": "Collect XP for every activity!",
      "activities.bannerAria": "Workshop, creativity and technology in three round photos",
      "activities.programEyebrow": "Programme",
      "activities.programTitle": "Programme for the week",
      "activities.programLead": "HamarTech 2027 – the programme for the week. Opening on Monday, then five days with five themes: web, AI, gaming, VR and design, and a closing session with talks on Friday. All equipment is provided on site.",
      "activities.programNote": "Proposed weekly programme · venues to be confirmed",
      "activities.programDay": "Day",
      "activities.programTime": "Time",
      "activities.programWhen": "When",
      "activities.programFormat": "Format",
      "activities.programActivity": "Activity",
      "activities.programPlace": "Place",
      "activities.programSpeaker": "Speaker",
      "activities.programTheme": "Theme",
      "activities.programPartner": "Partner",
      "activities.programType": "Type",
      "activities.programShow": "Show the full programme ({count} items)",
      "activities.programHide": "Hide programme",
      "activities.glossaryTitle": "Glossary",
      "activities.glossaryLead": "New words? Open the list and look them up.",
      "activities.illustrationAria": "Illustration of a game controller, stars and an XP sticker.",
      "activities.learn": "You will learn:",
      "activities.try": "You can try:",
      "activities.place": "On the map:",
      "activities.quiz": "Quiz",
      "activities.puzzle": "Puzzle Lab",
      "activities.showDetails": "Show details",
      "activities.hideDetails": "Hide details",
      "activities.showDetailsAria": "Show details for {day}",
      "activities.hideDetailsAria": "Hide details for {day}",
      "activities.startQuiz": "Start Quiz",
      "activities.tryPuzzle": "Try Puzzle Lab",
      "activities.map": "View on the map",
      "activities.explored": "Explored",
      "activities.lessonLabel": "What you will learn",
      "activities.tryLabel": "What you can try",
      "activities.multiplePlaces": "Places on the map",
      "activities.expandHint": "Tap for details",
      "activities.dayOverview": "Theme day {day}",
      "quiz.eyebrow": "Quiz · Step 1 of 2",
      "quiz.title": "Choose a theme",
      "quiz.lead": "Choose a theme or take a mixed quiz. Each theme has five questions, and you earn 10 XP for every correct answer on your first completion.",
      "quiz.best": "Best: {best} of 5",
      "quiz.notTaken": "Not taken yet",
      "quiz.start": "Start quiz",
      "quiz.meta": "5 questions · +50 XP",
      "quiz.allTopics": "All topics",
      "quiz.attempts": "{count} attempts",
      "quiz.attemptOne": "1 attempt",
      "quiz.selectAgain": "Choose theme",
      "quiz.play.eyebrow": "Quiz · {topic} · Question {current} of {total}",
      "quiz.play.xpPerCorrect": "+10 XP per correct",
      "quiz.play.xpThisQuiz": "XP in this quiz",
      "quiz.play.correctSoFar": "{correct} / 5 correct",
      "quiz.play.totalXp": "Total: {xp} XP · Level {level} ({toNext} XP to level {nextLevel})",
      "quiz.play.totalXpMax": "Total: {xp} XP · Level {level}",
      "quiz.play.rewardTitle": "Reward for completing the quiz",
      "quiz.play.rewardBody": "Complete a quiz with at least 4 of 5 correct.",
      "quiz.play.correctAnswers": "Correct answers",
      "quiz.play.next": "Next question",
      "quiz.play.finish": "See result",
      "quiz.play.feedbackCorrect": "Correct! +10 XP",
      "quiz.play.feedbackCorrectReplay": "Correct!",
      "quiz.play.feedbackWrong": "Not quite right",
      "quiz.play.feedbackReplayNote": "You have already earned XP for this quiz. The answer counts towards your best result.",
      "quiz.play.yourAnswer": "You answered: “{answer}”",
      "quiz.play.correctAnswer": "Correct answer: “{answer}”",
      "quiz.play.answered": "Answered",
      "quiz.play.notAnswered": "Not answered",
      "quiz.play.current": "Current",
      "quiz.play.questionLabel": "Question {n}",
      "quiz.play.changeTheme": "Change theme",
      "quiz.play.statusCorrect": "Correct",
      "quiz.play.statusWrong": "Wrong",
      "quiz.play.replayBanner": "Replay: new answers count towards your best result but do not earn new XP.",
      "quiz.play.questionProgress": "Question {current} of {total}",
      "quiz.play.answerOption": "{letter}: {answer}",
      "quiz.play.progressAria": "Question progress: {current} of {total}",
      "quiz.result.eyebrow": "Quiz · Result · {topic}",
      "quiz.result.perfect": "Perfect!",
      "quiz.result.great": "Great job!",
      "quiz.result.tryAgain": "Good effort!",
      "quiz.result.youGot": "You got",
      "quiz.result.correct": "correct answers",
      "quiz.result.correctOne": "correct answer",
      "quiz.result.percent": "{percent}% correct",
      "quiz.result.xp": "+{xp} XP earned",
      "quiz.result.xpReplay": "No new XP this time",
      "quiz.result.xpReplayBody": "You have already completed this theme. Your best result is saved.",
      "quiz.result.total": "Total: {xp} XP · Level {level}",
      "quiz.result.questsTitle": "Quests completed",
      "quiz.result.questXp": "+{xp} XP from quests",
      "quiz.result.achievementsTitle": "New achievements",
      "quiz.result.noAchievements": "No new achievements this time – the next one is within reach.",
      "quiz.result.retry": "Try again",
      "quiz.result.changeTheme": "Choose another theme",
      "quiz.result.puzzleLab": "Puzzle Lab",
      "quiz.result.explanations": "Answers and explanations",
      "quiz.result.best": "Best result: {best} of 5",
      "quiz.result.newBest": "New personal best!",
      "quiz.result.correctAnswer": "Correct answer",
      "quiz.result.yourAnswer": "Your answer",
      "quiz.result.saved": "The result is saved on this device.",
      "quiz.result.topicMixed": "mixed quiz",
      "puzzles.eyebrow": "Puzzle Lab",
      "puzzles.title": "Solve challenges from every theme!",
      "puzzles.lead": "Five small, educational challenges. Choose a theme and give it a go.",
      "puzzles.categories": "Choose a theme",
      "puzzles.progressTitle": "Progress",
      "puzzles.progress": "{solved} of 5 solved",
      "puzzles.progressAria": "Puzzle progress: {solved} of 5 solved",
      "puzzles.allSolved": "All theme puzzles are solved!",
      "puzzles.tipsEyebrow": "Tips",
      "puzzles.tipsTitle": "Need a hand?",
      "puzzles.tipsText": "Get a hint from Glint. It costs 10 XP.",
      "puzzles.hintButton": "Use a hint (–10 XP)",
      "puzzles.hintConfirm": "Confirm hint (–10 XP)",
      "puzzles.hintCancel": "Cancel",
      "puzzles.hintUsed": "Hint used",
      "puzzles.hintNotEnough": "You need at least 10 XP to buy a hint.",
      "puzzles.hintLabel": "Hint from Glint",
      "puzzles.rewardTitle": "Reward",
      "puzzles.rewardText": "{xp} XP the first time you solve the challenge.",
      "puzzles.solved": "Solved",
      "puzzles.check": "Check answer",
      "puzzles.instructions": "How to play",
      "puzzles.wrongTitle": "Not quite right",
      "puzzles.wrongText": "Mistakes do not count against you. Check the hint and try again.",
      "puzzles.correctTitle": "Correct!",
      "puzzles.correctText": "You have solved the challenge.",
      "puzzles.alreadySolved": "Already solved – no new XP.",
      "puzzles.earned": "+{xp} XP",
      "puzzles.next": "Next theme",
      "puzzles.retry": "Try again",
      "puzzles.sequenceEmpty": "Empty slot",
      "puzzles.sequenceSlot": "Slot {n}",
      "puzzles.sequenceRemoveAria": "Remove {item} from slot {n}",
      "puzzles.poolLabel": "Blocks",
      "puzzles.selectObject": "Select an object, then a cell.",
      "puzzles.selectedObject": "Selected: {object}",
      "puzzles.cellEmpty": "Cell {n}, empty",
      "puzzles.cellFilled": "Cell {n}, {object}",
      "puzzles.placeInCell": "Place {object} in cell {n}",
      "puzzles.removeFromCell": "Remove {object} from cell {n}",
      "puzzles.gridAria": "3 by 3 grid seen from above",
      "puzzles.you": "You",
      "puzzles.correctPlacement": "The placement is correct.",
      "puzzles.attemptHint": "All objects must be placed before you can check.",
      "puzzles.timer": "Time",
      "puzzles.noAnswer": "Choose an answer first.",
      "puzzles.answerChosen": "Answer selected",
      "puzzles.notSolved": "Not solved",
      "puzzles.readyToCheck": "Ready to check your answer.",
      "puzzles.promptTask": "Task",
      "puzzles.solvedAllNote": "You can try again, but XP is only awarded once.",
      "puzzles.chooseAnother": "Choose another theme",
      "puzzles.backRow": "Back",
      "puzzles.middleRow": "Middle",
      "puzzles.frontRow": "Front",
      "puzzles.left": "Left",
      "puzzles.center": "Centre",
      "puzzles.right": "Right",
      "puzzles.instructionsAria": "Puzzle instructions",
      "ai.eyebrow": "AI Guide",
      "ai.title": "Glint",
      "ai.subtitle": "Your AI guide at HamarTech",
      "ai.role1": "Event assistant",
      "ai.role2": "Friendly guide",
      "ai.role3": "Game host",
      "ai.suggested": "Suggested questions",
      "ai.suggested.q1": "What will I learn on Monday?",
      "ai.suggested.q2": "Explain HTML and CSS",
      "ai.suggested.q3": "Give me a quest!",
      "ai.suggested.q4": "What makes a good prompt?",
      "ai.chatAria": "Conversation with Glint",
      "ai.inputPlaceholder": "Write a message to Glint ...",
      "ai.send": "Send message",
      "ai.clear": "Clear conversation",
      "ai.clearConfirm": "Clear the conversation?",
      "ai.clearConfirmBody": "All messages in this conversation will disappear. Your progress is kept.",
      "ai.newChat": "New conversation",
      "ai.you": "You",
      "ai.guide": "Guide",
      "ai.typing": "Glint is typing",
      "ai.error": "Glint is taking a short pause. Please try again in a moment.",
      "ai.phpRequired": "Glint is taking a short pause. Please try again in a moment.",
      "ai.missingKey": "Glint is taking a short pause. Please try again in a moment.",
      "ai.invalidKey": "Glint is taking a short pause. Please try again in a moment.",
      "ai.permission": "Glint is taking a short pause. Please try again in a moment.",
      "ai.modelUnavailable": "Glint is taking a short pause. Please try again in a moment.",
      "ai.quota": "Glint is taking a short pause. Please try again in a moment.",
      "ai.rateLimit": "Glint is taking a short pause. Please try again in a moment.",
      "ai.network": "Glint is taking a short pause. Please try again in a moment.",
      "ai.providerBusy": "Glint is taking a short pause. Please try again in a moment.",
      "ai.csrf": "Glint is taking a short pause. Please try again in a moment.",
      "ai.genericFailure": "Glint is taking a short pause. Please try again in a moment.",
      "ai.messageTooLong": "The message is too long. Maximum {max} characters.",
      "ai.charCount": "{count}/{max}",
      "ai.emptyChat": "Choose a question or write your own message to begin.",
      "ai.actionQuiz": "Take quiz",
      "ai.actionPuzzle": "Open Puzzle Lab",
      "ai.chatLabel": "Chat with Glint",
      "ai.quickLinks": "Suggested actions",
      "ai.privacyNote": "Messages are sent to OpenAI to generate replies. Do not share your full name, password or other private information.",
      "quests.eyebrow": "Digital quest · {done} of {total} completed",
      "quests.title": "Digital quest",
      "quests.lead": "Complete thematic quests, earn XP and unlock achievements. Everything you do across the site counts here.",
      "quests.note": "Quests complete automatically when you actually perform the action. You cannot click your way to the reward.",
      "quests.reward": "+{xp} XP",
      "quests.statusNotStarted": "Not started",
      "quests.statusInProgress": "In progress",
      "quests.statusCompleted": "Completed",
      "quests.progressEyebrow": "Progress",
      "quests.progressCount": "{done} of {total}",
      "quests.progressDetail": "{done} completed · {xp} of {totalXp} XP from quests",
      "quests.themesTitle": "Themes explored: {done} of 5",
      "quests.themesNote": "Open a day under Activities to explore the theme.",
      "quests.nextAchievement": "Next achievement",
      "quests.nextAchievementProgress": "Complete {need} quests. You have completed {done}.",
      "quests.achievementDone": "All achievements are unlocked!",
      "quests.go": "Go to",
      "quests.questLabel": "Quest {n}",
      "quests.questDoneAria": "{title} is completed",
      "quests.listAria": "Digital quests",
      "quests.progressAria": "Quest progress: {done} of {total}",
      "quests.exploreTheme": "Open {day}",
      "quests.locked": "Locked",
      "quests.xpFromQuests": "XP from quests",
      "quests.allComplete": "All complete!",
      "profile.pageTitle": "My page",
      "profile.pageEyebrow": "Profile",
      "profile.heroEyebrow": "Your progress",
      "profile.guestBadge": "Guest mode",
      "profile.guestNote": "Your progress is saved in this browser.",
      "profile.editName": "Edit nickname",
      "profile.nameLabel": "Nickname",
      "profile.namePlaceholder": "Enter a nickname",
      "profile.saveName": "Save",
      "profile.cancelName": "Cancel",
      "profile.nameSaved": "Your nickname has been saved.",
      "profile.accountEyebrow": "Account",
      "profile.accountTitle": "Save your progress",
      "profile.accountLead": "Log in or create an account to save XP and sign-ups.",
      "profile.accountChip": "Free · no email",
      "profile.accountBadge": "Account",
      "profile.accountGuest": "Guest",
      "profile.accountOnline": "Signed in",
      "profile.accountLoggedInTitle": "Your account",
      "profile.accountSavedNote": "Your progress is saved to your account.",
      "profile.login": "Log in",
      "profile.register": "New account",
      "profile.username": "Username",
      "profile.password": "Password",
      "profile.usernameHint": "3–20 characters: a–z, 0–9, _",
      "profile.passwordHint": "At least 10 characters (max. 72 bytes)",
      "profile.loginButton": "Log in",
      "profile.registerButton": "Create account",
      "profile.accountBusy": "Please wait ...",
      "profile.logout": "Log out",
      "profile.accountCreated": "Account created. You are signed in.",
      "profile.accountLoggedInToast": "Welcome back, {name}!",
      "profile.accountLoggedOut": "You are signed out.",
      "profile.accountExists": "That username is already taken.",
      "profile.accountWrong": "Wrong username or password.",
      "profile.accountInvalid": "Use 3–20 letters, numbers or _ for your nickname. The password needs at least 10 characters and at most 72 bytes. Non-ASCII letters use more than one byte.",
      "profile.accountNetwork": "Can't reach storage. Try again in a moment.",
      "profile.accountSyncError": "Could not save to the account. Your progress is safe in this browser.",
      "profile.accountPhpNote": "Login requires the PHP server.",
      "profile.levelPill": "Level {level} · {title}",
      "profile.xpProgress": "{xp} / {next} XP",
      "profile.toNextLevel": "{xp} XP to level {level}",
      "profile.maxLevel": "Top level",
      "profile.statistics": "Statistics",
      "profile.quizzesTaken": "Quizzes completed",
      "profile.puzzlesSolved": "Puzzles solved",
      "profile.questsCompleted": "Quests completed",
      "profile.xpTotal": "Total XP",
      "profile.themesExplored": "Themes explored",
      "profile.themesValue": "{done} of 5",
      "profile.achievements": "Achievements",
      "profile.achievementsCount": "{unlocked} of {total} unlocked",
      "profile.locked": "Locked",
      "profile.unlocked": "Unlocked",
      "profile.achievementUnlockedAria": "{title} is unlocked",
      "profile.achievementLockedAria": "{title} is locked",
      "profile.themesTitle": "Themes in the programme",
      "profile.notStarted": "Not started",
      "profile.quizScore": "Quiz {best}/5",
      "profile.explored": "Explored",
      "profile.recentTitle": "Recently completed quests",
      "profile.noRecent": "No quests completed yet.",
      "profile.reset": "Reset progress",
      "profile.resetTitle": "Reset all progress?",
      "profile.resetBody": "XP, quizzes, puzzles and quests will be deleted. Your nickname is kept.",
      "profile.resetConfirm": "Yes, reset",
      "profile.resetCancel": "Keep my progress",
      "profile.avatarAria": "Profile avatar: a star",
      "profile.achievementsHint": "Achievements unlock automatically when you complete the requirements.",
      "profile.viewQuests": "See the quests",
      "profile.edit": "Edit",
      "profile.statAria": "{label}: {value}",
      "notFound.eyebrow": "HamarTech · 404",
      "notFound.title": "Oops, we could not find this page",
      "notFound.lead": "The link may be outdated, or the page may have moved. Head back to the playground.",
      "notFound.home": "Back home",
      "notFound.explore": "Explore the map",
      "toast.questComplete": "Quest complete!",
      "toast.achievement": "New achievement!",
      "toast.xp": "+{xp} XP",
      "toast.close": "Close notification",
      "toast.quizSaved": "The quiz result is saved.",
      "toast.hintBought": "Hint bought for 10 XP.",
      "toast.profileReset": "Progress reset.",
      "toast.landed": "Quest complete!"
    }
  },
  "days": {
    "web": {
      "key": "web",
      "day": {
        "no": "Mandag",
        "en": "Monday"
      },
      "shortDay": {
        "no": "Man",
        "en": "Mon"
      },
      "title": {
        "no": "Webutvikling & IT",
        "en": "Web Development & IT"
      },
      "summary": {
        "no": "Lær hvordan nettsteder og webapplikasjoner blir laget.",
        "en": "Learn how websites and web applications are created."
      },
      "learn": [
        {
          "no": "Grunnleggende HTML",
          "en": "HTML basics"
        },
        {
          "no": "CSS og stiling av nettsider",
          "en": "CSS and website styling"
        },
        {
          "no": "JavaScript",
          "en": "JavaScript"
        },
        {
          "no": "Hvordan en nettside er bygget opp",
          "en": "How a web page is structured"
        },
        {
          "no": "Grunnleggende webapplikasjoner",
          "en": "Web application basics"
        }
      ],
      "attempt": [
        {
          "no": "Bygge en enkel HTML-struktur",
          "en": "Build a simple HTML structure"
        },
        {
          "no": "Endre stilen til elementer",
          "en": "Change the style of elements"
        },
        {
          "no": "Prøve interaktivitet med JavaScript",
          "en": "Try interactivity with JavaScript"
        }
      ],
      "placeIds": ["hamar-sentrum"]
    },
    "ai": {
      "key": "ai",
      "day": {
        "no": "Tirsdag",
        "en": "Tuesday"
      },
      "shortDay": {
        "no": "Tir",
        "en": "Tue"
      },
      "title": {
        "no": "Kunstig intelligens (KI)",
        "en": "Artificial Intelligence (AI)"
      },
      "summary": {
        "no": "Utforsk kunstig intelligens og lær hvordan du bruker KI.",
        "en": "Explore artificial intelligence and learn how to use AI."
      },
      "learn": [
        {
          "no": "Hva kunstig intelligens er",
          "en": "What artificial intelligence is"
        },
        {
          "no": "Hvordan KI-verktøy fungerer",
          "en": "How AI tools work"
        },
        {
          "no": "Hva en prompt er",
          "en": "What a prompt is"
        },
        {
          "no": "Hvordan lage gode forespørsler",
          "en": "How to write good requests"
        },
        {
          "no": "Begrensninger og feil i KI-svar",
          "en": "Limitations and mistakes in AI answers"
        }
      ],
      "attempt": [
        {
          "no": "Sammenligne ulike prompter",
          "en": "Compare different prompts"
        },
        {
          "no": "Finne den beste forespørselen for en oppgave",
          "en": "Find the best request for a task"
        },
        {
          "no": "Kontrollere et svar fra KI",
          "en": "Fact-check an AI answer"
        }
      ],
      "placeIds": ["katedralskole"]
    },
    "gaming": {
      "key": "gaming",
      "day": {
        "no": "Onsdag",
        "en": "Wednesday"
      },
      "shortDay": {
        "no": "Ons",
        "en": "Wed"
      },
      "title": {
        "no": "Spill & spillutvikling",
        "en": "Gaming & Game Development"
      },
      "summary": {
        "no": "Oppdag hvordan spill blir designet og utviklet.",
        "en": "Discover how games are designed and developed."
      },
      "learn": [
        {
          "no": "Game design",
          "en": "Game design"
        },
        {
          "no": "Spilllogikk",
          "en": "Game logic"
        },
        {
          "no": "Spillmekanikker",
          "en": "Game mechanics"
        },
        {
          "no": "Å lage spillnivåer",
          "en": "Creating game levels"
        },
        {
          "no": "Grunnleggende spillutvikling",
          "en": "Game development basics"
        }
      ],
      "attempt": [
        {
          "no": "Løse en oppgave om spilllogikk",
          "en": "Solve a game logic challenge"
        },
        {
          "no": "Lage en riktig rekkefølge av spillhendelser",
          "en": "Order a sequence of game events"
        },
        {
          "no": "Forstå enkle spillmekanikker",
          "en": "Understand simple game mechanics"
        }
      ],
      "placeIds": ["hamar-sentrum"]
    },
    "vr": {
      "key": "vr",
      "day": {
        "no": "Torsdag",
        "en": "Thursday"
      },
      "shortDay": {
        "no": "Tor",
        "en": "Thu"
      },
      "title": {
        "no": "VR & XR",
        "en": "VR & XR"
      },
      "summary": {
        "no": "Utforsk virtuell virkelighet og interaktive 3D-verdener.",
        "en": "Discover virtual reality and interactive 3D worlds."
      },
      "learn": [
        {
          "no": "Hva VR og XR er",
          "en": "What VR and XR are"
        },
        {
          "no": "Hvordan virtuelle rom blir laget",
          "en": "How virtual spaces are created"
        },
        {
          "no": "Grunnleggende 3D",
          "en": "3D basics"
        },
        {
          "no": "Samspill med objekter",
          "en": "Interacting with objects"
        },
        {
          "no": "Bruksområder for VR",
          "en": "Where VR can be used"
        }
      ],
      "attempt": [
        {
          "no": "Romlige oppgaver",
          "en": "Spatial challenges"
        },
        {
          "no": "Arbeid med 3D-objekter",
          "en": "Working with 3D objects"
        },
        {
          "no": "Interaktive oppgaver i et virtuelt rom",
          "en": "Interactive tasks in a virtual space"
        }
      ],
      "placeIds": ["hamar-sentrum"]
    },
    "design": {
      "key": "design",
      "day": {
        "no": "Fredag",
        "en": "Friday"
      },
      "shortDay": {
        "no": "Fre",
        "en": "Fri"
      },
      "title": {
        "no": "Digital kreativitet & design",
        "en": "Digital Creativity & Design"
      },
      "summary": {
        "no": "Utforsk digital design og kreativ teknologi.",
        "en": "Explore digital design and creative technology."
      },
      "learn": [
        {
          "no": "Grunnleggende Figma",
          "en": "Figma basics"
        },
        {
          "no": "Å lage grensesnitt",
          "en": "Designing interfaces"
        },
        {
          "no": "Farger og typografi",
          "en": "Colours and typography"
        },
        {
          "no": "Komposisjon",
          "en": "Composition"
        },
        {
          "no": "Digital grafikk",
          "en": "Digital graphics"
        },
        {
          "no": "Å lage digitalt innhold",
          "en": "Creating digital content"
        }
      ],
      "attempt": [
        {
          "no": "Sette sammen en komposisjon",
          "en": "Build a composition"
        },
        {
          "no": "Plassere elementer i et grensesnitt",
          "en": "Arrange interface elements"
        },
        {
          "no": "Velge passende farger og skrifttyper",
          "en": "Choose suitable colours and fonts"
        }
      ],
      "placeIds": ["hamar-sentrum"]
    }
  },
  "themeKeys": [
    "web",
    "ai",
    "gaming",
    "vr",
    "design"
  ],
  "quizTracks": [
    {
      "key": "web",
      "theme": "web",
      "title": {
        "no": "Webutvikling & IT",
        "en": "Web Development & IT"
      },
      "shortTitle": {
        "no": "Webutvikling",
        "en": "Web Development"
      },
      "example": {
        "no": "Eksempel: Hva er HTML?",
        "en": "Example: What is HTML?"
      }
    },
    {
      "key": "ai",
      "theme": "ai",
      "title": {
        "no": "Kunstig intelligens (KI)",
        "en": "Artificial Intelligence (AI)"
      },
      "shortTitle": {
        "no": "Kunstig intelligens",
        "en": "Artificial Intelligence"
      },
      "example": {
        "no": "Eksempel: Hva er en prompt?",
        "en": "Example: What is a prompt?"
      }
    },
    {
      "key": "gaming",
      "theme": "gaming",
      "title": {
        "no": "Spill & spillutvikling",
        "en": "Gaming & Game Development"
      },
      "shortTitle": {
        "no": "Spill",
        "en": "Gaming"
      },
      "example": {
        "no": "Eksempel: Hva er en spillmekanikk?",
        "en": "Example: What is a game mechanic?"
      }
    },
    {
      "key": "vr",
      "theme": "vr",
      "title": {
        "no": "VR & XR",
        "en": "VR & XR"
      },
      "shortTitle": {
        "no": "VR & XR",
        "en": "VR & XR"
      },
      "example": {
        "no": "Eksempel: Hva er forskjellen på VR og en vanlig skjerm?",
        "en": "Example: What is the difference between VR and a normal screen?"
      }
    },
    {
      "key": "design",
      "theme": "design",
      "title": {
        "no": "Digital kreativitet & design",
        "en": "Digital Creativity & Design"
      },
      "shortTitle": {
        "no": "Design",
        "en": "Design"
      },
      "example": {
        "no": "Eksempel: Hva brukes Figma til?",
        "en": "Example: What is Figma used for?"
      }
    },
    {
      "key": "mixed",
      "theme": null,
      "title": {
        "no": "Blandet quiz",
        "en": "Mixed quiz"
      },
      "shortTitle": {
        "no": "Blandet",
        "en": "Mixed"
      },
      "example": {
        "no": "Eksempel: Spørsmål fra alle fem temaene.",
        "en": "Example: Questions from all five themes."
      }
    }
  ],
  "quizQuestions": [
    {
      "id": "web-html",
      "theme": "web",
      "question": {
        "no": "Hva brukes HTML til?",
        "en": "What is HTML used for?"
      },
      "options": [
        {
          "no": "Struktur og innhold på en nettside",
          "en": "Structure and content on a web page"
        },
        {
          "no": "Farger og layout",
          "en": "Colours and layout"
        },
        {
          "no": "Lagring av data i en database",
          "en": "Storing data in a database"
        },
        {
          "no": "Spilllogikk",
          "en": "Game logic"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "HTML markerer struktur og innhold, som overskrifter, tekst, bilder og lenker.",
        "en": "HTML marks up structure and content such as headings, text, images and links."
      }
    },
    {
      "id": "web-css",
      "theme": "web",
      "question": {
        "no": "Hva brukes CSS til på en nettside?",
        "en": "What is CSS used for on a web page?"
      },
      "options": [
        {
          "no": "Å lagre bilder",
          "en": "Storing images"
        },
        {
          "no": "Å styre farger, fonter og layout",
          "en": "Controlling colours, fonts and layout"
        },
        {
          "no": "Å sende e-post",
          "en": "Sending email"
        },
        {
          "no": "Å komprimere filer",
          "en": "Compressing files"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "CSS styrer hvordan nettsiden ser ut – blant annet farger, skrifttyper, avstand og plassering.",
        "en": "CSS controls how the web page looks – including colours, fonts, spacing and placement."
      }
    },
    {
      "id": "web-javascript",
      "theme": "web",
      "question": {
        "no": "Hva gjør JavaScript?",
        "en": "What does JavaScript do?"
      },
      "options": [
        {
          "no": "Bestemmer fargene i menyen",
          "en": "Sets the colours in the menu"
        },
        {
          "no": "Lagrer alle filene på serveren",
          "en": "Stores all files on the server"
        },
        {
          "no": "Gjør nettsiden interaktiv",
          "en": "Makes the web page interactive"
        },
        {
          "no": "Lager HTML-tagger automatisk",
          "en": "Creates HTML tags automatically"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "JavaScript gjør at nettsiden kan reagere på klikk, skrive innhold og oppdatere seg uten å lastes på nytt.",
        "en": "JavaScript lets a page respond to clicks, update content and change without reloading."
      }
    },
    {
      "id": "web-tags",
      "theme": "web",
      "question": {
        "no": "Hva er en HTML-tag?",
        "en": "What is an HTML tag?"
      },
      "options": [
        {
          "no": "En kommando i CSS",
          "en": "A command in CSS"
        },
        {
          "no": "Et bildeformat",
          "en": "An image format"
        },
        {
          "no": "En nettleser",
          "en": "A web browser"
        },
        {
          "no": "Et kodeelement som markerer innhold",
          "en": "A code element that marks up content"
        }
      ],
      "correct": 3,
      "explanation": {
        "no": "En HTML-tag forteller nettleseren hva slags innhold det er, for eksempel en overskrift eller et avsnitt.",
        "en": "An HTML tag tells the browser what kind of content it is, such as a heading or a paragraph."
      }
    },
    {
      "id": "web-responsive",
      "theme": "web",
      "question": {
        "no": "Hva betyr responsivt design?",
        "en": "What does responsive design mean?"
      },
      "options": [
        {
          "no": "At nettsiden tilpasser seg ulike skjermstørrelser",
          "en": "The page adapts to different screen sizes"
        },
        {
          "no": "At nettsiden svarer på e-post",
          "en": "The page replies to email"
        },
        {
          "no": "At nettsiden har mange animasjoner",
          "en": "The page has lots of animations"
        },
        {
          "no": "At nettsiden bare virker på mobil",
          "en": "The page only works on mobile"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "Responsivt design gjør at layouten fungerer både på mobil, nettbrett og store skjermer.",
        "en": "Responsive design makes the layout work on phones, tablets and large screens."
      }
    },
    {
      "id": "ai-what",
      "theme": "ai",
      "question": {
        "no": "Hva er kunstig intelligens?",
        "en": "What is artificial intelligence?"
      },
      "options": [
        {
          "no": "Systemer som kan utføre oppgaver som vanligvis krever menneskelig intelligens",
          "en": "Systems that can perform tasks that usually require human intelligence"
        },
        {
          "no": "En nettleser",
          "en": "A web browser"
        },
        {
          "no": "En datamaskin som aldri gjør feil",
          "en": "A computer that never makes mistakes"
        },
        {
          "no": "Et passord",
          "en": "A password"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "KI er en samlebetegnelse for systemer som kan lære av data eller løse oppgaver som språk, bilder og mønstre.",
        "en": "AI is an umbrella term for systems that can learn from data or solve tasks involving language, images and patterns."
      }
    },
    {
      "id": "ai-prompt",
      "theme": "ai",
      "question": {
        "no": "Hva er en prompt?",
        "en": "What is a prompt?"
      },
      "options": [
        {
          "no": "En AI-modell",
          "en": "An AI model"
        },
        {
          "no": "En feilmelding",
          "en": "An error message"
        },
        {
          "no": "Instruksjonen eller spørsmålet du gir til KI",
          "en": "The instruction or question you give to AI"
        },
        {
          "no": "Et passord",
          "en": "A password"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "Prompten er det du skriver til KI-verktøyet. Tydelige mål, kontekst og detaljer gir ofte bedre svar.",
        "en": "The prompt is what you write to the AI tool. Clear goals, context and details often produce better answers."
      }
    },
    {
      "id": "ai-check",
      "theme": "ai",
      "question": {
        "no": "Kan KI alltid gi riktige svar?",
        "en": "Can AI always give correct answers?"
      },
      "options": [
        {
          "no": "Ja, alltid",
          "en": "Yes, always"
        },
        {
          "no": "Nei, KI kan ta feil og må sjekkes",
          "en": "No, AI can be wrong and needs checking"
        },
        {
          "no": "Bare når den bruker internett",
          "en": "Only when it uses the internet"
        },
        {
          "no": "Bare når den svarer på norsk",
          "en": "Only when it answers in Norwegian"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "KI kan formulere seg overbevisende selv når noe er feil. Derfor bør du alltid kontrollere viktige fakta.",
        "en": "AI can sound convincing even when something is wrong. Always verify important facts."
      }
    },
    {
      "id": "ai-why-check",
      "theme": "ai",
      "question": {
        "no": "Hvorfor bør du kontrollere et KI-svar?",
        "en": "Why should you check an AI answer?"
      },
      "options": [
        {
          "no": "Fordi KI alltid svarer på engelsk",
          "en": "Because AI always answers in English"
        },
        {
          "no": "Fordi KI kan finne på informasjon",
          "en": "Because AI can make up information"
        },
        {
          "no": "Fordi KI ikke kan lese tekst",
          "en": "Because AI cannot read text"
        },
        {
          "no": "Fordi KI alltid er for langt",
          "en": "Because AI answers are always too long"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "Når KI mangler kunnskap, kan den fylle hullene med tekst som virker riktig. Kontroller kilder og tall.",
        "en": "When AI lacks knowledge, it may fill the gaps with text that sounds right. Check sources and numbers."
      }
    },
    {
      "id": "ai-good-prompt",
      "theme": "ai",
      "question": {
        "no": "Hva kjennetegner en god prompt?",
        "en": "What characterises a good prompt?"
      },
      "options": [
        {
          "no": "Forklar alt",
          "en": "Explain everything"
        },
        {
          "no": "Hamar?",
          "en": "Hamar?"
        },
        {
          "no": "Lag en plan for en skolepresentasjon om Hamar for 10. trinn, med tre deler og varighet på 8 minutter",
          "en": "Make a plan for a school presentation about Hamar for year 10, with three parts and a length of 8 minutes"
        },
        {
          "no": "Bruk mange emojier",
          "en": "Use lots of emojis"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "Den siste gir kontekst, tydelig mål, målgruppe og format. Det gjør det lettere for KI å gi et nyttig svar.",
        "en": "The last one gives context, a clear goal, an audience and a format. That helps AI produce a useful answer."
      }
    },
    {
      "id": "gaming-design",
      "theme": "gaming",
      "question": {
        "no": "Hva betyr game design?",
        "en": "What does game design mean?"
      },
      "options": [
        {
          "no": "Å kjøpe et ferdig spill",
          "en": "Buying a finished game"
        },
        {
          "no": "Å planlegge hvordan et spill skal fungere og oppleves",
          "en": "Planning how a game should work and feel to play"
        },
        {
          "no": "Å bygge en datamaskin",
          "en": "Building a computer"
        },
        {
          "no": "Å skrive spillmusikk",
          "en": "Writing game music"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "Game design handler om regler, følelser, progresjon og de valgene spilleren skal kunne ta.",
        "en": "Game design is about rules, emotions, progression and the choices available to the player."
      }
    },
    {
      "id": "gaming-mechanic",
      "theme": "gaming",
      "question": {
        "no": "Hva er en spillmekanikk?",
        "en": "What is a game mechanic?"
      },
      "options": [
        {
          "no": "En regel eller handling som styrer hvordan spillet fungerer",
          "en": "A rule or action that governs how the game works"
        },
        {
          "no": "En spillkonsoll",
          "en": "A game console"
        },
        {
          "no": "Et spillcover",
          "en": "A game cover"
        },
        {
          "no": "En nettbutikk",
          "en": "An online store"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "Mekanikker er byggeklossene i spillet, for eksempel hopping, samarbeid, kollisjon eller poengsystem.",
        "en": "Mechanics are the building blocks of a game, such as jumping, co-operation, collision or scoring."
      }
    },
    {
      "id": "gaming-loop",
      "theme": "gaming",
      "question": {
        "no": "Hva er en game loop?",
        "en": "What is a game loop?"
      },
      "options": [
        {
          "no": "En meny for å velge spill",
          "en": "A menu for choosing a game"
        },
        {
          "no": "En musikkliste",
          "en": "A music playlist"
        },
        {
          "no": "Gjentakelsen av input, oppdatering og visning",
          "en": "The repetition of input, update and display"
        },
        {
          "no": "Å slå av spillet",
          "en": "Turning the game off"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "En game loop sjekker input, oppdaterer spillets tilstand og tegner det nye bildet. Dette skjer mange ganger i sekundet.",
        "en": "A game loop checks input, updates the game state and redraws the screen. This happens many times per second."
      }
    },
    {
      "id": "gaming-levels",
      "theme": "gaming",
      "question": {
        "no": "Hva brukes levler til i spill?",
        "en": "What are levels used for in games?"
      },
      "options": [
        {
          "no": "Å dele spillet i utfordringer med progresjon",
          "en": "Dividing the game into challenges and progression"
        },
        {
          "no": "Å lagre profilbilder",
          "en": "Saving profile pictures"
        },
        {
          "no": "Å laste ned oppdateringer",
          "en": "Downloading updates"
        },
        {
          "no": "Å endre språket",
          "en": "Changing the language"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "Levler gir spilleren nye utfordringer, læring og en følelse av å komme videre.",
        "en": "Levels give the player new challenges, learning and a sense of progress."
      }
    },
    {
      "id": "gaming-collision",
      "theme": "gaming",
      "question": {
        "no": "Hva betyr kollisjonsdeteksjon?",
        "en": "What does collision detection mean?"
      },
      "options": [
        {
          "no": "Å telle antall spillere",
          "en": "Counting the number of players"
        },
        {
          "no": "Å oppdage når to objekter treffer hverandre",
          "en": "Detecting when two objects hit each other"
        },
        {
          "no": "Å designe et spillcover",
          "en": "Designing a game cover"
        },
        {
          "no": "Å velge musikk",
          "en": "Choosing music"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "Kollisjonsdeteksjon brukes når for eksempel figuren din treffer en vegg, en mynt eller en fiende.",
        "en": "Collision detection is used when your character hits a wall, a coin or an enemy."
      }
    },
    {
      "id": "vr-meaning",
      "theme": "vr",
      "question": {
        "no": "Hva står VR for?",
        "en": "What does VR stand for?"
      },
      "options": [
        {
          "no": "Virtual Reality",
          "en": "Virtual Reality"
        },
        {
          "no": "Visual Reader",
          "en": "Visual Reader"
        },
        {
          "no": "Very Real",
          "en": "Very Real"
        },
        {
          "no": "Vector Room",
          "en": "Vector Room"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "VR betyr Virtual Reality – en datagenerert virkelighet du kan oppleve gjennom et headset.",
        "en": "VR means Virtual Reality – a computer-generated reality you can experience through a headset."
      }
    },
    {
      "id": "vr-environment",
      "theme": "vr",
      "question": {
        "no": "Hva er et virtuelt miljø?",
        "en": "What is a virtual environment?"
      },
      "options": [
        {
          "no": "Et fysisk kjøpesenter",
          "en": "A physical shopping centre"
        },
        {
          "no": "En nettside",
          "en": "A website"
        },
        {
          "no": "Et digitalt rom du kan oppleve og bevege deg i",
          "en": "A digital space you can experience and move around in"
        },
        {
          "no": "En TV-skjerm",
          "en": "A TV screen"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "Et virtuelt miljø er en digital verden som kan inneholde bygninger, objekter, lys og interaksjon.",
        "en": "A virtual environment is a digital world that can contain buildings, objects, light and interaction."
      }
    },
    {
      "id": "vr-3d",
      "theme": "vr",
      "question": {
        "no": "Hva betyr 3D?",
        "en": "What does 3D mean?"
      },
      "options": [
        {
          "no": "Tre farger",
          "en": "Three colours"
        },
        {
          "no": "Bredde, høyde og dybde",
          "en": "Width, height and depth"
        },
        {
          "no": "Tre centimeter",
          "en": "Three centimetres"
        },
        {
          "no": "Tre bilder",
          "en": "Three images"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "3D betyr at noe har tre dimensjoner: bredde, høyde og dybde. Det gjør at objekter kan oppleves romlige.",
        "en": "3D means something has three dimensions: width, height and depth. This makes objects feel spatial."
      }
    },
    {
      "id": "vr-vs-screen",
      "theme": "vr",
      "question": {
        "no": "Hva er forskjellen på VR og en vanlig skjerm?",
        "en": "What is the difference between VR and a normal screen?"
      },
      "options": [
        {
          "no": "VR er alltid svart-hvitt",
          "en": "VR is always black and white"
        },
        {
          "no": "En vanlig skjerm er alltid raskere",
          "en": "A normal screen is always faster"
        },
        {
          "no": "VR omslutter synet og gir en følelse av å være i verden",
          "en": "VR surrounds your vision and gives a feeling of being in the world"
        },
        {
          "no": "VR brukes bare til film",
          "en": "VR is only used for movies"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "Med VR følger bildet hodets bevegelser, og synsinntrykket fyller hele synsfeltet. Det gir en annen opplevelse enn en flat skjerm.",
        "en": "In VR the image follows your head movements and fills your field of view. That feels different from a flat screen."
      }
    },
    {
      "id": "vr-uses",
      "theme": "vr",
      "question": {
        "no": "Hvor kan VR brukes?",
        "en": "Where can VR be used?"
      },
      "options": [
        {
          "no": "Bare i spillbutikker",
          "en": "Only in game shops"
        },
        {
          "no": "Bare på kontoret",
          "en": "Only in offices"
        },
        {
          "no": "Bare til musikk",
          "en": "Only for music"
        },
        {
          "no": "I trening, undervisning, spill og utforskning",
          "en": "In training, education, games and exploration"
        }
      ],
      "correct": 3,
      "explanation": {
        "no": "VR brukes blant annet til opplæring, trening, spill, virtuell turisme og å utforske steder som er vanskelige å besøke.",
        "en": "VR is used for training, education, games, virtual tourism and exploring places that are hard to visit."
      }
    },
    {
      "id": "design-figma",
      "theme": "design",
      "question": {
        "no": "Hva brukes Figma til?",
        "en": "What is Figma used for?"
      },
      "options": [
        {
          "no": "Å redigere lyd",
          "en": "Editing audio"
        },
        {
          "no": "Å designe grensesnitt og digitale prototyper",
          "en": "Designing interfaces and digital prototypes"
        },
        {
          "no": "Å spille spill",
          "en": "Playing games"
        },
        {
          "no": "Å skrive kode uten design",
          "en": "Writing code without design"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "Figma er et designverktøy der du kan lage skisser, grensesnitt og klikkbare prototyper før noe bygges.",
        "en": "Figma is a design tool for creating mockups, interfaces and clickable prototypes before development."
      }
    },
    {
      "id": "design-ui",
      "theme": "design",
      "question": {
        "no": "Hva betyr UI?",
        "en": "What does UI mean?"
      },
      "options": [
        {
          "no": "Universal Internet",
          "en": "Universal Internet"
        },
        {
          "no": "User Interface – brukergrensesnitt",
          "en": "User Interface"
        },
        {
          "no": "User Image",
          "en": "User Image"
        },
        {
          "no": "Utility Input",
          "en": "Utility Input"
        }
      ],
      "correct": 1,
      "explanation": {
        "no": "UI står for User Interface. Det er delene brukeren ser og bruker: knapper, menyer, tekst og ikoner.",
        "en": "UI stands for User Interface. It is what the user sees and uses: buttons, menus, text and icons."
      }
    },
    {
      "id": "design-typography",
      "theme": "design",
      "question": {
        "no": "Hva er typografi?",
        "en": "What is typography?"
      },
      "options": [
        {
          "no": "Design og bruk av skrift",
          "en": "The design and use of type"
        },
        {
          "no": "Valg av bilder",
          "en": "Choosing images"
        },
        {
          "no": "Oppsett av lyd",
          "en": "Setting up audio"
        },
        {
          "no": "Lagring av filer",
          "en": "Saving files"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "Typografi handler om skrifttyper, størrelser, avstand og hvordan tekst leses best mulig.",
        "en": "Typography is about typefaces, sizes, spacing and making text as readable as possible."
      }
    },
    {
      "id": "design-contrast",
      "theme": "design",
      "question": {
        "no": "Hvorfor er kontrast viktig i design?",
        "en": "Why is contrast important in design?"
      },
      "options": [
        {
          "no": "Det gjør tekst lettere å lese",
          "en": "It makes text easier to read"
        },
        {
          "no": "Det gjør siden tyngre",
          "en": "It makes the page heavier"
        },
        {
          "no": "Det skjuler tekst",
          "en": "It hides text"
        },
        {
          "no": "Det fjerner farger",
          "en": "It removes colours"
        }
      ],
      "correct": 0,
      "explanation": {
        "no": "God kontrast mellom tekst og bakgrunn gjør innholdet lesbart for flere, også personer med nedsatt syn.",
        "en": "Good contrast between text and background makes content readable for more people, including those with low vision."
      }
    },
    {
      "id": "design-composition",
      "theme": "design",
      "question": {
        "no": "Hva betyr komposisjon i design?",
        "en": "What does composition mean in design?"
      },
      "options": [
        {
          "no": "Hvordan man komprimerer bilder",
          "en": "How to compress images"
        },
        {
          "no": "Hvordan man programmerer",
          "en": "How to program"
        },
        {
          "no": "Hvordan elementer er plassert og organisert sammen",
          "en": "How elements are placed and organised together"
        },
        {
          "no": "Hvordan man lager passord",
          "en": "How to create passwords"
        }
      ],
      "correct": 2,
      "explanation": {
        "no": "Komposisjon handler om balanse, hierarki og plassering. Det hjelper brukeren å se hva som er viktigst.",
        "en": "Composition is about balance, hierarchy and placement. It helps the user see what matters most."
      }
    }
  ],
  "puzzles": {
    "web": {
      "kind": "sequence",
      "theme": "web",
      "title": {
        "no": "HTML-struktur",
        "en": "HTML structure"
      },
      "subtitle": {
        "no": "Bygg en enkel nettside",
        "en": "Build a simple web page"
      },
      "instruction": {
        "no": "Trykk på kodeblokkene i riktig rekkefølge. Trykk på en plass for å ta brikken ut igjen. De to første stegene er låst for å hjelpe deg i gang.",
        "en": "Tap the code blocks in the correct order. Tap a slot to remove a block. The first two steps are locked to get you started."
      },
      "difficulty": "medium",
      "fixedCount": 2,
      "items": [
        {
          "id": "doctype",
          "label": {
            "no": "<!DOCTYPE html>",
            "en": "<!DOCTYPE html>"
          },
          "mono": true
        },
        {
          "id": "html",
          "label": {
            "no": "<html>",
            "en": "<html>"
          },
          "mono": true
        },
        {
          "id": "head",
          "label": {
            "no": "<head>",
            "en": "<head>"
          },
          "mono": true
        },
        {
          "id": "title",
          "label": {
            "no": "<title>HamarTech</title>",
            "en": "<title>HamarTech</title>"
          },
          "mono": true
        },
        {
          "id": "closeHead",
          "label": {
            "no": "</head>",
            "en": "</head>"
          },
          "mono": true
        },
        {
          "id": "body",
          "label": {
            "no": "<body>",
            "en": "<body>"
          },
          "mono": true
        },
        {
          "id": "h1",
          "label": {
            "no": "<h1>Hei, Hamar!</h1>",
            "en": "<h1>Hei, Hamar!</h1>"
          },
          "mono": true
        },
        {
          "id": "closeBody",
          "label": {
            "no": "</body>",
            "en": "</body>"
          },
          "mono": true
        },
        {
          "id": "closeHtml",
          "label": {
            "no": "</html>",
            "en": "</html>"
          },
          "mono": true
        }
      ],
      "correctOrder": [
        "doctype",
        "html",
        "head",
        "title",
        "closeHead",
        "body",
        "h1",
        "closeBody",
        "closeHtml"
      ],
      "explanation": {
        "no": "Nå har du bygget en gyldig HTML-struktur: DOCTYPE først, deretter html. Tittelen ligger i head, og alt det synlige innholdet ligger i body. Alle tagger lukkes i riktig rekkefølge.",
        "en": "You have built a valid HTML structure: DOCTYPE first, then html. The title sits in head, and all visible content sits in body. All tags close in the right order."
      },
      "hint": {
        "no": "HTML starter med <!DOCTYPE html> og <html>. Innholdet i <head> handler om siden – <title> og </head> kommer før det synlige innholdet i <body>.",
        "en": "HTML starts with <!DOCTYPE html> and <html>. The <head> is about the page itself – <title> and </head> come before visible content inside <body>."
      },
      "reward": 30
    },
    "ai": {
      "kind": "choice",
      "theme": "ai",
      "title": {
        "no": "KI-prompt",
        "en": "AI prompt"
      },
      "subtitle": {
        "no": "Velg den beste forespørselen",
        "en": "Choose the best request"
      },
      "instruction": {
        "no": "Les oppgaven og velg prompten som gir KI-en best forutsetninger for å svare nyttig.",
        "en": "Read the task and choose the prompt that gives the AI the best chance of a useful answer."
      },
      "promptTask": {
        "no": "Du skal bruke KI til å planlegge en skolepresentasjon om Hamar sin historie. Hvilken prompt er best?",
        "en": "You want to use AI to plan a school presentation about the history of Hamar. Which prompt is best?"
      },
      "difficulty": "easy",
      "options": [
        {
          "id": "vague",
          "label": {
            "no": "Lag en plan for en skolepresentasjon.",
            "en": "Make a plan for a school presentation."
          }
        },
        {
          "id": "context",
          "label": {
            "no": "Lag en plan for en skolepresentasjon om Hamar sin historie for 10. trinn. Del presentasjonen i innledning, tre hoveddeler og avslutning, og hold den under 8 minutter.",
            "en": "Make a plan for a school presentation about the history of Hamar for year 10. Divide it into an introduction, three main parts and a conclusion, and keep it under 8 minutes."
          }
        },
        {
          "id": "keywords",
          "label": {
            "no": "Hamar historie KI skole?",
            "en": "Hamar history AI school?"
          }
        },
        {
          "id": "everything",
          "label": {
            "no": "Skriv alt du vet om Hamar, uansett lengde. Ikke still spørsmål.",
            "en": "Write everything you know about Hamar, however long. Do not ask questions."
          }
        }
      ],
      "correctId": "context",
      "explanation": {
        "no": "Den beste prompten inneholder kontekst, et tydelig mål, en målgruppe og et format. Da vet KI-en hva svaret skal brukes til og hvor detaljert det bør være. De andre promptene mangler viktige detaljer – eller gir for løse rammer.",
        "en": "The best prompt includes context, a clear goal, an audience and a format. That tells the AI what the answer is for and how detailed it should be. The other prompts either lack important details or are far too open-ended."
      },
      "hint": {
        "no": "Se etter alternativet som sier hva presentasjonen skal handle om, hvem den er for, hvordan den skal deles opp og hvor lang den skal være.",
        "en": "Look for the option that states the topic, the audience, the structure and the length."
      },
      "reward": 30
    },
    "gaming": {
      "kind": "sequence",
      "theme": "gaming",
      "title": {
        "no": "Spillogikk",
        "en": "Game logic"
      },
      "subtitle": {
        "no": "Sett hendelsene i riktig rekkefølge",
        "en": "Put the events in the right order"
      },
      "instruction": {
        "no": "En spiller hopper i et plattformspill. Trykk på hendelsene i den rekkefølgen de skjer i en game loop. Trykk på en plass for å fjerne et steg.",
        "en": "A player jumps in a platform game. Tap the events in the order they happen in a game loop. Tap a slot to remove a step."
      },
      "difficulty": "medium",
      "fixedCount": 0,
      "items": [
        {
          "id": "input",
          "label": {
            "no": "Spilleren trykker på hopp",
            "en": "The player presses jump"
          }
        },
        {
          "id": "register",
          "label": {
            "no": "Spillet registrerer input",
            "en": "The game registers the input"
          }
        },
        {
          "id": "collision",
          "label": {
            "no": "Spillet sjekker kollisjon med plattformen",
            "en": "The game checks collision with the platform"
          }
        },
        {
          "id": "update",
          "label": {
            "no": "Posisjon og poeng oppdateres",
            "en": "Position and score are updated"
          }
        },
        {
          "id": "render",
          "label": {
            "no": "Skjermen viser den nye tilstanden",
            "en": "The screen shows the new state"
          }
        }
      ],
      "correctOrder": [
        "input",
        "register",
        "collision",
        "update",
        "render"
      ],
      "explanation": {
        "no": "Spilllogikken følger en game loop: ta imot input, oppdater spilltilstanden, sjekk regler som kollisjon og vis resultatet. Slik kan spilleren hoppe og lande riktig på skjermen.",
        "en": "Game logic follows a game loop: receive input, update the game state, check rules such as collision, and show the result. That is how the player can jump and land correctly on screen."
      },
      "hint": {
        "no": "Alt starter med at spilleren gjør noe. Deretter må spillet regne ut hva som skjer – og helt til slutt oppdatere det du ser på skjermen.",
        "en": "Everything starts with the player doing something. Then the game must work out what happens – and finally update what you see on screen."
      },
      "reward": 30
    },
    "vr": {
      "kind": "placement",
      "theme": "vr",
      "title": {
        "no": "3D-rommet",
        "en": "The 3D space"
      },
      "subtitle": {
        "no": "Plasser objektene riktig",
        "en": "Place the objects correctly"
      },
      "instruction": {
        "no": "Velg et objekt og trykk på en rute for å plassere det. Du ser rommet ovenfra, og pilen nederst viser hvor du står. Les retningene nøye.",
        "en": "Select an object and tap a cell to place it. You are looking at the room from above, and the arrow at the bottom shows where you are standing. Read the directions carefully."
      },
      "difficulty": "hard",
      "objects": [
        {
          "id": "cube",
          "label": {
            "no": "Gul kube",
            "en": "Yellow cube"
          },
          "shape": "cube",
          "color": "#FFB81C"
        },
        {
          "id": "sphere",
          "label": {
            "no": "Rosa kule",
            "en": "Pink sphere"
          },
          "shape": "sphere",
          "color": "#FF2898"
        },
        {
          "id": "star",
          "label": {
            "no": "Lilla stjerne",
            "en": "Lavender star"
          },
          "shape": "star",
          "color": "#C8A6FF"
        }
      ],
      "targets": {
        "cube": 7,
        "sphere": 6,
        "star": 4
      },
      "explanation": {
        "no": "Riktig plassering: kuben står rett foran deg, kulen står til venstre for kuben, og stjernen står bak kuben. Slik bruker vi retninger og posisjoner for å forstå et 3D-rom – en viktig del av VR og XR.",
        "en": "Correct placement: the cube is right in front of you, the sphere is to the left of the cube, and the star is behind the cube. Using directions and positions to understand a 3D space is an important part of VR and XR."
      },
      "hint": {
        "no": "Start med kuben på midten av den nederste raden – nærmest deg. Da blir «til venstre» og «bak» lettere å plassere.",
        "en": "Start with the cube in the middle of the bottom row – closest to you. Then “to the left” and “behind” are easier to place."
      },
      "reward": 30
    },
    "design": {
      "kind": "sequence",
      "theme": "design",
      "title": {
        "no": "Grensesnittbyggeren",
        "en": "Interface builder"
      },
      "subtitle": {
        "no": "Sett sammen en tydelig mobilside",
        "en": "Build a clear mobile page"
      },
      "instruction": {
        "no": "Bygg en enkel mobilside ovenfra og ned. Trykk på elementene i den rekkefølgen de bør møte brukeren. Trykk på en plass for å ta elementet ut igjen.",
        "en": "Build a simple mobile page from top to bottom. Tap the elements in the order the user should meet them. Tap a slot to remove an element."
      },
      "difficulty": "medium",
      "fixedCount": 0,
      "items": [
        {
          "id": "header",
          "label": {
            "no": "Topplinje med logo og meny",
            "en": "Header with logo and menu"
          }
        },
        {
          "id": "heading",
          "label": {
            "no": "Overskrift",
            "en": "Heading"
          }
        },
        {
          "id": "description",
          "label": {
            "no": "Beskrivelse",
            "en": "Description"
          }
        },
        {
          "id": "button",
          "label": {
            "no": "Primærknapp",
            "en": "Primary button"
          }
        },
        {
          "id": "image",
          "label": {
            "no": "Støttebilde",
            "en": "Supporting image"
          }
        },
        {
          "id": "footer",
          "label": {
            "no": "Bunntekst med kontaktinfo",
            "en": "Footer with contact information"
          }
        }
      ],
      "correctOrder": [
        "header",
        "heading",
        "description",
        "button",
        "image",
        "footer"
      ],
      "explanation": {
        "no": "En tydelig mobilside starter med merkevaren og menyen, presenterer deretter budskapet, forklarer det, gir brukeren en handling å ta, viser et støttebilde og avslutter med bunntekst. Rekkefølgen skaper et rolig leseflyt og tydelig hierarki.",
        "en": "A clear mobile page starts with the brand and menu, presents the message, explains it, gives the user an action, shows a supporting image and ends with a footer. This order creates a calm reading flow and clear hierarchy."
      },
      "hint": {
        "no": "Tenk som en bruker som skroller på mobilen: først hvem siden tilhører, så hva den sier, hva du kan gjøre, og til slutt neste steg nederst.",
        "en": "Think like a user scrolling on a phone: first who the page belongs to, then what it says, what you can do, and finally the next step at the bottom."
      },
      "reward": 30
    }
  },
  "quests": [
    {
      "id": "explore-map",
      "number": 1,
      "title": {
        "no": "Åpne et sted på kartet",
        "en": "Open a place on the map"
      },
      "description": {
        "no": "Utforsk Hamar og se hvilket tema som hører til stedene.",
        "en": "Explore Hamar and see which theme belongs to each place."
      },
      "condition": {
        "no": "Åpne minst ett sted på Utforsk Hamar.",
        "en": "Open at least one place on Explore Hamar."
      },
      "reward": 10,
      "action": {
        "no": "Utforsk kartet",
        "en": "Explore the map"
      },
      "to": "/explore"
    },
    {
      "id": "discover-program",
      "number": 2,
      "title": {
        "no": "Utforsk et tema",
        "en": "Explore a theme"
      },
      "description": {
        "no": "Åpne en dag i programmet og les hva du kan lære.",
        "en": "Open a day in the programme and read what you can learn."
      },
      "condition": {
        "no": "Åpne en dag i Aktiviteter og les om temaet.",
        "en": "Open a day in Activities and read about the theme."
      },
      "reward": 10,
      "action": {
        "no": "Til aktiviteter",
        "en": "View activities"
      },
      "to": "/activities"
    },
    {
      "id": "web-quiz",
      "number": 3,
      "title": {
        "no": "Quiz: HTML og CSS",
        "en": "Quiz: HTML and CSS"
      },
      "description": {
        "no": "Test det du har lært om nettsider og webutvikling.",
        "en": "Test what you have learned about web pages and web development."
      },
      "condition": {
        "no": "Fullfør mandagsquizzen med minst 3 av 5 riktige.",
        "en": "Complete the Monday quiz with at least 3 of 5 correct."
      },
      "reward": 20,
      "action": {
        "no": "Start quiz",
        "en": "Start quiz"
      },
      "to": "/quiz/web"
    },
    {
      "id": "puzzle-challenge",
      "number": 4,
      "title": {
        "no": "Puslelab: en utfordring",
        "en": "Puzzle Lab: a challenge"
      },
      "description": {
        "no": "Bruk hodet og løs et av de fem temapuslespillene.",
        "en": "Use your head and solve one of the five theme puzzles."
      },
      "condition": {
        "no": "Løs ett av de fem temapuslespillene.",
        "en": "Solve one of the five theme puzzles."
      },
      "reward": 20,
      "action": {
        "no": "Til puslelab",
        "en": "Open Puzzle Lab"
      },
      "to": "/puzzle-lab"
    },
    {
      "id": "ai-explorer",
      "number": 5,
      "title": {
        "no": "KI-utforsker",
        "en": "AI explorer"
      },
      "description": {
        "no": "Snakk med Glint og bli kjent med KI-guiden.",
        "en": "Talk to Glint and get to know the AI guide."
      },
      "condition": {
        "no": "Still Glint et spørsmål og les svaret.",
        "en": "Ask Glint a question and read the answer."
      },
      "reward": 10,
      "action": {
        "no": "Snakk med Glint",
        "en": "Talk to Glint"
      },
      "to": "/ai-guide"
    },
    {
      "id": "knowledge-explorer",
      "number": 6,
      "title": {
        "no": "Kunnskapsutforsker",
        "en": "Knowledge explorer"
      },
      "description": {
        "no": "Prøv et nytt tema og se hvor mye du kan.",
        "en": "Try a new theme and see how much you know."
      },
      "condition": {
        "no": "Fullfør en quiz i et annet tema enn webutvikling.",
        "en": "Complete a quiz in a theme other than web development."
      },
      "reward": 20,
      "action": {
        "no": "Velg quiz",
        "en": "Choose a quiz"
      },
      "to": "/quiz"
    },
    {
      "id": "puzzle-master",
      "number": 7,
      "title": {
        "no": "Puslemesterskap",
        "en": "Puzzle mastery"
      },
      "description": {
        "no": "Utforsk flere temaer gjennom puslespill.",
        "en": "Explore more themes through puzzles."
      },
      "condition": {
        "no": "Løs puslespill i to forskjellige temaer.",
        "en": "Solve puzzles in two different themes."
      },
      "reward": 20,
      "action": {
        "no": "Til puslelab",
        "en": "Open Puzzle Lab"
      },
      "to": "/puzzle-lab"
    }
  ],
  "questTotalXp": 110,
  "achievements": [
    {
      "id": "first-steps",
      "title": {
        "no": "Første steg",
        "en": "First Steps"
      },
      "description": {
        "no": "Første oppdrag",
        "en": "First quest"
      },
      "requirement": {
        "no": "Fullfør ditt første oppdrag.",
        "en": "Complete your first quest."
      },
      "icon": "flag"
    },
    {
      "id": "quiz-whiz",
      "title": {
        "no": "Quizgeni",
        "en": "Quiz Whiz"
      },
      "description": {
        "no": "Fullført quiz",
        "en": "Quiz completed"
      },
      "requirement": {
        "no": "Fullfør en quiz med minst 4 av 5 riktige.",
        "en": "Complete a quiz with at least 4 of 5 correct."
      },
      "icon": "quiz"
    },
    {
      "id": "puzzle-master",
      "title": {
        "no": "Puslemester",
        "en": "Puzzle Master"
      },
      "description": {
        "no": "Løst puslespill",
        "en": "Puzzle solved"
      },
      "requirement": {
        "no": "Løs ditt første temapuslespill.",
        "en": "Solve your first theme puzzle."
      },
      "icon": "puzzle"
    },
    {
      "id": "code-starter",
      "title": {
        "no": "Kodestarter",
        "en": "Code Starter"
      },
      "description": {
        "no": "Weboppgave",
        "en": "Web challenge"
      },
      "requirement": {
        "no": "Fullfør webquizzen eller HTML-puslespillet.",
        "en": "Complete the web quiz or the HTML puzzle."
      },
      "icon": "code"
    },
    {
      "id": "ai-explorer",
      "title": {
        "no": "KI-utforsker",
        "en": "AI Explorer"
      },
      "description": {
        "no": "KI-oppgave",
        "en": "AI challenge"
      },
      "requirement": {
        "no": "Fullfør KI-quizen eller promptutfordringen.",
        "en": "Complete the AI quiz or the prompt challenge."
      },
      "icon": "sparkle"
    },
    {
      "id": "game-thinker",
      "title": {
        "no": "Spilltenker",
        "en": "Game Thinker"
      },
      "description": {
        "no": "Spilloppgave",
        "en": "Game challenge"
      },
      "requirement": {
        "no": "Fullfør spillquizzen eller spillogikk-puslespillet.",
        "en": "Complete the gaming quiz or the game logic puzzle."
      },
      "icon": "gamepad"
    },
    {
      "id": "vr-explorer",
      "title": {
        "no": "VR-utforsker",
        "en": "VR Explorer"
      },
      "description": {
        "no": "VR-oppgave",
        "en": "VR challenge"
      },
      "requirement": {
        "no": "Fullfør VR-quizzen eller 3D-rompuslespillet.",
        "en": "Complete the VR quiz or the 3D space puzzle."
      },
      "icon": "vr"
    },
    {
      "id": "quest-hero",
      "title": {
        "no": "Oppdragshelt",
        "en": "Quest Hero"
      },
      "description": {
        "no": "5 oppdrag",
        "en": "5 quests"
      },
      "requirement": {
        "no": "Fullfør fem digitale oppdrag.",
        "en": "Complete five digital quests."
      },
      "icon": "crown"
    }
  ],
  "levelTitles": [
    {
      "minXp": 0,
      "title": {
        "no": "Nybegynner",
        "en": "Beginner"
      }
    },
    {
      "minXp": 100,
      "title": {
        "no": "Utforsker",
        "en": "Explorer"
      }
    },
    {
      "minXp": 200,
      "title": {
        "no": "Koder",
        "en": "Coder"
      }
    },
    {
      "minXp": 300,
      "title": {
        "no": "Kreativ",
        "en": "Creative"
      }
    },
    {
      "minXp": 400,
      "title": {
        "no": "Mester",
        "en": "Master"
      }
    },
    {
      "minXp": 500,
      "title": {
        "no": "Legende",
        "en": "Legend"
      }
    }
  ],
  "difficultyLabels": {
    "easy": {
      "no": "Lett",
      "en": "Easy"
    },
    "medium": {
      "no": "Middels",
      "en": "Medium"
    },
    "hard": {
      "no": "Vanskelig",
      "en": "Hard"
    }
  },
  // HamarTech week programme – the five event days, Monday to Friday.
  "program": [
    {
      "day": { "no": "Mandag", "en": "Monday" },
      "time": "09:30–10:00",
      "activity": { "no": "Åpning av HamarTech 2027", "en": "Opening of HamarTech 2027" },
      "theme": "web",
      "locationId": "hamar-sentrum",
      "place": { "no": "Hamar bibliotek", "en": "Hamar Library" },
      "partner": { "no": "Hamar kommune og alle partnerne", "en": "Hamar municipality and all partners" },
      "type": { "no": "Åpning", "en": "Opening" }
    },
    {
      "day": {
        "no": "Mandag",
        "en": "Monday"
      },
      "time": "10:00–13:00",
      "activity": {
        "no": "Web: lag ditt eget spillerkort",
        "en": "Web: build your own player card"
      },
      "theme": "web",
      "locationId": "hamar-sentrum",
      "place": {
        "no": "Hamar bibliotek",
        "en": "Hamar Library"
      },
      "partner": {
        "no": "Kodeklubben",
        "en": "Kodeklubben"
      },
      "type": {
        "no": "Workshop",
        "en": "Workshop"
      }
    },
    {
      "day": {
        "no": "Tirsdag",
        "en": "Tuesday"
      },
      "time": "10:00–13:00",
      "activity": {
        "no": "KI: bli en prompt-detektiv",
        "en": "AI: become a prompt detective"
      },
      "theme": "ai",
      "locationId": "katedralskole",
      "place": {
        "no": "Hamar katedralskole / KTT",
        "en": "Hamar Cathedral School / KTT"
      },
      "partner": {
        "no": "Hamar katedralskole / KTT",
        "en": "Hamar Cathedral School / KTT"
      },
      "type": {
        "no": "Workshop",
        "en": "Workshop"
      }
    },
    {
      "day": {
        "no": "Onsdag",
        "en": "Wednesday"
      },
      "time": "10:00–13:00",
      "activity": {
        "no": "Game Jam: lag et lite spill",
        "en": "Game Jam: make a small game"
      },
      "theme": "gaming",
      "locationId": "inn-hamar",
      "place": {
        "no": "Universitetet i Innlandet, Hamar campus",
        "en": "Inland Norway University, Hamar campus"
      },
      "partner": {
        "no": "Hamar Game Collective / Spillskolen",
        "en": "Hamar Game Collective / Spillskolen"
      },
      "type": {
        "no": "Konkurranse",
        "en": "Competition"
      }
    },
    {
      "day": {
        "no": "Torsdag",
        "en": "Thursday"
      },
      "time": "10:00–13:00",
      "activity": {
        "no": "VR: bygg en virtuell utstilling",
        "en": "VR: build a virtual exhibition"
      },
      "theme": "vr",
      "locationId": "park-hamar",
      "place": {
        "no": "PARK Hamar, Grønnegata 85",
        "en": "PARK Hamar, Grønnegata 85"
      },
      "partner": {
        "no": "VRINN / Making View",
        "en": "VRINN / Making View"
      },
      "type": {
        "no": "Workshop",
        "en": "Workshop"
      }
    },
    {
      "day": {
        "no": "Fredag",
        "en": "Friday"
      },
      "time": "10:00–13:00",
      "activity": {
        "no": "Design: lag en plakat som virker",
        "en": "Design: make a poster that works"
      },
      "theme": "design",
      "locationId": "fabelaktiv",
      "place": {
        "no": "Fabelaktiv, Stangevegen 15",
        "en": "Fabelaktiv, Stangevegen 15"
      },
      "partner": {
        "no": "Fabelaktiv",
        "en": "Fabelaktiv"
      },
      "type": {
        "no": "Workshop",
        "en": "Workshop"
      }
    },
    {
      "day": { "no": "Fredag", "en": "Friday" },
      "time": "13:00–14:00",
      "activity": { "no": "Avslutning: foredrag og visning av det du har laget", "en": "Closing: talks and a showcase of what you made" },
      "theme": "design",
      "locationId": "fabelaktiv",
      "place": { "no": "Fabelaktiv, Stangevegen 15", "en": "Fabelaktiv, Stangevegen 15" },
      "partner": { "no": "Hamar kommune og partnerne", "en": "Hamar municipality and the partners" },
      "type": { "no": "Foredrag", "en": "Talks" }
    }
  ],
  "glossary": [
    {
      "term": { "no": "HTML", "en": "HTML" },
      "text": { "no": "Språket som bygger innholdet på en nettside.", "en": "The language that builds the content of a web page." }
    },
    {
      "term": { "no": "CSS", "en": "CSS" },
      "text": { "no": "Språket som bestemmer farger, skrifter og avstander.", "en": "The language that controls colours, fonts and spacing." }
    },
    {
      "term": { "no": "JavaScript", "en": "JavaScript" },
      "text": { "no": "Språket som gjør at siden reagerer på det du gjør.", "en": "The language that makes the page react to what you do." }
    },
    {
      "term": { "no": "KI", "en": "AI" },
      "text": { "no": "Kunstig intelligens. Et program som kan lage tekst, bilder eller forslag.", "en": "Artificial intelligence. A program that can make text, images or suggestions." }
    },
    {
      "term": { "no": "Prompt", "en": "Prompt" },
      "text": { "no": "Beskeden eller instruksjonen du gir til en KI.", "en": "The message or instruction you give to an AI." }
    },
    {
      "term": { "no": "Prototype", "en": "Prototype" },
      "text": { "no": "En tidlig versjon du tester før du lager den ferdige løsningen.", "en": "An early version you test before building the final solution." }
    },
    {
      "term": { "no": "Hybrid", "en": "Hybrid" },
      "text": { "no": "Noe som skjer både fysisk og digitalt.", "en": "Something that happens both physically and digitally." }
    },
    {
      "term": { "no": "VR", "en": "VR" },
      "text": { "no": "Virkelighet du kan se deg rundt i med briller eller på skjerm.", "en": "A reality you can look around in with a headset or on a screen." }
    },
    {
      "term": { "no": "XP", "en": "XP" },
      "text": { "no": "Poeng du får når du fullfører en quiz, et puslespill eller et oppdrag.", "en": "Points you earn by completing a quiz, puzzle or quest." }
    },
    {
      "term": { "no": "Kilde", "en": "Source" },
      "text": { "no": "Stedet du fant informasjonen. Sjekk hvem som står bak.", "en": "Where you found the information. Check who is behind it." }
    },
    {
      "term": { "no": "Personvern", "en": "Privacy" },
      "text": { "no": "Regler for hvilke opplysninger som lagres og deles.", "en": "Rules for what information is stored and shared." }
    },
    {
      "term": { "no": "Bærekraft", "en": "Sustainability" },
      "text": { "no": "Å bruke ressurser slik at også de som kommer etter oss, får nok.", "en": "Using resources so that people who come after us also have enough." }
    }
  ]
};

// ---------------------------------------------------------------------------
// HamarTech 2027 additions.
// Real Hamar tech actors, age adaptation, tutorials and class access.
// ---------------------------------------------------------------------------

// Real specialist organisations. Each card explains why the organisation is a
// specialist and links to its official site. Addresses are public workplace
// addresses, not contact details for children.
DATA.specialists = [
  {
    "key": "web",
    "mapLocationId": "hamar-sentrum",
    "area": { "no": "IT & webutvikling", "en": "IT & web development" },
    "name": { "no": "Kodeklubben Hamar", "en": "Kodeklubben Hamar" },
    "org": { "no": "Lær Kidsa Koding", "en": "Lær Kidsa Koding" },
    "initial": "</>",
    "photo": "images/photos/kodeklubben-hamar.jpg",
    "photoAlt": {
      "no": "Barn og en frivillig veileder som koder sammen på Hamar bibliotek",
      "en": "Children and a volunteer mentor coding together at Hamar Library"
    },
    "photoCredit": { "no": "Foto: Lær Kidsa Koding", "en": "Photo: Lær Kidsa Koding" },
    "photoUrl": "https://www.kidsakoder.no/kodeklubb/hamar/",
    "photoSource": "Lær Kidsa Koding",
    "why": {
      "no": "Kodeklubben er et gratis fritidstilbud der frivillige lærer barn og unge å programmere. De møtes jevnlig i Hamar og begynner med Scratch, Python og egne nettsider – ikke bare teori.",
      "en": "Kodeklubben is a free after-school club where volunteers teach children and young people to program. They meet regularly in Hamar and start with Scratch, Python and their own websites – not just theory."
    },
    "offer": {
      "no": "Hjelp til å komme i gang, kodeoppgaver på norsk og et trygt miljø der det er lov å prøve og feile.",
      "en": "Help to get started, coding tasks in Norwegian and a safe space where trying and failing is allowed."
    },
    "where": { "no": "Hamar bibliotek, Stortorget", "en": "Hamar Library, Stortorget" },
    "url": "https://www.kidsakoder.no/kodeklubb/hamar/",
    "linkLabel": { "no": "Les mer om Kodeklubben Hamar", "en": "Read more about Kodeklubben Hamar" },
    "tags": ["Scratch", "Python", "HTML", "CSS"]
  },
  {
    "key": "gaming",
    "mapLocationId": "inn-hamar",
    "area": { "no": "Spill & spillutvikling", "en": "Games & game development" },
    "name": { "no": "Spillskolen", "en": "Spillskolen" },
    "org": { "no": "Universitetet i Innlandet", "en": "Inland Norway University of Applied Sciences" },
    "initial": "▶",
    "photo": "images/photos/place-spillskolen.jpg",
    "photoAlt": {
      "no": "Høgskolen Innlandet på Hamar, der Spillskolen holder til",
      "en": "Inland Norway University campus in Hamar, where Spillskolen is based"
    },
    "photoCredit": { "no": "Foto: Vegard Gran / Wikimedia Commons (CC BY-SA 4.0)", "en": "Photo: Vegard Gran / Wikimedia Commons (CC BY-SA 4.0)" },
    "photoUrl": "https://commons.wikimedia.org/wiki/File:H%C3%B8gskolen_I_Innlandet,_studiested_Hamar.jpg",
    "photoSource": "Wikimedia Commons",
    "why": {
      "no": "Spillskolen ved Universitetet i Innlandet er et av Norges største fagmiljøer for spillutdanning, med rundt 350 studenter og 30 ansatte. De underviser i spilldesign, programmering, 3D og produksjon – og arrangerer game jams.",
      "en": "Spillskolen at Inland Norway University of Applied Sciences is one of Norway's largest game education environments, with around 350 students and 30 staff. They teach game design, programming, 3D and production – and run game jams."
    },
    "offer": {
      "no": "Innsikt i hvordan et spill går fra idé til ferdig produkt, og hvordan studenter tester og forbedrer spill sammen.",
      "en": "Insight into how a game goes from idea to finished product, and how students test and improve games together."
    },
    "where": { "no": "Hamar campus", "en": "Hamar campus" },
    "url": "https://www.inn.no/om-universitetet/fakultet-for-film-tv-spill/institutt-for-spillutdanninger/",
    "linkLabel": { "no": "Les mer om Spillskolen", "en": "Read more about Spillskolen" },
    "tags": ["Game design", "Unity", "3D", "Game jam"]
  },
  {
    "key": "vr",
    "mapLocationId": "park-hamar",
    "area": { "no": "VR, AR & XR", "en": "VR, AR & XR" },
    "name": { "no": "VRINN & Making View", "en": "VRINN & Making View" },
    "org": { "no": "Nasjonalt VR/AR-nettverk", "en": "National VR/AR network" },
    "initial": "▣",
    "photo": "images/photos/park-building.jpg",
    "photoAlt": {
      "no": "Arbeidsområdet og møteplassen inne i PARK i Hamar",
      "en": "The workspace and meeting place inside PARK in Hamar"
    },
    "photoCredit": { "no": "Foto: PARK Hamar", "en": "Photo: PARK Hamar" },
    "photoUrl": "https://parkhamar.no/",
    "photoSource": "PARK Hamar",
    "why": {
      "no": "VRINN er et nasjonalt VR/AR-nettverk med base på PARK i Hamar. Making View har laget VR- og XR-opplevelser siden 2008, og PARK har blant annet et motion-capture-studio (INN MoCap) for 3D-animasjon.",
      "en": "VRINN is a national VR/AR network based at PARK in Hamar. Making View has created VR and XR experiences since 2008, and PARK has a motion-capture studio (INN MoCap) for 3D animation."
    },
    "offer": {
      "no": "Eksempler på hvordan VR brukes i kultur, opplæring og industri – og hvordan bevegelse fanges og blir til 3D.",
      "en": "Examples of how VR is used in culture, training and industry – and how movement is captured and turned into 3D."
    },
    "where": { "no": "PARK, Grønnegata 83–85, Hamar", "en": "PARK, Grønnegata 83–85, Hamar" },
    "url": "https://vrinn.no/",
    "linkLabel": { "no": "Les mer om VRINN", "en": "Read more about VRINN" },
    "tags": ["VR", "AR", "Motion capture", "3D"]
  },
  {
    "key": "design",
    "mapLocationId": "fabelaktiv",
    "area": { "no": "Design & historiefortelling", "en": "Design & storytelling" },
    "name": { "no": "Fabelaktiv", "en": "Fabelaktiv" },
    "org": { "no": "Design- og filmstudio", "en": "Design and film studio" },
    "initial": "◆",
    "photo": "images/photos/place-fabelaktiv.jpg",
    "photoAlt": {
      "no": "Fabelaktivs lokaler i det tidligere jernbaneverkstedet på Hamar",
      "en": "Fabelaktiv's premises in the former railway workshop in Hamar"
    },
    "photoCredit": { "no": "Foto: Jan-Tore Egge / Wikimedia Commons (CC BY-SA 4.0)", "en": "Photo: Jan-Tore Egge / Wikimedia Commons (CC BY-SA 4.0)" },
    "photoUrl": "https://commons.wikimedia.org/wiki/File:Fabelaktiv.jpg",
    "photoSource": "Wikimedia Commons",
    "why": {
      "no": "Fabelaktiv er et Hamar-basert studio som jobber med film, animasjon, illustrasjon og digital design. De lager visuelt innhold som skal fortelle en historie og bli forstått av et bestemt publikum.",
      "en": "Fabelaktiv is a Hamar-based studio working with film, animation, illustration and digital design. They create visual content that tells a story and is understood by a specific audience."
    },
    "offer": {
      "no": "Hvordan farge, form, typografi og bevegelse brukes sammen for å gjøre et budskap tydelig.",
      "en": "How colour, shape, typography and motion work together to make a message clear."
    },
    "where": { "no": "Stangevegen 15, Hamar", "en": "Stangevegen 15, Hamar" },
    "url": "https://www.fabelaktiv.no/",
    "linkLabel": { "no": "Les mer om Fabelaktiv", "en": "Read more about Fabelaktiv" },
    "tags": ["Design", "Animasjon", "Film", "Fortelling"]
  }
];

// One map point per physical event venue. Hamar Library and Hamar Kulturhus
// are in the same building at Stortorget, so they share one marker. Individual
// programme rows keep their exact venue label and link back to this map point.
// The map includes all physical places shown on the homepage and used by the
// proposed week programme. Each day card and programme row points to one ID.
// Hamar Library and Hamar Kulturhus share the same building and one marker.
DATA.locations = [
  {
    "id": "hamar-sentrum",
    "name": { "no": "Hamar bibliotek / Hamar Kulturhus", "en": "Hamar Library / Hamar Kulturhus" },
    "day": "web",
    "days": ["web"],
    "activityNames": { "web": { "no": "Hamar bibliotek", "en": "Hamar Library" } },
    "topic": { "no": "Åpning og webverksted", "en": "Opening and web workshop" },
    "description": {
      "no": "Mandag starter HamarTech her. Åpningen og webverkstedet med Kodeklubben holdes på Hamar bibliotek i kulturbygget ved Stortorget.",
      "en": "HamarTech starts here on Monday. The opening and web workshop with Kodeklubben take place at Hamar Library in the cultural building at Stortorget."
    },
    "photo": "images/photos/place-bibliotek.jpg",
    "photoUrl": "https://commons.wikimedia.org/wiki/File:Hamar_Library_-_front_door_(2020).jpg",
    "photoSource": "Wikimedia Commons",
    "photoCredit": { "no": "Foto: Premeditated / Wikimedia Commons (CC BY-SA 4.0)", "en": "Photo: Premeditated / Wikimedia Commons (CC BY-SA 4.0)" },
    "lat": 60.7952187,
    "lng": 11.0669396,
    "mapQuery": "Hamar bibliotek, Stortorget, Hamar, Norway",
    "area": { "no": "Stortorget, Hamar", "en": "Stortorget, Hamar" },
    "labelSide": "right"
  },
  {
    "id": "katedralskole",
    "name": { "no": "Hamar katedralskole / KTT", "en": "Hamar Cathedral School / KTT" },
    "day": "ai",
    "days": ["ai"],
    "activityNames": { "ai": { "no": "Hamar katedralskole / KTT", "en": "Hamar Cathedral School / KTT" } },
    "topic": { "no": "KI, medier og kildekritikk", "en": "AI, media and source criticism" },
    "description": {
      "no": "Tirsdag kl. 10:00–13:00 blir du prompt-detektiv sammen med Hamar katedralskole / KTT. Du sammenligner beskjeder til KI, sjekker kilder og lærer om personvern.",
      "en": "On Tuesday from 10:00 to 13:00, become a prompt detective with Hamar Cathedral School / KTT. Compare AI prompts, check sources and learn about privacy."
    },
    "photo": "images/photos/place-katedralskole.jpg",
    "photoUrl": "https://commons.wikimedia.org/wiki/File:Hamar_katedralskole_2022.jpg",
    "photoSource": "Wikimedia Commons",
    "photoCredit": { "no": "Foto: Vegard Gran / Wikimedia Commons (CC BY-SA 4.0)", "en": "Photo: Vegard Gran / Wikimedia Commons (CC BY-SA 4.0)" },
    "lat": 60.8062565,
    "lng": 11.0550031,
    "mapQuery": "Hamar katedralskole, Hamar, Norway",
    "area": { "no": "Ringgata, Hamar", "en": "Ringgata, Hamar" },
    "labelSide": "right"
  },
  {
    "id": "inn-hamar",
    "name": { "no": "Universitetet i Innlandet · Spillskolen", "en": "Inland Norway University · Spillskolen" },
    "day": "gaming",
    "days": ["gaming"],
    "activityNames": { "gaming": { "no": "Hamar campus · Spillskolen", "en": "Hamar campus · Spillskolen" } },
    "topic": { "no": "Game Jam og spillutvikling", "en": "Game Jam and game development" },
    "description": {
      "no": "Onsdag holdes Game Jam på Hamar campus ved Universitetet i Innlandet. Spillskolens fagmiljø passer godt til spilldesign, programmering og prototyping. Hamar Game Collective bidrar med spillfaglig veiledning.",
      "en": "The Game Jam takes place at the Hamar campus of Inland Norway University on Wednesday. Spillskolen's academic environment is a good fit for game design, programming and prototyping. Hamar Game Collective contributes game-development mentoring."
    },
    "photo": "images/photos/place-spillskolen.jpg",
    "photoUrl": "https://commons.wikimedia.org/wiki/File:H%C3%B8gskolen_I_Innlandet,_studiested_Hamar.jpg",
    "photoSource": "Wikimedia Commons",
    "photoCredit": { "no": "Foto: Vegard Gran / Wikimedia Commons (CC BY-SA 4.0)", "en": "Photo: Vegard Gran / Wikimedia Commons (CC BY-SA 4.0)" },
    "lat": 60.79672,
    "lng": 11.07501,
    "mapQuery": "Universitetet i Innlandet, Holsetgata 31, Hamar, Norway",
    "area": { "no": "Holsetgata 31, Hamar", "en": "Holsetgata 31, Hamar" },
    "labelSide": "right"
  },
  {
    "id": "park-hamar",
    "name": { "no": "PARK Hamar · VRINN / Making View", "en": "PARK Hamar · VRINN / Making View" },
    "day": "vr",
    "days": ["vr"],
    "activityNames": { "vr": { "no": "PARK Hamar · VRINN", "en": "PARK Hamar · VRINN" } },
    "topic": { "no": "VR, AR og virtuelle rom", "en": "VR, AR and virtual spaces" },
    "description": {
      "no": "Torsdag holdes VR-verkstedet på PARK Hamar, der VRINN har base. Deltakerne planlegger en virtuell utstilling og utforsker hvordan VR kan brukes i formidling og læring.",
      "en": "The VR workshop takes place at PARK Hamar on Thursday, where VRINN is based. Participants plan a virtual exhibition and explore how VR can be used for communication and learning."
    },
    "photo": "images/photos/park-building.jpg",
    "photoUrl": "https://parkhamar.no/",
    "photoSource": "PARK Hamar",
    "photoCredit": { "no": "Foto: PARK Hamar", "en": "Photo: PARK Hamar" },
    "lat": 60.7959416,
    "lng": 11.0714643,
    "mapQuery": "PARK Hamar, Grønnegata 85, Hamar, Norway",
    "area": { "no": "Grønnegata 85, Hamar", "en": "Grønnegata 85, Hamar" },
    "labelSide": "right"
  },
  {
    "id": "fabelaktiv",
    "name": { "no": "Fabelaktiv", "en": "Fabelaktiv" },
    "day": "design",
    "days": ["design"],
    "activityNames": { "design": { "no": "Fabelaktiv", "en": "Fabelaktiv" } },
    "topic": { "no": "Design, film og visuell historiefortelling", "en": "Design, film and visual storytelling" },
    "description": {
      "no": "Fredag holdes designverkstedet og avslutningen hos Fabelaktiv i Stangevegen 15. Deltakerne lager en plakat med et tydelig budskap og viser fram arbeidene sine.",
      "en": "The design workshop and closing session take place at Fabelaktiv on Stangevegen 15 on Friday. Participants create a poster with a clear message and present their work."
    },
    "photo": "images/photos/place-fabelaktiv.jpg",
    "photoUrl": "https://www.fabelaktiv.no/kontakt?lang=en",
    "photoSource": "Fabelaktiv",
    "photoCredit": { "no": "Foto: Jan-Tore Egge / Wikimedia Commons (CC BY-SA 4.0)", "en": "Photo: Jan-Tore Egge / Wikimedia Commons (CC BY-SA 4.0)" },
    "lat": 60.79017,
    "lng": 11.08685,
    "mapQuery": "Fabelaktiv AS, Stangevegen 15, Hamar, Norway",
    "area": { "no": "Stangevegen 15, Hamar", "en": "Stangevegen 15, Hamar" },
    "labelSide": "right"
  }
];

DATA.days.web.placeIds = ["hamar-sentrum"];
DATA.days.ai.placeIds = ["katedralskole"];
DATA.days.gaming.placeIds = ["inn-hamar"];
DATA.days.vr.placeIds = ["park-hamar"];
DATA.days.design.placeIds = ["fabelaktiv"];

// Class keys let a teacher unlock direct tasks for a whole class. They are
// deliberately simple because this is a school project, not a secret system.
DATA.classKeys = [
  { "code": "HAMAR5A", "label": { "no": "Klasse 5A", "en": "Class 5A" } },
  { "code": "HAMAR5B", "label": { "no": "Klasse 5B", "en": "Class 5B" } },
  { "code": "HAMAR6A", "label": { "no": "Klasse 6A", "en": "Class 6A" } },
  { "code": "HAMAR6B", "label": { "no": "Klasse 6B", "en": "Class 6B" } },
  { "code": "KODER2027", "label": { "no": "Kodeklubben", "en": "Code Club" } }
];

// Event keys are handed out by the relevant specialist during HamarTech.
// They select a starting theme and switch off self-study resource panels.
// These are convenience codes, not security credentials: the frontend is public.
DATA.eventKeys = [
  {
    "code": "KODE-HAMAR-27",
    "mode": "event",
    "theme": "web",
    "label": { "no": "Web og koding", "en": "Web and coding" },
    "specialist": { "no": "Kodeklubben Hamar", "en": "Kodeklubben Hamar" }
  },
  {
    "code": "KI-HAMAR-27",
    "mode": "event",
    "theme": "ai",
    "label": { "no": "Kunstig intelligens", "en": "Artificial intelligence" },
    "specialist": { "no": "Hamar katedralskole / KTT", "en": "Hamar Cathedral School / KTT" }
  },
  {
    "code": "GAME-HAMAR-27",
    "mode": "event",
    "theme": "gaming",
    "label": { "no": "Spillutvikling", "en": "Game development" },
    "specialist": { "no": "Hamar Game Collective", "en": "Hamar Game Collective" }
  },
  {
    "code": "VR-HAMAR-27",
    "mode": "event",
    "theme": "vr",
    "label": { "no": "VR og 3D", "en": "VR and 3D" },
    "specialist": { "no": "VRINN", "en": "VRINN" }
  },
  {
    "code": "DESIGN-HAMAR-27",
    "mode": "event",
    "theme": "design",
    "label": { "no": "Design og visuell historiefortelling", "en": "Design and visual storytelling" },
    "specialist": { "no": "Fabelaktiv", "en": "Fabelaktiv" }
  }
];

// Tutorials for self-study. Norwegian sites first, then YouTube searches.
// No NRK links. Every link opens in a new tab.
DATA.tutorials = [
  {
    "theme": "web",
    "title": { "no": "Bygg en nettside", "en": "Build a website" },
    "items": [
      { "label": { "no": "Kodeklubbens oppgaver (norsk)", "en": "Kodeklubben tasks (Norwegian)" }, "url": "https://oppgaver.kidsakoder.no/", "kind": { "no": "Norsk", "en": "Norwegian" } },
      { "label": { "no": "Kodeklubben Hamar", "en": "Kodeklubben Hamar" }, "url": "https://www.kidsakoder.no/kodeklubb/hamar/", "kind": { "no": "Norsk", "en": "Norwegian" } },
      { "label": { "no": "YouTube: HTML og CSS for nybegynnere", "en": "YouTube: HTML and CSS for beginners" }, "url": "https://www.youtube.com/results?search_query=html+og+css+for+nybegynnere", "kind": "YouTube" }
    ]
  },
  {
    "theme": "ai",
    "title": { "no": "Forstå og bruke KI", "en": "Understand and use AI" },
    "items": [
      { "label": { "no": "Kodeklubben: KI-oppgaver (norsk)", "en": "Kodeklubben: AI tasks (Norwegian)" }, "url": "https://oppgaver.kidsakoder.no/", "kind": { "no": "Norsk", "en": "Norwegian" } },
      { "label": { "no": "YouTube: hvordan en KI-modell lærer", "en": "YouTube: how an AI model learns" }, "url": "https://www.youtube.com/results?search_query=hvordan+en+ki+modell+l%C3%A6rer", "kind": "YouTube" },
      { "label": { "no": "YouTube: skriv en god prompt", "en": "YouTube: write a good prompt" }, "url": "https://www.youtube.com/results?search_query=skriv+en+god+prompt", "kind": "YouTube" }
    ]
  },
  {
    "theme": "gaming",
    "title": { "no": "Lag ditt første spill", "en": "Make your first game" },
    "items": [
      { "label": { "no": "Scratch – lag spill i nettleseren", "en": "Scratch – make games in the browser" }, "url": "https://scratch.mit.edu/", "kind": { "no": "Verktøy", "en": "Tool" } },
      { "label": { "no": "YouTube: lag et spill i Scratch", "en": "YouTube: make a game in Scratch" }, "url": "https://www.youtube.com/results?search_query=lag+et+spill+i+scratch", "kind": "YouTube" },
      { "label": { "no": "YouTube: game design for nybegynnere", "en": "YouTube: game design for beginners" }, "url": "https://www.youtube.com/results?search_query=game+design+for+beginners", "kind": "YouTube" }
    ]
  },
  {
    "theme": "vr",
    "title": { "no": "Prøv VR og 3D", "en": "Try VR and 3D" },
    "items": [
      { "label": { "no": "YouTube: lag en VR-verden med A-Frame", "en": "YouTube: build a VR world with A-Frame" }, "url": "https://www.youtube.com/results?search_query=a-frame+vr+tutorial", "kind": "YouTube" },
      { "label": { "no": "YouTube: hva er VR, AR og XR?", "en": "YouTube: what are VR, AR and XR?" }, "url": "https://www.youtube.com/results?search_query=hva+er+vr+ar+og+xr", "kind": "YouTube" },
      { "label": { "no": "VRINN – norsk VR/AR-nettverk", "en": "VRINN – Norwegian VR/AR network" }, "url": "https://vrinn.no/", "kind": { "no": "Norsk", "en": "Norwegian" } }
    ]
  },
  {
    "theme": "design",
    "title": { "no": "Design som virker", "en": "Design that works" },
    "items": [
      { "label": { "no": "Figma – prøv gratis", "en": "Figma – try it for free" }, "url": "https://www.figma.com/", "kind": { "no": "Verktøy", "en": "Tool" } },
      { "label": { "no": "YouTube: Figma for nybegynnere", "en": "YouTube: Figma for beginners" }, "url": "https://www.youtube.com/results?search_query=figma+for+beginners", "kind": "YouTube" },
      { "label": { "no": "YouTube: farger og kontrast i design", "en": "YouTube: colour and contrast in design" }, "url": "https://www.youtube.com/results?search_query=colour+contrast+design+basics", "kind": "YouTube" }
    ]
  }
];

// Age-adapted entry text. Junior = 10–12, teen = 13–16.
DATA.ageCopy = {
  "junior": {
    "welcome": { "no": "Hei, {name}! Klar for å leke med teknologi?", "en": "Hi, {name}! Ready to play with technology?" },
    "lead": {
      "no": "Her kan du lage ting, teste spill, prøve VR og stille spørsmål til Glint. Du trenger ikke kunne noe fra før. Ta én oppgave om gangen – det er lov å prøve mange ganger.",
      "en": "Here you can make things, test games, try VR and ask Glint questions. You do not need to know anything in advance. Take one task at a time – you can try as many times as you like."
    },
    "badge": { "no": "For deg som er 10–12 år", "en": "For ages 10–12" },
    "quizLead": {
      "no": "Velg et tema. Hvert spørsmål har tre svar. Du får en forklaring etterpå, så du lærer av svaret.",
      "en": "Choose a topic. Each question has three answers. You get an explanation afterwards, so you learn from the answer."
    },
    "focusLead": {
      "no": "Hva har du mest lyst til å prøve? Velg ett eller flere temaer, så begynner vi der.",
      "en": "What would you most like to try? Choose one or more topics and we will start there."
    },
    "recommended": ["gaming", "design", "vr"],
    "themes": {
      "web": {
        "label": { "no": "Lage nettside", "en": "Make a website" },
        "text": { "no": "Bygg din egen side med HTML og CSS – steg for steg.", "en": "Build your own page with HTML and CSS – step by step." }
      },
      "ai": {
        "label": { "no": "KI-hjelper", "en": "AI helper" },
        "text": { "no": "Lær hva KI er, og hvordan du spør den på en smart måte.", "en": "Learn what AI is and how to ask it good questions." }
      },
      "gaming": {
        "label": { "no": "Lage spill", "en": "Make games" },
        "text": { "no": "Lag et lite spill og test det sammen med andre.", "en": "Make a small game and test it with others." }
      },
      "vr": {
        "label": { "no": "Prøve VR", "en": "Try VR" },
        "text": { "no": "Oppdag hvordan VR og 3D kan ta deg til en annen verden.", "en": "Discover how VR and 3D can take you to another world." }
      },
      "design": {
        "label": { "no": "Designe ting", "en": "Design things" },
        "text": { "no": "Lag noe som ser kult ut – og som er lett å forstå.", "en": "Make something that looks cool – and is easy to understand." }
      }
    }
  },
  "teen": {
    "welcome": { "no": "Hei, {name}! Klar til å utforske teknologien?", "en": "Hi, {name}! Ready to explore technology?" },
    "lead": {
      "no": "Utforsk ekte fagmiljøer i Hamar, løs oppgaver og bygg kompetanse innen web, KI, spill, VR og design. Du velger selv om du vil lære i ditt eget tempo eller følge en økt med veiledere.",
      "en": "Explore real professional environments in Hamar, solve tasks and build skills in web, AI, games, VR and design. You choose whether to learn at your own pace or join a session with mentors."
    },
    "badge": { "no": "For deg som er 13–16 år", "en": "For ages 13–16" },
    "quizLead": {
      "no": "Velg et tema. Hvert spørsmål har tre svar, og du får en faglig forklaring etterpå. Du kan prøve igjen, men XP gis bare første gang.",
      "en": "Choose a topic. Each question has three answers and a subject explanation afterwards. You can retry, but XP is only given the first time."
    },
    "focusLead": {
      "no": "Hva vil du fordype deg i? Velg ett eller flere temaer. Du kan bytte når du vil.",
      "en": "What do you want to dive into? Choose one or more topics. You can change them whenever you like."
    },
    "recommended": ["ai", "web", "gaming"],
    "themes": {
      "web": {
        "label": { "no": "Webutvikling", "en": "Web development" },
        "text": { "no": "HTML, CSS og hvordan en nettside faktisk fungerer.", "en": "HTML, CSS and how a website actually works." }
      },
      "ai": {
        "label": { "no": "Kunstig intelligens", "en": "Artificial intelligence" },
        "text": { "no": "Kilder, prompt og hvordan KI-modeller lærer.", "en": "Sources, prompts and how AI models learn." }
      },
      "gaming": {
        "label": { "no": "Spillutvikling", "en": "Game development" },
        "text": { "no": "Spilldesign, prototyping og testing med ekte spillutviklere.", "en": "Game design, prototyping and testing with real game developers." }
      },
      "vr": {
        "label": { "no": "VR og XR", "en": "VR and XR" },
        "text": { "no": "Virtuell produksjon, motion capture og 3D-opplevelser.", "en": "Virtual production, motion capture and 3D experiences." }
      },
      "design": {
        "label": { "no": "Digital design", "en": "Digital design" },
        "text": { "no": "Visuell historiefortelling, typografi og brukervennlighet.", "en": "Visual storytelling, typography and usability." }
      }
    }
  }
};

// New interface text. Kept in one block so the older dictionaries stay intact.
Object.assign(DATA.i18n.no, {
  "onboard.eyebrow": "Velkommen til HamarTech",
  "onboard.title": "Hvem er du?",
  "onboard.lead": "Før du begynner, vil vi vite alderen din og hva du har lyst til. Da blir innholdet tilpasset deg. Du kan bruke et kallenavn.",
  "onboard.nameLabel": "Kallenavn",
  "onboard.namePlaceholder": "For eksempel KodeKari",
  "onboard.ageLabel": "Hvor gammel er du?",
  "onboard.ageJuniorTitle": "10–12 år",
  "onboard.ageJuniorText": "Enklere forklaringer, større knapper og korte oppgaver.",
  "onboard.ageTeenTitle": "13–16 år",
  "onboard.ageTeenText": "Mer presise forklaringer og større faglige utfordringer.",
  "onboard.activitiesLabel": "Hva har du lyst til å prøve?",
  "onboard.activitiesHint": "Velg ett eller flere tema. Du kan endre valget senere.",
  "onboard.focusLabel": "Hva vil du lære?",
  "onboard.focusHint": "Vi tilpasser oppgavene og tipsene til alderen din.",
  "onboard.focusNote": "Du kan velge flere temaer og endre valget når som helst.",
  "onboard.recommended": "Anbefalt",
  "onboard.focusRequired": "Velg minst ett tema.",
  "onboard.submit": "Start lekeplassen",
  "onboard.required": "Skriv et kallenavn og velg aldersgruppe.",
  "onboard.saved": "Velkommen! Valgene dine er lagret.",
  "onboard.change": "Endre alder og valg",
  "onboard.changeTitle": "Dine valg",
  "onboard.guest": "Gjest",
  "home.welcomeBack": "Velkommen tilbake, {name}!",
  "home.yourChoices": "Dine valg: {choices}",
  "home.yourFocus": "Ditt tema: {theme}",
      "home.yourThemes": "Dine temaer: {themes}",
  "home.focusBadge": "Ditt tema",
  "home.startFocus": "Start med {theme}",
  "home.chooseMore": "Endre valgene",
  "home.specialistsEyebrow": "Ekte fagfolk i Hamar",
  "home.specialistsTitle": "Møt spesialistene",
  "home.specialistsLead": "Disse organisasjonene jobber med IT, spill, VR og design hver dag. Kortene viser ekte fagfolk og steder i Hamar – trykk på «Les mer» for å besøke dem.",
  "specialist.why": "Hvorfor er de spesialister?",
  "specialist.offer": "Dette kan dere lære",
  "specialist.where": "Hvor",
  "specialist.visit": "Åpne nettsted",
  "specialist.readMore": "Les mer",
  "access.eyebrow": "Velg modus",
  "access.title": "Hvordan deltar du?",
  "access.lead": "Velg hvordan du deltar. På HamarTech får du en nøkkel fra fagpersonen. Hvis du lærer på egen hånd, får du guider og tips.",
  "access.classTitle": "Jeg er på HamarTech-arrangementet",
  "access.classText": "Velg dette hvis du deltar på arrangementet. I neste steg skriver du inn nøkkelen du får fra fagpersonen.",
  "access.keyTitle": "Skriv inn arrangementsnøkkelen",
  "access.keyIntro": "Skriv inn koden du får fra fagpersonen på standen. Den åpner riktig tema i Quiz og Puzzle Lab.",
  "access.keyLead": "Få nøkkelen fra fagpersonen på standen før du fortsetter.",
  "access.keyLabel": "Nøkkel fra fagpersonen",
  "access.back": "Tilbake til valg av modus",
  "access.keyPlaceholder": "For eksempel KODE-HAMAR-27",
  "access.classButton": "Fortsett",
  "access.selfTitle": "Jeg lærer på egen hånd",
  "access.selfText": "Da viser vi deg korte guider og tips først. Du bestemmer tempoet selv.",
  "access.selfButton": "Lær på egen hånd",
  "access.invalid": "Ugyldig nøkkel. Be fagpersonen om riktig arrangementsnøkkel, og prøv igjen.",
  "access.classActive": "Du er på plass med veiledere. Oppgavene er klare.",
  "access.eventActive": "Arrangementstilgang for {theme}. Fagpersonen fra {specialist} forklarer oppgaven på stedet.",
  "access.selfActive": "Du lærer på egen hånd. Guider og tips vises sammen med oppgavene.",
  "access.changeMode": "Bytt modus",
  "access.modeClass": "På stedet",
  "access.modeEvent": "HamarTech-arrangement",
  "access.modeSelf": "Egen læring",
  "access.saved": "Modusen din er lagret.",
  "access.classBadge": "Med veileder",
  "access.eventBadge": "På arrangementet",
  "access.eventPrompt": "Fagpersonen fra {specialist} forklarer oppgaven her. Spør fagpersonen hvis du trenger hjelp.",
  "tutorials.title": "Lær først",
  "tutorials.lead": "Korte guider og videoer som hjelper deg i gang. Alle åpnes i en ny fane.",
  "tutorials.open": "Åpne",
  "tutorials.selfTitle": "Guider for egen læring",
  "tutorials.classTitle": "Guider og tips",
  "tutorials.selfLead": "Her får du forklaringer og tips. Når du føler deg klar, kan du prøve quizen eller puslespillet.",
  "tutorials.more": "Flere ressurser",
  "quiz.lockedTitle": "Velg modus først",
  "quiz.lockedText": "Velg hvordan du er med for å åpne quizene.",
  "puzzles.lockedText": "Velg hvordan du er med for å åpne puslelaben.",
  "profile.onboarding": "Alder og valg",
  "profile.age": "Aldersgruppe",
  "profile.ageJunior": "10–12 år",
  "profile.ageTeen": "13–16 år",
  "profile.choices": "Mine valgte tema",
  "profile.noChoices": "Ingen tema valgt ennå.",
  "profile.changeChoices": "Endre alder og valg",
  "profile.learningMode": "Læringsmodus",
  "map.credit": "Foto",
  "home.quick.specialists.title": "Møt spesialistene",
  "home.quick.specialists.desc": "Ekte fagfolk innen IT, spill, VR og design."
});
Object.assign(DATA.i18n.en, {
  "onboard.eyebrow": "Welcome to HamarTech",
  "onboard.title": "Who are you?",
  "onboard.lead": "Before you start, we would like to know your age and what you want to try. That helps us adapt the content to you. You can use a nickname.",
  "onboard.nameLabel": "Nickname",
  "onboard.namePlaceholder": "For example CodeKari",
  "onboard.ageLabel": "How old are you?",
  "onboard.ageJuniorTitle": "10–12 years",
  "onboard.ageJuniorText": "Simpler explanations, bigger buttons and short tasks.",
  "onboard.ageTeenTitle": "13–16 years",
  "onboard.ageTeenText": "More precise explanations and bigger subject challenges.",
  "onboard.activitiesLabel": "What would you like to try?",
  "onboard.activitiesHint": "Choose one or more topics. You can change this later.",
  "onboard.focusLabel": "What do you want to learn?",
  "onboard.focusHint": "We adapt the tasks and tips to your age.",
  "onboard.focusNote": "You can choose several topics and change them whenever you like.",
  "onboard.recommended": "Recommended",
  "onboard.focusRequired": "Choose at least one topic.",
  "onboard.submit": "Start the playground",
  "onboard.required": "Enter a nickname and choose an age group.",
  "onboard.saved": "Welcome! Your choices are saved.",
  "onboard.change": "Change age and choices",
  "onboard.changeTitle": "Your choices",
  "onboard.guest": "Guest",
  "home.welcomeBack": "Welcome back, {name}!",
  "home.yourChoices": "Your choices: {choices}",
  "home.yourFocus": "Your topic: {theme}",
      "home.yourThemes": "Your topics: {themes}",
  "home.focusBadge": "Your topic",
  "home.startFocus": "Start with {theme}",
  "home.chooseMore": "Change choices",
  "home.specialistsEyebrow": "Real professionals in Hamar",
  "home.specialistsTitle": "Meet the specialists",
  "home.specialistsLead": "These organisations work with IT, games, VR and design every day. The cards show real professionals and places in Hamar – choose “Read more” to visit them.",
  "specialist.why": "Why are they specialists?",
  "specialist.offer": "What you can learn",
  "specialist.where": "Where",
  "specialist.visit": "Open website",
  "specialist.readMore": "Read more",
  "access.eyebrow": "Choose your mode",
  "access.title": "How are you taking part?",
  "access.lead": "Choose how you are taking part. At HamarTech, you get a key from the specialist. If you are learning on your own, you get guides and tips.",
  "access.classTitle": "I am at the HamarTech event",
  "access.classText": "Choose this if you are at the event. In the next step, enter the key given to you by the specialist.",
  "access.keyTitle": "Enter your event key",
  "access.keyIntro": "Enter the code given to you by the specialist at the activity station. It opens the right topic in Quiz and Puzzle Lab.",
  "access.keyLead": "Get the key from the specialist at the activity station before you continue.",
  "access.keyLabel": "Key from the specialist",
  "access.back": "Back to mode selection",
  "access.keyPlaceholder": "For example KODE-HAMAR-27",
  "access.classButton": "Continue",
  "access.selfTitle": "I am learning on my own",
  "access.selfText": "We show you short guides and tips first. You choose your own pace.",
  "access.selfButton": "Learn on my own",
  "access.invalid": "That key is not valid. Ask the specialist for the correct event key and try again.",
  "access.classActive": "You are on site with mentors. The tasks are ready.",
  "access.eventActive": "Event access for {theme}. The specialist from {specialist} will explain the task on site.",
  "access.selfActive": "You are learning on your own. Guides and tips are shown with the tasks.",
  "access.changeMode": "Change mode",
  "access.modeClass": "On site",
  "access.modeEvent": "HamarTech event",
  "access.modeSelf": "Self-study",
  "access.saved": "Your mode is saved.",
  "access.classBadge": "With a mentor",
  "access.eventBadge": "At the event",
  "access.eventPrompt": "The specialist from {specialist} will explain this task. Ask them if you need help.",
  "tutorials.title": "Learn first",
  "tutorials.lead": "Short guides and videos to get you started. Everything opens in a new tab.",
  "tutorials.open": "Open",
  "tutorials.selfTitle": "Guides for self-study",
  "tutorials.classTitle": "Guides and tips",
  "tutorials.selfLead": "Here you get explanations and tips. When you feel ready, try the quiz or the puzzle.",
  "tutorials.more": "More resources",
  "quiz.lockedTitle": "Choose a mode first",
  "quiz.lockedText": "Choose how you are joining to open the quizzes.",
  "puzzles.lockedText": "Choose how you are joining to open Puzzle Lab.",
  "profile.onboarding": "Age and choices",
  "profile.age": "Age group",
  "profile.ageJunior": "10–12 years",
  "profile.ageTeen": "13–16 years",
  "profile.choices": "My chosen topics",
  "profile.noChoices": "No topics chosen yet.",
  "profile.changeChoices": "Change age and choices",
  "profile.learningMode": "Learning mode",
  "map.credit": "Photo",
  "home.quick.specialists.title": "Meet the specialists",
  "home.quick.specialists.desc": "Real professionals in IT, games, VR and design."
});

// One plain-language explanation per theme, shown in activity details so a
// child can understand the point before reading the longer lesson.
DATA.simpleLessons = {
  "web": {
    "no": "En nettside er bygget av tre lag: HTML lager innholdet, CSS bestemmer hvordan det ser ut, og JavaScript gjør at siden kan reagere når du trykker.",
    "en": "A website is built from three layers: HTML creates the content, CSS decides how it looks, and JavaScript makes the page react when you click."
  },
  "ai": {
    "no": "Kunstig intelligens er et program som har lært av mange eksempler. Den gjetter hva som passer neste gang. Derfor kan svaret høres riktig ut selv når det er feil.",
    "en": "Artificial intelligence is a program that has learned from many examples. It guesses what fits next. That is why an answer can sound right even when it is wrong."
  },
  "gaming": {
    "no": "Et spill er en utfordring med regler. Spilleren gjør noe, spillet svarer, og det gjør at du vil prøve én gang til. Det kalles spillmekanikk.",
    "en": "A game is a challenge with rules. The player does something, the game responds, and that makes you want to try one more time. That is called a game mechanic."
  },
  "vr": {
    "no": "VR er en dataskapt verden du kan se deg rundt i. Når du beveger hodet, beveger verden seg. Da må rommet være enkelt å forstå, ellers blir du svimmel eller går deg bort.",
    "en": "VR is a computer-made world you can look around in. When you move your head, the world moves. The space must be easy to understand, or you get dizzy or lost."
  },
  "design": {
    "no": "Design skal hjelpe folk å forstå. En tydelig overskrift, nok luft og god kontrast betyr mer enn mange farger. Tenk på den som skal bruke det, ikke bare på hvordan det ser ut.",
    "en": "Design should help people understand. A clear heading, enough space and good contrast matter more than lots of colours. Think about the person using it, not just how it looks."
  }
};
Object.assign(DATA.i18n.no, { "workshop.simple": "Enkelt forklart" });
Object.assign(DATA.i18n.en, { "workshop.simple": "In plain words" });
