# 🧩 DESIGN_SYSTEM_ULTRA_DETAILED.md – LMS SYSTEM

## 1. QUY ĐỊNH HỆ THỐNG (SYSTEM FOUNDATION)

### 1.1 Typography
| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Body / Nội dung | Inter | 14px | 400 | 20px |
| H2 (Section Title) | Inter | 18px | 600 | 28px |
| H1 (Page Title) | Inter | 24px | 700 | 32px |
| Small / Helper Text | Inter | 12px | 400 | 16px |
| Button / Input | Inter | 14px | 500 | 20px |

### 1.2 Color Palette
| Name | HEX | Usage |
|------|-----|-------|
| Primary | #2563EB (Blue-600) | Header, links, active nav, course title |
| Accent | #F97316 (Orange-500) | Buttons: Đăng ký, Nộp bài, Thanh toán |
| Neutral-700 | #374151 | Body text, card text |
| Neutral-500 | #6B7280 | Secondary text, metadata |
| Neutral-200 | #E5E7EB | Background cards, input border |
| Success | #22C55E | Hoàn thành, success modal |
| Warning | #FACC15 | Alert nhẹ, chú ý |
| Error | #EF4444 | Error message, anti-cheat alert |
| Background | #F9FAFB | Page background |

### 1.3 Spacing & Layout
- Base spacing scale: 4px → 8px → 12px → 16px → 24px → 32px → 40px → 64px
- Container: max-width 1200px, margin auto
- Grid: 12-column responsive system, gutter 16px
- Border radius: 8px (buttons/cards), 4px (inputs)
- Shadows:
  - Card: `0 1px 3px rgba(0,0,0,0.1)`
  - Modal/Drawer: `0 10px 30px rgba(0,0,0,0.15)`

### 1.4 Component Base
- **Library:** Shadcn/UI
- **Core Components:** Button, Card, Input, Badge, Dialog/Modal, Drawer, Accordion, Table, Tabs, Calendar, Video Player, Rich Text Editor

## 2. HỌC VIÊN (HOC_VIEN)

### 2.1 Landing Page / Store
- Layout: Header (sticky) → Banner → Grid khóa học 4 cột → Footer
- **Course Card:**
  - Thumbnail 16:9
  - Title (max 2 dòng)
  - Giảng viên (link)
  - Rating (sao) + số học viên
  - Giá (accent color)
- **Interactions:**
  - Hover: Card nâng 4px, show \"Thêm vào giỏ\" button
  - Click \"Thêm vào giỏ\": Drawer slide từ phải (30% màn hình), show cart + total + checkout

### 2.2 Course Detail (Course Preview)
- Layout: 2 cột (70/30)
- Left: Video trailer, Rich Text description, Learning Path Accordion (chuong_hoc → bai_hoc)
- Right: Course info + Instructor info
- Interactions: \"Báo cáo\" modal, \"Đăng ký ngay\" → Checkout

### 2.3 Checkout Page
- Components: Course list + price, QR code display (for manual transfer)
- Interactions: "Thanh toán" button → 5s countdown auto-confirm → split money to admin/giang_vien

### 2.4 Learning Interface
- Header: back + course title
- Video Player: Custom (Space play/pause, N → note)
- Notes Tab: Timestamped list
- Discussion Tab: Rich Text Editor + code blocks

### 2.5 Quiz & Homework
- **Quiz:** 1 question/page, progress bar, anti-cheat (tab switch → alert)
- **Homework:** Drag-drop upload, show score if graded

## 3. GIẢNG VIÊN (GIANG_VIEN)
- **Dashboard:** Revenue chart, stats cards, recent students
- **Course Creator:** Multi-step form (info → structure → quiz)
- **Grading:** Table submissions → modal preview + score/comment

## 4. ADMIN
- **Finance:** Payment table → modal confirm + commission
- **System:** User management, audit log export, reports

## 5. UI STATES
- Empty: Illustration + text
- Loading: Skeleton
- Success: Modal + certificate
- Error: Red toast/alert

## 6. INTERACTIONS & ANIMATIONS
- Hover: Elevate + color change
- Focus: Accent border/shadow
- Drawer/Modal: Slide/fade animations
- Progress: Animated fill

## 7. ICON & ILLUSTRATION
- Icons: Heroicons / Lucide
- Illustrations: Empty/success/error states

## 8. RESPONSIVE DESIGN
- Breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
- Cards: 4→2→1 col
- Drawer: Full <md, 30% ≥md
- Tables: Horizontal scroll small screens
