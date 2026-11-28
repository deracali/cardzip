import React, { useState } from 'react';
import StatsOverview from '../components/StatsOverview';
import LiveCallQueueTable from '../components/LiveCallQueueTable';
import AIModelLatency from '../components/AIModelLatency';
import IntegrationWebhooks from '../components/IntegrationWebhooks';
import ComplianceStatus from '../components/ComplianceStatus';
import SystemActivityFeed from '../components/SystemActivityFeed';


export default function TeamAnalytics() {
  const [timeRange, setTimeRange] = useState('Last 30 Days');
  const [repFilter, setRepFilter] = useState('All');
  const [objectionFilter, setObjectionFilter] = useState('All');

  return (
    <div className="team-analytics-page">
      {/* Top Bar / Controls Header */}
      <div className="analytics-header">
        <div>
          <h1 className="page-title">Team Analytics & Call Intelligence</h1>
          <p className="page-subtitle">
            Real-time call tracking, objection analysis, and AI coaching metrics
          </p>
        </div>

        <div className="header-actions">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="select-dropdown"
          >
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Quarter to Date">Quarter to Date</option>
          </select>

          <button className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export Analytics PDF
          </button>
        </div>
      </div>

      {/* KPI Stats Overview */}
      <StatsOverview />

      {/* Main Grid: Queue Table & Right Intelligence Widgets */}
      <div className="analytics-main-grid">
        <div className="left-analytics-panel">
          <LiveCallQueueTable />
        </div>

        <div className="right-analytics-panel">
          <AIModelLatency />
          <IntegrationWebhooks />
          <ComplianceStatus />
        </div>
      </div>

      {/* Bottom Live Streaming Activity Feed */}
      <SystemActivityFeed />
    </div>
  );
}