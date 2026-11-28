import React, { useState } from 'react';
import { 
  Clock, 
  UserCheck, 
  Sparkles, 
  Search, 
  ShieldCheck, 
  UserPlus, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';


const INITIAL_QUEUE = [
  {
    id: 'Q-101',
    name: 'Sophia Martinez',
    age: 28,
    dob: '10/14/1995',
    type: 'Invisalign & Botox Consultation',
    status: 'In Consultation',
    match: '94% Match',
    waitTime: '1m 02s',
    provider: 'Dr. Sarah Jenkins',
    room: 'Clinical Luxe Suite 1',
    insuranceVerified: true,
    badgeColor: 'teal',
    priority: 'High',
    notes: 'High intent seeker matching active digital campaign. Verified Delta Dental PPO coverage covers orthodontic diagnostics.'
  },
  {
    id: 'Q-102',
    name: 'Marcus Vance',
    age: 34,
    dob: '05/22/1990',
    type: 'Emergency Dental Pain',
    status: 'Waiting Area',
    match: '88% Match',
    waitTime: '2m 14s',
    provider: 'Pending Assignment',
    room: 'Unassigned',
    insuranceVerified: true,
    badgeColor: 'red',
    priority: 'Urgent',
    notes: 'Woke up with swelling near rear molars. Requires immediate clinical evaluation & pain management.'
  },
  {
    id: 'Q-103',
    name: 'Elena Rostova',
    age: 31,
    dob: '12/03/1993',
    type: 'Lip Filler & Botox Combo',
    status: 'Ready for Provider',
    match: '92% Match',
    waitTime: '3m 45s',
    provider: 'Nurse Emily R.',
    room: 'Treatment Room 3',
    insuranceVerified: true,
    badgeColor: 'purple',
    priority: 'Medium',
    notes: 'Returning cosmetic client. Interested in combining lip filler touchup with preventative wrinkle reduction.'
  },
  {
    id: 'Q-104',
    name: 'David Kim',
    age: 42,
    dob: '08/19/1982',
    type: 'Deep Cleaning & Whitening',
    status: 'Forms Pending',
    match: '75% Match',
    waitTime: '5m 12s',
    provider: 'Unassigned',
    room: 'Unassigned',
    insuranceVerified: false,
    badgeColor: 'amber',
    priority: 'Normal',
    notes: 'Long overdue scaling appointment. Medical history intake form awaiting final client digital signature.'
  },
];

export default function ActiveQueuePage() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(INITIAL_QUEUE[0]);
  const [queueList, setQueueList] = useState(INITIAL_QUEUE);

  const filteredQueue = queueList.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          patient.type.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === 'all') return matchesSearch;
    if (filter === 'waiting') return matchesSearch && patient.status === 'Waiting Area';
    if (filter === 'in-progress') return matchesSearch && patient.status === 'In Consultation';
    if (filter === 'urgent') return matchesSearch && patient.priority === 'Urgent';
    return matchesSearch;
  });

  const handleStatusChange = (newStatus, newRoom = selectedPatient.room) => {
    const updatedList = queueList.map(p => {
      if (p.id === selectedPatient.id) {
        return { ...p, status: newStatus, room: newRoom };
      }
      return p;
    });
    setQueueList(updatedList);
    setSelectedPatient({ ...selectedPatient, status: newStatus, room: newRoom });
  };

  return (
    <div className="medspa-active-queue">
      {/* Top Header Bar */}
      <div className="queue-top-banner">
        <div className="banner-title-area">
          <h2>Active Patient Queue & Triage</h2>
          <p>Real-time clinical flow, automated room assignment, and intelligent patient tracking.</p>
        </div>
        <button className="btn-primary-checkin" onClick={() => alert('Open Check-in modal')}>
          <UserPlus size={16} /> Check-In New Patient
        </button>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="queue-kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon teal"><Clock size={18} /></div>
          <div className="kpi-content">
            <span className="kpi-label">Active Waiting</span>
            <div className="kpi-number">4 Patients</div>
            <span className="kpi-sub text-amber">Avg wait: 3m 03s</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon green"><UserCheck size={18} /></div>
          <div className="kpi-content">
            <span className="kpi-label">In Treatment Suites</span>
            <div className="kpi-number">2 Suites Active</div>
            <span className="kpi-sub text-green">85% Facility Capacity</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon purple"><Sparkles size={18} /></div>
          <div className="kpi-content">
            <span className="kpi-label">High Intent Cosmeceutical</span>
            <div className="kpi-number">3 Inquiries</div>
            <span className="kpi-sub">Botox & Filler Focus</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon blue"><ShieldCheck size={18} /></div>
          <div className="kpi-content">
            <span className="kpi-label">Insurance Clearances</span>
            <div className="kpi-number">12 Verified</div>
            <span className="kpi-sub text-amber">1 Pending Verification</span>
          </div>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="queue-workspace-grid">
        
        {/* Left Column: Search, Filters & Patient Stream */}
        <div className="queue-sidebar-panel">
          <div className="panel-search-box">
            <Search size={15} className="search-icon" />
            <input 
              type="text" 
              placeholder="Filter by name or treatment..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="queue-filters-row">
            <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
            <button className={filter === 'waiting' ? 'active' : ''} onClick={() => setFilter('waiting')}>Waiting</button>
            <button className={filter === 'in-progress' ? 'active' : ''} onClick={() => setFilter('in-progress')}>Active</button>
            <button className={filter === 'urgent' ? 'active' : ''} onClick={() => setFilter('urgent')}>Urgent</button>
          </div>

          <div className="queue-patient-stream">
            {filteredQueue.length > 0 ? (
              filteredQueue.map((patient) => (
                <div 
                  key={patient.id}
                  className={`stream-patient-card ${selectedPatient?.id === patient.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className="card-top-row">
                    <span className="stream-patient-name">{patient.name}</span>
                    <span className="stream-timer"><Clock size={11} /> {patient.waitTime}</span>
                  </div>
                  <p className="stream-service-type">{patient.type}</p>
                  
                  <div className="card-bottom-row">
                    <span className={`status-pill ${patient.badgeColor}`}>
                      {patient.status}
                    </span>
                    <span className="match-tag"><Sparkles size={10} /> {patient.match}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">No patients match your filters.</div>
            )}
          </div>
        </div>

        {/* Right Column: Deep Triage Workspace & Actions */}
        <div className="queue-main-workspace">
          {selectedPatient ? (
            <div className="triage-detail-card">
              
              {/* Patient Hero Header */}
              <div className="triage-header-block">
                <div className="patient-avatar-large">
                  {selectedPatient.name.charAt(0)}
                </div>
                <div className="patient-title-group">
                  <div className="name-row">
                    <h3>{selectedPatient.name}</h3>
                    <span className={`priority-badge ${selectedPatient.priority.toLowerCase()}`}>
                      {selectedPatient.priority} Priority
                    </span>
                  </div>
                  <p className="sub-details">
                    DOB: {selectedPatient.dob} ({selectedPatient.age} yrs) • ID: {selectedPatient.id}
                  </p>
                </div>
                <div className="room-assignment-pill">
                  <MapPin size={14} /> {selectedPatient.room}
                </div>
              </div>

              {/* Status & Flow Progression bar */}
              <div className="flow-status-banner">
                <div className="flow-status-text">
                  <span>Current Workflow Status: <strong>{selectedPatient.status}</strong></span>
                  <span className="provider-assigned">Assigned: {selectedPatient.provider}</span>
                </div>
                <div className="quick-state-changers">
                  {selectedPatient.status !== 'In Consultation' && (
                    <button className="btn-state-action teal" onClick={() => handleStatusChange('In Consultation', 'Luxe Suite 1')}>
                      Move to Suite
                    </button>
                  )}
                  {selectedPatient.status !== 'Ready for Provider' && (
                    <button className="btn-state-action" onClick={() => handleStatusChange('Ready for Provider')}>
                      Mark Ready
                    </button>
                  )}
                </div>
              </div>

              {/* Two Column Details Breakdown */}
              <div className="triage-info-grid">
                
                {/* Left Side: Clinical & AI Notes */}
                <div className="info-box-card">
                  <h4 className="box-title"><FileText size={14} /> AI Triage & Clinical Notes</h4>
                  <p className="clinical-notes-text">{selectedPatient.notes}</p>
                  
                  <div className="insurance-verification-box">
                    <div className="verification-status-row">
                      <ShieldCheck size={16} className={selectedPatient.insuranceVerified ? 'text-green' : 'text-amber'} />
                      <span>{selectedPatient.insuranceVerified ? 'Insurance & Benefits Verified' : 'Insurance Verification Pending'}</span>
                    </div>
                    <span className="ins-sub">Delta Dental PPO Premier Provider Coverage Active</span>
                  </div>
                </div>

                {/* Right Side: Quick Intake & Action Controls */}
                <div className="info-box-card">
                  <h4 className="box-title"><SlidersHorizontal size={14} /> Intake & Rooming Actions</h4>
                  
                  <div className="action-buttons-stack">
                    <button className="action-btn primary" onClick={() => alert(`Assigning suite for ${selectedPatient.name}`)}>
                      <span>Assign Exam Suite & Doctor</span>
                      <ChevronRight size={14} />
                    </button>
                    <button className="action-btn secondary" onClick={() => alert(`Opening deposit terminal for ${selectedPatient.name}`)}>
                      <span>Collect Consultation Deposit ($150)</span>
                      <ChevronRight size={14} />
                    </button>
                    <button className="action-btn secondary" onClick={() => alert(`Requesting 3D facial scan for ${selectedPatient.name}`)}>
                      <span>Trigger 3D Facial & Dental Scan</span>
                      <ChevronRight size={14} />
                    </button>
                    <button className="action-btn danger-light" onClick={() => alert(`Escalating ${selectedPatient.name} to Chief Medical Director`)}>
                      <span>Escalate to Lead Medical Director</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ) : (
            <div className="empty-workspace">
              Select a patient from the stream on the left to manage live rooming and triage actions.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}