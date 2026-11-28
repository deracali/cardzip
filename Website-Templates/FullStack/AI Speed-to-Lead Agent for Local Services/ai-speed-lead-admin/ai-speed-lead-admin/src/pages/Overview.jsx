import React from 'react';
import StatsOverview from '../components/StatsOverview';
import UsageInfrastructureCosts from '../components/UsageInfrastructureCosts';
import LeadBridgeLatency from '../components/LeadBridgeLatency';
import TopTenants from '../components/TopTenants';
import WebhookHealth from '../components/WebhookHealth';
import AuditCallLogs from '../components/AuditCallLogs';

export default function Overview() {
  return (
    <div className="overview-page">
      {/* Top Row: Key Metrics */}
      <section className="dashboard-section">
        <StatsOverview />
      </section>

      {/* Main Grid: Left Column (Analytics Charts) & Right Column (Tables & Health) */}
      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="grid-column left-column">
          <UsageInfrastructureCosts />
          <LeadBridgeLatency />
        </div>

        {/* Right Column */}
        <div className="grid-column right-column">
          <TopTenants />
          <WebhookHealth />
        </div>
      </div>

      {/* Bottom Row: Call & Audit Logs */}
      <section className="dashboard-section">
        <AuditCallLogs />
      </section>
    </div>
  );
}