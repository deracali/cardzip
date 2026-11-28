import React, { useState } from 'react'
import { Terminal, RefreshCw, Copy, Check } from 'lucide-react'

const defaultLogs = [
  {
    time: '17:31:02',
    level: 'INFO',
    message: 'GET /v1/generate-listing - 200 OK (1.2s) - Agent: Sarah Jenkins',
    color: 'text-emerald-400',
  },
  {
    time: '17:30:45',
    level: 'INFO',
    message: 'POST /v1/social-caption - 200 OK (0.4s) - Model: gemini-3.1-flash-lite',
    color: 'text-emerald-400',
  },
  {
    time: '17:29:12',
    level: 'WARN',
    message: 'POST /v1/virtual-staging - 429 Rate Limit (3.8s) - Photo count: 12',
    color: 'text-amber-400',
  },
  {
    time: '17:28:01',
    level: 'INFO',
    message: 'POST /v1/generate-listing - 200 OK (1.1s) - Model: gemini-3.5-flash',
    color: 'text-emerald-400',
  },
]

export default function HealthTerminal({ logs = defaultLogs, fileName = 'system_telemetry.log' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const text = logs.map((l) => `[${l.time}] [${l.level}] ${l.message}`).join('\n')
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden font-mono text-xs">
      {/* Terminal Titlebar */}
      <div className="bg-zinc-950 px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between text-zinc-400">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-emerald-400" />
          <span className="text-zinc-200 font-semibold">{fileName}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] hover:text-zinc-200 transition-colors"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            <span>{copied ? 'Copied' : 'Copy Logs'}</span>
          </button>
        </div>
      </div>

      {/* Terminal Content Stream */}
      <div className="p-4 space-y-2 text-zinc-300 max-h-56 overflow-y-auto bg-zinc-950/80">
        {logs.map((log, i) => (
          <div key={i} className="flex items-start gap-2 text-[11px]">
            <span className="text-zinc-600">[{log.time}]</span>
            <span className={`font-bold ${log.color}`}>[{log.level}]</span>
            <span className="text-zinc-300">{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}