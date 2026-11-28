import React, { useState } from 'react'
import {
  Users,
  PhoneCall,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Send,
  RefreshCw,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  MessageSquare,
  Mail,
  Calendar,
  ChevronRight,
  MoreVertical
} from 'lucide-react'


export default function CrmFollowUpSynthPage() {
  const [selectedContact, setSelectedContact] = useState('c1')
  const [tone, setTone] = useState('Professional')
  const [channel, setChannel] = useState('Email')
  const [generatedDraft, setGeneratedDraft] = useState(
    "Hi Alex,\n\nThanks for taking the time to chat today. Based on our discussion regarding the Enterprise API limits, I've outlined the proposed custom rate-tier below.\n\nCould we schedule 10 minutes this Thursday at 2 PM WAT to finalize the contract details?\n\nBest regards,\nSamuel"
  )

  const contacts = [
    {
      id: 'c1',
      name: 'Alex Morgan',
      company: 'Apex Tech Ltd',
      role: 'Head of Engineering',
      lastContact: '2 hours ago',
      sentiment: 'High Intent',
      sentimentColor: 'emerald',
      dealValue: '$24,000'
    },
    {
      id: 'c2',
      name: 'Sarah Jenkins',
      company: 'LogiScale Inc',
      role: 'Operations Director',
      lastContact: 'Yesterday',
      sentiment: 'Needs Nurturing',
      sentimentColor: 'amber',
      dealValue: '$18,500'
    },
    {
      id: 'c3',
      name: 'David Chen',
      company: 'Vanguard Systems',
      role: 'CTO',
      lastContact: '3 days ago',
      sentiment: 'At Risk',
      sentimentColor: 'rose',
      dealValue: '$42,000'
    }
  ]

  const keyTakeaways = [
    'Expressed strong interest in the custom rate-limiting pipeline.',
    'Mentioned budget approval is pending final security review.',
    'Requested updated pricing documentation before Thursday.'
  ]

  return (
    <div className="crm-synth-page">
      {/* Top Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="logo-badge">
            <Sparkles size={16} />
          </div>
          <div>
            <h1 className="header-title">CRM Follow-Up Synthesizer</h1>
            <p className="header-sub">AI Automation & Intelligent Outreach Engine</p>
          </div>
        </div>

        <div className="header-right">
          <div className="header-stat">
            <span className="stat-label">Outreach Efficiency</span>
            <span className="stat-value text-emerald">+34%</span>
          </div>
          <div className="header-stat border-left">
            <span className="stat-label">Sync Status</span>
            <span className="stat-value text-cyan">HubSpot Live</span>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="dashboard-grid">
        {/* Left Column: Contact Feed */}
        <aside className="sidebar-section">
          <div className="card shadow-sm">
            <div className="card-header">
              <div className="title-with-icon">
                <Users size={16} className="text-cyan" />
                <h2 className="card-title">Pending Follow-Ups</h2>
              </div>
              <span className="badge badge-cyan">3 Deals</span>
            </div>

            <div className="search-bar">
              <Search size={14} className="search-icon" />
              <input type="text" placeholder="Filter leads or companies..." className="input-search" />
              <button className="btn-icon">
                <Filter size={14} />
              </button>
            </div>

            <div className="contact-list">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className={`contact-card ${selectedContact === contact.id ? 'active' : ''}`}
                  onClick={() => setSelectedContact(contact.id)}
                >
                  <div className="contact-header">
                    <span className="contact-name">{contact.name}</span>
                    <span className="deal-value">{contact.dealValue}</span>
                  </div>
                  <div className="contact-meta">
                    {contact.role} • {contact.company}
                  </div>
                  <div className="contact-footer">
                    <span className={`sentiment-tag tag-${contact.sentimentColor}`}>
                      {contact.sentiment}
                    </span>
                    <span className="time-text">
                      <Clock size={12} /> {contact.lastContact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Column: Call Synthesis & AI Highlights */}
        <section className="main-content-section">
          {/* Audio / Meeting Synthesis Card */}
          <div className="card">
            <div className="card-header">
              <div className="title-with-icon">
                <PhoneCall size={16} className="text-cyan" />
                <h2 className="card-title">Latest Interaction Synthesis</h2>
              </div>
              <span className="text-muted text-sm">Call Duration: 24m 12s</span>
            </div>

            <div className="synthesis-banner">
              <div className="ai-badge">
                <Sparkles size={14} /> AI Analysis Complete
              </div>
              <p className="synthesis-summary">
                Prospect is ready to move forward with the Enterprise Plan provided security clearance
                is verified by Thursday. Technical requirements align with our standard deployment.
              </p>
            </div>

            <div className="takeaways-group">
              <h3 className="section-subtitle">Extracted Key Action Points</h3>
              <ul className="takeaways-list">
                {keyTakeaways.map((point, index) => (
                  <li key={index} className="takeaway-item">
                    <CheckCircle2 size={15} className="text-emerald" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="metrics-row">
              <div className="metric-card">
                <span className="metric-label">Buying Intent</span>
                <div className="metric-bar-wrapper">
                  <div className="metric-bar-fill bg-emerald" style={{ width: '85%' }} />
                </div>
                <span className="metric-score text-emerald">85% - Strong</span>
              </div>

              <div className="metric-card">
                <span className="metric-label">Churn Risk</span>
                <div className="metric-bar-wrapper">
                  <div className="metric-bar-fill bg-amber" style={{ width: '20%' }} />
                </div>
                <span className="metric-score text-amber">20% - Low</span>
              </div>
            </div>
          </div>

          {/* AI Generator Controls & Output */}
          <div className="card">
            <div className="card-header">
              <div className="title-with-icon">
                <MessageSquare size={16} className="text-cyan" />
                <h2 className="card-title">Synthesized Follow-Up Generator</h2>
              </div>
              <button className="btn-secondary btn-sm">
                <RefreshCw size={13} /> Regenerate
              </button>
            </div>

            <div className="generator-controls">
              <div className="control-group">
                <label className="control-label">Tone & Style</label>
                <div className="pill-group">
                  {['Professional', 'Urgent', 'Friendly', 'Consultative'].map((t) => (
                    <button
                      key={t}
                      className={`pill-btn ${tone === t ? 'active' : ''}`}
                      onClick={() => setTone(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-group">
                <label className="control-label">Outreach Channel</label>
                <div className="pill-group">
                  {['Email', 'LinkedIn', 'WhatsApp', 'CRM Note'].map((c) => (
                    <button
                      key={c}
                      className={`pill-btn ${channel === c ? 'active' : ''}`}
                      onClick={() => setChannel(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="editor-wrapper">
              <textarea
                className="editor-textarea"
                rows={6}
                value={generatedDraft}
                onChange={(e) => setGeneratedDraft(e.target.value)}
              />
              <div className="editor-actions">
                <button className="btn-icon-label">
                  <Copy size={13} /> Copy Text
                </button>
                <div className="flex-gap">
                  <button className="btn-secondary">Save Draft</button>
                  <button className="btn-primary">
                    <Send size={13} /> Send via {channel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: CRM Context & Timeline */}
        <aside className="sidebar-section">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Deal Timeline</h2>
              <MoreVertical size={16} className="text-muted cursor-pointer" />
            </div>

            <div className="timeline-list">
              <div className="timeline-item">
                <div className="timeline-icon bg-cyan">
                  <PhoneCall size={12} />
                </div>
                <div className="timeline-content">
                  <span className="timeline-title">Discovery Call Held</span>
                  <span className="timeline-date">Today at 10:30 AM</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-icon bg-emerald">
                  <Mail size={12} />
                </div>
                <div className="timeline-content">
                  <span className="timeline-title">Pricing Sheet Sent</span>
                  <span className="timeline-date">Sep 11, 2026</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-icon bg-amber">
                  <Calendar size={12} />
                </div>
                <div className="timeline-content">
                  <span className="timeline-title">Demo Meeting Completed</span>
                  <span className="timeline-date">Sep 08, 2026</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card highlight-card">
            <div className="highlight-header">
              <AlertCircle size={16} className="text-amber" />
              <span className="highlight-title">Suggested Action</span>
            </div>
            <p className="highlight-text">
              Schedule the technical review before end-of-week to lock in Q3 discount.
            </p>
            <button className="btn-warning-full">
              <span>Create Task in CRM</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </aside>
      </main>
    </div>
  )
}