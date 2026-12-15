<?php
/**
 * HamarTech private storage.
 * Uses SQLite through PDO when the host supports it, with the original private
 * JSON/PHP file as a fallback. Data lives outside the public document root and
 * is protected by transactions or file locks.
 */
declare(strict_types=1);

function hamartech_storage_location(): array
{
    static $resolved = null;
    if (is_array($resolved)) return $resolved;

    $documentRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__));
    if ($documentRoot === false) {
        $documentRoot = realpath(dirname(__DIR__)) ?: dirname(__DIR__);
    }
    $documentRoot = rtrim(str_replace('\\', '/', $documentRoot), '/');

    $home = getenv('HOME') ?: getenv('USERPROFILE') ?: '';
    $siteHash = substr(hash('sha256', $documentRoot . '|' . dirname(__DIR__)), 0, 12);
    $candidates = [];

    $configured = getenv('HAMARTECH_DATA_DIR');
    if (is_string($configured) && trim($configured) !== '') {
        $candidates[] = trim($configured);
    }
    if ($home !== '') {
        $candidates[] = rtrim($home, '/\\') . DIRECTORY_SEPARATOR . '.hamartech-private-' . $siteHash;
    }
    $candidates[] = dirname($documentRoot) . DIRECTORY_SEPARATOR . '.hamartech-private-' . $siteHash;

    foreach (array_unique($candidates) as $candidate) {
        if (!is_dir($candidate) && !@mkdir($candidate, 0700, true) && !is_dir($candidate)) {
            continue;
        }
        $real = realpath($candidate);
        if ($real === false) continue;
        $real = rtrim(str_replace('\\', '/', $real), '/');
        if (strcasecmp($real, $documentRoot) === 0 || stripos($real, $documentRoot . '/') === 0) {
            continue;
        }
        if (!is_writable($real)) continue;
        @chmod($real, 0700);
        $resolved = ['directory' => $real, 'inside_public' => false];
        return $resolved;
    }

    // Some school/shared hosts allow PHP to write only inside the uploaded site.
    // In that case, use an executable PHP data file (never a public JSON file),
    // plus Apache access rules. The PHP file exits before its payload can render.
    $privateDirectory = __DIR__ . DIRECTORY_SEPARATOR . '.private';
    if (!is_dir($privateDirectory)) {
        @mkdir($privateDirectory, 0700, true);
    }
    $realPrivate = realpath($privateDirectory);
    if ($realPrivate !== false && is_writable($realPrivate)) {
        @chmod($realPrivate, 0700);
        $htaccess = $realPrivate . DIRECTORY_SEPARATOR . '.htaccess';
        if (!is_file($htaccess)) {
            @file_put_contents($htaccess, "Require all denied\n<IfModule mod_access_compat.c>\nDeny from all\n</IfModule>\n");
        }
        $index = $realPrivate . DIRECTORY_SEPARATOR . 'index.php';
        if (!is_file($index)) {
            @file_put_contents($index, "<?php http_response_code(404); exit;\n");
        }
        $resolved = ['directory' => $realPrivate, 'inside_public' => true];
        return $resolved;
    }

    throw new RuntimeException('Private storage is not writable.');
}

function hamartech_storage_defaults(): array
{
    return [
        'version' => 1,
        'users' => [],
        'enrollments' => [],
        'attempts' => [],
        'registration_events' => [],
        'next_event_id' => 1,
    ];
}

// ---------------------------------------------------------------- SQLite
// The site uses SQLite when the host has the PDO SQLite driver. It falls back
// to the original private JSON/PHP file if SQLite is unavailable, so a school
// host without the extension still works.

function hamartech_sqlite_connection(): ?PDO
{
    static $resolved = false;
    if ($resolved !== false) return $resolved ?: null;

    $resolved = null;
    if (!class_exists('PDO')) return null;
    $drivers = PDO::getAvailableDrivers();
    if (!in_array('sqlite', $drivers, true)) return null;

    try {
        $location = hamartech_storage_location();
        $dbPath = $location['directory'] . DIRECTORY_SEPARATOR . 'hamartech.sqlite';
        $pdo = new PDO('sqlite:' . $dbPath, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_TIMEOUT => 10,
        ]);
        $pdo->exec('PRAGMA journal_mode = WAL');
        $pdo->exec('PRAGMA foreign_keys = ON');
        hamartech_sqlite_schema($pdo);
        hamartech_sqlite_ensure_user_columns($pdo);
        hamartech_sqlite_import_legacy($pdo, $location);
        @chmod($dbPath, 0600);
        $resolved = $pdo;
        return $pdo;
    } catch (Throwable $error) {
        error_log('HamarTech SQLite unavailable: ' . $error->getMessage());
        $resolved = null;
        return null;
    }
}

function hamartech_sqlite_schema(PDO $pdo): void
{
    $pdo->exec(<<<'SQL'
CREATE TABLE IF NOT EXISTS users (
    username_key TEXT PRIMARY KEY,
    username TEXT NOT NULL,
    nickname TEXT NOT NULL DEFAULT '',
    password TEXT NOT NULL,
    age_group TEXT NOT NULL DEFAULT '',
    activities TEXT,
    created_at TEXT NOT NULL,
    progress TEXT
);
CREATE TABLE IF NOT EXISTS enrollments (
    username TEXT NOT NULL,
    theme TEXT NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (username, theme)
);
CREATE TABLE IF NOT EXISTS attempts (
    bucket TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    started INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS registration_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    theme TEXT NOT NULL,
    action TEXT NOT NULL,
    created_at TEXT NOT NULL,
    mail_state TEXT NOT NULL DEFAULT 'not_configured'
);
CREATE TABLE IF NOT EXISTS meta (
    meta_key TEXT PRIMARY KEY,
    meta_value TEXT
);
SQL
    );
}

function hamartech_sqlite_ensure_user_columns(PDO $pdo): void
{
    // Older SQLite files were created before age and activity fields existed.
    $columns = [];
    foreach ($pdo->query('PRAGMA table_info(users)') as $row) {
        $columns[(string) $row['name']] = true;
    }
    if (!isset($columns['age_group'])) {
        $pdo->exec("ALTER TABLE users ADD COLUMN age_group TEXT NOT NULL DEFAULT ''");
    }
    if (!isset($columns['activities'])) {
        $pdo->exec('ALTER TABLE users ADD COLUMN activities TEXT');
    }
}

function hamartech_sqlite_import_legacy(PDO $pdo, array $location): void
{
    try {
        $existing = (int) $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
        if ($existing > 0) return;
        $insidePublic = (bool) ($location['inside_public'] ?? false);
        $dataPath = $location['directory'] . DIRECTORY_SEPARATOR . ($insidePublic ? 'hamartech-data.php' : 'hamartech-data.json');
        if (!is_file($dataPath)) return;
        $raw = @file_get_contents($dataPath);
        if (!is_string($raw)) return;
        if ($insidePublic) {
            $marker = '__halt_compiler();';
            $markerAt = strpos($raw, $marker);
            if ($markerAt === false) return;
            $raw = substr($raw, $markerAt + strlen($marker));
        }
        $decoded = json_decode(trim($raw), true);
        if (!is_array($decoded) || (int) ($decoded['version'] ?? 0) !== 1) return;
        hamartech_sqlite_save($pdo, array_replace(hamartech_storage_defaults(), $decoded));
        error_log('HamarTech SQLite: migrated existing JSON storage');
    } catch (Throwable $error) {
        error_log('HamarTech SQLite migration skipped: ' . $error->getMessage());
    }
}

function hamartech_sqlite_load(PDO $pdo): array
{
    $data = hamartech_storage_defaults();

    foreach ($pdo->query('SELECT * FROM users') as $row) {
        $key = strtolower((string) $row['username_key']);
        $progress = null;
        if (is_string($row['progress']) && $row['progress'] !== '') {
            $decoded = json_decode($row['progress'], true);
            if (is_array($decoded)) $progress = $decoded;
        }
        $data['users'][$key] = [
            'username' => (string) $row['username'],
            'nickname' => (string) $row['nickname'],
            'password' => (string) $row['password'],
            'createdAt' => (string) $row['created_at'],
            'progress' => $progress,
        ];
    }

    foreach ($pdo->query('SELECT * FROM enrollments ORDER BY created_at') as $row) {
        $data['enrollments'][] = [
            'username' => (string) $row['username'],
            'theme' => (string) $row['theme'],
            'created_at' => (string) $row['created_at'],
        ];
    }

    foreach ($pdo->query('SELECT * FROM attempts') as $row) {
        $data['attempts'][(string) $row['bucket']] = [
            'count' => (int) $row['count'],
            'started' => (int) $row['started'],
        ];
    }

    $maxEvent = 0;
    foreach ($pdo->query('SELECT * FROM registration_events ORDER BY id') as $row) {
        $maxEvent = max($maxEvent, (int) $row['id']);
        $data['registration_events'][] = [
            'id' => (int) $row['id'],
            'username' => (string) $row['username'],
            'theme' => (string) $row['theme'],
            'action' => (string) $row['action'],
            'created_at' => (string) $row['created_at'],
            'mail_state' => (string) $row['mail_state'],
        ];
    }
    $data['next_event_id'] = max(1, $maxEvent + 1);
    return $data;
}

function hamartech_sqlite_save(PDO $pdo, array $data): void
{
    $ownTransaction = !$pdo->inTransaction();
    if ($ownTransaction) $pdo->beginTransaction();
    try {
        $pdo->exec('DELETE FROM users');
        $pdo->exec('DELETE FROM enrollments');
        $pdo->exec('DELETE FROM attempts');
        $pdo->exec('DELETE FROM registration_events');

        $userStatement = $pdo->prepare(
            'INSERT INTO users (username_key, username, nickname, password, created_at, progress)
             VALUES (?, ?, ?, ?, ?, ?)'
        );
        foreach ($data['users'] as $key => $user) {
            if (!is_array($user)) continue;
            $progress = is_array($user['progress'] ?? null)
                ? json_encode($user['progress'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
                : null;
            $userStatement->execute([
                strtolower((string) ($user['username'] ?? $key)),
                (string) ($user['username'] ?? $key),
                (string) ($user['nickname'] ?? ''),
                (string) ($user['password'] ?? ''),
                (string) ($user['createdAt'] ?? ''),
                $progress,
            ]);
        }

        $enrollmentStatement = $pdo->prepare(
            'INSERT OR REPLACE INTO enrollments (username, theme, created_at) VALUES (?, ?, ?)'
        );
        foreach ($data['enrollments'] as $item) {
            if (!is_array($item)) continue;
            $enrollmentStatement->execute([
                (string) ($item['username'] ?? ''),
                (string) ($item['theme'] ?? ''),
                (string) ($item['created_at'] ?? ''),
            ]);
        }

        $attemptStatement = $pdo->prepare(
            'INSERT OR REPLACE INTO attempts (bucket, count, started) VALUES (?, ?, ?)'
        );
        foreach ($data['attempts'] as $bucket => $attempt) {
            if (!is_array($attempt)) continue;
            $attemptStatement->execute([
                (string) $bucket,
                (int) ($attempt['count'] ?? 0),
                (int) ($attempt['started'] ?? 0),
            ]);
        }

        $eventStatement = $pdo->prepare(
            'INSERT INTO registration_events (id, username, theme, action, created_at, mail_state)
             VALUES (?, ?, ?, ?, ?, ?)'
        );
        foreach ($data['registration_events'] as $event) {
            if (!is_array($event)) continue;
            $eventStatement->execute([
                (int) ($event['id'] ?? 0),
                (string) ($event['username'] ?? ''),
                (string) ($event['theme'] ?? ''),
                (string) ($event['action'] ?? ''),
                (string) ($event['created_at'] ?? ''),
                (string) ($event['mail_state'] ?? 'not_configured'),
            ]);
        }

        if ($ownTransaction) $pdo->commit();
    } catch (Throwable $error) {
        if ($ownTransaction && $pdo->inTransaction()) $pdo->rollBack();
        throw $error;
    }
}


/** Run a callback against the private store. Mutating callbacks must use $write=true. */
function hamartech_storage(callable $callback, bool $write = false)
{
    $pdo = hamartech_sqlite_connection();
    if ($pdo instanceof PDO) {
        $ownTransaction = !$pdo->inTransaction();
        try {
            if ($ownTransaction) $pdo->beginTransaction();
            $data = hamartech_sqlite_load($pdo);
            $result = $callback($data);
            if ($write) hamartech_sqlite_save($pdo, $data);
            if ($ownTransaction) $pdo->commit();
            return $result;
        } catch (Throwable $error) {
            if ($ownTransaction && $pdo->inTransaction()) $pdo->rollBack();
            // A broken database must never expose an unhandled PHP error.
            error_log('HamarTech SQLite storage error: ' . $error->getMessage());
            throw $error;
        }
    }

    $location = hamartech_storage_location();
    $directory = $location['directory'];
    $insidePublic = (bool) $location['inside_public'];
    $dataPath = $directory . DIRECTORY_SEPARATOR . ($insidePublic ? 'hamartech-data.php' : 'hamartech-data.json');
    $lockPath = $directory . DIRECTORY_SEPARATOR . 'hamartech-data.lock';
    $lock = @fopen($lockPath, 'c');
    if ($lock === false) {
        throw new RuntimeException('Cannot open private storage lock.');
    }
    @chmod($lockPath, 0600);

    $lockMode = $write ? LOCK_EX : LOCK_SH;
    if (!flock($lock, $lockMode)) {
        fclose($lock);
        throw new RuntimeException('Cannot lock private storage.');
    }

    try {
        $data = hamartech_storage_defaults();
        if (is_file($dataPath)) {
            $raw = @file_get_contents($dataPath);
            if (!is_string($raw)) {
                throw new RuntimeException('Cannot read private storage file.');
            }
            if ($insidePublic) {
                $marker = '__halt_compiler();';
                $markerAt = strpos($raw, $marker);
                if ($markerAt === false) {
                    throw new RuntimeException('Private storage file is invalid.');
                }
                $raw = substr($raw, $markerAt + strlen($marker));
            }
            $decoded = json_decode(trim($raw), true);
            if (!is_array($decoded) || (int) ($decoded['version'] ?? 0) !== 1) {
                throw new RuntimeException('Private storage file is invalid.');
            }
            $data = array_replace(hamartech_storage_defaults(), $decoded);
            foreach (['users', 'enrollments', 'attempts', 'registration_events'] as $key) {
                if (!is_array($data[$key])) $data[$key] = [];
            }
        }

        $result = $callback($data);

        if ($write) {
            $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
            if (!is_string($json)) {
                throw new RuntimeException('Cannot encode private storage.');
            }
            $temporary = $directory . DIRECTORY_SEPARATOR . '.hamartech-data-' . bin2hex(random_bytes(8)) . ($insidePublic ? '.tmp.php' : '.tmp');
            $payload = $insidePublic
                ? "<?php http_response_code(404); exit; __halt_compiler();\n" . $json
                : $json;
            $written = @file_put_contents($temporary, $payload, LOCK_EX);
            if ($written === false) {
                @unlink($temporary);
                throw new RuntimeException('Cannot write private storage file.');
            }
            @chmod($temporary, 0600);
            if (!@rename($temporary, $dataPath)) {
                @unlink($temporary);
                throw new RuntimeException('Cannot replace private storage file.');
            }
            @chmod($dataPath, 0600);
        }

        return $result;
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}

function hamartech_storage_read(callable $callback)
{
    return hamartech_storage($callback, false);
}

function hamartech_storage_update(callable $callback)
{
    return hamartech_storage($callback, true);
}
