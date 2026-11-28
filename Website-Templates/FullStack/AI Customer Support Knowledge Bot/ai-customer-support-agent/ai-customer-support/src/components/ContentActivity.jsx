import React from 'react'

const activityIcons = {
  file: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.934a.5.5 0 0 0-.777-.416L16 11" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  ),
  mic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  ),
  megaphone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 11 18-5v12L3 13v-2z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </svg>
  ),
  printer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
}

const activities = [
  {
    type: 'file',
    title: 'MLS Description created for 742 Evergreen Terrace',
    time: '12 min ago',
  },
  {
    type: 'video',
    title: 'Instagram Reel Script generated for 1847 Oceanview',
    time: '2h ago',
  },
  {
    type: 'mic',
    title: 'Virtual Tour Narration for 1847 Oceanview',
    time: '3h ago',
  },
  {
    type: 'megaphone',
    title: 'Facebook Ad Copy generated',
    time: '5h ago',
  },
  {
    type: 'printer',
    title: 'Property Flyer PDF exported for Park Avenue',
    time: 'Yesterday',
  },
  {
    type: 'compass',
    title: 'Neighborhood Guide drafted for Park Avenue',
    time: 'Yesterday',
  },
]

export default function ContentActivity() {
  return (
    <section className="activity-card">
      <h3 className="activity-heading">AI Content Activity</h3>
      <div className="activity-list">
        {activities.map((act, index) => (
          <div key={index} className="activity-item">
            <div className="activity-icon-wrapper">
              {activityIcons[act.type]}
            </div>
            <div className="activity-info">
              <p className="activity-title">{act.title}</p>
              <small className="activity-time">{act.time}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}