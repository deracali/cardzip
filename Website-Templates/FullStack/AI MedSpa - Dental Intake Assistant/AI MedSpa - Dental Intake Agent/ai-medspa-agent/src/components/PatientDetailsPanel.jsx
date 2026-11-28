import React from 'react';
import { CheckSquare } from 'lucide-react';

export default function PatientDetailsPanel() {
  const intakeNotes = [
    'High intent Invisalign seeker matching active digital campaign.',
    'Verified Delta Dental PPO coverage covers orthodontic diagnostics.',
    'Prior history shows minor gingival healing - recommend dual Botox & Scan session.',
  ];

  return (
    <div className="details-panel-container">
      {/* 1. Patient Profile Card */}
      <div className="details-card">
        <div className="details-card-header">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
            alt="Sophia Martinez"
            className="avatar-large"
          />
          <div>
            <h3 className="profile-name">Sophia Martinez</h3>
            <div className="verification-status">
              <span className="dot-green"></span>
              <span>Delta Dental Verified (Active)</span>
            </div>
          </div>
        </div>

        <div className="profile-info-grid">
          <div className="info-row">
            <span className="info-label">DOB:</span>
            <span className="info-value dark">10/14/1995 (28 yo)</span>
          </div>
          <div className="info-row">
            <span className="info-label">Lifetime Spend:</span>
            <span className="info-value green">$4,250.00</span>
          </div>
          <div className="info-row">
            <span className="info-label">Preference:</span>
            <span className="info-value dark">Clinical Luxe Suite</span>
          </div>
        </div>
      </div>

      {/* 2. Quick Intake Actions Card */}
      <div className="details-card">
        <h4 className="card-section-title">QUICK INTAKE ACTIONS</h4>
        <div className="actions-grid">
          <button className="btn-action primary">Book Slot</button>
          <button className="btn-action secondary">Collect Deposit</button>
          <button className="btn-action secondary">Request Scan</button>
          <button className="btn-action secondary">Assign Doctor</button>
        </div>
      </div>

      {/* 3. AI Triage Intake Notes Card */}
      <div className="details-card">
        <h4 className="card-section-title">AI TRIAGE INTAKE NOTES</h4>
        <div className="notes-list">
          {intakeNotes.map((note, idx) => (
            <div key={idx} className="note-item">
              <CheckSquare size={16} className="note-icon" />
              <p className="note-text">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}