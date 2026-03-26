# LMS Backend

Node.js + Express + Prisma + MySQL API.

## Quick Start

```bash
cp .env.example .env  # Edit DATABASE_URL
npx prisma db push    # Sync schema
npm i
npm run dev           # http://localhost:3001
```

## Scripts
- `npm run dev` → tsx watch
- `npm run build` → tsc compile
- `prisma studio` → DB viewer

## Structure
```
src/
├── controllers/    # API handlers
├── services/       # Business logic
├── middlewares/    # Auth/validate
├── routes/         # Express Router
└── validators/     # Zod schemas
```

**API Docs:** ../docs/B/API_CONTRACT.md  
**Services:** ../docs/B/SERVICE_LIST.md  
**DB:** ../docs/B/DB_STRUCTURE.md
