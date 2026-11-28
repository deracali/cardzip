import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import CatalogPage from './pages/CatalogPage'
import AICopyStudioPage from './pages/AICopyStudioPage'
import BulkTaggingPage from './pages/BulkTaggingPage'
import SyncQueuePage from './pages/SyncQueuePage'
import Settings from './pages/Settings'
import Login from './pages/Login'

import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [activeTab, setActiveTab] = useState('Store Overview')

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setActiveTab('Store Overview')
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'Store Overview':
        return <Overview />
      case 'Catalog & SKUs':
        return <CatalogPage />
      case 'AI Copy Studio':
        return <AICopyStudioPage />
      case 'Bulk Tagging':
        return <BulkTaggingPage />
      case 'Sync Queue':
        return <SyncQueuePage />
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