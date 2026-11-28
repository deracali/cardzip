import React, { useState } from 'react';
import { Phone, Bell } from 'lucide-react';

export default function Header() {
  const [isAvailable, setIsAvailable] = useState(true);

  return (
    <header className="glow-header">
      {/* Quick Dial Search Input */}
      <div className="search-wrapper">
        <Phone size={15} className="search-icon" />
        <input
          type="text"
          placeholder="Quick dial phone or input patient ID..."
          className="search-input"
        />
      </div>

      {/* Action Controls */}
      <div className="header-actions">
        {/* Available Toggle */}
        <div className="toggle-group">
          <button
            type="button"
            onClick={() => setIsAvailable(!isAvailable)}
            className={`toggle-switch ${isAvailable ? 'available' : ''}`}
          >
            <span className="toggle-thumb" />
          </button>
          <span className="toggle-label">Available</span>
        </div>

        {/* Average Handling Time Badge */}
        <div className="aht-badge">
          <span>AHT:</span>
          <span className="aht-value">3m 12s</span>
        </div>

        {/* Notification Bell Button */}
        <button type="button" className="btn-icon">
          <Bell size={16} />
        </button>

        {/* Escalate CTA */}
        <button type="button" className="btn-escalate">
          Escalate to Doctor
        </button>
      </div>
    </header>
  );
}