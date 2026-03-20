import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Toaster } from 'sonner';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboard from './pages/AdminDashboard';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin } = useApp();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
}

function OnboardingGuard({ children }) {
  const { isAuthenticated, onboardingComplete, isAdmin } = useApp();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (isAdmin) return <Navigate to="/admin" replace />;
  if (!onboardingComplete) return <Navigate to="/onboarding" replace />;
  return children;
}

function AppRoutes() {
  const { isAuthenticated, onboardingComplete, isAdmin } = useApp();

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          isAuthenticated
            ? (isAdmin ? <Navigate to="/admin" /> : (onboardingComplete ? <Navigate to="/dashboard" /> : <Navigate to="/onboarding" />))
            : <AuthPage />
        }
      />
      <Route
        path="/onboarding"
        element={
          isAuthenticated
            ? (isAdmin ? <Navigate to="/admin" replace /> : (onboardingComplete ? <Navigate to="/dashboard" replace /> : <OnboardingPage />))
            : <Navigate to="/auth" replace />
        }
      />
      <Route
        path="/dashboard"
        element={
          <OnboardingGuard>
            <DashboardPage />
          </OnboardingGuard>
        }
      />
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route path="*" element={<Navigate to={isAuthenticated ? (isAdmin ? '/admin' : '/dashboard') : '/auth'} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Toaster
          richColors
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
            },
          }}
        />
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
