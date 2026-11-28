import React, { useState } from 'react'
import { Zap, Phone, Camera, Send, Check } from 'lucide-react'



export default function DispatchChatWidget() {
  const [selectedChip, setSelectedChip] = useState('AC Not Cooling')
  const [message, setMessage] = useState('')

  return (
    <div className="chat-container">
      {/* Top Header Card Inside Widget */}
      <div className="chat-header">
        <div className="agent-avatar">
          <Zap size={12} className="agent-icon" />
        </div>
        <div className="agent-info">
          <div className="agent-name">Max — Instant Dispatch</div>
          <div className="agent-status">
            <span className="status-dot" />
            <Zap size={10} className="flash-icon" />
            <span>Responds in &lt; 1s</span>
          </div>
        </div>
        <button className="call-btn">
          <Phone size={11} />
          <span>Call</span>
        </button>
      </div>

      {/* Messages Body */}
      <div className="chat-messages">
        {/* Agent Greeting */}
        <div className="message-group agent">
          <div className="bubble agent-bubble">
            Hi! I'm Max, your instant dispatch agent for Apex HVAC. What can I help you with today?
          </div>
          <span className="timestamp">2:14 PM</span>
        </div>

        {/* Quick Action Chips */}
        <div className="chips-row">
          <button
            className={`chip-btn ${selectedChip === 'AC Not Cooling' ? 'active' : ''}`}
            onClick={() => setSelectedChip('AC Not Cooling')}
          >
            <span>AC Not Cooling</span>
            {selectedChip === 'AC Not Cooling' && <Check size={12} />}
          </button>

          <button
            className={`chip-btn urgent ${selectedChip === 'Emergency Leak' ? 'active-urgent' : ''}`}
            onClick={() => setSelectedChip('Emergency Leak')}
          >
            <span className="chip-dot" />
            <span>Emergency Leak</span>
          </button>

          <button
            className={`chip-btn ${selectedChip === 'Heater Maintenance' ? 'active' : ''}`}
            onClick={() => setSelectedChip('Heater Maintenance')}
          >
            <span>Heater Maintenance</span>
          </button>
        </div>

        {/* User Response */}
        <div className="message-group user">
          <div className="bubble user-bubble">
            My AC unit stopped blowing cold air about an hour ago. It's 95°F outside.
          </div>
          <span className="timestamp align-right">2:14 PM</span>
        </div>

        {/* Agent Follow-up */}
        <div className="message-group agent">
          <div className="bubble agent-bubble">
            I understand — that sounds uncomfortable. Can you share a photo of your unit or the model number? This helps us bring the right parts.
          </div>
          <span className="timestamp">2:14 PM</span>
        </div>

        {/* Media Upload Box */}
        <div className="upload-box">
          <Camera size={20} className="upload-icon" />
          <div className="upload-title">Upload Photo or Video</div>
          <div className="upload-subtitle">Tap to capture equipment photo or model number</div>
          <div className="upload-formats">JPG • PNG • MP4</div>
        </div>

        {/* User Attachment Preview */}
        <div className="message-group user">
          <div className="media-preview-container">
            <img
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400"
              alt="Equipment unit preview"
              className="media-preview-img"
            />
          </div>
          <span className="timestamp align-right">2:15 PM</span>
        </div>
      </div>

      {/* Input Bar */}
      <div className="chat-input-bar">
        <button className="media-attach-btn" title="Attach file">
          <Camera size={16} />
        </button>
        <input
          type="text"
          className="chat-input"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="send-btn" title="Send message">
          <Send size={14} className="send-icon" />
        </button>
      </div>
    </div>
  )
}