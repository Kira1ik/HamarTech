<?php
// HamarTech simple API.
// This one file does three small jobs:
// 1. answers the Glint chat bot,
// 2. creates and logs in user accounts,
// 3. saves progress for a logged-in user.
//
// Plain PHP with SQLite (PDO) when available and private JSON file storage as
// a fallback. OpenAI is called server-side.

declare(strict_types=1);

// PHP warnings must never end up inside the JSON response.
ini_set('display_errors', '0');

// str_contains() is missing on PHP 7.x hosts.
if (!function_exists('str_contains')) {
    function str_contains(string $haystack, string $needle): bool
    {
        return $needle === '' || strpos($haystack, $needle) !== false;
    }
}

$config = require __DIR__ . '/config.php';
require_once __DIR__ . '/storage.php';

// A session is a normal PHP login cookie.
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'samesite' => 'Lax',
    ]);
    session_start();
}
if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

// ------------------------------------------------------------------ helpers

function send_json(array $data, int $status = 200): void
{
    $data['csrfToken'] = $_SESSION['csrf'] ?? '';
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function read_json_body(): array
{
    if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 220000) {
        send_json(['ok' => false, 'error' => 'size'], 413);
    }
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function find_user(string $username): ?array
{
    $key = strtolower($username);
    return hamartech_storage_read(static function (array &$data) use ($key): ?array {
        $user = $data['users'][$key] ?? null;
        if (!is_array($user)) return null;
        $user['createdAt'] = $user['createdAt'] ?? '';
        $user['progress'] = is_array($user['progress'] ?? null) ? $user['progress'] : null;
        return $user;
    });
}

function user_enrollments(string $username): array
{
    $key = strtolower($username);
    return hamartech_storage_read(static function (array &$data) use ($key): array {
        $items = array_values(array_filter($data['enrollments'], static function ($item) use ($key): bool {
            return is_array($item) && strtolower((string) ($item['username'] ?? '')) === $key;
        }));
        usort($items, static function (array $a, array $b): int {
            return strcmp((string) ($a['created_at'] ?? ''), (string) ($b['created_at'] ?? ''))
                ?: strcmp((string) ($a['theme'] ?? ''), (string) ($b['theme'] ?? ''));
        });
        return array_values(array_map(static fn(array $item): string => (string) ($item['theme'] ?? ''), $items));
    });
}

function mail_is_configured(): bool
{
    global $config;
    return filter_var($config['notification_email'], FILTER_VALIDATE_EMAIL)
        && filter_var($config['from_email'], FILTER_VALIDATE_EMAIL)
        && !preg_match('/[\r\n]/', $config['notification_email'] . $config['from_email']);
}

function notify_organizer(int $eventId, string $username, string $theme, string $action): void
{
    global $config;
    if (!mail_is_configured()) return;
    $labels = ['web' => 'Web', 'ai' => 'AI', 'gaming' => 'Gaming', 'vr' => 'VR', 'design' => 'Design'];
    $subject = 'HamarTech: ' . ($action === 'enroll' ? 'new registration' : 'registration cancelled');
    $message = "Participant nickname: $username\nActivity: " . $labels[$theme] .
        "\nAction: $action\nTime (UTC): " . gmdate('Y-m-d H:i') .
        "\n\nOpen your HamarTech organizer dashboard to see all registrations.\n";
    $headers = [
        'From' => $config['from_email'],
        'Content-Type' => 'text/plain; charset=UTF-8',
    ];
    // mail() needs a configured host mail system. Acceptance is NOT delivery.
    $accepted = false;
    try {
        $accepted = @mail($config['notification_email'], $subject, $message, $headers);
    } catch (Throwable $error) {
        error_log('HamarTech mail: sending unavailable');
    }
    hamartech_storage_update(static function (array &$data) use ($accepted, $eventId): void {
        foreach ($data['registration_events'] as &$event) {
            if ((int) ($event['id'] ?? 0) === $eventId) {
                $event['mail_state'] = $accepted ? 'accepted' : 'failed';
                break;
            }
        }
        unset($event);
    });
}

function organizer_authenticated(): bool
{
    global $config;
    return $config['admin_password_hash'] !== ''
        && isset($_SESSION['organizer'])
        && hash_equals(hash('sha256', $config['admin_password_hash']), (string) $_SESSION['organizer']);
}

function rate_limit(string $action, int $maxAttempts = 12): void
{
    // Store only a short-lived hash, never a plain-text IP address.
    $key = hash('sha256', $action . ($_SERVER['REMOTE_ADDR'] ?? '') . gmdate('Y-m-d'));
    $now = time();
    $count = hamartech_storage_update(static function (array &$data) use ($key, $now): int {
        foreach ($data['attempts'] as $attemptKey => $attempt) {
            if (!is_array($attempt) || (int) ($attempt['started'] ?? 0) < $now - 900) {
                unset($data['attempts'][$attemptKey]);
            }
        }
        $current = $data['attempts'][$key] ?? ['count' => 0, 'started' => $now];
        $current['count'] = (int) ($current['count'] ?? 0) + 1;
        $current['started'] = (int) ($current['started'] ?? $now);
        $data['attempts'][$key] = $current;
        return $current['count'];
    });
    if ($count > $maxAttempts) {
        header('Retry-After: 900');
        send_json(['ok' => false, 'error' => 'rate'], 429);
    }
}

function logged_in_user(): ?array
{
    if (!isset($_SESSION['user'])) {
        return null;
    }
    return find_user((string) $_SESSION['user']);
}

function public_user(array $user): array
{
    return [
        'username' => (string) ($user['username'] ?? ''),
        'nickname' => (string) ($user['nickname'] ?? ''),
        'ageGroup' => (string) ($user['ageGroup'] ?? ''),
        'createdAt' => (string) ($user['createdAt'] ?? ''),
    ];
}

function lower_text(string $text): string
{
    $text = str_replace(['Æ', 'Ø', 'Å'], ['æ', 'ø', 'å'], $text);
    return strtolower($text);
}

function has_word(string $text, array $words): bool
{
    foreach ($words as $word) {
        // Long words can be part of another word (kart -> kartet).
        if (strlen($word) >= 4) {
            if (strpos($text, $word) !== false) {
                return true;
            }
            continue;
        }
        // Short words need a real word boundary (ai, js, vr, ki).
        $pattern = '/(?<![a-zæøå])' . preg_quote($word, '/') . '(?![a-zæøå])/u';
        if (preg_match($pattern, $text) === 1) {
            return true;
        }
    }
    return false;
}

function short_text(string $text, int $max): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($text, 0, $max, 'UTF-8');
    }
    if (preg_match_all('/./us', $text, $matches)) {
        return implode('', array_slice($matches[0], 0, $max));
    }
    return substr($text, 0, $max);
}

// --------------------------------------------------------------- chat bot

function bot_reply(string $message, string $lang): array
{
    $text = lower_text($message);
    $en = $lang === 'en';

    if (has_word($text, ['hei', 'hallo', 'hello', 'hi', 'hey', 'god morgen'])) {
        return [
            'text' => $en
                ? 'Hi! I am Glint, the small guide on HamarTech. Ask me about HTML, CSS, JavaScript, AI, the quiz, the puzzle lab, the map, the programme, quests or your profile.'
                : 'Hei! Jeg er Glint, den lille guiden på HamarTech. Spør meg om HTML, CSS, JavaScript, KI, quiz, puslelab, kartet, programmet, oppdrag eller profilen din.',
            'links' => [
                ['to' => '/explore', 'label' => $en ? 'Open the map' : 'Åpne kartet'],
                ['to' => '/quests', 'label' => $en ? 'See quests' : 'Se oppdrag'],
            ],
        ];
    }

    if (has_word($text, ['hva kan du', 'hjelp', 'help', 'what can you do', 'hvem er du', 'who are you'])) {
        return [
            'text' => $en
                ? 'I can explain the topics on HamarTech, give small hints, and point you to the right page. Ask me about HTML, CSS, JavaScript, AI, the activities, map, quizzes or your profile.'
                : 'Jeg kan forklare temaene på HamarTech, gi små hint og vise deg til riktig side. Spør meg om HTML, CSS, JavaScript, KI, aktivitetene, kartet, quiz eller profilen din.',
            'links' => [
                ['to' => '/quiz', 'label' => $en ? 'Take a quiz' : 'Ta en quiz'],
                ['to' => '/puzzle-lab', 'label' => $en ? 'Open Puzzle Lab' : 'Åpne puslelab'],
                ['to' => '/activities?view=program', 'label' => $en ? 'See the programme' : 'Se programmet'],
            ],
        ];
    }

    if (has_word($text, ['html', 'nettside', 'website', 'web page', 'webpage'])) {
        return [
            'text' => $en
                ? 'HTML is the skeleton of a web page. You use tags such as <h1>, <p>, <a> and <img>. A page starts with <!DOCTYPE html>, then <html>, <head> and <body>. Try the web quiz to test it.'
                : 'HTML er skjelettet på en nettside. Du bruker tagger som <h1>, <p>, <a> og <img>. En side starter med <!DOCTYPE html>, så <html>, <head> og <body>. Prøv webquizzen for å teste det.',
            'links' => [
                ['to' => '/quiz/web', 'label' => $en ? 'Take the web quiz' : 'Ta webquiz'],
                ['to' => '/puzzle-lab/web', 'label' => $en ? 'HTML puzzle' : 'HTML-puslespill'],
            ],
        ];
    }

    if (has_word($text, ['css', 'style', 'stil', 'farge', 'color', 'font', 'layout'])) {
        return [
            'text' => $en
                ? 'CSS is the styling. It chooses colours, fonts, spacing and layout. A simple rule looks like this: h1 { color: hotpink; font-size: 40px; }. The web puzzle on the site practises HTML structure, and CSS makes it look good.'
                : 'CSS er stylingen. Det velger farger, skrift, avstand og layout. En enkel regel ser slik ut: h1 { color: hotpink; font-size: 40px; }. Web-puslespillet på siden trener HTML-struktur, og CSS gjør det fint.',
            'links' => [
                ['to' => '/activities?day=web', 'label' => $en ? 'Web day' : 'Web-dagen'],
                ['to' => '/quiz/web', 'label' => $en ? 'Web quiz' : 'Webquiz'],
            ],
        ];
    }

    if (has_word($text, ['javascript', 'js', 'funksjon', 'function', 'kode', 'code', 'programmer'])) {
        return [
            'text' => $en
                ? 'JavaScript makes the page do something. It can react to a click, change text, save progress and run a quiz. Example: button.addEventListener("click", function () { alert("Hi!"); });'
                : 'JavaScript får siden til å gjøre noe. Det kan reagere på klikk, endre tekst, lagre fremgang og kjøre en quiz. Eksempel: button.addEventListener("click", function () { alert("Hei!"); });',
            'links' => [
                ['to' => '/quiz/web', 'label' => $en ? 'Test your code knowledge' : 'Test kodekunnskapen'],
                ['to' => '/puzzle-lab/web', 'label' => $en ? 'Try the web puzzle' : 'Prøv web-puslespillet'],
            ],
        ];
    }

    if (has_word($text, ['ki', 'ai', 'kunstig intelligens', 'artificial intelligence', 'prompt', 'chatgpt', 'maskinlæring', 'machine learning'])) {
        return [
            'text' => $en
                ? 'AI means artificial intelligence. A good prompt is short and clear: say what you want, who it is for, and what form the answer should have. Example: "Write 5 short quiz questions about HTML for beginners."'
                : 'KI betyr kunstig intelligens. En god prompt er kort og tydelig: si hva du vil, hvem det er for, og hvilken form svaret skal ha. Eksempel: «Skriv 5 korte quizspørsmål om HTML for nybegynnere.»',
            'links' => [
                ['to' => '/activities?day=ai', 'label' => $en ? 'AI day' : 'KI-dagen'],
                ['to' => '/quiz/ai', 'label' => $en ? 'AI quiz' : 'KI-quiz'],
            ],
        ];
    }

    if (has_word($text, ['quiz', 'spørsmål', 'question', 'test', 'score', 'poeng'])) {
        return [
            'text' => $en
                ? 'Each quiz has 5 questions. A correct answer gives 10 XP the first time. You can retry, but XP is only given once per topic. Your best result is saved on your profile.'
                : 'Hver quiz har 5 spørsmål. Riktig svar gir 10 XP første gang. Du kan prøve igjen, men XP gis bare én gang per tema. Beste resultat lagres på profilen din.',
            'links' => [
                ['to' => '/quiz', 'label' => $en ? 'Choose a quiz' : 'Velg quiz'],
                ['to' => '/quests', 'label' => $en ? 'See quests' : 'Se oppdrag'],
            ],
        ];
    }

    if (has_word($text, ['pusle', 'puzzle', 'oppgave', 'hint', 'puslespill'])) {
        return [
            'text' => $en
                ? 'Puzzle Lab has three kinds of tasks: order, choice and placement. A hint costs 10 XP. You can retry as many times as you want. Solving a puzzle gives XP and can complete a quest.'
                : 'Puslelaben har tre typer oppgaver: rekkefølge, valg og plassering. Et hint koster 10 XP. Du kan prøve så mange ganger du vil. Å løse et puslespill gir XP og kan fullføre et oppdrag.',
            'links' => [
                ['to' => '/puzzle-lab', 'label' => $en ? 'Open Puzzle Lab' : 'Åpne puslelab'],
                ['to' => '/quests', 'label' => $en ? 'Quest overview' : 'Oppdragsoversikt'],
            ],
        ];
    }

    if (has_word($text, ['kart', 'map', 'hamar', 'sted', 'place', 'location', 'kulturhus', 'bibliotek', 'library', 'katedralskole'])) {
        return [
            'text' => $en
                ? 'The map shows where each day takes place: Hamar Library (Monday and Friday), Hamar Cathedral School / KTT (Tuesday) and Hamar Kulturhus (Wednesday and Thursday). Select a place to see its activity, sign up, or open Google Maps. You can also finish quests without travelling.'
                : 'Kartet viser hvor hver dag foregår: Hamar bibliotek (mandag og fredag), Hamar katedralskole / KTT (tirsdag) og Hamar kulturhus (onsdag og torsdag). Velg et sted for å se aktiviteten, melde deg på eller åpne Google Maps. Du kan også fullføre oppdrag uten å reise.',
            'links' => [
                ['to' => '/explore', 'label' => $en ? 'Explore the map' : 'Utforsk kartet'],
            ],
        ];
    }

    if (has_word($text, ['påmeld', 'pameld', 'melde meg', 'registration', 'sign up'])) {
        return [
            'text' => $en
                ? 'Open an activity and choose Sign me up. Confirm that you want to take part and submit the form. Your sign-up is saved on this device and appears on My page, where you can withdraw it.'
                : 'Åpne en aktivitet og velg Meld meg på. Bekreft at du vil delta og send skjemaet. Påmeldingen lagres på denne enheten og vises på Min side, hvor du kan trekke den.',
            'links' => [
                ['to' => '/activities', 'label' => $en ? 'Choose an activity' : 'Velg aktivitet'],
                ['to' => '/profile', 'label' => $en ? 'My sign-ups' : 'Mine påmeldinger'],
            ],
        ];
    }

    if (has_word($text, ['program', 'aktivitet', 'activity', 'dag', 'day', 'mandag', 'monday', 'tirsdag', 'tuesday', 'onsdag', 'wednesday', 'torsdag', 'thursday', 'fredag', 'friday'])) {
        return [
            'text' => $en
                ? 'HamarTech 2027 runs for five days in Hamar. Monday: opening 09:30–10:00 at Hamar Library, then the web workshop 10:00–13:00 at Hamar Library. Tuesday: AI and prompting 10:00–13:00 at Hamar Cathedral School / KTT. Wednesday: game jam 10:00–13:00 at Hamar Kulturhus. Thursday: VR 10:00–13:00 at Hamar Kulturhus. Friday: design workshop 10:00–13:00 at Hamar Library, then the closing with talks and a showcase 13:00–14:00. All equipment is provided on site. Open the programme for places and partners.'
                : 'HamarTech 2027 går over fem dager i Hamar. Mandag: åpning 09:30–10:00 på Hamar bibliotek, deretter webverksted 10:00–13:00 på Hamar bibliotek. Tirsdag: KI og prompt 10:00–13:00 på Hamar katedralskole / KTT. Onsdag: game jam 10:00–13:00 på Hamar Kulturhus. Torsdag: VR 10:00–13:00 på Hamar Kulturhus. Fredag: designverksted 10:00–13:00 på Hamar bibliotek, deretter avslutning med foredrag og visning 13:00–14:00. Alt utstyr får du på stedet. Åpne programmet for steder og partnere.',
            'links' => [
                ['to' => '/activities?view=program', 'label' => $en ? 'Open the programme' : 'Åpne programmet'],
            ],
        ];
    }

    if (has_word($text, ['oppdrag', 'quest', 'xp', 'belønning', 'reward', 'nivå', 'level'])) {
        return [
            'text' => $en
                ? 'Quests complete automatically when you actually do the action: open a place, take a quiz, solve a puzzle or ask me a question. XP fills the level bar. Every 100 XP gives a new level.'
                : 'Oppdrag fullføres automatisk når du faktisk gjør handlingen: åpner et sted, tar en quiz, løser et puslespill eller spør meg. XP fyller nivålinjen. Hver 100 XP gir et nytt nivå.',
            'links' => [
                ['to' => '/quests', 'label' => $en ? 'See all quests' : 'Se alle oppdrag'],
                ['to' => '/profile', 'label' => $en ? 'Open my page' : 'Åpne min side'],
            ],
        ];
    }

    if (has_word($text, ['prestasjon', 'achievement', 'badge', 'merke'])) {
        return [
            'text' => $en
                ? 'Achievements are small badges for things such as your first quest, a good quiz result or solving a puzzle. They unlock automatically. You can see all of them on My page.'
                : 'Prestasjoner er små merker for ting som det første oppdraget, et godt quizresultat eller å løse et puslespill. De låses opp automatisk. Du ser alle på Min side.',
            'links' => [
                ['to' => '/profile', 'label' => $en ? 'See achievements' : 'Se prestasjoner'],
            ],
        ];
    }

    if (has_word($text, ['konto', 'account', 'logg inn', 'logge', 'logge inn', 'login', 'log in', 'passord', 'password', 'brukernavn', 'username', 'registrer', 'register', 'innlogging'])) {
        return [
            'text' => $en
                ? 'You do not need an account. Your nickname, choices, XP, achievements and sign-ups are saved in this browser. Open My page to change your choices, withdraw a sign-up or reset progress.'
                : 'Du trenger ingen konto. Kallenavn, valg, XP, prestasjoner og påmeldinger lagres i denne nettleseren. Åpne Min side for å endre valgene, trekke en påmelding eller nullstille fremgangen.',
            'links' => [
                ['to' => '/profile', 'label' => $en ? 'Go to My page' : 'Gå til Min side'],
            ],
        ];
    }

    if (has_word($text, ['vr', 'virtuell', 'virtual reality', 'briller', 'headset'])) {
        return [
            'text' => $en
                ? 'VR means virtual reality. You wear a headset and see a computer-generated world. On the VR day you can try a small placement puzzle where you put objects in the right spots.'
                : 'VR betyr virtuell virkelighet. Du har på deg briller og ser en dataskapt verden. På VR-dagen kan du prøve et lite plasseringspuslespill der du setter objekter på riktige steder.',
            'links' => [
                ['to' => '/activities?day=vr', 'label' => $en ? 'VR day' : 'VR-dagen'],
                ['to' => '/puzzle-lab/vr', 'label' => $en ? 'VR puzzle' : 'VR-puslespill'],
            ],
        ];
    }

    if (has_word($text, ['spill', 'gaming', 'game', 'spiller'])) {
        return [
            'text' => $en
                ? 'Gaming is about games and game design. A game needs a goal, rules, feedback and a challenge. The gaming quiz and puzzle on this site are small examples of that.'
                : 'Gaming handler om spill og spilldesign. Et spill trenger et mål, regler, tilbakemelding og en utfordring. Gaming-quizzen og puslespillet på denne siden er små eksempler på det.',
            'links' => [
                ['to' => '/activities?day=gaming', 'label' => $en ? 'Gaming day' : 'Gaming-dagen'],
                ['to' => '/quiz/gaming', 'label' => $en ? 'Gaming quiz' : 'Gaming-quiz'],
            ],
        ];
    }

    if (has_word($text, ['design', 'ux', 'ui', 'brukervennlig', 'usability'])) {
        return [
            'text' => $en
                ? 'Design is not only colours. Good design makes a page easy to read and use: clear headings, enough space, good contrast and buttons that look like buttons. Try the design quiz to test it.'
                : 'Design er ikke bare farger. God design gjør en side lett å lese og bruke: tydelige overskrifter, nok plass, god kontrast og knapper som ser ut som knapper. Prøv design-quizzen for å teste det.',
            'links' => [
                ['to' => '/activities?day=design', 'label' => $en ? 'Design day' : 'Design-dagen'],
                ['to' => '/quiz/design', 'label' => $en ? 'Design quiz' : 'Design-quiz'],
            ],
        ];
    }

    if (has_word($text, ['takk', 'thanks', 'thank you', 'tusen takk'])) {
        return [
            'text' => $en ? 'You are welcome! Good luck on the playground.' : 'Bare hyggelig! Lykke til på lekeplassen.',
            'links' => [],
        ];
    }

    if (has_word($text, ['ha det', 'bye', 'goodbye', 'farvel'])) {
        return [
            'text' => $en ? 'See you later! Your progress is saved in this browser.' : 'Ha det! Fremgangen din er lagret i denne nettleseren.',
            'links' => [],
        ];
    }

    return [
        'text' => $en
            ? 'I am not sure about that one. I can answer about HTML, CSS, JavaScript, AI, the quiz, Puzzle Lab, the map, the programme, quests, achievements and your profile. Try one of those words.'
            : 'Det er jeg ikke helt sikker på. Jeg kan svare om HTML, CSS, JavaScript, KI, quiz, puslelab, kartet, programmet, oppdrag, prestasjoner og profilen din. Prøv et av de ordene.',
        'links' => [
            ['to' => '/quiz', 'label' => $en ? 'Take a quiz' : 'Ta en quiz'],
            ['to' => '/explore', 'label' => $en ? 'Explore the map' : 'Utforsk kartet'],
            ['to' => '/quests', 'label' => $en ? 'See quests' : 'Se oppdrag'],
        ],
    ];
}


// --------------------------------------------------------- external AI guide

/**
 * Sends only the recent chat turns to OpenAI. The API key never leaves PHP.
 * Returns null when no key is configured or the provider cannot be reached;
 * the caller can then use the built-in HamarTech guide as a fallback.
 */
function openai_bot_reply(array $history, string $message, string $lang, string $ageGroup = '', string $accessMode = ''): array
{
    global $config;
    $apiKey = trim((string) ($config['ai_api_key'] ?? ''));
    if ($apiKey === '') return ['error' => 'missing_key'];

    $conversation = [];
    foreach (array_slice($history, -10) as $turn) {
        if (!is_array($turn)) continue;
        $role = ($turn['role'] ?? '') === 'guide' || ($turn['role'] ?? '') === 'assistant'
            ? 'assistant'
            : (($turn['role'] ?? '') === 'user' ? 'user' : '');
        $content = is_string($turn['text'] ?? null) ? trim($turn['text']) : '';
        if ($role === '' || $content === '') continue;
        $conversation[] = ['role' => $role, 'content' => short_text($content, 500)];
    }

    $last = end($conversation);
    if (!$last || $last['role'] !== 'user' || $last['content'] !== $message) {
        $conversation[] = ['role' => 'user', 'content' => short_text($message, 500)];
    }
    if (!$conversation) return ['error' => 'empty_message'];

    $languageInstruction = $lang === 'en' ? 'Reply in clear, natural English.' : 'Svar på naturlig og tydelig norsk bokmål.';
    $ageInstruction = $ageGroup === 'junior'
        ? 'The user is 10–12 years old. Use very simple words and short sentences. Explain every difficult word. Use one small example from games, school or everyday life. Keep the answer under about 120 words.'
        : 'The user is 13–16 years old. You may use technical words, but explain them briefly. Be precise and give one concrete example. Keep the answer under about 220 words.';
    $siteFacts = 'Known facts you must follow: HamarTech 2027 is a hybrid event in Hamar, Norway, for young people aged 10–16. It builds on Hamar being a UNESCO Creative City of Media Arts and combines physical workshops with this digital playground website, where learners can start at home or with a friend and earn XP on their own device. '
        . 'The programme: Monday 09:30–10:00 opening at Hamar Library (Hamar Municipality and all partners); Monday 10:00–13:00 web workshop "build your own player card" at Hamar Library (Kodeklubben); Tuesday 10:00–13:00 AI workshop "become a prompt detective" at Hamar Cathedral School / KTT; Wednesday 10:00–13:00 game jam "make a small game" at Hamar Kulturhus (Hamar Game Collective); Thursday 10:00–13:00 VR workshop "build a virtual exhibition" at Hamar Kulturhus (VRINN); Friday 10:00–13:00 design workshop "make a poster that works" at Hamar Library (Fabelaktiv); Friday 13:00–14:00 closing with talks and a showcase of what participants made, at Hamar Library. '
        . 'Partners: Hamar Municipality, Kodeklubben, Hamar Cathedral School / KTT, Hamar Game Collective, VRINN and Fabelaktiv. The Explore Hamar map shows the same venues as the programme: Hamar Library (Monday web and Friday design), Hamar Cathedral School / KTT (Tuesday AI) and Hamar Kulturhus (Wednesday game jam and Thursday VR). The home page section "Møt spesialistene" presents local specialist organisations with their own addresses, for example PARK for VRINN; those are the partners own bases and not the event venues. '
        . 'All equipment and materials are provided on site; participants never need to bring paper, computers or other gear. The five themes are web, AI, gaming, VR and design. Taking part is free and no prior experience is needed. The programme gives weekdays and times but no calendar dates (day, month or year), and the site gives no ticket prices or sign-up deadlines, so never invent those; for the days and times use the programme above. If you are unsure, say so and point to the Programme for the week or My page instead of inventing details. ';
    $siteStructure = 'How the site is organised (use these Norwegian page names when replying in Norwegian): Utforsk Hamar = the map [#/explore]; Aktiviteter = the five theme cards with three steps and a mini challenge, plus the Programme for the week [#/activities, #/activities?view=program, and one theme with #/activities?day=web|ai|gaming|vr|design]; Quiz [#/quiz, and #/quiz/web|ai|gaming|vr|design|mixed] has 5 questions per quiz and gives 10 XP per correct answer; Puslelab (Puzzle Lab) [#/puzzle-lab, and #/puzzle-lab/web|ai|gaming|vr|design] has one puzzle per theme worth 30 XP the first time, and a hint costs 10 XP; KI-guide is this chat with you, Glint; Oppdrag = quests [#/quests]; Min side = My page with profile, XP and sign-ups [#/profile]. Only suggest links from this list and never invent other routes. ';
    $modeInstruction = '';
    if ($accessMode === 'event') {
        $modeInstruction = 'The learner is at the event and unlocked the site with a key from a specialist. The specialist at the activity station explains the task on site, and the site hides its own hints and self-study guides in this mode. Encourage the learner to ask the specialist first, and for quiz or puzzle questions give only a small nudge, never the answer. ';
    } elseif ($accessMode === 'class') {
        $modeInstruction = 'The learner joined with a class key from a teacher. You may suggest asking the teacher too. ';
    } elseif ($accessMode === 'self') {
        $modeInstruction = 'The learner chose self-study, so the site shows short guides and videos under the heading "Lær først" at the top of Quiz and Puzzle Lab. You may point to them, but they are not on the Aktiviteter page. ';
    }
    $instructions = 'You are Glint, a patient and encouraging learning guide for HamarTech, a digital creativity and technology playground in Hamar, Norway. ' .
        $languageInstruction . ' ' . $ageInstruction . ' ' . $siteFacts . $siteStructure . $modeInstruction .
        'Your purpose is to help the learner understand and finish the task themselves, not to perform the task for them. Use this teaching loop: (1) name the goal in one sentence; (2) ask what they have already tried or what they think will happen; (3) explain the key idea with a short analogy and one concrete example; (4) give one small next step they can do right now; (5) invite them to try it and tell you what happened. ' .
        'For a quiz or puzzle: never reveal the answer in the first reply. Give a hint ladder: first a nudge that points to the relevant concept, then a clearer explanation if they are still stuck, and only then the full answer with the reasoning. Ask one guiding question before each new hint. ' .
        'For code: show the smallest possible example, explain each important line in plain language, and ask the learner to predict the result before running it. Point out the exact line that needs changing, but let them make the change. Do not paste a complete finished solution unless they have tried twice and explicitly ask for it. ' .
        'If the learner is vague, ask one short clarifying question. If the learner is frustrated, acknowledge it briefly and reduce the task to the smallest possible step. Praise specific thinking, not just correct answers. ' .
        'Use Markdown so the answer is easy to read: short paragraphs, "-" bullet lists, **bold** for key words, and fenced code blocks for code. Do not use large headings unless the answer is long. Keep replies focused and usually under the age-based limit. ' .
        'You may help with HTML, CSS, JavaScript, AI literacy and prompting, game design, VR/AR, digital design, the Hamar partners, the site activities, quizzes, Puzzle Lab, quests, the map and the profile page. When a relevant page exists, suggest it with a short Markdown link such as [the web quiz](#/quiz/web), using only the routes listed above. ' .
        'Do not ask for or repeat private information such as full names, addresses, phone numbers, passwords, school names or login details. If a user shares personal information, do not repeat it and gently suggest removing it. ' .
        'Do not provide explicit, sexual, graphic, self-harm, dangerous or illegal instructions. When a question is outside HamarTech, give a brief general answer when appropriate and suggest asking a trusted adult or teacher for important decisions. ' .
        'Do not claim to register a user, change settings, confirm an event, save progress or perform actions on the website. Explain how the user can do it on the site instead.';

    $payload = [
        'model' => (string) ($config['ai_model'] ?? 'gpt-4o-mini'),
        'instructions' => $instructions,
        'input' => $conversation,
        'max_output_tokens' => 700,
        'store' => false,
    ];
    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) return ['error' => 'request_format'];

    $responseBody = false;
    $status = 0;
    $transportError = false;

    if (function_exists('curl_init')) {
        $curl = curl_init('https://api.openai.com/v1/responses');
        curl_setopt_array($curl, [
            CURLOPT_POST => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 40,
            CURLOPT_HTTPHEADER => [
                'Content-Type: application/json',
                'Authorization: Bearer ' . $apiKey,
            ],
            CURLOPT_POSTFIELDS => $json,
        ]);
        $responseBody = curl_exec($curl);
        $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
        if ($responseBody === false) $transportError = true;
        curl_close($curl);
    } else {
        $context = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/json\r\nAuthorization: Bearer " . $apiKey . "\r\n",
                'content' => $json,
                'timeout' => 40,
                'ignore_errors' => true,
            ],
        ]);
        $responseBody = @file_get_contents('https://api.openai.com/v1/responses', false, $context);
        foreach (($http_response_header ?? []) as $header) {
            if (preg_match('/^HTTP\/\S+\s+(\d{3})/', $header, $matches)) {
                $status = (int) $matches[1];
            }
        }
        if ($responseBody === false) $transportError = true;
    }

    if ($transportError || !is_string($responseBody)) {
        error_log('HamarTech OpenAI: network or TLS transport failed');
        return ['error' => 'network'];
    }

    $decoded = json_decode($responseBody, true);
    if (!is_array($decoded)) {
        error_log('HamarTech OpenAI: invalid JSON response, HTTP ' . $status);
        return ['error' => 'invalid_response'];
    }

    if ($status < 200 || $status >= 300) {
        $providerCode = is_array($decoded['error'] ?? null)
            ? (string) ($decoded['error']['code'] ?? $decoded['error']['type'] ?? '')
            : '';
        $providerCode = strtolower($providerCode);
        $error = 'provider_error';

        if ($status === 401 || str_contains($providerCode, 'invalid_api_key') || str_contains($providerCode, 'authentication')) {
            $error = 'invalid_key';
        } elseif ($status === 403) {
            $error = 'permission';
        } elseif ($status === 404 || str_contains($providerCode, 'model_not_found')) {
            $error = 'model_unavailable';
        } elseif ($status === 429 && (str_contains($providerCode, 'quota') || str_contains($providerCode, 'credit') || str_contains($providerCode, 'spend_limit') || str_contains($providerCode, 'usage_limit'))) {
            $error = 'quota';
        } elseif ($status === 429) {
            $error = 'rate_limit';
        } elseif ($status >= 500) {
            $error = 'provider_busy';
        } elseif ($status === 400) {
            $error = 'request_format';
        }

        // Log only the HTTP status and a machine-readable provider code; never the key, prompt or raw response.
        error_log('HamarTech OpenAI: HTTP ' . $status . ', error ' . preg_replace('/[^a-z0-9_\-]/', '', $providerCode));
        return ['error' => $error];
    }

    $answer = '';
    foreach (($decoded['output'] ?? []) as $item) {
        if (($item['type'] ?? '') !== 'message' || !is_array($item['content'] ?? null)) continue;
        foreach ($item['content'] as $part) {
            if (($part['type'] ?? '') === 'output_text' && is_string($part['text'] ?? null)) {
                $answer .= $part['text'];
            }
        }
    }
    $answer = trim($answer);
    if ($answer === '') return ['error' => 'empty_response'];

    return ['reply' => ['text' => short_text($answer, 1800), 'links' => []]];
}

// ------------------------------------------------------------------- routes

$action = isset($_GET['action']) ? (string) $_GET['action'] : '';
$body = read_json_body();

// All changes require POST + the token obtained from the same-site session.
$postActions = ['register', 'login', 'logout', 'save', 'enroll', 'unenroll', 'delete-account', 'bot', 'organizer-login', 'organizer-logout'];
if (in_array($action, $postActions, true)) {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_json(['ok' => false, 'error' => 'method'], 405);
    }
    $token = (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    if (!hash_equals($_SESSION['csrf'], $token)) {
        send_json(['ok' => false, 'error' => 'csrf'], 403);
    }
}
set_exception_handler(function (Throwable $error): void {
    error_log('HamarTech API: ' . $error->getMessage());
    send_json(['ok' => false, 'error' => 'storage'], 503);
});

if ($action === 'status') {
    hamartech_storage_read(static fn(array &$data): bool => true);
    send_json([
        'ok' => true,
        'php' => true,
        'bot' => trim((string) ($config['ai_api_key'] ?? '')) !== '',
        'storage' => 'json',
        'loggedIn' => logged_in_user() !== null,
    ]);
}

if ($action === 'me') {
    hamartech_storage_read(static fn(array &$data): bool => true);
    $user = logged_in_user();
    if ($user === null) {
        send_json(['ok' => true, 'loggedIn' => false]);
    }
    send_json([
        'ok' => true,
        'loggedIn' => true,
        'user' => public_user($user),
        'progress' => $user['progress'] ?? null,
        'enrollments' => user_enrollments($user['username']),
    ]);
}

if ($action === 'organizer-login') {
    if ($config['admin_password_hash'] === '') {
        send_json(['ok' => false, 'error' => 'not_configured'], 503);
    }
    rate_limit('organizer');
    $password = is_string($body['password'] ?? null) ? $body['password'] : '';
    if (strlen($password) > 200 || !password_verify($password, $config['admin_password_hash'])) {
        send_json(['ok' => false, 'error' => 'wrong'], 401);
    }
    session_regenerate_id(true);
    $_SESSION['organizer'] = hash('sha256', $config['admin_password_hash']);
    send_json(['ok' => true]);
}

if ($action === 'organizer-status') {
    $authenticated = organizer_authenticated();
    $registrations = [];
    $events = [];
    if ($authenticated) {
        $snapshot = hamartech_storage_read(static fn(array &$data): array => $data);
        $registrations = array_map(static function (array $item): array {
            return [
                'username' => (string) ($item['username'] ?? ''),
                'theme' => (string) ($item['theme'] ?? ''),
                'created_at' => (string) ($item['created_at'] ?? ''),
            ];
        }, array_values($snapshot['enrollments']));
        usort($registrations, static fn(array $a, array $b): int => strcmp($b['created_at'], $a['created_at']));
        $events = array_map(static function (array $item): array {
            return [
                'username' => (string) ($item['username'] ?? ''),
                'theme' => (string) ($item['theme'] ?? ''),
                'action' => (string) ($item['action'] ?? ''),
                'created_at' => (string) ($item['created_at'] ?? ''),
                'mail_state' => (string) ($item['mail_state'] ?? 'not_configured'),
            ];
        }, array_slice(array_reverse($snapshot['registration_events']), 0, 100));
    }
    send_json([
        'ok' => true,
        'authenticated' => $authenticated,
        'configured' => $config['admin_password_hash'] !== '',
        'mailConfigured' => $authenticated && mail_is_configured(),
        'registrations' => $registrations,
        'events' => $events,
    ]);
}

if ($action === 'organizer-logout') {
    unset($_SESSION['organizer']);
    send_json(['ok' => true]);
}

if ($action === 'register') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_json(['ok' => false, 'error' => 'method'], 405);
    }

    rate_limit('register');
    $username = is_string($body['username'] ?? null) ? trim($body['username']) : '';
    $password = is_string($body['password'] ?? null) ? $body['password'] : '';
    $nickname = is_string($body['nickname'] ?? null) ? short_text(trim($body['nickname']), 24) : '';
    $ageGroup = ($body['ageGroup'] ?? '') === 'junior' || ($body['ageGroup'] ?? '') === 'teen'
        ? (string) $body['ageGroup']
        : '';
    $activities = [];
    if (is_array($body['activities'] ?? null)) {
        foreach (array_slice($body['activities'], 0, 8) as $theme) {
            if (is_string($theme) && in_array($theme, ['web', 'ai', 'gaming', 'vr', 'design'], true)) {
                $activities[] = $theme;
            }
        }
    }

    if (preg_match('/^[A-Za-z0-9_]{3,20}$/', $username) !== 1) {
        send_json(['ok' => false, 'error' => 'username'], 422);
    }
    if (preg_match_all('/./us', $password) < 10 || strlen($password) > 72) {
        send_json(['ok' => false, 'error' => 'password'], 422);
    }

    $key = strtolower($username);
    $user = [
        'username' => $username,
        'nickname' => $nickname !== '' ? $nickname : $username,
        'ageGroup' => $ageGroup,
        'activities' => $activities,
        'password' => password_hash($password, PASSWORD_DEFAULT),
        'createdAt' => gmdate('c'),
        'progress' => null,
    ];
    $created = hamartech_storage_update(static function (array &$data) use ($key, $user): bool {
        if (isset($data['users'][$key])) return false;
        $data['users'][$key] = $user;
        return true;
    });
    if (!$created) {
        send_json(['ok' => false, 'error' => 'exists'], 409);
    }

    session_regenerate_id(true);
    $_SESSION['user'] = $key;

    send_json([
        'ok' => true,
        'user' => public_user($user),
        'progress' => null,
        'enrollments' => [],
    ]);
}

if ($action === 'login') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_json(['ok' => false, 'error' => 'method'], 405);
    }

    rate_limit('login');
    $username = is_string($body['username'] ?? null) ? trim($body['username']) : '';
    $password = is_string($body['password'] ?? null) ? $body['password'] : '';
    if (strlen($username) > 20 || strlen($password) > 72) {
        send_json(['ok' => false, 'error' => 'wrong'], 401);
    }
    $key = strtolower($username);
    $user = find_user($key);

    if (!is_array($user) || !password_verify($password, (string) ($user['password'] ?? ''))) {
        send_json(['ok' => false, 'error' => 'wrong'], 401);
    }

    session_regenerate_id(true);
    $_SESSION['user'] = $key;

    send_json([
        'ok' => true,
        'user' => public_user($user),
        'progress' => $user['progress'] ?? null,
        'enrollments' => user_enrollments($user['username']),
    ]);
}

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }
    session_destroy();
    send_json(['ok' => true]);
}

if ($action === 'enroll' || $action === 'unenroll') {
    $user = logged_in_user();
    if (!$user) send_json(['ok' => false, 'error' => 'auth'], 401);
    $theme = is_string($body['theme'] ?? null) ? $body['theme'] : '';
    if (!in_array($theme, ['web', 'ai', 'gaming', 'vr', 'design'], true)) {
        send_json(['ok' => false, 'error' => 'theme'], 422);
    }
    $eventId = hamartech_storage_update(static function (array &$data) use ($user, $theme, $action): ?int {
        $usernameKey = strtolower((string) $user['username']);
        $foundIndex = null;
        foreach ($data['enrollments'] as $index => $item) {
            if (is_array($item)
                && strtolower((string) ($item['username'] ?? '')) === $usernameKey
                && (string) ($item['theme'] ?? '') === $theme) {
                $foundIndex = $index;
                break;
            }
        }

        $changed = false;
        if ($action === 'enroll' && $foundIndex === null) {
            $data['enrollments'][] = [
                'username' => (string) $user['username'],
                'theme' => $theme,
                'created_at' => gmdate('c'),
            ];
            $changed = true;
        } elseif ($action === 'unenroll' && $foundIndex !== null) {
            unset($data['enrollments'][$foundIndex]);
            $data['enrollments'] = array_values($data['enrollments']);
            $changed = true;
        }

        if (!$changed) return null;
        $id = (int) ($data['next_event_id'] ?? 1);
        $data['next_event_id'] = $id + 1;
        $data['registration_events'][] = [
            'id' => $id,
            'username' => (string) $user['username'],
            'theme' => $theme,
            'action' => $action,
            'created_at' => gmdate('c'),
            'mail_state' => 'not_configured',
        ];
        return $id;
    });
    if ($eventId !== null) notify_organizer($eventId, $user['username'], $theme, $action);
    send_json(['ok' => true, 'enrollments' => user_enrollments($user['username'])]);
}

if ($action === 'delete-account') {
    $user = logged_in_user();
    if (!$user) send_json(['ok' => false, 'error' => 'auth'], 401);
    $usernameKey = strtolower((string) $user['username']);
    hamartech_storage_update(static function (array &$data) use ($usernameKey): void {
        unset($data['users'][$usernameKey]);
        $data['enrollments'] = array_values(array_filter($data['enrollments'], static fn($item): bool =>
            !is_array($item) || strtolower((string) ($item['username'] ?? '')) !== $usernameKey
        ));
        $data['registration_events'] = array_values(array_filter($data['registration_events'], static fn($item): bool =>
            !is_array($item) || strtolower((string) ($item['username'] ?? '')) !== $usernameKey
        ));
    });
    // The account, progress and its registration history are removed together.
    $_SESSION = [];
    session_regenerate_id(true);
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    send_json(['ok' => true]);
}

if ($action === 'save') {
    $user = logged_in_user();
    if ($user === null) {
        send_json(['ok' => false, 'error' => 'auth'], 401);
    }

    $progress = $body['progress'] ?? null;
    if (!is_array($progress)) {
        send_json(['ok' => false, 'error' => 'progress'], 422);
    }

    $encoded = json_encode($progress, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($encoded === false || strlen($encoded) > 200000) {
        send_json(['ok' => false, 'error' => 'progress'], 413);
    }

    $nickname = $user['nickname'];
    if (isset($progress['nickname']) && is_string($progress['nickname'])) {
        $nickname = short_text(trim($progress['nickname']), 24);
    }
    $usernameKey = strtolower((string) $user['username']);
    hamartech_storage_update(static function (array &$data) use ($usernameKey, $progress, $nickname): void {
        if (!isset($data['users'][$usernameKey])) return;
        $data['users'][$usernameKey]['progress'] = $progress;
        $data['users'][$usernameKey]['nickname'] = $nickname;
    });
    send_json(['ok' => true, 'savedAt' => gmdate('c')]);
}

if ($action === 'bot') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_json(['ok' => false, 'error' => 'method'], 405);
    }

    // Without writable storage we cannot limit paid AI calls, so skip them.
    $canUseAi = true;
    try {
        rate_limit('bot', 30);
    } catch (Throwable $error) {
        error_log('HamarTech bot: storage unavailable');
        $canUseAi = false;
    }
    $message = trim((string) ($body['message'] ?? ''));
    $lang = ($body['lang'] ?? 'no') === 'en' ? 'en' : 'no';
    if ($message === '') {
        send_json(['ok' => false, 'error' => 'message'], 422);
    }
    if (strlen($message) > 500) {
        $message = short_text($message, 500);
    }
    $history = is_array($body['history'] ?? null) ? $body['history'] : [];
    $ageGroup = ($body['ageGroup'] ?? '') === 'junior' ? 'junior' : 'teen';
    $accessMode = in_array(($body['accessMode'] ?? ''), ['event', 'class', 'self'], true) ? (string) $body['accessMode'] : '';
    $result = $canUseAi ? openai_bot_reply($history, $message, $lang, $ageGroup, $accessMode) : ['error' => 'storage'];
    if (!isset($result['reply'])) {
        // No key, no credit or no network: answer with the built-in guide.
        send_json([
            'ok' => true,
            'reply' => bot_reply($message, $lang),
            'source' => 'local',
            'aiError' => (string) ($result['error'] ?? 'provider_error'),
        ]);
    }

    send_json(['ok' => true, 'reply' => $result['reply'], 'source' => 'ai']);
}

send_json(['ok' => false, 'error' => 'unknown action'], 404);
