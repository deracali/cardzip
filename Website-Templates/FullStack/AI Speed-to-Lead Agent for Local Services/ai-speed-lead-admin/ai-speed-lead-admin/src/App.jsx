import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

// Imports matching your actual pages directory structure
import Overview from './pages/Overview'
import Tenants from './pages/Tenants'
import UsageInfrastructureCosts from './pages/UsageInfrastructureCosts'
import Queue from './pages/Queue'
import AuditCallLogs from './pages/AuditCallLogs'
import Billing from './pages/Billing'
import VisionLLMUsage from './pages/VisionLLMUsage'
import Login from './pages/Login'

import './App.css'

function App() {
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
      case 'Dashboard':
        return <Overview />
      case 'Tenants':
        return <Tenants />
      case 'Costs':
      case 'Usage & Infrastructure Costs':
        return <UsageInfrastructureCosts />
      case 'Queue':
      case 'API Queue':
        return <Queue />
      case 'Logs':
      case 'Audit Call Logs':
        return <AuditCallLogs />
      case 'Billing':
        return <Billing />
      case 'Vision & LLM':
      case 'Vision LLM Usage':
        return <VisionLLMUsage />
      default:
        return <Overview />
    }
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-wrapper">
        <Header onLogout={handleLogout} />
        {renderPage()}
      </div>
    </div>
  )
}

export default App