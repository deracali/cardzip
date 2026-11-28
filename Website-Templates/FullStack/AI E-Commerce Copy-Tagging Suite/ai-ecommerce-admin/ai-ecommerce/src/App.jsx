import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import RevenueOperations from './pages/RevenueOperations'
import VisionLLMUsage from './pages/VisionLLMUsage'
import ShopifyApiQueue from './pages/ShopifyApiQueue'
import Tenants from './pages/Tenants'
import Billing from './pages/Billing'
import Login from './pages/Login'

import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [activeTab, setActiveTab] = useState('Dashboard')

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setActiveTab('Dashboard')
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <Overview />
      case 'SaaS Revenue':
        return <RevenueOperations />
      case 'Vision & LLM Usage':
        return <VisionLLMUsage />
      case 'Shopify API Queue':
        return <ShopifyApiQueue />
      case 'Tenants':
        return <Tenants />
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