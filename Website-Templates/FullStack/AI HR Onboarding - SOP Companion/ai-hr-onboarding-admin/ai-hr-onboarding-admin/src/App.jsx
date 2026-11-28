import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import AddConnector from './pages/AddConnector'
import AccessControl from './pages/AccessControl'
import AuditLogs from './pages/AuditLogs'
import DocumentManager from './pages/DocumentManager'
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
      case 'Add Connector':
        return <AddConnector />
      case 'Audit Logs':
        return <AuditLogs />
      case 'Access Controls':
        return <AccessControl />
      case 'Document Manager':
        return <DocumentManager />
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