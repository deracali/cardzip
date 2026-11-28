import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import ActiveRFPs from './pages/ActiveRFPs'
import KnowledgeVault from './pages/Knowledge-vault'
import ReviewApproval from './pages/Review-approval'
import ExportHistory from './pages/ExportHistory'
import Settings from './pages/Settings'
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
      case 'Active RFPs':
        return <ActiveRFPs />
      case 'Knowledge Vault':
        return <KnowledgeVault />
      case 'Review & Approval':
        return <ReviewApproval />
      case 'Export History':
        return <ExportHistory />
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