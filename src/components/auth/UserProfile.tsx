import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Dropdown, Image } from 'react-bootstrap';

export const UserProfile: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading || !isAuthenticated || !user) {
    return null;
  }

  return (
    <Dropdown align="end">
      <Dropdown.Toggle 
        variant="outline-light" 
        id="user-dropdown"
        className="d-flex align-items-center border-0"
      >
        <Image 
          src={user.picture || 'https://via.placeholder.com/32'} 
          alt={user.name || 'User'} 
          width="32" 
          height="32" 
          roundedCircle 
          className="me-2"
        />
        <span className="d-none d-md-inline">
          {user.name || user.email}
        </span>
      </Dropdown.Toggle>
      
      <Dropdown.Menu>
        <Dropdown.Item disabled className="text-center">
          <Image 
            src={user.picture || 'https://via.placeholder.com/48'} 
            alt={user.name || 'User'} 
            width="48" 
            height="48" 
            roundedCircle 
            className="mb-2"
          />
          <div>
            <strong>{user.name || 'User'}</strong><br />
            <small className="text-muted">{user.email}</small>
          </div>
        </Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item className="text-muted small">
          Joined: {user.updated_at ? new Date(user.updated_at).toLocaleDateString() : 'Recently'}
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};