import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Overview from './pages/Overview'
import ActionItemExtractorPage from './pages/ActionItemExtractorPage'
import CrmFollowUpSynthPage from './pages/CrmFollowUpSynthPage'
import ObjectionDetectorPage from './pages/ObjectionDetectorPage'
import TalkListenMonitorPage from './pages/TalkListenMonitorPage'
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
      case 'Action Item Extractor':
        return <ActionItemExtractorPage />
      case 'CRM Follow-Up Synth':
        return <CrmFollowUpSynthPage />
      case 'Objection Detector':
        return <ObjectionDetectorPage />
      case 'Talk / Listen / Monitor':
        return <TalkListenMonitorPage />
      case 'Settings':
        return <Settings />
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
       
        <main className="dashboard-content">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App