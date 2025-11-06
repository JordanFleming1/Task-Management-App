import React, { useState } from 'react';
import { Modal, Card, Row, Col, Badge, Button, Form, Alert } from 'react-bootstrap';
import type { Task } from '../types/Task';
import { TaskStatus, TaskPriority } from '../types/Task';

interface TaskDetailsProps {
  task: Task | null;
  show: boolean;
  onHide: () => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

export const TaskDetails: React.FC<TaskDetailsProps> = ({
  task,
  show,
  onHide,
  onEdit,
  onDelete,
  onStatusChange
}) => {
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [tempStatus, setTempStatus] = useState<TaskStatus>(task?.status || TaskStatus.TODO);

  if (!task) return null;

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDateShort = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityVariant = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.HIGH:
        return 'danger';
      case TaskPriority.MEDIUM:
        return 'warning';
      case TaskPriority.LOW:
        return 'success';
      default:
        return 'secondary';
    }
  };

  const getStatusVariant = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return 'secondary';
      case TaskStatus.IN_PROGRESS:
        return 'primary';
      case TaskStatus.COMPLETED:
        return 'success';
      default:
        return 'secondary';
    }
  };

  const getProgressPercentage = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return 0;
      case TaskStatus.IN_PROGRESS:
        return 50;
      case TaskStatus.COMPLETED:
        return 100;
      default:
        return 0;
    }
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== TaskStatus.COMPLETED;
  const daysUntilDue = task.dueDate ? Math.ceil((new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;

  const handleStatusSave = () => {
    onStatusChange(task.id, tempStatus);
    setIsEditingStatus(false);
  };

  const handleStatusCancel = () => {
    setTempStatus(task.status);
    setIsEditingStatus(false);
  };

  const handleDeleteConfirm = () => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      onDelete(task.id);
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton className="bg-light">
        <Modal.Title className="d-flex align-items-center gap-2">
          <span>📋</span>
          <span className="text-truncate">Task Details</span>
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body className="p-0">
        <Card className="border-0">
          <Card.Body className="p-4">
            {/* Task Header */}
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h2 className="text-primary mb-0">{task.title}</h2>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => onEdit(task)}
                  >
                    ✏️ Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={handleDeleteConfirm}
                  >
                    🗑️ Delete
                  </Button>
                </div>
              </div>

              {/* Status and Priority Badges */}
              <div className="d-flex gap-2 mb-3">
                <Badge bg={getPriorityVariant(task.priority)} className="px-3 py-2">
                  🔥 {task.priority.toUpperCase()} PRIORITY
                </Badge>
                <Badge bg={getStatusVariant(task.status)} className="px-3 py-2">
                  {task.status.replace('-', ' ').toUpperCase()}
                </Badge>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="small fw-semibold text-muted">Progress</span>
                  <span className="small fw-bold">{getProgressPercentage(task.status)}%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div 
                    className={`progress-bar bg-${getStatusVariant(task.status)}`}
                    style={{ width: `${getProgressPercentage(task.status)}%` }}
                  ></div>
                </div>
              </div>

              {/* Overdue Alert */}
              {isOverdue && (
                <Alert variant="danger" className="mb-3">
                  <strong>⚠️ Overdue!</strong> This task was due {Math.abs(daysUntilDue!)} days ago.
                </Alert>
              )}

              {/* Due Soon Alert */}
              {daysUntilDue !== null && daysUntilDue > 0 && daysUntilDue <= 3 && task.status !== TaskStatus.COMPLETED && (
                <Alert variant="warning" className="mb-3">
                  <strong>⏰ Due Soon!</strong> This task is due in {daysUntilDue} day{daysUntilDue !== 1 ? 's' : ''}.
                </Alert>
              )}
            </div>

            {/* Task Description */}
            <Row className="mb-4">
              <Col>
                <h5 className="text-muted mb-2">📝 Description</h5>
                <Card className="bg-light border-0">
                  <Card.Body>
                    <p className="mb-0" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                      {task.description || 'No description provided.'}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Task Information Grid */}
            <Row className="g-4 mb-4">
              <Col md={6}>
                <Card className="h-100 border-0 bg-light">
                  <Card.Body>
                    <h6 className="text-muted mb-3">📅 Dates & Timeline</h6>
                    <div className="mb-2">
                      <strong className="text-success">Created:</strong>
                      <div className="small text-muted">{formatDate(task.createdAt)}</div>
                    </div>
                    <div className="mb-2">
                      <strong className="text-info">Last Updated:</strong>
                      <div className="small text-muted">{formatDate(task.updatedAt)}</div>
                    </div>
                    {task.dueDate && (
                      <div className="mb-2">
                        <strong className={isOverdue ? 'text-danger' : 'text-warning'}>Due Date:</strong>
                        <div className={`small ${isOverdue ? 'text-danger fw-bold' : 'text-muted'}`}>
                          {formatDate(task.dueDate)}
                        </div>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>

              <Col md={6}>
                <Card className="h-100 border-0 bg-light">
                  <Card.Body>
                    <h6 className="text-muted mb-3">⚙️ Task Management</h6>
                    <div className="mb-3">
                      <strong>Status:</strong>
                      {isEditingStatus ? (
                        <div className="mt-2">
                          <Form.Select
                            size="sm"
                            value={tempStatus}
                            onChange={(e) => setTempStatus(e.target.value as TaskStatus)}
                            className="mb-2"
                          >
                            <option value={TaskStatus.TODO}>To Do</option>
                            <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                            <option value={TaskStatus.COMPLETED}>Completed</option>
                          </Form.Select>
                          <div className="d-flex gap-2">
                            <Button size="sm" variant="success" onClick={handleStatusSave}>
                              ✓ Save
                            </Button>
                            <Button size="sm" variant="outline-secondary" onClick={handleStatusCancel}>
                              ✕ Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-2">
                          <Badge bg={getStatusVariant(task.status)} className="me-2">
                            {task.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Button 
                            size="sm" 
                            variant="outline-primary" 
                            onClick={() => {
                              setTempStatus(task.status);
                              setIsEditingStatus(true);
                            }}
                          >
                            Change Status
                          </Button>
                        </div>
                      )}
                    </div>
                    <div className="mb-2">
                      <strong>Priority:</strong>
                      <div className="mt-1">
                        <Badge bg={getPriorityVariant(task.priority)}>
                          {task.priority.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <div className="mb-2">
                      <strong>Task ID:</strong>
                      <div className="small text-muted font-monospace">{task.id}</div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Task Statistics */}
            <Row>
              <Col>
                <Card className="border-0 bg-primary text-white">
                  <Card.Body>
                    <h6 className="mb-3">📊 Quick Stats</h6>
                    <Row className="text-center">
                      <Col xs={4}>
                        <div className="mb-1">
                          <strong className="fs-5">
                            {Math.ceil((new Date().getTime() - task.createdAt.getTime()) / (1000 * 60 * 60 * 24))}
                          </strong>
                        </div>
                        <div className="small opacity-75">Days Old</div>
                      </Col>
                      <Col xs={4}>
                        <div className="mb-1">
                          <strong className="fs-5">
                            {task.dueDate ? (daysUntilDue! >= 0 ? daysUntilDue : 'Overdue') : 'No Due Date'}
                          </strong>
                        </div>
                        <div className="small opacity-75">Days Until Due</div>
                      </Col>
                      <Col xs={4}>
                        <div className="mb-1">
                          <strong className="fs-5">{getProgressPercentage(task.status)}%</strong>
                        </div>
                        <div className="small opacity-75">Complete</div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Modal.Body>

      <Modal.Footer className="bg-light">
        <div className="d-flex justify-content-between w-100">
          <div className="text-muted small">
            Last updated: {formatDateShort(task.updatedAt)}
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" onClick={onHide}>
              Close
            </Button>
            <Button variant="primary" onClick={() => onEdit(task)}>
              Edit Task
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};