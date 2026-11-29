<?php
/**
 * Keystone Ecommerce: form handler (contact form + free audit forms)
 *
 * Receives form posts from the website and emails them to the support inbox.
 * Nothing is stored on the server except a short-lived, hashed rate-limit counter.
 *
 * Runs on Hostinger shared hosting (PHP 8+). Uses PHP mail(), which Hostinger
 * routes through its mail servers. The FROM address must be a real mailbox on
 * this domain (create it in Hostinger → Emails).
 */

declare(strict_types=1);

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------
const TO_EMAIL        = 'support@keystoneecommerce.in';   // where enquiries go
const FROM_EMAIL      = 'support@keystoneecommerce.in';   // must exist on this domain
const FROM_NAME       = 'Keystone Website';
const ALLOWED_HOSTS   = ['keystoneecommerce.in', 'www.keystoneecommerce.in'];
const MIN_FILL_SECONDS = 3;      // humans take longer than this to fill a form
const MAX_PER_HOUR    = 5;       // submissions allowed per visitor per hour

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** Remove control characters and limit length. */
function clean(string $value, int $max = 200): string
{
    $value = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $value) ?? '';
    $value = trim(preg_replace('/\s+/u', ' ', $value) ?? '');
    return mb_substr($value, 0, $max);
}

/** Same as clean() but keeps line breaks (for the message box). */
function clean_multiline(string $value, int $max = 3000): string
{
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

// ---------------------------------------------------------------------------
// 1. Only accept POST from our own website
// ---------------------------------------------------------------------------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
if ($originHost === '' || !in_array($originHost, ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false, 'error' => 'Forbidden']);
}

// ---------------------------------------------------------------------------
// 2. Spam checks
// ---------------------------------------------------------------------------
// Honeypot: a hidden field real visitors never see or fill.
if (!empty($_POST['website'])) {
    respond(200, ['ok' => true]); // pretend success so bots don't retry
}

// Timing: the form records when it was shown (added by the site's JavaScript).
$shownAt = (int) ($_POST['_ts'] ?? 0);
$now = time();
if ($shownAt <= 0 || ($now - $shownAt) < MIN_FILL_SECONDS || ($now - $shownAt) > 86400) {
    respond(400, ['ok' => false, 'error' => 'Please try submitting the form again.']);
}

// Rate limit per visitor (IP is hashed, never stored in plain text).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$key = hash('sha256', $ip . '|' . __FILE__);
$rateFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'ks_rate_' . $key;
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        static fn (int $t): bool => $t > $now - 3600
    );
}
if (count($hits) >= MAX_PER_HOUR) {
    respond(429, ['ok' => false, 'error' => 'Too many messages. Please call or WhatsApp us instead.']);
}

// ---------------------------------------------------------------------------
// 3. Validate fields
// ---------------------------------------------------------------------------
$name    = clean((string) ($_POST['name'] ?? ''), 100);
$phone   = clean((string) ($_POST['phone'] ?? ''), 20);
$email   = clean((string) ($_POST['email'] ?? ''), 150);
$brand   = clean((string) ($_POST['brand'] ?? ''), 150);
$service = clean((string) ($_POST['service'] ?? ''), 100);
$message = clean_multiline((string) ($_POST['message'] ?? ''));
$form    = clean((string) ($_POST['_form'] ?? 'Website form'), 60);
$page    = clean((string) ($_POST['_page'] ?? ''), 200);

$marketplaces = $_POST['mp'] ?? [];
if (!is_array($marketplaces)) {
    $marketplaces = [$marketplaces];
}
$marketplaces = array_slice(array_filter(array_map(static fn ($m) => clean((string) $m, 40), $marketplaces)), 0, 10);

$errors = [];
if (mb_strlen($name) < 2) {
    $errors[] = 'name';
}
if (!preg_match('/^[0-9+\s-]{10,15}$/', $phone)) {
    $errors[] = 'phone';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Please check your name, phone number and email.', 'fields' => $errors]);
}

// ---------------------------------------------------------------------------
// 4. Send the email
// ---------------------------------------------------------------------------
$subject = sprintf('New enquiry: %s (%s)', $name, $form);

$lines = [
    "New enquiry from the Keystone Ecommerce website",
    str_repeat('-', 48),
    "Form:          $form",
    "Name:          $name",
    "Phone:         $phone",
    "Email:         $email",
    "Brand/store:   " . ($brand !== '' ? $brand : '-'),
];
if ($service !== '') {
    $lines[] = "Service:       $service";
}
$lines[] = "Marketplaces:  " . ($marketplaces ? implode(', ', $marketplaces) : '-');
if ($message !== '') {
    $lines[] = '';
    $lines[] = 'Message:';
    $lines[] = $message;
}
$lines[] = '';
$lines[] = str_repeat('-', 48);
$lines[] = 'Page:          ' . ($page !== '' ? $page : '-');
$lines[] = 'Sent:          ' . gmdate('d M Y, H:i') . ' UTC';
$lines[] = '';
$lines[] = 'Reply to this email to answer the customer directly.';
$body = implode("\r\n", $lines);

// Header values are already stripped of line breaks by clean(), which blocks header injection.
$headers = [
    'From: ' . FROM_NAME . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: KeystoneWebsite',
];

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

if (!$sent) {
    error_log('Keystone contact form: mail() failed');
    respond(500, ['ok' => false, 'error' => 'Sorry, your message could not be sent. Please call or WhatsApp us.']);
}

// Record this submission for rate limiting (timestamps only).
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

respond(200, ['ok' => true]);
