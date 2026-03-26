# Frontend Component Registry - LMS

Danh sách components chính (Shadcn/UI base + custom).

## UI Primitives (Shadcn)
| Component | Import | Usage |
|-----------|--------|-------|
| Button | `button` | Primary/Secondary/Destructive |
| Card | `card` | Course card, stats |
| Input | `input` | Forms, search |
| Modal/Dialog | `dialog` | Confirm, preview |
| Drawer | `drawer` | Cart, mobile menu |
| Table | `table` | Lists, dashboard |
| Accordion | `accordion` | Learning path |
| Badge | `badge` | Status (draft/approved) |
| Progress | `progress` | Quiz/video progress |
| Tabs | `tabs` | Notes/Discussion |
| Toast | `toast` | Notifications |

## Domain Components
### Course & Learning
| Component | Props | Features |
|-----------|--------|----------|
| **CourseCard** | `course` | Thumbnail, rating, price, enroll btn |
| **LearningPath** | `chapters[]` | Accordion thu_tu, progress indicators |
| **VideoPlayer** | `src, progress` | Controls, timestamps, notes seek |
| **LessonItem** | `lesson, progress` | Title, duration, completed badge |

### Quiz & Assignment
| **QuizQuestion** | `question, options[]` | Radio/checkbox, timer, submit |
| **ProgressBar** | `percent, label` | Linear fill animation |
| **FileUpload** | `onUpload` | Drag-drop, preview, progress |
| **GradeDisplay** | `score, max, comment` | Star rating + feedback |

### Forms & Checkout
| **CheckoutForm** | `order` | QR display, file upload, countdown |
| **CourseForm** | `course?` | Multi-step: info → structure → quiz |

### Layout & Shared
| **Header** | - | Logo, search, notifications, profile |
| **DashboardSidebar** | `active` | Nav links role-based |
| **NotificationList** | `notifications[]` | Unread badge, mark all read |

## Patterns
- **Props:** TypeScript interfaces (e.g. `interface CourseCardProps { course: Course }`)
- **Variants:** `variant="primary"`, `size="lg"`
- **Accessibility:** aria-labels, keyboard nav, focus-visible
- **Responsive:** Tailwind classes (md:grid-cols-2)

**Total: ~50 components**. Organized by feature folders in `src/componemts/`.
