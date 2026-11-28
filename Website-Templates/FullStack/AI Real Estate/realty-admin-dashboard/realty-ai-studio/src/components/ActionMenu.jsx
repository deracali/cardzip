import React, { useState, useRef, useEffect } from 'react'
import {
  MoreVertical,
  RotateCcw,
  PauseCircle,
  PlayCircle,
  UserCheck,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react'

export default function ActionMenu({ user, onResetCredits, onTogglePause }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isPaused = user?.status === 'Paused'

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors focus:outline-none focus:ring-1 focus:ring-zinc-700"
        aria-label="Manage user options"
      >
        <MoreVertical size={16} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl z-30 py-1 text-xs font-sans divide-y divide-zinc-800/60">
          <div className="px-3 py-2 text-[10px] uppercase font-mono tracking-wider text-zinc-500">
            User Actions
          </div>

          <div className="py-1">
            <button
              onClick={() => {
                onResetCredits(user.id)
                setIsOpen(false)
              }}
              className="flex items-center gap-2.5 w-full px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-emerald-400 transition-colors"
            >
              <RotateCcw size={14} /> Reset Credits
            </button>

            <button
              onClick={() => {
                onTogglePause(user.id)
                setIsOpen(false)
              }}
              className="flex items-center gap-2.5 w-full px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-amber-400 transition-colors"
            >
              {isPaused ? (
                <>
                  <PlayCircle size={14} className="text-emerald-400" /> Resume Account
                </>
              ) : (
                <>
                  <PauseCircle size={14} className="text-amber-400" /> Pause Subscription
                </>
              )}
            </button>
          </div>

          <div className="py-1">
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 w-full px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-violet-400 transition-colors"
            >
              <UserCheck size={14} /> View Details
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 w-full px-3 py-2 text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <ShieldAlert size={14} /> Revoke API Key
            </button>
          </div>
        </div>
      )}
    </div>
  )
}