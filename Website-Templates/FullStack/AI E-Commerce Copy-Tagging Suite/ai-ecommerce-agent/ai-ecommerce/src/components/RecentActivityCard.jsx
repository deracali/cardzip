import React from 'react'

const activities = [
  {
    id: '1',
    timestamp: '10 mins ago',
    description: 'Shopify sync completed successfully for 45 newly tagged items',
  },
  {
    id: '2',
    timestamp: '34 mins ago',
    description: "AI vision scanner processed 'Cargo Work Pants' (4 matching tags found)",
  },
  {
    id: '3',
    timestamp: '1 hr ago',
    description: 'Alt-text generator bulk applied captions to 12 listings without alt tags',
  },
  {
    id: '4',
    timestamp: '2 hrs ago',
    description: "Marc J. updated default copy tone preference to 'Streetwear'",
  },
]

export default function RecentActivityCard() {
  return (
    <div className="activity-card">
      <h3 className="activity-title">Recent Activity</h3>

      <div className="activity-list">
        {activities.map((item) => (
          <div key={item.id} className="activity-item">
            <span className="activity-time">{item.timestamp}</span>
            <p className="activity-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}