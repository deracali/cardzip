import React from 'react'

const approvals = [
  {
    fileName: 'SaaS_Addendum_V2.docx',
    author: 'Alex Chen',
    status: 'Pending',
    statusVariant: 'warning',
  },
  {
    fileName: 'GDPR_Data_Addendum.pdf',
    author: 'Sarah Jenkins',
    status: 'Approved',
    statusVariant: 'success',
  },
  {
    fileName: 'Liability_Clause_Exclusion.docx',
    author: 'Marcus Brody',
    status: 'Rejected',
    statusVariant: 'danger',
  },
]

export default function PendingApprovals() {
  return (
    <div className="approvals-card">
      {/* Header */}
      <div className="approvals-header">
        <h3 className="approvals-title">Pending Approvals</h3>
        <span className="count-badge">4</span>
      </div>

      {/* List */}
      <ul className="approvals-list">
        {approvals.map((item, idx) => (
          <li key={idx} className="approval-item">
            <div className="approval-info">
              <span className="file-title">{item.fileName}</span>
              <span className="file-author">Submitted by {item.author}</span>
            </div>

            <div className="approval-actions">
              <span className={`status-badge status-${item.statusVariant}`}>
                {item.status}
              </span>
              <button className="type-btn">W</button>
              <button className="type-btn">PDF</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Footer link */}
      <a href="#all-approvals" className="view-all-link">
        View All Approvals &rarr;
      </a>
    </div>
  )
}