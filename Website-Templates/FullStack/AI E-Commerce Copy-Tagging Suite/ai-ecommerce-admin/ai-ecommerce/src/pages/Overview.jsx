import React from 'react';
import Header from '../components/Header';
import StatsOverview from '../components/StatsOverview';
import CostComparisonChart from '../components/CostComparisonChart';
import TopStoresTable from '../components/TopStoresTable';
import ImageToCopyLatencyChart from '../components/ImageToCopyLatencyChart';
import ApiCallAllocationCard from '../components/ApiCallAllocationCard';
import BackgroundJobsQueue from '../components/BackgroundJobsQueue';
import SystemAuditLogs from '../components/SystemAuditLogs';


export default function Overview() {
  return (
    <div className="admin-dashboard">

      <main className="dashboard-content">
        {/* Top Row: Stats Overview */}
        <section className="dashboard-section">
          <StatsOverview />
        </section>

        {/* Main Grid: Left column (Charts) & Right column (Side Cards) */}
        <div className="dashboard-grid">
          {/* Left Column */}
          <div className="grid-column left-column">
            <CostComparisonChart />
            <ImageToCopyLatencyChart />
          </div>

          {/* Right Column */}
          <div className="grid-column right-column">
            <TopStoresTable />
            <ApiCallAllocationCard />
            <BackgroundJobsQueue />
          </div>
        </div>

        {/* Bottom Row: Full-width Audit Logs Table */}
        <section className="dashboard-section">
          <SystemAuditLogs />
        </section>
      </main>
    </div>
  );
}