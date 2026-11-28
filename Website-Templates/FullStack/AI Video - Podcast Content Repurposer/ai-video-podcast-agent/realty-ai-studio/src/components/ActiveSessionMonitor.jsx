import React, { useState } from 'react'


export default function ActiveSessionMonitor() {
  const [isPaused, setIsPaused] = useState(false)
  const [overrideMessage, setOverrideMessage] = useState('')

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!overrideMessage.trim()) return
    // Handle message sending logic
    setOverrideMessage('')
  }

  return (
    <div className="session-monitor-card">
      {/* Header Bar */}
      <div className="monitor-header">
        <div className="header-title-group">
          <span className="status-dot-active"></span>
          <span className="header-title">Active Session Monitor</span>
        </div>

        <div className="header-controls">
          <div className="session-tag">
            #sess-8042 - SaaS podcaster
          </div>

          <button
            className={`btn-control pause ${isPaused ? 'active' : ''}`}
            onClick={() => setIsPaused(!isPaused)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
            {isPaused ? 'Resume Agent' : 'Pause Agent'}
          </button>

          <button className="btn-control takeover">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Take Over Chat
          </button>
        </div>
      </div>

      {/* Chat & Trace Content Body */}
      <div className="monitor-body">
        {/* User / Creator Message Bubble */}
        <div className="chat-row creator">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="Creator Avatar"
            className="chat-avatar"
          />
          <div className="message-wrapper">
            <div className="bubble creator-bubble">
              Can you cut the $10M ARR story into 3 viral clips with Hormozi captions?
            </div>
            <div className="message-meta">Creator · 14:02:11 · 42 tokens</div>
          </div>
        </div>

        {/* AI Agent Message Bubble */}
        <div className="chat-row agent">
          <div className="message-wrapper">
            <div className="bubble agent-bubble">
              On it — found 3 high-retention moments (98, 91, 87). Rendering clip 1 now with burned-in captions.
            </div>
            <div className="message-meta">Max · 14:02:12 · 1.2s latency · 318 tokens</div>
          </div>
          <div className="agent-icon-badge">
            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
              <path d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2z" />
            </svg>
          </div>
        </div>

        {/* Tool Execution Trace Box */}
        <div className="execution-trace-box">
          <div className="trace-header">
            <span className="trace-title">
              <span className="chevron">&gt;</span> TOOL EXECUTION TRACE
            </span>
            <span className="trace-status">&bull; RUNNING</span>
          </div>

          <div className="trace-logs">
            <div className="log-line success">
              <span className="check">✓</span>
              <span className="command">whisper.transcribe</span>
              <span className="params">ep12.mp3 + 1h 14m - 98.2% conf</span>
            </div>

            <div className="log-line success">
              <span className="check">✓</span>
              <span className="command">clip_rank</span>
              <span className="params">3 moments - scores 98/91/87</span>
            </div>

            <div className="log-line executing">
              <span className="prompt-symbol">&gt;</span>
              <span className="command">executing:</span>
              <span className="pill-code">ffmpeg_cut_clip 01:12-01:58 --captions-hormozi</span>
            </div>
          </div>

          {/* Execution Progress Bar */}
          <div className="trace-progress-container">
            <div className="trace-progress-bar" style={{ width: '65%' }}></div>
          </div>
        </div>
      </div>

      {/* Footer Manual Override Input */}
      <form className="monitor-footer" onSubmit={handleSendMessage}>
        <input
          type="text"
          placeholder="Send manual override message..."
          value={overrideMessage}
          onChange={(e) => setOverrideMessage(e.target.value)}
          className="override-input"
        />
        <button type="submit" className="btn-send">
          <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </form>
    </div>
  )
}