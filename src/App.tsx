import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import Dashboard from './components/dashboard/Dashboard';
import CustomerView from './components/customer/CustomerView';
import PolicyManagement from './components/policy/PolicyManagement';
import ClaimsManagement from './components/claims/ClaimsManagement';
import BrokersManagement from './components/brokers/BrokersManagement';
import AdminPanel from './components/admin/AdminPanel';
import SIUCommandCenter from './components/siu/SIUCommandCenter';
import Layout from './components/layout/Layout';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/customer/:id" element={<CustomerView />} />
                <Route path="/customers" element={<CustomerView />} />
               <Route path="/customer" element={<CustomerView />} />
                <Route path="/policies" element={<PolicyManagement />} />
                <Route path="/claims" element={<ClaimsManagement />} />
                <Route path="/brokers" element={<BrokersManagement />} />
                <Route path="/siu" element={<SIUCommandCenter />} />
                <Route path="/admin" element={<AdminPanel />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;