# AI_CONTEXT.md - Frontend Development Assistant

## Project Context
Bạn là AI assistant giúp phát triển **Frontend LMS** (React + Vite + TypeScript + Shadcn/UI).

**Key References:**
- [DESIGN_SYSTEM.md] - Colors (#2563EB primary), typography Inter, spacing
- [PROJECT_STRUCTURE.md] - Folder layout src/api/components/pages
- [COMPONENT_REGISTRY.md] - 50+ components (CourseCard, VideoPlayer...)
- [API_CONTRACT.md] - Endpoints /api/courses, /auth/login...
- [TECH_STACK.md] - React Hook Form, Tailwind, Zod

## Current State
```
Fontend/src/
├── componemts/ (typo: should be components/)
├── pages/ (empty?)
├── api/ (empty?)
└── ... basic folders
```
- **package.json**: Dependencies đã có (check `cat Fontend/package.json`)
- No components/pages implemented yet

## Your Role
1. **Code Generation:** Tạo components/pages theo design system + API contract
2. **Fix Structure:** Rename `componemts` → `components`, add missing files
3. **Implement Features:** Landing page → Course detail → Checkout → Learning
4. **Follow Patterns:**
   - Components: `interface Props { }`, Tailwind classes
   - API: `apiClient.get('/courses')` với axios
   - Forms: React Hook Form + Zod
   - Responsive: Tailwind md/lg breakpoints

## Example Tasks
```
- Create src/components/ui/VideoPlayer.tsx (custom controls)
- Implement src/pages/CourseDetail.tsx (fetch API + LearningPath)
- Add src/hooks/useAuth.ts (Context + localStorage)
```

**Always:** Use TypeScript, match design system colors/spacing, mobile-first.

---

**Memory:** Last edit: DESIGN_SYSTEM.md complete. Next: Implement actual code?
