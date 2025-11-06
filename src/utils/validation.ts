import type { TaskFormData, ValidationError, ValidationResult, FormValidationRules } from '../types/Task';

// Default validation rules
export const defaultValidationRules: FormValidationRules = {
  title: {
    required: true,
    minLength: 3,
    maxLength: 100
  },
  description: {
    required: true,
    minLength: 10,
    maxLength: 1000
  },
  priority: {
    required: true
  },
  dueDate: {
    required: false,
    minDate: new Date()
  }
};

// Individual field validators
export const validators = {
  title: (value: string, rules: FormValidationRules['title']): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (rules.required && !value.trim()) {
      errors.push({
        field: 'title',
        message: 'Title is required',
        type: 'required'
      });
    }

    if (value.trim() && value.trim().length < rules.minLength) {
      errors.push({
        field: 'title',
        message: `Title must be at least ${rules.minLength} characters long`,
        type: 'minLength'
      });
    }

    if (value.length > rules.maxLength) {
      errors.push({
        field: 'title',
        message: `Title must not exceed ${rules.maxLength} characters`,
        type: 'maxLength'
      });
    }

    // Additional pattern validation for title
    const titlePattern = /^[a-zA-Z0-9\s\-_.,!?()]+$/;
    if (value.trim() && !titlePattern.test(value)) {
      errors.push({
        field: 'title',
        message: 'Title contains invalid characters',
        type: 'pattern'
      });
    }

    return errors;
  },

  description: (value: string, rules: FormValidationRules['description']): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (rules.required && !value.trim()) {
      errors.push({
        field: 'description',
        message: 'Description is required',
        type: 'required'
      });
    }

    if (value.trim() && value.trim().length < rules.minLength) {
      errors.push({
        field: 'description',
        message: `Description must be at least ${rules.minLength} characters long`,
        type: 'minLength'
      });
    }

    if (value.length > rules.maxLength) {
      errors.push({
        field: 'description',
        message: `Description must not exceed ${rules.maxLength} characters`,
        type: 'maxLength'
      });
    }

    return errors;
  },

  priority: (value: string, rules: FormValidationRules['priority']): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (rules.required && !value) {
      errors.push({
        field: 'priority',
        message: 'Priority is required',
        type: 'required'
      });
    }

    const validPriorities = ['low', 'medium', 'high'];
    if (value && !validPriorities.includes(value)) {
      errors.push({
        field: 'priority',
        message: 'Invalid priority selected',
        type: 'custom'
      });
    }

    return errors;
  },

  dueDate: (value: string, rules: FormValidationRules['dueDate']): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (rules.required && !value) {
      errors.push({
        field: 'dueDate',
        message: 'Due date is required',
        type: 'required'
      });
    }

    if (value) {
      const dueDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (isNaN(dueDate.getTime())) {
        errors.push({
          field: 'dueDate',
          message: 'Invalid date format',
          type: 'pattern'
        });
      } else if (rules.minDate && dueDate < rules.minDate) {
        errors.push({
          field: 'dueDate',
          message: 'Due date cannot be in the past',
          type: 'custom'
        });
      }

      // Warning for dates too far in the future (1 year)
      const oneYearFromNow = new Date();
      oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);
      if (dueDate > oneYearFromNow) {
        errors.push({
          field: 'dueDate',
          message: 'Due date seems unusually far in the future',
          type: 'custom'
        });
      }
    }

    return errors;
  }
};

// Main validation function
export const validateTaskForm = (
  data: TaskFormData, 
  rules: FormValidationRules = defaultValidationRules
): ValidationResult => {
  const allErrors: ValidationError[] = [];

  // Validate each field
  allErrors.push(...validators.title(data.title, rules.title));
  allErrors.push(...validators.description(data.description, rules.description));
  allErrors.push(...validators.priority(data.priority, rules.priority));
  allErrors.push(...validators.dueDate(data.dueDate || '', rules.dueDate));

  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  };
};

// Field-specific validation for real-time validation
export const validateField = (
  field: keyof TaskFormData,
  value: string,
  rules: FormValidationRules = defaultValidationRules
): ValidationError[] => {
  switch (field) {
    case 'title':
      return validators.title(value, rules.title);
    case 'description':
      return validators.description(value, rules.description);
    case 'priority':
      return validators.priority(value, rules.priority);
    case 'dueDate':
      return validators.dueDate(value, rules.dueDate);
    default:
      return [];
  }
};

// Helper function to convert ValidationError[] to form error object
export const errorsToFormErrors = (errors: ValidationError[]): Partial<Record<keyof TaskFormData, string>> => {
  const formErrors: Partial<Record<keyof TaskFormData, string>> = {};
  
  errors.forEach(error => {
    if (!formErrors[error.field]) {
      formErrors[error.field] = error.message;
    }
  });

  return formErrors;
};

// Utility to check if form has any errors
export const hasFormErrors = (errors: Partial<Record<keyof TaskFormData, string>>): boolean => {
  return Object.values(errors).some(error => error !== undefined && error !== '');
};

// Utility to get character count status
export const getCharacterCountStatus = (
  value: string, 
  maxLength: number
): { count: number; isNearLimit: boolean; isOverLimit: boolean } => {
  const count = value.length;
  return {
    count,
    isNearLimit: count > maxLength * 0.8,
    isOverLimit: count > maxLength
  };
};