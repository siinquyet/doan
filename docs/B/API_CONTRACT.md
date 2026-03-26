# Backend API Contract - LMS System

Controller routes mapping đến services. Express Router structure.

## Middleware
- `authMiddleware`: Verify JWT → req.user
- `roleMiddleware(roles: ['admin'])`: Check vai_tro
- `rateLimit`: 100 req/min per IP

## Routes Table

### Auth Controller
```js
POST /api/v1/auth/login → authService.login()
POST /api/v1/auth/register → userService.register('hoc_vien')
POST /api/v1/auth/refresh → authService.refresh()
```

### Users Controller (Admin)
```js
GET /api/v1/users → userService.getUsers()
PUT /api/v1/users/:id → userService.updateUser()
PUT /api/v1/users/:id/lock → userService.lockUser()
```

### Courses Controller
```js
// Public
GET /api/v1/courses → courseService.listCourses()
GET /api/v1/courses/:id → courseService.getDetail()

// GiangVien
POST /api/v1/courses → courseService.create()
PUT /api/v1/courses/:id → courseService.update()
POST /api/v1/courses/:id/submit → courseService.submitReview()
```

### Payments Controller
```js
// HocVien
POST /api/v1/payments → paymentService.createOrder()
POST /api/v1/payments/:id/process → paymentService.processPayment() // 5s auto-split

GET /api/v1/payments → paymentService.listHistory()
```

### Learning Progress
```js
PATCH /api/v1/progress/:lessonId → progressService.update()
GET /api/v1/mycourses → enrollService.getUserCourses()
```

### Assignments & Quiz
```js
// HocVien
POST /api/v1/assignments/:id/submit → assignmentService.submit()
POST /api/v1/quizzes/:id/start → quizService.start()
POST /api/v1/quizzes/:id/submit → quizService.grade()

// GiangVien
GET /api/v1/assignments/:courseId → assignmentService.list()
PUT /api/v1/assignments/:id/grade → assignmentService.grade()
```

### Other
```js
GET /api/v1/notifications → notificationService.get()
GET /api/v1/certificates → certificateService.list()
GET /api/v1/forum/topics → forumService.getTopics()
POST /api/v1/reports → reportService.create()
GET /api/v1/audit-logs → auditLogService.get() // Admin
```

## Response Standards
```js
// Success
{ success: true, data: {}, message: 'OK' }

// Error
{ success: false, error: { code: 400, message: 'Validation failed', details: [] } }
```

## Validation Schemas (Zod)
```js
const loginSchema = z.object({
  ten_dang_nhap: z.string().min(3),
  mat_khau: z.string().min(6)
});
```

**Deployment Notes:** CORS enabled frontend domain, HTTPS required JWT.
