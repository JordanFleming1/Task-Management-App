import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import { useTaskContext } from '../context';
import { TaskStatisticsCard } from '../components/TaskStatisticsCard';
import { QuickTaskForm } from '../components/QuickTaskForm';
import { TaskStatus, TaskPriority } from '../types/Task';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth0();
  const { state, getRecentTasks, getUpcomingTasks, getTasksByPriority } = useTaskContext();

  const { statistics } = state;
  
  // Get recent and upcoming tasks using Context API
  const recentTasks = getRecentTasks(5);
  const upcomingTasks = getUpcomingTasks(5);
  const highPriorityTasks = getTasksByPriority('high').length;

  return (
    <div className="min-vh-100 bg-light pt-5">
      <Container className="py-4">
        {/* Welcome Header */}
        <Row className="mb-4">
          <Col>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="display-5 fw-bold text-primary mb-2">
                  🏠 Dashboard
                </h1>
                <p className="lead text-muted">
                  Welcome back, {user?.given_name || user?.name?.split(' ')[0] || 'User'}! 
                  Here's your productivity overview.
                </p>
              </div>
              <Link to="/tasks">
                <Button variant="primary" size="lg">
                  📝 Manage Tasks
                </Button>
              </Link>
            </div>
          </Col>
        </Row>

        {/* Context API Components */}
        <Row className="mb-4">
          <Col>
            <QuickTaskForm />
          </Col>
        </Row>

        <Row className="mb-4">
          <Col>
            <TaskStatisticsCard />
          </Col>
        </Row>

        {/* Statistics Cards */}
        <Row className="g-4 mb-5">
          <Col md={6} lg={3}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center">
                <div className="mb-3">
                  <span className="display-4">📊</span>
                </div>
                <h5 className="fw-bold">{statistics.total}</h5>
                <p className="text-muted mb-0">Total Tasks</p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6} lg={3}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center">
                <div className="mb-3">
                  <span className="display-4">✅</span>
                </div>
                <h5 className="fw-bold text-success">{statistics.completed}</h5>
                <p className="text-muted mb-0">Completed</p>
                <Badge bg="success" className="mt-1">
                  {statistics.completionRate}% Complete
                </Badge>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6} lg={3}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center">
                <div className="mb-3">
                  <span className="display-4">⏳</span>
                </div>
                <h5 className="fw-bold text-warning">{statistics.pending}</h5>
                <p className="text-muted mb-0">Pending</p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6} lg={3}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center">
                <div className="mb-3">
                  <span className="display-4">🚨</span>
                </div>
                <h5 className="fw-bold text-danger">{statistics.overdue}</h5>
                <p className="text-muted mb-0">Overdue</p>
                {highPriorityTasks > 0 && (
                  <Badge bg="danger" className="mt-1">
                    {highPriorityTasks} High Priority
                  </Badge>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Recent Activity and Upcoming Tasks */}
        <Row className="g-4">
          {/* Recent Tasks */}
          <Col lg={6}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Header className="bg-primary text-white">
                <h5 className="mb-0">📋 Recent Activity</h5>
              </Card.Header>
              <Card.Body>
                {recentTasks.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {recentTasks.map(task => (
                      <div key={task.id} className="list-group-item border-0 px-0">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <h6 className="mb-1 text-truncate">{task.title}</h6>
                            <p className="mb-1 small text-muted text-truncate">
                              {task.description}
                            </p>
                            <small className="text-muted">
                              Updated: {new Date(task.updatedAt).toLocaleDateString()}
                            </small>
                          </div>
                          <div className="ms-2">
                            <Badge bg={
                              task.status === TaskStatus.COMPLETED ? 'success' :
                              task.status === TaskStatus.IN_PROGRESS ? 'primary' : 'secondary'
                            }>
                              {task.status.replace('-', ' ')}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <span className="display-1">📝</span>
                    <p className="text-muted mt-3">No tasks yet. Create your first task!</p>
                    <Link to="/tasks">
                      <Button variant="primary">Get Started</Button>
                    </Link>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* Upcoming Due Dates */}
          <Col lg={6}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Header className="bg-warning text-dark">
                <h5 className="mb-0">⏰ Upcoming Deadlines</h5>
              </Card.Header>
              <Card.Body>
                {upcomingTasks.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {upcomingTasks.map(task => {
                      const daysUntilDue = Math.ceil(
                        (new Date(task.dueDate!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                      );
                      const isOverdue = daysUntilDue < 0;
                      const isDueSoon = daysUntilDue <= 3 && daysUntilDue >= 0;

                      return (
                        <div key={task.id} className="list-group-item border-0 px-0">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="flex-grow-1">
                              <h6 className="mb-1 text-truncate">{task.title}</h6>
                              <small className={`fw-bold ${
                                isOverdue ? 'text-danger' : 
                                isDueSoon ? 'text-warning' : 'text-success'
                              }`}>
                                {isOverdue ? 
                                  `Overdue by ${Math.abs(daysUntilDue)} day(s)` :
                                  daysUntilDue === 0 ? 'Due today!' :
                                  `Due in ${daysUntilDue} day(s)`
                                }
                              </small>
                            </div>
                            <div className="ms-2">
                              <Badge bg={
                                task.priority === TaskPriority.HIGH ? 'danger' :
                                task.priority === TaskPriority.MEDIUM ? 'warning' : 'success'
                              }>
                                {task.priority}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <span className="display-1">📅</span>
                    <p className="text-muted mt-3">No upcoming deadlines!</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Quick Actions */}
        <Row className="mt-5">
          <Col>
            <Card className="border-0 shadow-sm">
              <Card.Body className="text-center py-5">
                <h4 className="fw-bold mb-4">🚀 Quick Actions</h4>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/tasks">
                    <Button variant="primary" size="lg">
                      📝 View All Tasks
                    </Button>
                  </Link>
                  <Link to="/tasks?action=create">
                    <Button variant="success" size="lg">
                      ➕ Create New Task
                    </Button>
                  </Link>
                  <Button variant="outline-secondary" size="lg" disabled>
                    📊 Analytics (Coming Soon)
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};