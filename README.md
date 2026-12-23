# PUBG SENSITIVITY PRO

**Tagline:** Find Your Perfect Sensitivity.

Independent, unofficial fan project for PUBG Mobile sensitivity settings.  
**Not affiliated with PUBG Mobile or KRAFTON.**

## What's Included

### Public Website
- **Home** — Premium dark esports landing page
- **Smart Generator** — Fully interactive sensitivity generator with transparent algorithm
- **Pro Players** — Player database with search, filters, detail modals
- **Devices** — Device database (iPhone, Samsung, Xiaomi, POCO, OnePlus, Realme...)
- **Community** — Share posts (stored in localStorage)
- **About** — Project info & disclaimers
- **Login / Register** — UI ready (full auth needs backend)

### Features
- Dark / Light mode
- Multi-language: English, Uzbek (Oʻzbek), Russian
- Responsive (Desktop, Tablet, Mobile)
- Glassmorphism + modern premium UI
- Copy / Save / Regenerate settings
- Transparent recommendation algorithm (no false "no-recoil" claims)

### Admin Panel (`/admin/`)
- Login protected (default: `admin` / `admin123`)
- Dashboard with statistics
- **Pro Players CRUD** — Add, Edit, Delete, Verify
- **Devices CRUD** — Add, Edit, Delete
- Sensitivity profiles management
- Data persists in browser `localStorage` and is reflected on the public site

## How to Run

1. Unzip the project
2. Open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari)
3. Or serve with any static server:
   ```bash
   npx serve .
   # or
   python -m http.server 8080
   ```
4. Admin: go to `/admin/` or click Admin Panel link → login with `admin` / `admin123`

## Important Notes

- **Demo data**: Player sensitivity values are **placeholders**. Never invent real player data. Admins should only enter verified information from reliable sources.
- **localStorage**: This demo version uses browser localStorage for persistence. Refresh keeps data. Clearing site data resets it.
- **Full production stack** (as specified in requirements):
  - Frontend: HTML/CSS/JS (or React/Vue)
  - Backend: Node.js + Express
  - Database: PostgreSQL or Supabase
  - Auth: Supabase Auth + Role-based access
  - Charts, image upload, QR codes, rate limiting, audit logs, etc.

## Project Structure

```
pubg-sensitivity-pro/
├── index.html
├── css/style.css
├── js/
│   ├── app.js          # Theme, toast, localStorage helpers
│   ├── i18n.js         # EN / UZ / RU translations
│   ├── generator.js    # Smart sensitivity algorithm
│   └── admin.js        # Admin CRUD logic
├── pages/
│   ├── generator.html
│   ├── players.html
│   ├── devices.html
│   ├── community.html
│   ├── about.html
│   ├── login.html
│   └── register.html
├── admin/
│   └── index.html
└── README.md
```

## Security Notes (Demo)

- Admin credentials are stored in localStorage (change immediately for any real use).
- For production: never put secrets in frontend JS; use proper backend auth, rate limiting, input validation, CSRF protection, and database policies.

## Brand Notice

This is an independent, unofficial fan project.  
Do not imply official affiliation with PUBG Mobile or KRAFTON.

---
Built for the PUBG SENSITIVITY PRO specification.
