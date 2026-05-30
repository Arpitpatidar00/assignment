# Using the Config Agent: Practical Workflow

This explains how to actually use `DEJOULE_PROJECT_CONFIG_AGENT.md` in your development process.

---

## 📋 For You (As Developer)

### Before Starting a Feature

1. **Read the relevant section**
   ```
   Building Hero section?
   → Check "Modules Layer" rule
   → Check "Animations" rule
   → Check folder structure example
   ```

2. **Reference the Quick Reference table**
   ```
   Where do animation durations go?
   → constants/animations.constants.ts
   ```

3. **Keep the file open** while coding for quick reference

---

### While Writing Code

**Question: Where should this file go?**
→ Check "Folder Structure" or "Quick Reference"

**Question: How should this be named?**
→ Check "Naming Conventions"

**Question: Is this the right pattern?**
→ Check "Architecture Rules"

**Question: Did I hardcode something?**
→ Check "Constants Management" rule

---

### Before Submitting Code

Use the **"Pre-Submission Checklist"**:

```
Architecture
- [ ] App layer clean (only layout.tsx, page.tsx)
- [ ] Modules have proper hierarchy
- [ ] Components follow 3-tier structure
- [ ] All index.ts files present
- [ ] No circular dependencies

Code Quality
- [ ] TypeScript strict mode enabled
- [ ] No `any` types
- [ ] All constants centralized
... (and 10+ more)
```

Go through EVERY checkbox before pushing.

---

### When You Have Questions

**"Should this be a component or a module?"**
→ Check "Components Layer - 3-Tier Hierarchy"
→ Rule: If used 2+ places → component. Otherwise → module.

**"Where do error messages go?"**
→ Check "Quick Reference" table
→ Answer: `constants/errors.constants.ts`

**"What structure should this folder have?"**
→ Check "Folder Structure"
→ See the exact layout with index files

**"Is this following the pattern?"**
→ Check "Violations & Fixes"
→ See examples of what's wrong and right

---

## 🤖 For the Agent (Code Assistant)

### When User Asks You to Write Code

**Checklist:**
```
1. Check relevant "Architecture Rules"
2. Verify folder structure from diagram
3. Create index.ts files
4. Centralize any constants
5. Add JSDoc for props
6. Ensure TypeScript strict
7. Follow 3-tier component hierarchy
```

---

### When User Asks You to Review Code

**Use the Auto-Audit Checklist:**

```
❌ Structure Issues
  - [ ] /app contains only layout.tsx, page.tsx
  - [ ] /app imports only from modules
  - [ ] Modules have UI hierarchy matching Figma
  ... (7 more checks)

❌ Constants Issues
  - [ ] No magic strings in components
  - [ ] No hardcoded API endpoints
  ... (4 more checks)

❌ TypeScript Issues
  ... (5 checks)

... (all other categories)
```

**How to use it:**
1. Go through each section
2. Mark violations found
3. Reference "Violations & Fixes" to suggest corrections
4. Point to relevant RULE sections

---

### When You Find a Violation

**Example:**
```ts
// Component has magic string
const endpoint = '/api/dashboard'
```

**Response:**
```
VIOLATION: Magic String in Component

Rule: Constants Management - Zero Magic Values
Location: "Constants Management - Zero Magic Values" section

❌ BAD:
const endpoint = '/api/dashboard'

✅ FIX:
import { API } from '@/constants'
const endpoint = API.ENDPOINTS.DASHBOARD

This ensures: Single source of truth, easy updates, consistency
```

---

### When User Doesn't Know Where Something Goes

**Example:** "Where should error handling go?"

**Response:**
1. Check Quick Reference table:
   ```
   Error messages | constants/errors.constants.ts | Consistent
   ```

2. Explain:
   ```
   Error messages should go in constants/errors.constants.ts
   This centralizes all user-facing messages and ensures consistency.
   ```

3. Show example:
   ```ts
   // constants/errors.constants.ts
   export const ERROR_MESSAGES = {
     NETWORK: 'Failed to connect. Please check...',
     TIMEOUT: 'Request timed out. Please try...',
   } as const;
   ```

---

## 🔄 Review Workflow

### Code Review Process

1. **Developer submits code/PR**

2. **Agent reviews using Auto-Audit Checklist**
   - Structure Issues ✓
   - Constants Issues ✓
   - TypeScript Issues ✓
   - Component Issues ✓
   - State Management Issues ✓
   - Performance Issues ✓
   - Git/Code Quality ✓

3. **For each violation found:**
   - Cite the RULE section
   - Show the ❌ BAD / ✅ FIX example
   - Explain why it matters

4. **Developer fixes based on feedback**

5. **Re-review using checklist**

6. **Merge when all items pass**

---

### Example Code Review

**Developer submits:**
```ts
// src/app/page.tsx
export default function Page() {
  const [data, setData] = useState()
  const isDarkMode = localStorage.getItem('darkMode') === 'true'
  
  return (
    <div>
      <h1 style={{ color: 'rgb(0, 123, 255)' }}>Dashboard</h1>
      {data?.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  )
}
```

**Agent Review:**

✗ **VIOLATION #1: UI in App Layer**
```
Rule: App Layer - Entry Only
Location: App Layer (`/app`) - Entry Only

❌ BAD: UI and logic in app/page.tsx
✅ FIX: Move to modules/dashboard/index.tsx

Reasoning: App layer should only be entry points.
All UI composition goes in modules.
```

✗ **VIOLATION #2: Magic Strings in Component**
```
Rule: Constants Management - Zero Magic Values
Location: Constants Management - Zero Magic Values

❌ BAD: 
const isDarkMode = localStorage.getItem('darkMode') === 'true'
const color = 'rgb(0, 123, 255)'

✅ FIX:
import { UI } from '@/constants'

Reasoning: All magic values should be centralized.
```

✗ **VIOLATION #3: Inline Styles**
```
Rule: Tailwind CSS Only
Location: App Layer - Entry Only

❌ BAD: style={{ color: 'rgb(0, 123, 255)' }}
✅ FIX: className="text-blue-500"

Reasoning: Use Tailwind classes, not inline styles.
```

---

## 📊 Integration Points

### In Your Development Workflow

1. **Feature Planning**
   → Reference "Folder Structure" to plan where files go

2. **While Coding**
   → Keep Quick Reference table visible
   → Reference sections as needed

3. **Local Testing**
   → Run "Deployment Readiness" commands

4. **Before Push**
   → Complete "Pre-Submission Checklist"

5. **Code Review**
   → Use "Auto-Audit Checklist"
   → Reference "Violations & Fixes"

6. **Merge to Main**
   → All checklist items pass

---

## 🎯 Common Scenarios

### Scenario 1: "I'm building the Hero section"

```
1. Read: "Modules Layer" section
2. Create: src/modules/home/Hero/
3. Check: Folder structure matches diagram
4. Add: Hero/index.tsx, HeroContent.tsx, HeroCTA.tsx, HeroImage.tsx
5. Create: Hero/index.ts that exports all
6. Make sure: All constants in constants/animations.constants.ts
7. Test: Animations match Camber Health aesthetic
8. Review: Pre-Submission Checklist before push
```

---

### Scenario 2: "Is this a component or a module?"

```
Ask yourself: Will this be used in multiple features?

If YES → src/components/[tier]/ComponentName.tsx
If NO → src/modules/[feature]/ComponentName.tsx

Check: "Components Layer - 3-Tier Hierarchy"
for which tier (base/composites/features)
```

---

### Scenario 3: "Where do I put this constant?"

```
Check: Quick Reference table

Different types go to different places:
- Color/spacing → ui.constants.ts
- API endpoint → api.constants.ts
- Animation duration → animations.constants.ts
- Error message → errors.constants.ts
- Route → app.constants.ts
```

---

### Scenario 4: "Code review found violations"

```
1. Read the VIOLATION section agent mentioned
2. Check the ❌ BAD example (that's what you did)
3. Look at ✅ FIX example (that's what to do)
4. Apply the fix
5. Re-submit
6. Agent re-checks with Auto-Audit Checklist
7. Merge when all ✓
```

---

## ⚡ Quick Wins

### Make Your Code Immediately Better

**#1: Centralize Magic Strings**
```ts
// Find all:
'api/endpoint', 'rgb(...)', setTimeout(..., 300), etc.

// Move to constants/
export const API = { ... } as const
export const UI = { ... } as const
export const ANIMATIONS = { ... } as const
```

**#2: Check File Locations**
```
Question: Is this in the right folder?
Answer: Check Quick Reference table
```

**#3: Add Index Files**
```
Every folder with exports needs:
  index.ts that exports everything
  
This prevents deep imports:
  ❌ from '@/components/base/Button/Button'
  ✅ from '@/components/base'
```

**#4: TypeScript Strict**
```
tsconfig.json must have strict: true
This catches bugs automatically
```

**#5: Pre-Submission Checklist**
```
Before push: Run through entire Pre-Submission Checklist
Takes 10 minutes, saves hours of review iterations
```

---

## 📝 Final Tips

1. **Print the Quick Reference table** - Keep it visible
2. **Bookmark the Violations & Fixes section** - For quick reference
3. **Use Pre-Submission Checklist as your definition of done**
4. **When in doubt, search the document for your question**
5. **Share violations as learning opportunities, not criticism**

---

## Success Criteria

You're following this correctly when:

✅ No hardcoded values anywhere  
✅ Every folder has an index.ts  
✅ File locations are obvious  
✅ No `any` types  
✅ App layer is clean  
✅ Components have clear purposes  
✅ Animations are smooth  
✅ Code reviews focus on logic, not style  
✅ New features follow existing patterns  
✅ Onboarding new devs is fast  

---

**This document is your north star.**

When you're unsure, it has the answer.  
When someone questions code quality, point to this.  
When you need to fix something, it shows you how.

Use it. Reference it. Live it.

That's how you build production-grade code.
