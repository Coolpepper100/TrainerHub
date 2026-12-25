# TrainerHub Monetization & Launch Guide (Lemon Squeezy + Free Hosting)

Everything for your landing page is ready inside `docs/` (`index.html`, `styles.css`, `app.js`, `config.js`).

---

## Step 1: Publish Your Landing Page for Free (2 Minutes)

### Option A — GitHub Pages (Recommended)
1. Push your `TrainerHub` repo (including the `docs/` folder) to `https://github.com/Coolpepper100/TrainerHub`.
2. Open your repo on GitHub → **Settings → Pages**.
3. Under **Build and deployment**, set:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` → Folder: `/docs` → **Save**.
4. In ~60 seconds your site goes live at:
   `https://coolpepper100.github.io/TrainerHub/`

### Option B — Cloudflare Pages (Instant Drag & Drop, Custom Domain Ready)
1. Sign up free at `pages.cloudflare.com`.
2. Click **Create a project → Direct Upload** and drag-and-drop your `docs/` folder.
3. Instant global HTTPS URL (and free custom domain support like `trainerhub.gg` or `gettrainerhub.com`).

---

## Step 2: Set Up Lemon Squeezy Store & License Keys (5 Minutes)

1. Create a free seller account at [lemonsqueezy.com](https://www.lemonsqueezy.com/) (they handle global sales tax/VAT + Stripe/PayPal/Apple Pay automatically).
2. Create **Product 1 — TrainerHub Lifetime Pro**:
   - **Price:** `$29.99` Founder's Launch price (regular `$39.99`, Single payment)
   - **License Keys:** Toggle **ON** → Activation Limit: `3` (lets buyers install on desktop + laptop + Steam Deck/handheld).
   - Copy its **Share / Checkout URL**.
3. Create **Product 2 — TrainerHub Monthly Pro**:
   - **Price:** `$4.99 / month` (Subscription)
   - **License Keys:** Toggle **ON** → Activation Limit: `3`, Expires automatically if subscription is cancelled.
   - Copy its **Share / Checkout URL**.
4. Open `docs/config.js` and paste both URLs into `lemonMonthlyUrl` and `lemonLifetimeUrl` (plus your Discord invite URL and latest GitHub Release VirusTotal link!).
   - Because `lemon.js` is already included in `index.html`, clicking **Get Lifetime Pro** or **Start Monthly Pro** automatically opens a sleek in-page checkout overlay!

---

## Step 3: Wire In-App License Validation (Whenever You're Ready)
Once your Lemon Squeezy products exist, tell me and we'll add a clean **License Key Manager** right into `TrainerHub.exe` using Lemon Squeezy's official public License API:
- `POST https://api.lemonsqueezy.com/v1/licenses/activate` (first activation on a PC)
- `POST https://api.lemonsqueezy.com/v1/licenses/validate` (re-checks silently in background + caches offline grace token in `%LocalAppData%\TrainerHub\license.json`)
- Soft-gates ONLY the Pro Creative Tools (Artian Roll Editor, Valheim 3D Blueprints, BG3/DOS2 Gear Forges & Builds, Balatro Deck Forge, Skyrim Dual-Enchant Forge, MHS2 Gene Grid) while keeping all core cheats 100% Free Forever!

---

## Step 4: Upload `TrainerHub.exe v1.8.1` to GitHub Releases
1. Go to `https://github.com/Coolpepper100/TrainerHub/releases/new`.
2. Tag: `v1.8.1`, Title: `TrainerHub v1.8.1 — 8 Games (MH Wilds, BG3, DOS2, Skyrim, Balatro, Valheim, MHS2, STS2)`.
3. Attach `TrainerHub.exe` (and scan it on `virustotal.com`, then paste the VirusTotal report URL in both the release notes and `docs/config.js`).
4. Publish — your website's **Download Free** button AND TrainerHub's built-in **Auto-Updater** both pull from it automatically!
