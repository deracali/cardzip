import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  FileText,
  DollarSign,
  User,
  Sparkles,
  UploadCloud,
  ExternalLink,
  FolderOpen,
  X
} from 'lucide-react';

export default function InsurancePage() {
  const [activeTab, setActiveTab] = useState('insurance');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRecordId, setSelectedRecordId] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const insuranceRecords = [
    {
      id: 1,
      patientName: 'Sophia Martinez',
      payer: 'Delta Dental PPO',
      policyNumber: 'DEL-9920148',
      groupNumber: 'GRP-88302',
      status: 'verified',
      coverageType: 'Comprehensive Dental',
      lastVerified: '10 mins ago',
      annualMax: '$2,000.00',
      remainingMax: '$1,450.00',
      deductibleMet: '$50.00 / $50.00',
      preventiveCoverage: '100%',
      basicCoverage: '80%',
      majorCoverage: '50%',
      orthoCoverage: '50% (Lifetime Max $1,500)',
      aiInsight: 'Active coverage confirmed via real-time Clearinghouse API. Invisalign/Ortho requires pre-authorization before initial scan.'
    },
    {
      id: 2,
      patientName: 'Marcus Vance',
      payer: 'MetLife Dental',
      policyNumber: 'MET-4410923',
      groupNumber: 'GRP-10294',
      status: 'action_required',
      coverageType: 'Standard Preferred',
      lastVerified: '1 hour ago',
      annualMax: '$1,500.00',
      remainingMax: '$200.00',
      deductibleMet: '$0.00 / $50.00',
      preventiveCoverage: '100%',
      basicCoverage: '70%',
      majorCoverage: '40%',
      orthoCoverage: 'Not Covered',
      aiInsight: 'Policy active, but patient is near their annual maximum limit ($200 remaining). Alert patient of potential out-of-pocket costs for emergency procedure.'
    },
    {
      id: 3,
      patientName: 'Elena Rostova',
      payer: 'Self-Pay / Cash',
      policyNumber: 'N/A',
      groupNumber: 'N/A',
      status: 'self_pay',
      coverageType: 'Membership Discount Plan',
      lastVerified: 'Yesterday',
      annualMax: 'N/A',
      remainingMax: 'N/A',
      deductibleMet: 'N/A',
      preventiveCoverage: '15% Discount',
      basicCoverage: '15% Discount',
      majorCoverage: '10% Discount',
      orthoCoverage: '10% Discount',
      aiInsight: 'Patient enrolled in internal Practice Savings Plan. 15% discount automatically applied to preventive appointments.'
    },
    {
      id: 4,
      patientName: 'David Kim',
      payer: 'Cigna Dental Health',
      policyNumber: 'CGN-7730129',
      groupNumber: 'GRP-55410',
      status: 'rejected',
      coverageType: 'Dental HMO',
      lastVerified: '3 hours ago',
      annualMax: 'Unlimited',
      remainingMax: 'N/A',
      deductibleMet: 'N/A',
      preventiveCoverage: '100%',
      basicCoverage: 'Varies',
      majorCoverage: 'Varies',
      orthoCoverage: 'Co-pay structure',
      aiInsight: 'Eligibility rejected: Patient listed primary provider facility does not match this clinic office location. Re-assignment needed.'
    }
  ];

  const filteredRecords = insuranceRecords.filter((item) => {
    if (statusFilter === 'all') return true;
    return item.status === statusFilter;
  });

  const selectedRecord = insuranceRecords.find((r) => r.id === selectedRecordId) || insuranceRecords[0];

  return (
    <div className="glow-dashboard-layout font-sans">
      <div className="main-container">
        <main className="insurance-main">
          {/* Summary KPI Strip */}
          <div className="insurance-summary-bar">
            <div className="summary-item">
              <span className="summary-label">Verifications Today</span>
              <span className="summary-value">18 Patients</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Auto-Verified (API)</span>
              <span className="summary-value green">14 Eligible</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Requires Attention</span>
              <span className="summary-value orange">3 Pending</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Failed / Inactive</span>
              <span className="summary-value red">1 Rejected</span>
            </div>
          </div>

          {/* Action Bar */}
          <div className="insurance-controls-bar">
            <div className="search-wrapper">
              <Search size={14} className="search-icon" />
              <input type="text" placeholder="Search patient, insurer, or policy #..." />
            </div>

            <div className="insurance-actions-right">
              <div className="filter-group">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'verified', label: 'Verified' },
                  { key: 'action_required', label: 'Attention' },
                  { key: 'rejected', label: 'Rejected' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    className={`filter-btn ${statusFilter === tab.key ? 'active' : ''}`}
                    onClick={() => setStatusFilter(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Trigger Button to open Documents & Override Modal */}
              <button 
                className="btn-secondary btn-modal-trigger"
                onClick={() => setIsModalOpen(true)}
              >
                <FolderOpen size={14} /> Cards & Override
              </button>

              <button className="btn-reverify">
                <RefreshCw size={14} /> Run Batch Verification
              </button>
            </div>
          </div>

          {/* Main Grid Area */}
          <div className="insurance-workspace">
            {/* Left Column - Patient Verification List */}
            <div className="insurance-list-panel">
              <div className="records-scroll">
                {filteredRecords.map((item) => (
                  <div
                    key={item.id}
                    className={`insurance-card ${selectedRecordId === item.id ? 'active' : ''}`}
                    onClick={() => setSelectedRecordId(item.id)}
                  >
                    <div className="card-top">
                      <span className="patient-name">{item.patientName}</span>
                      <span className={`status-badge ${item.status}`}>
                        {item.status === 'verified' && <CheckCircle2 size={10} />}
                        {item.status === 'action_required' && <AlertTriangle size={10} />}
                        {item.status === 'rejected' && <XCircle size={10} />}
                        {item.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="payer-info">
                      <span className="payer-name">{item.payer}</span>
                      <span className="policy-num">{item.policyNumber}</span>
                    </div>

                    <div className="card-bottom">
                      <span className="time-ago">Verified: {item.lastVerified}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comprehensive Benefit Breakdown (Main Workspace - Set to 70% width) */}
            <div className="insurance-detail-panel">
              <div className="detail-header">
                <div>
                  <h3 className="patient-title">{selectedRecord.patientName}</h3>
                  <span className="payer-subtitle">{selectedRecord.payer} — {selectedRecord.coverageType}</span>
                </div>
                <div className="header-buttons">
                  <button className="btn-secondary">
                    <ExternalLink size={14} /> Payer Portal
                  </button>
                  <button className="btn-primary">
                    <RefreshCw size={14} /> Re-Verify Now
                  </button>
                </div>
              </div>

              <div className="detail-body">
                {/* AI Automated Insight Card */}
                <div className="ai-insight-card">
                  <div className="brief-title">
                    <Sparkles size={14} /> AI VERIFICATION SUMMARY & ALERTS
                  </div>
                  <p className="brief-text">{selectedRecord.aiInsight}</p>
                </div>

                {/* Patient Policy Details Grid */}
                <div className="policy-grid">
                  <div className="policy-box">
                    <span className="p-label">Policy Number</span>
                    <span className="p-val">{selectedRecord.policyNumber}</span>
                  </div>
                  <div className="policy-box">
                    <span className="p-label">Group Number</span>
                    <span className="p-val">{selectedRecord.groupNumber}</span>
                  </div>
                  <div className="policy-box">
                    <span className="p-label">Annual Benefit Max</span>
                    <span className="p-val">{selectedRecord.annualMax}</span>
                  </div>
                  <div className="policy-box">
                    <span className="p-label">Remaining Balance</span>
                    <span className="p-val green">{selectedRecord.remainingMax}</span>
                  </div>
                </div>

                {/* Procedure Breakdown Table */}
                <div className="section-block">
                  <h4 className="section-title">COVERAGE BREAKDOWN BY PROCEDURE</h4>
                  <div className="breakdown-table font-sans">
                    <div className="table-row table-head">
                      <span>Category</span>
                      <span>Coverage Level</span>
                      <span>Deductible Applies</span>
                    </div>
                    <div className="table-row">
                      <span>Preventive (Cleanings, X-Rays)</span>
                      <span className="green">{selectedRecord.preventiveCoverage}</span>
                      <span>No</span>
                    </div>
                    <div className="table-row">
                      <span>Basic (Fillings, Extractions)</span>
                      <span>{selectedRecord.basicCoverage}</span>
                      <span>Yes</span>
                    </div>
                    <div className="table-row">
                      <span>Major (Crowns, Bridges, Implants)</span>
                      <span>{selectedRecord.majorCoverage}</span>
                      <span>Yes</span>
                    </div>
                    <div className="table-row">
                      <span>Orthodontics (Invisalign / Braces)</span>
                      <span>{selectedRecord.orthoCoverage}</span>
                      <span>Pre-Auth Required</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Slide-over Left Side Modal for Insurance Cards & Manual Override */}
      {isModalOpen && (
        <div className="insurance-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="insurance-modal-left" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Patient Documents & Override</h3>
              <button className="btn-close-modal" onClick={() => setIsModalOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <div className="modal-content">
              {/* Insurance Cards & Docs */}
              <div className="side-card">
                <h4 className="side-card-title">INSURANCE CARDS & DOCS</h4>
                <div className="card-upload-zone">
                  <UploadCloud size={24} className="upload-icon" />
                  <span className="upload-text">Upload Front & Back Card Image</span>
                  <span className="upload-sub">PNG, JPG, or PDF up to 10MB</span>
                </div>
                <div className="doc-item">
                  <FileText size={14} className="doc-icon" />
                  <div className="doc-info">
                    <span className="doc-name">Delta_Card_Front.png</span>
                    <span className="doc-size">1.2 MB</span>
                  </div>
                </div>
              </div>

              {/* Manual Override */}
              <div className="side-card">
                <h4 className="side-card-title">MANUAL OVERRIDE</h4>
                <div className="manual-inputs">
                  <label className="input-label">Copay Amount ($)</label>
                  <input type="text" className="side-input" placeholder="0.00" />

                  <label className="input-label">Pre-Auth Reference #</label>
                  <input type="text" className="side-input" placeholder="Enter auth code..." />

                  <button className="btn-save-override">Save Manual Changes</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}