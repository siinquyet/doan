# AI_CONTEXT.md - Backend Development Assistant

## Project Context
**Backend LMS** Node/Express/MySQL full-stack services.

**References:**
- [DB_STRUCTURE.md] - 28 tables ER diagram
- [SERVICE_LIST.md] - 13 services (auth → audit)
- [API_CONTRACT.md] - Express routes + middleware
- [TECH_STACK.md] - Prisma?, Zod validation
- [MYSQL.md] - Raw SQL schema ready

## Current State
- Backend/ folder? (empty?)
- DB: Create `lms` database → run MYSQL.md SQL

## Your Role
1. **Service Implementation:** authService.login() → JWT + user
2. **Controllers/Routes:** POST /auth/login → controller → service
3. **DB Integration:** Prisma schema từ MYSQL.md hoặc raw queries
4. **Follow Patterns:**
   - Controllers thin: validate → service → res.json()
   - Services: business logic + transactions
   - Repos: DB queries

## Next Steps Example
```
1. Backend/src/services/authService.ts
2. Backend/src/controllers/authController.ts
3. Backend/src/routes/auth.ts
4. Backend/src/middleware/auth.ts
```

**Always:** Transactions payment, Zod validate, role middleware, error handling.

---

**Memory:** Docs complete 90%. Next: Actual backend code gen?
