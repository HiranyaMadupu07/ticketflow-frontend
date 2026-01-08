import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Topbar from './Topbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useAuth } from '@/context/AuthContext';

interface DashboardLayoutProps {
  requiredRole?: 'client' | 'admin';
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ requiredRole }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/client/dashboard'} replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Topbar />
      <Sidebar />
      <main className="flex-1 ml-64 pt-16 p-6">
        <div className="animate-fade-in">
          <Outlet />
        </div>
      </main>
      <div className="ml-64">
        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
