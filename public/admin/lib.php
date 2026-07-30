<?php
/*
 * Shared helpers for the Memons Living Trust admin panel.
 *
 * The panel edits ONE file: /data/data.json. The live site reads that same
 * file, so a save shows up on the site immediately — there is no rebuild and
 * no deploy step.
 *
 * ---------------------------------------------------------------------
 * SET THE PASSWORD BEFORE PUTTING THIS ONLINE
 * ---------------------------------------------------------------------
 * Generate a hash (any machine with PHP, or an online bcrypt generator):
 *
 *   php -r "echo password_hash('your-new-password', PASSWORD_DEFAULT);"
 *
 * Paste the result into ADMIN_PASSWORD_HASH below. Never store the plain
 * password in this file.
 * ---------------------------------------------------------------------
 */

declare(strict_types=1);

// Password: Memons2026!Trust
// To change it later, run the command in the comment block above and paste
// the new hash here. Never store the plain password in this file.
const ADMIN_PASSWORD_HASH = '$2y$10$xiOunpsRwS9G5PoZX6yQA.b0BLz91NxPHiPUrhuuALFL7OYmqPuLW';

const DATA_FILE = __DIR__ . '/../data/data.json';
const BACKUP_DIR = __DIR__ . '/../data/backups';
const SESSION_NAME = 'mlt_admin';
const SESSION_IDLE_SECONDS = 3600; // auto sign-out after an hour idle

/* ---------------------------------------------------------------- */
/* Session + auth                                                    */
/* ---------------------------------------------------------------- */

function admin_session_start(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    session_name(SESSION_NAME);
    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Strict',
        // Only send the cookie over HTTPS when the site is on HTTPS.
        'secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    ]);
    session_start();
}

function is_logged_in(): bool {
    admin_session_start();
    if (empty($_SESSION['ok'])) return false;
    // Idle timeout.
    if (isset($_SESSION['seen']) && (time() - (int)$_SESSION['seen']) > SESSION_IDLE_SECONDS) {
        admin_logout();
        return false;
    }
    $_SESSION['seen'] = time();
    return true;
}

function require_login(): void {
    if (!is_logged_in()) {
        header('Location: login.php');
        exit;
    }
}

function admin_login(string $password): bool {
    admin_session_start();
    if (!password_verify($password, ADMIN_PASSWORD_HASH)) {
        // Slow down brute-force attempts a little.
        usleep(400000);
        return false;
    }
    session_regenerate_id(true);
    $_SESSION['ok'] = true;
    $_SESSION['seen'] = time();
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return true;
}

function admin_logout(): void {
    admin_session_start();
    $_SESSION = [];
    session_destroy();
}

/* ---------------------------------------------------------------- */
/* CSRF                                                              */
/* ---------------------------------------------------------------- */

function csrf_token(): string {
    admin_session_start();
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function csrf_field(): string {
    return '<input type="hidden" name="_csrf" value="' . htmlspecialchars(csrf_token(), ENT_QUOTES) . '">';
}

function check_csrf(): void {
    admin_session_start();
    $sent = $_POST['_csrf'] ?? '';
    if (!is_string($sent) || empty($_SESSION['csrf']) || !hash_equals($_SESSION['csrf'], $sent)) {
        http_response_code(400);
        exit('Session expired. Go back, reload the page and try again.');
    }
}

/* ---------------------------------------------------------------- */
/* Data                                                              */
/* ---------------------------------------------------------------- */

function load_data(): array {
    if (!is_readable(DATA_FILE)) {
        http_response_code(500);
        exit('Cannot read data/data.json. Check the file exists and is readable.');
    }
    $raw = file_get_contents(DATA_FILE);
    $data = json_decode($raw, true);
    if (!is_array($data) || !isset($data['communities'])) {
        http_response_code(500);
        exit('data/data.json is not valid. Restore it from data/backups/.');
    }
    return $data;
}

/**
 * Writes data.json atomically, keeping a timestamped backup first.
 * Atomic write means a crash mid-save cannot leave a half-written file that
 * would take the whole site down.
 */
function save_data(array $data): void {
    $data['updatedAt'] = gmdate('c');

    if (!is_dir(BACKUP_DIR)) {
        @mkdir(BACKUP_DIR, 0775, true);
    }
    if (is_readable(DATA_FILE)) {
        @copy(DATA_FILE, BACKUP_DIR . '/data-' . gmdate('Ymd-His') . '.json');
        prune_backups(30);
    }

    $json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    if ($json === false) {
        http_response_code(500);
        exit('Could not encode the data. Nothing was saved.');
    }

    $tmp = DATA_FILE . '.tmp';
    if (file_put_contents($tmp, $json, LOCK_EX) === false || !rename($tmp, DATA_FILE)) {
        @unlink($tmp);
        http_response_code(500);
        exit('Could not write data/data.json. Check the folder is writable (permissions 755 or 775).');
    }
}

/** Keep only the most recent N backups. */
function prune_backups(int $keep): void {
    $files = glob(BACKUP_DIR . '/data-*.json') ?: [];
    if (count($files) <= $keep) return;
    sort($files);
    foreach (array_slice($files, 0, count($files) - $keep) as $old) {
        @unlink($old);
    }
}

/* ---------------------------------------------------------------- */
/* Input helpers                                                     */
/* ---------------------------------------------------------------- */

/**
 * Truncate a string safely whether or not the mbstring extension is
 * installed. Hostinger normally ships mbstring, but a plain substr() on
 * UTF-8 can cut a multi-byte character in half, so prefer mb_substr when
 * it exists and fall back to a UTF-8-aware regex when it does not.
 */
function str_cut(string $s, int $max): string {
    if (function_exists('mb_substr')) {
        return mb_substr($s, 0, $max);
    }
    // Grab at most $max UTF-8 characters without splitting one.
    if (preg_match('/^.{0,' . $max . '}/us', $s, $m)) {
        return $m[0];
    }
    return substr($s, 0, $max);
}

/** Trimmed string from POST, with CR/LF stripped. */
function post_str(string $key, int $max = 500): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = str_replace(["\r", "\n"], ' ', $v);
    return str_cut($v, $max);
}

/** Number from POST, or null when the field was left blank. */
function post_num(string $key): ?float {
    $v = trim((string)($_POST[$key] ?? ''));
    if ($v === '') return null;
    $v = str_replace([',', '$'], '', $v);
    if (!is_numeric($v)) return null;
    return (float)$v;
}

/** Integer or null. */
function post_int(string $key): ?int {
    $n = post_num($key);
    return $n === null ? null : (int)round($n);
}

/** YYYY-MM-DD or null. */
function post_date(string $key): ?string {
    $v = trim((string)($_POST[$key] ?? ''));
    if ($v === '') return null;
    return preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) ? $v : null;
}

/**
 * Turn a name into a URL-safe slug.
 *
 * Never returns an empty string: a name of "###" or "   " would otherwise
 * produce an empty slug, which breaks the URL and fails the build-time slug
 * check in src/data/communities.js. Falls back to a stable generated name.
 */
function slugify(string $s): string {
    $s = strtolower(trim($s));
    // Fold common accents so "Café" becomes "cafe", not "caf-".
    $s = strtr($s, [
        'á'=>'a','à'=>'a','â'=>'a','ä'=>'a','ã'=>'a','å'=>'a',
        'é'=>'e','è'=>'e','ê'=>'e','ë'=>'e',
        'í'=>'i','ì'=>'i','î'=>'i','ï'=>'i',
        'ó'=>'o','ò'=>'o','ô'=>'o','ö'=>'o','õ'=>'o',
        'ú'=>'u','ù'=>'u','û'=>'u','ü'=>'u',
        'ñ'=>'n','ç'=>'c','ß'=>'ss',
    ]);
    $s = preg_replace('/[^a-z0-9]+/', '-', $s) ?? '';
    $s = trim($s, '-');
    return $s !== '' ? $s : 'property-' . substr(md5($s . microtime()), 0, 6);
}

function e(?string $s): string {
    return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
}

/** Find a community by slug. Returns [index, community] or [null, null]. */
function find_community(array $data, string $slug): array {
    foreach ($data['communities'] as $i => $c) {
        if (($c['slug'] ?? '') === $slug) return [$i, $c];
    }
    return [null, null];
}

/** One-shot flash message between redirects. */
function flash(?string $msg = null): ?string {
    admin_session_start();
    if ($msg !== null) { $_SESSION['flash'] = $msg; return null; }
    $m = $_SESSION['flash'] ?? null;
    unset($_SESSION['flash']);
    return $m;
}

function redirect(string $to): never {
    header('Location: ' . $to);
    exit;
}

const STATUSES = [
    'available'   => 'Available',
    'coming-soon' => 'Coming soon',
    'occupied'    => 'Occupied',
];
