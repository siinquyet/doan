# LMS - Learning Management System 📚

**Hệ thống quản lý học tập trực tuyến** với đầy đủ tính năng: tạo khóa học, thanh toán QR, học video/bài tập/quiz, cấp chứng chỉ.

## ✨ Features
- **Roles:** Admin (quản lý), Giảng viên (tạo course), Học viên (học/pay)
- **Courses:** Video lessons, documents, assignments, quizzes (anti-cheat)
- **Payment:** QR display → 5s auto-confirm + split commission admin/giảng_vien
- **Progress:** Track video watch time, certificates auto-issue
- **Forum/Notifications/Audit** cho community & security

## 🏗️ Architecture
```
LMS/
├── Backend/              # Node/Express/MySQL
├── Fontend/              # React/Vite/TS/Shadcn
├── docs/                 # This folder! 📖
│   ├── B/                # Backend docs
│   └── F/                # Frontend docs
└── index.html            # Landing?
```

**Tech Stack:** [F/TECH_STACK.md] | [B/TECH_STACK.md]

## 📋 Table of Contents
### Backend Docs (docs/B/)
- [DB_STRUCTURE.md] - ER diagram + tables
- [SERVICE_LIST.md] - 13 business services
- [API_CONTRACT.md] - Express routes
- [AI_CONTEXT.md] - AI assistant rules

### Frontend Docs (docs/F/)
- [PROJECT_STRUCTURE.md] - Folder tree
- [DESIGN_SYSTEM.md] - Colors/typography/components
- [COMPONENT_REGISTRY.md] - 50+ UI components
- [API_CONTRACT.md] - Client API calls

### Core
- [MYSQL.md] - Full DB schema SQL

## 🚀 Quick Start
```bash
# Backend (future)
cd Backend && npm i && npm run dev

# Frontend
cd Fontend && npm i && npm run dev  # http://localhost:5173
```

## 📈 Roadmap
- [ROADMAP.md] (sắp hoàn thiện)

## TODO Progress
Xem [TODO.md]

**Project ready cho development!** Contributions welcome 🚀
