import React from 'react'
import StatsOverview from '../components/StatsOverview'
import IngestionHub from '../components/IngestionHub'
import KnowledgeGaps from '../components/KnowledgeGaps'
import IngestedDocuments from '../components/IngestedDocuments'
import AccessMatrix from '../components/AccessMatrix'



export default function Overview() {
  return (
    <div className="overview-container">
      {/* 1. Top Row: 4 Metric Cards */}
      <div className="overview-top-row">
        <StatsOverview />
      </div>

      {/* 2. Main Dashboard Content Grid (2 Columns: Left Main, Right Sidebar) */}
      <div className="overview-main-grid">
        {/* Left Column (Ingestion Hub & Ingested Documents Table) */}
        <div className="overview-left-col">
          <IngestionHub />
          <IngestedDocuments />
        </div>

        {/* Right Column (Knowledge Gaps & Access Matrix) */}
        <div className="overview-right-col">
          <KnowledgeGaps />
          <AccessMatrix />
        </div>
      </div>
    </div>
  )
}