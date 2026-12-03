const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const WRITE_SECRET_KEY = process.env.WRITE_SECRET_KEY || "vedic-secret-2026";
const DATA_FILE = path.join(__dirname, "site-data.json");
const UPLOADS_DIR = path.join(__dirname, "uploads");

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

app.use(express.json({ limit: "8mb" }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, X-API-Key");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use(express.static(__dirname));

app.get("/api/data", (req, res) => {
  if (!fs.existsSync(DATA_FILE)) {
    return res.json({ ok: true, empty: true });
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    res.type("application/json").send(raw);
  } catch (err) {
    res.status(500).json({ ok: false, error: "Could not read site-data.json" });
  }
});

app.post("/api/data", (req, res) => {
  const key = req.header("X-API-Key") || "";
  if (key !== WRITE_SECRET_KEY) {
    return res.status(401).json({ ok: false, error: "Invalid Server Write Secret Key" });
  }

  const payload = req.body;
  if (!payload || typeof payload !== "object" || !payload.site) {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
  }

  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), "utf8");
    res.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ ok: false, error: "Failed to write site-data.json" });
  }
});

app.post("/api/upload", (req, res) => {
  const key = req.header("X-API-Key") || "";
  if (key !== WRITE_SECRET_KEY) {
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
  console.log(`Vedic Jyotish website + auto-sync API running at http://localhost:${PORT}`);
});
