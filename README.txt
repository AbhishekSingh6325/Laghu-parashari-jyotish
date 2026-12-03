AUTOMATIC CROSS-DEVICE BACKEND SYNC SETUP
=========================================

This package gives you TWO lightweight backend options so any edit you make in the hidden Admin panel automatically saves to `site-data.json` on the server and loads for every visitor on mobile & desktop.

OPTION 1: Standard Web Hosting / cPanel / XAMPP (PHP — Zero Install)
------------------------------------------------------------------
1. Upload all files (`index.html`, `about.html`, `contact.html`, `styles.css`, `app.js`, `api.php`) into your hosting `public_html` folder.
2. Open `api.php` and change `$WRITE_SECRET_KEY = "vedic-secret-2026";` to your own secret password.
3. Open your live website, type `guruji-admin` (or `abhi-admin`) in the search bar, unlock with PIN `2026`, go to **5. Auto-Sync & JSON**, enter `api.php` as the API URL and your matching Secret Key, and click **Save & Push Now**.
4. Every edit to biography, YouTube videos, books, prices, or orders now automatically saves to `site-data.json` on your host.

OPTION 2: Node.js / VPS / Render / Local Testing
------------------------------------------------
1. Open a terminal in this folder and run:
   npm install
   npm start
2. Open `http://localhost:3000` in your browser.
3. Open Admin -> **5. Auto-Sync & JSON**, set Backend API URL to `/api/data` (or `http://localhost:3000/api/data`), and click **Save & Push Now**.
