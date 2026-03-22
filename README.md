# Task Manager Application

A modern, responsive task management web application built with Angular. Features include adding tasks, deleting tasks, and marking tasks as completed.

## Features

✨ **Add Tasks** - Create new tasks with a simple input form  
✅ **Mark Complete** - Check off tasks as you complete them  
🗑️ **Delete Tasks** - Remove tasks you no longer need  
💾 **Persistent Storage** - Tasks are saved to browser localStorage  
📱 **Responsive Design** - Works on desktop and mobile devices  
⚡ **Fast & Lightweight** - Built with Angular for optimal performance  

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+
- Angular CLI 17+

### Installation

```bash
# Clone the repository
cd task-manager

# Install dependencies
npm install

# Start development server
npm start
```

Navigate to `http://localhost:4200/` in your browser. The app will automatically reload when you make changes to the source code.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── task-input/          # Input form for new tasks
│   │   └── task-list/           # List display of all tasks
│   ├── services/
│   │   └── task.service.ts      # Task data management
│   ├── app.component.*          # Root component
│   ├── app.module.ts            # App module configuration
│   └── app-routing.module.ts    # Routing configuration
├── assets/                       # Static assets
├── styles.css                    # Global styles
├── index.html                    # Main HTML file
└── main.ts                       # App bootstrap
```

## Available Scripts

| Command | Description |
|---------|------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run lint` | Run linter |

## Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Component Overview

### TaskInputComponent
Handles user input for creating new tasks. Features:
- Text input field
- Add button
- Enter key support
- Input validation

### TaskListComponent
Displays all tasks with actions. Features:
- Task list rendering
- Checkbox for completion status
- Delete button
- Empty state message

### TaskService
Central service for task management. Provides:
- Observable-based task state
- CRUD operations
- localStorage persistence
- RxJS reactive patterns

## Data Model

```typescript
interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}
```

## Styling

The application uses a clean, modern design with:
- CSS Grid and Flexbox for layouts
- Responsive mobile-first approach
- Green accent color (#4CAF50)
- Subtle shadows and transitions
- Accessible color contrasts

## State Management

Tasks are managed using Angular's reactive patterns:
- `BehaviorSubject` for current state
- RxJS Observables for data streams
- localStorage for persistence
- No external state management library needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

See [Component Guidelines](.github/instructions/components.instructions.md) and [Service Guidelines](.github/instructions/services.instructions.md) for development best practices.

## Testing

Run unit tests with:
```bash
ng test
```

Tests use Jasmine and Karma for:
- Component interactions
- Service methods
- Observable streams

## Future Enhancements

- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Recurring tasks
- [ ] Task priority levels
- [ ] Collaborative features
- [ ] Cloud synchronization
- [ ] Dark mode support
- [ ] Task notes and descriptions

## Contributing

1. Follow the [Component Guidelines](.github/instructions/components.instructions.md)
2. Follow the [Service Guidelines](.github/instructions/services.instructions.md)
3. Run tests before committing
4. Keep commits focused on single features

## License

This project is open source.

## Author

Created with Angular, built with ❤️

---

For custom development agents and advanced workflows, see [AGENTS.md](AGENTS.md) and [.github/copilot-instructions.md](.github/copilot-instructions.md).
