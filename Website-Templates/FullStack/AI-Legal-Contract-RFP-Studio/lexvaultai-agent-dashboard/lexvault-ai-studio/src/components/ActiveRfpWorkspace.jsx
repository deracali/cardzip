import React from 'react'

const questions = [
  {
    id: 'Q4',
    question: 'Explain your compliance model regarding ISO 27001 certification.',
    matchRate: '96% Match',
    matchType: 'high',
    answer:
      'LexVault platform complies fully with ISO/IEC 27001:2022 guidelines. Our information security management systems (ISMS) undergo annual independent audits by accredited third parties, covering end-to-end telemetry and database encryption standards.',
    source: 'LexVault MSA v3.2',
    confidence: 'High',
    actionText: 'Accept Response',
    actionVariant: 'success',
  },
  {
    id: 'Q7',
    question: 'What are your standard data retention and purging policies post agreement termination?',
    matchRate: '85% Match',
    matchType: 'medium',
    badge: 'Legal Review Required',
    badgeType: 'warning',
    answer:
      'Upon agreement termination, standard policy mandates deletion of production data within 30 business days. Backup archives are overwritten on a rolling 90-day cycle. Custom parameters can be drafted as per enterprise request.',
    source: 'LexVault MSA v3.2',
    confidence: 'Medium',
    actionText: 'Send to Review',
    actionVariant: 'warning',
  },
  {
    id: 'Q12',
    question: 'Provide evidence of your SOC 2 Type II audit within the last 12-month window.',
    matchRate: '72% Match',
    matchType: 'low',
    badge: 'Missing Attachment',
    badgeType: 'danger',
    answer:
      'Please refer to our latest SOC 2 Type II report executed in Q3 2024. The detailed report evaluates Security, Availability, and Confidentiality trust principles with zero recorded exceptions.',
    attachmentPlaceholder: 'Click to attach audit report (SOC_2_Report_2024.pdf)',
    source: 'LexVault MSA v3.2',
    confidence: 'Medium',
    actionText: 'Attach File',
    actionVariant: 'danger',
  },
]

export default function ActiveRfpWorkspace() {
  return (
    <div className="rfp-workspace-card">
      <div className="rfp-header">
        <div className="rfp-title-group">
          <h3 className="rfp-title">Active RFP Workspace</h3>
          <span className="live-badge">LIVE</span>
        </div>
        <button className="btn-upload">+ Upload New RFP</button>
      </div>

      <div className="rfp-questions-list">
        {questions.map((q) => (
          <div key={q.id} className="rfp-question-card">
            <div className="q-header">
              <span className="q-id">{q.id}</span>
              <span className="q-text">{q.question}</span>
              <div className="q-badges">
                <span className={`match-badge match-${q.matchType}`}>{q.matchRate}</span>
                {q.badge && (
                  <span className={`status-tag tag-${q.badgeType}`}>
                    {q.badgeType === 'warning' && '⚠️ '}
                    {q.badgeType === 'danger' && '⚠️ '}
                    {q.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="q-answer-box">
              <p className="q-answer">{q.answer}</p>
              {q.attachmentPlaceholder && (
                <div className="attachment-dropzone">
                  <span className="attachment-icon">🏷️</span>
                  <span>{q.attachmentPlaceholder}</span>
                </div>
              )}
            </div>

            <div className="q-footer">
              <div className="q-meta">
                <span>Source: <strong>{q.source}</strong></span>
                <span className="meta-divider">|</span>
                <span>AI Confidence: <strong className={`confidence-${q.confidence.toLowerCase()}`}>{q.confidence}</strong></span>
              </div>
              <button className={`btn-action btn-${q.actionVariant}`}>
                {q.actionText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}