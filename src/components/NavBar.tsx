import React from 'react';
import { Navbar, Nav, Button, Container } from 'react-bootstrap';
import { useAuth0 } from '@auth0/auth0-react';
import { Link, useLocation } from 'react-router-dom';
import { LogoutButton } from './auth/LogoutButton';
import { UserProfile } from './auth/UserProfile';

export const NavBar: React.FC = () => {
  const { user, isLoading } = useAuth0();
  const location = useLocation();

  if (isLoading) {
    return (
      <Navbar bg="primary" variant="dark" expand="lg" fixed="top" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand className="fw-bold">📋 Task Manager</Navbar.Brand>
        </Container>
      </Navbar>
    );
  }

  return (
    <Navbar 
      bg="primary" 
      variant="dark" 
      expand="lg" 
      fixed="top"
      className="shadow-sm"
      style={{
        background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%) !important'
      }}
    >
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center">
          📋 Task Manager
          {user && (
            <span className="ms-3 small badge bg-success">
              Welcome, {user.given_name || user.name?.split(' ')[0] || 'User'}!
            </span>
          )}
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={`fw-semibold ${location.pathname === '/' ? 'active' : ''}`}
            >
              🏠 Dashboard
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/tasks" 
              className={`fw-semibold ${location.pathname === '/tasks' ? 'active' : ''}`}
            >
              📝 My Tasks
            </Nav.Link>
          </Nav>
          
          <Nav className="d-flex align-items-center gap-2">
            {/* Quick Create Task Button */}
            <Link to="/tasks?action=create" className="text-decoration-none">
              <Button 
                variant="success" 
                size="sm"
                className="fw-semibold"
              >
                ➕ New Task
              </Button>
            </Link>
            
            {/* User Profile and Logout */}
            <UserProfile />
            <LogoutButton />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};