import { useAuth0 } from '@auth0/auth0-react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Container, Alert } from 'react-bootstrap'
import { DashboardPage } from './pages/DashboardPage'
import { MyTasksPage } from './pages/MyTasksPage'
import { WelcomePage } from './components/WelcomePage'
import { Loading } from './components/auth/Loading'
import { NavBar } from './components/NavBar'
import { TaskProvider } from './context'
import './App.css'

function App() {
  const { isLoading, error, isAuthenticated } = useAuth0();

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger" className="text-center">
          <Alert.Heading>Authentication Error</Alert.Heading>
          <p>Something went wrong with authentication:</p>
          <p><strong>{error.message}</strong></p>
          <hr />
          <p className="mb-0">
            Please refresh the page or contact support if the problem persists.
          </p>
        </Alert>
      </Container>
    );
  }

  if (isLoading) {
    return <Loading />;
  }

  if (!isAuthenticated) {
    return <WelcomePage />;
  }

  return (
    <TaskProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/tasks" element={<MyTasksPage />} />
          <Route path="*" element={<DashboardPage />} />
        </Routes>
      </Router>
    </TaskProvider>
  );
}

export default App
