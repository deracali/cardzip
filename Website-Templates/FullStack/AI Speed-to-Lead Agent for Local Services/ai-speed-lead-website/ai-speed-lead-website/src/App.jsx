import React, { useState } from 'react'
import Overview from './pages/Overview'
import Login from './pages/Login'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  // Show full-screen Login page when not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  // Show Overview page when authenticated
  return (
    <div className="app-container">
      <Overview />
    </div>
  )
}

export default App