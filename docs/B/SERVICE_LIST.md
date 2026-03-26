# Backend Services List - LMS System

Danh sách các service chính trong backend (Node.js + Express), mỗi service xử lý business logic cho một domain cụ thể.

## Core Services

### 1. **authService**
- `login(userData)`: Xác thực, trả JWT token + refresh token
- `register(userData)`: Tạo user mới (học viên default)
- `refreshToken(oldToken)`: Tạo token mới
- `validateRole(userId, requiredRole)`: Middleware check quyền

### 2. **userService**
- `getUsers(filter)`: List users (admin only), search/paginate
- `updateUser(id, data)`: Edit profile, assign roles
- `lockUser(id)` / `unlockUser(id)`: Toggle `bi_khoa`
- `getProfile(id)`: Profile công khai (giảng viên)

### 3. **courseService**
- `createCourse(data, giangVienId)`: Tạo draft course
- `updateCourse(id, data)`: Edit (giảng viên only)
- `submitForReview(id)`: Chuyển status → 'pending'
- `listCourses(filter)`: Public/store view, approved only
- `getCourseDetail(id)`: Với chapters/lessons/thumbnail

### 4. **paymentService**
- `createOrder(courses, userId)`: Tạo don_hang + chi_tiet
- `processPayment(orderId)`: Auto-confirm after 5s → tạo enroll + split hoa hồng admin/giang_vien
- `calculateCommission(amount)`: Phân chia tự động

### 5. **enrollService**
- `enrollCourse(userId, courseId)`: Sau payment confirm
- `getUserCourses(userId)`: Danh sách đã mua
- `getCourseStudents(courseId)`: Học viên (giảng viên)

### 6. **progressService**
- `updateVideoProgress(userId, lessonId, percent)`: Cập nhật `tien_do_bai_hoc`
- `getProgress(courseId, userId)`: % hoàn thành
- `checkCompletion(courseId, userId)`: Đủ → cấp certificate

### 7. **assignmentService**
- `createAssignment(courseId, data)`: Tạo bai_tap (giảng viên)
- `submitAssignment(userId, assignmentId, file)`: Upload nop_bai
- `gradeAssignment(submissionId, score, comment)`: Chấm điểm

### 8. **quizService**
- `startQuiz(userId, quizId)`: Tạo lan_lam_bai
- `submitAnswer(lanId, questionId, answer)`: Anti-cheat check
- `gradeQuiz(lanId)`: Tự động chấm + lưu diem/dat
- `getQuizResults(userId, quizId)`: Lịch sử làm

### 9. **certificateService**
- `generateCertificate(userId, courseId)`: PDF với QR verify
- `verifyCertificate(certId)`: Check tính hợp lệ
- `listCertificates(userId)`: Danh sách đã nhận

### 10. **notificationService**
- `createNotification(userId, title, content)`: Thêm thong_bao
- `markRead(notificationId)`: Update da_doc
- `getNotifications(userId, unreadOnly?)`: Paginated list

### 11. **forumService**
- `createTopic(title, userId)`: Forum_chu_de
- `createPost(topicId, content, parentId?, userId)`: Bai_viet
- `getPosts(topicId)`: Thread với replies

### 12. **reportService**
- `createReport(userId, type, targetId, reason)`: Bao_cao
- `getReports(admin=true)`: List chờ xử lý
- `handleReport(reportId, status)`: Admin resolve

### 13. **auditLogService**
- `logAction(userId, action, ip, agent)`: Ghi audit_log
- `getAuditLogs(filter)`: Admin export CSV/Excel

## Architecture Notes
- **Dependency Injection:** Mỗi service nhận repo/DB instance
- **Transactions:** Payment/enroll/certificate dùng transaction
- **Middleware:** rate-limit, auth, role-check trước service call
- **Error Handling:** Custom Error classes (ValidationError, AuthError...)
- **Validation:** Zod schema cho input tất cả methods
