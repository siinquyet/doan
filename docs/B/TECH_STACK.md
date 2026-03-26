# Backend Tech Stack - LMS

## Server & Runtime
| Tech | Version | Purpose |
|------|---------|---------|
| Node.js | 20+ | Runtime |
| Express | 4.x | API framework |
| TypeScript | 5+ | Types (optional) |

## Database
| Tool | Usage |
|------|-------|
| **MySQL** | Primary DB [schema/MYSQL.md] |
| Prisma/Knex.js | ORM/Query builder (recommended) |
| mysql2 | Raw driver |

## Auth & Security
- **JWT** | Access/Refresh tokens
- **bcrypt** | Password hash
- **helmet** | Security headers
- **cors** | Frontend origin
- **rate-limiter-flexible** | API rate limit

## Services & Utils
| Library | Usage |
|---------|-------|
| **Zod** | Input validation |
| **Multer** | File upload (local/S3) |
| **nodemailer** | Email notifications (future) |
| **socket.io** (opt) | Real-time notifications |
| **pdfkit** | Certificate generation |
| **sharp** | Image resize/thumbnail |

## Key Patterns
- **MVC**: controllers → services → repositories
- **Dependency Injection** | Constructor services
- **Transactions** | Payment/enroll atomic
- **Middleware Stack**: auth → role → validate → controller
- **Error Handling** | Global handler + custom errors

## Dev/Deploy
```bash
npm run dev     # Nodemon + tsx
npm run build   # tsc compile
npm run start   # Production
npm run migrate # DB migrations
```

**Folder Structure:**
```
Backend/
├── src/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   ├── routes/
│   └── db/ (schema/migrations)
├── .env        # DB_URL, JWT_SECRET, UPLOAD_PATH
└── package.json
```

**Environment Vars:**
```
DB_URL=mysql://user:pass@localhost/lms
JWT_SECRET=your-secret
UPLOAD_PATH=./uploads
ADMIN_COMMISSION=0.2
```

**Production:** PM2 cluster, Nginx reverse proxy, MySQL RDS.
