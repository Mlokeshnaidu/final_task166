# ForgeTech — Industrial Fabrication React App

A complete React startup application for an industrial fabrication company.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 📁 Project Structure

```
forgetech/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Fixed navbar with scroll effect
│   │   └── Footer.jsx        # Footer with links
│   ├── context/
│   │   └── AppContext.jsx    # Global state (useContext + useReducer)
│   ├── data/
│   │   └── index.js          # Static data, validation functions
│   ├── hooks/
│   │   └── index.js          # Custom hooks
│   ├── pages/
│   │   ├── Home.jsx          # Landing page
│   │   ├── About.jsx         # Team, timeline, certifications
│   │   ├── Services/
│   │   │   ├── index.jsx     # Services list (nested route parent)
│   │   │   └── ServiceDetail.jsx  # Service detail (:slug)
│   │   ├── Projects.jsx      # Portfolio with search + filter
│   │   ├── Contact.jsx       # Contact form with validation
│   │   ├── Dashboard.jsx     # CRUD — orders & quotes
│   │   └── Profile.jsx       # User profile + edit
│   ├── App.jsx               # Router setup
│   ├── index.css             # Global styles (design system)
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## ✅ React Concepts Covered

| Concept | Where Used |
|---|---|
| `useState` | All pages — forms, tabs, modals, toggles |
| `useEffect` | Navbar scroll, testimonial rotation, count-up animation |
| `useRef` | Navbar menu ref, profile name field focus (useRef) |
| `useContext` | `useApp()` hook across all pages |
| `useReducer` | `AppContext` — orders, quotes, user, toast state |
| `useParams` | `ServiceDetail.jsx` — `/services/:slug` |
| `useSearchParams` | `Projects.jsx` — category filter in URL |
| Custom Hooks | `useFetch`, `useForm`, `useInView`, `useLocalStorage`, `useCountUp`, `useDebounce` |
| Components | Navbar, Footer, cards, badges, stat cards, modal |
| Props | All child components receive props |
| Conditional Rendering | Tabs, empty states, edit/view mode, toast |
| List Rendering | Orders table, services grid, projects grid |
| API Integration | `useFetch` hook (ready-to-use with any REST API) |
| Routing | React Router DOM v6 — 7 pages |
| Nested Routing | `/services` → `/services/:slug` |
| CRUD Operations | Dashboard — create/edit/delete orders & quotes |
| Form Validation | Contact form + Quote form (`useForm` custom hook) |
| Responsive UI | CSS Grid, media queries, mobile hamburger nav |

---

## 🎨 Pages

1. **Home** `/` — Hero, animated stats, services, facility status, testimonials, CTA
2. **About** `/about` — Mission, timeline, team cards, certifications
3. **Services** `/services` — Filterable services grid (nested route parent)
   - **Service Detail** `/services/:slug` — Tabs: overview, features, gallery, FAQ
4. **Projects** `/projects` — Portfolio with search (`useDebounce`) and `useSearchParams`
5. **Contact** `/contact` — Full form with real-time validation
6. **Dashboard** `/dashboard` — KPI cards, orders CRUD table, quote builder
7. **Profile** `/profile` — Edit profile with `useRef`, activity log, preferences toggle

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **React Router DOM v6**
- **localStorage** for state persistence
- **CSS custom properties** for the design system (no CSS frameworks)
- **Google Fonts** — Barlow + Barlow Condensed
