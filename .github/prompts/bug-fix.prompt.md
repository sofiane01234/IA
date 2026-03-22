---
description: "Use when: debugging or fixing issues in the task manager"
---

# Bug Fix Protocol

## Diagnosis Steps

1. **Identify the Problem**
   - Describe the unexpected behavior
   - When does it occur?
   - Which component/service is affected?

2. **Check Common Issues**
   - Change detection not triggered?
   - Service not injected properly?
   - Observable subscription missing?
   - Data mutation without using next()?
   - Missing imports or declarations?

3. **Review Recent Changes**
   - What was changed before the bug appeared?
   - Did tests pass?
   - Are there console errors?

## Verification Steps

1. **Create Test Case**
   - Write a test that reproduces the bug
   - Verify the test fails
   - Fix the bug
   - Verify the test passes

2. **Check Related Functionality**
   - Are other features affected?
   - Does localStorage still work?
   - Do service observers still emit?

3. **Validate Browser Console**
   - Check for JavaScript errors
   - Check for Angular warnings
   - Verify network requests (if any)

## Fix Checklist

- [ ] Root cause identified
- [ ] Minimal fix applied
- [ ] No side effects introduced
- [ ] Tests pass
- [ ] Visual verification complete
- [ ] Code follows project guidelines

## Common Bug Patterns

**Observable not updating UI:**
- Ensure component subscribes to Observable
- Check that service calls `next()` properly
- Verify change detection strategy

**Data not persisting:**
- Check localStorage key names
- Verify JSON serialization
- Check for localStorage quota errors

**Component not rendering:**
- Check module declarations
- Verify selector in template
- Check for binding syntax errors
