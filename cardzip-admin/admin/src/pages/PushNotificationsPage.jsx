import { useState } from 'react'
import { AlertCircle, Bell, CheckCircle2, Send, Users } from 'lucide-react'
import { adminApi } from '../services/api'

export default function PushNotificationsPage() {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const sendNotification = async (event) => {
    event.preventDefault()
    if (!title.trim() || !body.trim()) {
      setError('Add both a notification title and message.')
      return
    }
    if (!confirmed) {
      setError('Confirm that you want to send this notification to all users with registered push devices.')
      return
    }

    setSending(true)
    setError('')
    setResult(null)
    try {
      const response = await adminApi.sendPushNotificationBroadcast({ title, body })
      if (!response.data || !Number.isFinite(response.data.devices)) {
        throw new Error('The server returned an invalid broadcast result.')
      }
      setResult(response.data)
      setConfirmed(false)
    } catch (requestError) {
      setError(requestError.message || 'Could not send this push notification.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="push-notification-page">
      <header className="push-notification-heading">
        <span className="push-notification-icon"><Bell size={20} /></span>
        <div>
          <h1>Push Notifications</h1>
          <p>Send an announcement to every Cardzip account with a valid registered push device.</p>
        </div>
      </header>

      <div className="push-notification-grid">
        <form className="push-notification-card" onSubmit={sendNotification}>
          <div className="push-notification-card-heading">
            <div><h2>Compose announcement</h2><p>Keep it clear, useful, and relevant to your users.</p></div>
            <Users size={19} aria-hidden="true" />
          </div>

          <label className="push-notification-field">
            Notification title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={80}
              placeholder="e.g. New features are here"
              required
            />
            <small>{title.length}/80 characters</small>
          </label>

          <label className="push-notification-field">
            Message
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              maxLength={500}
              rows={5}
              placeholder="Write the message users will receive."
              required
            />
            <small>{body.length}/500 characters</small>
          </label>

          <label className="push-notification-confirm">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(event) => setConfirmed(event.target.checked)}
            />
            <span>I understand this will send to all users with valid registered push devices.</span>
          </label>

          {error && <p className="push-notification-feedback is-error" role="alert"><AlertCircle size={16} />{error}</p>}
          {result && (
            <div className={`push-notification-feedback ${result.failed ? 'is-error' : 'is-success'}`} role="status">
              {result.failed ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <span>
                Broadcast processed for {result.users} users and {result.devices} unique devices.
                {' '}{result.accepted} accepted by Expo; {result.failed} failed.
                {result.errors?.length ? ` ${result.errors.join(' ')}` : ''}
              </span>
            </div>
          )}

          <button className="push-notification-send" type="submit" disabled={sending || !title.trim() || !body.trim() || !confirmed}>
            <Send size={16} />{sending ? 'Sending to users…' : 'Send to all users'}
          </button>
        </form>

        <aside className="push-notification-side">
          <div className="push-notification-audience">
            <span><Users size={17} /> Audience</span>
            <strong>All users with push enabled</strong>
            <p>Accounts without a valid registered device token cannot receive push notifications. Duplicate device tokens are sent only once.</p>
          </div>
          <div className="push-notification-preview">
            <span className="push-notification-preview-label">Notification preview</span>
            <article>
              <div><span className="push-notification-preview-logo">C</span><strong>Cardzip</strong><small>now</small></div>
              <b>{title.trim() || 'Your notification title'}</b>
              <p>{body.trim() || 'Your message will appear here.'}</p>
            </article>
            <small>Preview only. Delivery is subject to device connectivity and notification settings.</small>
          </div>
        </aside>
      </div>
    </section>
  )
}
