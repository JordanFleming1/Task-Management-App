# Context API Implementation Guide

## Overview

This project now implements React's Context API with TypeScript for centralized state management. The Context API provides a powerful way to share data between components without prop drilling.

## Architecture

### 📁 File Structure
```
src/context/
├── index.ts              # Main export file
├── TaskTypes.ts          # Type definitions and action constants
├── TaskReducer.ts        # Reducer logic and utilities
├── TaskContext.tsx       # Provider component
└── TaskContextHelpers.ts # Context and hook utilities
```

### 🏗️ Components Overview

#### 1. **TaskTypes.ts**
- Defines all TypeScript interfaces and types
- Contains action constants using `const assertion` for type safety
- Exports `TaskState`, `TaskAction`, and `TaskContextType` interfaces

#### 2. **TaskReducer.ts**
- Contains the main `taskReducer` function using `useReducer` pattern
- Handles all state mutations (add, update, delete, etc.)
- Includes utility functions for statistics calculation and ID generation
- Automatically calculates task statistics on every state change

#### 3. **TaskContext.tsx**
- Contains the `TaskProvider` component that wraps the application
- Handles localStorage persistence automatically
- Provides action creators (helper functions) for easier component usage
- Includes selector functions for retrieving specific data

#### 4. **TaskContextHelpers.ts**
- Contains the context creation and custom hook
- Separated to avoid Fast Refresh warnings in development
- Exports `useTaskContext` hook with proper error handling

## 🚀 Usage Examples

### Basic Usage in Components

```tsx
import React from 'react';
import { useTaskContext } from '../context';

const TaskComponent: React.FC = () => {
  const { state, addTask, updateTask, deleteTask } = useTaskContext();
  
  // Access current state
  const { tasks, loading, error, statistics } = state;
  
  // Perform actions
  const handleAddTask = () => {
    addTask({
      title: 'New Task',
      description: 'Task description',
      priority: 'medium'
    });
  };
  
  return (
    <div>
      <h3>Total Tasks: {statistics.total}</h3>
      <button onClick={handleAddTask}>Add Task</button>
      {/* Render tasks */}
    </div>
  );
};
```

### Advanced Usage with Selectors

```tsx
import React from 'react';
import { useTaskContext } from '../context';

const AdvancedTaskComponent: React.FC = () => {
  const { 
    state, 
    getTasksByStatus, 
    getTasksByPriority, 
    getOverdueTasks,
    getRecentTasks,
    getUpcomingTasks 
  } = useTaskContext();
  
  // Get specific data using selectors
  const completedTasks = getTasksByStatus('completed');
  const highPriorityTasks = getTasksByPriority('high');
  const overdueTasks = getOverdueTasks();
  const recentTasks = getRecentTasks(5);
  const upcomingTasks = getUpcomingTasks(3);
  
  return (
    <div>
      <p>Completed: {completedTasks.length}</p>
      <p>High Priority: {highPriorityTasks.length}</p>
      <p>Overdue: {overdueTasks.length}</p>
    </div>
  );
};
```

## 📊 Available Actions

### Core CRUD Operations
- `addTask(taskData)` - Add a new task
- `updateTask(id, taskData)` - Update existing task
- `deleteTask(id)` - Delete a task
- `updateTaskStatus(id, status)` - Update task status only

### Bulk Operations
- `clearAllTasks()` - Delete all tasks (with confirmation)
- `importTasks(tasks)` - Import tasks from array
- `exportTasks()` - Export tasks as JSON file

### Selector Functions
- `getTaskById(id)` - Get specific task by ID
- `getTasksByStatus(status)` - Filter tasks by status
- `getTasksByPriority(priority)` - Filter tasks by priority
- `getOverdueTasks()` - Get overdue tasks
- `getRecentTasks(limit)` - Get recently updated tasks
- `getUpcomingTasks(limit)` - Get tasks with upcoming due dates

## 📈 State Structure

```typescript
interface TaskState {
  tasks: Task[];           // Array of all tasks
  loading: boolean;        // Loading state
  error: string | null;    // Error message
  statistics: {            // Auto-calculated statistics
    total: number;
    completed: number;
    pending: number;
    overdue: number;
    highPriority: number;
    completionRate: number; // Percentage
  };
}
```

## 🔄 Action Types

```typescript
const TaskActionType = {
  LOAD_TASKS: 'LOAD_TASKS',
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  UPDATE_TASK_STATUS: 'UPDATE_TASK_STATUS',
  CLEAR_ALL_TASKS: 'CLEAR_ALL_TASKS',
  IMPORT_TASKS: 'IMPORT_TASKS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR'
} as const;
```

## 💾 Persistence

The Context API automatically handles localStorage persistence:

- **Loading**: Tasks are loaded from localStorage on app startup
- **Saving**: Tasks are automatically saved to localStorage on every change
- **Error Handling**: Graceful error handling for localStorage operations
- **Data Format**: JSON format with proper date serialization/deserialization

## 🎯 Benefits of This Implementation

### 1. **Centralized State Management**
- Single source of truth for all task data
- Consistent state across all components
- Easy to debug and maintain

### 2. **Type Safety**
- Full TypeScript support with strict typing
- IntelliSense support for all actions and state
- Compile-time error checking

### 3. **Performance Optimized**
- Efficient re-renders only when necessary
- Memoized selector functions
- Minimal prop drilling

### 4. **Developer Experience**
- Clear separation of concerns
- Intuitive API design
- Comprehensive error handling
- Fast Refresh friendly

### 5. **Automatic Features**
- Statistics calculation
- localStorage persistence
- Date handling
- ID generation
- Error boundaries

## 🔧 Integration Steps

### 1. Wrap Your App
```tsx
// App.tsx
import { TaskProvider } from './context';

function App() {
  return (
    <TaskProvider>
      {/* Your app components */}
    </TaskProvider>
  );
}
```

### 2. Use in Components
```tsx
// Any component
import { useTaskContext } from './context';

const MyComponent: React.FC = () => {
  const { state, addTask, deleteTask } = useTaskContext();
  // Component logic
};
```

## 🎨 Example Components

The implementation includes two example components demonstrating Context API usage:

### 1. **TaskStatisticsCard**
- Displays comprehensive task statistics
- Shows completion rate with progress bar
- Lists recent, upcoming, and overdue tasks
- Includes export and clear actions

### 2. **QuickTaskForm**
- Simple form for quick task creation
- Demonstrates form handling with Context
- Shows success/error states
- Optimistic UI updates

## 🚀 Next Steps

1. **Add More Features**: Extend the Context with additional functionality
2. **Optimize Performance**: Add React.memo and useMemo where needed
3. **Add Testing**: Write unit tests for reducer and components
4. **Enhanced Error Handling**: Add more sophisticated error boundaries
5. **Add Middleware**: Consider adding logging or analytics middleware

## 📝 Best Practices

1. **Use Selectors**: Always use selector functions instead of accessing state directly
2. **Error Handling**: Always handle errors in your components
3. **Loading States**: Show loading indicators during async operations
4. **Optimistic Updates**: Update UI immediately, handle errors gracefully
5. **Type Safety**: Always use TypeScript interfaces for data structures

This Context API implementation provides a robust foundation for state management that can scale with your application's needs while maintaining excellent developer experience and performance.