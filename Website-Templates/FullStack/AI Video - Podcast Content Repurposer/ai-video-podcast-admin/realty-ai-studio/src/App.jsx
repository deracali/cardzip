import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

// Page Imports derived from the project structure
import Overview from './pages/Overview'
import AIModelsPromptsPage from './pages/AIModelsPromptsPage'
import ApiKeysPage from './pages/ApiKeysPage'
import AuditLogsPage from './pages/AuditLogsPage'
import BillingRevenuePage from './pages/BillingRevenuePage'
import InfrastructureUsagePage from './pages/InfrastructureUsagePage'
import Login from './pages/Login'
import RunbooksPage from './pages/RunbooksPage'
import Settings from './pages/Settings'
import TenantManagementPage from './pages/TenantManagementPage'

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
      case 'AI Models & Prompts':
        return <AIModelsPromptsPage />
      case 'API Keys':
        return <ApiKeysPage />
      case 'Audit Logs':
        return <AuditLogsPage />
      case 'Billing & Revenue':
        return <BillingRevenuePage />
      case 'Infrastructure & Usage':
        return <InfrastructureUsagePage />
      case 'Runbooks':
        return <RunbooksPage />
      case 'Settings':
        return <Settings />
      case 'Tenant Management':
        return <TenantManagementPage />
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