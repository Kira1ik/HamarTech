// Local guide used only when the site is previewed without its PHP server.
// No API, no key, no magic. Just a small keyword search.

const GUIDE_GREETING = {
  no: 'Hei! Jeg er Glint – guiden på HamarTech. Jeg kan fortelle om temaene, kartet, quizene, puslespillene, oppdragene og XP. Hva vil du vite?',
  en: 'Hi! I am Glint – the HamarTech guide. I can tell you about the themes, the map, the quizzes, the puzzles, the quests and XP. What would you like to know?',
};

function guideNormalize(text) {
  return ' ' +
    String(text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9æøå]+/g, ' ')
      .trim() +
    ' ';
}

function guideHas(text, words) {
  return words.some(word => text.includes(word));
}

function guideLink(no, en, to) {
  return { label: { no, en }, to };
}

function guideReply(no, en, links) {
  return { text: { no, en }, links: links || [] };
}

function guideThemeReply(theme) {
  const day = DATA.days[theme];
  const learnNo = day.learn
    .slice(0, 3)
    .map(item => item.no.toLowerCase())
    .join(', ');
  const learnEn = day.learn
    .slice(0, 3)
    .map(item => item.en.toLowerCase())
    .join(', ');

  return guideReply(
    `${day.day.no} er ${day.title.no}. ${day.summary.no} Du lærer blant annet ${learnNo}. Prøv quizen eller puslespillet når du vil teste deg.`,
    `${day.day.en} is ${day.title.en}. ${day.summary.en} You will learn about ${learnEn}. Try the quiz or the puzzle when you want to test yourself.`,
    [
      guideLink('Ta quizen', 'Take the quiz', '/quiz/' + theme),
      guideLink('Åpne puslespillet', 'Open the puzzle', '/puzzle-lab/' + theme),
      guideLink('Se dagen', 'View the day', '/activities?day=' + theme),
    ],
  );
}

function guideLocationReply(location) {
  const day = DATA.days[location.day];
  return guideReply(
    `${location.name.no} hører til ${day.day.no.toLowerCase()} – ${location.topic.no}. ${location.description.no} Du finner stedet på kartet. Stedet er en del av det lokale læringsnettverket.`,
    `${location.name.en} belongs to ${day.day.en} – ${location.topic.en}. ${location.description.en} You can find it on the map. The place is part of the local learning network.`,
    [
      guideLink('Åpne kartet', 'Open the map', '/explore?place=' + location.id),
      guideLink('Se dagen', 'View the day', '/activities?day=' + location.day),
    ],
  );
}

function getGuideReply(rawText) {
  const text = guideNormalize(rawText);

  const themeKeywords = {
    web: ['html', 'css', 'javascript', 'webutvikling', 'web development', 'nettside', 'website', 'web', 'kode', 'coding', 'programmering', 'programmer', 'mandag', 'monday'],
    ai: ['kunstig intelligens', 'artificial intelligence', 'maskinlaring', 'machine learning', 'chatgpt', 'prompt', 'tirsdag', 'tuesday', ' ai ', ' ki '],
    gaming: ['spillutvikling', 'game development', 'game design', 'spillmekanikk', 'game mechanic', 'gaming', 'spill', 'game', 'unity', 'onsdag', 'wednesday'],
    vr: ['virtual reality', 'virtuell virkelighet', ' vr ', ' xr ', '3d', 'torsdag', 'thursday'],
    design: ['figma', 'design', 'typografi', 'typography', 'grensesnitt', 'interface', ' ui ', 'kreativ', 'creative', 'fredag', 'friday'],
  };

  let theme = null;
  ['web', 'ai', 'gaming', 'vr', 'design'].forEach(key => {
    if (!theme && guideHas(text, themeKeywords[key])) theme = key;
  });

  let location = null;
  const locationKeywords = {
    'kulturhus-vr': ['vrinn', 'making view'],
    'bibliotek-design': ['fabelaktiv'],
    'kulturhus-game': ['game collective', 'game jam'],
    katedralskole: ['katedralskole', 'ktt', 'cathedral'],
    bibliotek: ['bibliotek', 'library', 'kodeklubben'],
  };
  Object.keys(locationKeywords).forEach(id => {
    if (!location && guideHas(text, locationKeywords[id])) location = id;
  });

  if (
    /^ (hei|hallo|hello|hi|hey|heisann|god morgen|god kveld|god dag) [!?.]* $/.test(text) ||
    (text.trim().length <= 12 && guideHas(text, ['hei', 'hallo', 'hello', 'hi']))
  ) {
    return guideReply(GUIDE_GREETING.no, GUIDE_GREETING.en, [
      guideLink('Utforsk kartet', 'Explore the map', '/explore'),
      guideLink('Se programmet', 'View the programme', '/activities?view=program'),
    ]);
  }

  if (guideHas(text, ['pamelding', 'pamelde', 'melde meg', 'melder meg', 'meld meg', 'meld pa', 'tilmelding', 'sign up', 'signup', 'sign-up', 'registration', 'enroll'])) {
    return guideReply(
      'Åpne en aktivitet og velg «Meld meg på». Bekreft at du vil delta og send skjemaet. Påmeldingen lagres på denne enheten og vises på Min side, hvor du kan trekke den.',
      'Open an activity and choose “Sign me up”. Confirm that you want to take part and submit the form. Your sign-up is saved on this device and appears on My page, where you can withdraw it.',
      [guideLink('Åpne påmelding', 'Open sign-up', theme ? '/signup/' + theme : '/activities')]
    );
  }

  if (
    guideHas(text, [
      'er du ekte',
      'ekte ai',
      'ekte ki',
      'are you real',
      'are you an ai',
      'robot',
      'hva er du laget av',
      'what are you made of',
    ])
  ) {
    return guideReply(
      'Jeg er Glint, KI-guiden på HamarTech. Jeg kan hjelpe deg med temaene, HTML, CSS, design, spill, KI og stedene i Hamar. Hva vil du utforske?',
      'I am Glint, the HamarTech AI guide. I can help with the themes, HTML, CSS, design, games, AI and places in Hamar. What would you like to explore?',
      [guideLink('Se programmet', 'View the programme', '/activities?view=program')],
    );
  }

  if (guideHas(text, ['prompt', 'prompting', 'foresporsel til ai', 'ai request'])) {
    return guideReply(
      'En god prompt har fire ting: 1) kontekst – hva handler det om? 2) et tydelig mål – hva skal KI-en gjøre? 3) format – hvor langt og hvordan skal svaret være? 4) begrensninger – hva skal den ikke gjøre? Eksempel: «Lag en plan for en 8-minutters skolepresentasjon om Hamar for 10. trinn, delt i innledning, tre hoveddeler og avslutning.»',
      'A good prompt has four things: 1) context – what is it about? 2) a clear goal – what should the AI do? 3) format – how long and in what shape should the answer be? 4) constraints – what should it not do? Example: “Make a plan for an 8-minute school presentation about Hamar for year 10, divided into an introduction, three main parts and a conclusion.”',
      [
        guideLink('KI-prompt-puslespill', 'AI prompt puzzle', '/puzzle-lab/ai'),
        guideLink('Ta KI-quizzen', 'Take the AI quiz', '/quiz/ai'),
      ],
    );
  }

  if (location) {
    const found = DATA.locations.find(item => item.id === location);
    if (found) return guideLocationReply(found);
  }

  if (guideHas(text, ['hva er hamartech', 'what is hamartech', 'om hamartech', 'about hamartech', 'digital playground'])) {
    return guideReply(
      'HamarTech Digital Playground er en konseptside for et digitalt ungdomstilbud i Hamar. Her kan du utforske et kart over stedene i programmet, følge fem temaer, ta quiz, løse puslespill, snakke med meg og samle XP. Alt henger sammen: tema → sted → aktivitet → XP → prestasjoner.',
      'HamarTech Digital Playground is a concept site for a digital youth programme in Hamar. You can explore a map of the programme venues, follow five themes, take quizzes, solve puzzles, talk to me and collect XP. Everything connects: theme → place → activity → XP → achievements.',
      [
        guideLink('Se programmet', 'View the programme', '/activities?view=program'),
        guideLink('Utforsk kartet', 'Explore the map', '/explore'),
      ],
    );
  }

  if (
    guideHas(text, [
      'tidspunkt',
      'klokken',
      'klokkeslett',
      'schedule',
      'timeplan',
      'nar starter',
      'nar er',
      'nar gar',
      'hamartech 2027',
      'kursdag',
      'programmet',
      'program for uka',
      'program for the week',
      'ukesprogram',
      'hva skjer',
      'hvilke dager',
      'which days',
      'when does',
      'when is',
      'when are',
      'opening hours',
      'schedule',
      'larer',
      'teacher',
    ])
  ) {
    return guideReply(
      'HamarTech 2027 går over fem dager i Hamar. Mandag: åpning 09:30–10:00 på Hamar bibliotek, deretter webverksted 10:00–13:00 på Hamar bibliotek. Tirsdag: KI og prompt 10:00–13:00 på Hamar katedralskole / KTT. Onsdag: game jam 10:00–13:00 på Hamar Kulturhus. Torsdag: VR 10:00–13:00 på Hamar Kulturhus. Fredag: designverksted 10:00–13:00 på Hamar bibliotek, deretter avslutning med foredrag og visning 13:00–14:00. Alt utstyr får du på stedet. Hele programmet ligger under «Program for uka».',
      'HamarTech 2027 runs for five days in Hamar. Monday: opening 09:30–10:00 at Hamar Library, then the web workshop 10:00–13:00 at Hamar Library. Tuesday: AI and prompting 10:00–13:00 at Hamar Cathedral School / KTT. Wednesday: game jam 10:00–13:00 at Hamar Kulturhus. Thursday: VR 10:00–13:00 at Hamar Kulturhus. Friday: design workshop 10:00–13:00 at Hamar Library, then the closing with talks and a showcase 13:00–14:00. All equipment is provided on site. The full programme is under “Programme for the week”.',
      [
        guideLink('Se programmet', 'View the programme', '/activities?view=program'),
        guideLink('Utforsk kartet', 'Explore the map', '/explore'),
      ],
    );
  }

  if (theme) return guideThemeReply(theme);

  if (guideHas(text, ['oppdrag', 'quest', 'digitalt oppdrag', 'digital quest'])) {
    return guideReply(
      'Det finnes sju digitale oppdrag. De fullføres automatisk når du faktisk gjør handlingen – for eksempel å åpne et sted på kartet, utforske et tema, fullføre en quiz eller løse et puslespill. Hvert oppdrag gir 10–20 XP og kan bare fullføres én gang.',
      'There are seven digital quests. They complete automatically when you actually do the action – for example opening a place on the map, exploring a theme, completing a quiz or solving a puzzle. Each quest gives 10–20 XP and can only be completed once.',
      [
        guideLink('Se oppdragene', 'See the quests', '/quests'),
        guideLink('Utforsk kartet', 'Explore the map', '/explore'),
      ],
    );
  }

  if (guideHas(text, ['puslelab', 'puslespill', 'puzzle', 'puzzles', 'pusle'])) {
    return guideReply(
      'Puslelab har fem temapuslespill: HTML-struktur, KI-prompt, spillogikk, 3D-rom og grensesnittbyggeren. Du trykker brikkene på plass – ingen drag-and-drop, så det fungerer på mobil. Hvert puslespill gir 30 XP første gang, og et hint koster 10 XP.',
      'Puzzle Lab has five theme puzzles: HTML structure, AI prompt, game logic, 3D space and the interface builder. You tap blocks into place – no drag-and-drop, so it works on mobile. Each puzzle gives 30 XP the first time, and a hint costs 10 XP.',
      [
        guideLink('Åpne Puslelab', 'Open Puzzle Lab', '/puzzle-lab'),
        guideLink('Ta en quiz først', 'Take a quiz first', '/quiz'),
      ],
    );
  }

  if (guideHas(text, ['quiz', 'quizer', 'sporsmal', 'questions', 'test meg', 'test me'])) {
    return guideReply(
      'Det finnes seks quizzer: fem temaer og én blandet quiz. Hver quiz har fem spørsmål med fire svar, forklaring og et resultat. Du får 10 XP per riktige svar første gang du fullfører en quiz, maksimalt 50 XP. Repriser oppdaterer beste resultat, men gir ikke ny XP.',
      'There are six quizzes: five themes and one mixed quiz. Each quiz has five questions with four answers, an explanation and a result. You earn 10 XP per correct answer the first time you complete a quiz, up to 50 XP. Replays update your best result but do not give new XP.',
      [
        guideLink('Velg en quiz', 'Choose a quiz', '/quiz'),
        guideLink('Se profilen', 'See your profile', '/profile'),
      ],
    );
  }

  if (guideHas(text, ['kart', 'map', 'kartet', 'steder', 'places', 'hvor ligger', 'where is', 'kulturhus'])) {
    return guideReply(
      'Kartet viser hvor hver dag foregår: Hamar bibliotek (mandag og fredag), Hamar katedralskole / KTT (tirsdag) og Hamar kulturhus (onsdag og torsdag). Velg et sted for å se aktiviteten, melde deg på eller åpne Google Maps. Alle oppdrag kan fullføres digitalt.',
      'The map shows where each day takes place: Hamar Library (Monday and Friday), Hamar Cathedral School / KTT (Tuesday) and Hamar Kulturhus (Wednesday and Thursday). Choose a place to see its activity, sign up or open Google Maps. All quests can be completed digitally.',
      [guideLink('Åpne kartet', 'Open the map', '/explore')],
    );
  }

  if (guideHas(text, ['xp', 'niva', 'level', 'poeng', 'points', 'progresjon', 'progress'])) {
    return guideReply(
      'XP er den felles progresjonen din. Du får 10 XP per riktige svar i en quiz første gang (maks 50), 30 XP for å løse et temapuslespill første gang, og 10–20 XP for hvert fullførte oppdrag. Hvert nivå krever 100 XP. Alt lagres som gjest i localStorage på denne enheten.',
      'XP is your shared progress. You earn 10 XP per correct quiz answer the first time (up to 50), 30 XP for solving a theme puzzle the first time, and 10–20 XP for each completed quest. Each level requires 100 XP. Everything is saved as a guest in localStorage on this device.',
      [guideLink('Se profilen din', 'See your profile', '/profile')],
    );
  }

  if (guideHas(text, ['profil', 'min side', 'profile', 'lagring', 'localstorage', 'storage', 'konto', 'account', 'logg inn', 'login', 'log in'])) {
    return guideReply(
      'Min side viser kallenavn, alder, temaer, XP, prestasjoner og påmeldinger. Alt lagres i denne nettleseren – du trenger ingen konto. Du kan endre valgene eller nullstille fremgangen fra profilen.',
      'My page shows your nickname, age, themes, XP, achievements and sign-ups. Everything is saved in this browser – no account is needed. You can change your choices or reset progress from your profile.',
      [guideLink('Gå til Min side', 'Go to My page', '/profile')],
    );
  }

  if (
    guideHas(text, [
      'passer for meg',
      'anbefal',
      'recommend',
      'hva bor jeg gjore',
      'what should i do',
      'hvilken aktivitet',
      'which activity',
      'where to start',
      'hvor skal jeg starte',
    ])
  ) {
    return guideReply(
      'Det kommer an på hva du liker! Vil du bygge nettsider? Start med webutvikling på mandag. Er du nysgjerrig på KI? Ta tirsdag. Liker du spill? Onsdag er din dag. Vil du teste VR? Gå til torsdag. Elsker du design? Fredag venter. Skriv gjerne et av ordene, så anbefaler jeg en konkret aktivitet.',
      'It depends on what you enjoy! Want to build websites? Start with web development on Monday. Curious about AI? Take Tuesday. Love games? Wednesday is your day. Want to try VR? Go to Thursday. Love design? Friday is waiting. Write one of those words and I will recommend a specific activity.',
      [
        guideLink('Se alle aktiviteter', 'See all activities', '/activities'),
        guideLink('Ta en quiz', 'Take a quiz', '/quiz'),
      ],
    );
  }

  if (guideHas(text, ['hjelp', 'help', 'hva kan du', 'what can you do', 'hvordan fungerer siden', 'how does the site work', 'oversikt', 'overview'])) {
    return guideReply(
      'Jeg kan hjelpe deg med fem ting: 1) forklare de fem temaene (web, KI, spill, VR og design), 2) finne steder på kartet, 3) anbefale quizzer og puslespill, 4) forklare XP, nivåer og oppdrag, og 5) vise vei til profilen. Prøv for eksempel «Jeg vil lære HTML», «Hva er en god prompt?» eller «Hvilken aktivitet passer for meg?».',
      'I can help with five things: 1) explain the five themes (web, AI, gaming, VR and design), 2) find places on the map, 3) recommend quizzes and puzzles, 4) explain XP, levels and quests, and 5) point you to your profile. Try “I want to learn HTML”, “What makes a good prompt?” or “Which activity suits me?”.',
      [
        guideLink('Utforsk kartet', 'Explore the map', '/explore'),
        guideLink('Se programmet', 'View the programme', '/activities?view=program'),
      ],
    );
  }

  if (guideHas(text, ['takk', 'thanks', 'thank you', 'tusen takk'])) {
    return guideReply(
      'Bare hyggelig! Lykke til med utforskningen. Du finner alltid veien videre gjennom menyen – og jeg står her når du trenger et hint.',
      'You are welcome! Good luck exploring. You can always find your way through the menu – and I will be here when you need a hint.',
      [guideLink('Fortsett på kartet', 'Continue on the map', '/explore')],
    );
  }

  return guideReply(
    'Det er litt utenfor det jeg vet mest om. Jeg er guiden for HamarTech, så jeg er best på temaene, kartet, quizene, puslespillene, oppdragene og XP. Prøv et av de foreslåtte spørsmålene, eller spør om HTML, KI, spill, VR eller design.',
    'That is a little outside what I know best. I am the HamarTech guide, so I am at my best with the themes, the map, the quizzes, the puzzles, the quests and XP. Try one of the suggested questions, or ask about HTML, AI, games, VR or design.',
    [
      guideLink('Se programmet', 'View the programme', '/activities?view=program'),
      guideLink('Velg en quiz', 'Choose a quiz', '/quiz'),
    ],
  );
}
