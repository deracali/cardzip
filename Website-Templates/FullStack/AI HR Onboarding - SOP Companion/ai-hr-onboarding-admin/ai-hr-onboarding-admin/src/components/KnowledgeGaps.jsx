import React from 'react'


const gapsData = [
  {
    id: 1,
    priority: 'High',
    priorityLevel: 'high',
    asks: '14 asks',
    department: 'HR',
    question: 'What is the paternity leave top-up policy?',
  },
  {
    id: 2,
    priority: 'High',
    priorityLevel: 'high',
    asks: '11 asks',
    department: 'Sales',
    question: 'How do rollover credits work on annual plans?',
  },
  {
    id: 3,
    priority: 'Med',
    priorityLevel: 'medium',
    asks: '8 asks',
    department: 'Eng',
    question: 'Where is the SOC2 pen-test report?',
  },
]

export default function KnowledgeGaps() {
  return (
    <div className="knowledge-gaps-container">
      {/* Header */}
      <div className="gaps-header">
        <div className="gaps-title-group">
          <h2>Knowledge Gaps</h2>
          <p className="gaps-subtitle">Top unanswerable employee queries</p>
        </div>
        <span className="unresolved-badge">3 unresolved</span>
      </div>

      {/* Cards List */}
      <div className="gaps-list">
        {gapsData.map((gap) => (
          <div key={gap.id} className="gap-card">
            {/* Meta Top Row */}
            <div className="gap-card-meta">
              <div className="gap-meta-left">
                <span className={`priority-tag priority-${gap.priorityLevel}`}>
                  {gap.priority}
                </span>
                <span className="asks-count">{gap.asks}</span>
              </div>
              <span className="dept-tag">{gap.department}</span>
            </div>

            {/* Question Text */}
            <h3 className="gap-question">{gap.question}</h3>

            {/* Action Link */}
            <button className="assign-btn">
              <span>Assign doc update</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Footer Button */}
      <button className="view-all-btn">View all gaps</button>
    </div>
  )
}