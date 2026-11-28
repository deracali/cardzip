import React from 'react';


const feedEvents = [
  {
    id: 1,
    text: 'Rep Sarah J. pushed follow-up email to HubSpot',
    time: '12s ago',
    tag: 'CRM',
    type: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    id: 2,
    text: 'User John D. allocated 5 new Enterprise seats',
    time: '2m ago',
    tag: 'Licenses',
    type: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="20" y1="8" x2="20" y2="14" />
        <line x1="23" y1="11" x2="17" y2="11" />
      </svg>
    ),
  },
  {
    id: 3,
    text: 'API rate limit 82% on Salesforce bulk endpoint',
    time: '4m ago',
    tag: 'Warning',
    type: 'amber',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    id: 4,
    text: 'SOC 2 evidence pack exported for Q1 review',
    time: '11m ago',
    tag: 'Compliance',
    type: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    id: 5,
    text: 'Salesforce sync retry failed for 1 call chunk',
    time: '21m ago',
    tag: 'Error',
    type: 'red',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    ),
  },
];

export default function SystemActivityFeed() {
  return (
    <div className="activity-feed-container">
      {/* Header */}
      <div className="feed-header">
        <div className="title-group">
          <span className="live-pulse-dot"></span>
          <h3 className="feed-title">System Activity Feed</h3>
          <span className="streaming-meta">Real-time · streaming</span>
        </div>
        <a href="#audit-log" className="audit-log-link">
          View audit log <span>→</span>
        </a>
      </div>

      {/* Horizontal Feed Row */}
      <div className="feed-cards-grid">
        {feedEvents.map((event) => (
          <div key={event.id} className="feed-card">
            <div className={`event-icon-box theme-${event.type}`}>
              {event.icon}
            </div>

            <div className="feed-card-content">
              <p className="event-text">{event.text}</p>
              <div className="event-meta-row">
                <span className="event-time">{event.time}</span>
                <span className={`event-badge tag-${event.type}`}>
                  {event.tag}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}