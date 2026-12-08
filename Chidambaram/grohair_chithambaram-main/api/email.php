<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header("Content-Type: application/json");
date_default_timezone_set("Asia/Kolkata");

// =========================
// ⚙️ CONFIG
// =========================
$ADMIN_EMAIL = "chidambaram@adgrohair.com";
$GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx_B3LZ16riId09v3xZR6-n8MMjjZBlBM-il3px-F-gb1kr_QM0n-B1cqKsK1pTj7O8Qw/exec";

// =========================
// 📥 INPUT (JSON + FORM SUPPORT)
// =========================
$input = json_decode(file_get_contents("php://input"), true);

$name    = strip_tags(trim($input['name'] ?? $_POST['name'] ?? ''));
$email   = strip_tags(trim($input['email'] ?? $_POST['email'] ?? ''));
$phone   = strip_tags(trim($input['phone'] ?? $_POST['phone'] ?? ''));
$date    = strip_tags(trim($input['date'] ?? $_POST['date'] ?? ''));
$time    = strip_tags(trim($input['time'] ?? $_POST['time'] ?? ''));
$message = strip_tags(trim($input['message'] ?? $_POST['message'] ?? ''));

// =========================
// ✅ VALIDATION
// =========================
if (empty($name) || empty($phone)) {
    echo json_encode([
        "success" => false,
        "message" => "Name and phone are required"
    ]);
    exit;
}

if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid email"
    ]);
    exit;
}

// =========================
// 🛡️ SAFE OUTPUT
// =========================
$name_safe  = htmlspecialchars($name);
$email_safe = htmlspecialchars($email);
$phone_safe = htmlspecialchars($phone);
$date_safe  = htmlspecialchars($date);
$time_safe  = htmlspecialchars($time);
$msg_safe   = htmlspecialchars($message);

$timestamp = date('D, d M Y \a\t h:i A');

// =========================
// 📧 EMAIL TEMPLATE (PREMIUM UI)
// =========================
$subject = "Consultation Booking | $name_safe";

$emailBody = '
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial;">
<div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden;">

    <div style="background:#dc2626;color:#fff;padding:25px;text-align:center;">
        <h2 style="margin:0;">New Consultation Booking</h2>
        <p style="margin:5px 0 0;font-size:12px;">'.$timestamp.'</p>
    </div>

    <div style="padding:20px;">
        <p><strong>Name:</strong> '.$name_safe.'</p>
        <p><strong>Phone:</strong> '.$phone_safe.'</p>
        <p><strong>Email:</strong> '.($email_safe ?: 'Not provided').'</p>
        <p><strong>Date:</strong> '.$date_safe.'</p>
        <p><strong>Time:</strong> '.$time_safe.'</p>
        <p><strong>Message:</strong> '.($msg_safe ?: 'No message').'</p>
    </div>

    <div style="text-align:center;padding:20px;">
        <a href="tel:'.$phone_safe.'" style="background:#dc2626;color:#fff;padding:10px 15px;border-radius:6px;text-decoration:none;margin:5px;">Call</a>
        <a href="https://wa.me/'.preg_replace('/\D/', '', $phone_safe).'" style="background:#16a34a;color:#fff;padding:10px 15px;border-radius:6px;text-decoration:none;margin:5px;">WhatsApp</a>
    </div>

</div>
</body>
</html>
';

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: GroHair <no-reply@adgrohairgloskinchidambaram.in>\r\n";
$headers .= "Reply-To: $email\r\n";

// =========================
// 📧 SEND EMAIL
// =========================
$mailSent = mail($ADMIN_EMAIL, $subject, $emailBody, $headers);

// =========================
// 📊 GOOGLE SHEETS
// =========================
$sheetStatus = false;
$sheetResponse = null;

$payload = json_encode([
    "name" => $name,
    "email" => $email,
    "phone" => $phone,
    "date" => $date,
    "time" => $time,
    "message" => $message
]);

$ch = curl_init($GOOGLE_SCRIPT_URL);

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true); // 🔥 FIX REDIRECT
curl_setopt($ch, CURLOPT_TIMEOUT, 10);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json'
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

$sheetResponse = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

if ($httpCode >= 200 && $httpCode < 300) {
    $sheetStatus = true;
}

// =========================
// 🎯 FINAL RESPONSE
// =========================
echo json_encode([
    "success" => $mailSent || $sheetStatus,
    "email_sent" => $mailSent,
    "sheet_saved" => $sheetStatus,
    "message" => ($mailSent || $sheetStatus)
        ? "Booking submitted successfully"
        : "Something failed",
    "debug" => [
        "sheet_http_code" => $httpCode,
        "sheet_response" => $sheetResponse
    ]
]);
