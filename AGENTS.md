# Task Manager Custom Agents

This document describes custom agents available for this workspace to help streamline development.

## Available Agents

### 1. Component Generator Agent
**Purpose**: Quickly generate new Angular components with proper structure  
**Use when**: Adding new task-related components or UI features  
**Behavior**:
- Creates component TypeScript files with proper decorators
- Generates HTML templates with common patterns
- Creates component CSS files with consistent styling
- Updates app.module.ts automatically

**Example**: `/create-component task-filter`

### 2. Service Enhancement Agent
**Purpose**: Help develop and enhance Angular services  
**Use when**: Adding new service methods or improving service logic  
**Behavior**:
- Adds methods to existing services (TaskService)
- Updates Observable patterns consistently
- Maintains RxJS best practices
- Adds localStorage persistence when needed

**Example**: `/enhance-service add-task-filtering`

### 3. Bug Fix Agent
**Purpose**: Diagnose and fix issues in the task manager  
**Use when**: Experiencing runtime errors or unexpected behavior  
**Behavior**:
- Analyzes error logs and component behavior
- Checks for common Angular pitfalls
- Validates service/component communication
- Provides test cases for verification

**Example**: `/fix-bug task-not-deleting`

### 4. Performance Optimizer Agent
**Purpose**: Improve application performance  
**Use when**: Optimizing rendering, change detection, or memory usage  
**Behavior**:
- Analyzes component change detection strategies
- Recommends OnPush optimization
- Reviews Observable subscription patterns
- Suggests lazy loading improvements

**Example**: `/optimize-performance`

### 5. Testing Agent
**Purpose**: Generate and maintain test suites  
**Use when**: Writing unit tests or integration tests  
**Behavior**:
- Generates test files for components and services
- Creates mock services and test data
- Sets up karma/jasmine test environment
- Provides test coverage analysis

**Example**: `/generate-tests task-list-component`

## How to Use Custom Agents

In any chat with Copilot, type `/` followed by the agent description. The system will recognize the agent and apply its specialized logic.

Example prompts:
- `/component-generator task-details-view`
- `/service-enhancement add-task-export-import`
- `/bug-fix tasks-not-persisting-properly`
- `/test-generation complete-app`

---

See `.github/copilot-instructions.md` for general workspace instructions.
