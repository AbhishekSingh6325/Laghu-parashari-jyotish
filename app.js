// Dynamic Website State + Secret Search Bar Admin Control Panel
// Secret trigger code in navbar search box: "guruji-admin" (or "abhi-admin")
// Shortcut: Press Ctrl+Shift+A or Cmd+Shift+A anytime to open/focus the secret admin unlock prompt.

const SECRET_ADMIN_CODES = ["guruji-admin", "abhi-admin"];
const DEFAULT_ADMIN_PIN = "2026";

const STORAGE_KEYS = {
  SITE: "vedic_dynamic_site_v1",
  VIDEOS: "vedic_dynamic_videos_v1",
  BOOKS: "vedic_dynamic_books_v1",
  CART: "vedic_dynamic_cart_v1",
  ORDERS: "vedic_dynamic_orders_v1",
  INQUIRIES: "vedic_dynamic_inquiries_v1",
  ADMIN_UNLOCKED: "vedic_dynamic_admin_unlocked_v1",
  ADMIN_PIN: "vedic_dynamic_admin_pin_v1",
  SYNC_CONFIG: "vedic_dynamic_sync_config_v1",
  GALLERY: "vedic_dynamic_gallery_v1",
  PANCHANG: "vedic_dynamic_panchang_v1",
  FAQS: "vedic_dynamic_faqs_v1",
  VIDEO_CATEGORIES: "vedic_dynamic_video_categories_v1",
  ANALYTICS: "vedic_dynamic_analytics_v1"
};

const DEFAULT_VIDEO_CATEGORIES = ["Uncategorized", "Kundali", "Jyotish", "Muhurta Shastra", "Grah Gochar", "Beginner Course"];

const DEFAULT_ANALYTICS = {
  totalSiteVisits: 0,
  todaySiteVisits: 0,
  lastVisitDate: "",
  totalVideoSeen: 0,
  videoSeenById: {}
};

const DEFAULT_PANCHANG = {
  tithi: "Shukla Paksha Panchami",
  nakshatra: "Pushya Nakshatra",
  muhurtaNote: "Auspicious day for study, granth reading, and Vedic sadhana.",
  upiId: "vedicjyotish@upi",
  shippingCharge: 50
};

const DEFAULT_GALLERY = [
  {
    id: "gal-1",
    title: "Vedic Pravachan & Kundali Session",
    album: "Satsang & Pravachan",
    date: "2026",
    image: "",
    caption: "Classical Parashari Jyotish and Laghu Parashari discourse session."
  },
  {
    id: "gal-2",
    title: "Granth & Book Publication Archive",
    album: "Books & Granth",
    date: "2026",
    image: "",
    caption: "Traditional Hindi and Sanskrit Jyotish granths compiled for students."
  },
  {
    id: "gal-3",
    title: "Muhurta & Panchang Guidance",
    album: "Muhurta & Events",
    date: "2026",
    image: "",
    caption: "Shastriya muhurta consultation and family guidance."
  }
];

const DEFAULT_FAQS = [
  {
    id: "faq-1",
    q: "How are book orders delivered and confirmed?",
    a: "Add books to your cart, choose UPI/QR or WhatsApp order flow, and submit your shipping details. You can also track and update order status inside Admin."
  },
  {
    id: "faq-2",
    q: "Are the YouTube discourses suitable for beginners in Jyotish?",
    a: "Yes, videos cover foundational concepts like Bhavas, Rashis, Nakshatras, Dashas, and Muhurta in clear, practical language."
  },
  {
    id: "faq-3",
    q: "Can I add or edit Panchang notes, Gallery items, and FAQs dynamically?",
    a: "Yes, open the Hidden Admin Control Center via the search box or Ctrl+Shift+A to manage Biography, Videos, Books, Gallery, Panchang/FAQs, Orders, and Sync."
  }
];

const DEFAULT_SITE_DATA = {
  siteName: "Vedic Jyotish Kendra",
  logoImage: "",
  guruImage: "",
  guruName: "Pt. Shri Ramashankar Shastri Ji",
  guruSubtitle: "Jyotishacharya & Vedic Scholar (45+ Years of Sadhana)",
  shloka: '"Jyotisham Suryadi Grahanam Bodhakam Shastram"',
  whatsappNumber: "918858115318",
  location: "Raebareli & Varanasi, Uttar Pradesh, India",
  phone: "+91 88581 15318",
  email: "contact@vedicjyotishkendra.in",
  timings: "Morning 9:00 AM - 1:00 PM | Evening 4:00 PM - 7:00 PM",
  shortIntro:
    "With over four decades of dedicated study in Parashari Jyotish, Muhurta Shastra, and Vedic Panchang, Dada Ji has guided thousands of families and authored foundational Hindi and Sanskrit books on classical astrology.",
  biography:
    "Born into a traditional family of Sanskrit scholars, Pt. Shri Ramashankar Shastri Ji studied classical Jyotish, Muhurta Shastra, and Vedic Panchang from an early age. Over more than 45 years, he has guided families across generations, authored structured books for students of astrology, and shared free video lessons on YouTube so anyone can learn authentic principles.",
  philosophyQuote:
    "True Jyotish guides right action and clarity of mind; it should never spread fear.",
  siteNameHi: "वैदिक ज्योतिष केंद्र",
  guruNameHi: "राजेंद्र प्रताप सिंह",
  guruSubtitleHi: "लघु पाराशरी एवं वैदिक ज्योतिष मार्गदर्शक",
  shortIntroHi:
    "पाराशरी ज्योतिष, लघु पाराशरी सिद्धांत, मुहूर्त शास्त्र और वैदिक पंचांग के गहन अध्ययन व मार्गदर्शन के माध्यम से शास्त्रीय ज्ञान को सरल रूप में प्रस्तुत किया गया है।",
  biographyHi:
    "राजेंद्र प्रताप सिंह जी के मार्गदर्शन में लघु पाराशरी, कुंडली विश्लेषण, दशा प्रणाली और वैदिक पंचांग से जुड़े प्रामाणिक सिद्धांतों व व्यावहारिक ज्ञान को साझा किया जाता है।",
  philosophyQuoteHi:
    "सच्चा ज्योतिष सही कर्म और मन की स्पष्टता का मार्गदर्शन देता है; यह कभी भय नहीं फैलाता।",
  locationHi: "रायबरेली एवं वाराणसी, उत्तर प्रदेश, भारत",
  timingsHi: "प्रातः 9:00 AM - 1:00 PM | सायं 4:00 PM - 7:00 PM",
  booksAndOrderEnabled: false
};

const DEFAULT_VIDEOS = [
  {
    id: "vid-1",
    youtubeId: "dQw4w9WgXcQ",
    title: "Laghu Parashari - Yogakaraka Graha aur Kendra-Trikona Siddhant",
    category: "Kundali",
    duration: "28:40",
    description: "Laghu Parashari ke anusar Yogakaraka grahon ki pehchan aur bhav fal ka shastriya vishleshan."
  },
  {
    id: "vid-2",
    youtubeId: "M7lc1UVf-VE",
    title: "Vedic Jyotish Ke Mool Siddhant aur Dasha Vichar",
    category: "Jyotish",
    duration: "34:15",
    description: "Parashari Jyotish ke mool niyam, graha drishti aur dasha phal samajhne ka margdarshan."
  },
  {
    id: "vid-3",
    youtubeId: "aqz-KE-bpKQ",
    title: "Vivah Muhurta aur Gun Milan ka Vastavik Rahasya",
    category: "Muhurta Shastra",
    duration: "22:10",
    description: "Shubh muhurta chayan, panchang shuddhi aur vivah melak ke pramukh niyam."
  },
  {
    id: "vid-4",
    youtubeId: "dQw4w9WgXcQ",
    title: "Grah Gochar Vishleshan - Shani, Guru aur Rahu-Ketu ka Prabhav",
    category: "Grah Gochar",
    duration: "25:50",
    description: "Lagna kundali se grah gochar ka vyavaharik phal kathan kaise karein."
  },
  {
    id: "vid-5",
    youtubeId: "M7lc1UVf-VE",
    title: "Beginner Course - 12 Rashiyan, 12 Bhav aur 9 Graha Parichay",
    category: "Beginner Course",
    duration: "31:05",
    description: "Naye vidyarthiyon ke liye kundali padhne ki shuruati aur spasht pathshala."
  }
];

const DEFAULT_BOOKS = [
  {
    id: "book-1",
    title: "Brihat Kundali Vigyan (Part 1 & 2)",
    language: "Hindi & Sanskrit",
    pages: 340,
    price: 450,
    stock: 25,
    available: true,
    badge: "Bestseller",
    image: "",
    description: "Complete step-by-step manual on horoscope casting, house lords, yogas, and Dasha prediction."
  },
  {
    id: "book-2",
    title: "Nakshatra Rahasya evam Phalit Darpan",
    language: "Hindi",
    pages: 260,
    price: 350,
    stock: 18,
    available: true,
    badge: "New Edition",
    image: "",
    description: "Detailed analysis of all 27 Nakshatras, their Padas, deities, and practical life results."
  },
  {
    id: "book-3",
    title: "Saral Muhurta evam Panchang Bodh",
    language: "Hindi",
    pages: 210,
    price: 299,
    stock: 30,
    available: true,
    badge: "Classic",
    image: "",
    description: "Essential handbook for selecting auspicious Muhurtas for Griha Pravesh, Vivah, and Vyapar."
  }
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
}


const DAILY_PANCHANG_SCHEDULE = [
  { tithi: "Ravivar Shastriya Din", nakshatra: "Surya / Pushya Anukool", muhurtaNote: "Auspicious for granth study, Surya arghya, and spiritual reading." },
  { tithi: "Somvar Chandra Din", nakshatra: "Rohini / Mrigashira", muhurtaNote: "Favorable for family harmony, peace, and Vedic sadhana." },
  { tithi: "Mangalvar Shastriya Din", nakshatra: "Anuradha / Uttara Ashadha", muhurtaNote: "Good for disciplined action, courage, and practical planning." },
  { tithi: "Budhvar Vidya Din", nakshatra: "Revati / Ashwini", muhurtaNote: "Ideal for astrology study, calculations, writing, and learning." },
  { tithi: "Guruvar Guru Sadhana Din", nakshatra: "Pushya / Punarvasu", muhurtaNote: "Auspicious day for study, granth reading, and Vedic sadhana." },
  { tithi: "Shukravar Shanti & Kalyan Din", nakshatra: "Bharani / Purva Phalguni", muhurtaNote: "Favorable for auspicious preparations, arts, and family welfare." },
  { tithi: "Shanivar Shani Shanti Din", nakshatra: "Shravana / Shata-bhisha", muhurtaNote: "Suited for patience, seva, shanti upay, and steady work." }
];

function getTodayDateKey() {
  const now = new Date();
  return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
}

function getFormattedTodayLabel() {
  try {
    return new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" });
  } catch (_) {
    return getTodayDateKey();
  }
}

function getAutoDailyPanchang() {
  const now = new Date();
  const dayIdx = now.getDay();
  const base = DAILY_PANCHANG_SCHEDULE[dayIdx] || DAILY_PANCHANG_SCHEDULE[4];
  return {
    ...DEFAULT_PANCHANG,
    ...base,
    autoDate: getTodayDateKey(),
    displayDate: getFormattedTodayLabel()
  };
}

function getPanchangData() {
  const stored = readJson(STORAGE_KEYS.PANCHANG, {});
  const autoToday = getAutoDailyPanchang();
  // If user manually saved panchang on today's date, respect it; otherwise auto-update for today's date while keeping upiId & shippingCharge
  if (stored && stored.savedOnDate === getTodayDateKey()) {
    return {
      ...autoToday,
      ...stored,
      displayDate: getFormattedTodayLabel()
    };
  }
  return {
    ...autoToday,
    upiId: stored?.upiId || DEFAULT_PANCHANG.upiId,
    shippingCharge: stored?.shippingCharge ?? DEFAULT_PANCHANG.shippingCharge
  };
}

function savePanchangData(nextData) {
  writeJson(STORAGE_KEYS.PANCHANG, { ...getPanchangData(), ...nextData, savedOnDate: getTodayDateKey() });
  renderPanchangBar();
  renderCartSection();
  pushToBackendServer(true);
}

function getGalleryItems() {
  return readJson(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY);
}

function saveGalleryItems(items) {
  writeJson(STORAGE_KEYS.GALLERY, items);
  renderGalleryFilterBar();
  renderGalleryGrid();
  renderAdminLists();
  pushToBackendServer(true);
}

function getFaqItems() {
  return readJson(STORAGE_KEYS.FAQS, DEFAULT_FAQS);
}

function saveFaqItems(items) {
  writeJson(STORAGE_KEYS.FAQS, items);
  renderFaqAccordion();
  renderAdminLists();
  pushToBackendServer(true);
}

function getSiteData() {
  return { ...DEFAULT_SITE_DATA, ...readJson(STORAGE_KEYS.SITE, {}) };
}

function saveSiteData(nextSite) {
  writeJson(STORAGE_KEYS.SITE, { ...getSiteData(), ...nextSite });
  renderAllDynamicViews();
  pushToBackendServer(true);
}

function normalizeVideoItem(v, idx = 0) {
  if (!v || typeof v !== "object") return null;
  const rawYt = v.youtubeId || v.videoId || v.url || v.link || "";
  const ytId = extractYouTubeId(String(rawYt || ""));
  if (!ytId) return null;
  const cleanCat = String(v.category || "").trim() || "Uncategorized";
  return {
    ...v,
    id: v.id || ("vid-" + idx + "-" + ytId),
    youtubeId: ytId,
    title: String(v.title || "Vedic Jyotish Discourse").trim(),
    category: cleanCat,
    duration: String(v.duration || "20:00").trim(),
    description: String(v.description || "").trim()
  };
}

function getVideos() {
  const raw = readJson(STORAGE_KEYS.VIDEOS, null);
  if (Array.isArray(raw) && raw.length) {
    const normalized = raw.map((v, i) => normalizeVideoItem(v, i)).filter(Boolean);
    if (normalized.length) return normalized;
  }
  return DEFAULT_VIDEOS.map((v, i) => normalizeVideoItem(v, i)).filter(Boolean);
}

function saveVideos(videos) {
  const normalized = (Array.isArray(videos) ? videos : []).map((v, i) => normalizeVideoItem(v, i)).filter(Boolean);
  writeJson(STORAGE_KEYS.VIDEOS, normalized);
  renderVideosGrid();
  renderVideoFilterBar();
  renderCategoryWiseVideosPage();
  renderAdminLists();
  pushToBackendServer(true);
}

function getBooks() {
  return readJson(STORAGE_KEYS.BOOKS, DEFAULT_BOOKS);
}

function saveBooks(books) {
  writeJson(STORAGE_KEYS.BOOKS, books);
  renderBooksGrid();
  renderCartSection();
  renderAdminLists();
  pushToBackendServer(true);
}

function getCart() {
  return readJson(STORAGE_KEYS.CART, []);
}

function saveCart(cart) {
  writeJson(STORAGE_KEYS.CART, cart);
  updateCartBadges();
  renderCartSection();
}

function getAdminPin() {
  return localStorage.getItem(STORAGE_KEYS.ADMIN_PIN) || DEFAULT_ADMIN_PIN;
}

function isAdminSessionUnlocked() {
  return sessionStorage.getItem(STORAGE_KEYS.ADMIN_UNLOCKED) === "true";
}

function setAdminSessionUnlocked(unlocked) {
  if (unlocked) {
    sessionStorage.setItem(STORAGE_KEYS.ADMIN_UNLOCKED, "true");
  } else {
    sessionStorage.removeItem(STORAGE_KEYS.ADMIN_UNLOCKED);
  }
}

function extractYouTubeId(input) {
  if (!input) return "";
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match && match[1]) return match[1];
  }
  return trimmed;
}

function handleSecretSearchSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("secretSearchInput");
  if (!input) return;
  const raw = input.value.trim();
  const normalized = raw.toLowerCase();

  if (SECRET_ADMIN_CODES.includes(normalized)) {
    input.value = "";
    if (!document.getElementById("secretAdminWrapper")) {
      setAdminSessionUnlocked(false);
      window.location.href = "index.html#admin";
      return;
    }
    openSecretAdminGate();
    return;
  }

  if (!document.getElementById("videosGrid") && !document.getElementById("booksGrid")) {
    window.location.href = raw ? "index.html?q=" + encodeURIComponent(raw) + "#books" : "index.html#books";
    return;
  }

  renderVideosGrid(normalized);
  renderBooksGrid(normalized);

  const feedback = document.getElementById("searchFilterFeedback");
  if (feedback) {
    if (normalized) {
      feedback.innerHTML =
        '<div class="alert alert-warning d-flex justify-content-between align-items-center py-2 px-3 small mb-4">' +
        '<span>Showing results for: <strong>' + escapeHtml(raw) + '</strong></span>' +
        '<button type="button" class="btn btn-sm btn-outline-dark" onclick="clearSearchFilter()">Clear Filter</button>' +
        '</div>';
    } else {
      feedback.innerHTML = "";
    }
  }
}

function handleSecretSearchLiveInput() {
  const input = document.getElementById("secretSearchInput");
  if (!input) return;
  const normalized = input.value.trim().toLowerCase();
  if (SECRET_ADMIN_CODES.includes(normalized) && input.value.length >= 11) {
    input.value = "";
    openSecretAdminGate();
  }
}

function clearSearchFilter() {
  const input = document.getElementById("secretSearchInput");
  if (input) input.value = "";
  const feedback = document.getElementById("searchFilterFeedback");
  if (feedback) feedback.innerHTML = "";
  renderVideosGrid("");
  renderBooksGrid("");
}

function openSecretAdminGate() {
  const wrapper = document.getElementById("secretAdminWrapper");
  const lockBox = document.getElementById("adminPinGate");
  const dashboardBox = document.getElementById("adminDashboard");
  if (!wrapper) return;

  wrapper.classList.remove("d-none");
  wrapper.scrollIntoView({ behavior: "smooth", block: "start" });

  if (isAdminSessionUnlocked()) {
    lockBox.classList.add("d-none");
    dashboardBox.classList.remove("d-none");
    populateAdminForms();
    renderAdminLists();
  } else {
    lockBox.classList.remove("d-none");
    dashboardBox.classList.add("d-none");
    setTimeout(() => document.getElementById("adminPinInput")?.focus(), 100);
  }
}

async function unlockAdminPanel(event) {
  event.preventDefault();
  const pinInput = document.getElementById("adminPinInput");
  const statusEl = document.getElementById("adminPinError");
  const entered = (pinInput?.value || "").trim();
  if (!entered) return;

  const completeUnlock = () => {
    setAdminSessionUnlocked(true);
    if (statusEl) statusEl.textContent = "";
    pinInput.value = "";
    document.getElementById("adminPinGate")?.classList.add("d-none");
    document.getElementById("adminDashboard")?.classList.remove("d-none");
    populateAdminForms();
    renderAdminLists();
  };

  try {
    const cfg = getBackendSyncConfig();
    const baseUrl = (cfg.endpointUrl || "/api/data").replace(/\/api\/data.*$/, "").replace(/api\.php.*$/, "");
    const verifyUrl = cfg.endpointUrl === "api.php" ? "api.php?action=verify_pin" : (baseUrl + "/api/verify-pin");
    const res = await fetch(verifyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: entered })
    });
    const out = await res.json().catch(() => ({}));
    if (res.ok && out.ok) {
      localStorage.setItem(STORAGE_KEYS.ADMIN_PIN, entered);
      completeUnlock();
      return;
    }
    if (statusEl) {
      statusEl.textContent = out.error || "Incorrect Admin PIN.";
    }
    return;
  } catch (_) {
    if (entered === getAdminPin()) {
      completeUnlock();
    } else if (statusEl) {
      statusEl.textContent = "Incorrect Admin PIN.";
    }
  }
}

function lockAndHideAdminPanel() {
  setAdminSessionUnlocked(false);
  const wrapper = document.getElementById("secretAdminWrapper");
  if (wrapper) wrapper.classList.add("d-none");
}

function populateAdminForms() {
  const site = getSiteData();
  const fields = {
    adminSiteName: site.siteName || "",
    adminLogoImage: site.logoImage || "",
    adminGuruImage: site.guruImage || "",
    adminBioText: site.biography || "",
    adminShortIntro: site.shortIntro || "",
    adminQuoteText: site.philosophyQuote || "",
    adminGuruName: site.guruName || "",
    adminGuruSubtitle: site.guruSubtitle || "",
    adminWhatsappNumber: site.whatsappNumber || "",
    adminLocation: site.location || "",
    adminPhone: site.phone || "",
    adminTimings: site.timings || "",
    adminSiteNameHi: site.siteNameHi || DEFAULT_SITE_DATA.siteNameHi,
    adminGuruNameHi: site.guruNameHi || DEFAULT_SITE_DATA.guruNameHi,
    adminGuruSubtitleHi: site.guruSubtitleHi || DEFAULT_SITE_DATA.guruSubtitleHi,
    adminShortIntroHi: site.shortIntroHi || DEFAULT_SITE_DATA.shortIntroHi,
    adminBioTextHi: site.biographyHi || DEFAULT_SITE_DATA.biographyHi,
    adminQuoteTextHi: site.philosophyQuoteHi || DEFAULT_SITE_DATA.philosophyQuoteHi,
    adminLocationHi: site.locationHi || DEFAULT_SITE_DATA.locationHi,
    adminTimingsHi: site.timingsHi || DEFAULT_SITE_DATA.timingsHi
  };
  const bookToggle = document.getElementById("adminBooksAndOrderEnabled");
  if (bookToggle) bookToggle.checked = site.booksAndOrderEnabled === true;
  populateCategorySelectInAdmin();
  renderVideoCategoryManager();
  renderAdminAnalytics();
  Object.entries(fields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });

  const cfg = getBackendSyncConfig();
  const epEl = document.getElementById("adminSyncEndpoint");
  const keyEl = document.getElementById("adminSyncApiKey");
  const chkEl = document.getElementById("adminAutoSyncCheck");
  if (epEl) epEl.value = cfg.endpointUrl;
  if (keyEl) keyEl.value = cfg.apiKey;
  if (chkEl) chkEl.checked = Boolean(cfg.autoSyncEnabled);

  const tCfg = getTrackonConfig();
  const tEn = document.getElementById("adminTrackonEnabled");
  const tMode = document.getElementById("adminTrackonMode");
  const tUrl = document.getElementById("adminTrackonApiUrl");
  const tKey = document.getElementById("adminTrackonApiKey");
  const tTpl = document.getElementById("adminTrackonUrlTemplate");
  if (tEn) tEn.checked = Boolean(tCfg.enabled);
  if (tMode) tMode.value = tCfg.mode || "demo";
  if (tUrl) tUrl.value = tCfg.apiUrl || "";
  if (tKey) tKey.value = tCfg.apiKey || "";
  if (tTpl) tTpl.value = tCfg.trackUrlTemplate || "https://www.trackon.in/tracking/?awb={awb}";

  const pan = getPanchangData();
  const pFields = {
    adminPanchangTithi: pan.tithi || "",
    adminPanchangNakshatra: pan.nakshatra || "",
    adminPanchangNote: pan.muhurtaNote || "",
    adminUpiId: pan.upiId || "",
    adminShippingCharge: pan.shippingCharge ?? 50
  };
  Object.entries(pFields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });
}

function toggleBooksAndOrderSection(enabled) {
  const isEnabled = Boolean(enabled);
  saveSiteData({
    booksAndOrderEnabled: isEnabled,
    booksAndOrderUpdatedAt: Date.now()
  });
  document.querySelectorAll("#adminBooksAndOrderEnabled").forEach((el) => {
    el.checked = isEnabled;
  });
  applyBooksAndOrderVisibility();
  showAdminToast(isEnabled ? "Books & Order section is now ON." : "Books & Order section is now OFF.");
}

function saveAdminBioAndInfo(event) {
  event.preventDefault();
  saveSiteData({
    siteName: document.getElementById("adminSiteName")?.value.trim() || getSiteData().siteName,
    logoImage: document.getElementById("adminLogoImage")?.value.trim() || "",
    guruImage: document.getElementById("adminGuruImage")?.value.trim() || "",
    guruName: document.getElementById("adminGuruName").value.trim(),
    guruSubtitle: document.getElementById("adminGuruSubtitle").value.trim(),
    shortIntro: document.getElementById("adminShortIntro").value.trim(),
    biography: document.getElementById("adminBioText").value.trim(),
    philosophyQuote: document.getElementById("adminQuoteText").value.trim(),
    whatsappNumber: document.getElementById("adminWhatsappNumber").value.trim(),
    location: document.getElementById("adminLocation").value.trim(),
    phone: document.getElementById("adminPhone").value.trim(),
    timings: document.getElementById("adminTimings").value.trim(),
    siteNameHi: document.getElementById("adminSiteNameHi")?.value.trim() || getSiteData().siteNameHi || DEFAULT_SITE_DATA.siteNameHi,
    guruNameHi: document.getElementById("adminGuruNameHi")?.value.trim() || getSiteData().guruNameHi || DEFAULT_SITE_DATA.guruNameHi,
    guruSubtitleHi: document.getElementById("adminGuruSubtitleHi")?.value.trim() || getSiteData().guruSubtitleHi || DEFAULT_SITE_DATA.guruSubtitleHi,
    shortIntroHi: document.getElementById("adminShortIntroHi")?.value.trim() || getSiteData().shortIntroHi || DEFAULT_SITE_DATA.shortIntroHi,
    biographyHi: document.getElementById("adminBioTextHi")?.value.trim() || getSiteData().biographyHi || DEFAULT_SITE_DATA.biographyHi,
    philosophyQuoteHi: document.getElementById("adminQuoteTextHi")?.value.trim() || getSiteData().philosophyQuoteHi || DEFAULT_SITE_DATA.philosophyQuoteHi,
    locationHi: document.getElementById("adminLocationHi")?.value.trim() || getSiteData().locationHi || DEFAULT_SITE_DATA.locationHi,
    timingsHi: document.getElementById("adminTimingsHi")?.value.trim() || getSiteData().timingsHi || DEFAULT_SITE_DATA.timingsHi,
    booksAndOrderEnabled: document.getElementById("adminBooksAndOrderEnabled")
      ? Boolean(document.getElementById("adminBooksAndOrderEnabled").checked)
      : (getSiteData().booksAndOrderEnabled === true)
  });
  showAdminToast("Biography, logo/guru images, and Guruji details saved.");
}

function addAdminVideo(event) {
  event.preventDefault();
  const youtubeId = extractYouTubeId(document.getElementById("adminVideoLink").value);
  const title = document.getElementById("adminVideoTitle").value.trim();
  const customCat = document.getElementById("adminVideoCategoryCustom")?.value.trim() || "";
  const selCat = document.getElementById("adminVideoCategorySelect")?.value.trim() || "";
  const legacyCat = document.getElementById("adminVideoCategory")?.value.trim() || "";
  const category = customCat || selCat || legacyCat || "Jyotish";
  if (category) {
    const existingCats = getVideoCategories();
    if (!existingCats.includes(category)) {
      writeJson(STORAGE_KEYS.VIDEO_CATEGORIES, [...existingCats, category]);
    }
  }
  const duration = document.getElementById("adminVideoDuration").value.trim() || "20:00";
  const description = document.getElementById("adminVideoDesc").value.trim();

  if (!youtubeId) {
    showAdminToast("Please paste a valid YouTube link or 11-character Video ID.", "danger");
    return;
  }

  const videos = getVideos();
  videos.unshift({
    id: "vid-" + Date.now(),
    youtubeId,
    title,
    category,
    duration,
    description
  });
  saveVideos(videos);
  event.target.reset();
  showAdminToast("YouTube video added and live on the website.");
}

function deleteAdminVideo(videoId) {
  saveVideos(getVideos().filter((v) => v.id !== videoId));
  showAdminToast("Video removed.");
}

function updateAdminVideo(videoId) {
  const titleEl = document.getElementById("edit-vid-title-" + videoId);
  const ytEl = document.getElementById("edit-vid-yt-" + videoId);
  const catEl = document.getElementById("edit-vid-cat-" + videoId);
  const durEl = document.getElementById("edit-vid-dur-" + videoId);
  const descEl = document.getElementById("edit-vid-desc-" + videoId);

  const nextTitle = (titleEl?.value || "").trim();
  const nextYtId = extractYouTubeId((ytEl?.value || "").trim());
  const nextCat = (catEl?.value || "").trim() || "Uncategorized";
  const nextDur = (durEl?.value || "").trim() || "20:00";
  const nextDesc = (descEl?.value || "").trim();

  if (!nextTitle) {
    showAdminToast("Video title cannot be empty.", "danger");
    return;
  }
  if (!nextYtId) {
    showAdminToast("Please enter a valid YouTube link or 11-character Video ID.", "danger");
    return;
  }

  const existingCats = getVideoCategories();
  if (!existingCats.includes(nextCat)) {
    writeJson(STORAGE_KEYS.VIDEO_CATEGORIES, [...existingCats, nextCat]);
  }

  const updated = getVideos().map((v) =>
    v.id === videoId
      ? {
          ...v,
          title: nextTitle,
          youtubeId: nextYtId,
          category: nextCat,
          duration: nextDur,
          description: nextDesc
        }
      : v
  );

  saveVideos(updated);
  renderVideoCategoryManager();
  renderVideoFilterBar();
  renderCategoryWiseVideosPage();
  populateCategorySelectInAdmin();
  showAdminToast('Video "' + nextTitle + '" updated.');
}

function addAdminBook(event) {
  event.preventDefault();
  const title = document.getElementById("adminBookTitle").value.trim();
  const price = Number(document.getElementById("adminBookPrice").value) || 0;
  const language = document.getElementById("adminBookLanguage").value.trim() || "Hindi";
  const pages = Number(document.getElementById("adminBookPages").value) || 200;
  const stock = Number(document.getElementById("adminBookStock").value) || 10;
  const badge = document.getElementById("adminBookBadge").value.trim() || "New";
  const image = document.getElementById("adminBookImage")?.value.trim() || "";
  const available = document.getElementById("adminBookAvailable").checked;
  const description = document.getElementById("adminBookDesc").value.trim();

  const books = getBooks();
  books.unshift({
    id: "book-" + Date.now(),
    title,
    price,
    language,
    pages,
    stock,
    available,
    badge,
    image,
    description
  });
  saveBooks(books);
  event.target.reset();
  document.getElementById("adminBookAvailable").checked = true;
  showAdminToast("New book added to Book Store.");
}

function quickUpdateBook(bookId) {
  const priceEl = document.getElementById("edit-price-" + bookId);
  const stockEl = document.getElementById("edit-stock-" + bookId);
  const imgEl = document.getElementById("edit-img-" + bookId);
  const availEl = document.getElementById("edit-avail-" + bookId);
  const books = getBooks().map((b) => {
    if (b.id !== bookId) return b;
    return {
      ...b,
      price: Math.max(0, Number(priceEl?.value ?? b.price)),
      stock: Math.max(0, Number(stockEl?.value ?? b.stock)),
      image: imgEl ? imgEl.value.trim() : (b.image || ""),
      available: Boolean(availEl?.checked)
    };
  });
  saveBooks(books);
  showAdminToast("Book price, stock, image, and availability updated.");
}

function deleteAdminBook(bookId) {
  saveBooks(getBooks().filter((b) => b.id !== bookId));
  showAdminToast("Book deleted from store.");
}


function saveAdminPanchangAndPayment(event) {
  event.preventDefault();
  savePanchangData({
    tithi: document.getElementById("adminPanchangTithi")?.value.trim() || "",
    nakshatra: document.getElementById("adminPanchangNakshatra")?.value.trim() || "",
    muhurtaNote: document.getElementById("adminPanchangNote")?.value.trim() || "",
    upiId: document.getElementById("adminUpiId")?.value.trim() || "vedicjyotish@upi",
    shippingCharge: Math.max(0, Number(document.getElementById("adminShippingCharge")?.value ?? 50))
  });
  showAdminToast("Panchang highlight, UPI ID, and shipping settings saved.");
}

function addAdminGalleryItem(event) {
  event.preventDefault();
  const title = document.getElementById("adminGalleryTitle")?.value.trim() || "";
  const album = document.getElementById("adminGalleryAlbum")?.value.trim() || "Satsang & Pravachan";
  const date = document.getElementById("adminGalleryDate")?.value.trim() || "2026";
  const image = document.getElementById("adminGalleryImage")?.value.trim() || "";
  const caption = document.getElementById("adminGalleryCaption")?.value.trim() || "";
  if (!title) return;

  const items = getGalleryItems();
  items.unshift({
    id: "gal-" + Date.now(),
    title,
    album,
    date,
    image,
    caption
  });
  saveGalleryItems(items);
  event.target.reset();
  showAdminToast("Gallery item added.");
}

function deleteAdminGalleryItem(id) {
  saveGalleryItems(getGalleryItems().filter((g) => g.id !== id));
  showAdminToast("Gallery item removed.");
}

function addAdminFaqItem(event) {
  event.preventDefault();
  const q = document.getElementById("adminFaqQ")?.value.trim() || "";
  const a = document.getElementById("adminFaqA")?.value.trim() || "";
  if (!q || !a) return;
  const faqs = getFaqItems();
  faqs.unshift({ id: "faq-" + Date.now(), q, a });
  saveFaqItems(faqs);
  event.target.reset();
  showAdminToast("FAQ item added.");
}

function deleteAdminFaqItem(id) {
  saveFaqItems(getFaqItems().filter((f) => f.id !== id));
  showAdminToast("FAQ item removed.");
}

function updateOrderStatus(orderId, status) {
  const orders = readJson(STORAGE_KEYS.ORDERS, []).map((o) =>
    o.orderId === orderId ? { ...o, status } : o
  );
  writeJson(STORAGE_KEYS.ORDERS, orders);
  renderAdminLists();
  pushToBackendServer(true);
  showAdminToast("Order " + orderId + " status updated to " + status + ".");
}

function updateAdminPin(event) {
  event.preventDefault();
  const nextPin = document.getElementById("adminNewPin").value.trim();
  if (nextPin.length < 4) {
    showAdminToast("PIN must be at least 4 characters.", "danger");
    return;
  }
  localStorage.setItem(STORAGE_KEYS.ADMIN_PIN, nextPin);
  document.getElementById("adminNewPin").value = "";
  showAdminToast("Admin PIN updated.");
}

function resetAllWebsiteDefaults() {
  Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  setAdminSessionUnlocked(false);
  renderAllDynamicViews();
  lockAndHideAdminPanel();
  alert("All dynamic data reset to default values.");
}

function showAdminToast(message, type = "success") {
  const box = document.getElementById("adminFeedbackToast");
  if (!box) return;
  box.innerHTML = '<div class="alert alert-' + type + ' py-2 px-3 small mb-3">' + escapeHtml(message) + '</div>';
}

function renderAdminLists() {
  const vidList = document.getElementById("adminVideoManageList");
  if (vidList) {
    const videos = getVideos();
    const cats = getVideoCategories();
    vidList.innerHTML = videos.length
      ? videos
          .map((v) => {
            const seenCount = Number((getAnalyticsData().videoSeenById && getAnalyticsData().videoSeenById[v.id]) || 0);
            const prevSelEl = document.getElementById("edit-vid-cat-" + v.id);
            const selectedCat = prevSelEl && prevSelEl.value ? prevSelEl.value : v.category;
            const allCats = cats.includes(selectedCat) ? cats : [selectedCat, ...cats];
            const catOptions = allCats
              .map(
                (c) =>
                  '<option value="' +
                  escapeHtml(c) +
                  '"' +
                  (c === selectedCat ? " selected" : "") +
                  ">" +
                  escapeHtml(c) +
                  "</option>"
              )
              .join("");
            const safeIdArg = JSON.stringify(String(v.id)).replace(/"/g, "&quot;");
            return (
              '<div class="border rounded p-3 mb-2 bg-white">' +
              '<div class="d-flex justify-content-between align-items-start gap-2 mb-2">' +
              '<div><strong>' + escapeHtml(v.title) + '</strong>' +
              '<div class="small text-muted">ID: <code>' + escapeHtml(v.youtubeId) + '</code> · Category: <strong>' + escapeHtml(v.category) + '</strong> · Seen: <strong>' + seenCount + '</strong></div></div>' +
              '<button type="button" class="btn btn-sm btn-outline-danger" title="Delete Video" onclick="deleteAdminVideo(' + safeIdArg + ')"><i class="bi bi-trash"></i></button>' +
              '</div>' +
              '<div class="row g-2">' +
              '<div class="col-md-6"><label class="form-label small mb-0">Video Title</label>' +
              '<input id="edit-vid-title-' + escapeHtml(v.id) + '" type="text" class="form-control form-control-sm" value="' + escapeHtml(v.title) + '" /></div>' +
              '<div class="col-md-3"><label class="form-label small mb-0">Category</label>' +
              '<select id="edit-vid-cat-' + escapeHtml(v.id) + '" class="form-select form-select-sm">' + catOptions + '</select></div>' +
              '<div class="col-md-3"><label class="form-label small mb-0">Duration</label>' +
              '<input id="edit-vid-dur-' + escapeHtml(v.id) + '" type="text" class="form-control form-control-sm" value="' + escapeHtml(v.duration || "20:00") + '" /></div>' +
              '<div class="col-md-4"><label class="form-label small mb-0">YouTube Link / ID</label>' +
              '<input id="edit-vid-yt-' + escapeHtml(v.id) + '" type="text" class="form-control form-control-sm" value="' + escapeHtml(v.youtubeId) + '" /></div>' +
              '<div class="col-md-8"><label class="form-label small mb-0">Description</label>' +
              '<textarea id="edit-vid-desc-' + escapeHtml(v.id) + '" rows="2" class="form-control form-control-sm">' + escapeHtml(v.description || "") + '</textarea></div>' +
              '</div>' +
              '<div class="text-end mt-2">' +
              '<button type="button" class="btn btn-sm btn-maroon" onclick="updateAdminVideo(' + safeIdArg + ')"><i class="bi bi-check2-circle me-1"></i> Save Video Changes</button>' +
              '</div>' +
              '</div>'
            );
          })
          .join("")
      : '<p class="text-muted small mb-0">No videos added yet.</p>';
  }

  const bookList = document.getElementById("adminBookManageList");
  if (bookList) {
    const books = getBooks();
    bookList.innerHTML = books.length
      ? books
          .map(
            (b) =>
              '<div class="border rounded p-3 mb-2 bg-white">' +
              '<div class="d-flex justify-content-between align-items-start gap-2 mb-2">' +
              '<div><strong>' + escapeHtml(b.title) + '</strong>' +
              '<div class="small text-muted">' + escapeHtml(b.language) + ' · ' + b.pages + ' pages</div></div>' +
              '<button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteAdminBook(\'' + b.id + '\')"><i class="bi bi-trash"></i></button>' +
              '</div>' +
              '<div class="row g-2 align-items-center">' +
              '<div class="col-4"><label class="form-label small mb-0">Price (Rs.)</label>' +
              '<input id="edit-price-' + b.id + '" type="number" class="form-control form-control-sm" value="' + b.price + '" /></div>' +
              '<div class="col-4"><label class="form-label small mb-0">Stock</label>' +
              '<input id="edit-stock-' + b.id + '" type="number" class="form-control form-control-sm" value="' + (b.stock ?? 10) + '" /></div>' +
              '<div class="col-4 pt-3"><div class="form-check">' +
              '<input id="edit-avail-' + b.id + '" class="form-check-input" type="checkbox" ' + (b.available !== false ? "checked" : "") + ' />' +
              '<label class="form-check-label small" for="edit-avail-' + b.id + '">For Sale</label></div></div>' +
              '<div class="col-12 mt-2"><label class="form-label small mb-0">Book Image URL / Path</label>' +
              '<input id="edit-img-' + b.id + '" type="text" class="form-control form-control-sm" value="' + escapeHtml(b.image || "") + '" placeholder="uploads/book1.jpg or https://..." /></div>' +
              '</div>' +
              '<button type="button" class="btn btn-sm btn-maroon mt-2" onclick="quickUpdateBook(\'' + b.id + '\')">Update Book Control</button>' +
              '</div>'
          )
          .join("")
      : '<p class="text-muted small mb-0">No books in catalog.</p>';
  }

  const ordersBox = document.getElementById("adminOrdersList");
  if (ordersBox) {
    const orders = readJson(STORAGE_KEYS.ORDERS, []);
    const statuses = ["Pending", "Confirmed", "Dispatched", "Delivered"];
    ordersBox.innerHTML = orders.length
      ? orders
          .slice()
          .reverse()
          .map((o) => {
            const curStatus = o.status || "Pending";
            const opts = statuses
              .map((st) => '<option value="' + st + '"' + (st === curStatus ? " selected" : "") + '>' + st + '</option>')
              .join("");
            return (
              '<div class="border rounded p-2 mb-2 bg-white small">' +
              '<div class="d-flex justify-content-between align-items-center gap-2">' +
              '<div><strong>' + escapeHtml(o.orderId) + '</strong> — ' + escapeHtml(o.name) + ' (' + escapeHtml(o.phone) + ') · <strong>Rs.' + o.total + '</strong></div>' +
              '<select class="form-select form-select-sm w-auto" onchange="updateOrderStatus(\''+ escapeHtml(o.orderId) + '\', this.value)">' + opts + '</select>' +
              '</div>' +
              '<div class="text-muted mt-1">Mode: ' + escapeHtml(o.paymentMode || "WhatsApp / UPI") + (o.utr ? ' · Ref/UTR: ' + escapeHtml(o.utr) : '') + ' · Address: ' + escapeHtml(o.address) + '</div>' +
              '<div class="row g-1 mt-2 align-items-center">' +
              '<div class="col-4"><input id="courier-name-' + escapeHtml(o.orderId) + '" type="text" class="form-control form-control-sm" value="' + escapeHtml(o.courierName || "Trackon") + '" placeholder="Courier (Trackon)" /></div>' +
              '<div class="col-5"><input id="courier-awb-' + escapeHtml(o.orderId) + '" type="text" class="form-control form-control-sm" value="' + escapeHtml(o.awbNumber || "") + '" placeholder="Trackon AWB / Docket No." /></div>' +
              '<div class="col-3"><button type="button" class="btn btn-sm btn-maroon w-100" onclick="updateOrderCourierInfo(\''+ escapeHtml(o.orderId) + '\')">Save AWB</button></div>' +
              '</div></div>'
            );
          })
          .join("")
      : '<p class="text-muted small mb-0">No customer book orders recorded yet.</p>';
  }

  const galManage = document.getElementById("adminGalleryManageList");
  if (galManage) {
    const items = getGalleryItems();
    galManage.innerHTML = items.length
      ? items
          .map(
            (g) =>
              '<div class="d-flex justify-content-between align-items-center border rounded p-2 mb-2 bg-white small">' +
              '<div><strong>' + escapeHtml(g.title) + '</strong> <span class="badge bg-light text-dark border">' + escapeHtml(g.album) + '</span>' +
              '<div class="text-muted">' + escapeHtml(g.date) + ' · ' + escapeHtml(g.caption) + '</div></div>' +
              '<button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteAdminGalleryItem(\'' + g.id + '\')"><i class="bi bi-trash"></i></button>' +
              '</div>'
          )
          .join("")
      : '<p class="text-muted small mb-0">No gallery photos yet.</p>';
  }

  const faqManage = document.getElementById("adminFaqManageList");
  if (faqManage) {
    const faqs = getFaqItems();
    faqManage.innerHTML = faqs.length
      ? faqs
          .map(
            (f) =>
              '<div class="d-flex justify-content-between align-items-start border rounded p-2 mb-2 bg-white small">' +
              '<div class="pe-2"><strong>' + escapeHtml(f.q) + '</strong><div class="text-muted">' + escapeHtml(f.a) + '</div></div>' +
              '<button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteAdminFaqItem(\'' + f.id + '\')"><i class="bi bi-trash"></i></button>' +
              '</div>'
          )
          .join("")
      : '<p class="text-muted small mb-0">No FAQs added yet.</p>';
  }

  const previewBox = document.getElementById("adminJsonPreview");
  if (previewBox && document.activeElement !== previewBox) {
    previewBox.value = JSON.stringify(buildWebsiteBackupBundle(), null, 2);
  }
}


function getVideoCategories() {
  const stored = readJson(STORAGE_KEYS.VIDEO_CATEGORIES, null);
  const fromVideos = getVideos().map((v) => v.category).filter(Boolean);
  const base = Array.isArray(stored) && stored.length ? stored : DEFAULT_VIDEO_CATEGORIES;
  return Array.from(new Set(["Uncategorized", ...base, ...fromVideos]));
}

function saveVideoCategories(cats) {
  const cleaned = Array.from(new Set(["Uncategorized", ...(cats || []).map((c) => String(c || "").trim()).filter(Boolean)]));
  writeJson(STORAGE_KEYS.VIDEO_CATEGORIES, cleaned);
  renderVideoCategoryManager();
  renderVideoFilterBar();
  renderCategoryWiseVideosPage();
  populateCategorySelectInAdmin();
  renderAdminLists();
  pushToBackendServer(true);
}

function addCustomVideoCategory(event) {
  if (event) event.preventDefault();
  const input = document.getElementById("adminNewVideoCategory");
  const name = (input?.value || "").trim();
  if (!name) return;
  const next = [...getVideoCategories(), name];
  if (input) input.value = "";
  saveVideoCategories(next);
  const sel = document.getElementById("adminVideoCategorySelect");
  if (sel) sel.value = name;
  showAdminToast('Category "' + name + '" created. Ab aap kisi bhi video ki category dropdown se "' + name + '" select kar sakte hain.');
}

function deleteVideoCategory(catName) {
  if (!catName || catName === "Uncategorized") {
    showAdminToast('"Uncategorized" is the default category and cannot be removed.');
    return;
  }
  const updatedVideos = getVideos().map((v) =>
    v.category === catName ? { ...v, category: "Uncategorized" } : v
  );
  saveVideos(updatedVideos);

  if (activeVideoCategory === catName) {
    activeVideoCategory = "All";
  }

  const remainingCats = getVideoCategories().filter((c) => c !== catName);
  if (!remainingCats.includes("Uncategorized")) {
    remainingCats.unshift("Uncategorized");
  }
  saveVideoCategories(remainingCats);

  renderVideosGrid();
  renderVideoFilterBar();
  renderCategoryWiseVideosPage();
  populateCategorySelectInAdmin();
  showAdminToast('Category "' + catName + '" removed. Affected videos moved to "Uncategorized".');
}

function populateCategorySelectInAdmin() {
  const sel = document.getElementById("adminVideoCategorySelect");
  if (!sel) return;
  const cats = getVideoCategories();
  const cur = sel.value;
  sel.innerHTML = cats.map((c) => '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>').join("");
  if (cur && cats.includes(cur)) sel.value = cur;
}

function getAnalyticsData() {
  const raw = readJson(STORAGE_KEYS.ANALYTICS, DEFAULT_ANALYTICS);
  const today = getTodayDateKey();
  const todayVisits = raw.lastVisitDate === today ? Number(raw.todaySiteVisits || 0) : 0;
  return {
    ...DEFAULT_ANALYTICS,
    ...raw,
    todaySiteVisits: todayVisits,
    videoSeenById: raw && typeof raw.videoSeenById === "object" && raw.videoSeenById ? raw.videoSeenById : {}
  };
}

function recordSiteVisitOncePerSession() {
  const sessionKey = "vedic_visit_counted_" + getTodayDateKey();
  const data = getAnalyticsData();
  const today = getTodayDateKey();
  if (!sessionStorage.getItem(sessionKey)) {
    sessionStorage.setItem(sessionKey, "1");
    const nextToday = (data.lastVisitDate === today ? Number(data.todaySiteVisits || 0) : 0) + 1;
    const nextTotal = Number(data.totalSiteVisits || 0) + 1;
    const updated = {
      ...data,
      totalSiteVisits: nextTotal,
      todaySiteVisits: nextToday,
      lastVisitDate: today
    };
    writeJson(STORAGE_KEYS.ANALYTICS, updated);
    renderAdminAnalytics();
    pushToBackendServer(true);
  } else {
    renderAdminAnalytics();
  }
}

function recordVideoSeen(videoId) {
  const data = getAnalyticsData();
  const today = getTodayDateKey();
  const curToday = data.lastVisitDate === today ? Number(data.todaySiteVisits || 0) : 0;
  const byId = { ...(data.videoSeenById || {}) };
  if (videoId) {
    byId[videoId] = Number(byId[videoId] || 0) + 1;
  }
  const updated = {
    ...data,
    todaySiteVisits: curToday,
    lastVisitDate: today,
    totalVideoSeen: Number(data.totalVideoSeen || 0) + 1,
    videoSeenById: byId
  };
  writeJson(STORAGE_KEYS.ANALYTICS, updated);
  renderAdminAnalytics();
  renderAdminLists();
  pushToBackendServer(true);
}

function renderAdminAnalytics() {
  const box = document.getElementById("adminAnalyticsCards");
  if (!box) return;
  const a = getAnalyticsData();
  const videos = getVideos();
  const topVideoHtml = videos.length
    ? videos
        .map((v) => {
          const seenCount = Number((a.videoSeenById && a.videoSeenById[v.id]) || 0);
          return '<span class="badge bg-light text-dark border me-1 mb-1">' + escapeHtml(v.title.slice(0, 28)) + ': <strong>' + seenCount + '</strong> seen</span>';
        })
        .join("")
    : '<span class="text-muted small">No videos</span>';

  box.innerHTML =
    '<div class="row g-3 mb-3">' +
    '<div class="col-md-4"><div class="p-3 rounded border bg-white h-100">' +
    '<div class="small text-muted">Total Site Visits</div>' +
    '<div class="fs-3 fw-bold text-maroon">' + Number(a.totalSiteVisits || 0) + '</div>' +
    '<div class="small text-muted">Today: <strong>' + Number(a.todaySiteVisits || 0) + '</strong></div>' +
    '</div></div>' +
    '<div class="col-md-4"><div class="p-3 rounded border bg-white h-100">' +
    '<div class="small text-muted">Total Video Seen</div>' +
    '<div class="fs-3 fw-bold text-warning">' + Number(a.totalVideoSeen || 0) + '</div>' +
    '<div class="small text-muted">Clicks / Plays tracked</div>' +
    '</div></div>' +
    '<div class="col-md-4"><div class="p-3 rounded border bg-white h-100">' +
    '<div class="small text-muted mb-1">Per Video Seen Count</div>' +
    '<div>' + topVideoHtml + '</div>' +
    '</div></div>' +
    '</div>';
}

function ensureBooksVisibilityStyleTag() {
  if (document.getElementById("booksVisibilityOverrideStyle")) return;
  const style = document.createElement("style");
  style.id = "booksVisibilityOverrideStyle";
  style.textContent =
    "html.books-order-disabled #books," +
    "html.books-order-disabled a[href*='cart.html']," +
    "html.books-order-disabled a[href*='#books']," +
    "html.books-order-disabled a[href*='books.html']," +
    "html.books-order-disabled .books-nav-item," +
    "html.books-order-disabled .cart-nav-item," +
    "html.books-order-disabled .hero-books-btn," +
    "html.books-order-disabled .cart-btn-wrap {" +
    "  display: none !important;" +
    "}";
  (document.head || document.documentElement).appendChild(style);
}

function applyBooksAndOrderVisibility() {
  ensureBooksVisibilityStyleTag();
  const site = getSiteData();
  const enabled = site.booksAndOrderEnabled === true;

  document.documentElement.classList.toggle("books-order-disabled", !enabled);

  document.querySelectorAll("#adminBooksAndOrderEnabled").forEach((el) => {
    el.checked = enabled;
  });

  const booksSection = document.getElementById("books");
  if (booksSection) {
    booksSection.classList.toggle("d-none", !enabled);
    if (!enabled) {
      booksSection.style.setProperty("display", "none", "important");
    } else {
      booksSection.style.removeProperty("display");
    }
  }
  const booksDisabledNotice = document.getElementById("booksDisabledNotice");
  if (booksDisabledNotice) {
    booksDisabledNotice.classList.toggle("d-none", enabled);
  }

  document.querySelectorAll('a[href*="cart.html"], a[href*="#books"], a[href*="books.html"], .books-nav-item, .cart-nav-item, .hero-books-btn, .cart-btn-wrap').forEach((el) => {
    const parentLi = el.closest("li.nav-item");
    if (parentLi) {
      parentLi.classList.toggle("d-none", !enabled);
      if (!enabled) {
        parentLi.style.setProperty("display", "none", "important");
      } else {
        parentLi.style.removeProperty("display");
      }
    }
    el.classList.toggle("d-none", !enabled);
    if (!enabled) {
      el.style.setProperty("display", "none", "important");
    } else {
      el.style.removeProperty("display");
    }
  });

  const searchInput = document.getElementById("secretSearchInput");
  if (searchInput) {
    const isHi = getCurrentLang() === "hi";
    searchInput.placeholder = !enabled
      ? (isHi ? "वीडियो खोजें..." : "Search videos...")
      : (isHi ? "पुस्तक या वीडियो खोजें..." : "Search books or videos...");
  }

  document.querySelectorAll('option[value="Book Order Inquiry"]').forEach((opt) => {
    opt.hidden = !enabled;
    opt.disabled = !enabled;
  });

  const bookAddedBanner = document.getElementById("bookAddedBanner");
  if (bookAddedBanner && !enabled) {
    bookAddedBanner.remove();
  }

  const cartPageNotice = document.getElementById("booksDisabledNotice");
  const cartMainSection = document.getElementById("cartMainSection");
  if (cartPageNotice && cartMainSection) {
    cartPageNotice.classList.toggle("d-none", enabled);
    cartMainSection.classList.toggle("d-none", !enabled);
  }
}

function renderAllDynamicViews() {
  const site = getSiteData();
  const isHi = getCurrentLang() === "hi";
  const activeSiteName = isHi ? (site.siteNameHi || DEFAULT_SITE_DATA.siteNameHi) : site.siteName;
  const activeGuruName = isHi ? (site.guruNameHi || DEFAULT_SITE_DATA.guruNameHi) : site.guruName;
  const activeSubtitle = isHi ? (site.guruSubtitleHi || DEFAULT_SITE_DATA.guruSubtitleHi) : site.guruSubtitle;
  const activeIntro = isHi ? (site.shortIntroHi || DEFAULT_SITE_DATA.shortIntroHi) : site.shortIntro;
  const activeBio = isHi ? (site.biographyHi || DEFAULT_SITE_DATA.biographyHi) : site.biography;
  const activeQuote = isHi ? (site.philosophyQuoteHi || DEFAULT_SITE_DATA.philosophyQuoteHi) : site.philosophyQuote;
  const activeLocation = isHi ? (site.locationHi || DEFAULT_SITE_DATA.locationHi) : site.location;
  const activeTimings = isHi ? (site.timingsHi || DEFAULT_SITE_DATA.timingsHi) : site.timings;

  document.querySelectorAll(".dynamic-site-name").forEach((el) => {
    el.textContent = activeSiteName;
  });
  document.querySelectorAll(".dynamic-logo-container").forEach((box) => {
    if (site.logoImage) {
      box.innerHTML =
        '<img src="' + escapeHtml(site.logoImage) + '" alt="' + escapeHtml(activeSiteName) + '" class="brand-logo-img me-2" />' +
        '<span class="dynamic-site-name">' + escapeHtml(activeSiteName) + '</span>';
    } else {
      box.innerHTML = '<span class="dynamic-site-name">' + escapeHtml(activeSiteName) + '</span>';
    }
  });
  document.querySelectorAll(".dynamic-guru-portrait").forEach((box) => {
    if (site.guruImage) {
      box.innerHTML = '<img src="' + escapeHtml(site.guruImage) + '" alt="' + escapeHtml(activeGuruName) + '" class="guru-portrait-img" />';
    }
  });
  document.querySelectorAll(".dynamic-about-portrait").forEach((box) => {
    if (site.guruImage) {
      box.innerHTML = '<img src="' + escapeHtml(site.guruImage) + '" alt="' + escapeHtml(activeGuruName) + '" class="about-portrait-img mb-3" />';
    }
  });
  document.querySelectorAll(".dynamic-guru-name").forEach((el) => {
    el.textContent = activeGuruName;
  });
  document.querySelectorAll(".dynamic-guru-subtitle").forEach((el) => {
    el.textContent = activeSubtitle;
  });
  document.querySelectorAll(".dynamic-shloka").forEach((el) => {
    el.textContent = site.shloka;
  });
  document.querySelectorAll(".dynamic-short-intro").forEach((el) => {
    el.textContent = activeIntro;
  });
  document.querySelectorAll(".dynamic-biography").forEach((el) => {
    el.textContent = activeBio;
  });
  document.querySelectorAll(".dynamic-quote").forEach((el) => {
    el.textContent = '"' + activeQuote + '"';
  });
  document.querySelectorAll(".dynamic-location").forEach((el) => {
    el.textContent = activeLocation;
  });
  document.querySelectorAll(".dynamic-phone").forEach((el) => {
    el.textContent = site.phone;
  });
  document.querySelectorAll(".dynamic-timings").forEach((el) => {
    el.textContent = activeTimings;
  });

  renderPanchangBar();
  renderVideoFilterBar();
  renderVideosGrid();
  renderBookFilterBar();
  renderBooksGrid();
  renderGalleryFilterBar();
  renderGalleryGrid();
  renderFaqAccordion();
  renderCategoryWiseVideosPage();
  renderCartSection();
  updateCartBadges();
  applyLanguageLabels();
  applyBooksAndOrderVisibility();
  renderAdminAnalytics();
}


let activeVideoCategory = "All";
let activeBookFilter = "All";
let activeBookSort = "default";
let activeGalleryAlbum = "All";

function renderPanchangBar() {
  const box = document.getElementById("panchangHighlightBar");
  if (!box) return;
  const p = getPanchangData();
  box.innerHTML =
    '<div class="vedic-card p-3 px-4 d-flex flex-wrap justify-content-between align-items-center gap-3">' +
    '<div class="d-flex flex-wrap align-items-center gap-3">' +
    '<span class="badge bg-warning text-dark px-3 py-2"><i class="bi bi-brightness-high-fill me-1"></i> Aaj Ka Panchang (' + escapeHtml(p.displayDate || getFormattedTodayLabel()) + ')</span>' +
    '<div><strong>' + escapeHtml(p.tithi) + '</strong> · <span class="text-muted">' + escapeHtml(p.nakshatra) + '</span></div>' +
    '</div>' +
    '<div class="small text-muted"><i class="bi bi-stars text-warning me-1"></i>' + escapeHtml(p.muhurtaNote) + '</div>' +
    '</div>';
}

function renderVideoFilterBar() {
  const bar = document.getElementById("videoFilterBar");
  if (!bar) return;
  const videos = getVideos();
  const categories = ["All", ...Array.from(new Set(videos.map((v) => v.category).filter(Boolean)))];
  bar.innerHTML = categories
    .map((cat) => {
      const active = activeVideoCategory === cat;
      return (
        '<button type="button" class="btn btn-sm ' + (active ? "btn-maroon" : "btn-outline-secondary") + ' rounded-pill px-3" ' +
        'onclick="selectVideoCategory(\'' + escapeHtml(cat) + '\')">' + escapeHtml(cat) + '</button>'
      );
    })
    .join("");
}

function selectVideoCategory(cat) {
  activeVideoCategory = cat;
  renderVideoFilterBar();
  const searchVal = (document.getElementById("secretSearchInput")?.value || "").trim().toLowerCase();
  renderVideosGrid(searchVal);

  const carouselEl = document.getElementById("homeVideosCarousel");
  if (!carouselEl) return;
  const items = Array.from(carouselEl.querySelectorAll(".carousel-item"));
  if (!items.length) return;

  let targetIdx = 0;
  if (cat && cat !== "All") {
    const foundIdx = items.findIndex((item) =>
      Array.from(item.querySelectorAll("[data-video-category]")).some(
        (el) => String(el.getAttribute("data-video-category") || "").trim().toLowerCase() === String(cat).trim().toLowerCase()
      )
    );
    if (foundIdx >= 0) targetIdx = foundIdx;
  }

  if (window.bootstrap && window.bootstrap.Carousel) {
    const inst = window.bootstrap.Carousel.getOrCreateInstance(carouselEl, { ride: false, interval: false });
    inst.to(targetIdx);
  }
  items.forEach((it, i) => it.classList.toggle("active", i === targetIdx));
  const indicators = Array.from(carouselEl.querySelectorAll(".carousel-indicators button"));
  indicators.forEach((btn, i) => {
    btn.classList.toggle("active", i === targetIdx);
    if (i === targetIdx) btn.setAttribute("aria-current", "true");
    else btn.removeAttribute("aria-current");
  });
}

function renderBookFilterBar() {
  const bar = document.getElementById("bookFilterBar");
  if (!bar) return;
  const filters = [
    { id: "All", label: "All Books" },
    { id: "In Stock", label: "In Stock Only" },
    { id: "Hindi", label: "Hindi Edition" }
  ];
  const filterBtns = filters
    .map((f) => {
      const active = activeBookFilter === f.id;
      return (
        '<button type="button" class="btn btn-sm ' + (active ? "btn-maroon" : "btn-outline-secondary") + ' rounded-pill px-3" ' +
        'onclick="selectBookFilter(\'' + f.id + '\')">' + f.label + '</button>'
      );
    })
    .join("");

  bar.innerHTML =
    '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
    '<div class="d-flex flex-wrap gap-2">' + filterBtns + '</div>' +
    '<select class="form-select form-select-sm w-auto" aria-label="Sort books" onchange="selectBookSort(this.value)">' +
    '<option value="default"' + (activeBookSort === "default" ? " selected" : "") + '>Sort: Featured</option>' +
    '<option value="price-asc"' + (activeBookSort === "price-asc" ? " selected" : "") + '>Price: Low to High</option>' +
    '<option value="price-desc"' + (activeBookSort === "price-desc" ? " selected" : "") + '>Price: High to Low</option>' +
    '</select></div>';
}

function selectBookFilter(flt) {
  activeBookFilter = flt;
  renderBookFilterBar();
  const searchVal = (document.getElementById("secretSearchInput")?.value || "").trim().toLowerCase();
  renderBooksGrid(searchVal);
}

function selectBookSort(srt) {
  activeBookSort = srt;
  const searchVal = (document.getElementById("secretSearchInput")?.value || "").trim().toLowerCase();
  renderBooksGrid(searchVal);
}

function buildVideoCardHtml(vid) {
  const seenCount = Number((getAnalyticsData().videoSeenById && getAnalyticsData().videoSeenById[vid.id]) || 0);
  const safeYtId = encodeURIComponent(vid.youtubeId);
  const safeVidIdArg = JSON.stringify(String(vid.id)).replace(/"/g, "&quot;");
  return (
    '<div class="col-lg-4 col-md-6" data-video-category="' + escapeHtml(vid.category || "") + '">' +
    '<div class="vedic-card overflow-hidden h-100 d-flex flex-column">' +
    '<div class="ratio ratio-16x9 bg-dark">' +
    '<iframe src="https://www.youtube.com/embed/' + safeYtId + '" ' +
    'title="' + escapeHtml(vid.title) + '" ' +
    'loading="lazy" ' +
    'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
    '</div>' +
    '<div class="p-3 d-flex flex-column flex-grow-1">' +
    '<div class="d-flex justify-content-between align-items-center gap-2 mb-2">' +
    '<span class="badge bg-warning text-dark">' + escapeHtml(vid.category) + '</span>' +
    '<small class="text-muted"><i class="bi bi-clock me-1"></i>' + escapeHtml(vid.duration) + ' · <i class="bi bi-eye me-1"></i>' + seenCount + '</small>' +
    '</div>' +
    '<h6 class="fw-bold mb-1" style="line-height:1.4;">' + escapeHtml(vid.title) + '</h6>' +
    '<p class="small text-muted mb-3 flex-grow-1" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">' + escapeHtml(vid.description) + '</p>' +
    '<div class="d-flex justify-content-between align-items-center gap-2 mt-auto pt-2 border-top">' +
    '<a href="https://www.youtube.com/watch?v=' + safeYtId + '" target="_blank" rel="noopener noreferrer" ' +
    'onclick="recordVideoSeen(' + safeVidIdArg + ')" class="btn btn-outline-danger btn-sm">' +
    'YouTube <i class="bi bi-box-arrow-up-right ms-1"></i></a>' +
    '<a href="videos.html" class="btn btn-maroon btn-sm">All Videos</a>' +
    '</div></div></div></div>'
  );
}

function renderBooksGrid(filterTerm = "") {
  const grid = document.getElementById("booksGrid");
  if (!grid) return;
  if (getSiteData().booksAndOrderEnabled !== true) {
    grid.innerHTML = "";
    return;
  }

  let books = getBooks().filter((b) => {
    if (!filterTerm) return true;
    return (
      String(b.title || "").toLowerCase().includes(filterTerm) ||
      String(b.author || "").toLowerCase().includes(filterTerm) ||
      String(b.language || "").toLowerCase().includes(filterTerm) ||
      String(b.description || "").toLowerCase().includes(filterTerm)
    );
  });

  if (activeBookFilter === "In Stock") {
    books = books.filter((b) => b.available !== false && Number(b.stock ?? 10) > 0);
  } else if (activeBookFilter === "Hindi") {
    books = books.filter((b) => String(b.language || "").toLowerCase().includes("hindi"));
  }

  if (activeBookSort === "price-asc") {
    books = [...books].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
  } else if (activeBookSort === "price-desc") {
    books = [...books].sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  }

  if (!books.length) {
    grid.innerHTML = '<div class="col-12 py-4 text-center text-muted">No matching books found.</div>';
    return;
  }

  grid.innerHTML = books
    .map((b) => {
      const stock = Number(b.stock ?? 10);
      const isAvail = b.available !== false && stock > 0;
      const safeBookIdArg = JSON.stringify(String(b.id)).replace(/"/g, "&quot;");
      const coverHtml = b.image
        ? '<img src="' + escapeHtml(b.image) + '" alt="' + escapeHtml(b.title) + '" class="book-cover-img mb-3" />'
        : '<div class="book-cover-box mb-3"><div class="fw-bold">' + escapeHtml(b.title) + '</div><small class="mt-1">' + escapeHtml(b.language || "Hindi") + '</small></div>';

      return (
        '<div class="col-lg-4 col-md-6">' +
        '<div class="vedic-card p-3 h-100 d-flex flex-column">' +
        coverHtml +
        '<div class="d-flex justify-content-between align-items-center mb-2">' +
        '<span class="badge ' + (isAvail ? "bg-success" : "bg-secondary") + '">' + (isAvail ? "In Stock (" + stock + ")" : "Out of Stock") + '</span>' +
        '<span class="fw-bold text-maroon fs-6">Rs. ' + Number(b.price || 0) + '</span>' +
        '</div>' +
        '<h5 class="fw-bold mb-1">' + escapeHtml(b.title) + '</h5>' +
        (b.author ? '<div class="small text-muted mb-2">' + escapeHtml(b.author) + '</div>' : '') +
        '<p class="small text-muted mb-3 flex-grow-1">' + escapeHtml(b.description || "") + '</p>' +
        '<button type="button" class="btn btn-saffron btn-sm w-100" ' +
        (isAvail ? 'onclick="addToCart(' + safeBookIdArg + ')"' : 'disabled') + '>' +
        '<i class="bi bi-bag-plus me-1"></i>' + (isAvail ? 'Add to Cart' : 'Unavailable') + '</button>' +
        '</div></div>'
      );
    })
    .join("");
}

function renderVideosGrid(filterTerm = "") {
  const grid = document.getElementById("videosGrid");
  if (!grid) return;

  const videos = getVideos().filter((v) => {
    if (!filterTerm) return true;
    return (
      String(v.title || "").toLowerCase().includes(filterTerm) ||
      String(v.category || "").toLowerCase().includes(filterTerm) ||
      String(v.description || "").toLowerCase().includes(filterTerm)
    );
  });

  if (videos.length === 0) {
    grid.innerHTML = '<div class="col-12 py-4 text-center text-muted">No matching videos found.</div>';
    return;
  }

  const perSlide = window.innerWidth < 768 ? 1 : (window.innerWidth < 992 ? 2 : 3);
  if (videos.length <= perSlide) {
    grid.innerHTML = videos.map(buildVideoCardHtml).join("");
    return;
  }

  const slides = [];
  for (let i = 0; i < videos.length; i += perSlide) {
    slides.push(videos.slice(i, i + perSlide));
  }

  let activeSlideIdx = 0;
  if (activeVideoCategory && activeVideoCategory !== "All") {
    const found = slides.findIndex((grp) =>
      grp.some((v) => String(v.category || "").trim().toLowerCase() === String(activeVideoCategory).trim().toLowerCase())
    );
    if (found >= 0) activeSlideIdx = found;
  }

  const slidesHtml = slides
    .map((group, slideIdx) => {
      return (
        '<div class="carousel-item ' + (slideIdx === activeSlideIdx ? "active" : "") + '">' +
        '<div class="row g-3 px-md-4">' + group.map(buildVideoCardHtml).join("") + '</div>' +
        '</div>'
      );
    })
    .join("");

  const indicatorsHtml = slides
    .map(
      (_, idx) =>
        '<button type="button" data-bs-target="#homeVideosCarousel" data-bs-slide-to="' + idx + '" ' +
        (idx === activeSlideIdx ? 'class="active" aria-current="true"' : '') + ' aria-label="Slide ' + (idx + 1) + '"></button>'
    )
    .join("");

  grid.innerHTML =
    '<div class="col-12"><div id="homeVideosCarousel" class="carousel slide vedic-video-carousel" data-bs-ride="false">' +
    '<div class="carousel-inner">' + slidesHtml + '</div>' +
    '<button class="carousel-control-prev" type="button" data-bs-target="#homeVideosCarousel" data-bs-slide="prev">' +
    '<span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>' +
    '<button class="carousel-control-next" type="button" data-bs-target="#homeVideosCarousel" data-bs-slide="next">' +
    '<span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>' +
    '<div class="carousel-indicators position-relative mt-3 mb-0">' + indicatorsHtml + '</div>' +
    '</div></div>';
}

function renderVideoCategoryManager() {
  const box = document.getElementById("adminVideoCategoryList");
  if (!box) return;
  const cats = getVideoCategories();
  box.innerHTML = cats.length
    ? cats
        .map((c) => {
          const safeJsArg = JSON.stringify(String(c)).replace(/"/g, "&quot;");
          const isDefaultUncat = c === "Uncategorized";
          return (
            '<span class="badge bg-white text-dark border p-2 me-2 mb-2 d-inline-flex align-items-center gap-2">' +
            '<strong>' + escapeHtml(c) + '</strong>' +
            (isDefaultUncat
              ? '<span class="text-muted" style="font-size:0.72rem;">(Default)</span>'
              : '<button type="button" class="btn-close" style="font-size:9px;" aria-label="Remove" onclick="deleteVideoCategory(' + safeJsArg + ')"></button>') +
            '</span>'
          );
        })
        .join("")
    : '<span class="text-muted small">No custom categories yet.</span>';
}

let activeVideosPageCategory = "All";

function selectVideosPageCategory(cat) {
  activeVideosPageCategory = cat || "All";
  renderCategoryWiseVideosPage();
}

function renderCategoryWiseVideosPage() {
  const container = document.getElementById("categoryWiseVideosContainer");
  if (!container) return;

  const cats = getVideoCategories();
  const videos = getVideos();

  if (!videos.length) {
    container.innerHTML = '<div class="text-center text-muted py-4">Abhi koi video uplabdh nahi hai.</div>';
    return;
  }

  const orderedAllCats = Array.from(
    new Set([...cats, ...videos.map((v) => String(v.category || "").trim() || "Uncategorized")])
  );
  const nonEmptyGroups = orderedAllCats
    .map((cat) => {
      const catVideos = videos.filter(
        (v) => (String(v.category || "").trim() || "Uncategorized").toLowerCase() === String(cat).trim().toLowerCase()
      );
      return { cat, catVideos };
    })
    .filter((grp) => grp.catVideos.length > 0);

  const filterBarHtml =
    '<div class="d-flex flex-wrap justify-content-center gap-2 mb-4">' +
    ["All", ...nonEmptyGroups.map((g) => g.cat)]
      .map((c) => {
        const active = activeVideosPageCategory.toLowerCase() === c.toLowerCase();
        const safeCatArg = JSON.stringify(String(c)).replace(/"/g, "&quot;");
        return (
          '<button type="button" class="btn btn-sm ' +
          (active ? "btn-maroon" : "btn-outline-dark") +
          '" onclick="selectVideosPageCategory(' +
          safeCatArg +
          ')">' +
          escapeHtml(c) +
          "</button>"
        );
      })
      .join("") +
    "</div>";

  const visibleGroups =
    activeVideosPageCategory === "All"
      ? nonEmptyGroups
      : nonEmptyGroups.filter((g) => g.cat.toLowerCase() === activeVideosPageCategory.toLowerCase());

  const sectionsHtml = (visibleGroups.length ? visibleGroups : nonEmptyGroups)
    .map(({ cat, catVideos }) => {
      const cards = catVideos
        .map((vid) => {
          const seenCount = Number((getAnalyticsData().videoSeenById && getAnalyticsData().videoSeenById[vid.id]) || 0);
          const safeYtId = encodeURIComponent(vid.youtubeId);
          const safeVidIdArg = JSON.stringify(String(vid.id)).replace(/"/g, "&quot;");
          return (
            '<div class="col-lg-4 col-md-6"><div class="vedic-card overflow-hidden h-100 d-flex flex-column">' +
            '<div class="ratio ratio-16x9 bg-dark"><iframe src="https://www.youtube.com/embed/' + safeYtId + '" ' +
            'title="' + escapeHtml(vid.title) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' +
            '<div class="p-3 flex-grow-1 d-flex flex-column">' +
            '<div class="d-flex justify-content-between align-items-center mb-2">' +
            '<span class="badge bg-warning text-dark">' + escapeHtml(vid.category) + '</span>' +
            '<small class="text-muted"><i class="bi bi-clock me-1"></i>' + escapeHtml(vid.duration) + ' · Seen: ' + seenCount + '</small></div>' +
            '<h5 class="mb-2">' + escapeHtml(vid.title) + '</h5>' +
            '<p class="small text-muted mb-3 flex-grow-1">' + escapeHtml(vid.description) + '</p>' +
            '<a href="https://www.youtube.com/watch?v=' + safeYtId + '" target="_blank" rel="noopener noreferrer" ' +
            'onclick="recordVideoSeen(' + safeVidIdArg + ')" class="btn btn-outline-danger btn-sm w-100">' +
            'Watch on YouTube <i class="bi bi-box-arrow-up-right ms-1"></i></a></div></div></div>'
          );
        })
        .join("");

      return (
        '<div class="mb-5">' +
        '<div class="d-flex justify-content-between align-items-center border-bottom border-warning pb-2 mb-3">' +
        '<h3 class="mb-0"><i class="bi bi-folder2-open text-warning me-2"></i>' + escapeHtml(cat) + '</h3>' +
        '<span class="badge bg-maroon">' + catVideos.length + ' Video' + (catVideos.length === 1 ? "" : "s") + '</span>' +
        '</div>' +
        '<div class="row g-4">' + cards + '</div>' +
        '</div>'
      );
    })
    .join("");

  container.innerHTML = filterBarHtml + sectionsHtml;
}

function renderGalleryFilterBar() {
  const bar = document.getElementById("galleryFilterBar");
  if (!bar) return;
  const items = getGalleryItems();
  const albums = ["All", ...Array.from(new Set(items.map((g) => g.album).filter(Boolean)))];
  bar.innerHTML = albums
    .map((alb) => {
      const active = activeGalleryAlbum === alb;
      return (
        '<button type="button" class="btn btn-sm ' + (active ? "btn-maroon" : "btn-outline-secondary") + ' rounded-pill px-3" ' +
        'onclick="selectGalleryAlbum(\'' + escapeHtml(alb) + '\')">' + escapeHtml(alb) + '</button>'
      );
    })
    .join("");
}

function selectGalleryAlbum(alb) {
  activeGalleryAlbum = alb;
  renderGalleryFilterBar();
  renderGalleryGrid();
}

function renderGalleryGrid() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  const items = getGalleryItems().filter((g) => activeGalleryAlbum === "All" || g.album === activeGalleryAlbum);
  if (!items.length) {
    grid.innerHTML = '<div class="col-12"><p class="text-center text-muted">No gallery items in this album yet.</p></div>';
    return;
  }
  grid.innerHTML = items
    .map((g, idx) => {
      const mediaHtml = g.image
        ? '<img src="' + escapeHtml(g.image) + '" alt="' + escapeHtml(g.title) + '" class="gallery-thumb-img" />'
        : '<div class="gallery-placeholder-box"><i class="bi bi-images fs-2 text-warning mb-2"></i><div class="fw-semibold">' + escapeHtml(g.album) + '</div><small class="text-muted">' + escapeHtml(g.date) + '</small></div>';
      return (
        '<div class="col-lg-4 col-md-6"><div class="vedic-card overflow-hidden h-100 d-flex flex-column" style="cursor:pointer;" onclick="openGalleryLightbox(' + idx + ')">' +
        mediaHtml +
        '<div class="p-3 flex-grow-1 d-flex flex-column">' +
        '<div class="d-flex justify-content-between align-items-center mb-1">' +
        '<span class="badge bg-warning text-dark">' + escapeHtml(g.album) + '</span>' +
        '<small class="text-muted">' + escapeHtml(g.date) + '</small></div>' +
        '<h6 class="mb-1">' + escapeHtml(g.title) + '</h6>' +
        '<p class="small text-muted mb-0">' + escapeHtml(g.caption) + '</p>' +
        '</div></div></div>'
      );
    })
    .join("");
}

function openGalleryLightbox(idx) {
  const items = getGalleryItems().filter((g) => activeGalleryAlbum === "All" || g.album === activeGalleryAlbum);
  const g = items[idx];
  if (!g) return;
  const titleEl = document.getElementById("galleryLightboxTitle");
  const bodyEl = document.getElementById("galleryLightboxBody");
  if (titleEl) titleEl.textContent = g.title;
  if (bodyEl) {
    const imgBlock = g.image
      ? '<img src="' + escapeHtml(g.image) + '" alt="' + escapeHtml(g.title) + '" class="img-fluid rounded mb-3" style="max-height:420px; object-fit:contain;" />'
      : '<div class="p-5 rounded bg-light border mb-3 text-center"><i class="bi bi-image fs-1 text-warning"></i><p class="mt-2 mb-0 text-muted">' + escapeHtml(g.album) + ' (' + escapeHtml(g.date) + ')</p></div>';
    bodyEl.innerHTML = imgBlock + '<p class="mb-0 text-muted">' + escapeHtml(g.caption) + '</p>';
  }
  const modalEl = document.getElementById("galleryLightboxModal");
  if (modalEl && window.bootstrap) {
    const m = bootstrap.Modal.getOrCreateInstance(modalEl);
    m.show();
  }
}

function renderFaqAccordion() {
  const acc = document.getElementById("faqAccordion");
  if (!acc) return;
  const faqs = getFaqItems();
  acc.innerHTML = faqs
    .map((f, i) => {
      const headingId = "faqHeading" + i;
      const collapseId = "faqCollapse" + i;
      return (
        '<div class="accordion-item border mb-2 rounded overflow-hidden">' +
        '<h2 class="accordion-header" id="' + headingId + '">' +
        '<button class="accordion-button ' + (i === 0 ? "" : "collapsed") + ' fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#' + collapseId + '">' +
        escapeHtml(f.q) + '</button></h2>' +
        '<div id="' + collapseId + '" class="accordion-collapse collapse ' + (i === 0 ? "show" : "") + '" data-bs-parent="#faqAccordion">' +
        '<div class="accordion-body small text-muted">' + escapeHtml(f.a) + '</div></div></div>'
      );
    })
    .join("");
}

function changeCartQty(bookId, delta) {
  const cart = getCart();
  const item = cart.find((x) => x.id === bookId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    saveCart(cart.filter((x) => x.id !== bookId));
  } else {
    saveCart(cart);
  }
}


function copyUpiId(upiId) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(upiId).then(() => {
      const box = document.getElementById("orderConfirmation");
      if (box) box.innerHTML = '<div class="alert alert-info py-2 px-3 small mb-0">UPI ID <strong>' + escapeHtml(upiId) + '</strong> copied!</div>';
    });
  }
}

function toggleOrderPaymentDetails() {
  const mode = document.getElementById("orderPaymentMode")?.value || "UPI / QR Pay";
  const box = document.getElementById("upiPaymentBox");
  if (!box) return;
  if (mode === "UPI / QR Pay") {
    box.classList.remove("d-none");
  } else {
    box.classList.add("d-none");
  }
}

function addBookToCart(bookId) {
  if (getSiteData().booksAndOrderEnabled !== true) return;
  const book = getBooks().find((b) => b.id === bookId);
  if (!book || book.available === false) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === bookId);
  if (existing) {
    existing.qty += 1;
    existing.price = book.price;
    existing.title = book.title;
  } else {
    cart.push({ id: book.id, title: book.title, price: book.price, qty: 1 });
  }
  saveCart(cart);
  showBookAddedFeedback(book.title, cart.reduce((s, x) => s + x.qty, 0));
}


function showBookAddedFeedback(bookTitle, totalQty) {
  const feedback = document.getElementById("searchFilterFeedback");
  const target = feedback || document.getElementById("booksGrid")?.parentElement;
  if (feedback) {
    feedback.innerHTML =
      '<div class="alert alert-success d-flex flex-wrap justify-content-between align-items-center gap-2 py-2 px-3 small mb-4">' +
      '<span><i class="bi bi-check-circle-fill me-1"></i> Added <strong>' + escapeHtml(bookTitle) + '</strong> to cart (Total items: <strong>' + totalQty + '</strong>).</span>' +
      '<div class="d-flex gap-2">' +
      '<a href="cart.html" class="btn btn-sm btn-maroon">Open Cart</a>' +
      '<button type="button" class="btn btn-sm btn-outline-secondary" onclick="this.closest(\'.alert\').remove()">Continue</button>' +
      '</div></div>';
  } else if (target) {
    let banner = document.getElementById("bookAddedBanner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "bookAddedBanner";
      target.insertBefore(banner, target.firstChild);
    }
    banner.innerHTML =
      '<div class="alert alert-success d-flex flex-wrap justify-content-between align-items-center gap-2 py-2 px-3 small mb-4">' +
      '<span><i class="bi bi-check-circle-fill me-1"></i> Added <strong>' + escapeHtml(bookTitle) + '</strong> to cart (Total items: <strong>' + totalQty + '</strong>).</span>' +
      '<a href="cart.html" class="btn btn-sm btn-maroon">Open Cart</a></div>';
  }
}

function removeBookFromCart(bookId) {
  saveCart(getCart().filter((item) => item.id !== bookId));
}

function updateCartBadges() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count-badge").forEach((el) => {
    el.textContent = count;
  });
}

function renderCartSection() {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML =
      '<div class="text-center py-4">' +
      '<i class="bi bi-bag-x fs-1 text-muted"></i>' +
      '<h5 class="mt-3">Your Book Cart is Empty</h5>' +
      '<p class="text-muted mb-3">Select books from the Books &amp; Granth Store to proceed with UPI or WhatsApp checkout.</p>' +
      '<a href="index.html#books" class="btn btn-maroon"><i class="bi bi-book me-1"></i> Browse Books</a>' +
      '</div>';
    return;
  }

  const pan = getPanchangData();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const couponObj = appliedCouponCode && COUPON_CODES[appliedCouponCode] ? COUPON_CODES[appliedCouponCode] : null;
  const discount = couponObj
    ? (couponObj.type === "percent" ? Math.round((subtotal * couponObj.value) / 100) : Math.min(subtotal, couponObj.value))
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = discountedSubtotal >= 600 ? 0 : Number(pan.shippingCharge ?? 50);
  const grandTotal = discountedSubtotal + shipping;
  const upiLink = "upi://pay?pa=" + encodeURIComponent(pan.upiId || "vedicjyotish@upi") + "&pn=" + encodeURIComponent(getSiteData().siteName) + "&am=" + grandTotal + "&cu=INR";

  const itemsHtml = cart
    .map(
      (item) =>
        '<li class="list-group-item d-flex justify-content-between align-items-center">' +
        '<div><strong>' + escapeHtml(item.title) + '</strong><div class="small text-muted">Rs.' + item.price + ' each</div></div>' +
        '<div class="d-flex align-items-center gap-2">' +
        '<button type="button" class="btn btn-sm btn-outline-secondary" onclick="changeCartQty(\'' + item.id + '\', -1)">-</button>' +
        '<span class="fw-semibold px-1">' + item.qty + '</span>' +
        '<button type="button" class="btn btn-sm btn-outline-secondary" onclick="changeCartQty(\'' + item.id + '\', 1)">+</button>' +
        '<span class="fw-bold ms-1">Rs.' + (item.price * item.qty) + '</span>' +
        '<button type="button" class="btn btn-sm btn-outline-danger" onclick="removeBookFromCart(\'' + item.id + '\')"><i class="bi bi-trash"></i></button></div></li>'
    )
    .join("");

  container.innerHTML =
    '<div class="row g-4"><div class="col-lg-6"><ul class="list-group mb-3">' + itemsHtml + '</ul>' +
    '<div class="px-2 small text-muted d-flex justify-content-between"><span>Books Subtotal:</span><span>Rs.' + subtotal + '</span></div>' +
    (discount > 0 ? '<div class="px-2 small text-success d-flex justify-content-between"><span>Coupon (' + escapeHtml(appliedCouponCode) + '):</span><span>-Rs.' + discount + '</span></div>' : '') +
    '<div class="px-2 small text-muted d-flex justify-content-between"><span>Shipping (Free above Rs.600):</span><span>' + (shipping === 0 ? "FREE" : "Rs." + shipping) + '</span></div>' +
    '<div class="input-group input-group-sm mt-2">' +
    '<input type="text" id="cartCouponInput" class="form-control" placeholder="Coupon (VEDIC10 / SHASTRA50)" value="' + escapeHtml(appliedCouponCode) + '" />' +
    '<button type="button" class="btn btn-outline-dark" onclick="applyCartCoupon()">Apply</button></div>' +
    '<hr class="my-2" />' +
    '<div class="d-flex justify-content-between fs-5 fw-bold px-2"><span>Total Payable:</span><span class="text-success">Rs.' + grandTotal + '</span></div></div>' +
    '<div class="col-lg-6"><form onsubmit="submitBookOrder(event)"><div class="row g-2">' +
    '<div class="col-md-6"><input type="text" id="orderName" class="form-control" placeholder="Customer Full Name *" required /></div>' +
    '<div class="col-md-6"><input type="tel" id="orderPhone" class="form-control" placeholder="Phone / WhatsApp *" required /></div>' +
    '<div class="col-12"><input type="text" id="orderAddress" class="form-control" placeholder="Shipping Address *" required /></div>' +
    '<div class="col-md-6"><select id="orderPaymentMode" class="form-select" onchange="toggleOrderPaymentDetails()">' +
    '<option value="UPI / QR Pay">UPI / QR Pay</option>' +
    '<option value="Cash / WhatsApp Confirm">Pay on Confirmation (WhatsApp)</option>' +
    '</select></div>' +
    '<div class="col-md-6"><input type="text" id="orderUtr" class="form-control" placeholder="UPI UTR / Ref (if paid)" /></div></div>' +
    '<div id="upiPaymentBox" class="p-3 rounded bg-light border mt-2 small">' +
    '<div class="d-flex justify-content-between align-items-center flex-wrap gap-3">' +
    '<div>' +
    '<div><strong>UPI ID:</strong> <code>' + escapeHtml(pan.upiId || "vedicjyotish@upi") + '</code> · <strong>Amount: Rs.' + grandTotal + '</strong></div>' +
    '<div class="text-muted mt-1">Scan QR on desktop or tap Pay via UPI App on mobile.</div>' +
    '<div class="d-flex flex-wrap gap-2 mt-2">' +
    '<a href="' + upiLink + '" class="btn btn-sm btn-saffron"><i class="bi bi-phone me-1"></i> Pay via UPI App</a>' +
    '<button type="button" class="btn btn-sm btn-outline-dark" onclick="copyUpiId(\'' + escapeHtml(pan.upiId || "vedicjyotish@upi") + '\')"><i class="bi bi-clipboard me-1"></i> Copy UPI ID</button>' +
    '</div></div>' +
    '<div class="text-center bg-white p-2 rounded border">' +
    '<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(upiLink) + '" alt="UPI QR Code" width="130" height="130" class="d-block mx-auto" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'block\';" />' +
    '<div style="display:none;" class="p-2 text-muted small">QR preview offline — use Copy UPI ID or Pay via UPI App</div>' +
    '<div class="fw-semibold mt-1" style="font-size:11px;">Scan to Pay Rs.' + grandTotal + '</div>' +
    '</div></div></div>' +
    '<button type="submit" class="btn btn-success mt-3"><i class="bi bi-whatsapp me-1"></i> Confirm Order &amp; Send on WhatsApp</button></form>' +
    '<div id="orderConfirmation" class="mt-3"></div>' +
    '<div class="border-top pt-3 mt-4">' +
    '<div class="fw-semibold small mb-2"><i class="bi bi-search me-1"></i> Track Your Book Order</div>' +
    '<form class="d-flex gap-2" onsubmit="lookupOrderStatus(event)">' +
    '<input type="text" id="trackOrderQuery" class="form-control form-control-sm" placeholder="Enter Order ID or Mobile Number" />' +
    '<button type="submit" class="btn btn-sm btn-outline-dark">Track</button></form>' +
    '<div id="trackOrderResult" class="mt-2"></div></div></div></div>';
}


const TRACKON_DEFAULT_CONFIG = {
  provider: "Trackon",
  enabled: false,
  mode: "demo",
  apiUrl: "",
  apiKey: "",
  trackUrlTemplate: "https://www.trackon.in/tracking/?awb={awb}"
};

function getTrackonConfig() {
  const cfg = getBackendSyncConfig();
  return {
    ...TRACKON_DEFAULT_CONFIG,
    ...(cfg.trackon || {})
  };
}

function saveTrackonConfig(nextTrackon) {
  const cfg = getBackendSyncConfig();
  saveBackendSyncConfig({
    ...cfg,
    trackon: {
      ...getTrackonConfig(),
      ...nextTrackon
    }
  });
}

function normalizeTrackonStatus(rawStatus) {
  const s = String(rawStatus || "").trim().toLowerCase();
  if (!s) return "Pending";
  if (s.includes("deliver") || s.includes("dlv")) return "Delivered";
  if (s.includes("out for delivery") || s.includes("ofd") || s.includes("dispatched") || s.includes("transit") || s.includes("shipped") || s.includes("booked") || s.includes("pick")) {
    return "Dispatched";
  }
  if (s.includes("confirm") || s.includes("process") || s.includes("pack")) return "Confirmed";
  return "Pending";
}

function buildDemoTrackonEvents(order) {
  const awb = order.awbNumber || ("TRK" + String(order.orderId || "").replace(/\D/g, "").slice(-8));
  const baseDate = order.date ? new Date(order.date) : new Date();
  const fmt = (offsetHours) => {
    const d = new Date(baseDate.getTime() + offsetHours * 3600 * 1000);
    return d.toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  };
  const status = order.status || "Pending";
  const events = [
    {
      time: fmt(1),
      location: "Raebareli Dispatch Hub",
      status: "Booked",
      detail: "Order packed & Trackon AWB " + awb + " assigned."
    }
  ];
  if (getOrderStepIndex(status) >= 1) {
    events.unshift({
      time: fmt(4),
      location: "Raebareli Pickup Center",
      status: "Confirmed",
      detail: "Order verified and handed over for courier pickup."
    });
  }
  if (getOrderStepIndex(status) >= 2) {
    events.unshift({
      time: fmt(18),
      location: "Lucknow / Transit Hub",
      status: "In Transit",
      detail: "Parcel moved in Trackon network toward destination pincode."
    });
  }
  if (getOrderStepIndex(status) >= 3) {
    events.unshift({
      time: fmt(36),
      location: order.address || "Destination",
      status: "Delivered",
      detail: "Parcel delivered to customer."
    });
  }
  return {
    ok: true,
    source: "demo",
    courierName: order.courierName || "Trackon",
    awbNumber: awb,
    normalizedStatus: status,
    events
  };
}

async function fetchTrackonLiveTracking(order) {
  const tCfg = getTrackonConfig();
  const awb = String(order.awbNumber || "").trim();
  if (!awb) {
    return buildDemoTrackonEvents(order);
  }
  if (tCfg.enabled && tCfg.mode === "live" && tCfg.apiUrl) {
    try {
      const sep = tCfg.apiUrl.includes("?") ? "&" : "?";
      const url = tCfg.apiUrl + sep + "awb=" + encodeURIComponent(awb);
      const headers = { Accept: "application/json" };
      if (tCfg.apiKey) {
        headers["Authorization"] = "Bearer " + tCfg.apiKey;
        headers["X-API-Key"] = tCfg.apiKey;
      }
      const res = await fetch(url, { method: "GET", headers, cache: "no-store" });
      if (!res.ok) throw new Error("Trackon HTTP " + res.status);
      const data = await res.json();
      const rawEvents = Array.isArray(data.scans)
        ? data.scans
        : Array.isArray(data.history)
        ? data.history
        : Array.isArray(data.events)
        ? data.events
        : [];
      const events = rawEvents.map((ev) => ({
        time: ev.time || ev.date || ev.timestamp || "",
        location: ev.location || ev.hub || ev.city || "",
        status: ev.status || ev.activity || "Scan Update",
        detail: ev.detail || ev.remarks || ev.status || ""
      }));
      const topStatus = data.currentStatus || data.status || (events[0] && events[0].status) || order.status || "Pending";
      const mappedStatus = normalizeTrackonStatus(topStatus);
      return {
        ok: true,
        source: "trackon-api",
        courierName: order.courierName || "Trackon",
        awbNumber: awb,
        normalizedStatus: mappedStatus,
        rawStatus: topStatus,
        events
      };
    } catch (err) {
      const fallback = buildDemoTrackonEvents(order);
      fallback.apiError = err.message;
      return fallback;
    }
  }
  return buildDemoTrackonEvents(order);
}

function buildTrackonScanTimelineHtml(trackData) {
  if (!trackData || !Array.isArray(trackData.events) || !trackData.events.length) {
    return "";
  }
  const badgeText =
    trackData.source === "trackon-api"
      ? '<span class="badge bg-success">Live Trackon API</span>'
      : '<span class="badge bg-warning text-dark">Courier Timeline</span>';
  const rows = trackData.events
    .map(
      (ev) =>
        '<div class="border-start border-2 border-warning ps-2 pb-2 ms-1">' +
        '<div class="d-flex justify-content-between align-items-center flex-wrap gap-1">' +
        '<strong class="text-dark">' + escapeHtml(ev.status) + '</strong>' +
        '<span class="text-muted" style="font-size:11px;">' + escapeHtml(ev.time) + '</span>' +
        '</div>' +
        (ev.location ? '<div class="text-muted" style="font-size:11px;"><i class="bi bi-geo-alt me-1"></i>' + escapeHtml(ev.location) + '</div>' : '') +
        (ev.detail ? '<div class="text-dark" style="font-size:12px;">' + escapeHtml(ev.detail) + '</div>' : '') +
        '</div>'
    )
    .join("");

  return (
    '<div class="mt-2 p-2 rounded bg-white border">' +
    '<div class="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-2">' +
    '<div><strong>Courier:</strong> ' + escapeHtml(trackData.courierName || "Trackon") +
    (trackData.awbNumber ? ' · <strong>AWB:</strong> <code>' + escapeHtml(trackData.awbNumber) + '</code>' : '') +
    '</div>' +
    badgeText +
    '</div>' +
    rows +
    (trackData.apiError ? '<div class="text-danger mt-1" style="font-size:11px;">Live API fallback note: ' + escapeHtml(trackData.apiError) + '</div>' : '') +
    '</div>'
  );
}

function updateOrderCourierInfo(orderId) {
  const awbEl = document.getElementById("courier-awb-" + orderId);
  const nameEl = document.getElementById("courier-name-" + orderId);
  const awbNumber = (awbEl?.value || "").trim();
  const courierName = (nameEl?.value || "Trackon").trim() || "Trackon";
  const orders = readJson(STORAGE_KEYS.ORDERS, []).map((o) => {
    if (o.orderId !== orderId) return o;
    const history = Array.isArray(o.history) ? o.history.slice() : [];
    history.unshift({
      time: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      status: awbNumber ? "AWB Assigned" : (o.status || "Pending"),
      detail: awbNumber ? (courierName + " AWB: " + awbNumber) : "Courier details updated"
    });
    return {
      ...o,
      courierName,
      awbNumber,
      status: awbNumber && getOrderStepIndex(o.status) < 2 ? "Dispatched" : (o.status || "Pending"),
      history
    };
  });
  writeJson(STORAGE_KEYS.ORDERS, orders);
  renderAdminLists();
  pushToBackendServer(true);
  showAdminToast("Courier & AWB saved for " + orderId + ".");
}

function saveTrackonApiSettingsForm(event) {
  event.preventDefault();
  const enabled = Boolean(document.getElementById("adminTrackonEnabled")?.checked);
  const mode = document.getElementById("adminTrackonMode")?.value || "demo";
  const apiUrl = (document.getElementById("adminTrackonApiUrl")?.value || "").trim();
  const apiKey = (document.getElementById("adminTrackonApiKey")?.value || "").trim();
  const trackUrlTemplate = (document.getElementById("adminTrackonUrlTemplate")?.value || "https://www.trackon.in/tracking/?awb={awb}").trim();
  saveTrackonConfig({ enabled, mode, apiUrl, apiKey, trackUrlTemplate });
  pushToBackendServer(true);
  showAdminToast("Trackon API settings saved.");
}

function getOrderStepIndex(status) {
  const s = String(status || "Pending").toLowerCase();
  if (s === "delivered") return 3;
  if (s === "dispatched") return 2;
  if (s === "confirmed") return 1;
  return 0;
}

function buildOrderTimelineHtml(status) {
  const steps = ["Pending", "Confirmed", "Dispatched", "Delivered"];
  const activeIdx = getOrderStepIndex(status);
  return (
    '<div class="d-flex justify-content-between align-items-center gap-1 my-2 text-center" style="font-size:11px;">' +
    steps
      .map((st, idx) => {
        const done = idx <= activeIdx;
        return (
          '<div class="flex-fill p-1 rounded ' +
          (done ? 'bg-success text-white fw-semibold' : 'bg-white border text-muted') +
          '">' +
          (done ? '✓ ' : '') +
          st +
          '</div>'
        );
      })
      .join("") +
    '</div>'
  );
}

function copyOrderIdText(orderId) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(orderId).then(() => {
      const box = document.getElementById("orderConfirmation");
      if (box) {
        const note = document.createElement("div");
        note.className = "small text-success mt-1";
        note.textContent = "Order ID " + orderId + " copied!";
        box.appendChild(note);
      }
    });
  }
}

function buildWhatsAppOrderStatusLink(order) {
  const site = getSiteData();
  const msg = encodeURIComponent(
    "Pranam Guruji! Mujhe apne book order ka status jaanna hai:\nOrder ID: " +
      order.orderId +
      "\nName: " +
      order.name +
      "\nPhone: " +
      order.phone
  );
  return "https://wa.me/" + site.whatsappNumber + "?text=" + msg;
}

async function lookupOrderStatus(event, customInputId = "trackOrderQuery", customResultId = "trackOrderResult") {
  event.preventDefault();
  const qRaw = (document.getElementById(customInputId)?.value || "").trim();
  const q = qRaw.toLowerCase();
  const out = document.getElementById(customResultId);
  if (!out) return;
  if (!q) {
    out.innerHTML = '<div class="alert alert-warning py-2 px-3 small mb-0">Order ID, AWB Number, ya Mobile Number (ya last 4 digits) daalein.</div>';
    return;
  }

  out.innerHTML = '<div class="small text-muted">Checking latest order &amp; courier status...</div>';
  await pullFromBackendServer(true).catch(() => false);

  const digitsOnly = q.replace(/\D/g, "");
  const orders = readJson(STORAGE_KEYS.ORDERS, []);
  const matches = orders.filter((o) => {
    const oid = String(o.orderId || "").toLowerCase();
    const awb = String(o.awbNumber || "").toLowerCase();
    const ph = String(o.phone || "").toLowerCase();
    const phDigits = ph.replace(/\D/g, "");
    if (oid.includes(q) || awb.includes(q) || ph.includes(q)) return true;
    if (digitsOnly.length >= 4 && phDigits.endsWith(digitsOnly)) return true;
    return false;
  });

  if (!matches.length) {
    const waGeneral =
      "https://wa.me/" +
      getSiteData().whatsappNumber +
      "?text=" +
      encodeURIComponent("Pranam Guruji! Mujhe apne book order (" + qRaw + ") ka status check karna hai.");
    out.innerHTML =
      '<div class="alert alert-secondary py-2 px-3 small mb-0">' +
      '<div>Is device par <strong>"' + escapeHtml(qRaw) + '"</strong> ka koi order record nahi mila.</div>' +
      '<div class="mt-1">Agar aapne doosre phone se order kiya tha to seedhe WhatsApp par status poochhein:</div>' +
      '<a href="' + waGeneral + '" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-success mt-2"><i class="bi bi-whatsapp me-1"></i> Ask Status on WhatsApp</a>' +
      '</div>';
    return;
  }

  const tCfg = getTrackonConfig();
  const cardsHtml = await Promise.all(
    matches
      .slice()
      .reverse()
      .map(async (o) => {
        const trackData = await fetchTrackonLiveTracking(o);
        const effectiveStatus = trackData.normalizedStatus || o.status || "Pending";
        const itemsSummary = (o.items || []).map((it) => escapeHtml(it.title) + " x" + it.qty).join(", ");
        const dateStr = o.date ? new Date(o.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
        const waLink = buildWhatsAppOrderStatusLink(o);
        const courierUrl = o.awbNumber
          ? (tCfg.trackUrlTemplate || "https://www.trackon.in/tracking/?awb={awb}").replace("{awb}", encodeURIComponent(o.awbNumber))
          : "";
        return (
          '<div class="border rounded p-3 mb-2 bg-light small">' +
          '<div class="d-flex justify-content-between align-items-center flex-wrap gap-1">' +
          '<div><strong>' + escapeHtml(o.orderId) + '</strong>' + (dateStr ? ' <span class="text-muted">(' + escapeHtml(dateStr) + ')</span>' : '') + '</div>' +
          '<span class="badge bg-primary">' + escapeHtml(effectiveStatus) + '</span></div>' +
          buildOrderTimelineHtml(effectiveStatus) +
          buildTrackonScanTimelineHtml(trackData) +
          '<div class="text-dark mt-2"><strong>Customer:</strong> ' + escapeHtml(o.name) + ' (' + escapeHtml(o.phone) + ')</div>' +
          (itemsSummary ? '<div class="text-muted"><strong>Books:</strong> ' + itemsSummary + '</div>' : '') +
          '<div class="text-muted"><strong>Total:</strong> Rs.' + o.total + ' · <strong>Payment:</strong> ' + escapeHtml(o.paymentMode || "UPI / QR Pay") + '</div>' +
          '<div class="mt-2 d-flex flex-wrap gap-2">' +
          (courierUrl
            ? '<a href="' + escapeHtml(courierUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-warning text-dark"><i class="bi bi-box-arrow-up-right me-1"></i> Track on Trackon</a>'
            : '') +
          '<a href="' + waLink + '" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-success"><i class="bi bi-whatsapp me-1"></i> WhatsApp Update</a>' +
          '<button type="button" class="btn btn-sm btn-outline-dark" onclick="copyOrderIdText(\''+ escapeHtml(o.orderId) + '\')"><i class="bi bi-clipboard me-1"></i> Copy Order ID</button>' +
          '</div></div>'
        );
      })
  );

  out.innerHTML = cardsHtml.join("");
}

function openOrderTrackerModal() {
  let modalEl = document.getElementById("orderTrackerModal");
  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.id = "orderTrackerModal";
    modalEl.className = "modal fade";
    modalEl.tabIndex = -1;
    modalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-centered">' +
      '<div class="modal-content">' +
      '<div class="modal-header">' +
      '<h5 class="modal-title"><i class="bi bi-truck text-warning me-2"></i>Track Your Book Order</h5>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<p class="small text-muted">Apna Order ID ya Mobile Number (ya aakhiri 4 ank) daal kar live status dekhein:</p>' +
      '<form class="d-flex gap-2 mb-3" onsubmit="lookupOrderStatus(event, \'modalTrackQuery\', \'modalTrackResult\')">' +
      '<input type="text" id="modalTrackQuery" class="form-control" placeholder="Order ID ya Mobile Number..." required />' +
      '<button type="submit" class="btn btn-maroon px-3">Track</button>' +
      '</form>' +
      '<div id="modalTrackResult"></div>' +
      '</div></div></div>';
    document.body.appendChild(modalEl);
  }
  if (window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
}

function submitBookOrder(event) {
  event.preventDefault();
  const cart = getCart();
  if (cart.length === 0) return;

  const site = getSiteData();
  const pan = getPanchangData();
  const name = document.getElementById("orderName").value.trim();
  const phone = document.getElementById("orderPhone").value.trim();
  const address = document.getElementById("orderAddress").value.trim();
  const paymentMode = document.getElementById("orderPaymentMode")?.value || "UPI / QR Pay";
  const utr = document.getElementById("orderUtr")?.value.trim() || "";
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const couponObj = appliedCouponCode && COUPON_CODES[appliedCouponCode] ? COUPON_CODES[appliedCouponCode] : null;
  const discount = couponObj
    ? (couponObj.type === "percent" ? Math.round((subtotal * couponObj.value) / 100) : Math.min(subtotal, couponObj.value))
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = discountedSubtotal >= 600 ? 0 : Number(pan.shippingCharge ?? 50);
  const total = discountedSubtotal + shipping;

  const orderId = "ORD-" + Date.now();
  const lines = cart.map((item, i) => (i + 1) + ". " + item.title + " x " + item.qty + " = Rs." + (item.price * item.qty));
  const waMessage = encodeURIComponent(
    "Pranam Guruji! Book Order (" + orderId + "):\n\n" + lines.join("\n") + "\n\nSubtotal: Rs." + subtotal + (discount > 0 ? "\nDiscount (" + appliedCouponCode + "): -Rs." + discount : "") + "\nShipping: Rs." + shipping + "\nTotal: Rs." + total + "\nPayment: " + paymentMode + (utr ? " (UTR: " + utr + ")" : "") + "\nName: " + name + "\nPhone: " + phone + "\nAddress: " + address
  );

  const orders = readJson(STORAGE_KEYS.ORDERS, []);
  orders.push({ orderId, name, phone, address, paymentMode, utr, coupon: appliedCouponCode || "", discount, status: "Pending", items: cart, subtotal, shipping, total, date: new Date().toISOString() });
  writeJson(STORAGE_KEYS.ORDERS, orders);

  document.getElementById("orderConfirmation").innerHTML =
    '<div class="alert alert-success small mb-0">' +
    '<div class="fw-semibold mb-1"><i class="bi bi-check-circle-fill me-1"></i> Order Confirm Ho Gaya! Aapka Order ID: <code>' + orderId + '</code></div>' +
    '<div class="text-muted mb-2">Is Order ID ya apne mobile number se kabhi bhi order status track kar sakte hain.</div>' +
    '<div class="d-flex flex-wrap gap-2">' +
    '<button type="button" class="btn btn-sm btn-outline-dark" onclick="copyOrderIdText(\''+ orderId + '\')"><i class="bi bi-clipboard me-1"></i> Copy Order ID</button>' +
    '<button type="button" class="btn btn-sm btn-outline-dark" onclick="printLatestOrderReceipt()"><i class="bi bi-printer me-1"></i> Print Receipt</button>' +
    '<button type="button" class="btn btn-sm btn-maroon" onclick="openOrderTrackerModal()"><i class="bi bi-truck me-1"></i> Track Order</button>' +
    '</div></div>';
  window.open("https://wa.me/" + site.whatsappNumber + "?text=" + waMessage, "_blank");
  pushToBackendServer(true);
}

function submitContactForm(event) {
  event.preventDefault();
  const site = getSiteData();
  const name = document.getElementById("contactName").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();
  const topic = document.getElementById("contactTopic").value;
  const birth = document.getElementById("contactBirth").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  const viaWa = document.getElementById("sendViaWhatsappCheck")?.checked;

  const inquiryId = "INQ-" + Date.now();
  const inquiries = readJson(STORAGE_KEYS.INQUIRIES, []);
  inquiries.push({ inquiryId, name, phone, topic, birth, message, date: new Date().toISOString() });
  writeJson(STORAGE_KEYS.INQUIRIES, inquiries);

  document.getElementById("contactStatusBox").innerHTML =
    '<div class="alert alert-success">Pranam <strong>' + escapeHtml(name) + '</strong>! Inquiry <strong>' + inquiryId + '</strong> recorded.</div>';

  if (viaWa) {
    const text = encodeURIComponent(
      "Pranam Guruji!\nName: " + name + "\nPhone: " + phone + "\nTopic: " + topic + "\nBirth Details: " + (birth || "N/A") + "\nMessage: " + message
    );
    window.open("https://wa.me/" + site.whatsappNumber + "?text=" + text, "_blank");
  }

  pushToBackendServer(true);
  event.target.reset();
}


const SITE_LANG_KEY = "vedic_dynamic_lang_v1";
const COUPON_CODES = {
  "VEDIC10": { type: "percent", value: 10, label: "10% Discount" },
  "SHASTRA50": { type: "flat", value: 50, label: "Rs.50 Off" }
};
let appliedCouponCode = "";
let currentSiteLang = (() => {
  try {
    return localStorage.getItem(SITE_LANG_KEY) || "en";
  } catch (_) {
    return "en";
  }
})();

function getCurrentLang() {
  try {
    const saved = localStorage.getItem(SITE_LANG_KEY);
    if (saved === "hi" || saved === "en") {
      currentSiteLang = saved;
    }
  } catch (_) {}
  return currentSiteLang === "hi" ? "hi" : "en";
}

function toggleSiteLanguage() {
  const next = getCurrentLang() === "en" ? "hi" : "en";
  currentSiteLang = next;
  try {
    localStorage.setItem(SITE_LANG_KEY, next);
  } catch (_) {}
  renderAllDynamicViews();
}

function applyLanguageLabels() {
  const isHi = getCurrentLang() === "hi";
  document.documentElement.lang = isHi ? "hi" : "en";
  document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
    btn.textContent = isHi ? "English" : "हिंदी";
  });
  const navTranslations = {
    "index.html": isHi ? "होम" : "Home",
    "videos.html": isHi ? "वीडियो" : "Videos",
    "index.html#books": isHi ? "पुस्तकें" : "Books",
    "gallery.html": isHi ? "गैलरी" : "Gallery",
    "about.html": isHi ? "परिचय" : "About Us",
    "contact.html": isHi ? "संपर्क" : "Contact"
  };
  document.querySelectorAll(".navbar-nav a.nav-link").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (navTranslations[href]) {
      link.textContent = navTranslations[href];
    }
  });
  const booksHeading = document.querySelector("#books h2");
  if (booksHeading) {
    booksHeading.textContent = isHi ? "पुस्तक एवं ग्रंथ भंडार (Books & Granth Store)" : "Books & Granth Store";
  }
  const videosHeading = document.querySelector("#videos h2");
  if (videosHeading) {
    videosHeading.textContent = isHi ? "यूट्यूब प्रवचन एवं ज्योतिष पाठ (YouTube Videos)" : "YouTube Video Discourses";
  }
  const faqHeading = document.querySelector("#faq h2");
  if (faqHeading) {
    faqHeading.textContent = isHi ? "सामान्य प्रश्न (Frequently Asked Questions)" : "Frequently Asked Questions";
  }
}

function openBookPreviewModal(bookId) {
  const book = getBooks().find((b) => b.id === bookId);
  if (!book) return;
  let modalEl = document.getElementById("bookPreviewModal");
  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.id = "bookPreviewModal";
    modalEl.className = "modal fade";
    modalEl.tabIndex = -1;
    modalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-centered">' +
      '<div class="modal-content">' +
      '<div class="modal-header">' +
      '<h5 class="modal-title" id="bookPreviewTitle">Book Preview</h5>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
      '</div>' +
      '<div class="modal-body" id="bookPreviewBody"></div>' +
      '<div class="modal-footer" id="bookPreviewFooter"></div>' +
      '</div></div>';
    document.body.appendChild(modalEl);
  }
  document.getElementById("bookPreviewTitle").textContent = book.title;
  document.getElementById("bookPreviewBody").innerHTML =
    '<div class="mb-2"><span class="badge bg-warning text-dark me-2">' + escapeHtml(book.language) + '</span>' +
    '<span class="small text-muted">' + Number(book.pages) + ' Pages · Price: <strong>Rs.' + Number(book.price) + '</strong></span></div>' +
    '<p class="small text-muted">' + escapeHtml(book.description) + '</p>' +
    '<div class="p-3 rounded bg-light border small">' +
    '<div class="fw-semibold mb-1">Sample Contents / अध्याय सार:</div>' +
    '<ul class="mb-0 ps-3">' +
    '<li>अध्याय 1: मूल सिद्धांत, ग्रह-राशि स्वरूप एवं भाव विचार</li>' +
    '<li>अध्याय 2: कुंडली विश्लेषण, योग एवं दशा फल कथन</li>' +
    '<li>अध्याय 3: व्यावहारिक उदाहरण, मुहूर्त एवं शास्त्रीय उपाय</li>' +
    '</ul></div>';
  document.getElementById("bookPreviewFooter").innerHTML =
    '<button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="modal">Close</button>' +
    '<button type="button" class="btn btn-maroon btn-sm" data-bs-dismiss="modal" onclick="addBookToCart(\'' + book.id + '\')"><i class="bi bi-cart-plus me-1"></i> Add to Order</button>';

  if (window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
}

function applyCartCoupon() {
  const input = document.getElementById("cartCouponInput");
  const code = (input?.value || "").trim().toUpperCase();
  if (!code) {
    appliedCouponCode = "";
    renderCartSection();
    return;
  }
  if (!COUPON_CODES[code]) {
    const box = document.getElementById("orderConfirmation");
    if (box) box.innerHTML = '<div class="alert alert-warning py-2 px-3 small mb-0">Invalid coupon code. Try <code>VEDIC10</code> or <code>SHASTRA50</code>.</div>';
    return;
  }
  appliedCouponCode = code;
  renderCartSection();
}

function printLatestOrderReceipt() {
  const orders = readJson(STORAGE_KEYS.ORDERS, []);
  const latest = orders[orders.length - 1];
  if (!latest) {
    alert("Koi order receipt nahi mili. Pehle order place karein.");
    return;
  }
  const win = window.open("", "_blank", "width=700,height=650");
  if (!win) return;
  const rows = (latest.items || [])
    .map((it) => "<tr><td>" + escapeHtml(it.title) + "</td><td>" + it.qty + "</td><td>Rs." + it.price + "</td><td>Rs." + (it.price * it.qty) + "</td></tr>")
    .join("");
  win.document.write(
    "<html><head><title>Receipt - " + escapeHtml(latest.orderId) + "</title><style>body{font-family:Arial,sans-serif;padding:24px;}table{width:100%;border-collapse:collapse;margin-top:12px;}th,td{border:1px solid #ccc;padding:8px;text-align:left;}</style></head><body>" +
    "<h2>" + escapeHtml(getSiteData().siteName) + " — Order Receipt</h2>" +
    "<p><strong>Order ID:</strong> " + escapeHtml(latest.orderId) + " | <strong>Date:</strong> " + escapeHtml(latest.date || "") + "</p>" +
    "<p><strong>Customer:</strong> " + escapeHtml(latest.name) + " (" + escapeHtml(latest.phone) + ")<br><strong>Address:</strong> " + escapeHtml(latest.address) + "</p>" +
    "<table><thead><tr><th>Book</th><th>Qty</th><th>Rate</th><th>Total</th></tr></thead><tbody>" + rows + "</tbody></table>" +
    "<p style='margin-top:14px;'><strong>Subtotal:</strong> Rs." + latest.subtotal + " | <strong>Discount:</strong> Rs." + (latest.discount || 0) + " | <strong>Shipping:</strong> Rs." + latest.shipping + "<br><strong>Grand Total:</strong> Rs." + latest.total + "</p>" +
    "<button onclick='window.print()'>Print Receipt</button></body></html>"
  );
  win.document.close();
}

function safeMediaUrl(rawUrl, allowDataImage = true) {
  const val = String(rawUrl || "").trim();
  if (!val) return "";
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(val)) {
    return val;
  }
  if (/^(https?:\/\/|\.?\/?[a-zA-Z0-9_./-]+)/i.test(val) && !/^(javascript|data|vbscript):/i.test(val)) {
    return val;
  }
  return "";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildWebsiteBackupBundle() {
  return {
    schema: "vedic-jyotish-website-bundle-v1",
    exportedAt: new Date().toISOString(),
    site: getSiteData(),
    videos: getVideos(),
    books: getBooks(),
    panchang: getPanchangData(),
    gallery: getGalleryItems(),
    faqs: getFaqItems(),
    videoCategories: getVideoCategories(),
    analytics: getAnalyticsData(),
    orders: readJson(STORAGE_KEYS.ORDERS, []),
    inquiries: readJson(STORAGE_KEYS.INQUIRIES, [])
  };
}

function downloadWebsiteJsonBackup() {
  const bundle = buildWebsiteBackupBundle();
  const jsonStr = JSON.stringify(bundle, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vedic-jyotish-data-" + stamp + ".json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  const previewBox = document.getElementById("adminJsonPreview");
  if (previewBox) previewBox.value = jsonStr;
  showAdminToast("Exported JSON backup file.");
}

function copyWebsiteJsonToClipboard() {
  const jsonStr = JSON.stringify(buildWebsiteBackupBundle(), null, 2);
  const previewBox = document.getElementById("adminJsonPreview");
  if (previewBox) previewBox.value = jsonStr;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(jsonStr).then(
      () => showAdminToast("Copied JSON backup to clipboard."),
      () => showAdminToast("JSON placed in box below.", "warning")
    );
  }
}

function applyImportedJsonString(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    showAdminToast("Invalid JSON format.", "danger");
    return;
  }
  if (!parsed || typeof parsed !== "object") {
    showAdminToast("JSON root must be an object.", "danger");
    return;
  }
  if (parsed.site && typeof parsed.site === "object") writeJson(STORAGE_KEYS.SITE, { ...DEFAULT_SITE_DATA, ...parsed.site });
  if (Array.isArray(parsed.videos)) writeJson(STORAGE_KEYS.VIDEOS, parsed.videos);
  if (Array.isArray(parsed.books)) writeJson(STORAGE_KEYS.BOOKS, parsed.books);
  if (parsed.panchang && typeof parsed.panchang === "object") writeJson(STORAGE_KEYS.PANCHANG, { ...DEFAULT_PANCHANG, ...parsed.panchang });
  if (Array.isArray(parsed.gallery)) writeJson(STORAGE_KEYS.GALLERY, parsed.gallery);
  if (Array.isArray(parsed.faqs)) writeJson(STORAGE_KEYS.FAQS, parsed.faqs);
  if (Array.isArray(parsed.videoCategories)) writeJson(STORAGE_KEYS.VIDEO_CATEGORIES, parsed.videoCategories);
  if (parsed.analytics && typeof parsed.analytics === "object") writeJson(STORAGE_KEYS.ANALYTICS, { ...DEFAULT_ANALYTICS, ...parsed.analytics });
  if (Array.isArray(parsed.orders)) writeJson(STORAGE_KEYS.ORDERS, parsed.orders);
  if (Array.isArray(parsed.inquiries)) writeJson(STORAGE_KEYS.INQUIRIES, parsed.inquiries);

  renderAllDynamicViews();
  populateAdminForms();
  renderAdminLists();
  showAdminToast("Imported JSON data successfully!");
}

function handleJsonFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    applyImportedJsonString(String(e.target?.result || ""));
    event.target.value = "";
  };
  reader.readAsText(file);
}

function importFromJsonTextarea() {
  const box = document.getElementById("adminJsonPreview");
  if (!box || !box.value.trim()) {
    showAdminToast("Paste JSON into the box or select a .json file first.", "danger");
    return;
  }
  applyImportedJsonString(box.value.trim());
}

function getBackendSyncConfig() {
  return {
    endpointUrl: "/api/data",
    apiKey: "vedic-secret-2026",
    autoSyncEnabled: true,
    ...readJson(STORAGE_KEYS.SYNC_CONFIG, {})
  };
}

function saveBackendSyncConfig(nextCfg) {
  writeJson(STORAGE_KEYS.SYNC_CONFIG, { ...getBackendSyncConfig(), ...nextCfg });
}

function updateSyncStatusBadge(text, badgeClass = "bg-secondary") {
  document.querySelectorAll(".backend-sync-badge").forEach((el) => {
    el.className = "badge backend-sync-badge " + badgeClass;
    el.textContent = text;
  });
}

async function pullFromBackendServer(silent = false) {
  const cfg = getBackendSyncConfig();
  if (!cfg.autoSyncEnabled || !cfg.endpointUrl) return false;
  updateSyncStatusBadge("Syncing...", "bg-warning text-dark");
  try {
    const res = await fetch(cfg.endpointUrl, { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data && typeof data === "object" && data.site) {
      const localSite = getSiteData();
      const mergedSite = { ...DEFAULT_SITE_DATA, ...data.site };
      if (
        typeof localSite.booksAndOrderUpdatedAt === "number" &&
        localSite.booksAndOrderUpdatedAt > Number(data.site.booksAndOrderUpdatedAt || 0)
      ) {
        mergedSite.booksAndOrderEnabled = localSite.booksAndOrderEnabled;
        mergedSite.booksAndOrderUpdatedAt = localSite.booksAndOrderUpdatedAt;
      }
      writeJson(STORAGE_KEYS.SITE, mergedSite);
      if (Array.isArray(data.videos) && data.videos.length) writeJson(STORAGE_KEYS.VIDEOS, data.videos);
      if (Array.isArray(data.books)) writeJson(STORAGE_KEYS.BOOKS, data.books);
      if (data.panchang && typeof data.panchang === "object") writeJson(STORAGE_KEYS.PANCHANG, { ...DEFAULT_PANCHANG, ...data.panchang });
      if (Array.isArray(data.gallery)) writeJson(STORAGE_KEYS.GALLERY, data.gallery);
      if (Array.isArray(data.faqs)) writeJson(STORAGE_KEYS.FAQS, data.faqs);
      if (Array.isArray(data.videoCategories)) writeJson(STORAGE_KEYS.VIDEO_CATEGORIES, data.videoCategories);
      if (data.analytics && typeof data.analytics === "object") writeJson(STORAGE_KEYS.ANALYTICS, { ...DEFAULT_ANALYTICS, ...data.analytics });
      if (Array.isArray(data.orders)) writeJson(STORAGE_KEYS.ORDERS, data.orders);
      if (Array.isArray(data.inquiries)) writeJson(STORAGE_KEYS.INQUIRIES, data.inquiries);
      renderAllDynamicViews();
      if (isAdminSessionUnlocked()) {
        populateAdminForms();
        renderAdminLists();
      }
      updateSyncStatusBadge("Live Synced", "bg-success");
      if (!silent) showAdminToast("Loaded latest changes from backend server.");
      return true;
    }
    updateSyncStatusBadge("Server Ready (Empty)", "bg-info text-dark");
    return false;
  } catch (err) {
    updateSyncStatusBadge("Local Mode (Offline)", "bg-secondary");
    if (!silent) showAdminToast("Could not reach backend URL.", "warning");
    return false;
  }
}

async function pushToBackendServer(silent = false) {
  const cfg = getBackendSyncConfig();
  if (!cfg.autoSyncEnabled || !cfg.endpointUrl) return false;
  updateSyncStatusBadge("Saving to Server...", "bg-warning text-dark");
  try {
    const payload = buildWebsiteBackupBundle();
    const res = await fetch(cfg.endpointUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": cfg.apiKey || "" },
      body: JSON.stringify(payload)
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || out.ok === false) throw new Error(out.error || ("HTTP " + res.status));
    updateSyncStatusBadge("Live Synced", "bg-success");
    if (!silent) showAdminToast("Saved & synced to server!");
    return true;
  } catch (err) {
    updateSyncStatusBadge("Sync Failed (Saved Locally)", "bg-danger");
    if (!silent) showAdminToast("Saved locally, server sync failed: " + err.message, "warning");
    return false;
  }
}

function saveBackendSettingsForm(event) {
  event.preventDefault();
  const endpointUrl = document.getElementById("adminSyncEndpoint").value.trim();
  const apiKey = document.getElementById("adminSyncApiKey").value.trim();
  const autoSyncEnabled = document.getElementById("adminAutoSyncCheck").checked;
  saveBackendSyncConfig({ endpointUrl, apiKey, autoSyncEnabled });
  showAdminToast("Backend sync settings saved. Testing connection...");
  pushToBackendServer(false);
}

async function handleImageUploadToServer(fileInput, targetInputId) {
  const file = fileInput.files?.[0];
  if (!file) return;
  const endpointCfg = getBackendSyncConfig();
  const baseUrl = (endpointCfg.endpointUrl || "/api/data").replace(/\/api\/data.*$/, "").replace(/api\.php.*$/, "");
  const uploadUrl = endpointCfg.endpointUrl === "api.php" ? "api.php?action=upload" : baseUrl + "/api/upload";

  const reader = new FileReader();
  reader.onload = async (ev) => {
    const dataUrl = String(ev.target?.result || "");
    const targetEl = document.getElementById(targetInputId);
    try {
      const res = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": endpointCfg.apiKey || "" },
        body: JSON.stringify({ filename: file.name, dataUrl })
      });
      const out = await res.json();
      if (res.ok && out.url) {
        if (targetEl) targetEl.value = out.url;
        showAdminToast("Uploaded " + file.name + " -> " + out.url);
        return;
      }
    } catch (_) {}
    if (targetEl) targetEl.value = dataUrl;
    showAdminToast("Image attached locally. Click Save to apply.");
  };
  reader.readAsDataURL(file);
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    openSecretAdminGate();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderAllDynamicViews();
  recordSiteVisitOncePerSession();
  pullFromBackendServer(true);
  const params = new URLSearchParams(window.location.search);
  const qParam = (params.get("q") || "").trim();
  if (qParam) {
    const norm = qParam.toLowerCase();
    renderVideosGrid(norm);
    renderBooksGrid(norm);
    const feedback = document.getElementById("searchFilterFeedback");
    if (feedback) {
      feedback.innerHTML =
        '<div class="alert alert-warning d-flex justify-content-between align-items-center py-2 px-3 small mb-4">' +
        '<span>Showing results for: <strong>' + escapeHtml(qParam) + '</strong></span>' +
        '<button type="button" class="btn btn-sm btn-outline-dark" onclick="clearSearchFilter()">Clear Filter</button>' +
        '</div>';
    }
  }
  if (window.location.hash === "#admin") {
    openSecretAdminGate();
  }
});

function clearAdminCodeIfPresent(inputEl) {
  if (!inputEl) return;
  if (SECRET_ADMIN_CODES.includes(inputEl.value.trim().toLowerCase())) {
    inputEl.value = "";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const sInput = document.getElementById("secretSearchInput");
  if (sInput) {
    sInput.value = "";
    sInput.setAttribute("name", "q_" + Math.random().toString(36).slice(2, 10));
    sInput.setAttribute("autocomplete", "off");
    sInput.setAttribute("readonly", "readonly");
    sInput.addEventListener("focus", () => {
      sInput.removeAttribute("readonly");
      clearAdminCodeIfPresent(sInput);
    });
    sInput.addEventListener("blur", () => {
      clearAdminCodeIfPresent(sInput);
      sInput.setAttribute("readonly", "readonly");
    });
  }
});

window.addEventListener("pageshow", () => {
  const sInput = document.getElementById("secretSearchInput");
  if (sInput) {
    sInput.value = "";
    sInput.setAttribute("readonly", "readonly");
  }
});
try {
  const _bootSite = readJson(STORAGE_KEYS.SITE, {});
  if (!_bootSite || _bootSite.booksAndOrderEnabled !== true) {
    document.documentElement.classList.add("books-order-disabled");
  }
} catch (_) {
  document.documentElement.classList.add("books-order-disabled");
}
