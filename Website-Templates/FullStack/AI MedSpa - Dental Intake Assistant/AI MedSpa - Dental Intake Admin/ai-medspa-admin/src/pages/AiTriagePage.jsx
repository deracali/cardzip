import React, { useState } from 'react';
import { 
  Download, Eye, Filter, RefreshCw, Sparkles, CheckCircle2, 
  AlertTriangle, Clock, Search, ChevronRight 
} from 'lucide-react';


const triageData = [
  { id: '#GL-8847', name: 'Sophia Martinez', age: 31, service: 'Facial Contouring', serviceColor: 'blue', match: 96, scans: 4, status: 'Pending', priority: 'High', date: 'Today, 09:42 AM' },
  { id: '#GL-8831', name: 'Marcus Thompson', age: 42, service: 'Veneers Plan', serviceColor: 'green', match: 98, scans: 12, status: 'Approved', priority: 'Medium', date: 'Today, 09:35 AM' },
  { id: '#GL-8850', name: 'Aria Loren', age: 28, service: 'Botox Retouch', serviceColor: 'purple', match: 92, scans: 2, status: 'Approved', priority: 'Low', date: 'Today, 09:30 AM' },
  { id: '#GL-8839', name: 'Dmitri Volkov', age: 39, service: 'Invisalign Setup', serviceColor: 'blue', match: 74, scans: 8, status: 'Flagged', priority: 'Urgent', date: 'Today, 09:15 AM' },
  { id: '#GL-8842', name: 'Gabriela Rose', age: 35, service: 'Dermal Fillers', serviceColor: 'purple', match: 89, scans: 3, status: 'Pending', priority: 'Medium', date: 'Today, 08:50 AM' },
  { id: '#GL-8830', name: 'Elena Rostova', age: 45, service: 'Laser Resurfacing', serviceColor: 'green', match: 94, scans: 6, status: 'Approved', priority: 'Low', date: 'Yesterday' },
];

export default function AiTriagePage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = triageData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'review') return matchesSearch && item.status === 'Pending';
    if (activeTab === 'urgency') return matchesSearch && (item.priority === 'Urgent' || item.priority === 'High');
    if (activeTab === 'approved') return matchesSearch && item.status === 'Approved';
    return matchesSearch;
  });

  return (
    <div className="page-wrapper">
      {/* Top Header Banner */}
      <header className="page-header">
        <div>
          <div className="breadcrumb">Dashboard <ChevronRight size={12} /> Live AI Triage</div>
          <h1 className="page-title">Live AI Triage Queue</h1>
          <p className="page-subtitle">Real-time clinical prioritization & diagnostic mapping engine</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary"><RefreshCw size={14} /> Refresh Queue</button>
          <button className="btn-primary"><Download size={14} /> Export CSV</button>
        </div>
      </header>

      {/* Stats Summary Cards */}
      <div className="triage-kpi-grid">
        <div className="kpi-card">
          <span className="kpi-title">TOTAL CASES TODAY</span>
          <span className="kpi-value">24</span>
          <span className="kpi-sub green">+18% vs yesterday</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-title">REQUIRES REVIEW</span>
          <span className="kpi-value text-orange">12</span>
          <span className="kpi-sub">Avg review time: 2.4m</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-title">HIGH URGENCY</span>
          <span className="kpi-value text-red">3</span>
          <span className="kpi-sub text-red">Requires doctor approval</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-title">AUTO-APPROVED</span>
          <span className="kpi-value text-teal">9</span>
          <span className="kpi-sub">98.2% accuracy confidence</span>
        </div>
      </div>

      {/* Main Table Card Container */}
      <div className="content-card">
        {/* Filters & Tabs Row */}
        <div className="triage-toolbar">
          <div className="filter-pills">
            <button className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>
              All Cases <span className="pill-badge">24</span>
            </button>
            <button className={`tab-btn ${activeTab === 'review' ? 'active' : ''}`} onClick={() => setActiveTab('review')}>
              Requires Review <span className="pill-badge gray">12</span>
            </button>
            <button className={`tab-btn ${activeTab === 'urgency' ? 'active' : ''}`} onClick={() => setActiveTab('urgency')}>
              High Urgency <span className="pill-badge red">3</span>
            </button>
            <button className={`tab-btn ${activeTab === 'approved' ? 'active' : ''}`} onClick={() => setActiveTab('approved')}>
              Auto-Approved <span className="pill-badge gray">9</span>
            </button>
          </div>

          <div className="search-bar">
            <Search size={14} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search patient name or ID..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Triage Data Table */}
        <table className="triage-main-table">
          <thead>
            <tr>
              <th>PATIENT DETAILS</th>
              <th>REQUESTED SERVICE</th>
              <th>AI MATCH CONFIDENCE</th>
              <th>SCANS</th>
              <th>STATUS</th>
              <th>PRIORITY</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredCases.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="patient-name">{row.name}</div>
                  <div className="patient-meta">{row.id} • {row.age} yrs</div>
                </td>
                <td>
                  <span className={`service-chip ${row.serviceColor}`}>{row.service}</span>
                </td>
                <td>
                  <div className="confidence-wrapper">
                    <span className="match-num">{row.match}%</span>
                    <div className="match-track">
                      <div className="match-fill" style={{ width: `${row.match}%` }}></div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="scans-count">
                    <Sparkles size={13} className="sparkle-icon" /> {row.scans} Scans
                  </div>
                </td>
                <td>
                  <span className={`status-pill ${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
                <td>
                  <span className={`priority-tag ${row.priority.toLowerCase()}`}>
                    {row.priority}
                  </span>
                </td>
                <td>
                  <div className="actions-flex">
                    <button className="btn-inspect">
                      <Eye size={12} /> Inspect
                    </button>
                    <button className="btn-approve">Approve</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}