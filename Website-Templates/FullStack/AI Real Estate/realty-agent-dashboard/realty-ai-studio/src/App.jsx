import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import ActiveListings from './pages/ActiveListings'
import SocialStudio from './pages/SocialStudio'
import MediaLibrary from './pages/MediaLibrary'
import BillingCredits from './pages/BillingCredits'
import Login from './pages/Login'
import Settings from './pages/Settings'

import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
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
      case 'Active Listings':
        return <ActiveListings />
      case 'Social Studio':
        return <SocialStudio />
      case 'Media Library':
        return <MediaLibrary />
      case 'Billing & Credits':
        return <BillingCredits />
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