import React, { useState } from 'react';
import { motion } from 'motion/react';
import BlueBlockLandingPage from './components/BlueBlockLandingPage';
import BlueBlockCommunityDashboard from './components/BlueBlockCommunityDashboard';
import FuturisticNGODashboard from './components/FuturisticNGODashboard';
import BlueBlockAdminDashboard from './components/BlueBlockAdminDashboard';
import BlueBlockTraderDashboard from './components/BlueBlockTraderDashboard';

export type UserRole = 'community' | 'ngo' | 'admin' | 'trader' | null;

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView('landing');
  };

  const renderDashboard = () => {
    switch (userRole) {
      case 'community':
        return <BlueBlockCommunityDashboard onLogout={handleLogout} />;
      case 'ngo':
        return <BlueBlockCommunityDashboard onLogout={handleLogout} />;
      case 'admin':
        return <BlueBlockAdminDashboard onLogout={handleLogout} />;
      case 'trader':
        return <BlueBlockTraderDashboard onLogout={handleLogout} />;
      default:
        return <BlueBlockLandingPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 min-h-screen"
      >
        {currentView === 'landing' ? (
          <BlueBlockLandingPage onLogin={handleLogin} />
        ) : (
          renderDashboard()
        )}
      </motion.div>
      
      {/* Background particle effect */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full pointer-events-none"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}