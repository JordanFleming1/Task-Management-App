import React from 'react';
import { Card, Badge, Button, Form, Row, Col } from 'react-bootstrap';
import type { Task } from '../types/Task';
import { TaskStatus, TaskPriority } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onView?: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  onView
}) => {
  const formatDate = (date: Date) => {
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

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== TaskStatus.COMPLETED;

  return (
    <Card className={`h-100 shadow-sm ${isOverdue ? 'border-danger' : ''}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="flex-grow-1">
            <Card.Title className="mb-2 text-truncate">{task.title}</Card.Title>
            <div className="d-flex gap-2 flex-wrap">
              <Badge bg={getPriorityVariant(task.priority)}>
                {task.priority.toUpperCase()}
              </Badge>
              <Badge bg={getStatusVariant(task.status)}>
                {task.status.replace('-', ' ').toUpperCase()}
              </Badge>
            </div>
          </div>
          <div className="d-flex gap-1">
            {onView && (
              <Button 
                variant="outline-info" 
                size="sm"
                onClick={() => onView(task)}
                title="View task details"
              >
                👁️
              </Button>
            )}
            <Button 
              variant="outline-secondary" 
              size="sm"
              onClick={() => onEdit(task)}
              title="Edit task"
            >
              ✏️
            </Button>
            <Button 
              variant="outline-danger" 
              size="sm"
              onClick={() => onDelete(task.id)}
              title="Delete task"
            >
              🗑️
            </Button>
          </div>
        </div>
        
        {task.description && (
          <Card.Text className="text-muted small mb-3">
            {task.description}
          </Card.Text>
        )}
        
        <Row className="text-muted small mb-3">
          <Col>
            <div>Created: {formatDate(task.createdAt)}</div>
          </Col>
          {task.dueDate && (
            <Col>
              <div className={isOverdue ? 'text-danger fw-bold' : ''}>
                Due: {formatDate(task.dueDate)}
              </div>
            </Col>
          )}
        </Row>
        
        <Row className="align-items-center">
          <Col xs="auto">
            <Form.Label className="mb-0 small fw-semibold">Status:</Form.Label>
          </Col>
          <Col>
            <Form.Select
              size="sm"
              value={task.status}
              onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
            >
              <option value={TaskStatus.TODO}>To Do</option>
              <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
              <option value={TaskStatus.COMPLETED}>Completed</option>
            </Form.Select>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};