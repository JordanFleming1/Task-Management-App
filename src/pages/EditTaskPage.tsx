import React from 'react';
import { Container, Row, Col, Button, Alert } from 'react-bootstrap';
import { TaskForm } from '../components/TaskForm';
import type { Task, TaskFormData } from '../types/Task';

interface EditTaskPageProps {
  task: Task;
  onTaskUpdate: (taskData: TaskFormData) => void;
  onBack: () => void;
  onDelete?: (taskId: string) => void;
}

export const EditTaskPage: React.FC<EditTaskPageProps> = ({
  task,
  onTaskUpdate,
  onBack,
  onDelete
}) => {
  const handleSubmit = (taskData: TaskFormData) => {
    onTaskUpdate(taskData);
    onBack(); // Navigate back after successful update
  };

  const handleDelete = () => {
    if (onDelete && window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      onDelete(task.id);
      onBack();
    }
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <div className="min-vh-100 bg-light pt-5">
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col lg={8} xl={6}>
            {/* Breadcrumb Navigation */}
            <nav aria-label="breadcrumb" className="mb-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Button 
                    variant="link" 
                    className="p-0 text-decoration-none" 
                    onClick={onBack}
                  >
                    📋 Dashboard
                  </Button>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Edit Task
                </li>
              </ol>
            </nav>

            {/* Page Header */}
            <div className="text-center mb-4">
              <h1 className="display-5 fw-bold text-primary mb-2">
                ✏️ Edit Task
              </h1>
              <p className="lead text-muted">
                Update the task details below
              </p>
            </div>

            {/* Status Alerts */}
            {isOverdue && (
              <Alert variant="warning" className="mb-4">
                <Alert.Heading className="h6 mb-2">⚠️ Overdue Task</Alert.Heading>
                This task was due on {new Date(task.dueDate!).toLocaleDateString()}. 
                Consider updating the due date or marking it as completed.
              </Alert>
            )}

            {task.status === 'completed' && (
              <Alert variant="success" className="mb-4">
                <Alert.Heading className="h6 mb-2">✅ Completed Task</Alert.Heading>
                This task has been marked as completed.
              </Alert>
            )}

            {/* Task Form */}
            <div className="mb-4">
              <TaskForm
                task={task}
                onSubmit={handleSubmit}
                onCancel={onBack}
                isEditing={true}
              />
            </div>

            {/* Danger Zone */}
            {onDelete && (
              <div className="mt-5 p-4 bg-white rounded-3 border border-danger">
                <h5 className="text-danger mb-3">🗑️ Danger Zone</h5>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="fw-semibold">Delete this task</h6>
                    <p className="text-muted mb-0 small">
                      Once you delete a task, there is no going back. Please be certain.
                    </p>
                  </div>
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={handleDelete}
                    className="ms-3"
                  >
                    Delete Task
                  </Button>
                </div>
              </div>
            )}

            {/* Task History Section */}
            <div className="mt-5 p-4 bg-white rounded-3 border">
              <h5 className="text-primary mb-3">📊 Task Information</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="d-flex align-items-center gap-2">
                    <span className="badge bg-secondary">Created</span>
                    <span className="small">{new Date(task.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-center gap-2">
                    <span className="badge bg-secondary">Updated</span>
                    <span className="small">{new Date(task.updatedAt).toLocaleString()}</span>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-center gap-2">
                    <span className="badge bg-info">Status</span>
                    <span className="small text-capitalize">{task.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};