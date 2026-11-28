import React from 'react'
import { Search, Bell, ShieldCheck, User } from 'lucide-react'

export default function Header({ systemStatus = 'All APIs Operational' }) {
  return (
    <header className="bg-zinc-950 border-b border-zinc-800 px-6 py-3 flex items-center justify-between gap-4 sticky top-0 z-40">
      {/* Global Search Bar */}
      <div className="relative w-72 md:w-96">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />
        <input
          type="text"
          placeholder="Global search (agents, subscriptions, logs...)"
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 outline-none focus:border-zinc-700 transition-colors"
        />
      </div>

      {/* Right Action Toolbar */}
      <div className="flex items-center gap-4">
        {/* System Status Pill */}
        <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>{systemStatus}</span>
        </div>

        {/* Notification Trigger */}
        <button className="relative p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500"></span>
        </button>

        {/* Super Admin Profile */}
        <div className="flex items-center gap-2.5 border-l border-zinc-800 pl-4">
          <div className="w-8 h-8 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 font-bold text-xs">
            SA
          </div>
          <div className="hidden md:block text-left text-xs">
            <div className="font-semibold text-zinc-200">Owner Console</div>
            <div className="text-[10px] text-zinc-500 font-mono">Super Admin</div>
          </div>
        </div>
      </div>
    </header>
  )
}