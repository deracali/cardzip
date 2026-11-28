import React from 'react';

const complianceChecks = [
  'Consent banners enforced',
  'PII redaction on',
  'EU residency pinned',
];

export default function ComplianceStatus() {
  return (
    <div className="dashboard-card compliance-card">
      <div className="compliance-header">
        <div className="compliance-badge-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <h3 className="compliance-title">Compliance - 100%</h3>
      </div>

      <p className="compliance-description">
        Recording consent verified across all 12 regions. SOC 2 audit trail intact.
      </p>

      <ul className="compliance-list">
        {complianceChecks.map((check, index) => (
          <li key={index} className="compliance-item">
            <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{check}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}