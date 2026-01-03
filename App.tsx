
import React, { useState, useEffect } from 'react';
import { User, UserRole, Ride, RideStatus } from './types';
import { MOCK_USER, MOCK_DRIVER, COLORS } from './constants';
import LandingPage from './views/LandingPage';
import AuthPage from './views/AuthPage';
import CustomerDashboard from './views/CustomerDashboard';
import DriverDashboard from './views/DriverDashboard';
import AdminDashboard from './views/AdminDashboard';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'LANDING' | 'AUTH' | 'DASHBOARD' | 'ADMIN'>('LANDING');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setCurrentView('AUTH');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'ADMIN') {
        setCurrentView('ADMIN');
    } else {
        setCurrentView('DASHBOARD');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('LANDING');
    setSelectedRole(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentView === 'LANDING' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LandingPage onSelectRole={handleSelectRole} />
          </motion.div>
        )}

        {currentView === 'AUTH' && (
          <motion.div
            key="auth"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
          >
            <AuthPage 
              role={selectedRole!} 
              onBack={() => setCurrentView('LANDING')} 
              onLogin={handleLogin} 
            />
          </motion.div>
        )}

        {currentView === 'DASHBOARD' && currentUser && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full"
          >
            {currentUser.role === 'CUSTOMER' ? (
              <CustomerDashboard user={currentUser} onLogout={handleLogout} />
            ) : (
              <DriverDashboard user={currentUser} onLogout={handleLogout} />
            )}
          </motion.div>
        )}

        {currentView === 'ADMIN' && currentUser && (
          <motion.div
            key="admin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <AdminDashboard user={currentUser} onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
