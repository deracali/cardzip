import React, { useState } from 'react'

const initialApprovalItems = [
  {
    id: 'APP-101',
    documentTitle: 'SaaS_Addendum_V2.docx',
    author: 'Alex Chen',
    category: 'SaaS Agreement',
    submittedAt: '2 hours ago',
    fileType: 'DOCX',
    hasPdfPreview: true,
    status: 'Pending',
    clauseContent: `The Provider agrees to maintain a minimum operational uptime SLA of 99.95% during each calendar month. In the event of failure to meet this threshold, Customer shall be entitled to a service credit equal to 10% of the monthly subscription fee.`,
  },
  {
    id: 'APP-102',
    documentTitle: 'GDPR_Data_Addendum.pdf',
    author: 'Sarah Jenkins',
    category: 'Privacy & Data',
    submittedAt: '4 hours ago',
    fileType: 'PDF',
    hasPdfPreview: true,
    status: 'Approved',
    clauseContent: `Personal Data shall be processed strictly in accordance with GDPR principles. Personal data stored within primary database instances will be encrypted at rest using AES-256 standards.`,
  },
  {
    id: 'APP-103',
    documentTitle: 'Liability_Clause_Exclusion.docx',
    author: 'Marcus Brody',
    category: 'Liability',
    submittedAt: 'Yesterday',
    fileType: 'DOCX',
    hasPdfPreview: true,
    status: 'Rejected',
    clauseContent: `Neither party shall be liable for indirect, incidental, or consequential damages. Maximum aggregate liability under this agreement shall not exceed $50,000 USD.`,
  },
]

export default function ReviewAndApprovalPage() {
  const [items, setItems] = useState(initialApprovalItems)
  const [selectedItemId, setSelectedItemId] = useState('APP-101')
  const [rejectionNote, setRejectionNote] = useState('')

  const selectedItem = items.find((item) => item.id === selectedItemId)

  const handleStatusChange = (id, newStatus) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    )
  }

  return (
    <div className="review-approval-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Review & Approval</h1>
          <p className="page-subtitle">
            Inspect generated compliance clauses, preview source documents, and approve or reject submissions.
          </p>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="review-grid">
        {/* Left Column: Submissions List */}
        <div className="submissions-panel">
          <div className="panel-header">
            <h3>Pending Items</h3>
            <span className="badge-count">
              {items.filter((i) => i.status === 'Pending').length}
            </span>
          </div>

          <div className="submissions-list">
            {items.map((item) => (
              <div
                key={item.id}
                className={`submission-card ${
                  selectedItemId === item.id ? 'active' : ''
                }`}
                onClick={() => setSelectedItemId(item.id)}
              >
                <div className="card-top">
                  <span className="doc-name">{item.documentTitle}</span>
                  <span
                    className={`status-pill status-${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="card-bottom">
                  <span className="author">By {item.author}</span>
                  <span className="time">{item.submittedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Review Details & Document Inspector */}
        {selectedItem && (
          <div className="inspector-panel">
            {/* Action Bar */}
            <div className="inspector-header">
              <div>
                <h2>{selectedItem.documentTitle}</h2>
                <span className="inspector-meta">
                  {selectedItem.category} • Submitted by {selectedItem.author}
                </span>
              </div>

              <div className="action-buttons">
                <button
                  className="btn-reject"
                  onClick={() => handleStatusChange(selectedItem.id, 'Rejected')}
                >
                  Reject
                </button>
                <button
                  className="btn-approve"
                  onClick={() => handleStatusChange(selectedItem.id, 'Approved')}
                >
                  Approve Clause
                </button>
              </div>
            </div>

            {/* Content Preview Body */}
            <div className="inspector-body">
              <div className="clause-review-box">
                <div className="box-header">
                  <span className="box-title">EXTRACTED CLAUSE PROPOSAL</span>
                  <div className="file-types">
                    <button className="type-tag">{selectedItem.fileType}</button>
                    {selectedItem.hasPdfPreview && (
                      <button className="type-tag pdf">PDF PREVIEW</button>
                    )}
                  </div>
                </div>
                <div className="clause-text">{selectedItem.clauseContent}</div>
              </div>

              {/* Feedback & Review Form */}
              <div className="review-feedback-box">
                <label className="feedback-label">Reviewer Comments / Rejection Reason</label>
                <textarea
                  className="feedback-textarea"
                  rows="3"
                  placeholder="Add notes for the author before returning for revisions..."
                  value={rejectionNote}
                  onChange={(e) => setRejectionNote(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}