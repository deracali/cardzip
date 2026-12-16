import React, { useState } from 'react'

const pages = ['Overview', 'Clip Queue', 'Prompt Studio', 'Guardrails', 'Activity Log']

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false)

  const selectPage = (page) => {
    setActiveTab(page)
    setIsOpen(false)
  }

  return (
    <>
      <div className="mobile-header">
        <div className="brand">
          <div className="logo-badge">R</div>
          <div className="brand-info">
            <h2>RemixAI Agent Ops</h2>
            <span className="sub-status"><span className="live-dot" />Local demo workspace</span>
          </div>
        </div>
        <button className="hamburger" type="button" aria-label="Toggle navigation" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="logo-badge">R</div>
          <div className="brand-info">
            <h2>RemixAI Agent Ops</h2>
            <span className="sub-status"><span className="live-dot" />Operator workspace</span>
          </div>
        </div>
        <nav className="agent-nav" aria-label="Agent operations">
          <span className="agent-nav-title">WORKSPACE</span>
          {pages.map((page) => (
            <button
              key={page}
              type="button"
              className={`agent-nav-item ${activeTab === page ? 'active' : ''}`}
              onClick={() => selectPage(page)}
            >
              <span className="agent-nav-mark">{page === 'Overview' ? '⌂' : page === 'Clip Queue' ? '▤' : page === 'Prompt Studio' ? '✎' : page === 'Guardrails' ? '◇' : '◷'}</span>
              {page}
            </button>
          ))}
        </nav>
        <div className="agent-sidebar-note">
          <strong>Human review stays in control</strong>
          <p>Queue approvals and guardrail settings in this demo are saved in this browser.</p>
        </div>
      </aside>
    </>
  )
}
