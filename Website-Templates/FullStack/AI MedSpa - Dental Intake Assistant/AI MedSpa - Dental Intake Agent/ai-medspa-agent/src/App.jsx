import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Imports matching your actual pages directory
import ActiveQueuePage from './pages/ActiveQueuePage';
import AnalyticsPage from './pages/AnalyticsPage';
import AppointmentsPage from './pages/AppointmentsPage';
import CallbacksPage from './pages/CallbacksPage';
import InsurancePage from './pages/InsurancePage';
import LiveChatsPage from './pages/LiveChatsPage';
import Login from './pages/Login';
import Overview from './pages/Overview';

import './App.css';

function App() {
  // 1. Changed default starting tab to 'overview' so Overview is the main landing page
  const [activeTab, setActiveTab] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('overview');
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'overview':
      case 'Overview':
        return <Overview />;
      case 'live-chats':
        return <LiveChatsPage />;
      case 'callbacks':
        return <CallbacksPage />;
      case 'insurance-verification':
      case 'insurance':
        return <InsurancePage />;
      case 'appointments':
        return <AppointmentsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'active-queue':
        return <ActiveQueuePage />;
      default:
        return <Overview />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-wrapper">
        <Header onLogout={handleLogout} />
        {renderPage()}
      </div>
    </div>
  );
}

export default App;