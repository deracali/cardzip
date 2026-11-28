import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import StatusBarFooter from './components/StatusBarFooter'

import BenefitsGuideStudio from './pages/BenefitsGuideStudio'
import ComplianceAuditorStudio from './pages/ComplianceAuditorStudio'
import CreateAgentPage from './pages/CreateAgentPage'
import Login from './pages/Login'
import Overview from './pages/Overview'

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
      case 'HR Onboarding Assistant':
      case 'Overview':
        return <Overview />
      case 'Benefits Guide AI':
      case 'BenefitsGuideStudio':
        return <BenefitsGuideStudio />
      case 'Compliance Auditor':
      case 'ComplianceAuditorStudio':
        return <ComplianceAuditorStudio />
      case '+ New':
      case 'Create Agent':
      case 'CreateAgentPage':
        return <CreateAgentPage />
      default:
        return <Overview />
    }
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
      {/* Header spans top full width */}
      <Header onLogout={handleLogout} />

      {/* Main body layout */}
      <div className="main-layout">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="dashboard-content">
          {renderPage()}
        </main>
      </div>

      {/* Bottom Status Bar Footer */}
      <StatusBarFooter />
    </div>
  )
}

export default App