import React from 'react'
import StatsOverview from '../components/StatsOverview'
import CostBreakdownChart from '../components/CostBreakdownChart'
import LatencyConnectionMetrics from '../components/LatencyConnectionMetrics'
import TopTenantsTable from '../components/TopTenantsTable'
import WebhookUptimeMonitor from '../components/WebhookUptimeMonitor'
import AuditLogsTable from '../components/AuditLogsTable'


export default function Overview() {
  return (
    <div className="overview-container">
      {/* Top 4 Stat Cards */}
      <div className="stats-wrapper">
        <StatsOverview />
      </div>

      {/* Main 2-Column Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Left Column Cards */}
        <div className="dashboard-column">
          <CostBreakdownChart />
          <LatencyConnectionMetrics />
        </div>

        {/* Right Column Cards */}
        <div className="dashboard-column">
          <TopTenantsTable />
          <WebhookUptimeMonitor />
        </div>
      </div>

      {/* Full Width Bottom Audit Log Section */}
      <div className="dashboard-bottom">
        <AuditLogsTable />
      </div>
    </div>
  )
}