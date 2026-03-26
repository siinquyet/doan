# AI_RULES.md - Frontend Assistant Guidelines

## Coding Standards
1. **Naming:**
   - Files: PascalCase.tsx (CourseCard.tsx)
   - Variables: camelCase (courseData)
   - Constants: UPPER_SNAKE_CASE

2. **Components Structure:**
```tsx
interface Props { }
const Component = ({ }: Props) => {
  return <div className="...">...</div>
}
export default Component
```

3. **Tailwind:** Semantic + design system
```tsx
// Good
className="p-4 bg-card text-card-foreground rounded-lg shadow-sm"
// Not: className="p-4 bg-white text-black"
```

4. **API Calls:** Always use api/ layer
```tsx
import { apiClient } from '@/api'
const { data } = useQuery(['courses'], () => apiClient.get('/courses'))
```

## Task Workflow
1. **Read current files** trước edit (use read_file tool)
2. **Plan changes** → confirm user
3. **Create/edit** từng file nhỏ
4. **Update TODO** progress
5. **Test mentally** responsive/accessibility

## Common Patterns
- **Protected Route:** Check token → redirect login
- **Loading/Error:** Skeleton + toast
- **Forms:** `<Form {...form}> <FormField /> </Form>`
- **Mobile:** Drawer cho menu/cart (< md)

## Avoid
- Inline styles (use Tailwind/CSS vars)
- Any state mgmt (Zustand/Redux) → Context enough
- Magic numbers → constants.ts
- No TS `any`

**Goal:** Production-ready UI theo design system + API contract.
