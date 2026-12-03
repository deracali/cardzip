import { useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'supportpulse.agent.v1'
const account = { email: 'alex@northstar.com', password: 'support123', name: 'Alex Morgan' }

const starter = {
  tickets: [
    { id: 'SP-2841', name: 'Maya Chen', email: 'maya.chen@example.com', initials: 'MC', subject: 'Refund still hasn’t arrived', message: 'I returned the jacket last week and haven’t seen the refund yet. Can you check the status?', channel: 'Email', priority: 'High', status: 'Needs review', time: '4 min ago', replies: [] },
    { id: 'SP-2839', name: 'Jordan Lee', email: 'jordan.lee@example.com', initials: 'JL', subject: 'Where is my order?', message: 'Order #84219 has not had a tracking update since Monday. Is it still on the way?', channel: 'Live chat', priority: 'Normal', status: 'Open', time: '18 min ago', replies: [] },
    { id: 'SP-2836', name: 'Priya Patel', email: 'priya.patel@example.com', initials: 'PP', subject: 'Can’t sign in to my account', message: 'The password reset email never showed up in my inbox. I checked spam too.', channel: 'Email', priority: 'Normal', status: 'Open', time: '32 min ago', replies: [] },
    { id: 'SP-2832', name: 'Noah Williams', email: 'noah.williams@example.com', initials: 'NW', subject: 'Question about my subscription', message: 'If I cancel my subscription today, do I lose access right away?', channel: 'Web form', priority: 'Low', status: 'Resolved', time: '1 hr ago', replies: [{ text: 'Your plan stays active until the end of your current billing period.', time: '9:18 AM' }] },
    { id: 'SP-2828', name: 'Sofia Martinez', email: 'sofia.martinez@example.com', initials: 'SM', subject: 'Item arrived damaged', message: 'My order arrived today but the ceramic mug is broken. What should I do?', channel: 'Live chat', priority: 'High', status: 'Needs review', time: '2 hrs ago', replies: [] },
  ],
  articles: [
    { title: 'Refunds and returns', category: 'Orders', body: 'Customers can request a return within 30 days of delivery. Once received, refunds go to the original payment method within 5–7 business days. Sale items are final unless damaged.' },
    { title: 'Shipping and delivery', category: 'Shipping', body: 'Standard shipping usually arrives in 3–5 business days. Express shipping takes 1–2 business days. Tracking links are emailed when an order ships.' },
    { title: 'Reset your password', category: 'Account', body: 'Choose “Forgot password” on the sign-in page and check your inbox and spam folder for a reset link. Request a fresh link if it expires.' },
    { title: 'Plans and billing', category: 'Billing', body: 'Plans renew monthly. If you cancel, you keep access through the end of the current billing period.' },
  ],
  settings: { name: account.name, email: account.email, workspace: 'Northstar Goods', signature: 'Alex Morgan · Customer Support', reviewBeforeSend: true, emailAlerts: true },
}

const navigation = [
  ['Overview', '▦'],
  ['Inbox', '✉'],
  ['AI reply lab', '✳'],
  ['Knowledge base', '▤'],
  ['Customers', '♙'],
  ['Settings', '⚙'],
]

function readWorkspace() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return starter
    const parsed = JSON.parse(saved)
    return {
      ...starter,
      ...parsed,
      tickets: Array.isArray(parsed.tickets) ? parsed.tickets : starter.tickets,
      articles: Array.isArray(parsed.articles) ? parsed.articles : starter.articles,
      settings: { ...starter.settings, ...parsed.settings },
    }
  } catch {
    return starter
  }
}

function createReply(message, articles) {
  const text = message.toLowerCase()
  const rules = [
    { keywords: ['refund', 'return', 'broken', 'damaged'], title: 'Refunds and returns', reply: 'I’m sorry about that. You can request a return within 30 days. Once we receive it, your refund is sent to the original payment method within 5–7 business days. Since your item arrived damaged, I’ll flag this for our team to help you with the next steps.' },
    { keywords: ['ship', 'deliver', 'tracking', 'order'], title: 'Shipping and delivery', reply: 'Thanks for checking in! Standard delivery usually takes 3–5 business days, and express takes 1–2. Your tracking link is emailed as soon as the order ships. If you share your order number, I can ask our team to check the latest update.' },
    { keywords: ['password', 'sign in', 'login', 'account'], title: 'Reset your password', reply: 'Let’s get you back into your account. Choose “Forgot password” on the sign-in page and check your inbox and spam folder for the reset link. Request a fresh one if the previous link expired.' },
    { keywords: ['billing', 'subscription', 'plan', 'cancel', 'charge'], title: 'Plans and billing', reply: 'Your subscription renews monthly. If you cancel, you’ll keep access through the end of the current billing period. The workspace owner can manage the plan in Settings → Billing.' },
  ]
  const match = rules.find((rule) => rule.keywords.some((keyword) => text.includes(keyword)))
  return {
    text: match?.reply || 'Thanks for reaching out. I’ve captured your message and flagged it for our support team so we can give you an accurate answer. Could you share a little more detail about what happened?',
    source: match ? articles.find((article) => article.title === match.title) : null,
  }
}

function saveCsv(filename, rows) {
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}

function Brand() {
  return <span className="agent-brand-mark">✳</span>
}

function Login({ onLogin }) {
  const [email, setEmail] = useState(account.email)
  const [password, setPassword] = useState(account.password)
  const [error, setError] = useState('')
  return (
    <main className="agent-login">
      <form className="agent-login-card" onSubmit={(event) => {
        event.preventDefault()
        if (email.trim().toLowerCase() !== account.email || password !== account.password) {
          setError('That demo email or password is not correct.')
          return
        }
        onLogin()
      }}>
        <Brand />
        <span className="agent-eyebrow">SUPPORTPULSE · AGENT WORKSPACE</span>
        <h1>Welcome back</h1>
        <p>Sign in to pick up where your customers left off.</p>
        {error && <div className="agent-error" role="alert">{error}</div>}
        <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        <button className="agent-primary agent-login-submit">Sign in to workspace <span>→</span></button>
        <div className="agent-demo"><strong>Local demo access</strong><span>{account.email}</span><span>{account.password}</span></div>
        <small className="agent-local-note">Local demo · no API connections</small>
      </form>
    </main>
  )
}

function App() {
  const [workspace, setWorkspace] = useState(readWorkspace)
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem(`${STORAGE_KEY}.session`) === 'signed-in')
  const [page, setPage] = useState('Overview')
  const [activeTicket, setActiveTicket] = useState(workspace.tickets[0]?.id)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [replyInput, setReplyInput] = useState('')
  const [aiQuestion, setAiQuestion] = useState('')
  const [aiReply, setAiReply] = useState(null)
  const [articleTitle, setArticleTitle] = useState('')
  const [articleBody, setArticleBody] = useState('')

  const updateWorkspace = (next) => {
    setWorkspace(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setNotice('Changes saved on this device.')
    } catch (error) {
      setNotice(`Could not save your changes: ${error.message}`)
    }
  }
  const active = workspace.tickets.find((ticket) => ticket.id === activeTicket) || workspace.tickets[0]
  const openCount = workspace.tickets.filter((ticket) => ticket.status !== 'Resolved').length
  const reviewCount = workspace.tickets.filter((ticket) => ticket.status === 'Needs review').length
  const visibleTickets = useMemo(() => workspace.tickets.filter((ticket) => (
    (filter === 'All' || ticket.status === filter)
    && `${ticket.name} ${ticket.subject} ${ticket.id}`.toLowerCase().includes(search.toLowerCase())
  )), [workspace.tickets, filter, search])

  const signIn = () => {
    localStorage.setItem(`${STORAGE_KEY}.session`, 'signed-in')
    setAuthenticated(true)
  }
  const signOut = () => {
    localStorage.removeItem(`${STORAGE_KEY}.session`)
    setAuthenticated(false)
  }
  const goTo = (item) => {
    setPage(item)
    setSearch('')
    setMenuOpen(false)
    setNotice('')
  }
  const makeDraft = (message) => {
    const result = createReply(message, workspace.articles)
    setDraft(result.text)
    setNotice(result.source ? `Suggested from ${result.source.title}` : 'No matching article; please review before sending.')
    return result
  }
  const sendReply = () => {
    if (!active || !replyInput.trim()) return
    const updated = workspace.tickets.map((ticket) => ticket.id === active.id
      ? { ...ticket, replies: [...ticket.replies, { text: replyInput.trim(), time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }], status: 'Resolved', time: 'Just now' }
      : ticket)
    updateWorkspace({ ...workspace, tickets: updated })
    setReplyInput('')
  }

  if (!authenticated) return <Login onLogin={signIn} />

  const topbar = (
    <header className="agent-topbar">
      <button className="agent-mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '×' : '☰'}</button>
      <div className="agent-breadcrumb"><span>Workspace</span><i>/</i><strong>{page}</strong></div>
      <label className="agent-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tickets and customers…" /></label>
      <button className="agent-top-icon" aria-label="View review queue" onClick={() => { goTo('Inbox'); setFilter('Needs review') }}>♧{reviewCount > 0 && <i />}</button>
      <button className="agent-profile"><span className="agent-avatar">AM</span><span><strong>{workspace.settings.name}</strong><small>Support agent</small></span><i>⌄</i></button>
    </header>
  )

  const overview = (
    <div className="agent-page">
      <div className="agent-page-heading"><div><span className="agent-eyebrow">MONDAY, DECEMBER 1, 2026</span><h1>Your support, in focus.</h1><p>Here’s what’s happening with your customers today.</p></div><button className="agent-primary" onClick={() => goTo('Inbox')}>Open inbox <span>→</span></button></div>
      <section className="agent-welcome"><div><span className="agent-eyebrow">NORTHSTAR GOODS · AGENT WORKSPACE</span><h2>Good morning, {workspace.settings.name.split(' ')[0]} <span>✦</span></h2><p>Your team has {openCount} conversations waiting. Your local AI copilot is ready to help with first drafts.</p><button className="agent-light-button" onClick={() => goTo('AI reply lab')}>Try the AI reply lab <span>→</span></button></div><div className="agent-welcome-decoration">✳</div></section>
      <section className="agent-stat-grid"><article className="agent-stat"><span>OPEN CONVERSATIONS</span><strong>{openCount}</strong><small>Across all channels</small><i>✉</i></article><article className="agent-stat"><span>NEEDS YOUR REVIEW</span><strong>{reviewCount}</strong><small>AI drafts awaiting a person</small><i className="amber">◉</i></article><article className="agent-stat"><span>RESOLVED TODAY</span><strong>12</strong><small>Sample workspace activity</small><i className="violet">✓</i></article><article className="agent-stat"><span>AVG. FIRST RESPONSE</span><strong>4m <em>12s</em></strong><small>18% faster this week</small><i className="blue">◷</i></article></section>
      <div className="agent-dashboard-grid"><section className="agent-panel"><div className="agent-panel-heading"><div><h2>Recent conversations</h2><p>Your latest customer messages</p></div><button className="agent-text-button" onClick={() => goTo('Inbox')}>View inbox →</button></div><div className="agent-conversation-list">{workspace.tickets.slice(0, 4).map((ticket) => <button key={ticket.id} className="agent-conversation-row" onClick={() => { setActiveTicket(ticket.id); goTo('Inbox') }}><span className={`agent-customer-avatar ${ticket.priority === 'High' ? 'warm' : ''}`}>{ticket.initials}</span><span className="agent-conversation-copy"><strong>{ticket.subject}</strong><small>{ticket.name} · {ticket.channel}</small><small className="agent-preview">{ticket.message}</small></span><span className="agent-conversation-meta"><small>{ticket.time}</small><b className={`agent-status ${ticket.status.toLowerCase().replace(' ', '-')}`}>{ticket.status}</b></span></button>)}</div></section><section className="agent-panel agent-quick-panel"><div className="agent-panel-heading"><div><h2>Copilot activity</h2><p>Local demo · JavaScript rules</p></div><span className="agent-sample-dot"><i />ACTIVE</span></div><div className="agent-activity"><span className="agent-activity-icon mint">✳</span><span><strong>Refund reply drafted</strong><small>Matched “Refunds and returns” · 4 min ago</small></span><b>↗</b></div><div className="agent-activity"><span className="agent-activity-icon violet">▤</span><span><strong>Shipping policy matched</strong><small>Grounded in your knowledge base · 18 min ago</small></span><b>↗</b></div><div className="agent-tip"><strong>Replies are only suggestions</strong><p>Review every draft and choose when to send it. No external AI service is connected.</p></div></section></div>
    </div>
  )

  const inbox = (
    <div className="agent-page"><div className="agent-page-heading"><div><span className="agent-eyebrow">CUSTOMER SUPPORT</span><h1>Conversation inbox</h1><p>Pick up a thread and give every customer a thoughtful reply.</p></div><button className="agent-secondary-button" onClick={() => saveCsv('supportpulse-agent-inbox.csv', [['Ticket','Customer','Subject','Email','Status'], ...workspace.tickets.map((ticket) => [ticket.id,ticket.name,ticket.subject,ticket.email,ticket.status])])}>↓ Export inbox</button></div><div className="agent-inbox-layout"><section className="agent-panel agent-ticket-list"><div className="agent-inbox-filters">{['All','Open','Needs review','Resolved'].map((status) => <button className={filter === status ? 'active' : ''} key={status} onClick={() => setFilter(status)}>{status}{status === 'Needs review' && reviewCount > 0 && <i>{reviewCount}</i>}</button>)}</div>{visibleTickets.map((ticket) => <button key={ticket.id} className={`agent-ticket-item ${activeTicket === ticket.id ? 'selected' : ''}`} onClick={() => { setActiveTicket(ticket.id); setDraft('') }}><span className={`agent-customer-avatar ${ticket.priority === 'High' ? 'warm' : ''}`}>{ticket.initials}</span><span className="agent-ticket-copy"><span><strong>{ticket.name}</strong><small>{ticket.time}</small></span><b>{ticket.subject}</b><small>{ticket.message}</small><i className={`agent-status ${ticket.status.toLowerCase().replace(' ', '-')}`}>{ticket.status}</i></span></button>)}{visibleTickets.length === 0 && <p className="agent-empty">No conversations match this view.</p>}</section>{active ? <section className="agent-panel agent-thread"><div className="agent-thread-heading"><span className="agent-customer-avatar">{active.initials}</span><span><strong>{active.name}</strong><small>{active.email} · {active.channel}</small></span><button className="agent-secondary-button" onClick={() => { updateWorkspace({ ...workspace, tickets: workspace.tickets.map((ticket) => ticket.id === active.id ? { ...ticket, status: ticket.status === 'Resolved' ? 'Open' : 'Resolved' } : ticket) }) }}>{active.status === 'Resolved' ? 'Reopen' : 'Resolve'}</button></div><div className="agent-thread-body"><span className="agent-thread-date">TODAY · {active.id}</span><div className="agent-message customer"><strong>{active.name}</strong><p>{active.message}</p><small>{active.time}</small></div>{active.replies.map((reply, index) => <div className="agent-message agent" key={index}><strong>{workspace.settings.name}</strong><p>{reply.text}</p><small>{reply.time}</small></div>)}{draft && <div className="agent-message agent agent-draft"><strong>AI draft · review before sending</strong><p>{draft}</p><small>Generated locally · not sent</small></div>}</div><div className="agent-reply-composer"><button className="agent-ai-button" onClick={() => makeDraft(active.message)}>✳ Draft with AI</button><textarea value={replyInput} onChange={(event) => setReplyInput(event.target.value)} placeholder="Write a helpful response…" rows="3" /><div><small>{workspace.settings.signature}</small><button className="agent-primary" disabled={!replyInput.trim()} onClick={sendReply}>Send reply <span>→</span></button></div></div></section> : <section className="agent-panel agent-empty">No conversations yet.</section>}</div></div>
  )

  const aiStudio = (
    <div className="agent-page"><div className="agent-page-heading"><div><span className="agent-eyebrow">LOCAL JAVASCRIPT · NO API</span><h1>AI reply lab</h1><p>Generate a review-ready suggestion from your saved support policies.</p></div></div><div className="agent-ai-layout"><section className="agent-panel agent-ai-form"><div className="agent-panel-heading"><div><h2>Draft a customer reply</h2><p>Try asking about a refund, delivery, password, or billing.</p></div><span className="agent-ai-mark">✳</span></div><label className="agent-field">Customer message<textarea value={aiQuestion} onChange={(event) => setAiQuestion(event.target.value)} placeholder="Paste or type the customer's question…" rows="7" /></label><div className="agent-prompt-chips">{['Where is my order?','Refund timeline','Reset my password'].map((prompt) => <button key={prompt} onClick={() => setAiQuestion(prompt)}>{prompt}</button>)}</div><button className="agent-primary agent-generate-button" disabled={!aiQuestion.trim()} onClick={() => { setAiReply(createReply(aiQuestion, workspace.articles)); setNotice('Draft generated locally. Please review before sending.') }}>✳ Generate reply <span>→</span></button></section><section className="agent-panel agent-ai-result"><div className="agent-panel-heading"><div><h2>Suggested reply</h2><p>Review and edit before sending to a customer.</p></div></div>{aiReply ? <><div className="agent-local-badge">✳ GENERATED ON THIS DEVICE</div><p className="agent-reply-text">{aiReply.text}</p>{aiReply.source && <button className="agent-source" onClick={() => goTo('Knowledge base')}><span>▤</span><span><strong>{aiReply.source.title}</strong><small>Knowledge base source · {aiReply.source.category}</small></span><b>→</b></button>}<button className="agent-secondary-button" onClick={() => navigator.clipboard?.writeText(aiReply.text).then(() => setNotice('Reply copied to clipboard.')).catch(() => setNotice('Could not access the clipboard.'))}>Copy suggestion</button></> : <div className="agent-ai-placeholder"><span>✳</span><strong>Your reply draft will appear here</strong><small>Suggestions use local JavaScript rules and your sample knowledge base.</small></div>}</section></div></div>
  )

  const knowledge = (
    <div className="agent-page"><div className="agent-page-heading"><div><span className="agent-eyebrow">GROUNDED ANSWERS</span><h1>Knowledge base</h1><p>Policies the local reply assistant uses when drafting customer responses.</p></div><span className="agent-article-count">{workspace.articles.length} articles</span></div><div className="agent-knowledge-layout"><section className="agent-panel agent-article-list">{workspace.articles.filter((article) => `${article.title} ${article.category} ${article.body}`.toLowerCase().includes(search.toLowerCase())).map((article) => <article className="agent-article" key={article.title}><span className="agent-article-icon">▤</span><span><small>{article.category}</small><strong>{article.title}</strong><p>{article.body}</p></span><button onClick={() => { setArticleTitle(article.title); setArticleBody(article.body) }}>Edit</button></article>)}{workspace.articles.filter((article) => `${article.title} ${article.category} ${article.body}`.toLowerCase().includes(search.toLowerCase())).length === 0 && <p className="agent-empty">No articles match your search.</p>}</section><form className="agent-panel agent-article-editor" onSubmit={(event) => { event.preventDefault(); if (!articleTitle.trim() || !articleBody.trim()) return; const exists = workspace.articles.some((article) => article.title === articleTitle); const articles = exists ? workspace.articles.map((article) => article.title === articleTitle ? { ...article, body: articleBody } : article) : [...workspace.articles, { title: articleTitle.trim(), category: 'General', body: articleBody.trim() }]; updateWorkspace({ ...workspace, articles }); setArticleTitle(''); setArticleBody('') }}><h2>{workspace.articles.some((article) => article.title === articleTitle) ? 'Edit policy' : 'Add a policy'}</h2><label className="agent-field">Article title<input value={articleTitle} onChange={(event) => setArticleTitle(event.target.value)} placeholder="e.g. Warranty policy" /></label><label className="agent-field">Answer<textarea value={articleBody} onChange={(event) => setArticleBody(event.target.value)} placeholder="Write the approved guidance…" rows="5" /></label><div className="agent-editor-actions"><button type="button" className="agent-text-button" onClick={() => { setArticleTitle(''); setArticleBody('') }}>Clear</button><button className="agent-primary" disabled={!articleTitle.trim() || !articleBody.trim()}>Save article <span>→</span></button></div></form></div></div>
  )

  const customers = (
    <div className="agent-page"><div className="agent-page-heading"><div><span className="agent-eyebrow">CUSTOMER RELATIONSHIPS</span><h1>Customers</h1><p>Quickly find a customer and review their recent conversation history.</p></div><button className="agent-secondary-button" onClick={() => saveCsv('supportpulse-agent-customers.csv', [['Name','Email','Conversations','Last contact'], ...[...new Map(workspace.tickets.map((ticket) => [ticket.email, ticket])).values()].map((ticket) => [ticket.name,ticket.email,1,ticket.time])])}>↓ Export customers</button></div><section className="agent-panel"><div className="agent-panel-heading"><div><h2>Customer directory</h2><p>Sample customer records from your support inbox</p></div><span className="agent-article-count">{new Set(workspace.tickets.map((ticket) => ticket.email)).size} customers</span></div><div className="agent-table-wrap"><table className="agent-table"><thead><tr><th>CUSTOMER</th><th>RECENT CONVERSATION</th><th>CHANNEL</th><th>STATUS</th><th>LAST CONTACT</th></tr></thead><tbody>{[...new Map(workspace.tickets.map((ticket) => [ticket.email, ticket])).values()].filter((ticket) => `${ticket.name} ${ticket.email}`.toLowerCase().includes(search.toLowerCase())).map((ticket) => <tr key={ticket.email}><td><div className="agent-member"><span className="agent-customer-avatar">{ticket.initials}</span><span><strong>{ticket.name}</strong><small>{ticket.email}</small></span></div></td><td>{ticket.subject}</td><td>{ticket.channel}</td><td><span className={`agent-status ${ticket.status.toLowerCase().replace(' ', '-')}`}>{ticket.status}</span></td><td>{ticket.time}</td></tr>)}</tbody></table></div></section></div>
  )

  const settings = (
    <div className="agent-page"><div className="agent-page-heading"><div><span className="agent-eyebrow">YOUR WORKSPACE</span><h1>Agent settings</h1><p>Manage your profile, reply signature, and local notification preferences.</p></div></div><form className="agent-panel agent-settings-form" onSubmit={(event) => { event.preventDefault(); updateWorkspace({ ...workspace, settings: { ...workspace.settings, name: event.currentTarget.elements.name.value, email: event.currentTarget.elements.email.value, workspace: event.currentTarget.elements.workspace.value, signature: event.currentTarget.elements.signature.value, reviewBeforeSend: event.currentTarget.elements.review.checked, emailAlerts: event.currentTarget.elements.alerts.checked } }) }}><h2>Agent profile</h2><div className="agent-settings-grid"><label className="agent-field">Full name<input name="name" defaultValue={workspace.settings.name} /></label><label className="agent-field">Work email<input type="email" name="email" defaultValue={workspace.settings.email} /></label><label className="agent-field">Workspace<input name="workspace" defaultValue={workspace.settings.workspace} /></label><label className="agent-field">Reply signature<input name="signature" defaultValue={workspace.settings.signature} /></label></div><h2 className="agent-settings-subheading">Preferences</h2><label className="agent-setting-toggle"><span><strong>Review AI drafts before sending</strong><small>Generated suggestions always require your approval.</small></span><input type="checkbox" name="review" defaultChecked={workspace.settings.reviewBeforeSend} /></label><label className="agent-setting-toggle"><span><strong>Email activity alerts</strong><small>Save this preference locally for your workspace.</small></span><input type="checkbox" name="alerts" defaultChecked={workspace.settings.emailAlerts} /></label><div className="agent-editor-actions"><span className="agent-local-badge">Changes stay in localStorage</span><button className="agent-primary">Save preferences <span>→</span></button></div></form></div>
  )

  const pageContent = { Overview: overview, Inbox: inbox, 'AI reply lab': aiStudio, 'Knowledge base': knowledge, Customers: customers, Settings: settings }[page] || overview

  return <div className="agent-app"><aside className={`agent-sidebar ${menuOpen ? 'open' : ''}`}><div className="agent-brand-lockup"><Brand /><span><strong>SupportPulse</strong><small>AGENT WORKSPACE</small></span></div><div className="agent-workspace-switcher"><span className="agent-workspace-avatar">N</span><span><strong>{workspace.settings.workspace}</strong><small>Customer support</small></span><b>⌄</b></div><span className="agent-nav-caption">WORKSPACE</span><nav className="agent-navigation">{navigation.map(([item, icon]) => <button key={item} className={page === item ? 'active' : ''} onClick={() => goTo(item)}><span>{icon}</span>{item}{item === 'Inbox' && reviewCount > 0 && <i>{reviewCount}</i>}</button>)}</nav><div className="agent-sidebar-bottom"><div className="agent-credits"><span className="agent-credits-icon">✳</span><strong>Local reply assistant</strong><p>Use your knowledge base to ground reply suggestions.</p><button onClick={() => goTo('AI reply lab')}>Try it now →</button></div><div className="agent-sidebar-profile"><span className="agent-avatar">AM</span><span><strong>{workspace.settings.name}</strong><small>Support agent</small></span><button aria-label="Sign out" onClick={signOut}>↗</button></div></div></aside><div className="agent-main">{topbar}{notice && <div className="agent-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}<main className="agent-content">{pageContent}<footer className="agent-footer">SupportPulse Agent · Local-only demo · No external AI or API connections</footer></main></div></div>
}

export default App
