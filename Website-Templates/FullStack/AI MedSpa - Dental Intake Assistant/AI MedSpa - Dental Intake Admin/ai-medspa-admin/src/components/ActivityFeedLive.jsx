import React from 'react';


const feedItems = [
  { time: '09:42 AM', text: 'Sophia M. completed 3D facial preview', color: 'teal' },
  { time: '09:38 AM', text: 'AI flagged scan #B831 for manual review', color: 'orange' },
  { time: '09:35 AM', text: 'Dr. Rostova approved veneer plan for Marcus T.', color: 'teal' },
  { time: '09:30 AM', text: 'Suite B: Botox session started (Patient: Aria L.)', color: 'blue' },
  { time: '09:22 AM', text: 'New patient registration: James K. (#GL-8850)', color: 'darkblue' },
];

export default function ActivityFeedLive() {
  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3 className="activity-title">Activity Feed — Live</h3>
        <div className="live-pill">
          <span className="live-dot"></span> Live Updates
        </div>
      </div>

      <div className="activity-timeline">
        {feedItems.map((item, idx) => (
          <div key={idx} className="timeline-item">
            <div className={`timeline-bar ${item.color}`}></div>
            <div className="timeline-content">
              <span className="timeline-time">{item.time}</span>
              <p className="timeline-text">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}