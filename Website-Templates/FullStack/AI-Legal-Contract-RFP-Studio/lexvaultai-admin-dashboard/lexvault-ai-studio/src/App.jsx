import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import SaaSMetrics from './pages/SaaSMetrics'
import AiAndTokens from './pages/AiAndTokens'
import VaultHealth from './pages/VaultHealth'
import AuditLogs from './pages/AuditLogs'
import Billing from './pages/Billing'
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
        return <Overview />
      case 'SaaS Metrics':
        return <SaaSMetrics />
      case 'AI & Tokens':
        return <AiAndTokens />
      case 'Vault Health':
        return <VaultHealth />
      case 'Audit Logs':
        return <AuditLogs />
      case 'Billing':
        return <Billing />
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
        <main className="dashboard-content">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App