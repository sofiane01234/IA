---
description: "Use when: developing or enhancing Angular services"
applyTo: "src/app/services/**/*.ts"
---

# Service Development Guidelines

## TaskService Architecture

The `TaskService` manages all task-related data and operations using RxJS Observables:

```typescript
@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks$ = new BehaviorSubject<Task[]>([]);

  getTasks(): Observable<Task[]> {
    return this.tasks$.asObservable();
  }

  addTask(title: string): void { /* ... */ }
  deleteTask(id: number): void { /* ... */ }
  toggleTaskCompletion(id: number): void { /* ... */ }
}
```

## Key Patterns

### 1. Observable Subjects
- Use `BehaviorSubject` for data that always has a current value
- Use `Subject` for event streams
- Always expose as `Observable` via getter method
- Never expose the subject directly

### 2. CRUD Operations
```typescript
// CREATE
addTask(title: string): void {
  const newTask: Task = { id, title, completed: false, createdAt };
  const current = this.tasks$.value;
  this.tasks$.next([...current, newTask]);
  this.saveTasks();
}

// READ
getTasks(): Observable<Task[]> {
  return this.tasks$.asObservable();
}

// UPDATE
toggleTaskCompletion(id: number): void {
  const updated = this.tasks$.value.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  this.tasks$.next(updated);
  this.saveTasks();
}

// DELETE
deleteTask(id: number): void {
  const filtered = this.tasks$.value.filter(t => t.id !== id);
  this.tasks$.next(filtered);
  this.saveTasks();
}
```

### 3. Persistence with localStorage
```typescript
private saveTasks(): void {
  localStorage.setItem('tasks', JSON.stringify(this.tasks$.value));
}

private loadTasks(): void {
  const saved = localStorage.getItem('tasks');
  if (saved) this.tasks$.next(JSON.parse(saved));
}
```

### 4. Error Handling
```typescript
getTasks(): Observable<Task[]> {
  return this.tasks$.asObservable().pipe(
    catchError(error => {
      console.error('Error loading tasks', error);
      return of([]);
    })
  );
}
```

## Interface Definitions

Always define clear interfaces for data structures:

```typescript
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface TaskFilter {
  status?: 'all' | 'completed' | 'pending';
  searchTerm?: string;
}
```

## Dependency Injection

```typescript
@Injectable({
  providedIn: 'root'  // Singleton - one instance for entire app
})
export class TaskService { }
```

## Common Enhancements

### Add Filtering
```typescript
getTasks(filter?: TaskFilter): Observable<Task[]> {
  return this.tasks$.pipe(
    map(tasks => filterTasks(tasks, filter))
  );
}
```

### Add Sorting
```typescript
sortTasks(by: 'date' | 'title'): void {
  const sorted = [...this.tasks$.value].sort(...);
  this.tasks$.next(sorted);
}
```

### Add Search
```typescript
searchTasks(query: string): Observable<Task[]> {
  return this.tasks$.pipe(
    map(tasks => tasks.filter(t =>
      t.title.toLowerCase().includes(query.toLowerCase())
    ))
  );
}
```

## Testing Services

```typescript
describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should add a task', (done) => {
    service.addTask('Test Task');
    service.getTasks().subscribe(tasks => {
      expect(tasks.length).toBe(1);
      done();
    });
  });
});
```

---

**Links**: [Angular Services Docs](https://angular.io/guide/creating-injectable-service), [RxJS Docs](https://rxjs.dev/)
