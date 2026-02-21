# 🚌 Västtrafik Delays PWA

A Progressive Web App that monitors Västtrafik's traffic situations in real time and sends push notifications to your device when new delays appear within the last hour.

---

## 📁 Project Structure

```
vasttrafik-pwa/
├── index.html                        ← Main UI
├── sw.js                             ← Service Worker (caching + notifications)
├── manifest.json                     ← PWA manifest (makes app installable)
├── netlify.toml                      ← Netlify config (headers, routing, edge functions)
├── netlify/
│   └── edge-functions/
│       └── proxy.js                  ← CORS proxy (fetches Västtrafik API server-side)
├── icon-192.png                      ← App icon
└── icon-512.png                      ← App icon (large)
```

---

## 🚀 Deploy to Netlify (Free Tier) — Step by Step

### Prerequisites
- A free account at [netlify.com](https://netlify.com) — no credit card needed
- [Git](https://git-scm.com/) installed
- A [GitHub](https://github.com) account (free)

---

### Step 1 — Create a GitHub repository

```bash
cd vasttrafik-pwa
git init
git add .
git commit -m "Initial commit"
```

Go to [github.com/new](https://github.com/new), create a repo named `vasttrafik-pwa`, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/vasttrafik-pwa.git
git branch -M main
git push -u origin main
```

---

### Step 2 — Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and log in
2. Click **"Add new project"** → **"Import an existing project"**
3. Click **"Deploy with GitHub"** and authorize Netlify
4. Select your `vasttrafik-pwa` repository
5. Leave all build settings as-is (auto-detected from `netlify.toml`)
6. Click **"Deploy project"**

✅ Done in ~30 seconds. You'll get a URL like `https://your-site-name.netlify.app`

---

### Step 3 — Open and use the app

1. Visit your Netlify URL in **Chrome or Edge**
2. Click **"Aktivera notiser"** and allow when prompted
3. Click **"Hämta nu"** to test fetching delays
4. Click **"Starta polling"** for automatic monitoring every 5 minutes

---

### Step 4 — Install as a mobile app (recommended)

**Android (Chrome):**  
Tap the three-dot menu → **"Add to Home screen"**

**iPhone/iPad (Safari, iOS 16.4+):**  
Tap Share → **"Add to Home Screen"**

> Push notifications on iOS only work after the app is installed to the home screen.

---

### Step 5 — Enable background polling

For notifications even when the app is closed (Chrome/Edge on Android):

1. Install the PWA (Step 4)
2. Chrome settings → Site settings → your Netlify URL
3. Set **Notifications** and **Background sync** to **Allowed**

---

## 🔄 How It Works

```
Your phone/browser
     │  polls every 1–30 min
     ▼
/api/proxy  ← Netlify Edge Function (runs at the edge, no CORS issues)
     │
     ▼
vasttrafik.se/api/trafficsituations/all
     │  filters for events in last hour
     ▼
Compares to seen IDs (new = unseen)
     │
     ▼
Push notification sent for new delays only
```

---

## 📊 Free Tier Usage Estimate

| Resource            | Free Limit    | This app (polling every 5 min) |
|---------------------|---------------|-------------------------------|
| Bandwidth           | 100 GB/month  | ~10 MB/month                  |
| Edge Function calls | 1M/month      | ~8,640/month                  |
| Build minutes       | 300 min/month | ~1 min per deploy             |

Comfortably within free limits. ✅

---

## 🔧 Updating the App

Any push to `main` triggers an automatic redeploy:

```bash
git add .
git commit -m "My change"
git push
```

Netlify redeploys in ~20 seconds.

---

## 🛠️ Local Dev with Edge Functions

```bash
npm install -g netlify-cli
netlify dev
```

Opens at `http://localhost:8888` with the proxy function working locally.

---

## ❓ Troubleshooting

**"Hämtning misslyckades"** — Västtrafik's API may be temporarily down. Try again shortly.

**No notifications** — Make sure you granted permission and that notifications aren't blocked in your OS/browser settings.

**App not installable** — Use Chrome/Edge on Android or Safari on iOS. Firefox doesn't support PWA install prompts.

**iOS notifications not working** — Requires iOS 16.4+, Safari, and the app must be added to home screen first.
