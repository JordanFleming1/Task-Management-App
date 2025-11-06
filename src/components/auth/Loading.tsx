import React from 'react';
import { Spinner, Container, Row, Col } from 'react-bootstrap';

export const Loading: React.FC = () => (
  <Container className="d-flex justify-content-center align-items-center min-vh-100">
    <Row>
      <Col className="text-center">
        <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
        <p className="mt-3 text-muted">Loading your tasks...</p>
      </Col>
    </Row>
  </Container>
);