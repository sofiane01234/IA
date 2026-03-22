---
description: "Use when: generating a new Angular component for the task manager"
---

# Component Generator

## Your Task

Generate a new Angular component following the project's structure and conventions.

## Requirements

1. **Create Component Files**
   - TypeScript class with `@Component` decorator
   - HTML template with proper Angular directives
   - CSS stylesheet with BEM naming

2. **Follow Project Conventions**
   - Component selector: `app-{component-name}`
   - File naming: kebab-case
   - Service injection via constructor
   - Implement `OnInit` interface

3. **Update app.module.ts**
   - Add component to declarations array
   - Import any new modules if needed

4. **Styling Consistency**
   - Use colors: primary (#4CAF50), danger (#f44336), text (#333)
   - Use CSS custom properties where appropriate
   - Include hover states and transitions

## Component Checklist

- [ ] TypeScript file created with proper decorators
- [ ] HTML template created with correct syntax
- [ ] CSS stylesheet created with consistent styling
- [ ] Component added to `app.module.ts` declarations
- [ ] Service injection configured (if needed)
- [ ] No unused imports

## Example

For a new `task-filter` component:

```
src/app/components/task-filter/
├── task-filter.component.ts
├── task-filter.component.html
└── task-filter.component.css
```
