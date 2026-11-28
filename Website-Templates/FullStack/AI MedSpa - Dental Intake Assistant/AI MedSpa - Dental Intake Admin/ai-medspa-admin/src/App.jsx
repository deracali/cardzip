import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import AiTriagePage from './pages/AiTriagePage'
import AnalyticsPage from './pages/AnalyticsPage'
import PatientServicesAnalyticsPage from './pages/PatientServicesAnalyticsPage' // assuming Patients tab component name
import SchedulePage from './pages/SchedulePage'
import ServicesPage from './pages/ServicesPage'
import SettingsPage from './pages/SettingsPage'
import Login from './pages/Login'

import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setActiveTab('overview')
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />
      case 'ai-triage':
        return <AiTriagePage />
      case 'schedule':
        return <SchedulePage />
      case 'patients':
        return <PatientServicesAnalyticsPage />
      case 'services':
        return <ServicesPage />
      case 'analytics':
        return <AnalyticsPage />
      case 'settings':
        return <SettingsPage />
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