import React, { useState } from 'react'

const allRfps = [
  {
    id: 'RFP-2026-001',
    title: 'Enterprise Cloud Migration & Compliance Audit',
    client: 'Acme Global Corp',
    dueDate: '2026-09-20',
    totalQuestions: 24,
    completedQuestions: 18,
    status: 'In Progress',
    confidenceScore: 88,
    tags: ['ISO 27001', 'Cloud Security'],
  },
  {
    id: 'RFP-2026-002',
    title: 'Vendor Risk Assessment & SOC 2 Certification',
    client: 'FinTech Solutions Ltd',
    dueDate: '2026-09-12',
    totalQuestions: 15,
    completedQuestions: 15,
    status: 'Review Ready',
    confidenceScore: 94,
    tags: ['SOC 2', 'Data Retention'],
  },
  {
    id: 'RFP-2026-003',
    title: 'Data Privacy & GDPR Governance Agreement',
    client: 'Nexus Healthcare',
    dueDate: '2026-10-01',
    totalQuestions: 30,
    completedQuestions: 10,
    status: 'Draft',
    confidenceScore: 72,
    tags: ['GDPR', 'HIPAA'],
  },
  {
    id: 'RFP-2026-004',
    title: 'SaaS Platform Infrastructure Security Review',
    client: 'Apex Logistics',
    dueDate: '2026-08-28',
    totalQuestions: 40,
    completedQuestions: 40,
    status: 'Submitted',
    confidenceScore: 96,
    tags: ['Infrastructure', 'SLA'],
  },
]

export default function ActiveRfpsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredRfps = allRfps.filter((rfp) => {
    const matchesSearch =
      rfp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rfp.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rfp.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || rfp.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="active-rfps-page">
      {/* Header Bar */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Active RFPs</h1>
          <p className="page-subtitle">
            Manage, track, and complete incoming Request for Proposals
          </p>
        </div>
        <button className="btn-primary">+ Create New RFP</button>
      </div>

      {/* Filter and Search Bar */}
      <div className="controls-bar">
        <div className="search-box">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#64748b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by ID, title, or client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {['All', 'In Progress', 'Review Ready', 'Draft', 'Submitted'].map(
            (status) => (
              <button
                key={status}
                className={`tab-btn ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            )
          )}
        </div>
      </div>

      {/* RFP Table / List */}
      <div className="rfp-table-card">
        <table className="rfp-table">
          <thead>
            <tr>
              <th>RFP DETAILS</th>
              <th>CLIENT</th>
              <th>PROGRESS</th>
              <th>AI CONFIDENCE</th>
              <th>DUE DATE</th>
              <th>STATUS</th>
              <th className="text-right">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredRfps.map((rfp) => {
              const progressPct = Math.round(
                (rfp.completedQuestions / rfp.totalQuestions) * 100
              )

              return (
                <tr key={rfp.id}>
                  <td>
                    <div className="rfp-info">
                      <span className="rfp-id">{rfp.id}</span>
                      <span className="rfp-title-text">{rfp.title}</span>
                      <div className="tag-list">
                        {rfp.tags.map((tag, i) => (
                          <span key={i} className="rfp-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="client-name">{rfp.client}</span>
                  </td>
                  <td>
                    <div className="progress-cell">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <span className="progress-text">
                        {rfp.completedQuestions}/{rfp.totalQuestions} ({progressPct}%)
                      </span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`confidence-score ${
                        rfp.confidenceScore >= 90
                          ? 'score-high'
                          : rfp.confidenceScore >= 80
                          ? 'score-medium'
                          : 'score-low'
                      }`}
                    >
                      {rfp.confidenceScore}% Avg
                    </span>
                  </td>
                  <td>
                    <span className="due-date">{rfp.dueDate}</span>
                  </td>
                  <td>
                    <span
                      className={`status-pill status-${rfp.status
                        .toLowerCase()
                        .replace(' ', '-')}`}
                    >
                      {rfp.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="btn-open-workspace">Open Workspace</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {filteredRfps.length === 0 && (
          <div className="empty-state">
            <p>No active RFPs match your filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}