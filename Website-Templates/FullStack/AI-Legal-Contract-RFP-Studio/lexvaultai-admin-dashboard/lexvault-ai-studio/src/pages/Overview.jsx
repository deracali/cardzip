import React from 'react'
import Header from '../components/Header'
import StatsOverview from '../components/StatsOverview'
import TokenCostAnalyticsChart from '../components/TokenCostAnalyticsChart'
import TopAccountsList from '../components/TopAccountsList'
import LatencyParsingPerformanceChart from '../components/LatencyParsingPerformanceChart'
import VectorDBHealthCard from '../components/VectorDBHealthCard'
import ComplianceAuditTrailTable from '../components/ComplianceAuditTrailTable'

export default function Overview() {
  return (
    <div className="admin-dashboard">
  
      <div className="dashboard-grid grid-1">
        <StatsOverview />
      </div>

      <div className="dashboard-grid grid-main">
        <TokenCostAnalyticsChart />
        <TopAccountsList />
      </div>

      <div className="dashboard-grid grid-secondary">
        <LatencyParsingPerformanceChart />
        <VectorDBHealthCard />
      </div>

      <div className="dashboard-grid grid-1">
        <ComplianceAuditTrailTable />
      </div>
    </div>
  )
}