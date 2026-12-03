import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Bot, Check, ChevronDown, CircleHelp,
  Clock3, Cpu, CreditCard, Database, Download, ExternalLink, FileText, Gauge,
  LayoutDashboard, LockKeyhole, LogOut, Mail, MessageSquare, Search,
  Menu, Settings as SettingsIcon, ShieldCheck, Sparkles, UsersRound, X,
} from 'lucide-react'
import './App.css'

const STORAGE_KEY = 'supportpulse.admin.data.v1'
const SESSION_KEY = 'supportpulse.admin.session.v1'

const seedData = {
  settings: {
    workspace: 'Northstar Goods',
    supportEmail: 'help@northstargoods.com',
    aiTone: 'Warm and concise',
    autoDraft: true,
    reviewRequired: true,
    notifications: true,
  },
  services: [
    { name: 'AI reply engine', detail: 'Local demo engine · ready', status: 'Operational', icon: Bot, active: true },
    { name: 'Knowledge search', detail: '4 articles indexed locally', status: 'Operational', icon: Database, active: true },
    { name: 'Conversation inbox', detail: 'Sample data · 6 conversations', status: 'Operational', icon: MessageSquare, active: true },
    { name: 'Email integration', detail: 'Not connected in demo mode', status: 'Demo mode', icon: Mail, active: false },
  ],
  users: [
    { id: 'u1', name: 'Alex Morgan', email: 'alex@northstar.com', company: 'Northstar Goods', plan: 'Business', status: 'Active', joined: 'Nov 14, 2026', seats: 8 },
    { id: 'u2', name: 'Sarah Jenkins', email: 'sarah@apex.com', company: 'Apex Support Co.', plan: 'Pro', status: 'Active', joined: 'Nov 10, 2026', seats: 4 },
    { id: 'u3', name: 'Marcus Vance', email: 'marcus@vance.co', company: 'Vance & Co.', plan: 'Business', status: 'Active', joined: 'Nov 08, 2026', seats: 12 },
    { id: 'u4', name: 'Elena Rostova', email: 'elena@skyline.io', company: 'Skyline Support', plan: 'Starter', status: 'Trial', joined: 'Nov 02, 2026', seats: 2 },
    { id: 'u5', name: 'Jordan Lee', email: 'jordan@studio.dev', company: 'Studio Dev', plan: 'Pro', status: 'Past due', joined: 'Oct 28, 2026', seats: 5 },
  ],
  logs: [
    { id: 'l1', time: '10:42:18', type: 'Reply drafted', detail: 'Refund policy · SP-2841', model: 'SupportPulse Local', status: 'Success' },
    { id: 'l2', time: '10:37:05', type: 'Article matched', detail: 'Shipping and delivery · SP-2839', model: 'Knowledge Index', status: 'Success' },
    { id: 'l3', time: '10:31:44', type: 'Reply drafted', detail: 'Password reset · SP-2836', model: 'SupportPulse Local', status: 'Success' },
    { id: 'l4', time: '10:25:11', type: 'Human review', detail: 'Refund exception · SP-2828', model: 'Review queue', status: 'Review' },
    { id: 'l5', time: '10:18:39', type: 'Fallback response', detail: 'No matching article · SP-2821', model: 'SupportPulse Local', status: 'Fallback' },
    { id: 'l6', time: '09:54:02', type: 'Article matched', detail: 'Plans and billing · SP-2819', model: 'Knowledge Index', status: 'Success' },
  ],
}

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Users & subscriptions', icon: UsersRound },
  { label: 'AI model logs', icon: Cpu },
  { label: 'Revenue & plans', icon: CreditCard },
  { label: 'System health', icon: Activity },
  { label: 'Settings', icon: SettingsIcon },
]

function readSavedData() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return seedData
    const parsed = JSON.parse(saved)
    return {
      ...seedData,
      ...parsed,
      settings: { ...seedData.settings, ...parsed.settings },
      services: Array.isArray(parsed.services)
        ? parsed.services.map((service) => ({
          ...service,
          icon: seedData.services.find((item) => item.name === service.name)?.icon || Activity,
        }))
        : seedData.services,
      users: Array.isArray(parsed.users) ? parsed.users : seedData.users,
      logs: Array.isArray(parsed.logs) ? parsed.logs : seedData.logs,
    }
  } catch {
    return seedData
  }
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('admin@supportpulse.ai')
  const [password, setPassword] = useState('pulse-demo')
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (email.trim().toLowerCase() !== 'admin@supportpulse.ai' || password !== 'pulse-demo') {
      setError('Use the demo account shown below to open this local admin preview.')
      return
    }
    onLogin()
  }
  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={submit}>
        <div className="login-mark"><Sparkles size={22} /></div>
        <div className="login-eyebrow">SUPPORTPULSE AI · ADMIN</div>
        <h1>Welcome back</h1>
        <p>Sign in to manage your support workspace.</p>
        {error && <div className="inline-error" role="alert">{error}</div>}
        <label className="form-field"><span>Admin email</span><input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label className="form-field"><span>Password</span><input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        <button className="button button-primary login-submit" type="submit">Continue to admin <ArrowUpRight size={16} /></button>
        <div className="demo-credential"><strong>Local demo access</strong><span>admin@supportpulse.ai</span><span>pulse-demo</span></div>
        <div className="local-caption"><LockKeyhole size={13} /> No API or payment provider is connected.</div>
      </form>
    </div>
  )
}

function downloadCsv(filename, rows) {
  const contents = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([contents], { type: 'text/csv;charset=utf-8;' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function MetricCard({ label, value, change, foot, icon: Icon, tone = 'teal' }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><span className={`metric-icon ${tone}`}><Icon size={16} /></span></div><div className="metric-value">{value}</div><div className="metric-bottom"><span className="metric-change"><ArrowUpRight size={13} />{change}</span><span>{foot}</span></div></article>
}

function Overview({ data, onNavigate }) {
  const active = data.users.filter((user) => user.status === 'Active').length
  return (
    <div className="page-stack">
      <div className="welcome-panel"><div><div className="eyebrow light-eyebrow"><span className="live-dot" /> YOUR SUPPORT WORKSPACE</div><h2>Support, with a little more signal.</h2><p>Here’s the sample activity for {data.settings.workspace}. Manage data locally in this admin preview.</p></div><button className="button button-light" onClick={() => onNavigate('AI model logs')}><Sparkles size={15} /> View AI activity <ArrowUpRight size={14} /></button><div className="welcome-glow" /></div>
      <div className="metrics-grid">
        <MetricCard label="Conversations today" value="248" change="+18.6%" foot="vs last week" icon={MessageSquare} />
        <MetricCard label="AI-assisted replies" value="186" change="+12.4%" foot="75% of total" icon={Bot} tone="violet" />
        <MetricCard label="Avg. first response" value="42 sec" change="−16 sec" foot="faster this week" icon={Clock3} tone="blue" />
        <MetricCard label="Active workspaces" value={String(active + 77)} change="+8.2%" foot="sample accounts" icon={UsersRound} tone="amber" />
      </div>
      <div className="dashboard-columns">
        <section className="panel trend-panel"><div className="panel-heading"><div><h3>Resolution activity</h3><p>Weekly conversation volume · sample data</p></div><button className="select-button">Last 7 days <ChevronDown size={14} /></button></div><div className="chart-legend"><span><i className="legend-dot teal-dot" />Resolved by AI</span><span><i className="legend-dot gray-dot" />Handled by team</span></div><div className="bar-chart">{[{d:'Mon',a:48,b:28},{d:'Tue',a:63,b:32},{d:'Wed',a:54,b:38},{d:'Thu',a:77,b:33},{d:'Fri',a:69,b:44},{d:'Sat',a:88,b:38},{d:'Sun',a:73,b:29}].map((x)=><div className="bar-column" key={x.d}><div className="bar-stack"><span style={{height:`${x.a}%`}} /><i style={{height:`${x.b}%`}} /></div><small>{x.d}</small></div>)}</div><div className="chart-summary"><div><strong>1,284</strong><span>conversations handled</span></div><div><strong>74.8%</strong><span>AI resolution share</span></div><div><strong>4.8 / 5</strong><span>customer satisfaction</span></div></div></section>
        <section className="panel health-panel"><div className="panel-heading"><div><h3>Workspace health</h3><p>Local demo services</p></div><button className="icon-button" aria-label="View system health" onClick={()=>onNavigate('System health')}><ExternalLink size={15}/></button></div><div className="health-score"><div className="score-ring"><strong>98</strong><span>score</span></div><div><strong>Everything looks good</strong><p>Core workspace features are ready to use.</p></div></div><div className="health-list">{data.services.slice(0,3).map((service)=>{const Icon=service.icon; return <div className="health-row" key={service.name}><Icon size={15}/><span>{service.name}</span><i className={service.active?'health-dot':'health-dot inactive'}/><small>{service.active?'Ready':'Paused'}</small></div>})}</div></section>
      </div>
      <section className="panel"><div className="panel-heading"><div><h3>Workspace members</h3><p>Static sample accounts stored in local storage</p></div><button className="text-button" onClick={()=>onNavigate('Users & subscriptions')}>Manage users <ArrowUpRight size={14}/></button></div><UsersTable users={data.users.slice(0,4)} compact /></section>
    </div>
  )
}

function UsersTable({ users, onToggle, compact = false }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th>Member</th><th>Workspace</th><th>Plan</th><th>Status</th>{!compact&&<th>Seats</th>}<th>{compact?'Joined':'Access'}</th></tr></thead><tbody>{users.map((user)=><tr key={user.id}><td><div className="member-cell"><span className="member-avatar">{user.name.split(' ').map((part)=>part[0]).join('').slice(0,2)}</span><span><strong>{user.name}</strong><small>{user.email}</small></span></div></td><td>{user.company}</td><td><span className="plan-tag">{user.plan}</span></td><td><span className={`status-tag ${user.status.toLowerCase().replace(' ','-')}`}><i/>{user.status}</span></td>{!compact&&<td>{user.seats}</td>}<td>{compact?user.joined:<button className="small-action" onClick={()=>onToggle(user.id)}>{user.status==='Suspended'?'Reactivate':'Suspend'}</button>}</td></tr>)}</tbody></table></div>
}

function UsersPage({ data, onUpdate, search }) {
  const [filter, setFilter] = useState('All members')
  const [notice, setNotice] = useState('')
  const users = useMemo(() => data.users.filter((user) => {
    const matchesText = `${user.name} ${user.email} ${user.company}`.toLowerCase().includes(search.toLowerCase())
    return matchesText && (filter === 'All members' || user.status === filter)
  }), [data.users, filter, search])
  const toggle = (id) => {
    const target = data.users.find((user) => user.id === id)
    onUpdate({ ...data, users: data.users.map((user) => user.id === id ? { ...user, status: user.status === 'Suspended' ? 'Active' : 'Suspended' } : user) })
    setNotice(`${target?.name || 'Member'} access updated and saved locally.`)
  }
  return <div className="page-stack"><PageTitle eyebrow="WORKSPACE MANAGEMENT" title="Users & subscriptions" subtitle="Review sample workspaces and manage local access states."/><div className="page-toolbar"><div className="filter-tabs">{['All members','Active','Trial','Past due','Suspended'].map((item)=><button className={filter===item?'selected':''} key={item} onClick={()=>setFilter(item)}>{item}</button>)}</div><button className="button button-primary" onClick={()=>setNotice('Sample workspaces are seeded locally. User invitations are disabled in this demo.')}><UsersRound size={15}/> Invite member</button></div>{notice&&<div className="inline-success"><Check size={15}/>{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss">×</button></div>}<div className="panel"><div className="panel-heading"><div><h3>{users.length} workspace members</h3><p>Changes are saved in this browser’s local storage.</p></div><button className="button button-secondary" onClick={()=>downloadCsv('supportpulse-users.csv',[['Name','Email','Workspace','Plan','Status','Joined'],...users.map((user)=>[user.name,user.email,user.company,user.plan,user.status,user.joined])])}><Download size={15}/> Export list</button></div><UsersTable users={users} onToggle={toggle}/>{users.length===0&&<div className="empty-state">No members match these filters.</div>}</div><div className="plan-cards">{[['Starter','$19','For teams getting started'],['Pro','$79','For growing support teams'],['Business','$199','For multi-workspace operations']].map(([plan,price,desc])=><div className="plan-card" key={plan}><span className="eyebrow">{plan.toUpperCase()} PLAN</span><strong>{price}<small> / seat / mo</small></strong><p>{desc}</p><span className="plan-included"><Check size={13}/>Local demo plan</span></div>)}</div></div>
}

function LogsPage({ data, search }) {
  const [filter, setFilter] = useState('All activity')
  const logs = data.logs.filter((log)=>`${log.type} ${log.detail} ${log.model}`.toLowerCase().includes(search.toLowerCase())&&(filter==='All activity'||log.status===filter))
  return <div className="page-stack"><PageTitle eyebrow="AI OBSERVABILITY" title="AI model logs" subtitle="See sample draft and knowledge-matching activity. All records stay in this browser."/><div className="metrics-grid three"><MetricCard label="Drafts today" value="186" change="+12.4%" foot="sample activity" icon={Sparkles}/><MetricCard label="Knowledge matches" value="92%" change="+4.1%" foot="sample activity" icon={FileText} tone="violet"/><MetricCard label="Review required" value="14" change="−3" foot="awaiting a human" icon={ShieldCheck} tone="amber"/></div><div className="page-toolbar"><div className="filter-tabs">{['All activity','Success','Review','Fallback'].map((item)=><button className={filter===item?'selected':''} key={item} onClick={()=>setFilter(item)}>{item}</button>)}</div><span className="sample-label"><span className="live-dot"/> SAMPLE LOGS</span></div><section className="panel"><div className="panel-heading"><div><h3>Recent AI activity</h3><p>Sample event log · not connected to an external model</p></div><button className="button button-secondary" onClick={()=>downloadCsv('supportpulse-ai-logs.csv',[['Time','Activity','Context','Engine','Status'],...logs.map((log)=>[log.time,log.type,log.detail,log.model,log.status])])}><Download size={15}/> Export logs</button></div><div className="table-scroll"><table className="data-table"><thead><tr><th>Time</th><th>Activity</th><th>Context</th><th>Engine</th><th>Status</th></tr></thead><tbody>{logs.map((log)=><tr key={log.id}><td className="mono">{log.time}</td><td><strong>{log.type}</strong></td><td>{log.detail}</td><td><span className="plan-tag">{log.model}</span></td><td><span className={`status-tag ${log.status.toLowerCase()}`}><i/>{log.status}</span></td></tr>)}</tbody></table></div>{logs.length===0&&<div className="empty-state">No activity matches your search.</div>}</section><div className="notice-card"><CircleHelp size={17}/><div><strong>About local AI activity</strong><p>This demo uses a small set of JavaScript rules to suggest support replies. It does not send prompts to Gemini, OpenAI, or another service.</p></div></div></div>
}

function RevenuePage({ data, onNavigate }) {
  const activeUsers=data.users.filter((user)=>user.status==='Active').length
  return <div className="page-stack"><PageTitle eyebrow="PLANS & USAGE" title="Revenue & plans" subtitle="A transparent overview using static sample numbers. No real payments are processed."/><div className="metrics-grid"><MetricCard label="Sample monthly revenue" value="$8,420" change="+9.8%" foot="fictional demo value" icon={CreditCard}/><MetricCard label="Active subscriptions" value={String(78+activeUsers)} change="+6.1%" foot="static demo count" icon={UsersRound} tone="violet"/><MetricCard label="Trial conversion" value="24.6%" change="+2.8%" foot="static demo value" icon={Gauge} tone="blue"/><MetricCard label="Refunds issued" value="$320" change="−1.2%" foot="fictional demo value" icon={ArrowDownRight} tone="amber"/></div><div className="dashboard-columns"><section className="panel trend-panel"><div className="panel-heading"><div><h3>Sample revenue trend</h3><p>Monthly recurring revenue · fictional values</p></div><span className="sample-label">DEMO DATA</span></div><div className="revenue-chart">{[48,59,50,68,64,78,72,90,84,100,92,112].map((height,index)=><div className="revenue-bar-wrap" key={index}><div className="revenue-bar" style={{height:`${height/1.2}%`}}/><small>{['J','F','M','A','M','J','J','A','S','O','N','D'][index]}</small></div>)}</div><div className="chart-footnote">All payment and revenue figures on this page are illustrative only.</div></section><section className="panel"><div className="panel-heading"><div><h3>Plan mix</h3><p>Sample customer distribution</p></div></div>{[['Business',44,'#087F72'],['Pro',35,'#7367D7'],['Starter',21,'#B9C9C1']].map(([name,value,color])=><div className="mix-row" key={name}><div><span>{name}</span><strong>{value}%</strong></div><div className="mix-track"><span style={{width:`${value}%`,background:color}}/></div></div>)}<div className="plan-foot"><span>{activeUsers} active in this local workspace</span><button className="text-button" onClick={()=>onNavigate('Users & subscriptions')}>View users <ArrowUpRight size={13}/></button></div></section></div><section className="panel"><div className="panel-heading"><div><h3>Sample billing activity</h3><p>No live Stripe connection is configured.</p></div><span className="status-tag trial"><i/>SIMULATED</span></div><div className="billing-event"><span className="billing-icon"><CreditCard size={16}/></span><div><strong>Business plan renewal</strong><small>Northstar Goods · Nov 28, 2026</small></div><strong className="billing-amount">$199.00</strong><span className="status-tag active"><i/>Successful</span></div><div className="billing-event"><span className="billing-icon violet"><CreditCard size={16}/></span><div><strong>Pro plan subscription</strong><small>Apex Support Co. · Nov 27, 2026</small></div><strong className="billing-amount">$79.00</strong><span className="status-tag active"><i/>Successful</span></div></section></div>
}

function HealthPage({ data, onUpdate }) {
  const toggle=(name)=>onUpdate({...data,services:data.services.map((service)=>service.name===name?{...service,active:!service.active,status:service.active?'Paused':'Operational'}:service)})
  return <div className="page-stack"><PageTitle eyebrow="LOCAL ENVIRONMENT" title="System health" subtitle="Status controls are simulated and persist in local storage."/><div className="health-banner"><div className="health-banner-icon"><Activity size={21}/></div><div><strong>Workspace systems operational</strong><p>Core components are ready. External services are intentionally disabled for this demo.</p></div><span className="status-tag active"><i/>98% score</span></div><div className="health-grid">{data.services.map((service)=>{const Icon=service.icon;return <article className="service-card" key={service.name}><div className="service-top"><span className="service-icon"><Icon size={18}/></span><span className={`status-tag ${service.active?'active':'trial'}`}><i/>{service.status}</span></div><h3>{service.name}</h3><p>{service.detail}</p><button className={`small-action ${service.active?'':'paused'}`} onClick={()=>toggle(service.name)}>{service.active?'Pause demo service':'Resume demo service'}</button></article>})}</div><section className="panel"><div className="panel-heading"><div><h3>Environment details</h3><p>For the local-only product preview</p></div></div><div className="env-list"><div><span>Data storage</span><strong>Browser localStorage</strong></div><div><span>AI response mode</span><strong>Local JavaScript rules</strong></div><div><span>API connections</span><strong>None configured</strong></div><div><span>Last saved</span><strong>Automatically on change</strong></div></div></section></div>
}

function SettingsPage({ data, onUpdate, onReset }) {
  const [saved, setSaved] = useState(false)
  const setSetting=(key,value)=>{onUpdate({...data,settings:{...data.settings,[key]:value}});setSaved(false)}
  const save=()=>setSaved(true)
  return <div className="page-stack"><PageTitle eyebrow="WORKSPACE CONFIGURATION" title="Settings" subtitle="Update local workspace preferences. No integrations are called."/>{saved&&<div className="inline-success"><Check size={15}/>Preferences saved in this browser.</div>}<div className="settings-grid"><section className="panel settings-panel"><div className="panel-heading"><div><h3>Workspace details</h3><p>Used in the admin preview and customer app.</p></div></div><label className="form-field"><span>Workspace name</span><input value={data.settings.workspace} onChange={(event)=>setSetting('workspace',event.target.value)}/></label><label className="form-field"><span>Support email</span><input type="email" value={data.settings.supportEmail} onChange={(event)=>setSetting('supportEmail',event.target.value)}/></label><label className="form-field"><span>AI response tone</span><select value={data.settings.aiTone} onChange={(event)=>setSetting('aiTone',event.target.value)}><option>Warm and concise</option><option>Friendly and detailed</option><option>Professional and direct</option></select></label><button className="button button-primary" onClick={save}><Check size={15}/> Save preferences</button></section><section className="panel settings-panel"><div className="panel-heading"><div><h3>AI & privacy</h3><p>Set guardrails for local reply suggestions.</p></div><ShieldCheck size={18} className="accent-icon"/></div><ToggleSetting title="Auto-draft replies" detail="Prepare reply suggestions for incoming questions." value={data.settings.autoDraft} onChange={(value)=>setSetting('autoDraft',value)}/><ToggleSetting title="Require human review" detail="Keep every suggestion in a review state." value={data.settings.reviewRequired} onChange={(value)=>setSetting('reviewRequired',value)}/><ToggleSetting title="Workspace notifications" detail="Save notification preference locally." value={data.settings.notifications} onChange={(value)=>setSetting('notifications',value)}/><div className="integration-box"><div><strong>Integrations</strong><span>Zendesk, Intercom, Stripe</span></div><span className="status-tag trial"><i/>Not connected</span><p>Connecting external services is disabled in this standalone demo.</p></div></section></div><section className="panel danger-zone"><div><h3>Reset local demo</h3><p>Restore the original sample users, system status, and workspace preferences.</p></div><button className="button button-danger" onClick={onReset}>Restore sample data</button></section></div>
}

function ToggleSetting({ title, detail, value, onChange }) {
  return <div className="toggle-setting"><span className="toggle-copy"><strong>{title}</strong><small>{detail}</small></span><button type="button" className={`toggle ${value?'on':''}`} aria-pressed={value} onClick={()=>onChange(!value)}><i/></button></div>
}

function PageTitle({ eyebrow, title, subtitle }) {
  return <div className="page-title-block"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{subtitle}</p></div>
}

function App() {
  const [data, setData] = useState(readSavedData)
  const [activeTab, setActiveTab] = useState('Overview')
  const [search, setSearch] = useState('')
  const [storageError, setStorageError] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [authenticated, setAuthenticated] = useState(() => {
    try { return window.localStorage.getItem(SESSION_KEY) === 'signed-in' } catch { return false }
  })

  const updateData = (next) => {
    setData(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setStorageError('')
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Changes could not be saved in local storage.')
    }
  }
  const login = () => {
    try {
      window.localStorage.setItem(SESSION_KEY, 'signed-in')
      setAuthenticated(true)
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Could not save your demo session.')
    }
  }
  const logout = () => {
    window.localStorage.removeItem(SESSION_KEY)
    setAuthenticated(false)
  }
  const reset = () => {
    updateData(seedData)
    setSearch('')
  }

  if (!authenticated) return <AdminLogin onLogin={login}/>

  const renderPage = () => {
    switch (activeTab) {
      case 'Overview': return <Overview data={data} onNavigate={setActiveTab}/>
      case 'Users & subscriptions': return <UsersPage data={data} onUpdate={updateData} search={search}/>
      case 'AI model logs': return <LogsPage data={data} search={search}/>
      case 'Revenue & plans': return <RevenuePage data={data} onNavigate={setActiveTab}/>
      case 'System health': return <HealthPage data={data} onUpdate={updateData}/>
      case 'Settings': return <SettingsPage data={data} onUpdate={updateData} onReset={reset}/>
      default: return <Overview data={data} onNavigate={setActiveTab}/>
    }
  }

  return (
    <div className="admin-shell">
      {mobileMenuOpen && <button className="mobile-sidebar-overlay" aria-label="Close navigation" onClick={()=>setMobileMenuOpen(false)}/>}
      <aside className={`sidebar ${mobileMenuOpen?'mobile-open':''}`}>
        <div className="sidebar-brand"><span className="sidebar-mark"><Sparkles size={18}/></span><span><strong>SupportPulse</strong><small>ADMIN CONSOLE</small></span></div>
        <div className="admin-status"><span className="live-dot"/> Local demo workspace</div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="admin-nav">{navigation.map((item)=>{const Icon=item.icon;return <button key={item.label} data-nav={item.label} className={`nav-item ${activeTab===item.label?'active':''}`} onClick={()=>{setActiveTab(item.label);setSearch('');setMobileMenuOpen(false)}}><Icon size={17}/><span>{item.label}</span>{item.label==='Users & subscriptions'&&<small>{data.users.length}</small>}</button>})}</nav>
        <div className="sidebar-bottom"><div className="sidebar-help"><span className="help-mark"><CircleHelp size={16}/></span><strong>Need a hand?</strong><small>Local preview guide</small><button onClick={()=>setActiveTab('Settings')}>View settings <ArrowUpRight size={12}/></button></div><div className="sidebar-user"><span className="admin-avatar">SA</span><span><strong>Workspace admin</strong><small>admin@supportpulse.ai</small></span><button aria-label="Sign out" onClick={logout}><LogOut size={15}/></button></div></div>
      </aside>
      <div className="admin-main">
        <header className="admin-header"><button className="mobile-menu-button" aria-label={mobileMenuOpen?'Close navigation':'Open navigation'} onClick={()=>setMobileMenuOpen((value)=>!value)}>{mobileMenuOpen?<X size={18}/>:<Menu size={18}/>}</button><div className="mobile-brand"><span className="sidebar-mark"><Sparkles size={16}/></span><strong>SupportPulse</strong></div><label className="global-search"><Search size={16}/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Search members, activity…" /><kbd>⌘ K</kbd></label><div className="header-right"><span className="header-local"><i/>Saved locally</span><button className="header-bell" title="Sample notifications" onClick={()=>setActiveTab('AI model logs')}><Bell size={17}/><i/></button><span className="header-divider"/><span className="header-profile"><span className="admin-avatar">SA</span><span><strong>Workspace admin</strong><small>Super admin</small></span><ChevronDown size={14}/></span></div></header>
        <main className="admin-content"><div className="content-topline"><span>SupportPulse / <strong>{activeTab}</strong></span><span className="date-stamp">Sunday, December 1, 2026</span></div>{storageError&&<div className="inline-error" role="alert">{storageError}</div>}{renderPage()}<footer className="admin-footer"><span>© 2026 SupportPulse AI</span><span>Local-only preview · No third-party connections</span></footer></main>
      </div>
    </div>
  )
}

export default App
