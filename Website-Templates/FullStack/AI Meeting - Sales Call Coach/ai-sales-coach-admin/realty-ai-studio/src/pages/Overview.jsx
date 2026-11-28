import React from 'react'
import StatsOverview from '../components/StatsOverview'
import LiveCallQueueTable from '../components/LiveCallQueueTable'
import IntegrationWebhooks from '../components/IntegrationWebhooks'
import AIModelLatency from '../components/AIModelLatency'
import ComplianceStatus from '../components/ComplianceStatus'
import SystemActivityFeed from '../components/SystemActivityFeed'

export default function Overview() {
  return (
    <div className="overview-dashboard">
      <StatsOverview />

      <div className="overview-main-grid">
        <div className="left-panel">
          <LiveCallQueueTable />
        </div>

        <div className="right-panel">
          <IntegrationWebhooks />
          <AIModelLatency />
          <ComplianceStatus />
        </div>
      </div>

      <SystemActivityFeed />
    </div>
  )
}