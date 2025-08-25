import { Routes, Route, Navigate, useLocation } from 'react-router';
import { AppShell, LoadingOverlay } from '@mantine/core';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Header } from './components/Header';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { MovieWatchPage } from './pages/MovieWatchPage';
import { SubscriptionPage } from './pages/SubscriptionPage';

// Separate component to use the useAuth hook
const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  if (loading) {
    return <LoadingOverlay visible={true} />;
  }

  return (
    <AppShell
      header={isLoginPage ? undefined : { height: 60 }}
      padding="md"
    >
      {!isLoginPage && (
        <AppShell.Header>
          <Header />
        </AppShell.Header>
      )}

      <AppShell.Main>
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : <LoginPage />
            } 
          />
          <Route 
            path="/" 
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/home" 
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/movie/:id" 
            element={
              <ProtectedRoute>
                <MovieWatchPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/subscription" 
            element={
              <ProtectedRoute>
                <SubscriptionPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
