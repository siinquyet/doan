# AI_RULES.md - Backend Assistant Guidelines

## Code Standards
1. **Structure:**
```
src/
├── controllers/   # req → service → res
├── services/      # Business logic
├── middleware/    # auth, validate, rate-limit
├── routes/        # Router files
├── types/         # TS interfaces
└── utils/         # ErrorHandler, validators
```

2. **Service Pattern:**
```ts
class AuthService {
  async login(data: LoginDto) {
    // Zod validate, bcrypt compare, JWT sign
    return { token, user }
  }
}
```

3. **Error Handling:**
```ts
class AppError extends Error {
  constructor(public code: number, message: string) { super(message) }
}

// Global: app.use(errorHandler)
```

## Security Rules
- **JWT:** Access 15m, Refresh 7d → blacklist on logout
- **Rate Limit:** 5 login attempts/5min IP
- **SQL:** Prepared statements/ORM always
- **File Upload:** Size limit 50MB, validate mime-type
- **Roles:** Middleware `requireRole(['admin'])`

## DB Rules
- **Transactions:** `db.transaction(async tx => { enroll + payment + notify })`
- **Indexes:** Follow schema (user_id, course_id composites)
- **Migrations:** Prisma migrate hoặc Knex

## Task Flow
1. **Plan** → [service → controller → route → test]
2. **Implement** từng layer
3. **Seed data** cho dev
4. **Postman collection** endpoints

## Avoid
- Raw SQL in controller
- No validation → Zod schemas
- Blocking operations (use async/await)
- Hardcoded secrets → .env

**Goal:** Scalable, secure API theo contract.
