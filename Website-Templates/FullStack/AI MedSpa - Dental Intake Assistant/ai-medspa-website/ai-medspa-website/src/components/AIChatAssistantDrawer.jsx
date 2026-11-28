import React, { useState } from 'react'
import {
  Zap,
  MessageSquare,
  X,
  Maximize2,
  Shield,
  UploadCloud,
  Send,
  Paperclip,
  CheckCircle2,
  User,
} from 'lucide-react'


export default function AIChatAssistantDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('Invisalign')
  const [selectedTime, setSelectedTime] = useState('Tue 3:00 PM')

  const toggleChat = () => setIsOpen(!isOpen)

  return (
    <>
      {/* 1. Backdrop Overlay when chat is open */}
      {isOpen && (
        <div className="chat-backdrop-overlay" onClick={toggleChat} />
      )}

      <div className="ai-chat-wrapper">
        {/* Floating Action Button (Trigger) */}
        {!isOpen && (
          <button className="ai-assistant-pill-btn" onClick={toggleChat}>
            <span className="pill-status-dot" />
            <Zap size={13} className="pill-zap-icon" />
            <span className="pill-text">AI Care Assistant Online</span>
            <div className="pill-avatar-box">
              <MessageSquare size={14} className="pill-chat-icon" />
              <span className="pill-notification-dot" />
            </div>
          </button>
        )}

        {/* 2. Expanded Chatbot Drawer */}
        {isOpen && (
          <div className="chat-drawer-container">
            {/* Header */}
            <div className="drawer-header">
              <div className="header-user-info">
                <div className="assistant-avatar">
                  <User size={16} color="#060913" />
                </div>
                <div>
                  <h4 className="assistant-name">Clara — AI Triage</h4>
                  <p className="assistant-title">Glow MedSpa & Dental Assistant</p>
                </div>
              </div>
              <div className="header-actions">
                <button className="icon-btn" title="Expand">
                  <Maximize2 size={14} />
                </button>
                <button className="icon-btn" onClick={toggleChat} title="Close">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Sub-Header Status Bar */}
            <div className="drawer-status-bar">
              <Shield size={12} className="status-shield-icon" />
              <span>Encrypted Health Portal</span>
              <span className="status-subtext">• HIPAA Compliant</span>
            </div>

            {/* Scrollable Message Area */}
            <div className="drawer-body">
              {/* AI Welcome Bubble */}
              <div className="chat-bubble ai-bubble">
                Hi I'm Clara, your AI care assistant at Glow MedSpa & Dental. How can I help you today?
              </div>

              {/* Quick Option Pills */}
              <div className="options-pills-row">
                {['Invisalign', 'Botox & Fillers', 'Emergency', 'Teeth Whitening'].map((opt) => (
                  <button
                    key={opt}
                    className={`option-chip ${selectedService === opt ? 'selected' : ''}`}
                    onClick={() => setSelectedService(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {/* User Response Bubble */}
              <div className="user-bubble-wrapper">
                <div className="chat-bubble user-bubble">I'd like to book an Invisalign consult</div>
                <span className="timestamp">You • 10:42 AM</span>
              </div>

              {/* Section 1: AI Medical Pre-Screening */}
              <div className="card-block">
                <div className="card-block-title">AI Medical Pre-Screening</div>
                <p className="card-block-subtext">Please clarify your clinical intent for this booking:</p>
                <div className="chips-wrap">
                  <button className="action-chip active">First-Time Aligners</button>
                  <button className="action-chip">Has 3D Optical Scan</button>
                  <button className="action-chip">Needs Whitening Combo</button>
                </div>
              </div>

              {/* Section 2: Upload Insurance Card Coverage Check */}
              <div className="card-block">
                <div className="card-block-title">Upload your insurance card for coverage check</div>
                <div className="upload-dropzone">
                  <UploadCloud size={20} className="upload-icon" />
                  <span className="upload-text">Upload Front & Back Card</span>
                </div>
                <div className="verified-badge">
                  <CheckCircle2 size={12} className="check-icon" />
                  <span>Active Insurance Verified: <strong>Aetna PPO Platinum</strong></span>
                </div>
              </div>

              {/* Section 3: Consultation Timetable & Deposit */}
              <div className="card-block">
                <div className="card-block-title">Consultation Timetable</div>
                <p className="card-block-subtext">Select your preferred slot with Dr. Aris:</p>
                <div className="timetable-pills">
                  {['Mon 11:30 AM', 'Tue 3:00 PM', 'Wed 10:00 AM'].map((time) => (
                    <button
                      key={time}
                      className={`time-chip ${selectedTime === time ? 'active' : ''}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                <button className="confirm-deposit-btn">Pay $50 Deposit & Confirm</button>
              </div>
            </div>

            {/* Footer Input Area */}
            <div className="drawer-footer">
              <button className="footer-attach-btn">
                <Paperclip size={16} />
              </button>
              <input
                type="text"
                className="chat-input"
                placeholder="Type your message..."
              />
              <button className="chat-send-btn">
                <Send size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}