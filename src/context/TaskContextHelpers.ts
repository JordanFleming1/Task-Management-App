import { createContext, useContext } from 'react';
import type { TaskContextType } from './TaskTypes';

// Create the context
export const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Custom hook to use the task context
export const useTaskContext = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};