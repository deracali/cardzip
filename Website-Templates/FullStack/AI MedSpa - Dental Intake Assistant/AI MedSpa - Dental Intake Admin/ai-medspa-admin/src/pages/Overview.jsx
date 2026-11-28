import React from 'react';
import StatsOverview from '../components/StatsOverview';
import LiveAiTriageQueue from '../components/LiveAiTriageQueue';
import MasterScheduleToday from '../components/MasterScheduleToday';
import ActivityFeedLive from '../components/ActivityFeedLive';
import { Sparkles, Send } from 'lucide-react';


export default function Overview() {
  return (
    <div className="overview-container">
      {/* Top 4 Metric Cards */}
      <div className="stats-wrapper">
        <StatsOverview />
      </div>

      {/* Main Dashboard Layout */}
      <div className="dashboard-grid">
        {/* Left / Main Column */}
        <div className="dashboard-main-column">
          <LiveAiTriageQueue />
          <MasterScheduleToday />
        </div>

        {/* Right Sidebar Column */}
        <div className="dashboard-sidebar-column">
          {/* Diagnostics — Scan Inspector Card */}
          <div className="card-panel inspector-card">
            <div className="inspector-card-header">
              <h3 className="card-title">Diagnostics — Scan Inspector</h3>
              <span className="badge-live-teal">3D ACTIVE</span>
            </div>

            <div className="scan-viewport">
              <div className="wireframe-overlay">
                <div className="wireframe-face">
                  <div className="wireframe-grid"></div>
                </div>
                <div className="viewport-label">
                  <Sparkles size={12} /> Interactive Mesh View
                </div>
              </div>
            </div>

            <div className="inspector-patient-info">
              <div>
                <h4 className="patient-name">Sophia M.</h4>
                <p className="patient-sub">
                  <span className="status-dot-blue"></span> Facial Contouring Diagnostic
                </p>
              </div>
              <span className="patient-id">ID: #GL-8847</span>
            </div>

            <div className="doctor-action-section">
              <span className="action-pad-label">DOCTOR ACTION PAD</span>
              <div className="action-button-group">
                <button className="btn-secondary">Modify Protocol</button>
                <button className="btn-emerald">Approve Plan</button>
              </div>
              <div className="message-input-wrapper">
                <input 
                  type="text" 
                  placeholder="Direct msg to patient..." 
                  className="msg-input"
                />
                <button className="btn-send"><Send size={12} /></button>
              </div>
            </div>
          </div>

          {/* Activity Feed — Live */}
          <ActivityFeedLive />
        </div>
      </div>
    </div>
  );
}