import React, { useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Task, TaskFormData } from '../types/Task';
import { TaskStatus } from '../types/Task';
import { TaskActionType, type TaskContextType } from './TaskTypes';
import { initialState, taskReducer } from './TaskReducer';
import { TaskContext } from './TaskContextHelpers';

// Provider component interface
interface TaskProviderProps {
  children: ReactNode;
}

// Safe JSON parsing with proper typing
const parseTasksFromStorage = (savedTasks: string): Task[] => {
  const parsed = JSON.parse(savedTasks) as Task[];
  return parsed.map((task) => ({
    ...task,
    createdAt: new Date(task.createdAt),
    updatedAt: new Date(task.updatedAt),
    dueDate: task.dueDate ? new Date(task.dueDate) : undefined
  }));
};

// Provider component
export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const loadTasks = () => {
      try {
        dispatch({ type: TaskActionType.SET_LOADING, payload: true });
        
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
          const parsedTasks = parseTasksFromStorage(savedTasks);
          dispatch({ type: TaskActionType.LOAD_TASKS, payload: parsedTasks });
        } else {
          dispatch({ type: TaskActionType.LOAD_TASKS, payload: [] });
        }
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        dispatch({ 
          type: TaskActionType.SET_ERROR, 
          payload: 'Failed to load tasks from storage' 
        });
      }
    };

    loadTasks();
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    if (state.tasks.length > 0 || localStorage.getItem('tasks')) {
      try {
        localStorage.setItem('tasks', JSON.stringify(state.tasks));
      } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
        dispatch({ 
          type: TaskActionType.SET_ERROR, 
          payload: 'Failed to save tasks to storage' 
        });
      }
    }
  }, [state.tasks]);

  // Action creators (helper functions)
  const addTask = (taskData: TaskFormData) => {
    dispatch({ type: TaskActionType.ADD_TASK, payload: taskData });
  };

  const updateTask = (id: string, taskData: TaskFormData) => {
    dispatch({ type: TaskActionType.UPDATE_TASK, payload: { id, data: taskData } });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: TaskActionType.DELETE_TASK, payload: id });
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    dispatch({ type: TaskActionType.UPDATE_TASK_STATUS, payload: { id, status } });
  };

  const clearAllTasks = () => {
    if (window.confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
      dispatch({ type: TaskActionType.CLEAR_ALL_TASKS });
    }
  };

  const importTasks = (tasks: Task[]) => {
    dispatch({ type: TaskActionType.IMPORT_TASKS, payload: tasks });
  };

  const exportTasks = () => {
    const dataStr = JSON.stringify(state.tasks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `tasks-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // Selector functions
  const getTaskById = (id: string): Task | undefined => {
    return state.tasks.find(task => task.id === id);
  };

  const getTasksByStatus = (status: TaskStatus): Task[] => {
    return state.tasks.filter(task => task.status === status);
  };

  const getTasksByPriority = (priority: string): Task[] => {
    return state.tasks.filter(task => task.priority === priority);
  };

  const getOverdueTasks = (): Task[] => {
    return state.tasks.filter(task => 
      task.dueDate && 
      new Date(task.dueDate) < new Date() && 
      task.status !== TaskStatus.COMPLETED
    );
  };

  const getRecentTasks = (limit: number = 5): Task[] => {
    return [...state.tasks]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit);
  };

  const getUpcomingTasks = (limit: number = 5): Task[] => {
    return state.tasks
      .filter(task => task.dueDate && task.status !== TaskStatus.COMPLETED)
      .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
      .slice(0, limit);
  };

  const contextValue: TaskContextType = {
    state,
    dispatch,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    clearAllTasks,
    importTasks,
    exportTasks,
    getTaskById,
    getTasksByStatus,
    getTasksByPriority,
    getOverdueTasks,
    getRecentTasks,
    getUpcomingTasks
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};