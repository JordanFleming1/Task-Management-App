import type { Task } from '../types/Task';
import { TaskStatus } from '../types/Task';
import { TaskActionType, type TaskAction, type TaskState } from './TaskTypes';

// Utility function to calculate statistics
const calculateStatistics = (tasks: Task[]) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.status === TaskStatus.COMPLETED).length;
  const pending = tasks.filter(task => task.status !== TaskStatus.COMPLETED).length;
  const overdue = tasks.filter(task => 
    task.dueDate && 
    new Date(task.dueDate) < new Date() && 
    task.status !== TaskStatus.COMPLETED
  ).length;
  const highPriority = tasks.filter(task => task.priority === 'high').length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    pending,
    overdue,
    highPriority,
    completionRate
  };
};

// Utility function to generate unique ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Initial state
export const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  statistics: {
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
    highPriority: 0,
    completionRate: 0
  }
};

// Reducer function
export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case TaskActionType.LOAD_TASKS: {
      const tasks = action.payload;
      return {
        ...state,
        tasks,
        statistics: calculateStatistics(tasks),
        loading: false,
        error: null
      };
    }

    case TaskActionType.ADD_TASK: {
      const newTask: Task = {
        id: generateId(),
        title: action.payload.title,
        description: action.payload.description,
        status: TaskStatus.TODO,
        priority: action.payload.priority,
        createdAt: new Date(),
        updatedAt: new Date(),
        dueDate: action.payload.dueDate ? new Date(action.payload.dueDate) : undefined
      };
      
      const updatedTasks = [newTask, ...state.tasks];
      
      return {
        ...state,
        tasks: updatedTasks,
        statistics: calculateStatistics(updatedTasks),
        error: null
      };
    }

    case TaskActionType.UPDATE_TASK: {
      const updatedTasks = state.tasks.map(task => 
        task.id === action.payload.id 
          ? {
              ...task,
              title: action.payload.data.title,
              description: action.payload.data.description,
              priority: action.payload.data.priority,
              dueDate: action.payload.data.dueDate ? new Date(action.payload.data.dueDate) : undefined,
              updatedAt: new Date()
            }
          : task
      );
      
      return {
        ...state,
        tasks: updatedTasks,
        statistics: calculateStatistics(updatedTasks),
        error: null
      };
    }

    case TaskActionType.DELETE_TASK: {
      const updatedTasks = state.tasks.filter(task => task.id !== action.payload);
      
      return {
        ...state,
        tasks: updatedTasks,
        statistics: calculateStatistics(updatedTasks),
        error: null
      };
    }

    case TaskActionType.UPDATE_TASK_STATUS: {
      const updatedTasks = state.tasks.map(task => 
        task.id === action.payload.id 
          ? { ...task, status: action.payload.status, updatedAt: new Date() }
          : task
      );
      
      return {
        ...state,
        tasks: updatedTasks,
        statistics: calculateStatistics(updatedTasks),
        error: null
      };
    }

    case TaskActionType.CLEAR_ALL_TASKS: {
      return {
        ...state,
        tasks: [],
        statistics: calculateStatistics([]),
        error: null
      };
    }

    case TaskActionType.IMPORT_TASKS: {
      const importedTasks = action.payload.map(task => ({
        ...task,
        id: task.id || generateId(), // Ensure unique IDs
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt),
        dueDate: task.dueDate ? new Date(task.dueDate) : undefined
      }));
      
      const updatedTasks = [...importedTasks, ...state.tasks];
      
      return {
        ...state,
        tasks: updatedTasks,
        statistics: calculateStatistics(updatedTasks),
        error: null
      };
    }

    case TaskActionType.SET_LOADING: {
      return {
        ...state,
        loading: action.payload
      };
    }

    case TaskActionType.SET_ERROR: {
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    }

    default:
      return state;
  }
};