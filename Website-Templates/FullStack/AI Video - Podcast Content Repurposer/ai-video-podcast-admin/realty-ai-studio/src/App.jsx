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
import WorkspacePage from './pages/WorkspacePage'
import { recordAudit } from './services/workspace'

import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('remixai.admin.session.v1') === 'active')
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem('remixai.admin.activeTab.v1') || 'Overview')

  const handleLogin = () => {
    localStorage.setItem('remixai.admin.session.v1', 'active')
    if (!localStorage.getItem('remixai.admin.email.v1')) localStorage.setItem('remixai.admin.email.v1', 'admin@remixai.local')
    setIsAuthenticated(true)
    recordAudit('Admin signed in', 'Admin console')
  }

  const handleLogout = () => {
    localStorage.removeItem('remixai.admin.session.v1')
    recordAudit('Admin signed out', 'Admin console')
    setIsAuthenticated(false)
    setActiveTab('Overview')
  }

  const selectTab = (tab) => {
    localStorage.setItem('remixai.admin.activeTab.v1', tab)
    setActiveTab(tab)
  }

  const renderPage = () => {
    if (['Content Review', 'Processing Queue', 'Creator Management', 'Model Registry', 'Integrations', 'Usage & Billing', 'Audit Log', 'Platform Settings'].includes(activeTab)) {
      return <WorkspacePage page={activeTab} />
    }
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
      <Sidebar activeTab={activeTab} setActiveTab={selectTab} />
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