<?php
// Receives the quote form and emails it to the business. Edit the two addresses below.
$TO   = 'info.cee001@gmail.com';        // where enquiries are delivered
$FROM = 'no-reply@ceetechsl.com';       // must be an address on your own domain (create it in Hostinger Emails)

header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }

$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }
if (!empty($d['website'])) { echo '{"ok":true}'; exit; }   // spam trap: real visitors leave this empty

$clean = fn($v, $n = 500) => trim(preg_replace('/[\r\n]+/', ' ', mb_substr(strip_tags((string)$v), 0, $n)));
$list  = fn($v) => is_array($v) ? implode(', ', array_map(fn($x) => $clean($x, 120), array_slice($v, 0, 30))) : '';

$name = $clean($d['name'] ?? '', 120);
$contact = $clean($d['contact'] ?? '', 160);
if ($name === '' || $contact === '') { http_response_code(422); echo '{"ok":false}'; exit; }

$body = "New quote request from ceetechsl.com\n\n"
  . "Name: $name\nContact: $contact\nPreferred method: " . $clean($d['method'] ?? '', 40) . "\n"
  . "Services: " . $list($d['services'] ?? []) . "\nNeeds: " . $list($d['needs'] ?? []) . "\n"
  . "Timeline: " . $clean($d['timeline'] ?? '', 60) . "\n\nDescription:\n"
  . trim(mb_substr(strip_tags((string)($d['description'] ?? '')), 0, 3000)) . "\n";

$headers = "From: CeeTech Website <$FROM>\r\nContent-Type: text/plain; charset=UTF-8\r\n";
if (filter_var($contact, FILTER_VALIDATE_EMAIL)) $headers .= "Reply-To: $contact\r\n";

$sent = mail($TO, "Quote request from $name", $body, $headers);
if (!$sent) http_response_code(500);
echo json_encode(['ok' => $sent]);
