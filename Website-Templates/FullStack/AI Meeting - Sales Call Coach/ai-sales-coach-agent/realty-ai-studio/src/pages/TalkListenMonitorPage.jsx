import React, { useState } from 'react'
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Radio,
  Activity,
  Play,
  Square,
  Sparkles,
  Settings,
  Shield,
  Zap,
  ChevronRight,
  TrendingUp,
  Sliders,
  MessageCircle,
  AlertTriangle,
  UserCheck
} from 'lucide-react'


export default function TalkListenMonitorPage() {
  const [activeMode, setActiveMode] = useState('listen') // 'talk', 'listen', or 'monitor'
  const [isAudioActive, setIsAudioActive] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState('agent-1')
  const [volume, setVolume] = useState(80)

  const liveAgents = [
    {
      id: 'agent-1',
      name: 'Sarah Connor',
      role: 'Senior Sales Representative',
      customer: 'Acme Corp (John Doe)',
      duration: '04:12',
      sentiment: 'Positive',
      sentimentColor: 'emerald',
      status: 'Active Call'
    },
    {
      id: 'agent-2',
      name: 'Michael Scott',
      role: 'Support Lead',
      customer: 'Dunder Mifflin',
      duration: '12:45',
      sentiment: 'Needs Escalation',
      sentimentColor: 'rose',
      status: 'Active Call'
    },
    {
      id: 'agent-3',
      name: 'Jessica Pearson',
      role: 'Account Executive',
      customer: 'Pearson Specter',
      duration: '01:30',
      sentiment: 'Neutral',
      sentimentColor: 'amber',
      status: 'On Hold'
    }
  ]

  const transcripts = [
    { speaker: 'Customer', text: 'We are experiencing rate limit issues on the primary API gateway.', time: '10:42:05' },
    { speaker: 'Agent', text: 'I understand. Let me review your current tier parameters in our admin panel.', time: '10:42:10' },
    { speaker: 'AI Prompt', text: 'Suggestion: Recommend upgrade to custom rate-tier or offer temporary burst capacity.', time: '10:42:12', isAi: true }
  ]

  return (
    <div className="tlm-container">
      {/* Top Header */}
      <header className="tlm-header">
        <div className="header-brand">
          <div className="brand-logo">
            <Radio size={18} />
          </div>
          <div>
            <h1 className="header-title">Live Call Control Console</h1>
            <p className="header-subtitle">Talk • Listen • Monitor Intelligence Center</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="live-status-pill">
            <span className="pulse-dot" />
            <span className="status-text">3 Active Channels</span>
          </div>
          <button className="btn-icon">
            <Settings size={16} />
          </button>
        </div>
      </header>

      {/* Main Studio Grid */}
      <main className="tlm-grid">
        {/* Left Column: Active Call Roster */}
        <aside className="roster-panel">
          <div className="panel-card">
            <div className="panel-header">
              <h2 className="panel-title">Active Channels</h2>
              <span className="badge badge-cyan">Live</span>
            </div>

            <div className="agent-list">
              {liveAgents.map((agent) => (
                <div
                  key={agent.id}
                  className={`agent-card ${selectedAgent === agent.id ? 'active' : ''}`}
                  onClick={() => setSelectedAgent(agent.id)}
                >
                  <div className="agent-card-top">
                    <span className="agent-name">{agent.name}</span>
                    <span className="call-time">{agent.duration}</span>
                  </div>
                  <div className="agent-role">{agent.role}</div>
                  <div className="customer-info">Target: {agent.customer}</div>

                  <div className="agent-card-bottom">
                    <span className={`tag tag-${agent.sentimentColor}`}>
                      {agent.sentiment}
                    </span>
                    <span className="status-indicator">{agent.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Column: Live Control & Waveform Studio */}
        <section className="studio-panel">
          {/* Main Mode Controller */}
          <div className="panel-card main-control-card">
            <div className="mode-selector">
              <button
                className={`mode-btn ${activeMode === 'listen' ? 'active listen' : ''}`}
                onClick={() => setActiveMode('listen')}
              >
                <Volume2 size={18} />
                <div className="mode-info">
                  <span className="mode-name">Listen</span>
                  <span className="mode-desc">Silent Supervisor Stream</span>
                </div>
              </button>

              <button
                className={`mode-btn ${activeMode === 'talk' ? 'active talk' : ''}`}
                onClick={() => setActiveMode('talk')}
              >
                <Mic size={18} />
                <div className="mode-info">
                  <span className="mode-name">Barge In / Talk</span>
                  <span className="mode-desc">Speak to Agent + Customer</span>
                </div>
              </button>

              <button
                className={`mode-btn ${activeMode === 'whisper' ? 'active whisper' : ''}`}
                onClick={() => setActiveMode('whisper')}
              >
                <MessageCircle size={18} />
                <div className="mode-info">
                  <span className="mode-name">Whisper</span>
                  <span className="mode-desc">Speak to Agent Only</span>
                </div>
              </button>
            </div>

            {/* Live Audio Visualizer Stage */}
            <div className="audio-visualizer-stage">
              <div className="stage-overlay">
                <span className="channel-badge">
                  {activeMode.toUpperCase()} MODE ACTIVE
                </span>
                <span className="active-agent-label">Channel: Sarah Connor</span>
              </div>

              <div className="waveform-container">
                {[...Array(28)].map((_, i) => (
                  <div
                    key={i}
                    className={`wave-bar ${isAudioActive ? 'animating' : ''}`}
                    style={{
                      height: `${Math.floor(Math.random() * 60) + 20}%`,
                      animationDelay: `${(i % 5) * 0.1}s`
                    }}
                  />
                ))}
              </div>

              <div className="audio-footer-controls">
                <button
                  className={`btn-stream-toggle ${isAudioActive ? 'active-stream' : ''}`}
                  onClick={() => setIsAudioActive(!isAudioActive)}
                >
                  {isAudioActive ? <Square size={16} /> : <Play size={16} />}
                  <span>{isAudioActive ? 'Stop Monitoring' : 'Start Audio Stream'}</span>
                </button>

                <div className="volume-slider-group">
                  {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="slider"
                  />
                  <span className="volume-text">{volume}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Audio Transcript & Feed */}
          <div className="panel-card">
            <div className="panel-header">
              <div className="title-with-icon">
                <Activity size={16} className="text-cyan" />
                <h3 className="panel-title">Real-Time Transcription</h3>
              </div>
              <span className="text-muted text-xs">Latency: 120ms</span>
            </div>

            <div className="transcript-feed">
              {transcripts.map((item, idx) => (
                <div key={idx} className={`transcript-row ${item.isAi ? 'ai-row' : ''}`}>
                  <div className="transcript-meta">
                    <span className="speaker-tag">{item.speaker}</span>
                    <span className="time-tag">{item.time}</span>
                  </div>
                  <div className="transcript-body">{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: AI Co-Pilot & Supervisor Insights */}
        <aside className="insights-panel">
          <div className="panel-card">
            <div className="panel-header">
              <div className="title-with-icon">
                <Sparkles size={16} className="text-cyan" />
                <h3 className="panel-title">AI Assistance</h3>
              </div>
            </div>

            <div className="ai-suggestion-box">
              <div className="ai-box-header">
                <Zap size={14} className="text-amber" />
                <span>Next Best Action</span>
              </div>
              <p className="ai-box-text">
                The customer mentioned API rate limits twice. Provide the agent with the custom limits tier link.
              </p>
              <button className="btn-secondary btn-sm full-width">
                Push Link to Agent Screen
              </button>
            </div>

            <div className="compliance-checklist">
              <h4 className="checklist-title">Compliance Checks</h4>
              <div className="check-item">
                <Shield size={14} className="text-emerald" />
                <span>Identity Verification</span>
              </div>
              <div className="check-item">
                <Shield size={14} className="text-emerald" />
                <span>Call Recording Disclosure</span>
              </div>
              <div className="check-item">
                <AlertTriangle size={14} className="text-amber" />
                <span>Security Token Check</span>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">Quality Score</h3>
            </div>
            <div className="score-display">
              <span className="score-number">92</span>
              <span className="score-label">/ 100</span>
            </div>
            <div className="progress-bar-wrapper">
              <div className="progress-fill" style={{ width: '92%' }} />
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}