import React, { useState, useEffect, useCallback } from 'react';
import { Card, Form, Button, Row, Col, Alert, ProgressBar, Badge } from 'react-bootstrap';
import type { Task, TaskFormData } from '../types/Task';
import { TaskPriority } from '../types/Task';
import { 
  validateTaskForm, 
  validateField, 
  errorsToFormErrors, 
  hasFormErrors,
  getCharacterCountStatus,
  defaultValidationRules
} from '../utils/validation';

interface TaskFormProps {
  task?: Task;
  onSubmit: (taskData: TaskFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
  isEditing = false
}) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: TaskPriority.MEDIUM,
    dueDate: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof TaskFormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof TaskFormData, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
      });
    }
  }, [task]);

  const validateForm = useCallback((): boolean => {
    const validationResult = validateTaskForm(formData);
    const formErrors = errorsToFormErrors(validationResult.errors);
    setErrors(formErrors);
    return validationResult.isValid;
  }, [formData]);

  const handleFieldValidation = useCallback((field: keyof TaskFormData, value: string) => {
    const fieldErrors = validateField(field, value);
    const fieldErrorMessage = fieldErrors.length > 0 ? fieldErrors[0].message : '';
    
    setErrors(prev => ({
      ...prev,
      [field]: fieldErrorMessage
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key as keyof TaskFormData] = true;
      return acc;
    }, {} as Partial<Record<keyof TaskFormData, boolean>>);
    setTouched(allTouched);

    if (validateForm()) {
      try {
        await onSubmit(formData);
        
        // Reset form if not editing
        if (!isEditing) {
          setFormData({
            title: '',
            description: '',
            priority: TaskPriority.MEDIUM,
            dueDate: ''
          });
          setTouched({});
          setErrors({});
        }
      } catch (error) {
        console.error('Error submitting form:', error);
      }
    }
    
    setIsSubmitting(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const field = name as keyof TaskFormData;
    
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Real-time validation for touched fields
    if (touched[field]) {
      handleFieldValidation(field, value);
    }
  };

  const handleBlur = (field: keyof TaskFormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    handleFieldValidation(field, formData[field] || '');
  };

  const getFieldError = (field: keyof TaskFormData): string | undefined => {
    return touched[field] ? errors[field] : undefined;
  };

  const isFormValid = !hasFormErrors(errors) && 
                     formData.title.trim() !== '' && 
                     formData.description.trim() !== '' &&
                     formData.title.length >= defaultValidationRules.title.minLength &&
                     formData.description.length >= defaultValidationRules.description.minLength;

  const titleStatus = getCharacterCountStatus(formData.title, defaultValidationRules.title.maxLength);
  const descriptionStatus = getCharacterCountStatus(formData.description, defaultValidationRules.description.maxLength);

  return (
    <Card className="border-0">
      <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
        <h4 className="mb-0">{isEditing ? '✏️ Edit Task' : '➕ Create New Task'}</h4>
        {isSubmitting && (
          <div className="d-flex align-items-center gap-2">
            <div className="spinner-border spinner-border-sm text-light" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="small">Saving...</span>
          </div>
        )}
      </Card.Header>
      
      <Card.Body className="p-4">
        {/* Form Progress Indicator */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="small fw-semibold text-muted">Form Completion</span>
            <span className="small text-muted">
              {isFormValid ? 'Complete' : 'Incomplete'}
            </span>
          </div>
          <ProgressBar 
            now={isFormValid ? 100 : Math.max(25, (formData.title.length > 0 ? 25 : 0) + (formData.description.length > 0 ? 25 : 0) + (formData.priority ? 25 : 0) + (formData.dueDate ? 25 : 0))} 
            className="mb-2"
            style={{ height: '6px' }}
            variant={isFormValid ? 'success' : 'primary'}
          />
        </div>

        <Form onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={12}>
              <Form.Group>
                <Form.Label className="fw-semibold d-flex justify-content-between">
                  <span>Title *</span>
                  <Badge 
                    bg={titleStatus.isOverLimit ? 'danger' : titleStatus.isNearLimit ? 'warning' : 'secondary'}
                    className="small"
                  >
                    {titleStatus.count}/{defaultValidationRules.title.maxLength}
                  </Badge>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('title')}
                  isInvalid={!!getFieldError('title')}
                  isValid={touched.title && !errors.title && formData.title.length >= defaultValidationRules.title.minLength}
                  placeholder="Enter a descriptive title for your task"
                  className="border-2"
                  disabled={isSubmitting}
                />
                <Form.Control.Feedback type="invalid">
                  {getFieldError('title')}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                  Minimum {defaultValidationRules.title.minLength} characters required
                </Form.Text>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label className="fw-semibold d-flex justify-content-between">
                  <span>Description *</span>
                  <Badge 
                    bg={descriptionStatus.isOverLimit ? 'danger' : descriptionStatus.isNearLimit ? 'warning' : 'secondary'}
                    className="small"
                  >
                    {descriptionStatus.count}/{defaultValidationRules.description.maxLength}
                  </Badge>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('description')}
                  isInvalid={!!getFieldError('description')}
                  isValid={touched.description && !errors.description && formData.description.length >= defaultValidationRules.description.minLength}
                  placeholder="Provide a detailed description of what needs to be done"
                  className="border-2"
                  disabled={isSubmitting}
                />
                <Form.Control.Feedback type="invalid">
                  {getFieldError('description')}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                  Minimum {defaultValidationRules.description.minLength} characters required
                </Form.Text>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label className="fw-semibold">Priority</Form.Label>
                <Form.Select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('priority')}
                  isInvalid={!!getFieldError('priority')}
                  isValid={touched.priority && !errors.priority}
                  className="border-2"
                  disabled={isSubmitting}
                >
                  <option value={TaskPriority.LOW}>🟢 Low Priority</option>
                  <option value={TaskPriority.MEDIUM}>🟡 Medium Priority</option>
                  <option value={TaskPriority.HIGH}>🔴 High Priority</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {getFieldError('priority')}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label className="fw-semibold">Due Date</Form.Label>
                <Form.Control
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur('dueDate')}
                  isInvalid={!!getFieldError('dueDate')}
                  isValid={touched.dueDate && !errors.dueDate}
                  min={new Date().toISOString().split('T')[0]}
                  className="border-2"
                  disabled={isSubmitting}
                />
                <Form.Control.Feedback type="invalid">
                  {getFieldError('dueDate')}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                  Optional - Set a deadline for this task
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>

          {/* Form Summary */}
          {Object.values(errors).some(error => error && error.trim() !== '') && Object.values(touched).some(Boolean) && (
            <Alert variant="danger" className="mt-3">
              <Alert.Heading className="h6 mb-2">Please fix the following errors:</Alert.Heading>
              <ul className="mb-0 small">
                {Object.entries(errors).map(([field, error]) => 
                  error && error.trim() !== '' && touched[field as keyof TaskFormData] && (
                    <li key={field}><strong>{field}:</strong> {error}</li>
                  )
                )}
              </ul>
            </Alert>
          )}

          <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
            <Button 
              type="button" 
              variant="outline-secondary" 
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary"
              disabled={isSubmitting || !isFormValid}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  {isEditing ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                isEditing ? 'Update Task' : 'Create Task'
              )}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};