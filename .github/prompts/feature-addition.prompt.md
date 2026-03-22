---
description: "Use when: adding new features to the task manager"
---

# Feature Addition Workflow

## Planning Phase

1. **Define Requirements**
   - What is the feature?
   - Which components need updating?
   - Does the service need new methods?
   - What UI changes are needed?

2. **Update Data Model**
   - Add necessary properties to Task interface
   - Update TaskService if needed
   - Consider backward compatibility

3. **Plan Component Changes**
   - Which components will change?
   - What new components are needed?
   - What new inputs/outputs?

## Implementation Phase

1. **Update Services First**
   - Add methods to TaskService
   - Update Observable streams
   - Add data persistence logic

2. **Update Components**
   - Inject updated service
   - Add template elements
   - Wire up event handlers
   - Add CSS styling

3. **Update App Module**
   - Declare new components
   - Import required modules (Forms, etc)

4. **Test Thoroughly**
   - Write unit tests
   - Manual UI testing
   - Test persistence
   - Check responsive design

## Documentation Phase

1. **Update README.md**
   - Add feature to features list
   - Update component overview if needed

2. **Update Guidelines**
   - Update component/service guidelines if needed
   - Document new patterns used

## Feature Checklist

- [ ] Service methods implemented
- [ ] Components created/updated
- [ ] Templates updated
- [ ] Styling added
- [ ] app.module.ts updated
- [ ] Tests written and passing
- [ ] README.md updated
- [ ] Code follows guidelines
- [ ] No console errors/warnings
- [ ] Responsive design verified

## Common Additions

- **Filtering**: Add filter parameter to getTasks()
- **Sorting**: Add sort method to service
- **Search**: Add search logic to service
- **Categories**: Add category field to Task interface
- **Due Dates**: Add dueDate to Task and UI

---

Always follow the project's [Component Guidelines](.github/instructions/components.instructions.md) and [Service Guidelines](.github/instructions/services.instructions.md).
