import React from 'react'
import ActiveSessionMonitor from '../components/ActiveSessionMonitor'
import AgentMetricsWidget from '../components/AgentMetricsWidget'

export default function Overview() {
  return (
    <div className="dashboard-grid">
      <div className="main-monitor-section">
        <ActiveSessionMonitor />
      </div>
      <div className="metrics-section">
        <AgentMetricsWidget />
      </div>
    </div>
  )
}