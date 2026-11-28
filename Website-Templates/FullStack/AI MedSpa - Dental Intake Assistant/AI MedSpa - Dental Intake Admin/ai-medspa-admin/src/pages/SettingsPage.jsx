import React, { useState } from 'react';
import { 
  User, Bell, Shield, Sliders, Database, 
  Save, ChevronRight, Check, Sparkles 
} from 'lucide-react';


export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('ai-triage');
  const [autoApproveScore, setAutoApproveScore] = useState(90);
  const [enable3dMesh, setEnable3dMesh] = useState(true);
  const [notifyUrgent, setNotifyUrgent] = useState(true);

  return (
    <div className="settings-page-wrapper">
      {/* Header */}
      <header className="settings-header">
        <div>
          <div className="breadcrumb">System <ChevronRight size={12} /> Platform Settings</div>
          <h1 className="page-title">Settings & Configuration</h1>
          <p className="page-subtitle">Manage AI threshold rules, clinic preferences, and security access</p>
        </div>
        <button className="btn-primary"><Save size={14} /> Save Changes</button>
      </header>

      {/* Main Settings Panel Container */}
      <div className="settings-card-layout">
        {/* Navigation Sidebar */}
        <aside className="settings-sidebar">
          <button className={`nav-item ${activeTab === 'ai-triage' ? 'active' : ''}`} onClick={() => setActiveTab('ai-triage')}>
            <Sparkles size={16} /> AI Triage & Rules
          </button>
          <button className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <User size={16} /> Clinic Profile
          </button>
          <button className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
            <Bell size={16} /> Notifications
          </button>
          <button className={`nav-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
            <Shield size={16} /> Security & HIPAA
          </button>
          <button className={`nav-item ${activeTab === 'integrations' ? 'active' : ''}`} onClick={() => setActiveTab('integrations')}>
            <Database size={16} /> Data Integrations
          </button>
        </aside>

        {/* Content Panel */}
        <main className="settings-content">
          {activeTab === 'ai-triage' && (
            <div className="settings-section">
              <h2 className="section-title">AI Triage Automation Thresholds</h2>
              <p className="section-desc">Configure automated diagnostic matching confidence bounds.</p>

              <div className="form-group">
                <label className="input-label">Auto-Approval Confidence Level ({autoApproveScore}%)</label>
                <input 
                  type="range" 
                  min="70" 
                  max="99" 
                  value={autoApproveScore} 
                  onChange={(e) => setAutoApproveScore(e.target.value)}
                  className="slider-input" 
                />
                <span className="help-text">Cases scoring above {autoApproveScore}% match score will skip manual queue triage.</span>
              </div>

              <hr className="divider" />

              <div className="toggle-row">
                <div>
                  <div className="toggle-title">Enable Real-Time 3D Mesh Inspection</div>
                  <div className="toggle-desc">Generate interactable facial rendering meshes for incoming patient scans.</div>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={enable3dMesh} onChange={(e) => setEnable3dMesh(e.target.checked)} />
                  <span className="slider round"></span>
                </label>
              </div>

              <hr className="divider" />

              <div className="toggle-row">
                <div>
                  <div className="toggle-title">High Urgency Alerts</div>
                  <div className="toggle-desc">Push instant notifications when flagged diagnostic anomalies are detected.</div>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={notifyUrgent} onChange={(e) => setNotifyUrgent(e.target.checked)} />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          )}

          {activeTab !== 'ai-triage' && (
            <div className="settings-placeholder">
              <h3>{activeTab.replace('-', ' ').toUpperCase()} CONFIGURATION</h3>
              <p>Configure details for {activeTab} section here.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}