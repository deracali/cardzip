import React, { useState } from 'react'
import Header from './components/Header'
import Overview from './pages/Overview'
import ServicesPage from './pages/ServicesPage'
import ApproachPage from './pages/ApproachPage'
import AboutUsPage from './pages/AboutUsPage'
import ReviewsPage from './pages/ReviewsPage'
import Login from './pages/Login'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [activeTab, setActiveTab] = useState('ai-portal')

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleSelectTab = (tab) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Show full-screen Login page when not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  // Active page renderer based on activeTab state
  const renderActivePage = () => {
    switch (activeTab) {
      case 'services':
        return <ServicesPage />
      case 'approach':
        return <ApproachPage />
      case 'about':
        return <AboutUsPage />
      case 'reviews':
        return <ReviewsPage />
      case 'ai-portal':
      default:
        return <Overview />
    }
  }

  return (
    <div className="app-container">
      {/* Dynamic Header controlling active navigation */}
      <Header 
        currentTab={activeTab} 
        onSelectTab={handleSelectTab} 
      />

      {/* Dynamic Main Page Content */}
      <main className="app-main-content">
        {renderActivePage()}
      </main>
    </div>
  )
}

export default App