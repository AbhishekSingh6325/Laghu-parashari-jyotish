<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-API-Key");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// Change this key and match it in Admin -> 5. Auto-Sync & JSON -> Server Write Secret Key
$WRITE_SECRET_KEY = "vedic-secret-2026";
$DATA_FILE = __DIR__ . "/site-data.json";

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    if (!file_exists($DATA_FILE)) {
        echo json_encode(["ok" => true, "empty" => true]);
        exit;
    }
    $raw = file_get_contents($DATA_FILE);
    echo $raw ?: json_encode(["ok" => true, "empty" => true]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $providedKey = $_SERVER["HTTP_X_API_KEY"] ?? "";
    if (!hash_equals($WRITE_SECRET_KEY, $providedKey)) {
        http_response_code(401);
        echo json_encode(["ok" => false, "error" => "Invalid Server Write Secret Key"]);
        exit;
    }

    $body = file_get_contents("php://input");
    $decoded = json_decode($body, true);
    if (!is_array($decoded) || !isset($decoded["site"])) {
        http_response_code(400);
        echo json_encode(["ok" => false, "error" => "Invalid JSON payload"]);
        exit;
    }

    $pretty = json_encode($decoded, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if (file_put_contents($DATA_FILE, $pretty, LOCK_EX) === false) {
        http_response_code(500);
        echo json_encode(["ok" => false, "error" => "Failed to write site-data.json"]);
        exit;
    }

    echo json_encode(["ok" => true, "savedAt" => date("c")]);
    exit;
}

http_response_code(405);
echo json_encode(["ok" => false, "error" => "Method not allowed"]);
