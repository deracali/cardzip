import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  ChevronDown, 
  Bell, 
  AlertTriangle 
} from 'lucide-react';


export default function Header({ onEmergencyOverride }) {
  const [selectedLocation, setSelectedLocation] = useState('Beverly Hills');
  const [searchValue, setSearchValue] = useState('');

  return (
    <header className="admin-header">
      {/* Search Bar Input */}
      <div className="header-search-container">
        <Search size={16} className="search-icon" />
        <input 
          type="text" 
          className="search-input"
          placeholder="Search patients, services, records..." 
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      {/* Right Controls Cluster */}
      <div className="header-actions-group">
        {/* Location Dropdown Pill */}
        <div className="location-selector">
          <MapPin size={15} className="location-pin-icon" />
          <span className="location-name">{selectedLocation}</span>
          <ChevronDown size={14} className="dropdown-arrow-icon" />
        </div>

        {/* Live Sync Status Pill */}
        <div className="live-sync-pill">
          <span className="live-sync-dot"></span>
          <span className="live-sync-label">Live Sync</span>
        </div>

        {/* Notification Bell Circle */}
        <button type="button" className="notification-btn" aria-label="Notifications">
          <Bell size={16} className="bell-icon" />
          <span className="notification-badge">3</span>
        </button>

        {/* Emergency Override Button */}
        <button 
          type="button" 
          className="emergency-override-btn"
          onClick={onEmergencyOverride}
        >
          <AlertTriangle size={15} className="emergency-icon" />
          <span>EMERGENCY OVERRIDE</span>
        </button>
      </div>
    </header>
  );
}