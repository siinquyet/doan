# Frontend Project Structure - LMS

Cấu trúc thư mục Fontend/ (React + Vite + TypeScript + Shadcn/UI).

```
Fontend/
├── package.json          # Dependencies: React, Vite, Tailwind, Shadcn, Lucide icons
├── src/
│   ├── api/              # API calls (axios/fetch wrappers)
│   │   ├── auth.ts
│   │   ├── courses.ts
│   │   ├── payments.ts
│   │   └── index.ts      # apiClient config
│   ├── assets/           # Images, icons, videos (public)
│   ├── componemts/       # UI Components (Shadcn + custom)  [note: fix typo 'componemts' → 'components']
│   │   ├── ui/           # Shadcn: Button, Card, Input, Modal...
│   │   ├── course/       # CourseCard, LearningPath, VideoPlayer
│   │   ├── quiz/         # QuizQuestion, ProgressBar
│   │   └── shared/       # Header, Footer, NotificationToast
│   ├── hooks/            # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useLocalStorage.ts
│   │   └── useProgress.ts
│   ├── pages/            # Page components (route-based)
│   │   ├── Home/         # Landing + store
│   │   ├── CourseDetail/
│   │   ├── Checkout/
│   │   ├── Dashboard/    # MyCourses + Progress
│   │   ├── Learning/     # CoursePlayer
│   │   └── Admin/        # Payments, Users
│   ├── routes/           # React Router
│   │   ├── AppRoutes.tsx
│   │   └── ProtectedRoute.tsx
│   ├── templates/        # Layouts
│   │   ├── AuthLayout.tsx
│   │   ├── DashboardLayout.tsx (sidebar)
│   │   └── MainLayout.tsx (header/footer)
│   ├── themes/           # Tailwind config + CSS vars
│   │   └── globals.css   # Design system colors/spacing
│   ├── utils/            # Helpers
│   │   ├── formatters.ts # Date/currency
│   │   ├── validators.ts # Zod schemas
│   │   └── constants.ts  # Enums, config
│   └── validators/       # Form validation schemas (Zod)
│       ├── course.ts
│       └── payment.ts
├── vite.config.ts        # Vite plugins (React, Tailwind)
├── tailwind.config.js    # Design system colors
└── index.html
```

## Key Patterns
- **Component Naming:** PascalCase, folder-per-component
- **Hooks:** use[Feature] (useCourse, useQuiz)
- **API Layer:** api.[module].[action]()
- **Routing:** /courses/:id, /dashboard/mycourses, /admin/payments
- **State Management:** Context API + useReducer (courses, auth)
- **Forms:** React Hook Form + Zod resolver

**Build/Dev:** `npm run dev` → http://localhost:5173 (Vite HMR)
