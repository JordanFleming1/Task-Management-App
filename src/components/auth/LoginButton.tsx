import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Button } from 'react-bootstrap';

export const LoginButton: React.FC = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  if (isLoading || isAuthenticated) {
    return null;
  }

  return (
    <Button 
      variant="primary" 
      onClick={() => loginWithRedirect()}
      className="me-2"
    >
      🔐 Log In
    </Button>
  );
};

export const SignUpButton: React.FC = () => {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  if (isLoading || isAuthenticated) {
    return null;
  }

  return (
    <Button 
      variant="success" 
      onClick={() => loginWithRedirect({
        authorizationParams: {
          screen_hint: 'signup' // This tells Auth0 to show signup form
        }
      })}
    >
      📝 Sign Up
    </Button>
  );
};