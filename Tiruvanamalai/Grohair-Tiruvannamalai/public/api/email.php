<?php
// Self-contained mail endpoint for the Contact + Book Appointment forms.
// Upload this single file to public_html/api/email.php

const RECIPIENT_EMAIL = 'tiruvannamalai@adgrohair.com';
const RECIPIENT_NAME  = 'Advanced GroHair & GloSkin - Tiruvannamalai';
// Must be a mailbox on this Hostinger domain (hPanel -> Emails).
const FROM_EMAIL = 'noreply@adgrohairgloskintiruvannamalai.com';
const FROM_NAME  = 'GroHair Tiruvannamalai Website';
const ALLOWED_ORIGINS = [
    'https://adgrohairgloskintiruvannamalai.com',
    'https://www.adgrohairgloskintiruvannamalai.com',
];

function respond(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($payload);
    exit;
}

function clean(string $value): string
{
    return trim(filter_var($value, FILTER_SANITIZE_FULL_SPECIAL_CHARS));
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$json = json_decode(file_get_contents('php://input'), true);
$data = is_array($json) ? $json : $_POST;

// Honeypot
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

$name      = clean((string)($data['name']      ?? ''));
$phone     = clean((string)($data['phone']     ?? ''));
$emailRaw  = trim((string)($data['email']      ?? ''));
$treatment = clean((string)($data['treatment'] ?? ''));
$date      = clean((string)($data['date']      ?? ''));
$time      = clean((string)($data['time']      ?? ''));
$source    = clean((string)($data['source']    ?? 'Website'));
$message   = clean((string)($data['message']   ?? ''));
$email     = filter_var($emailRaw, FILTER_VALIDATE_EMAIL);

$missing = [];
if ($name === '')  $missing[] = 'name';
if ($phone === '') $missing[] = 'phone';
if (!$email)       $missing[] = 'email';
if ($missing) {
    respond(422, ['ok' => false, 'error' => 'Missing required fields', 'missing' => $missing]);
}

$subject = sprintf('New enquiry (%s) - %s', $source, $name);
$body = "A new request has been received from the website ({$source}).\n\n"
      . "Name      : {$name}\n"
      . "Phone     : {$phone}\n"
      . "Email     : {$email}\n"
      . "Treatment : {$treatment}\n"
      . "Date      : {$date}\n"
      . "Time      : {$time}\n\n"
      . "Message:\n" . ($message !== '' ? $message : '(none)') . "\n\n"
      . "---\nSubmitted on: " . date('Y-m-d H:i:s') . "\n"
      . 'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . "\n";

$headers = [
    sprintf('From: %s <%s>', FROM_NAME, FROM_EMAIL),
    sprintf('Reply-To: %s <%s>', $name, $email),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = mail(
    sprintf('%s <%s>', RECIPIENT_NAME, RECIPIENT_EMAIL),
    $subject,
    $body,
    implode("\r\n", $headers),
    '-f' . FROM_EMAIL
);

if (!$sent) {
    error_log('[email.php] mail() failed for ' . $email);
    respond(500, ['ok' => false, 'error' => 'Mail delivery failed']);
}

respond(200, ['ok' => true]);
