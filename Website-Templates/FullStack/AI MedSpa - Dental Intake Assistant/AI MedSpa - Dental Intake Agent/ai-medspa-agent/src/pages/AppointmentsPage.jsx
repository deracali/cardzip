import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Plus,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Phone,
  MessageSquare,
  ClipboardList,
  X
} from 'lucide-react';

export default function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState('appointments');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState('Today, Sep 10');
  const [selectedApptId, setSelectedApptId] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const appointmentsList = [
    {
      id: 1,
      patientName: 'Sophia Martinez',
      time: '09:00 AM - 09:45 AM',
      type: 'Invisalign Scan & Consult',
      doctor: 'Dr. Evelyn Harper',
      room: 'Suite 2A',
      status: 'confirmed',
      insurance: 'Delta Dental PPO (Verified)',
      deposit: '$50.00 Paid',
      aiNote: 'High conversion probability (94%). Patient expressed strong interest during live chat.'
    },
    {
      id: 2,
      patientName: 'Marcus Vance',
      time: '10:00 AM - 10:30 AM',
      type: 'Emergency Molar Check',
      doctor: 'Dr. James Chen',
      room: 'Suite 1B',
      status: 'arrived',
      insurance: 'MetLife Dental',
      deposit: 'Waived',
      aiNote: 'Patient reported severe swelling in rear molar. Urgent intake priority.'
    },
    {
      id: 3,
      patientName: 'Elena Rostova',
      time: '11:15 AM - 12:00 PM',
      type: 'Cosmetic Botox & Filler',
      doctor: 'Dr. Evelyn Harper',
      room: 'Suite 3',
      status: 'pending',
      insurance: 'Self-Pay',
      deposit: '$100.00 Pending',
      aiNote: 'Requested dual appointment with Invisalign scan if time permits.'
    },
    {
      id: 4,
      patientName: 'David Kim',
      time: '01:30 PM - 02:15 PM',
      type: 'Periodontal Scaling & Cleaning',
      doctor: 'Sarah Jenkins (RDH)',
      room: 'Hygiene 1',
      status: 'confirmed',
      insurance: 'Cigna Dental',
      deposit: 'Covered',
      aiNote: 'Regular 6-month cleaning routine check.'
    },
    {
      id: 5,
      patientName: 'Chloe Sterling',
      time: '03:00 PM - 03:45 PM',
      type: 'Ceramic Veneers Consult',
      doctor: 'Dr. Evelyn Harper',
      room: 'Suite 2A',
      status: 'cancelled',
      insurance: 'Guardian Dental',
      deposit: 'Refunded',
      aiNote: 'Cancelled via SMS link due to schedule conflict. AI re-booking link sent.'
    }
  ];

  const filteredAppointments = appointmentsList.filter((item) => {
    if (statusFilter === 'all') return true;
    return item.status === statusFilter;
  });

  const selectedAppt = appointmentsList.find((a) => a.id === selectedApptId) || appointmentsList[0];

  return (
    <div className="glow-dashboard-layout font-sans">
      <div className="main-container">
        <main className="appointments-main">
          {/* Top Metric Strip */}
          <div className="appt-summary-bar">
            <div className="summary-item">
              <span className="summary-label">Total Booked</span>
              <span className="summary-value">12 Today</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Confirmed Slots</span>
              <span className="summary-value green">8 Confirmed</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Arrived / In Room</span>
              <span className="summary-value teal">2 Active</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Est. Revenue</span>
              <span className="summary-value green">$6,850.00</span>
            </div>
          </div>

          {/* Date Control & Action Bar */}
          <div className="appt-controls-bar">
            <div className="date-picker-group">
              <button className="btn-icon"><ChevronLeft size={16} /></button>
              <div className="current-date">
                <CalendarIcon size={16} className="cal-icon" />
                <span>{selectedDate}</span>
              </div>
              <button className="btn-icon"><ChevronRight size={16} /></button>
            </div>

            <div className="appt-actions-right">
              <div className="filter-group">
                {['all', 'confirmed', 'arrived', 'pending'].map((status) => (
                  <button
                    key={status}
                    className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>

              {/* Trigger Button to open Left Modal */}
              <button 
                className="btn-secondary btn-modal-trigger"
                onClick={() => setIsModalOpen(true)}
              >
                <ClipboardList size={14} /> Checklist & Actions
              </button>

              <button className="btn-new-appointment">
                <Plus size={14} /> New Appointment
              </button>
            </div>
          </div>

          {/* Main Appointments Workspace Grid */}
          <div className="appointments-workspace">
            {/* Left Appointments List */}
            <div className="appt-list-panel">
              <div className="search-wrapper">
                <Search size={14} className="search-icon" />
                <input type="text" placeholder="Search by patient or provider..." />
              </div>

              <div className="appt-cards-scroll">
                {filteredAppointments.map((item) => (
                  <div
                    key={item.id}
                    className={`appt-card ${selectedApptId === item.id ? 'active' : ''}`}
                    onClick={() => setSelectedApptId(item.id)}
                  >
                    <div className="card-top">
                      <span className="card-time"><Clock size={12} /> {item.time}</span>
                      <span className={`status-pill ${item.status}`}>
                        {item.status}
                      </span>
                    </div>

                    <h4 className="card-patient-name">{item.patientName}</h4>
                    <p className="card-type-text">{item.type}</p>

                    <div className="card-bottom">
                      <span className="provider-tag">{item.doctor}</span>
                      <span className="room-tag">{item.room}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle Appointment Details Panel (Expanded to 70% Width) */}
            <div className="appt-detail-panel">
              <div className="detail-header">
                <div>
                  <h3 className="patient-title">{selectedAppt.patientName}</h3>
                  <span className="appt-type-subtitle">{selectedAppt.type}</span>
                </div>
                <div className="action-buttons-group">
                  <button className="btn-secondary">
                    <MessageSquare size={14} /> Send SMS Reminder
                  </button>
                  <button className="btn-secondary">
                    <Phone size={14} /> Call Patient
                  </button>
                </div>
              </div>

              <div className="detail-body font-sans">
                {/* AI Brief Box */}
                <div className="ai-brief-card">
                  <div className="brief-title">
                    <Sparkles size={14} /> AI INTAKE ASSISTANT INSIGHT
                  </div>
                  <p className="brief-text">{selectedAppt.aiNote}</p>
                </div>

                {/* Grid Details */}
                <div className="info-grid font-sans">
                  <div className="info-box">
                    <span className="box-label">Scheduled Time</span>
                    <span className="box-value">{selectedAppt.time}</span>
                  </div>
                  <div className="info-box">
                    <span className="box-label">Assigned Provider</span>
                    <span className="box-value">{selectedAppt.doctor}</span>
                  </div>
                  <div className="info-box">
                    <span className="box-label">Location / Room</span>
                    <span className="box-value">{selectedAppt.room}</span>
                  </div>
                  <div className="info-box">
                    <span className="box-label">Insurance Provider</span>
                    <span className="box-value green">{selectedAppt.insurance}</span>
                  </div>
                </div>

                {/* Quick Status Update Bar */}
                <div className="status-change-block">
                  <h4 className="block-title">UPDATE APPOINTMENT STATUS</h4>
                  <div className="status-buttons">
                    <button className="status-btn confirm">
                      <CheckCircle size={14} /> Confirm
                    </button>
                    <button className="status-btn arrive">
                      <User size={14} /> Mark Arrived
                    </button>
                    <button className="status-btn cancel">
                      <XCircle size={14} /> Cancel / No-Show
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Slide-Over Left Side Modal */}
      {isModalOpen && (
        <div className="appt-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="appt-modal-left" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Intake Checklist & Actions</h3>
              <button className="btn-close-modal" onClick={() => setIsModalOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <div className="modal-content">
              {/* Appointment Checklist Card */}
              <div className="side-card">
                <h4 className="side-card-title">APPOINTMENT CHECKLIST</h4>
                <div className="checklist-items">
                  <label className="check-item">
                    <input type="checkbox" defaultChecked />
                    <span>Digital Intake Form Completed</span>
                  </label>
                  <label className="check-item">
                    <input type="checkbox" defaultChecked />
                    <span>Insurance Benefits Verified</span>
                  </label>
                  <label className="check-item">
                    <input type="checkbox" />
                    <span>Pre-Op Instructions Sent</span>
                  </label>
                  <label className="check-item">
                    <input type="checkbox" />
                    <span>Deposit Collected ({selectedAppt.deposit})</span>
                  </label>
                </div>
              </div>

              {/* Quick Actions Card */}
              <div className="side-card">
                <h4 className="side-card-title">QUICK ACTIONS</h4>
                <button className="btn-side-action">Reschedule Appointment</button>
                <button className="btn-side-action">Collect Outstanding Balance</button>
                <button className="btn-side-action outline">Print Intake Summary</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}