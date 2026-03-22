<!-- Workspace-specific Copilot instructions for the Task Manager application -->

# Task Manager Application - Workspace Instructions

This workspace contains an Angular-based task manager application with full CRUD functionality.

## Project Overview

**Framework**: Angular  
**Language**: TypeScript  
**Build Tool**: Angular CLI  
**Package Manager**: npm

## Quick Start

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200/` in your browser.

## Key Directories

- `src/app/components/` - Task manager components (task-list, task-input, etc.)
- `src/app/services/` - Application services (TaskService)
- `src/assets/` - Static assets
- `src/styles/` - Global styles

## Building for Production

```bash
ng build --configuration production
```

## Development Guidelines

### Code Style
- Use TypeScript strictly
- Follow Angular style guide
- Use reactive forms for form handling
- Keep components focused on single responsibility

### Task Manager Features
- **Add Task**: Create new tasks via TaskInputComponent
- **Delete Task**: Remove tasks from the list
- **Mark Complete**: Toggle task completion status
- **Task List**: Display all tasks with filtering options

### Component Architecture
- Use services for state management
- Separate concerns: components for UI, services for logic
- Implement proper error handling

## Testing

Run unit tests with `ng test`.

## Common Commands

| Command | Purpose |
|---------|---------|
| `ng serve` | Start dev server |
| `ng build` | Build for production |
| `ng test` | Run unit tests |
| `ng lint` | Check code quality |
| `ng generate component` | Create new component |

---

See [Agent Definitions](../../AGENTS.md) for custom agent configurations.
