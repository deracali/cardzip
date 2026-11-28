import React from 'react';
import StatsOverview from '../components/StatsOverview';
import QueueList from '../components/QueueList';
import ChatPanel from '../components/ChatPanel';
import PatientDetailsPanel from '../components/PatientDetailsPanel';


export default function Overview() {
  return (
    <div className="overview-page">
      {/* Top Row: Metric Summary Cards */}
      <section className="stats-section">
        <StatsOverview />
      </section>

      {/* Main 3-Column Triage Grid */}
      <div className="triage-grid">
        {/* Left Column: Queue List */}
        <div className="grid-column queue-col">
          <QueueList />
        </div>

        {/* Center Column: Live Chat & AI Suggestions */}
        <div className="grid-column chat-col">
          <ChatPanel />
        </div>

        {/* Right Column: Patient Profile & Intake Notes */}
        <div className="grid-column details-col">
          <PatientDetailsPanel />
        </div>
      </div>
    </div>
  );
}