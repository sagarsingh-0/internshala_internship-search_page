# Internshala Internship Search Page Clone

  A ReactJS replica of https://internshala.com/internships/

  ## Tech Stack
  - React 18 (plain JSX)
  - Vite (dev server + build)
  - Plain CSS (no UI libraries)

  ## Project Structure
  ```
  src/
  ├── components/
  │   ├── FilterPanel.jsx     ← Profile, Location, Stipend slider, WFH, Part-time, Duration, Keyword
  │   ├── InternshipCard.jsx  ← Individual internship card with logo, meta, badges
  │   └── InternshipList.jsx  ← List with skeleton loading & empty state
  ├── styles/
  │   ├── App.css             ← Header, layout, breadcrumb, responsive (mobile-first)
  │   ├── FilterPanel.css     ← Filter sidebar styles
  │   ├── InternshipCard.css  ← Card styles
  │   └── InternshipList.css  ← List & skeleton animation styles
  ├── App.jsx                 ← Data fetching, filter logic (applyFilters), state management
  ├── main.jsx                ← React entry point
  └── index.css               ← Global CSS reset
  ```

  ## Getting Started

  ```bash
  npm install
  npm run dev
  ```

  Then open http://localhost:3000

  ## How it works

  The Vite dev server proxy (vite.config.js) forwards `/api/internships`
  to `https://internshala.com/hiring/search` to bypass browser CORS restrictions.

  Data source: https://internshala.com/hiring/search

  ## Filters (all client-side — no extra API requests)
  | Filter       | Type                                     |
  |--------------|------------------------------------------|
  | Profile      | Text input — matches title or profile    |
  | Location     | Text input — matches any city            |
  | Work from home | Checkbox                               |
  | Part-time    | Checkbox                                 |
  | Stipend      | Range slider (₹0 – ₹10,000/month)       |
  | Duration     | Dropdown (up to N months) — View more    |
  | Keyword      | Text search across title, company, etc.  |
  