import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Button } from 'react-bootstrap';

export const LogoutButton: React.FC = () => {
  const { logout, isAuthenticated, isLoading } = useAuth0();

  if (isLoading || !isAuthenticated) {
    return null;
  }

  return (
    <Button 
      variant="outline-danger" 
      size="sm"
      onClick={() => logout({ 
        logoutParams: { 
          returnTo: window.location.origin 
        } 
      })}
    >
      🚪 Log Out
    </Button>
  );
};