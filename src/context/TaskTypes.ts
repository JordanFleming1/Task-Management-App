import type { Task, TaskFormData } from '../types/Task';
import { TaskStatus } from '../types/Task';

// Action types for the reducer
export const TaskActionType = {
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

export type TaskActionType = typeof TaskActionType[keyof typeof TaskActionType];

// Action interfaces
interface LoadTasksAction {
  type: typeof TaskActionType.LOAD_TASKS;
  payload: Task[];
}

interface AddTaskAction {
  type: typeof TaskActionType.ADD_TASK;
  payload: TaskFormData;
}

interface UpdateTaskAction {
  type: typeof TaskActionType.UPDATE_TASK;
  payload: { id: string; data: TaskFormData };
}

interface DeleteTaskAction {
  type: typeof TaskActionType.DELETE_TASK;
  payload: string; // task ID
}

interface UpdateTaskStatusAction {
  type: typeof TaskActionType.UPDATE_TASK_STATUS;
  payload: { id: string; status: TaskStatus };
}

interface ClearAllTasksAction {
  type: typeof TaskActionType.CLEAR_ALL_TASKS;
}

interface ImportTasksAction {
  type: typeof TaskActionType.IMPORT_TASKS;
  payload: Task[];
}

interface SetLoadingAction {
  type: typeof TaskActionType.SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof TaskActionType.SET_ERROR;
  payload: string | null;
}

// Union type for all actions
export type TaskAction = 
  | LoadTasksAction 
  | AddTaskAction 
  | UpdateTaskAction 
  | DeleteTaskAction 
  | UpdateTaskStatusAction 
  | ClearAllTasksAction 
  | ImportTasksAction 
  | SetLoadingAction 
  | SetErrorAction;

// State interface
export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  statistics: {
    total: number;
    completed: number;
    pending: number;
    overdue: number;
    highPriority: number;
    completionRate: number;
  };
}

// Context interface
export interface TaskContextType {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
  // Action creators (helper functions)
  addTask: (taskData: TaskFormData) => void;
  updateTask: (id: string, taskData: TaskFormData) => void;
  deleteTask: (id: string) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  clearAllTasks: () => void;
  importTasks: (tasks: Task[]) => void;
  exportTasks: () => void;
  getTaskById: (id: string) => Task | undefined;
  getTasksByStatus: (status: TaskStatus) => Task[];
  getTasksByPriority: (priority: string) => Task[];
  getOverdueTasks: () => Task[];
  getRecentTasks: (limit?: number) => Task[];
  getUpcomingTasks: (limit?: number) => Task[];
}