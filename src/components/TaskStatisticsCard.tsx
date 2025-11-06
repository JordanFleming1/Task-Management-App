import React from 'react';
import { Card, Badge, Button, Row, Col } from 'react-bootstrap';
import { useTaskContext } from '../context';

/**
 * TaskStatisticsCard - A component that demonstrates using the Context API
 * to display task statistics and perform actions
 */
export const TaskStatisticsCard: React.FC = () => {
  const { 
    state, 
    clearAllTasks, 
    exportTasks,
    getOverdueTasks,
    getRecentTasks,
    getUpcomingTasks 
  } = useTaskContext();

  const { statistics, loading, error } = state;
  const overdueTasks = getOverdueTasks();
  const recentTasks = getRecentTasks(3);
  const upcomingTasks = getUpcomingTasks(3);

  if (loading) {
    return (
      <Card className="mb-4">
        <Card.Body className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </Card.Body>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="mb-4 border-danger">
        <Card.Body>
          <Card.Title className="text-danger">Error</Card.Title>
          <Card.Text>{error}</Card.Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="mb-4">
      <Card.Header className="bg-primary text-white">
        <Card.Title className="mb-0">
          📊 Task Statistics
        </Card.Title>
      </Card.Header>
      <Card.Body>
        {/* Statistics Overview */}
        <Row className="mb-3">
          <Col md={3}>
            <div className="text-center">
              <h3 className="text-primary">{statistics.total}</h3>
              <small className="text-muted">Total Tasks</small>
            </div>
          </Col>
          <Col md={3}>
            <div className="text-center">
              <h3 className="text-success">{statistics.completed}</h3>
              <small className="text-muted">Completed</small>
            </div>
          </Col>
          <Col md={3}>
            <div className="text-center">
              <h3 className="text-warning">{statistics.pending}</h3>
              <small className="text-muted">Pending</small>
            </div>
          </Col>
          <Col md={3}>
            <div className="text-center">
              <h3 className="text-danger">{statistics.overdue}</h3>
              <small className="text-muted">Overdue</small>
            </div>
          </Col>
        </Row>

        {/* Completion Rate */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span>Completion Rate</span>
            <Badge bg="info">{statistics.completionRate}%</Badge>
          </div>
          <div className="progress">
            <div 
              className="progress-bar" 
              role="progressbar" 
              style={{ width: `${statistics.completionRate}%` }}
              aria-valuenow={statistics.completionRate}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        {/* Quick Insights */}
        <Row className="mb-3">
          <Col md={4}>
            <h6>📈 Recent Tasks ({recentTasks.length})</h6>
            {recentTasks.length > 0 ? (
              <ul className="list-unstyled">
                {recentTasks.map(task => (
                  <li key={task.id} className="small">
                    • {task.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted small">No recent tasks</p>
            )}
          </Col>
          <Col md={4}>
            <h6>⏰ Upcoming Tasks ({upcomingTasks.length})</h6>
            {upcomingTasks.length > 0 ? (
              <ul className="list-unstyled">
                {upcomingTasks.map(task => (
                  <li key={task.id} className="small">
                    • {task.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted small">No upcoming tasks</p>
            )}
          </Col>
          <Col md={4}>
            <h6>🚨 Overdue Tasks ({overdueTasks.length})</h6>
            {overdueTasks.length > 0 ? (
              <ul className="list-unstyled">
                {overdueTasks.map(task => (
                  <li key={task.id} className="small text-danger">
                    • {task.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted small">No overdue tasks</p>
            )}
          </Col>
        </Row>

        {/* Action Buttons */}
        <div className="d-flex gap-2 flex-wrap">
          <Button 
            variant="outline-primary" 
            size="sm"
            onClick={exportTasks}
            disabled={statistics.total === 0}
          >
            📥 Export Tasks
          </Button>
          <Button 
            variant="outline-danger" 
            size="sm"
            onClick={clearAllTasks}
            disabled={statistics.total === 0}
          >
            🗑️ Clear All Tasks
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};