import React from 'react';


const rooms = [
  {
    name: 'Suite A — Dental Loft',
    slots: [
      { time: '09:00 AM', patient: 'Marcus T.', detail: 'Porcelain Veneers', type: 'confirmed' },
      { time: '10:30 AM', patient: 'Diana S.', detail: 'Dental Implants', type: 'confirmed' },
      { time: '01:00 PM', patient: 'Robert K.', detail: 'Root Canal', type: 'confirmed' },
    ],
  },
  {
    name: 'Suite B — Laser Room',
    slots: [
      { time: '09:00 AM', patient: 'Aria Loren', detail: 'Botox Retouch', type: 'progress' },
      { time: '10:30 AM', patient: 'Available', detail: 'Clean slot', type: 'available' },
      { time: '01:00 PM', patient: 'Emma W.', detail: 'IPL Laser Resurfacing', type: 'confirmed' },
    ],
  },
  {
    name: 'Suite C — Injectables',
    slots: [
      { time: '09:00 AM', patient: 'Available', detail: 'Clean slot', type: 'available' },
      { time: '10:30 AM', patient: 'Sophia M.', detail: 'Facial Sculpting', type: 'consult' },
      { time: '01:00 PM', patient: 'Available', detail: 'Clean slot', type: 'available' },
    ],
  },
];

export default function MasterScheduleToday() {
  return (
    <div className="schedule-card">
      <div className="schedule-header">
        <div>
          <h3 className="schedule-title">Master Schedule — Today</h3>
          <p className="schedule-subtitle">Real-time clinical workspace allocation</p>
        </div>
        <div className="schedule-legend">
          <span className="legend-item"><span className="dot confirmed"></span> Confirmed</span>
          <span className="legend-item"><span className="dot progress"></span> In Progress</span>
          <span className="legend-item"><span className="dot consult"></span> Consult</span>
        </div>
      </div>

      <div className="rooms-grid">
        {rooms.map((room, idx) => (
          <div key={idx} className="room-column">
            <div className="room-header">{room.name}</div>
            <div className="slots-list">
              {room.slots.map((slot, sIdx) => (
                <div key={sIdx} className="slot-row">
                  <span className="slot-time">{slot.time}</span>
                  <div className={`slot-box ${slot.type}`}>
                    <div className="slot-patient">{slot.patient}</div>
                    <div className="slot-detail">{slot.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}