# Frontend API Contract - LMS System

API endpoints cho Frontend gọi Backend. Base URL: `/api/v1/`. Auth: Bearer JWT token in header.

## Authentication & Users
| Endpoint | Method | Role | Description | Request Body/Example |
|----------|--------|------|-------------|---------------------|
| `/auth/login` | POST | Public | Đăng nhập | `{ten_dang_nhap, mat_khau}` → `{token, refreshToken, user}` |
| `/auth/register` | POST | Public | Đăng ký học viên | `{email, ten_dang_nhap, mat_khau, ten, ho}` |
| `/auth/refresh` | POST | Auth | Làm mới token | `{refreshToken}` → new tokens |
| `/users/profile` | GET | Auth | Profile cá nhân | - → user data |
| `/users/:id` | GET | Admin/GV | Profile giảng viên | - → public profile |

## Courses & Learning
| Endpoint | Method | Role | Description |
|----------|--------|------|-------------|
| `/courses` | GET | Public | List courses (approved), filter/search/paginate |
| `/courses/:id` | GET | Public | Chi tiết course + chapters/lessons/quiz |
| `/courses/:id/enroll` | POST | Auth | Tạo order để thanh toán (Học viên) |
| `/mycourses` | GET | Auth | Courses đã đăng ký |

## Payments
| Endpoint | Method | Role | Description |
|----------|--------|------|-------------|
| `/payments` | GET | Auth | Lịch sử orders |
| `/payments/:id/process` | POST | Auth | Trigger 5s auto-confirm → split money |

## Progress & Assignments
| Endpoint | Method | Role | Description |
|----------|--------|------|-------------|
| `/progress/:lessonId` | PATCH | Auth | Update video progress % |
| `/assignments/:courseId` | GET | Auth | List bài tập course |
| `/assignments/:id/submit` | POST | Auth | Upload file nộp bài |
| `/quizzes/:id/start` | POST | Auth | Bắt đầu quiz (anti-cheat) |
| `/quizzes/:id/submit` | POST | Auth | Gửi answers |

## Notifications & Others
| Endpoint | Method | Role | Description |
|----------|--------|------|-------------|
| `/notifications` | GET | Auth | List thông báo |
| `/notifications/:id/read` | PUT | Auth | Đánh dấu đã đọc |
| `/certificates` | GET | Auth | List chứng chỉ |
| `/forum/topics` | GET/POST | Auth | Forum topics/posts |

## Error Responses
```json
{
  "error": "AuthError",
  "message": "Invalid token",
  "code": 401
}
```

**Notes:**  
- Pagination: `?page=1&limit=10`  
- Role middleware: Admin/GiangVien/HocVien  
- File upload: FormData multipart  
- Validation: Zod backend, React Hook Form frontend
