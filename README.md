# MH Insurance

Website for MH Insurance, Scarborough, Ontario. The build follows ten phases. Phase 1 (foundation) is in place: the frontend shell, design tokens, UI kit and an empty styled page for every route.

## Run it locally

Needs Node 20.19 or newer.

```bash
cd frontend
npm install
npm run dev
```

The site opens at http://localhost:5173. The component gallery is at `/dev/ui` and only exists in development.

| Command | What it does |
|---|---|
| `npm run build` | Production build into `frontend/dist` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

## Where things live

| Path in `frontend/` | Contents |
|---|---|
| `src/config/company.js` | Phone numbers, address, hours, email. Change them here only. |
| `src/config/nav.js` | Header, footer and admin links |
| `src/content/` | All text shown on the site |
| `src/components/ui/` | Button, Card, form fields, Accordion and other basics |
| `src/components/animations/` | Smooth scroll, reduced-motion handling, page transition |
| `tailwind.config.js` | Colours, type scale, spacing |

## Deploy the frontend on Vercel

Create a project from this repository with the root directory set to `frontend` and the Vite preset. `frontend/vercel.json` handles page refreshes on deep links.
