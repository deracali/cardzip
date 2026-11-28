import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

// Pages matching your project structure
import AIModelsPromptRules from './pages/AIModelsPromptRules'
import AuditLogsCompliance from './pages/AuditLogsCompliance'
import BillingCredits from './pages/BillingCredits'
import BillingInfrastructure from './pages/BillingInfrastructure'
import IntegrationsWebhooks from './pages/IntegrationsWebhooks'
import Login from './pages/Login'
import Overview from './pages/Overview'
import TeamAnalytics from './pages/TeamAnalytics'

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
      case 'Team Analytics & Call Intelligence':
      case 'Team Analytics':
        return <TeamAnalytics />
      case 'AI Models & Prompt Rules':
        return <AIModelsPromptRules />
      case 'Integrations & Webhooks':
        return <IntegrationsWebhooks />
      case 'Audit Logs & Compliance':
        return <AuditLogsCompliance />
      case 'Billing & Infrastructure':
        return <BillingInfrastructure />
      case 'Billing & Credits':
        return <BillingCredits />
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