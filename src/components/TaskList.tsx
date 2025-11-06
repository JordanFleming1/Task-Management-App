import React, { useState, useMemo } from 'react';
import { Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import type { Task, TaskFilters } from '../types/Task';
import { TaskStatus, TaskPriority } from '../types/Task';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onView?: (task: Task) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onView
}) => {
  const [filters, setFilters] = useState<TaskFilters>({
    searchTerm: '',
    status: undefined,
    priority: undefined
  });

  const [sortBy, setSortBy] = useState<'createdAt' | 'dueDate' | 'priority' | 'title'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = tasks.filter(task => {
      const matchesSearch = !filters.searchTerm || 
        task.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      const matchesStatus = !filters.status || task.status === filters.status;
      const matchesPriority = !filters.priority || task.priority === filters.priority;

      return matchesSearch && matchesStatus && matchesPriority;
    });

    // Sort tasks
    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortBy) {
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
          break;
        case 'dueDate':
          aValue = a.dueDate ? new Date(a.dueDate).getTime() : 0;
          bValue = b.dueDate ? new Date(b.dueDate).getTime() : 0;
          break;
        case 'priority': {
          const priorityOrder = { [TaskPriority.HIGH]: 3, [TaskPriority.MEDIUM]: 2, [TaskPriority.LOW]: 1 };
          aValue = priorityOrder[a.priority];
          bValue = priorityOrder[b.priority];
          break;
        }
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        default:
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [tasks, filters, sortBy, sortOrder]);

  const handleFilterChange = (key: keyof TaskFilters, value: string | TaskStatus | TaskPriority | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      status: undefined,
      priority: undefined
    });
  };

  const getTaskCounts = () => {
    const total = tasks.length;
    const todo = tasks.filter(t => t.status === TaskStatus.TODO).length;
    const inProgress = tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length;
    const completed = tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
    const overdue = tasks.filter(t => 
      t.dueDate && 
      new Date(t.dueDate) < new Date() && 
      t.status !== TaskStatus.COMPLETED
    ).length;

    return { total, todo, inProgress, completed, overdue };
  };

  const taskCounts = getTaskCounts();

  return (
    <>
      {/* Task Statistics */}
      <Row className="g-3 mb-4">
        <Col md={2} sm={6} xs={6}>
          <Card className="text-center h-100 stat-card">
            <Card.Body>
              <div className="stat-number text-primary">{taskCounts.total}</div>
              <div className="stat-label">Total</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2} sm={6} xs={6}>
          <Card className="text-center h-100 stat-card">
            <Card.Body>
              <div className="stat-number text-secondary">{taskCounts.todo}</div>
              <div className="stat-label">To Do</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2} sm={6} xs={6}>
          <Card className="text-center h-100 stat-card">
            <Card.Body>
              <div className="stat-number text-info">{taskCounts.inProgress}</div>
              <div className="stat-label">In Progress</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2} sm={6} xs={6}>
          <Card className="text-center h-100 stat-card">
            <Card.Body>
              <div className="stat-number text-success">{taskCounts.completed}</div>
              <div className="stat-label">Completed</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} sm={12} xs={12}>
          <Card className="text-center h-100 stat-card border-start border-danger border-3">
            <Card.Body>
              <div className="stat-number text-danger">{taskCounts.overdue}</div>
              <div className="stat-label">Overdue</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4 border-0 shadow-sm">
        <Card.Body>
          <Row className="g-3">
            <Col lg={4}>
              <Form.Label className="fw-semibold text-dark">Search Tasks</Form.Label>
              <Form.Control
                type="text"
                placeholder="Search by title or description..."
                value={filters.searchTerm}
                onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                className="border-2"
              />
            </Col>
            
            <Col lg={3}>
              <Form.Label className="fw-semibold text-dark">Filter by Status</Form.Label>
              <Form.Select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value || undefined)}
                className="border-2"
              >
                <option value="">All Status</option>
                <option value={TaskStatus.TODO}>To Do</option>
                <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                <option value={TaskStatus.COMPLETED}>Completed</option>
              </Form.Select>
            </Col>

            <Col lg={3}>
              <Form.Label className="fw-semibold text-dark">Filter by Priority</Form.Label>
              <Form.Select
                value={filters.priority || ''}
                onChange={(e) => handleFilterChange('priority', e.target.value || undefined)}
                className="border-2"
              >
                <option value="">All Priority</option>
                <option value={TaskPriority.LOW}>Low</option>
                <option value={TaskPriority.MEDIUM}>Medium</option>
                <option value={TaskPriority.HIGH}>High</option>
              </Form.Select>
            </Col>

            <Col lg={2} className="d-flex flex-column justify-content-end">
              <Button 
                variant="outline-secondary" 
                onClick={clearFilters}
                className="fw-semibold"
              >
                Clear Filters
              </Button>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col lg={4}>
              <Form.Label className="fw-semibold text-dark">Sort by</Form.Label>
              <InputGroup>
                <Form.Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'createdAt' | 'dueDate' | 'priority' | 'title')}
                  className="border-2"
                >
                  <option value="createdAt">Created Date</option>
                  <option value="dueDate">Due Date</option>
                  <option value="priority">Priority</option>
                  <option value="title">Title</option>
                </Form.Select>
                <Button
                  variant="outline-secondary"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                >
                  {sortOrder === 'asc' ? '↑' : '↓'}
                </Button>
              </InputGroup>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Task List */}
      {filteredAndSortedTasks.length === 0 ? (
        <Card className="text-center py-5 border-0 shadow-sm">
          <Card.Body>
            {tasks.length === 0 ? (
              <p className="text-muted fs-5">No tasks yet. Create your first task to get started!</p>
            ) : (
              <p className="text-muted fs-5">No tasks match your current filters.</p>
            )}
          </Card.Body>
        </Card>
      ) : (
        <Row className="g-4">
          {filteredAndSortedTasks.map(task => (
            <Col key={task.id} xl={4} lg={6}>
              <TaskItem
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusChange={onStatusChange}
                onView={onView}
              />
            </Col>
          ))}
        </Row>
      )}

      {/* Results count */}
      {filteredAndSortedTasks.length > 0 && (
        <div className="text-center mt-4 text-muted">
          Showing {filteredAndSortedTasks.length} of {tasks.length} tasks
        </div>
      )}
    </>
  );
};