import React, { useState } from 'react';

import {
  PhoneCall,
  PhoneIncoming,
  PhoneForwarded,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  User,
  Sparkles,
  AlertCircle,
  Play,
  RotateCcw
} from 'lucide-react';


export default function CallbacksPage() {
  const [activeTab, setActiveTab] = useState('callbacks');
  const [filter, setFilter] = useState('pending'); // 'pending', 'completed', 'scheduled'
  const [selectedCallbackId, setSelectedCallbackId] = useState(1);

  const callbacksList = [
    {
      id: 1,
      name: 'Sophia Martinez',
      phone: '+1 (555) 234-5678',
      type: 'Requested Callback',
      topic: 'Invisalign Insurance Inquiry',
      scheduledTime: '10:30 AM (In 15 mins)',
      priority: 'High',
      status: 'pending',
      aiSummary: 'Patient requested a phone call after inquiring about Delta Dental coverage for Invisalign.'
    },
    {
      id: 2,
      name: 'Marcus Vance',
      phone: '+1 (555) 876-5432',
      type: 'Missed Call',
      topic: 'Emergency Tooth Pain',
      scheduledTime: 'ASAP (Overdue 5m)',
      priority: 'Urgent',
      status: 'pending',
      aiSummary: 'Caller hung up after 45s. AI detected high urgency due to acute lower molar pain.'
    },
    {
      id: 3,
      name: 'Elena Rostova',
      phone: '+1 (555) 345-6789',
      type: 'Post-Op Follow-up',
      topic: 'Botox Treatment Check-in',
      scheduledTime: '2:00 PM Today',
      priority: 'Medium',
      status: 'scheduled',
      aiSummary: 'Automated 24-hour post-treatment wellness check scheduled.'
    },
    {
      id: 4,
      name: 'David Kim',
      phone: '+1 (555) 987-6543',
      type: 'Requested Callback',
      topic: 'Deep Cleaning Quote',
      scheduledTime: 'Yesterday at 4:15 PM',
      priority: 'Low',
      status: 'completed',
      aiSummary: 'Callback completed by Agent Sarah. Patient booked appointment for Friday.'
    }
  ];

  const currentCallback = callbacksList.find((c) => c.id === selectedCallbackId) || callbacksList[0];

  return (
    <div className="glow-dashboard-layout font-sans">
    <div className="main-container">

        <main className="callbacks-main">
          {/* Top Metric Strip */}
          <div className="callbacks-summary-bar">
            <div className="summary-item">
              <span className="summary-label">Pending Callbacks</span>
              <span className="summary-value red">4 Queue</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Avg Return Time</span>
              <span className="summary-value green">2.4 mins</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">AI Voice Assists</span>
              <span className="summary-value">12 Today</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Callback Conversion</span>
              <span className="summary-value green">84.2%</span>
            </div>
          </div>

          {/* Main Callback Management Grid */}
          <div className="callbacks-workspace">
            {/* Left Queue List */}
            <div className="callbacks-list-panel">
              <div className="panel-top-controls">
                <div className="search-box">
                  <Search size={14} className="search-icon" />
                  <input type="text" placeholder="Search by name or number..." />
                </div>

                <div className="filter-tabs-pills">
                  {['pending', 'scheduled', 'completed'].map((tab) => (
                    <button
                      key={tab}
                      className={`filter-pill ${filter === tab ? 'active' : ''}`}
                      onClick={() => setFilter(tab)}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="callbacks-scroll">
                {callbacksList
                  .filter((c) => filter === 'all' || c.status === filter)
                  .map((item) => (
                    <div
                      key={item.id}
                      className={`callback-card ${selectedCallbackId === item.id ? 'active' : ''}`}
                      onClick={() => setSelectedCallbackId(item.id)}
                    >
                      <div className="card-header-row">
                        <span className="patient-name">{item.name}</span>
                        <span className={`priority-tag ${item.priority.toLowerCase()}`}>
                          {item.priority}
                        </span>
                      </div>
                      <p className="callback-topic">{item.topic}</p>
                      <div className="card-footer-row">
                        <span className="call-type">
                          <PhoneIncoming size={10} /> {item.type}
                        </span>
                        <span className="time-badge">
                          <Clock size={10} /> {item.scheduledTime}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Center Action Detail View */}
            <div className="callback-detail-panel">
              <div className="detail-header">
                <div className="user-info-head">
                  <div className="avatar-placeholder">
                    <User size={20} />
                  </div>
                  <div>
                    <h3 className="detail-name">{currentCallback.name}</h3>
                    <span className="detail-phone">{currentCallback.phone}</span>
                  </div>
                </div>

                <div className="detail-header-actions">
                  <button className="btn-call-primary">
                    <PhoneCall size={14} /> Start Call Now
                  </button>
                  <button className="btn-ai-call">
                    <Sparkles size={14} /> Trigger AI Agent Call
                  </button>
                </div>
              </div>

              <div className="detail-body">
                {/* AI Call Intelligence Brief */}
                <div className="ai-brief-card">
                  <div className="brief-title">
                    <Sparkles size={14} /> AI Context & Call Objective
                  </div>
                  <p className="brief-text">{currentCallback.aiSummary}</p>
                  <div className="brief-tags">
                    <span className="b-tag">Preferred Time: Morning</span>
                    <span className="b-tag">Language: English</span>
                    <span className="b-tag">Intent Score: 92%</span>
                  </div>
                </div>

                {/* Call Notes / Logs */}
                <div className="section-block">
                  <h4 className="section-title">CALL NOTES & LOGS</h4>
                  <div className="notes-area">
                    <textarea
                      placeholder="Add notes during or after the call..."
                      rows={4}
                    />
                  </div>
                </div>

                {/* Quick Post-Call Action Buttons */}
                <div className="section-block">
                  <h4 className="section-title">POST-CALL DISPOSITION</h4>
                  <div className="disposition-grid">
                    <button className="btn-disp success">
                      <CheckCircle size={14} /> Appt Scheduled
                    </button>
                    <button className="btn-disp warning">
                      <RotateCcw size={14} /> Reschedule Callback
                    </button>
                    <button className="btn-disp danger">
                      <XCircle size={14} /> No Answer / Voicemail
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Information Sidebar */}
            <div className="callback-info-sidebar">
              <div className="sidebar-card">
                <h4 className="sidebar-title">PATIENT DETAILS</h4>
                <div className="detail-row">
                  <span className="d-label">Status:</span>
                  <span className="d-val green">Active Patient</span>
                </div>
                <div className="detail-row">
                  <span className="d-label">Insurance:</span>
                  <span className="d-val">Delta Dental PPO</span>
                </div>
                <div className="detail-row">
                  <span className="d-label">Last Visit:</span>
                  <span className="d-val">Nov 12, 2025</span>
                </div>
              </div>

              <div className="sidebar-card">
                <h4 className="sidebar-title">VOICEMAIL / AUDIO RECORDING</h4>
                <div className="audio-player-mock">
                  <button className="btn-play">
                    <Play size={12} />
                  </button>
                  <div className="waveform-bar" />
                  <span className="audio-time">0:24</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}