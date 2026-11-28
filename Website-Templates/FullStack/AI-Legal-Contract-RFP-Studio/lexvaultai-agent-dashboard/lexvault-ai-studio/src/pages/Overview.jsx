import React from 'react'
import StatsOverview from '../components/StatsOverview'
import ActiveRfpWorkspace from '../components/ActiveRfpWorkspace'
import KnowledgeVault from '../components/KnowledgeVault'
import PendingApprovals from '../components/PendingApprovals'

export default function Overview() {
  return (
    <div className="overview-container">
      <StatsOverview />
      
      <div className="dashboard-grid">
        <div className="main-content">
          <ActiveRfpWorkspace />
        </div>
        
        <aside className="sidebar-content">
          <KnowledgeVault />
          <PendingApprovals />
        </aside>
      </div>
    </div>
  )
}