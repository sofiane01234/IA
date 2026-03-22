---
description: "Use when: developing Angular components for the task manager"
applyTo: "src/app/components/**/*.ts"
---

# Component Development Guidelines

## Structure

All components in this project follow this structure:

```
src/app/components/
├── component-name/
│   ├── component-name.component.ts
│   ├── component-name.component.html
│   └── component-name.component.css
```

## Best Practices

### 1. Component Boilerplate
```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-component-name',
  templateUrl: './component-name.component.html',
  styleUrls: ['./component-name.component.css']
})
export class ComponentNameComponent implements OnInit {
  constructor() { }
  ngOnInit(): void { }
}
```

### 2. Input/Output Binding
- Use `@Input()` for parent→child communication
- Use `@Output()` with `EventEmitter` for child→parent communication
- Avoid two-way binding with complex objects

### 3. Service Injection
```typescript
constructor(private taskService: TaskService) { }
```

### 4. Change Detection
- Default strategy: `ChangeDetectionStrategy.Default`
- Use `OnPush` for performance-critical components with immutable data
- Unsubscribe from Observables in `ngOnDestroy`

### 5. Template Patterns

**Safe navigation operator**:
```html
{{ task?.title }}
```

**Angular directives**:
```html
<div *ngIf="tasks.length > 0">
  <ul>
    <li *ngFor="let task of tasks" [key]="task.id">
      {{ task.title }}
    </li>
  </ul>
</div>
```

**Event binding**:
```html
<button (click)="deleteTask(task.id)">Delete</button>
<input (keypress)="onKeyPress($event)" />
```

## Common Tasks

### Adding a New Component
1. Create folder: `src/app/components/new-component/`
2. Create TypeScript file with component class
3. Create HTML template
4. Create CSS stylesheet
5. Add to `declarations[]` in `app.module.ts`

### Using the TaskService
```typescript
constructor(private taskService: TaskService) {}

ngOnInit() {
  this.tasks$ = this.taskService.getTasks();
}

deleteTask(id: number) {
  this.taskService.deleteTask(id);
}
```

### Displaying Lists
Use `async` pipe with Observables:
```html
<div *ngFor="let task of (tasks$ | async)">
  {{ task.title }}
</div>
```

## Styling Guidelines

- Use BEM naming: `.component-name__element--modifier`
- Keep styles scoped to component CSS files
- Use CSS variables for consistency: `--primary-color: #4CAF50`
- Mobile-first responsive design
- Maximum component width: 600px (contained in parent)

## Testing
- Create `.spec.ts` file for each component
- Test user interactions (click, input)
- Mock services using jasmine
- Test Observable subscriptions

---

**Links**: [Angular Component Docs](https://angular.io/guide/component-overview)
