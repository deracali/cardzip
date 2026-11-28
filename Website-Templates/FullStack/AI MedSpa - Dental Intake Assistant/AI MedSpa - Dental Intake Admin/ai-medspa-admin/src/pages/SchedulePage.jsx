import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, 
  Filter, Clock, User, MapPin, CheckCircle 
} from 'lucide-react';


const scheduleTimeSlots = ['08:00 AM', '09:00 AM', '10:30 AM', '12:00 PM', '01:00 PM', '02:30 PM', '04:00 PM'];

const roomsData = [
  {
    id: 'suite-a',
    title: 'Suite A — Dental Loft',
    appointments: {
      '09:00 AM': { patient: 'Marcus T.', service: 'Porcelain Veneers', type: 'confirmed', doctor: 'Dr. Rostova' },
      '10:30 AM': { patient: 'Diana S.', service: 'Dental Implants', type: 'confirmed', doctor: 'Dr. Rostova' },
      '01:00 PM': { patient: 'Robert K.', service: 'Root Canal', type: 'confirmed', doctor: 'Dr. Rostova' },
    }
  },
  {
    id: 'suite-b',
    title: 'Suite B — Laser Room',
    appointments: {
      '09:00 AM': { patient: 'Aria Loren', service: 'Botox Retouch', type: 'progress', doctor: 'Dr. Vance' },
      '10:30 AM': { patient: 'Available', service: 'Clean slot', type: 'available' },
      '01:00 PM': { patient: 'Emma W.', service: 'IPL Laser Resurfacing', type: 'confirmed', doctor: 'Dr. Vance' },
    }
  },
  {
    id: 'suite-c',
    title: 'Suite C — Injectables',
    appointments: {
      '09:00 AM': { patient: 'Available', service: 'Clean slot', type: 'available' },
      '10:30 AM': { patient: 'Sophia M.', service: 'Facial Sculpting', type: 'consult', doctor: 'Dr. Chen' },
      '01:00 PM': { patient: 'Available', service: 'Clean slot', type: 'available' },
    }
  }
];

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState('Today, Sep 9, 2026');

  return (
    <div className="schedule-page-wrapper">
      {/* Page Header */}
      <header className="schedule-header">
        <div>
          <div className="breadcrumb">Workspace <ChevronRight size={12} /> Master Schedule</div>
          <h1 className="page-title">Master Schedule — Today</h1>
          <p className="page-subtitle">Real-time clinical workspace & room capacity management</p>
        </div>

        <div className="header-actions">
          <div className="date-picker-bar">
            <button className="nav-arrow"><ChevronLeft size={16} /></button>
            <span className="current-date"><CalendarIcon size={14} /> {selectedDate}</span>
            <button className="nav-arrow"><ChevronRight size={16} /></button>
          </div>
          <button className="btn-add-appt">
            <Plus size={15} /> Book Appointment
          </button>
        </div>
      </header>

      {/* Control Strip & Legend */}
      <div className="schedule-control-card">
        <div className="status-legend">
          <span className="legend-badge"><span className="indicator confirmed"></span> Confirmed</span>
          <span className="legend-badge"><span className="indicator progress"></span> In Progress</span>
          <span className="legend-badge"><span className="indicator consult"></span> Consult</span>
          <span className="legend-badge"><span className="indicator available"></span> Available</span>
        </div>

        <div className="room-filters">
          <button className="filter-chip active">All Suites</button>
          <button className="filter-chip">Dental Loft</button>
          <button className="filter-chip">Laser Room</button>
          <button className="filter-chip">Injectables</button>
        </div>
      </div>

      {/* Grid Layout Matrix */}
      <div className="schedule-grid-container">
        <div className="time-column-header">TIME</div>
        {roomsData.map(room => (
          <div key={room.id} className="room-column-header">
            <MapPin size={13} /> {room.title}
          </div>
        ))}

        {scheduleTimeSlots.map(time => (
          <React.Fragment key={time}>
            {/* Time Slot Row Title */}
            <div className="time-cell">{time}</div>

            {/* Suite Columns */}
            {roomsData.map(room => {
              const appt = room.appointments[time];
              if (appt) {
                return (
                  <div key={`${room.id}-${time}`} className={`schedule-slot-card ${appt.type}`}>
                    <div className="slot-top">
                      <span className="slot-patient-name">{appt.patient}</span>
                      {appt.type === 'progress' && <span className="live-dot-pulse"></span>}
                    </div>
                    <span className="slot-service">{appt.service}</span>
                    {appt.doctor && <span className="slot-doc"><User size={10} /> {appt.doctor}</span>}
                  </div>
                );
              }
              return (
                <div key={`${room.id}-${time}`} className="schedule-slot-card empty">
                  <span className="empty-text">+ Add Slot</span>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}