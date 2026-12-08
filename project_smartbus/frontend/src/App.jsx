import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './Context/AuthContext';
import { BusProvider } from './Context/BusContext';
import LoadingSpinner from './Components/LoadingSpinner';
import ProtectedRoute from './Components/ProtectedRoute';

// Page-level code splitting with React.lazy()
const PassengerHome = lazy(() => import('./Pages/PassengerHome'));
const BusSearchPage = lazy(() => import('./Pages/BusSearchPage'));
const BusDetailsPage = lazy(() => import('./Pages/BusDetailsPage'));
const LoginPage = lazy(() => import('./Pages/LoginPage'));
const ConductorDashboard = lazy(() => import('./Pages/ConductorDashboard'));
const DriverDashboard = lazy(() => import('./Pages/DriverDashboard'));
const AdminDashboard = lazy(() => import('./Pages/AdminDashboard'));

/**
 * Root SmartBus Application with role-based code splitting and shared Context providers.
 */
const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BusProvider>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<PassengerHome />} />
              <Route path="/search" element={<BusSearchPage />} />
              <Route path="/bus/:id" element={<BusDetailsPage />} />
              <Route path="/login" element={<LoginPage />} />

              <Route
                path="/conductor"
                element={
                  <ProtectedRoute allowedRoles={['conductor', 'admin']}>
                    <ConductorDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/driver"
                element={
                  <ProtectedRoute allowedRoles={['driver', 'admin']}>
                    <DriverDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BusProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
