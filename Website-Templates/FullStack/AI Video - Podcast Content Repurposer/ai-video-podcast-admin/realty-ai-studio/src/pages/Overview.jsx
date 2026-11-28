import React from 'react'
import StatsOverview from '../components/StatsOverview'
import AIModelInfrastructure from '../components/AIModelInfrastructure'
import TenantUsageQueue from '../components/TenantUsageQueue'

export default function Overview({ 
  logs = [], 
  recentListings = [], 
  subscribers = [], 
  metrics = {} 
}) {
  return (
    <div className="overview-layout flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
   
      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
  
        <main className="p-6 space-y-6">
          {/* Main Key Performance & System Metrics */}
          <StatsOverview metrics={metrics} />

          {/* Core AI Infrastructure & Telemetry Monitoring */}
          <AIModelInfrastructure 
            logs={logs} 
            metrics={metrics} 
          />

          {/* Active Tenant Processing & Usage Queue */}
          <TenantUsageQueue 
            listings={recentListings} 
            subscribers={subscribers} 
          />
        </main>
      </div>
    </div>
  )
}