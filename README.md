# 🏥 MedFind

**India's most trusted medicine availability and pharmacy discovery platform.**

> Search 50,000+ medicines · Locate nearby pharmacies via GPS · Check drug interactions · Manage prescriptions

---

## 🚀 Live Demo

Deployed on GitHub Pages: `https://<your-username>.github.io/medfind/`

---

## ✨ Features

- 🔍 **Smart Medicine Search** — autocomplete across names, generics, brands, symptoms
- 📍 **GPS Pharmacy Finder** — auto-detects location, shows nearby pharmacies sorted by distance
- 🗺️ **Interactive Map** — Leaflet + OpenStreetMap with pharmacy markers and directions
- ⚠️ **Drug Interaction Checker** — AI-powered clinical database
- 📋 **Prescription Upload** — AI reads and extracts medicines from prescriptions
- 🌙 **Dark Mode** — full dark/light theme toggle
- 📱 **Mobile First** — responsive across all screen sizes
- 🔔 **Alerts** — price drops, stock alerts, refill reminders
- 👨‍👩‍👧 **Patient Dashboard** — prescriptions, saved medicines, family accounts

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| Styling | Tailwind CSS 3 + inline styles |
| Map | Leaflet.js + OpenStreetMap |
| Location | Browser Geolocation API + Nominatim |
| Build | Vite 5 |
| Deploy | GitHub Pages |

---

## 📦 Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/medfind.git
cd medfind

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173/medfind/
```

---

## 🌐 Deploy to GitHub Pages

### Option 1 — Manual (fastest)

```bash
# Build the project
npm run build

# Install gh-pages helper
npm install -D gh-pages

# Deploy dist/ to gh-pages branch
npx gh-pages -d dist
```

Then go to your repo **Settings → Pages → Source → gh-pages branch**.

### Option 2 — GitHub Actions (automatic on every push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install & Build
        run: |
          npm ci
          npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## ⚙️ Configuration

### Change the base URL

Edit `vite.config.js`:

```js
// If your repo is: github.com/yourname/medfind
base: '/medfind/'

// If you use a custom domain (e.g. medfind.in)
base: '/'
```

---

## 📁 Project Structure

```
medfind/
├── index.html              # Vite HTML entry point
├── vite.config.js          # Vite config (base URL, plugins)
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
├── package.json            # Dependencies & scripts
├── .gitignore
├── README.md
└── src/
    ├── main.jsx            # React DOM mount
    ├── App.jsx             # Full MedFind application
    └── index.css           # Global styles + Tailwind
```

---

## 📄 License

MIT © 2024 MedFind Technologies Pvt. Ltd.

---

> ⚕️ **Medical Disclaimer:** MedFind provides information for educational purposes only. Always consult a qualified healthcare professional before making any medication decisions.
