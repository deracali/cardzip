import React from 'react'

export default function Header({ 
  breadcrumb = { path: 'studio / agents /', current: 'objection-detector-v2.4' },
  systemStatus = 'All systems operational' 
}) {
  return (
    <header className="app-header">
      {/* Left Breadcrumb */}
      <div className="breadcrumb-wrapper">
        <span className="breadcrumb-path">{breadcrumb.path}</span>
        <span className="breadcrumb-current">{breadcrumb.current}</span>
      </div>

      {/* Right System Status */}
      <div className="header-status-pill">
        <span className="status-dot"></span>
        <span className="status-text">{systemStatus}</span>
      </div>
    </header>
  )
}