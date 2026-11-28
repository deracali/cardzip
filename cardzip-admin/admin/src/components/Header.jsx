import { useEffect, useRef, useState } from 'react'
import { Bell, Gift, Landmark, Search, Plus } from 'lucide-react'


export default function Header({
  title = "Command Center",
  dateText = "Tuesday, 06 Oct",
  statusText = "All systems live",
  lastSync = "12s ago",
  onSearchChange,
  onExport,
  onQuickAction,
  pendingRequestCounts,
  notificationError = '',
  onNavigate,
  canViewPendingGiftCards = true,
  canViewWithdrawals = true,
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notificationRef = useRef(null)
  const pendingGiftCards = Number(pendingRequestCounts?.giftCards) || 0
  const pendingWithdrawals = Number(pendingRequestCounts?.withdrawals) || 0
  const totalPending = pendingGiftCards + pendingWithdrawals

  useEffect(() => {
    if (!notificationsOpen) return undefined
    const closeOnOutsideClick = (event) => {
      if (!notificationRef.current?.contains(event.target)) setNotificationsOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setNotificationsOpen(false)
    }
    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [notificationsOpen])

  const navigateTo = (tab) => {
    setNotificationsOpen(false)
    onNavigate?.(tab)
  }

  return (
    <header className="app-header">
      {/* Left Title & Status Section */}
      <div className="header-left">
        <h1 className="header-title">{title}</h1>
        <div className="header-subtitle">
          <span>{dateText}</span>
          <span className="dot-separator">•</span>
          <span>{statusText}</span>
          <span className="dot-separator">•</span>
          <span>Last sync {lastSync}</span>
        </div>
      </div>

      {/* Right Controls & User Profile Section */}
      <div className="header-right">
        {/* Search Bar with Shortcut Badge */}
        <div className="search-box">
          <Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Search user, order, ICCID..."
            className="search-input"
            onChange={onSearchChange}
          />
          <kbd className="search-shortcut">⌘K</kbd>
        </div>

        <div className="header-notifications" ref={notificationRef}>
          <button
            type="button"
            className={`header-notification-button${notificationsOpen ? ' is-open' : ''}`}
            aria-label={notificationError
              ? `Pending requests. Could not refresh counts: ${notificationError}`
              : pendingRequestCounts
                ? `Pending requests: ${totalPending}`
                : 'Pending request counts are loading'}
            aria-expanded={notificationsOpen}
            aria-controls="header-notification-panel"
            title={notificationError ? 'Could not refresh pending request counts' : pendingRequestCounts ? 'View pending requests' : 'Loading pending request counts'}
            onClick={() => setNotificationsOpen((open) => !open)}
          >
            <Bell size={19} />
            {totalPending > 0 && <span className="header-notification-count">{totalPending > 99 ? '99+' : totalPending}</span>}
            {notificationError && <span className="header-notification-error-dot" />}
          </button>
          {notificationsOpen && <div className="header-notification-panel" id="header-notification-panel">
            <div className="header-notification-heading">
              <strong>Pending requests</strong>
              <span>{pendingRequestCounts ? `${totalPending.toLocaleString('en-NG')} awaiting review` : 'Counts unavailable'}</span>
            </div>
            {notificationError && <p className="header-notification-error" role="status">Could not refresh pending counts. {notificationError}</p>}
            {canViewPendingGiftCards && <button type="button" className="header-notification-item" onClick={() => navigateTo('Pending Gift Card Reviews')}>
              <span className="header-notification-icon gift"><Gift size={16} /></span>
              <span className="header-notification-label"><strong>Gift card reviews</strong><small>{pendingRequestCounts ? `${pendingGiftCards.toLocaleString('en-NG')} pending` : 'Count unavailable'}</small></span>
              {pendingRequestCounts && pendingGiftCards > 0 && <span className="header-notification-item-count">{pendingGiftCards > 99 ? '99+' : pendingGiftCards}</span>}
            </button>}
            {canViewWithdrawals && <button type="button" className="header-notification-item" onClick={() => navigateTo('Withdrawals')}>
              <span className="header-notification-icon withdrawal"><Landmark size={16} /></span>
              <span className="header-notification-label"><strong>Withdrawal requests</strong><small>{pendingRequestCounts ? `${pendingWithdrawals.toLocaleString('en-NG')} pending` : 'Count unavailable'}</small></span>
              {pendingRequestCounts && pendingWithdrawals > 0 && <span className="header-notification-item-count">{pendingWithdrawals > 99 ? '99+' : pendingWithdrawals}</span>}
            </button>}
            {!canViewPendingGiftCards && !canViewWithdrawals && <p className="header-notification-empty">No pending request pages are assigned to your staff account.</p>}
          </div>}
        </div>

        {/* Export Button */}
        <button className="btn-export" onClick={onExport}>
          Export
        </button>

        {/* Quick Action Button */}
        <button className="btn-quick-action" onClick={onQuickAction}>
          <Plus size={14} strokeWidth={2.5} />
          <span>Quick action</span>
        </button>

      </div>
    </header>
  )
}