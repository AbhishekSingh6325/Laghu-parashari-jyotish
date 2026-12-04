const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PIN = String(process.env.ADMIN_PIN || "2026").trim();
const WRITE_SECRET_KEY = String(process.env.WRITE_SECRET_KEY || "vedic-secret-2026").trim();
const DATA_FILE = path.join(__dirname, "site-data.json");
const UPLOADS_DIR = path.join(__dirname, "uploads");

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const pinAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

function checkPinRateLimit(ip) {
  const now = Date.now();
  const entry = pinAttempts.get(ip);
  if (!entry) return { blocked: false, remainingMs: 0 };
  if (entry.lockedUntil && entry.lockedUntil > now) {
    return { blocked: true, remainingMs: entry.lockedUntil - now };
  }
  if (entry.lockedUntil && entry.lockedUntil <= now) {
    pinAttempts.delete(ip);
    return { blocked: false, remainingMs: 0 };
  }
  return { blocked: false, remainingMs: 0 };
}

function recordFailedPin(ip) {
  const now = Date.now();
  const entry = pinAttempts.get(ip) || { count: 0, firstAt: now, lockedUntil: 0 };
  if (now - entry.firstAt > LOCK_MS) {
    entry.count = 0;
    entry.firstAt = now;
  }
  entry.count += 1;
  if (entry.count >= MAX_ATTEMPTS) {
    entry.lockedUntil = now + LOCK_MS;
  }
  pinAttempts.set(ip, entry);
}

function clearFailedPin(ip) {
  pinAttempts.delete(ip);
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function sanitizePublicPayload(rawObj) {
  if (!rawObj || typeof rawObj !== "object") return rawObj;
  const copy = JSON.parse(JSON.stringify(rawObj));
  if (copy.site && typeof copy.site === "object") {
    delete copy.site.adminPin;
    delete copy.site.writeSecretKey;
    if (copy.site.trackon && typeof copy.site.trackon === "object") {
      delete copy.site.trackon.apiKey;
    }
  }
  return copy;
}

app.use(express.json({ limit: "8mb" }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, X-API-Key");
  res.header("X-Content-Type-Options", "nosniff");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use(express.static(__dirname));

app.post("/api/verify-pin", (req, res) => {
  const ip = req.ip || req.socket?.remoteAddress || "unknown";
  const status = checkPinRateLimit(ip);
  if (status.blocked) {
    const mins = Math.ceil(status.remainingMs / 60000);
    return res.status(429).json({
      ok: false,
      error: `Too many wrong PIN attempts. Try again after ${mins} minute(s).`
    });
  }

  const enteredPin = String(req.body?.pin || "").trim();
  if (!safeEqual(enteredPin, ADMIN_PIN)) {
    recordFailedPin(ip);
    const after = checkPinRateLimit(ip);
    if (after.blocked) {
      return res.status(429).json({
        ok: false,
        error: "Too many wrong PIN attempts. Locked for 15 minutes."
      });
    }
    return res.status(401).json({ ok: false, error: "Incorrect Admin PIN." });
  }

  clearFailedPin(ip);
  return res.json({ ok: true });
});

app.get("/api/data", (req, res) => {
  if (!fs.existsSync(DATA_FILE)) {
    return res.json({ ok: true, empty: true });
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    res.json(sanitizePublicPayload(parsed));
  } catch (err) {
    res.status(500).json({ ok: false, error: "Could not read site-data.json" });
  }
});

app.post("/api/data", (req, res) => {
  const key = req.header("X-API-Key") || "";
  if (!safeEqual(key, WRITE_SECRET_KEY)) {
    return res.status(401).json({ ok: false, error: "Invalid Server Write Secret Key" });
  }

  const payload = req.body;
  if (!payload || typeof payload !== "object" || !payload.site) {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
  }

  try {
    const cleanPayload = sanitizePublicPayload(payload);
    fs.writeFileSync(DATA_FILE, JSON.stringify(cleanPayload, null, 2), "utf8");
    res.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ ok: false, error: "Failed to write site-data.json" });
  }
});

app.post("/api/upload", (req, res) => {
  const key = req.header("X-API-Key") || "";
  if (!safeEqual(key, WRITE_SECRET_KEY)) {
    return res.status(401).json({ ok: false, error: "Invalid Server Write Secret Key" });
  }

  const { filename, dataUrl } = req.body || {};
  const match = String(dataUrl || "").match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
  if (!match) {
    return res.status(400).json({ ok: false, error: "Unsupported image format" });
  }

  const ext = match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
  const baseName = path.basename(String(filename || "img"), path.extname(String(filename || "img"))).replace(/[^a-zA-Z0-9_-]/g, "_") || "upload";
  const outName = `${baseName}-${Date.now()}.${ext}`;
  const outPath = path.join(UPLOADS_DIR, outName);

  try {
    fs.writeFileSync(outPath, Buffer.from(match[2], "base64"));
    res.json({ ok: true, url: `uploads/${outName}` });
  } catch (err) {
    res.status(500).json({ ok: false, error: "Failed to save uploaded image" });
  }
});

app.listen(PORT, () => {
  console.log(`Vedic Jyotish website + secured API running at http://localhost:${PORT}`);
});
