import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import LoadingAnimation from './pages/LoadingAnimation';
import Home from './pages/Home';
import PermanentParking from './pages/PermanentParking';
import TemporaryParking from './pages/TemporaryParking';
import Blueprint from './pages/Blueprint';
import CustomerDetails from './pages/CustomerDetails';
import BookingSummary from './pages/BookingSummary';
import PaymentOptions from './pages/PaymentOptions';
import BookingConfirmation from './pages/BookingConfirmation';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Route guards
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div style={{ textAlign: 'center', padding: '100px', color: '#64748b' }}>Verifying session...</div>;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return <div style={{ textAlign: 'center', padding: '100px', color: '#64748b' }}>Verifying role authorization...</div>;
  return isAuthenticated && user?.role === 'admin' ? children : <Navigate to="/" replace />;
};

const AppContent = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/loading" element={<LoadingAnimation />} />

          {/* User Protected Routes */}
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/booking/permanent" element={<ProtectedRoute><PermanentParking /></ProtectedRoute>} />
          <Route path="/booking/temporary" element={<ProtectedRoute><TemporaryParking /></ProtectedRoute>} />
          <Route path="/booking/blueprint" element={<ProtectedRoute><Blueprint /></ProtectedRoute>} />
          <Route path="/booking/details" element={<ProtectedRoute><CustomerDetails /></ProtectedRoute>} />
          <Route path="/booking/summary" element={<ProtectedRoute><BookingSummary /></ProtectedRoute>} />
          <Route path="/booking/payment" element={<ProtectedRoute><PaymentOptions /></ProtectedRoute>} />
          <Route path="/booking/confirmation" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

          {/* Wildcard Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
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
