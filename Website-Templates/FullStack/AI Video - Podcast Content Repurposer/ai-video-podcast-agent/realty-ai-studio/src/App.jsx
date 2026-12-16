import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import WorkspacePage from './pages/WorkspacePage'
import { recordAgentActivity } from './services/workspace'

import Login from './pages/Login'


import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('remixai.agent.session.v1') === 'active')
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem('remixai.agent.activeTab.v1') || 'Overview')

  const handleLogin = () => {
    localStorage.setItem('remixai.agent.session.v1', 'active')
    recordAgentActivity('Agent operator signed in', 'Agent workspace')
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('remixai.agent.session.v1')
    recordAgentActivity('Agent operator signed out', 'Agent workspace')
    setIsAuthenticated(false)
    setActiveTab('Overview')
  }

  const selectTab = (tab) => {
    localStorage.setItem('remixai.agent.activeTab.v1', tab)
    setActiveTab(tab)
  }

  const renderPage = () => {
    if (activeTab !== 'Overview') return <WorkspacePage page={activeTab} />
    switch (activeTab) {
      case 'Overview':
        return <Overview />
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