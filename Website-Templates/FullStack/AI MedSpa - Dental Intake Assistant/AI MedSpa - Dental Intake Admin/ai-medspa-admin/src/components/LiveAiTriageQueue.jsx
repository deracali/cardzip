import React, { useState } from 'react';
import { Download, Eye } from 'lucide-react';


const initialCases = [
  { id: '#GL-8847', name: 'Sophia Martinez', service: 'Facial Contouring', serviceColor: 'blue', match: 96, scans: 4, status: 'Pending', statusColor: 'orange' },
  { id: '#GL-8831', name: 'Marcus Thompson', service: 'Veneers Plan', serviceColor: 'green', match: 98, scans: 12, status: 'Approved', statusColor: 'green' },
  { id: '#GL-8850', name: 'Aria Loren', service: 'Botox Retouch', serviceColor: 'purple', match: 92, scans: 2, status: 'Approved', statusColor: 'green' },
  { id: '#GL-8839', name: 'Dmitri Volkov', service: 'Invisalign Setup', serviceColor: 'blue', match: 74, scans: 8, status: 'Flagged', statusColor: 'red' },
  { id: '#GL-8842', name: 'Gabriela Rose', service: 'Dermal Fillers', serviceColor: 'purple', match: 89, scans: 3, status: 'Pending', statusColor: 'orange' },
];

export default function LiveAiTriageQueue() {
  const [filter, setFilter] = useState('all');

  return (
    <div className="triage-card">
      <div className="triage-header">
        <div>
          <h3 className="triage-title">Live AI Triage Queue</h3>
          <p className="triage-subtitle">Real-time clinical prioritization & diagnostic mapping</p>
        </div>
        <button className="export-btn">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      <div className="filter-tabs">
        <button className={`tab-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          All Cases <span className="tab-count">24</span>
        </button>
        <button className={`tab-pill ${filter === 'review' ? 'active' : ''}`} onClick={() => setFilter('review')}>
          Requires Review <span className="tab-count gray">12</span>
        </button>
        <button className={`tab-pill ${filter === 'urgency' ? 'active' : ''}`} onClick={() => setFilter('urgency')}>
          High Urgency <span className="tab-count gray">3</span>
        </button>
        <button className={`tab-pill ${filter === 'auto' ? 'active' : ''}`} onClick={() => setFilter('auto')}>
          Auto-Approved <span className="tab-count gray">9</span>
        </button>
      </div>

      <table className="triage-table">
        <thead>
          <tr>
            <th>PATIENT</th>
            <th>REQUESTED SERVICE</th>
            <th>AI MATCH %</th>
            <th>SCANS</th>
            <th>STATUS</th>
            <th className="text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {initialCases.map((row) => (
            <tr key={row.id}>
              <td>
                <div className="patient-name">{row.name}</div>
                <div className="patient-id">{row.id}</div>
              </td>
              <td>
                <span className={`service-tag ${row.serviceColor}`}>{row.service}</span>
              </td>
              <td>
                <div className="match-container">
                  <span className="match-score">{row.match}%</span>
                  <div className="match-bar-bg">
                    <div className="match-bar-fill" style={{ width: `${row.match}%` }}></div>
                  </div>
                </div>
              </td>
              <td>
                <div className="scans-cell">
                  <span className="scan-icon">🔲</span> {row.scans}
                </div>
              </td>
              <td>
                <span className={`status-badge ${row.statusColor}`}>{row.status}</span>
              </td>
              <td>
                <div className="actions-cell">
                  <button className="inspect-btn">
                    <Eye size={12} /> Inspect
                  </button>
                  <button className="approve-btn">Approve</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}