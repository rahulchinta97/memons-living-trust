<?php
/*
 * Shared runtime for the PHP-rendered pages.
 *
 * These pages exist because the client edits the site through /admin/, and
 * their edits must show up immediately without a rebuild. Everything here
 * reads public/data/data.json — the same file the admin writes.
 *
 * Pages that never change from the admin (home, about, apply, contact) stay
 * as pre-built static HTML for speed.
 */

declare(strict_types=1);

const SITE_DATA_FILE = __DIR__ . '/../data/data.json';

/** Load the site data, or die with a message that helps whoever is on call. */
function site_data(): array {
    static $cache = null;
    if ($cache !== null) return $cache;

    if (!is_readable(SITE_DATA_FILE)) {
        http_response_code(500);
        exit('Site data is missing. Upload public/data/data.json to the server.');
    }
    $data = json_decode((string)file_get_contents(SITE_DATA_FILE), true);
    if (!is_array($data) || empty($data['communities'])) {
        http_response_code(500);
        exit('Site data is unreadable. Restore data/data.json from data/backups/.');
    }
    return $cache = $data;
}

function office(): array {
    return site_data()['office'];
}

function communities(): array {
    return site_data()['communities'];
}

function community_by_slug(string $slug): ?array {
    foreach (communities() as $c) {
        if (($c['slug'] ?? '') === $slug) return $c;
    }
    return null;
}

/** Every unit across every property, tagged with its parent. */
function all_units(): array {
    $out = [];
    foreach (communities() as $c) {
        foreach ($c['units'] as $u) {
            $u['communitySlug'] = $c['slug'];
            $u['communityName'] = $c['name'];
            $u['communityShortName'] = $c['shortName'] ?? $c['name'];
            $u['neighborhood'] = $c['neighborhood'] ?? '';
            $out[] = $u;
        }
    }
    return $out;
}

function units_with_status(array $units, string $status): array {
    return array_values(array_filter($units, fn($u) => ($u['status'] ?? '') === $status));
}

/** Lowest / highest published rent. Nulls (price on application) are skipped. */
function rent_range(array $c): array {
    $rents = [];
    foreach ($c['units'] as $u) if (is_numeric($u['rent'] ?? null)) $rents[] = (float)$u['rent'];
    if (!$rents) return ['min' => null, 'max' => null];
    return ['min' => min($rents), 'max' => max($rents)];
}

/** Bedroom counts offered, ascending. */
function bedroom_range(array $c): array {
    $beds = [];
    foreach ($c['units'] as $u) if (is_numeric($u['bedrooms'] ?? null)) $beds[] = (int)$u['bedrooms'];
    $beds = array_values(array_unique($beds));
    sort($beds);
    if (!$beds) return ['min' => null, 'max' => null, 'all' => []];
    return ['min' => $beds[0], 'max' => end($beds), 'all' => $beds];
}

function fmt_rent($n): string {
    return is_numeric($n) ? '$' . number_format((float)$n) : 'Call for rent';
}

function fmt_date(?string $iso): ?string {
    if (!$iso) return null;
    $ts = strtotime($iso);
    return $ts ? date('M j, Y', $ts) : null;
}

function tel_href(string $phone): string {
    return 'tel:+1' . preg_replace('/\D/', '', $phone);
}

function h(?string $s): string {
    return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
}

const STATUS_LABELS = [
    'available'   => 'Open now',
    'coming-soon' => 'Coming soon',
    'occupied'    => 'Occupied',
];

function status_label(string $s): string {
    return STATUS_LABELS[$s] ?? $s;
}

/** Renders <head> contents: title, description, OG tags, generated assets. */
function render_head(string $title, string $description, string $ogImage = '/images/og/default.svg'): void {
    $canonical = site_url($_SERVER['REQUEST_URI'] ?? '/');
    ?>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= h($title) ?></title>
<meta name="description" content="<?= h($description) ?>">
<link rel="canonical" href="<?= h($canonical) ?>">
<meta property="og:type" content="website">
<meta property="og:title" content="<?= h($title) ?>">
<meta property="og:description" content="<?= h($description) ?>">
<meta property="og:url" content="<?= h($canonical) ?>">
<meta property="og:image" content="<?= h(site_url($ogImage)) ?>">
<meta property="og:site_name" content="Memons Living Trust">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0c3054">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<?php
    // Stylesheets + design tokens, regenerated on every build.
    $assets = __DIR__ . '/head.php';
    if (is_readable($assets)) include $assets;
}

/** Absolute URL for canonical/OG tags. */
function site_url(string $path): string {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    return $scheme . '://' . $host . '/' . ltrim($path, '/');
}

function render_header(string $currentNav = ''): void {
    $CURRENT_NAV = $currentNav;
    $f = __DIR__ . '/header.php';
    if (is_readable($f)) include $f;
}

function render_footer(): void {
    $f = __DIR__ . '/footer.php';
    if (is_readable($f)) include $f;
}

/** JSON-LD block, skipping any value the client has not filled in. */
function render_json_ld(array $obj): void {
    echo '<script type="application/ld+json">',
         json_encode($obj, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
         '</script>';
}

function local_business_ld(): array {
    $o = office();
    return [
        '@context' => 'https://schema.org',
        '@type' => 'RealEstateAgent',
        'name' => $o['name'] ?? 'Memons Living Trust',
        'url' => site_url('/'),
        'telephone' => $o['phones'][0] ?? '',
        'faxNumber' => $o['fax'] ?? '',
        'email' => $o['emails'][0] ?? '',
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => $o['address'] ?? '',
            'addressLocality' => $o['city'] ?? '',
            'addressRegion' => $o['stateShort'] ?? ($o['state'] ?? ''),
            'postalCode' => $o['zip'] ?? '',
            'addressCountry' => 'US',
        ],
    ];
}
