# Frontend Tech Stack - LMS

## Core Framework
| Tech | Version | Purpose |
|------|---------|---------|
| React | 18+ | UI Components |
| Vite | latest | Build tool, HMR |
| TypeScript | 5+ | Type safety |

## UI & Styling
| Library | Usage |
|---------|-------|
| **Shadcn/UI** | Button/Card/Modal/Drawer/Table/Accordion |
| **Tailwind CSS** | Utility-first styling, responsive |
| **Inter Font** | Typography (Google Fonts) |
| **Lucide React** | Icons (2000+ icons) |
| **React Hook Form + Zod** | Forms + validation |

## State & Routing
- **React Context + useReducer** | Global state (auth, courses)
- **React Router DOM** | SPA routing + protected routes

## Data & API
| Tool | Usage |
|------|-------|
| Axios | API client + interceptors (auth token) |
| TanStack Query (optional) | Caching, optimistic updates |
| Zod | Runtime validation |

## Utils & Patterns
- **Date-fns** | Date formatting (Việt Nam locale)
- **React Dropzone** | File upload drag-drop
- **Folder Structure** | Feature-sliced: api/ hooks/ pages/ components/
- **Hooks Pattern** | `useAuth`, `useCourseProgress`

## Dev Tools
```bash
npm run dev      # Vite dev server
npm run build    # Production build
npm run lint     # ESLint + Prettier
npm run preview  # Preview build
```

**CSS Vars** (design system):
```css
:root {
  --primary: #2563EB;
  --accent: #F97316;
  --bg: #F9FAFB;
}
```

**Total deps: ~20** lightweight, no heavy state mgmt needed.
