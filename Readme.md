<div align="center">
  <img src="./public/logo.svg" alt="VenueIQ Logo" width="72" height="72" />
  <h1>VenueIQ — Client</h1>
  <p>AI-powered corporate event venue planner · Frontend</p>

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?style=flat-square&logo=redux)
</div>

---

## Overview

VenueIQ Client is the React frontend for the VenueIQ AI Event Concierge platform. Describe your corporate event in plain
English — headcount, duration, budget, location preference — and get an AI-generated venue recommendation with cost
estimates and justification, instantly.

---

## Tech Stack

| Layer            | Technology                                   |
|------------------|----------------------------------------------|
| Framework        | React 18 (Vite)                              |
| Styling          | Tailwind CSS v3 + shadcn/ui (New York style) |
| State Management | Redux Toolkit + React Redux                  |
| HTTP Client      | Axios (with response interceptor)            |
| Routing          | React Router v7                              |
| Notifications    | React Toastify                               |
| Icons            | Lucide React                                 |
| Font             | DM Sans (Google Fonts)                       |

---

## Project Structure

```
client/
├── public/
│   └── logo.svg                  # VenueIQ brand SVG
├── src/
│   ├── App.jsx                   # Router setup
│   ├── Store.js                  # Redux store
│   ├── main.jsx                  # Entry point
│   ├── index.css                 # Tailwind directives + global styles
│   │
│   ├── Constants/
│   │   └── Routes.json           # All API endpoint constants
│   │
│   ├── apiServices/
│   │   ├── axios.js              # Axios instance + response flattening interceptor
│   │   └── plan.service.js       # Plan API calls
│   │
│   ├── thunks/
│   │   └── plan.thunk.js         # Async thunks (createPlan, getHistory)
│   │
│   ├── Slices/
│   │   └── plan.slice.js         # Redux slice (state, reducers, extraReducers)
│   │
│   ├── layouts/
│   │   └── AppLayout.jsx         # Sidebar + Outlet wrapper
│   │
│   ├── Pages/
│   │   ├── Dashboard.jsx         # Main page — search, results, history preview
│   │   └── History.jsx           # Full search history
│   │
│   └── components/
│       ├── index.js              # Barrel exports
│       ├── Sidebar.jsx           # Left navigation
│       ├── SearchInput.jsx       # Event description textarea + submit
│       ├── ProposalCard.jsx      # AI venue result card
│       ├── HistoryList.jsx       # Past searches list
│       ├── Loader.jsx            # AI planning spinner
│       ├── ErrorAlert.jsx        # Error display
│       └── ui/                   # shadcn primitives
│           ├── button.jsx
│           ├── card.jsx
│           ├── badge.jsx
│           ├── input.jsx
│           └── textarea.jsx
│
├── index.html                    # HTML entry + preloader
├── vite.config.js                # Vite config with @ alias
├── tailwind.config.js            # Tailwind config (DM Sans, brand colors)
├── postcss.config.js
├── components.json               # shadcn config (new-york, no TSX)
└── .env                          # Environment variables
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm v9+
- Backend server running (see [`venueiq-server`](../server/README.md))

### 1. Clone & Install

```bash
git clone https://github.com/your-username/venueiq.git
cd venueiq/client
npm install
```

### 2. Environment Variables

Create a `.env` file in `client/`:

```env
VITE_API_URL=http://localhost:5000
```

> For production, replace with your deployed backend URL.

### 3. Run Development Server

```bash
npm run dev
```

App runs at **http://localhost:5173**

### 4. Build for Production

```bash
npm run build
npm run preview  # preview production build locally
```

---

## Environment Variables

| Variable       | Description      | Example                 |
|----------------|------------------|-------------------------|
| `VITE_API_URL` | Backend base URL | `http://localhost:5000` |

> All Vite env vars must be prefixed with `VITE_` to be exposed to the client.

---

## Key Architectural Decisions

### Axios Response Interceptor

The `REQUEST` instance in `apiServices/axios.js` flattens the API response automatically — the backend returns
`{ success, data }` and the interceptor maps `response.data = apiResponse.data`, so all service calls receive the actual
data object directly.

### Redux Pattern

Follows a strict three-layer pattern:

- **Service** → pure API call using `REQUEST`
- **Thunk** → async logic, `rejectWithValue` for errors
- **Slice** → `pending / fulfilled / rejected` for every thunk

### shadcn/ui Config

Using `new-york` style, `cssVariables: false`, zinc base color, plain `.jsx` (no TSX). All primitives are in
`src/components/ui/` and fully customized to the green brand palette.

---

## Deployment (Vercel)

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set **Root Directory** → `client`
4. Framework → **Vite** (auto-detected)
5. Add environment variable: `VITE_API_URL` = your Railway backend URL
6. Deploy

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Production build → dist/
npm run preview   # Serve production build locally
npm run lint      # ESLint
```

---

## License

MIT