import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { TaskForm } from '../components/TaskForm';
import type { TaskFormData } from '../types/Task';

interface CreateTaskPageProps {
  onTaskCreate: (taskData: TaskFormData) => void;
  onBack: () => void;
}

export const CreateTaskPage: React.FC<CreateTaskPageProps> = ({
  onTaskCreate,
  onBack
}) => {
  const handleSubmit = (taskData: TaskFormData) => {
    onTaskCreate(taskData);
    onBack(); // Navigate back after successful creation
  };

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
                  Create Task
                </li>
              </ol>
            </nav>

            {/* Page Header */}
            <div className="text-center mb-4">
              <h1 className="display-5 fw-bold text-primary mb-2">
                ✨ Create New Task
              </h1>
              <p className="lead text-muted">
                Fill out the form below to create a new task for your project
              </p>
            </div>

            {/* Task Form */}
            <div className="mb-4">
              <TaskForm
                onSubmit={handleSubmit}
                onCancel={onBack}
                isEditing={false}
              />
            </div>

            {/* Help Section */}
            <div className="mt-5 p-4 bg-white rounded-3 border">
              <h5 className="text-primary mb-3">💡 Tips for Creating Great Tasks</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-2">
                    <span className="badge bg-primary rounded-pill">1</span>
                    <div>
                      <strong>Be Specific</strong>
                      <p className="small text-muted mb-0">
                        Use clear, actionable titles that describe exactly what needs to be done.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-2">
                    <span className="badge bg-primary rounded-pill">2</span>
                    <div>
                      <strong>Set Priorities</strong>
                      <p className="small text-muted mb-0">
                        Use priority levels to help organize your workflow effectively.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-2">
                    <span className="badge bg-primary rounded-pill">3</span>
                    <div>
                      <strong>Add Due Dates</strong>
                      <p className="small text-muted mb-0">
                        Set realistic deadlines to keep your projects on track.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-2">
                    <span className="badge bg-primary rounded-pill">4</span>
                    <div>
                      <strong>Detailed Descriptions</strong>
                      <p className="small text-muted mb-0">
                        Include context, requirements, and acceptance criteria.
                      </p>
                    </div>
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