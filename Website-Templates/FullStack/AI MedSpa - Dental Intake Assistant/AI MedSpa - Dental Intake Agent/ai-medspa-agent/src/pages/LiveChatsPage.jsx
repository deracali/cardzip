import React, { useState } from 'react';

import {
  Search,
  Filter,
  MessageSquare,
  Clock,
  Sparkles,
  Send,
  MoreVertical,
  Paperclip,
  CheckCircle,
  UserCheck,
  Tag,
  ShieldCheck,
  AlertCircle,
  X,
  User,
  FileText
} from 'lucide-react';

export default function LiveChatsPage() {
  const [activeTab, setActiveTab] = useState('live-chats');
  const [chatFilter, setChatFilter] = useState('all');
  const [selectedChatId, setSelectedChatId] = useState(1);
  const [messageInput, setMessageInput] = useState('');
  
  // State for Patient Summary Modal
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);

  const activeChats = [
    {
      id: 1,
      name: 'Sophia Martinez',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      lastMsg: "That's awesome. I also wanted to see if I could do botox...",
      time: '11:44 AM',
      unreadCount: 0,
      channel: 'Invisalign & Dental',
      status: 'Active',
      aiScore: '94% Match'
    },
    {
      id: 2,
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      lastMsg: 'Woke up with swelling near my rear molar. Is there any...',
      time: '11:41 AM',
      unreadCount: 2,
      channel: 'Emergency Intake',
      status: 'Urgent',
      aiScore: '88% Match'
    },
    {
      id: 3,
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      lastMsg: 'Do you have any botox/filler combo appointments open...',
      time: '11:35 AM',
      unreadCount: 0,
      channel: 'Cosmetics',
      status: 'Active',
      aiScore: '92% Match'
    },
    {
      id: 4,
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      lastMsg: 'Thanks for confirming my appointment time for tomorrow!',
      time: '10:50 AM',
      unreadCount: 0,
      channel: 'General Hygiene',
      status: 'Resolved',
      aiScore: '75% Match'
    }
  ];

  const currentChat = activeChats.find((c) => c.id === selectedChatId) || activeChats[0];

  const quickReplies = [
    "Yes, we accept Delta Dental PPO!",
    "I can get you booked for a consultation today.",
    "Our team will send over the intake forms shortly."
  ];

  return (
    <div className="glow-dashboard-layout font-sans">
      <div className="main-container">

        <main className="live-chats-main">
          {/* Top Metric Bar */}
          <div className="live-chats-summary-bar">
            <div className="summary-item">
              <span className="summary-label">Active Live Chats</span>
              <span className="summary-value">8 Active</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">Avg Response Time</span>
              <span className="summary-value green">42 seconds</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">AI Auto-Handled</span>
              <span className="summary-value">64%</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <span className="summary-label">CSAT Score</span>
              <span className="summary-value green">98.6%</span>
            </div>
          </div>

          {/* Chat Workspace */}
          <div className="live-chats-workspace centered-workspace">
            {/* Sidebar Column: Conversations List */}
            <div className="chats-list-panel">
              <div className="chats-panel-header">
                <div className="search-box">
                  <Search size={14} className="search-icon" />
                  <input type="text" placeholder="Search live chats..." />
                </div>

                <div className="filter-pills">
                  <button
                    className={`filter-pill ${chatFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setChatFilter('all')}
                  >
                    All (8)
                  </button>
                  <button
                    className={`filter-pill ${chatFilter === 'unassigned' ? 'active' : ''}`}
                    onClick={() => setChatFilter('unassigned')}
                  >
                    Unassigned (3)
                  </button>
                </div>
              </div>

              <div className="conversations-scroll">
                {activeChats.map((chat) => (
                  <div
                    key={chat.id}
                    className={`conversation-card ${selectedChatId === chat.id ? 'active' : ''}`}
                    onClick={() => setSelectedChatId(chat.id)}
                  >
                    <div className="avatar-wrapper">
                      <img src={chat.avatar} alt={chat.name} className="user-avatar" />
                      <span className={`status-indicator ${chat.status.toLowerCase()}`} />
                    </div>

                    <div className="conversation-info">
                      <div className="conversation-header-row">
                        <span className="user-name">{chat.name}</span>
                        <span className="timestamp">{chat.time}</span>
                      </div>
                      <p className="preview-text">{chat.lastMsg}</p>
                      <div className="tag-row">
                        <span className="channel-tag">{chat.channel}</span>
                        {chat.unreadCount > 0 && (
                          <span className="unread-badge">{chat.unreadCount}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Column: Active Conversation View (Width Restrained) */}
            <div className="chat-window-panel constrained-chat-view">
              {/* Active Chat Header */}
              <div className="active-chat-header">
                <div className="active-user-details">
                  <img src={currentChat.avatar} alt={currentChat.name} className="active-avatar" />
                  <div>
                    <div className="active-title-row">
                      <h3 className="active-name">{currentChat.name}</h3>
                      <span className="status-badge">{currentChat.channel}</span>

                      {/* PATIENT SUMMARY MODAL TRIGGER BUTTON */}
                      <button 
                        className="btn-patient-summary"
                        onClick={() => setIsSummaryModalOpen(true)}
                      >
                        <FileText size={12} /> Patient Summary
                      </button>
                    </div>
                    <span className="active-sub">
                      AI Intent Match: <strong>{currentChat.aiScore}</strong>
                    </span>
                  </div>
                </div>

                <div className="active-chat-actions">
                  <button className="btn-secondary">
                    <UserCheck size={14} /> Assign
                  </button>
                  <button className="btn-secondary green">
                    <CheckCircle size={14} /> Resolve
                  </button>
                  <button className="btn-icon-only">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>

              {/* Chat Messages Container Area */}
              <div className="chat-body-scroller">
                <div className="chat-messages-container">
                  <div className="chat-date-divider">
                    <span>Today</span>
                  </div>

                  <div className="msg-bubble incoming">
                    <div className="bubble-content">
                      Hi there! I saw your Invisalign promo online. I want to schedule a consult, but I need to make sure my Delta Dental plan is accepted here.
                    </div>
                    <span className="msg-time">11:42 AM</span>
                  </div>

                  <div className="msg-bubble outgoing">
                    <div className="bubble-content">
                      Hello Sophia! Welcome to Glow. Yes, we are premier providers with Delta Dental. Most plans cover up to 50% of Invisalign orthodontics!
                    </div>
                    <span className="msg-time">Sarah (Agent) • 11:43 AM</span>
                  </div>

                  <div className="msg-bubble incoming">
                    <div className="bubble-content">
                      That's awesome. I also wanted to see if I could do botox on the same day as my consultation? Or is that too much at once?
                    </div>
                    <span className="msg-time">11:44 AM</span>
                  </div>

                  {/* AI Assistant Banner */}
                  <div className="ai-assistant-card">
                    <div className="ai-assistant-header">
                      <Sparkles size={14} />
                      <span>AI SUGGESTED RESPONSE</span>
                    </div>
                    <p className="ai-assistant-body">
                      Yes, Sophia! At Glow, we specialize in clinical-luxe dual treatments. You can easily do your cosmetic Botox session on the same day as your dental scan.
                    </p>
                    <div className="ai-assistant-actions">
                      <button
                        className="btn-use-ai"
                        onClick={() => setMessageInput("Yes, Sophia! We can absolutely book your Botox session alongside your dental scan...")}
                      >
                        Use Suggestion
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Reply Snippets */}
              <div className="quick-replies-bar">
                <span className="quick-reply-label">Quick Snippets:</span>
                {quickReplies.map((reply, idx) => (
                  <button key={idx} className="quick-reply-chip" onClick={() => setMessageInput(reply)}>
                    {reply}
                  </button>
                ))}
              </div>

              {/* Message Composer Area */}
              <div className="chat-composer">
                <button className="btn-attach">
                  <Paperclip size={18} />
                </button>
                <input
                  type="text"
                  placeholder="Type a response or press Tab to accept AI suggestion..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                />
                <button className="btn-send-msg">
                  <span>Send</span>
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* PATIENT SUMMARY MODAL */}
      {isSummaryModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsSummaryModalOpen(false)}>
          <div 
            className="modal-container" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-header">
              <div className="modal-title-group">
                <User size={18} className="modal-icon" />
                <div>
                  <h3 className="modal-title">Patient Summary</h3>
                  <span className="modal-subtitle">{currentChat.name} • ID: #GLOW-84920</span>
                </div>
              </div>
              <button 
                className="btn-close-modal" 
                onClick={() => setIsSummaryModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-grid">
                <div className="modal-section">
                  <h5 className="modal-section-title">Insurance Verification</h5>
                  <div className="modal-data-row">
                    <span className="data-label">Verification:</span>
                    <span className="data-val green">Delta Dental PPO (Active)</span>
                  </div>
                  <div className="modal-data-row">
                    <span className="data-label">Est. Coverage:</span>
                    <span className="data-val">Up to $2,000.00</span>
                  </div>
                  <div className="modal-data-row">
                    <span className="data-label">Deductible Met:</span>
                    <span className="data-val">$450.00 / $500.00</span>
                  </div>
                </div>

                <div className="modal-section">
                  <h5 className="modal-section-title">Clinical Interests & Tags</h5>
                  <div className="modal-data-row">
                    <span className="data-label">Primary Interest:</span>
                    <span className="data-val">Invisalign + Botox</span>
                  </div>
                  <div className="modal-data-row">
                    <span className="data-label">Tags:</span>
                    <div className="tags-flex">
                      <span className="tag-badge"><Tag size={10} /> High Value Intake</span>
                      <span className="tag-badge"><ShieldCheck size={10} /> Verified</span>
                      <span className="tag-badge"><AlertCircle size={10} /> Promo Lead</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-section full-width">
                <h5 className="modal-section-title">AI Live Audit & Notes</h5>
                <div className="modal-data-row">
                  <span className="data-label">Sentiment Score:</span>
                  <span className="data-val green">Positive (96%)</span>
                </div>
                <div className="modal-data-row">
                  <span className="data-label">Conversion Prob:</span>
                  <span className="data-val green">High (89%)</span>
                </div>
                <p className="modal-notes-text">
                  Patient requested dual scheduling for Invisalign consultation and same-day cosmetic Botox. Coverage verified under Delta Dental PPO.
                </p>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-modal-secondary" onClick={() => setIsSummaryModalOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}