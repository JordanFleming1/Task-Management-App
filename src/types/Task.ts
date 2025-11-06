export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
}

export const TaskStatus = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];

export const TaskPriority = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const;

export type TaskPriority = typeof TaskPriority[keyof typeof TaskPriority];

export interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate?: string;
}

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  searchTerm: string;
}

// Enhanced validation interfaces
export interface ValidationError {
  field: keyof TaskFormData;
  message: string;
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export interface FormValidationRules {
  title: {
    required: boolean;
    minLength: number;
    maxLength: number;
  };
  description: {
    required: boolean;
    minLength: number;
    maxLength: number;
  };
  priority: {
    required: boolean;
  };
  dueDate: {
    required: boolean;
    minDate?: Date;
  };
}

// Task creation/editing specific types
export interface TaskCreateData extends Omit<TaskFormData, 'dueDate'> {
  dueDate?: Date;
}

export interface TaskUpdateData extends Partial<TaskCreateData> {
  id: string;
  updatedAt: Date;
}

// Form state management
export interface FormState {
  data: TaskFormData;
  errors: Partial<Record<keyof TaskFormData, string>>;
  touched: Partial<Record<keyof TaskFormData, boolean>>;
  isSubmitting: boolean;
  isValid: boolean;
}