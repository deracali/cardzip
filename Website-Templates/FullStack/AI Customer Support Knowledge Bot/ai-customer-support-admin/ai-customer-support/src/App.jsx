import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import AiModelLogs from './pages/AiModelLogs'
import RevenueStripe from './pages/RevenueStripe'
import SystemHealth from './pages/SystemHealth'
import UsersSubscriptions from './pages/UsersSubscriptions'
import Settings from './pages/Settings'
import Login from './pages/Login'

import './App.css'

function App() {
  // Set default state to true to load Overview immediately
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [activeTab, setActiveTab] = useState('Overview')

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setActiveTab('Overview')
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'Overview':
        return <Overview />
      case 'AI Model Logs':
        return <AiModelLogs />
      case 'Revenue & Stripe':
        return <RevenueStripe />
      case 'System Health':
        return <SystemHealth />
      case 'Users & Subscriptions':
        return <UsersSubscriptions />
      case 'Settings':
        return <Settings />
      default:
        return <Overview />
    }
  }

  // 1. Show full-screen Login page when not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  // 2. Show main dashboard when authenticated
  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-wrapper">
        <Header onLogout={handleLogout} />
        <main className="dashboard-content">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App