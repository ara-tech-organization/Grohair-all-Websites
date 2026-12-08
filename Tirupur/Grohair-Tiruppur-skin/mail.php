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

$ADMIN_EMAIL = "vaikundhavasand@gmail.com";
$GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbySqlxZy6TFs5jGncdkB9z6-pjz_2wz81tc5k5GysfTiVxcdYljqPg_RntJZHp8SmZ8yg/exec";

/* GET JSON INPUT */
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid input"
    ]);
    exit;
}

/* FIELDS */
$type      = trim($data['type'] ?? 'contact');
$name      = trim($data['name'] ?? '');
$email     = trim($data['email'] ?? '');
$phone     = trim($data['phone'] ?? '');
$treatment = trim($data['treatment'] ?? '');
$message   = trim($data['message'] ?? '');
$company   = trim($data['company'] ?? ''); // honeypot

/* HONEYPOT: silently drop bot submissions */
if ($company !== '') {
    echo json_encode([
        "success" => true,
        "message" => "Appointment submitted successfully"
    ]);
    exit;
}

/* VALIDATION */
if ($name === '' || $email === '' || $phone === '' || $treatment === '') {
    echo json_encode([
        "success" => false,
        "message" => "Missing required fields"
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid email address"
    ]);
    exit;
}

/* SAFE OUTPUT */
$type_safe      = htmlspecialchars($type, ENT_QUOTES, 'UTF-8');
$name_safe      = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$email_safe     = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$phone_safe     = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$treatment_safe = htmlspecialchars($treatment, ENT_QUOTES, 'UTF-8');
$message_safe   = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

$timestamp = date('D, d M Y \a\t h:i A');

/* SUBJECT */
$subject = "New Consultation Request | $treatment_safe | $name_safe";

/* EMAIL TEMPLATE */
$emailBody = '
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#fff7f7;font-family:Arial,sans-serif;">
<div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #ead7d7;">

    <div style="background:#5b0a0a;padding:30px;text-align:center;color:#ffffff;">
        <div style="font-size:26px;font-weight:bold;">New Consultation Request</div>
        <div style="font-size:12px;color:#f5caca;margin-top:6px;">'.$timestamp.'</div>
    </div>

    <div style="padding:24px;">
        <p><strong>Name:</strong> '.$name_safe.'</p>
        <p><strong>Email:</strong> '.$email_safe.'</p>
        <p><strong>Phone:</strong> '.$phone_safe.'</p>
        <p><strong>Skin Concern:</strong> '.$treatment_safe.'</p>
        <p><strong>Message:</strong><br>'.($message_safe ?: 'None').'</p>
    </div>

    <div style="text-align:center;padding:20px;">
        <a href="tel:'.$phone_safe.'" style="background:#5b0a0a;color:#fff;padding:10px 15px;border-radius:6px;text-decoration:none;margin:5px;display:inline-block;">Call</a>
        <a href="https://wa.me/'.preg_replace('/\D/', '', $phone).'" style="background:#16a34a;color:#fff;padding:10px 15px;border-radius:6px;text-decoration:none;margin:5px;display:inline-block;">WhatsApp</a>
    </div>

</div>
</body>
</html>
';

/* HEADERS */
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Grohair Tiruppur <no-reply@adgrohair.com>\r\n";
$headers .= "Reply-To: $email\r\n";

/* SEND MAIL */
$mailSent = mail($ADMIN_EMAIL, $subject, $emailBody, $headers);

/* SEND TO GOOGLE SHEET */
$sheetPayload = [
    "type"      => $type,
    "name"      => $name,
    "email"     => $email,
    "phone"     => $phone,
    "treatment" => $treatment,
    "message"   => $message
];

$sheetSent = false;

if (!empty($GOOGLE_SCRIPT_URL) && $GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEBAPP_URL") {
    $ch = curl_init($GOOGLE_SCRIPT_URL);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($sheetPayload));
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 15);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

    $sheetResponse = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($sheetResponse !== false && $httpCode >= 200 && $httpCode < 300) {
        $sheetSent = true;
    }
}

/* RESPONSE */
echo json_encode([
    "success" => ($mailSent || $sheetSent),
    "mail_sent" => $mailSent,
    "sheet_sent" => $sheetSent,
    "message" => ($mailSent || $sheetSent) ? "Appointment submitted successfully" : "Mail and Sheet both failed"
]);
