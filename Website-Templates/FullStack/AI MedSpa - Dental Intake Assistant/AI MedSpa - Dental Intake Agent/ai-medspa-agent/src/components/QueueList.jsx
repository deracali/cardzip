import React, { useState } from 'react';

export default function QueueList() {
  const [activeFilter, setActiveFilter] = useState('Chat');
  const [selectedPatientId, setSelectedPatientId] = useState(1);

  const queueData = [
    {
      id: 1,
      name: 'Sophia Martinez',
      time: '1m 02s',
      message: 'I want to know if delta dental covers invi...',
      tag: 'Invisalign Promo',
      match: 'AI: 94% Match',
    },
    {
      id: 2,
      name: 'Marcus Vance',
      time: '2m 14s',
      message: 'Woke up with swelling near my rear mol...',
      tag: 'Emergency Pain',
      match: 'AI: 88% Match',
    },
    {
      id: 3,
      name: 'Elena Rostova',
      time: '3m 45s',
      message: 'Do you have any botox/filler combo app...',
      tag: 'Lip Filler Consultation',
      match: 'AI: 92% Match',
    },
    {
      id: 4,
      name: 'David Kim',
      time: '5m 12s',
      message: 'Scheduling a long overdue scaling appoi...',
      tag: 'Deep Cleaning',
      match: 'AI: 75% Match',
    },
    {
      id: 5,
      name: 'Chloe Sterling',
      time: '8m 30s',
      message: 'Are the consultations for ceramic venee...',
      tag: 'Veneers Quote',
      match: 'AI: 81% Match',
    },
  ];

  return (
    <div className="queue-list-container">
      {/* Top Filter Tabs */}
      <div className="filter-tabs">
        {['Chat', 'Calls', 'AI Esc'].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeFilter === tab ? 'active' : ''}`}
            onClick={() => setActiveFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Queue Items */}
      <div className="queue-items">
        {queueData.map((item) => {
          const isSelected = selectedPatientId === item.id;
          return (
            <div
              key={item.id}
              className={`queue-card ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedPatientId(item.id)}
            >
              <div className="queue-card-header">
                <span className="patient-name">{item.name}</span>
                <span className="wait-time">{item.time}</span>
              </div>
              <p className="queue-card-msg">{item.message}</p>
              <div className="queue-card-tags">
                <span className="category-tag">{item.tag}</span>
                <span className="match-tag">{item.match}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}