import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { LoginButton, SignUpButton } from './auth/LoginButton';

export const WelcomePage: React.FC = () => {
  return (
    <div className="min-vh-100 bg-light">
      {/* Hero Section */}
      <div className="bg-primary text-white py-5">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h1 className="display-4 fw-bold mb-4">
                📋 Welcome to Task Manager
              </h1>
              <p className="lead mb-4">
                Organize your tasks, boost your productivity, and achieve your goals 
                with our intuitive task management application.
              </p>
              <div className="d-flex gap-3 justify-content-center">
                <SignUpButton />
                <LoginButton />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold text-primary mb-4">Why Choose Our Task Manager?</h2>
          </Col>
        </Row>
        
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="mb-3">
                  <span className="display-4">✨</span>
                </div>
                <h5 className="fw-bold">Easy to Use</h5>
                <p className="text-muted">
                  Intuitive interface that makes task management a breeze. 
                  No learning curve required.
                </p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4}>
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="mb-3">
                  <span className="display-4">🔒</span>
                </div>
                <h5 className="fw-bold">Secure & Private</h5>
                <p className="text-muted">
                  Your tasks are protected with enterprise-grade security. 
                  Only you can access your data.
                </p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4}>
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="mb-3">
                  <span className="display-4">📊</span>
                </div>
                <h5 className="fw-bold">Track Progress</h5>
                <p className="text-muted">
                  Monitor your productivity with detailed analytics and 
                  progress tracking features.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Features List */}
      <div className="bg-white py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <h3 className="text-center fw-bold mb-4">Everything you need to stay organized</h3>
              <Row className="g-3">
                <Col md={6}>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="rounded-pill">
                      ✓
                    </Badge>
                    <span>Create and organize tasks</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="rounded-pill">
                      ✓
                    </Badge>
                    <span>Set priorities and due dates</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="rounded-pill">
                      ✓
                    </Badge>
                    <span>Track task status and progress</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="rounded-pill">
                      ✓
                    </Badge>
                    <span>Export and import task data</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="rounded-pill">
                      ✓
                    </Badge>
                    <span>Responsive design for all devices</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="primary" className="rounded-pill">
                      ✓
                    </Badge>
                    <span>Secure user authentication</span>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Call to Action */}
      <div className="bg-primary text-white py-5">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={6}>
              <h3 className="fw-bold mb-3">Ready to get organized?</h3>
              <p className="mb-4">
                Join thousands of users who have already improved their productivity 
                with our task management solution.
              </p>
              <div className="d-flex gap-3 justify-content-center">
                <SignUpButton />
                <LoginButton />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <Container>
          <Row>
            <Col className="text-center">
              <p className="mb-0">
                &copy; 2025 Task Manager. Built with ❤️ using React & TypeScript.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};