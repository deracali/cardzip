import React, { useState } from 'react';
import { ArrowLeftRight, Sparkles, Send } from 'lucide-react';

export default function ChatPanel() {
  const [replyText, setReplyText] = useState('');

  const messages = [
    {
      id: 1,
      sender: 'Sophia',
      time: '11:42 AM',
      type: 'incoming',
      text: 'Hi there! I saw your Invisalign promo online. I want to schedule a consult, but I need to make sure my Delta Dental plan is accepted here.',
    },
    {
      id: 2,
      sender: 'Sarah (Agent)',
      time: '11:43 AM',
      type: 'outgoing',
      text: 'Hello Sophia! Welcome to Glow. Yes, we are premier providers with Delta Dental. Most plans cover up to 50% of Invisalign orthodontics!',
    },
    {
      id: 3,
      sender: 'Sophia',
      time: '11:44 AM',
      type: 'incoming',
      text: "That's awesome. I also wanted to see if I could do botox on the same day as my consultation? Or is that too much at once?",
    },
  ];

  const suggestedReply =
    'Yes, Sophia! At Glow, we specialize in clinical-luxe dual treatments. You can easily do your cosmetic...';

  const handleInsertSuggestion = () => {
    setReplyText(
      'Yes, Sophia! We can absolutely book your Botox session alongside your dental scan...'
    );
  };

  return (
    <div className="chat-panel-container">
      {/* Header */}
      <div className="chat-header">
        <div className="patient-profile">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
            alt="Sophia Martinez"
            className="avatar-img"
          />
          <div>
            <h2 className="patient-title">Sophia Martinez</h2>
            <p className="patient-subtitle">Active Invisalign Consultation</p>
          </div>
        </div>
        <button className="btn-transfer">
          <ArrowLeftRight size={14} />
          <span>Transfer</span>
        </button>
      </div>

      {/* Messages Thread */}
      <div className="chat-messages font-sans">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.type}`}>
            <div className="message-bubble">{msg.text}</div>
            <span className="message-meta">
              {msg.sender} • {msg.time}
            </span>
          </div>
        ))}

        {/* AI Suggested Response Box */}
        <div className="ai-suggestion-box">
          <div className="ai-suggestion-title">
            <Sparkles size={14} />
            <span>AI SUGGESTED REPLY</span>
          </div>
          <p className="ai-suggestion-text">{suggestedReply}</p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="chat-footer">
        {/* AI Auto-Complete Bar */}
        <div className="ai-prompt-bar">
          <div className="ai-prompt-left">
            <Sparkles size={15} className="ai-sparkle-icon" />
            <span>Use AI suggestion? (Press Tab to insert)</span>
          </div>
          <button className="btn-autocomplete" onClick={handleInsertSuggestion}>
            Auto-Complete
          </button>
        </div>

        {/* Input Box */}
        <div className="chat-input-bar">
          <input
            type="text"
            className="chat-input"
            placeholder="Yes, Sophia! We can absolutely book your Botox session alongside your dental scan..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <button className="btn-send">
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}