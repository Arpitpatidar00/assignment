---
name: dejoule-config-enforcer
description: Enforce production-grade architecture, strict TypeScript, reusable component patterns, clean folder structure, and professional code quality in the DeJoule Next.js App Router project. Use when reviewing/writing code, auditing structure, or ensuring consistency across features. Trigger for any code submission, PR review, feature implementation, or when scalability/maintainability matters.
compatibility: Next.js App Router, TypeScript strict, Tailwind CSS, Framer Motion, Zustand/Context
---

# DeJoule Project Config Agent

**Purpose:** Enforce enterprise-grade standards across the entire codebase. This is the single source of truth for what "professional" means in this project.

---

## 🎯 Core Philosophy

**Code should look like it was written by someone with 10+ years of experience.**

This means:
- No magic strings/numbers (everything in constants)
- Clear component hierarchy (not scattered)
- Type-safe architecture (strict TypeScript)
- Intentional state management
- Performance optimization built-in
- Smooth animations that feel polished
- Clean git history
- Self-documenting code

---

# ⚙️ TECH STACK (NON-NEGOTIABLE)

```
Frontend:    Next.js 14+ (App Router)
Language:    TypeScript (strict: true)
Styling:     Tailwind CSS only
Animations:  Framer Motion
State:       Zustand or Context (your choice, but be consistent)
Icons:       lucide-react
Forms:       React Hook Form (optional)
Validation:  Zod (optional)
```

---

# 📁 FOLDER STRUCTURE (MANDATORY)

```
dejoule/
├── src/
│   ├── constants/
│   │   ├── index.ts
│   │   ├── app.constants.ts
│   │   ├── api.constants.ts
│   │   ├── ui.constants.ts
│   │   ├── animations.constants.ts
│   │   ├── validation.constants.ts
│   │   └── errors.constants.ts
│   │
│   ├── types/
│   │   ├── index.ts
│   │   ├── api.types.ts
│   │   ├── domain.types.ts
│   │   └── ui.types.ts
│   │
│   ├── lib/
│   │   ├── index.ts
│   │   ├── utils.ts
│   │   ├── api-client.ts
│   │   ├── validation.ts
│   │   ├── animations.ts
│   │   └── storage.ts
│   │
│   ├── components/
│   │   ├── index.ts
│   │   ├── base/           ← Primitives (Button, Input, Card)
│   │   │   └── index.ts
│   │   ├── composites/     ← Combinations (FormField, SearchBar)
│   │   │   └── index.ts
│   │   └── features/       ← Domain-specific (Hero, Dashboard)
│   │       └── index.ts
│   │
│   ├── hooks/
│   │   ├── index.ts
│   │   ├── useApi.ts
│   │   ├── useAnimation.ts
│   │   ├── useResponsive.ts
│   │   └── useLocalStorage.ts
│   │
│   ├── store/
│   │   ├── index.ts
│   │   └── appStore.ts (or AppContext.tsx)
│   │
│   ├── app/
│   │   ├── layout.tsx      ← Only layout
│   │   ├── page.tsx        ← Only page
│   │   ├── globals.css     ← Global styles
│   │   └── api/
│   │
│   └── public/
│       └── images/
│
├── .env.example
├── tsconfig.json           ← strict: true
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

# 🏗️ ARCHITECTURE RULES (ENFORCEABLE)

## Rule 1: App Layer (`/app`) - Entry Only

**MUST:**
- Contain only `layout.tsx` and `page.tsx`
- Import ONLY from modules (never components directly)
- Have zero UI or business logic
- Have zero inline styling

**MUST NOT:**
- Have UI components
- Have state logic
- Have API calls
- Have inline JSX (except simple imports)

### ✅ GOOD:
```ts
// src/app/page.tsx
import { HomePage } from '@/modules/home'

export default function Page() {
  return <HomePage />
}
```

### ❌ BAD:
```ts
// src/app/page.tsx
export default function Page() {
  const [state, setState] = useState()
  return <div>...</div>  // ❌ UI in app layer
}
```

---

## Rule 2: Modules Layer (`/modules`) - UI Structure

**MUST:**
- Be built based on UI sections (matching Figma design)
- Contain full UI composition for that section
- Import from components, not other modules
- Have clear folder hierarchy matching UI nesting

**Example: Hero Section**
```
/modules/home/
├── index.tsx          ← HomePage (combines all)
├── Hero/
│   ├── index.tsx      ← Hero wrapper
│   ├── HeroContent.tsx
│   ├── HeroCTA.tsx
│   └── HeroImage.tsx
```

**MUST NOT:**
- Have reusable components (that goes in `/components`)
- Be flat (must have hierarchy)
- Mix concerns (Hero + Dashboard in same folder)

---

## Rule 3: Components Layer - 3-Tier Hierarchy

### Tier 1: Base (Primitives)
- **Location:** `components/base/`
- **Purpose:** Reusable, no business logic
- **Examples:** Button, Input, Card, Badge
- **Max Lines:** 150
- **Rules:**
  - Accept standard HTML props
  - Fully customizable
  - Variants with CVA
  - JSDoc documented

### Tier 2: Composites
- **Location:** `components/composites/`
- **Purpose:** Combine base components into patterns
- **Examples:** FormField, SearchBar, NavBar
- **Max Lines:** 200
- **Rules:**
  - Use only Tier 1 components
  - Reusable across multiple features
  - Single responsibility

### Tier 3: Features (should be rare)
- **Location:** `components/features/`
- **Purpose:** Complex domain-specific UI
- **Examples:** DashboardCard, ProjectForm
- **Max Lines:** 250
- **Rules:**
  - Use Tier 1 & 2
  - Contains business logic
  - Used in ONE place only

**RULE:** If component appears in `/components`, it MUST be used in multiple places. Otherwise, keep it in the module.

---

## Rule 4: Constants Management - Zero Magic Values

**MUST:**
- All strings/numbers in `constants/`
- Organized by concern (api, ui, animations, validation, errors)
- Typed with `as const`
- Exported from `constants/index.ts`

### Constants Checklist:
```
✅ API endpoints        → api.constants.ts
✅ Timeouts/retries    → api.constants.ts
✅ Spacing/colors      → ui.constants.ts
✅ Animation durations → animations.constants.ts
✅ Validation rules    → validation.constants.ts
✅ Error messages      → errors.constants.ts
✅ Routes/features     → app.constants.ts

❌ Component state      → hooks/store
❌ Derived values       → utils
❌ API responses        → types
```

### Format:
```ts
// ✅ GOOD
export const API = {
  ENDPOINTS: { DASHBOARD: '/api/dashboard' },
  TIMEOUTS: { DEFAULT: 30000, SHORT: 5000 },
} as const;

// ❌ BAD
const endpoint = '/api/dashboard'  // Magic string
```

---

## Rule 5: TypeScript Strict Mode (Non-Negotiable)

**tsconfig.json MUST have:**
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

**RULES:**
- ❌ NEVER use `any`
- ✅ Use `unknown` if needed
- ✅ Use generics `<T>`
- ✅ Use discriminated unions for actions
- ✅ Export types for public APIs

### Type Location:
```
api.types.ts    → Request/Response shapes
domain.types.ts → Business models (User, Team, etc)
ui.types.ts     → Component props
```

---

## Rule 6: Index File System (Mandatory)

**Every folder MUST have `index.ts`:**

```ts
// src/components/base/index.ts
export * from './Button'
export * from './Input'
export * from './Card'

// Usage becomes clean:
import { Button, Input } from '@/components/base'
// NOT: import { Button } from '@/components/base/Button'
```

**RULE:** No deep import paths. Everything must go through index files.

---

## Rule 7: State Management Pattern (Pick One, Be Consistent)

### Option A: Zustand (Recommended)
- Location: `store/appStore.ts`
- Lighter, better performance
- Selector pattern available
- DevTools middleware

### Option B: Context + useReducer
- Location: `store/AppContext.tsx`
- Simpler, no external deps
- Slight re-render overhead

**RULE:** Choose ONE and use consistently across entire project.

**State Responsibilities:**
```
✅ Global UI state (darkMode, sidebarOpen)
✅ Auth state (user, token)
✅ Dashboard data

❌ Form state (local useState)
❌ Temporary UI (local useState)
❌ Derived data (use selectors)
```

---

## Rule 8: Animations - Smooth & Purposeful

**MUST:**
- Define durations in `animations.constants.ts`
- Use Framer Motion for complex animations
- Match Camber Health aesthetic (smooth, swift, polished)
- Stagger items for lists
- Use consistent easing

### Animation Constants:
```ts
export const ANIMATIONS = {
  FAST: 150,      // Quick feedback
  NORMAL: 300,    // Standard transitions
  SLOW: 500,      // Section transitions
} as const;

export const EASING = {
  EASE_OUT: [0, 0, 0.2, 1],
  EASE_IN_OUT: [0.4, 0, 0.2, 1],
} as const;
```

**RULE:** All animation values must be in constants. No hardcoded durations.

---

## Rule 9: Naming Conventions (Consistent)

```
Folders/Components:    PascalCase (Button, Hero, DashboardCard)
Functions/Hooks:       camelCase (formatDate, useApi)
Constants:             SCREAMING_SNAKE_CASE (API_TIMEOUT)
Files:                 Match folder/component name
```

**RULE:** Folder name = Component name
```
✅ /Button/Button.tsx
❌ /Button/index.tsx (confusing)
```

---

# 🔍 AUTO-AUDIT CHECKLIST (For Agent Review)

When reviewing code or features, check:

## Structure Issues
- [ ] `/app` contains only `layout.tsx`, `page.tsx`
- [ ] `/app` imports only from `modules`
- [ ] Modules have UI hierarchy matching Figma
- [ ] Components in `/components/` are used 2+ places
- [ ] All files have `index.ts` exports
- [ ] No deep import paths (`@/components/base/Button/Button`)

## Constants Issues
- [ ] No magic strings in components
- [ ] No hardcoded API endpoints
- [ ] No hardcoded animation durations
- [ ] No color codes as strings
- [ ] All errors in `errors.constants.ts`
- [ ] All constants exported from `constants/index.ts`

## TypeScript Issues
- [ ] No `any` types anywhere
- [ ] tsconfig.json has `strict: true`
- [ ] All props interfaces in `types/`
- [ ] Discriminated unions for actions
- [ ] Return types on functions

## Component Issues
- [ ] Base components < 150 lines
- [ ] Composite components < 200 lines
- [ ] Feature components < 250 lines
- [ ] Props documented with JSDoc
- [ ] No inline styles (use Tailwind)
- [ ] React.forwardRef for inputs/textareas

## State Management Issues
- [ ] Clear choice: Zustand OR Context (not mixed)
- [ ] Global vs local state clear
- [ ] No circular dependencies
- [ ] Store actions are pure

## Performance Issues
- [ ] Images use NextJS Image component
- [ ] Dynamic imports for large features
- [ ] Memoization where needed
- [ ] No unnecessary re-renders

## Git/Code Quality
- [ ] Commits are atomic and descriptive
- [ ] PR has clear description
- [ ] Feature branch naming: `feat/hero-section`
- [ ] No commented-out code
- [ ] No console.log in production code

---

# ⛔ VIOLATIONS & FIXES

## Violation: Magic Strings in Components

### ❌ BAD:
```ts
const response = await fetch('/api/dashboard')
const delay = setTimeout(() => { ... }, 300)
const color = 'rgb(0, 123, 255)'
```

### ✅ FIX:
```ts
import { API, UI, ANIMATIONS } from '@/constants'

const response = await fetch(API.ENDPOINTS.DASHBOARD)
const delay = setTimeout(() => { ... }, ANIMATIONS.NORMAL)
const color = UI.COLORS.PRIMARY
```

---

## Violation: UI in App Layer

### ❌ BAD:
```ts
// src/app/page.tsx
export default function Page() {
  const [data, setData] = useState()
  return (
    <div>
      <h1>Dashboard</h1>
      <button>Click</button>
    </div>
  )
}
```

### ✅ FIX:
```ts
// src/app/page.tsx
import { DashboardPage } from '@/modules/dashboard'

export default function Page() {
  return <DashboardPage />
}

// src/modules/dashboard/index.tsx
export const DashboardPage = () => {
  const [data, setData] = useState()
  return <DashboardLayout>{/* ... */}</DashboardLayout>
}
```

---

## Violation: Non-Reusable in `/components`

### ❌ BAD:
```ts
// src/components/features/HeroImage.tsx (only used in Hero)
const HeroImage = () => <img src="/hero.jpg" alt="Hero" />

// src/components/features/HeroContent.tsx (only used in Hero)
const HeroContent = () => <div>...</div>
```

### ✅ FIX:
```ts
// src/modules/home/Hero/HeroImage.tsx
const HeroImage = () => <img src="/hero.jpg" alt="Hero" />

// src/modules/home/Hero/HeroContent.tsx
const HeroContent = () => <div>...</div>

// src/components/features/DashboardCard.tsx (used in 3 places)
// ← This stays in components
```

---

## Violation: No Index Files

### ❌ BAD:
```ts
import { Button } from '@/components/base/Button'
import { Input } from '@/components/base/Input'
import { FormField } from '@/components/composites/FormField'
```

### ✅ FIX:
```ts
import { Button, Input } from '@/components/base'
import { FormField } from '@/components/composites'

// src/components/base/index.ts
export * from './Button'
export * from './Input'
```

---

## Violation: Using `any`

### ❌ BAD:
```ts
const handleClick = (event: any) => { ... }
const data: any = response.json()
```

### ✅ FIX:
```ts
const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => { ... }
const data: DashboardData = await response.json()
```

---

# 📋 PRE-SUBMISSION CHECKLIST

Before submitting code:

### Architecture
- [ ] App layer clean (only layout.tsx, page.tsx)
- [ ] Modules have proper hierarchy
- [ ] Components follow 3-tier structure
- [ ] All index.ts files present
- [ ] No circular dependencies

### Code Quality
- [ ] TypeScript strict mode enabled
- [ ] No `any` types
- [ ] All constants centralized
- [ ] Props documented with JSDoc
- [ ] Components under line limits

### Design Compliance
- [ ] Matches Figma prototype
- [ ] Responsive (mobile/tablet/desktop)
- [ ] Animations smooth (match Camber Health style)
- [ ] Colors from UI constants
- [ ] Spacing from UI constants

### Performance
- [ ] Images optimized (NextJS Image)
- [ ] Code splitting for large features
- [ ] Memoization used appropriately
- [ ] No console.log in production
- [ ] Bundle size acceptable

### Testing & Docs
- [ ] README explains architecture
- [ ] Critical paths have tests (optional)
- [ ] Git history clean
- [ ] Commits descriptive
- [ ] PR has clear description

---

# 🚀 DEPLOYMENT READINESS

Before deploying:

```bash
# 1. Type check
npx tsc --noEmit

# 2. Lint
npm run lint

# 3. Build
npm run build

# 4. Test
npm run test  # (if applicable)

# 5. Preview
npm run start

# 6. Deploy
vercel deploy --prod
```

---

# 📚 QUICK REFERENCE

| Concern | Location | Rule |
|---------|----------|------|
| Routes | `constants/app.constants.ts` | `as const` typed |
| API endpoints | `constants/api.constants.ts` | Centralized |
| Animation durations | `constants/animations.constants.ts` | No hardcoding |
| Spacing/colors | `constants/ui.constants.ts` | From Tailwind theme |
| Error messages | `constants/errors.constants.ts` | Consistent |
| Component props | `types/ui.types.ts` | Interfaces |
| API types | `types/api.types.ts` | Request/Response |
| Business models | `types/domain.types.ts` | User, Team, etc |
| Reusable UI | `components/base/` | Used 2+ places |
| Combinations | `components/composites/` | FormField, etc |
| Domain-specific | `components/features/` | DashboardCard |
| Section UI | `modules/[section]/` | Full composition |
| Entry points | `app/` | layout.tsx, page.tsx only |
| Utils/helpers | `lib/` | Pure functions |
| Data fetching | `hooks/useApi.ts` | Typed |
| Global state | `store/` | Zustand or Context |

---

# ⚡ Why These Rules Exist

1. **Constants centralization** → Single source of truth, easy updates
2. **Module hierarchy** → Code structure matches UI structure
3. **Component tiers** → Predictable composition and reuse
4. **TypeScript strict** → Catch bugs at compile time
5. **Index files** → Clean imports, no deep paths
6. **State management** → Clear separation of concerns
7. **Naming consistency** → Self-documenting code
8. **Git discipline** → Clean history, easy onboarding
9. **Performance built-in** → Fast by default, not patched later
10. **Animations centralized** → Smooth, consistent feel

---

# 🎓 This Is Production-Grade Code

When someone opens this codebase in 6 months:
- Structure is immediately obvious
- Adding features is straightforward
- Bugs are rare (TypeScript prevents them)
- Performance is good (optimized from day 1)
- New developers onboard quickly
- Deployment is confidence-inspiring

**That's the goal.**

---

## Questions?

This document is the single source of truth for DeJoule code quality. When in doubt, check here first.
