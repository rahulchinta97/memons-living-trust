<?php
/*
 * Inquiry mailer for the Memons Living Trust site.
 *
 * Runs on Hostinger shared hosting, which has PHP and a working mail()
 * function. Deployed as part of the static site: it sits in public_html/
 * alongside index.html and the contact form POSTs to it.
 *
 * ---------------------------------------------------------------------
 * TWO THINGS TO SET — see MAIL_TO and MAIL_FROM just below.
 * ---------------------------------------------------------------------
 * MAIL_TO   is currently pointed at rahulchinta97@gmail.com for testing.
 *           Switch it to the office addresses before handover.
 * MAIL_FROM must be a mailbox on your own domain, created in hPanel →
 *           Emails. Until that exists, delivery will fail or land in spam.
 */

declare(strict_types=1);

/*
 * Who receives website inquiries.
 *
 * TESTING: currently going to rahulchinta97@gmail.com so you can confirm
 * delivery works before handing the site over.
 *
 * TODO BEFORE HANDOVER: switch to the office addresses —
 *   const MAIL_TO = ['Manzoorm786@aol.com', 'Amberm786@aol.com'];
 * You can list several; every address gets a copy.
 */
const MAIL_TO   = ['rahulchinta97@gmail.com'];

/*
 * The "From" address. This must be a real mailbox ON YOUR OWN DOMAIN,
 * created in hPanel → Emails. It cannot be a Gmail or AOL address:
 * Hostinger sends as your hosting account, so claiming to be from
 * gmail.com fails SPF and the message gets spam-filed or rejected.
 *
 * The visitor's own address goes into Reply-To, so hitting reply in your
 * inbox still answers the renter directly.
 */
const MAIL_FROM = 'inquiries@memonslivingtrust.com'; // TODO: must exist on the domain
const SITE_NAME = 'Memons Living Trust';

header('Content-Type: application/json; charset=utf-8');

// Same-origin only. Blocks other sites from POSTing through this mailer.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host   = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Blocked cross-origin request.']);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Use POST.']);
    exit;
}

/**
 * Truncate safely whether or not the mbstring extension is installed.
 * A plain substr() can split a multi-byte character; this avoids that.
 */
function cut(string $s, int $max): string {
    if (function_exists('mb_substr')) return mb_substr($s, 0, $max);
    if (preg_match('/^.{0,' . $max . '}/us', $s, $m)) return $m[0];
    return substr($s, 0, $max);
}

/** Strip CR/LF so a form value cannot inject extra mail headers. */
function clean(string $key, int $max = 500): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v);
    return cut($v, $max);
}

// Honeypot: a field hidden from people but filled in by most bots. Answer 200
// so the bot believes it worked and does not retry.
if (trim((string)($_POST['company'] ?? '')) !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$name      = clean('name', 120);
$phone     = clean('phone', 40);
$email     = clean('email', 160);
$community = clean('community', 80);
$bedrooms  = clean('bedrooms', 10);
$moveIn    = clean('moveIn', 20);
$message   = cut(trim((string)($_POST['message'] ?? '')), 4000);

// Server-side validation mirrors the client rules. Never trust the browser.
$errors = [];
if ($name === '')                                   $errors[] = 'name';
if (strlen(preg_replace('/\D/', '', $phone)) < 10)  $errors[] = 'phone';
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if ($bedrooms === '')                               $errors[] = 'bedrooms';
if ($moveIn === '')                                 $errors[] = 'moveIn';

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'fields' => $errors]);
    exit;
}

$subject = sprintf('Rental inquiry — %s, %s bedroom', $name, $bedrooms ?: '?');

$body = "New rental inquiry from the website\n"
      . str_repeat('=', 40) . "\n\n"
      . "Name:        {$name}\n"
      . "Phone:       {$phone}\n"
      . "Email:       " . ($email !== '' ? $email : '(not given)') . "\n"
      . "Community:   " . ($community !== '' ? $community : 'No preference') . "\n"
      . "Bedrooms:    {$bedrooms}\n"
      . "Move-in:     {$moveIn}\n\n"
      . "Message:\n" . ($message !== '' ? $message : '(none)') . "\n\n"
      . str_repeat('-', 40) . "\n"
      . 'Sent ' . date('r') . "\n"
      . 'IP ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . "\n";

$headers = [
    'From: ' . SITE_NAME . ' <' . MAIL_FROM . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
}

$sent = mail(implode(', ', MAIL_TO), $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail() failed']);
    exit;
}

echo json_encode(['ok' => true]);
