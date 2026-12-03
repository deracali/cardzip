"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  CircleHelp,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { clearPortfolioSession, getPortfolioSession, portfolioApi, savePortfolioSession } from "../services/portfolioApi";

function go(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function PortalBrand() {
  return <a className="brand" href="/" aria-label="CreatorHub home"><span className="brand-icon">C</span><span>CreatorHub</span></a>;
}

function PortalFrame({ children, admin = false, workspace = false }) {
  return <main className={`portal-shell${workspace ? " portal-shell--workspace" : ""}`}>
    {!workspace && <header className="portal-header"><PortalBrand /><span className="portal-role"><ShieldCheck size={14} /> {admin ? "Administrator workspace" : "Creator workspace"}</span><a className="portal-link" href={admin ? "/admin" : "/dashboard"}><LayoutDashboard size={14} /> Dashboard</a></header>}
    {children}
    <footer className="portal-footer"><a href="/">CreatorHub storefront</a><a href="/docs/buyer-guide.pdf">Buyer guide <ExternalLink size={12} /></a></footer>
  </main>;
}

export function AuthPage({ signup = false, admin = false }) {
  const [values, setValues] = useState({ name: "", handle: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);
    try {
      if (signup && admin) throw new Error("Administrator accounts are provisioned by the backend. Sign in with the configured administrator credentials.");
      const session = signup
        ? await portfolioApi.signup(values)
        : await portfolioApi.login({ email: values.email, password: values.password, role: admin ? "admin" : "client" });
      if (admin !== (session.user.role === "admin")) throw new Error("This account cannot access that dashboard.");
      savePortfolioSession(session);
      go(admin ? "/admin" : "/dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not complete sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  const adminSetup = signup && admin;
  const title = signup
    ? admin ? "Administrator setup" : "Create your creator account"
    : admin ? "Administrator sign in" : "Welcome back, creator";
  return <main className="auth-page">
    <section className="auth-art"><PortalBrand /><div className="auth-art-copy">
      <span className="pill pill-purple">{admin ? "PRIVATE ADMIN AREA" : "YOUR CREATOR WORKSPACE"}</span>
      <h1>{admin ? "Manage the CreatorHub portfolio service." : "One home for your work, story, and next step."}</h1>
      <p>{admin ? "Review client requests and manage their status through the CreatorHub backend." : "Sign in to track your portfolio review requests and keep your creator profile moving."}</p>
      <div className="portal-promise"><ShieldCheck size={16} /><span>Accounts and review requests are managed by the backend API.</span></div>
    </div></section>
    <section className="auth-form-wrap">
      <a className="back-link" href="/"><ArrowLeft size={14} /> Back to store</a>
      <div className="auth-card">
        <span className="auth-logo">C</span><h2>{title}</h2>
        <p>{adminSetup ? "Administrator accounts are created on the backend at startup using ADMIN_EMAIL and ADMIN_PASSWORD." : signup ? "Create an account to request and track a portfolio review." : admin ? "Sign in with the administrator credentials configured for the backend." : "Sign in to access your private creator dashboard."}</p>
        {adminSetup ? <a className="button button-purple auth-submit" href="/admin/login">Continue to administrator sign in <ArrowRight size={14} /></a> : <form onSubmit={submit}>
          {signup && <>
            <label htmlFor="signup-name">Full name</label>
            <input id="signup-name" autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} required />
            <label htmlFor="signup-handle">Creator handle</label>
            <div className="handle-input"><span>creatorhub.com/</span><input id="signup-handle" autoComplete="username" value={values.handle} onChange={(event) => update("handle", event.target.value)} minLength={2} maxLength={32} pattern="[A-Za-z0-9](?:[A-Za-z0-9\x2d]{0,30}[A-Za-z0-9])?" required /></div>
          </>}
          <label htmlFor="portal-email">Email address</label>
          <input id="portal-email" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} required />
          <label htmlFor="portal-password">Password</label>
          <input id="portal-password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} value={values.password} onChange={(event) => update("password", event.target.value)} required />
          {message && <p className="portal-message portal-message--error" role="alert">{message}</p>}
          <button className="button button-purple auth-submit" type="submit" disabled={submitting}>{submitting ? "Please wait…" : signup ? "Create my account" : "Sign in"} <ArrowRight size={14} /></button>
        </form>}
        {!admin && <p className="auth-switch">{signup ? "Already registered? " : "New to CreatorHub? "}<a href={signup ? "/login" : "/signup"}>{signup ? "Sign in" : "Create an account"}</a></p>}
        {!admin && !signup && <p className="portal-admin-link"><a href="/admin/login">Administrator sign in</a></p>}
        {admin && signup && <p className="portal-admin-link"><a href="/login">Return to creator sign in</a></p>}
        {admin && !signup && <><p className="portal-admin-link"><a href="/admin/setup">Administrator account setup details</a></p><p className="portal-admin-link"><a href="/login">Return to creator sign in</a></p></>}
      </div>
      <span className="auth-footnote"><ShieldCheck size={13} /> The API token is stored in this browser; account data stays on the backend.</span>
    </section>
  </main>;
}

function usePortalData(role, load, refresh = 0) {
  const [state, setState] = useState({ loading: true, error: "", data: null });
  const session = getPortfolioSession();
  const sessionToken = session?.token;
  useEffect(() => {
    let active = true;
    const currentSession = getPortfolioSession();
    if (!currentSession) {
      go(role === "admin" ? "/admin/login" : "/login");
      return () => { active = false; };
    }
    if (currentSession.user.role !== role) {
      go(currentSession.user.role === "admin" ? "/admin" : "/dashboard");
      return () => { active = false; };
    }
    load().then((data) => {
      if (active) setState({ loading: false, error: "", data });
    }).catch((error) => {
      if (!active) return;
      if (error?.status === 401) {
        clearPortfolioSession();
        setState({ loading: false, error: "Your session has expired. Sign in again to continue.", data: null });
        go(role === "admin" ? "/admin/login" : "/login");
        return;
      }
      setState({ loading: false, error: error instanceof Error ? error.message : "Could not load your dashboard.", data: null });
    });
    return () => { active = false; };
  }, [load, refresh, role, sessionToken]);
  if (!session) return { loading: false, error: `Sign in to access the ${role} dashboard.`, data: null };
  if (session.user.role !== role) return { loading: false, error: `Sign in with a ${role} account to access this dashboard.`, data: null };
  return state;
}

function LoadingPanel({ error, role }) {
  if (error) return <section className="portal-state portal-state--error"><CircleHelp size={22} /><h2>Dashboard could not load</h2><p>{error}</p><a className="button button-light" href={role === "admin" ? "/admin/login" : "/login"}>Return to sign in</a></section>;
  return <section className="portal-state" aria-live="polite"><span className="portal-spinner" /> Loading your dashboard…</section>;
}

function StatusBadge({ status }) {
  return <span className={`portal-status portal-status--${status}`}>{status}</span>;
}

const dashboardSections = {
  admin: {
    overview: { title: "Overview", description: "A snapshot of creator accounts and portfolio review activity." },
    requests: { title: "Review requests", description: "Review client submissions and update their status." },
    clients: { title: "Clients", description: "Browse creator accounts registered in this browser." },
    analytics: { title: "Analytics", description: "Understand review activity and creator account growth." },
    workspace: { title: "Workspace guide", description: "Quick links and details for managing this demo workspace." },
  },
  client: {
    overview: { title: "Overview", description: "Your portfolio review activity and next steps." },
    requests: { title: "My requests", description: "Track the progress of your portfolio review requests." },
    profile: { title: "My profile", description: "Your CreatorHub account details." },
    guide: { title: "Portfolio guide", description: "A practical checklist to prepare your work for review." },
    help: { title: "Help center", description: "Answers to common questions about your CreatorHub workspace." },
  },
};

function DashboardSidebar({ admin, active, user }) {
  const sections = admin
    ? [
      { id: "overview", label: "Overview", href: "/admin", icon: LayoutDashboard },
      { id: "requests", label: "Review requests", href: "/admin/requests", icon: ClipboardList },
      { id: "clients", label: "Clients", href: "/admin/clients", icon: Users },
      { id: "analytics", label: "Analytics", href: "/admin/analytics", icon: ArrowUpRight },
      { id: "workspace", label: "Workspace guide", href: "/admin/workspace", icon: CircleHelp },
    ]
    : [
      { id: "overview", label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { id: "requests", label: "My requests", href: "/dashboard/requests", icon: ClipboardList },
      { id: "profile", label: "My profile", href: "/dashboard/profile", icon: UserRound },
      { id: "guide", label: "Portfolio guide", href: "/dashboard/guide", icon: ClipboardList },
      { id: "help", label: "Help center", href: "/dashboard/help", icon: CircleHelp },
    ];
  return <aside className="portal-sidebar">
    <PortalBrand />
    <span className="portal-sidebar-label">WORKSPACE</span>
    <nav aria-label={`${admin ? "Administrator" : "Creator"} dashboard`}>
      {sections.map(({ id, label, href, icon: Icon }) => <a
        key={id}
        className="portal-sidebar-link"
        href={href}
        aria-current={active === id ? "page" : undefined}
      ><Icon size={16} /><span>{label}</span></a>)}
    </nav>
    <div className="portal-sidebar-account">
      <span className="portal-client-avatar">{(user?.name || (admin ? "A" : "C")).slice(0, 1).toUpperCase()}</span>
      <span><strong>{user?.name || (admin ? "Administrator" : "Creator")}</strong><small>{admin ? "Administrator" : user?.email}</small></span>
    </div>
  </aside>;
}

function DashboardLayout({ admin, active, user, children }) {
  const section = dashboardSections[admin ? "admin" : "client"][active];
  function signOut() {
    clearPortfolioSession();
    go(admin ? "/admin/login" : "/login");
  }
  return <PortalFrame admin={admin} workspace>
    <div className="portal-dashboard-layout">
      <DashboardSidebar admin={admin} active={active} user={user} />
      <section className="portal-dashboard-main">
        <header className="portal-dashboard-heading">
          <div><span className="eyebrow-small">{admin ? "ADMINISTRATOR WORKSPACE" : "CREATOR WORKSPACE"}</span><h1>{section.title}</h1><p>{section.description}</p></div>
          <button className="button button-light" onClick={signOut}><LogOut size={14} /> Sign out</button>
        </header>
        {children}
      </section>
    </div>
  </PortalFrame>;
}

function RequestCard({ item, admin = false, busyId = "", onUpdate }) {
  return <article className="portal-request-card">
    <div className="portal-request-copy">
      <div><strong>{admin ? item.clientName : "Portfolio review"}</strong><StatusBadge status={item.status} /></div>
      {admin && <a href={`mailto:${item.clientEmail}`}>{item.clientEmail}</a>}
      <p>{item.goal}</p>
      {item.portfolioUrl && <a href={item.portfolioUrl} target="_blank" rel="noreferrer">{item.portfolioUrl} <ArrowUpRight size={12} /></a>}
      <small>Submitted {new Date(item.createdAt).toLocaleDateString()}</small>
    </div>
    {admin && onUpdate && <div className="portal-request-actions">
      {item.status === "requested" && <><button disabled={busyId === item.id} onClick={() => onUpdate(item.id, "confirmed")}><Check size={13} /> Confirm</button><button className="is-muted" disabled={busyId === item.id} onClick={() => onUpdate(item.id, "declined")}>Decline</button></>}
      {item.status === "confirmed" && <button disabled={busyId === item.id} onClick={() => onUpdate(item.id, "completed")}><Check size={13} /> Complete</button>}
    </div>}
  </article>;
}

function ClientRequestList({ requests, limit }) {
  const visibleRequests = limit ? requests.slice(0, limit) : requests;
  return visibleRequests.length
    ? <div className="portal-request-list">{visibleRequests.map((item) => <RequestCard item={item} key={item.id} />)}</div>
    : <div className="portal-empty"><LayoutDashboard size={22} /><h3>Your next step starts here</h3><p>Request a portfolio review to get started. Your requests and their status will appear here.</p><a className="button button-dark" href="/services/portfolio-review">Request a portfolio review <ArrowRight size={13} /></a></div>;
}

function ClientRequestStats({ requests }) {
  return <section className="dashboard-stats portal-stats">
    <article><span>Requests shown</span><strong>{requests.length}</strong><small>Saved in your account</small></article>
    <article><span>Awaiting response</span><strong>{requests.filter((item) => item.status === "requested").length}</strong><small>Requests still being reviewed</small></article>
    <article><span>Completed</span><strong>{requests.filter((item) => item.status === "completed").length}</strong><small>Feedback marked complete</small></article>
  </section>;
}

function ClientJourneyPanel({ requests }) {
  const activeRequest = requests.find((item) => item.status === "requested" || item.status === "confirmed");
  return <aside className="portal-client-guidance">
    <section className="dashboard-panel portal-list-panel portal-journey-panel">
      <span className="eyebrow-small">WHAT HAPPENS NEXT</span>
      <h2>Your review journey</h2>
      <p className="portal-journey-summary">{activeRequest ? `Your latest request is ${activeRequest.status}. Check back here for updates.` : requests.length ? "Your latest request is complete. You can submit another portfolio for review." : "Submit your first request to start a portfolio review."}</p>
      <ol className="portal-journey-steps">
        <li><span>01</span><div><strong>Send your request</strong><small>Share your goals and portfolio link.</small></div></li>
        <li><span>02</span><div><strong>Review in progress</strong><small>The administrator checks your submission.</small></div></li>
        <li><span>03</span><div><strong>Get your next steps</strong><small>Follow status updates from this dashboard.</small></div></li>
      </ol>
      <a className="button button-light portal-journey-action" href="/services/portfolio-review">{requests.length ? "Request another review" : "Request a review"} <ArrowRight size={13} /></a>
    </section>
    <section className="dashboard-panel portal-list-panel portal-help-panel">
      <span className="eyebrow-small">A QUICK TIP</span>
      <h2>Make your request specific</h2>
      <p>Tell us which case study, audience, or career goal you want feedback on to get the most useful review.</p>
    </section>
  </aside>;
}

export function ClientDashboard({ section = "overview" }) {
  const load = useCallback(() => portfolioApi.clientDashboard(), []);
  const { loading, error, data } = usePortalData("client", load);
  if (loading || error || !data) return <PortalFrame><LoadingPanel error={error} role="client" /></PortalFrame>;
  const activeSection = dashboardSections.client[section] ? section : "overview";
  const requests = data.reviewRequests;
  let content;
  if (activeSection === "requests") {
    content = <>
      <ClientRequestStats requests={requests} />
      <div className="portal-client-content-grid">
        <section className="dashboard-panel portal-list-panel"><div className="section-heading"><div><span className="eyebrow-small">YOUR ACTIVITY</span><h2>Portfolio review requests</h2></div><a className="button button-purple" href="/services/portfolio-review">Request a review <ArrowRight size={13} /></a></div><ClientRequestList requests={requests} /></section>
        <ClientJourneyPanel requests={requests} />
      </div>
    </>;
  } else if (activeSection === "profile") {
    content = <>
      <section className="dashboard-panel portal-list-panel portal-profile-panel">
    <div className="portal-profile-heading"><span className="portal-profile-avatar">{data.user.name.slice(0, 1).toUpperCase()}</span><div><h2>{data.user.name}</h2><p>@{data.user.handle || "creator"}</p></div></div>
    <dl className="portal-profile-details"><div><dt>Email address</dt><dd>{data.user.email}</dd></div><div><dt>Creator handle</dt><dd>@{data.user.handle || "Not set"}</dd></div><div><dt>Member since</dt><dd>{new Date(data.user.createdAt).toLocaleDateString()}</dd></div></dl>
    <p className="portal-demo-note"><ShieldCheck size={14} /> Profile details come from the backend API and are read-only here.</p>
      </section>
      <section className="portal-profile-support-grid">
    <article className="dashboard-panel portal-list-panel"><span className="eyebrow-small">ACCOUNT ACTIVITY</span><strong>{requests.length} portfolio {requests.length === 1 ? "request" : "requests"}</strong><p>Review status and submission details are available on your My requests page.</p><a href="/dashboard/requests">View my requests <ArrowRight size={13} /></a></article>
    <article className="dashboard-panel portal-list-panel"><span className="eyebrow-small">BACKEND ACCOUNT</span><strong>Your account syncs through the API</strong><p>Account and review data lives on the backend. Sign in again to access it from another device.</p></article>
      </section>
    </>;
  } else if (activeSection === "guide") {
    content = <>
      <section className="portal-guide-grid">
        <article className="dashboard-panel portal-list-panel portal-guide-card"><span className="eyebrow-small">01 · SET YOUR GOAL</span><h2>Know what feedback you need</h2><p>Choose one or two outcomes you want from the review, such as a clearer case study or stronger project storytelling.</p></article>
        <article className="dashboard-panel portal-list-panel portal-guide-card"><span className="eyebrow-small">02 · CHECK YOUR PORTFOLIO</span><h2>Share a working link</h2><p>Open your portfolio link in a private browser window first and make sure the work you want reviewed is easy to find.</p></article>
        <article className="dashboard-panel portal-list-panel portal-guide-card"><span className="eyebrow-small">03 · SEND YOUR REQUEST</span><h2>Add helpful context</h2><p>Include your portfolio URL and explain your goals so the reviewer knows where to focus.</p><a href="/services/portfolio-review">Start a review request <ArrowRight size={13} /></a></article>
      </section>
      <section className="dashboard-panel portal-list-panel portal-guide-next"><span className="eyebrow-small">READY WHEN YOU ARE</span><h2>Turn your checklist into a review</h2><p>Your request status and updates will be available on the My requests page.</p><div><a className="button button-purple" href="/services/portfolio-review">Request a review <ArrowRight size={13} /></a><a href="/dashboard/requests">View my requests</a></div></section>
    </>;
  } else if (activeSection === "help") {
    content = <section className="dashboard-panel portal-list-panel portal-faq-panel">
      <span className="eyebrow-small">COMMON QUESTIONS</span>
      <h2>Using your creator workspace</h2>
      <details><summary>How do I submit a portfolio for review?</summary><p>Open the portfolio review service, add your portfolio URL and goals, then submit. Your new request will appear under My requests.</p></details>
      <details><summary>Where can I see the latest request status?</summary><p>Visit My requests in the sidebar. Each request shows its current status and submission details.</p></details>
      <details><summary>Are the sample requests real?</summary><p>The Next.js dashboard shows real records returned by the backend API. Only the Vite dashboard can show display-only sample examples.</p></details>
      <details><summary>Can I access my account on another device?</summary><p>Yes. Account and request data is stored by the backend API. Sign in again on another device; the API token is kept in this browser.</p></details>
      <div className="portal-help-action"><a className="button button-purple" href="/services/portfolio-review">Request a portfolio review <ArrowRight size={13} /></a><a href="/free-resources">Browse free resources <ArrowRight size={13} /></a></div>
    </section>;
  } else {
    content = <>
      <ClientRequestStats requests={requests} />
      <div className="portal-client-content-grid">
        <section className="dashboard-panel portal-list-panel">
          <div className="section-heading"><div><span className="eyebrow-small">YOUR ACTIVITY</span><h2>Recent portfolio requests</h2></div><a href="/dashboard/requests">View all <ArrowRight size={13} /></a></div>
          <ClientRequestList requests={requests} limit={3} />
        </section>
        <ClientJourneyPanel requests={requests} />
      </div>
    </>;
  }
  return <DashboardLayout admin={false} active={activeSection} user={data.user}>{content}</DashboardLayout>;
}

export function AdminDashboard({ section = "overview" }) {
  const load = useCallback(() => portfolioApi.adminDashboard(), []);
  const [refresh, setRefresh] = useState(0);
  const { loading, error, data } = usePortalData("admin", load, refresh);
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState("");

  async function updateStatus(id, status) {
    setActionError("");
    setBusyId(id);
    try {
      await portfolioApi.updateReviewRequest(id, status);
      setRefresh((value) => value + 1);
    } catch (requestError) {
      setActionError(requestError instanceof Error ? requestError.message : "Could not update this request.");
    } finally {
      setBusyId("");
    }
  }

  if (loading || error || !data) return <PortalFrame admin><LoadingPanel error={error} role="admin" /></PortalFrame>;
  const activeSection = dashboardSections.admin[section] ? section : "overview";
  const user = getPortfolioSession()?.user;
  const analyticsStatuses = ["requested", "confirmed", "completed", "declined"].map((status) => ({
    status,
    count: data.reviewRequests.filter((item) => item.status === status).length,
  }));
  let content;
  if (activeSection === "analytics") {
    content = <>
      <section className="dashboard-stats portal-stats">
        <article><span>Creators</span><strong>{data.stats.clients}</strong><small>Registered accounts</small></article>
        <article><span>Review requests</span><strong>{data.stats.totalRequests}</strong><small>Saved client submissions</small></article>
        <article><span>Awaiting review</span><strong>{data.stats.requested}</strong><small>Requests with requested status</small></article>
      </section>
      <section className="dashboard-panel portal-list-panel portal-analytics-panel">
        <div className="section-heading"><div><span className="eyebrow-small">REQUEST BREAKDOWN</span><h2>Review status</h2></div><a href="/admin/requests">Open request queue <ArrowRight size={13} /></a></div>
        {data.reviewRequests.length ? <div className="portal-analytics-list">{analyticsStatuses.map(({ status, count }) => {
          const percent = data.reviewRequests.length ? Math.round((count / data.reviewRequests.length) * 100) : 0;
          return <div className="portal-analytics-row" key={status}>
            <div><span>{status}</span><strong>{count}</strong></div>
            <div className="portal-analytics-meter" role="progressbar" aria-label={`${status} requests`} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${percent}%` }} /></div>
            <small>{percent}% of requests</small>
          </div>;
        })}</div> : <div className="portal-empty"><ClipboardList size={22} /><h3>No activity to analyze yet</h3><p>Request totals and status breakdowns will appear after clients submit portfolio reviews.</p><a className="button button-light" href="/admin/requests">Open request queue <ArrowRight size={13} /></a></div>}
      </section>
      {data.reviewRequests.length > 0 && <section className="dashboard-panel portal-list-panel">
        <div className="section-heading"><div><span className="eyebrow-small">RECENT ACTIVITY</span><h2>Latest submissions</h2></div><a href="/admin/requests">Manage requests <ArrowRight size={13} /></a></div>
        <div className="portal-request-list">{data.reviewRequests.slice(0, 3).map((item) => <RequestCard key={item.id} item={item} admin />)}</div>
      </section>}
    </>;
  } else if (activeSection === "workspace") {
    content = <>
      <section className="portal-guide-grid">
        <article className="dashboard-panel portal-list-panel portal-guide-card"><span className="eyebrow-small">01 · REVIEW QUEUE</span><h2>Keep requests moving</h2><p>Confirm new submissions, follow up on active reviews, and mark finished reviews complete.</p><a href="/admin/requests">Go to review requests <ArrowRight size={13} /></a></article>
        <article className="dashboard-panel portal-list-panel portal-guide-card"><span className="eyebrow-small">02 · CLIENT DIRECTORY</span><h2>Find creator accounts</h2><p>Browse registered creator profiles and their contact details from this browser.</p><a href="/admin/clients">Browse clients <ArrowRight size={13} /></a></article>
        <article className="dashboard-panel portal-list-panel portal-guide-card"><span className="eyebrow-small">03 · WORKSPACE INSIGHTS</span><h2>Track activity</h2><p>See request totals and status distribution for real submissions.</p><a href="/admin/analytics">View analytics <ArrowRight size={13} /></a></article>
      </section>
      <section className="dashboard-panel portal-list-panel portal-workspace-note"><span className="eyebrow-small">BACKEND API</span><h2>Workspace data is server-managed</h2><p>Creator accounts and review requests are read from the backend API. This browser stores only the signed-in API token.</p></section>
    </>;
  } else if (activeSection === "requests") {
    content = <section className="dashboard-panel portal-list-panel">
      <div className="section-heading"><div><span className="eyebrow-small">CLIENT WORKFLOW</span><h2>Portfolio review requests</h2></div><span className="resource-count">{data.reviewRequests.length} total</span></div>
      {actionError && <p className="portal-message portal-message--error" role="alert">{actionError}</p>}
      {data.reviewRequests.length ? <div className="portal-request-list">{data.reviewRequests.map((item) => <RequestCard key={item.id} item={item} admin busyId={busyId} onUpdate={updateStatus} />)}</div> : <div className="portal-empty"><LayoutDashboard size={22} /><h3>No client requests yet</h3><p>New portfolio review requests will appear here.</p></div>}
    </section>;
  } else if (activeSection === "clients") {
    content = <section className="dashboard-panel portal-list-panel">
      <div className="section-heading"><div><span className="eyebrow-small">CLIENT DIRECTORY</span><h2>Registered creators</h2></div><span className="resource-count">{data.clients.length} total</span></div>
      {data.clients.length ? <div className="portal-client-list">{data.clients.map((client) => <article key={client.id}><span className="portal-client-avatar">{client.name.slice(0, 1).toUpperCase()}</span><span><strong>{client.name}</strong><small>@{client.handle || "creator"} · {client.email}</small></span><small>Joined {new Date(client.createdAt).toLocaleDateString()}</small></article>)}</div> : <div className="portal-empty"><Users size={22} /><h3>No creators registered yet</h3><p>New creator accounts will appear in this directory.</p></div>}
    </section>;
  } else {
    content = <>
      <section className="dashboard-stats portal-stats">
        <article><span>Creator accounts</span><strong>{data.stats.clients}</strong><small>Registered client accounts</small></article>
        <article><span>All review requests</span><strong>{data.stats.totalRequests}</strong><small>Across every client</small></article>
        <article><span>Need attention</span><strong>{data.stats.requested}</strong><small>Awaiting a status update</small></article>
      </section>
      <section className="dashboard-panel portal-list-panel">
        <div className="section-heading"><div><span className="eyebrow-small">CLIENT WORKFLOW</span><h2>Recent review requests</h2></div><a href="/admin/requests">View all <ArrowRight size={13} /></a></div>
        {data.reviewRequests.length ? <div className="portal-request-list">{data.reviewRequests.slice(0, 4).map((item) => <RequestCard key={item.id} item={item} admin />)}</div> : <div className="portal-empty"><LayoutDashboard size={22} /><h3>No client requests yet</h3><p>New portfolio review requests will appear here.</p></div>}
      </section>
      <section className="dashboard-panel portal-list-panel"><div className="section-heading"><div><span className="eyebrow-small">CLIENT ACCOUNTS</span><h2>Recently registered creators</h2></div><a href="/admin/clients">View clients <ArrowRight size={13} /></a></div><div className="portal-client-list">{data.clients.slice(0, 4).map((client) => <article key={client.id}><span className="portal-client-avatar">{client.name.slice(0, 1).toUpperCase()}</span><span><strong>{client.name}</strong><small>@{client.handle || "creator"} · {client.email}</small></span><small>Joined {new Date(client.createdAt).toLocaleDateString()}</small></article>)}</div></section>
    </>;
  }
  return <DashboardLayout admin active={activeSection} user={user}>{content}</DashboardLayout>;
}

export function PortfolioReviewPage() {
  const session = getPortfolioSession();
  const [values, setValues] = useState({ goal: "", portfolioUrl: "" });
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);
    try {
      await portfolioApi.createReviewRequest(values);
      setSubmitted(true);
      setValues({ goal: "", portfolioUrl: "" });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not submit your review request.");
    } finally {
      setSubmitting(false);
    }
  }
  const client = session?.user?.role === "client";
  return <><header className="site-header"><div className="header-inner"><PortalBrand /><nav className="main-nav"><a href="/">Store</a><a href="/free-resources">Free resources</a><a href="/newsletters">Newsletter archive</a></nav><div className="header-actions"><a className="button button-light" href={client ? "/dashboard" : "/login"}>{client ? "My dashboard" : "Sign in"}</a></div></div></header>
    <main className="detail-shell"><a className="back-link" href="/creator/maya-chen"><ArrowLeft size={14} /> Maya’s profile</a><section className="service-hero"><span className="pill pill-purple">1:1 CREATOR SESSION</span><h1>Make your portfolio work harder.</h1><p>Get thoughtful, specific feedback on your portfolio from an independent designer and educator.</p><div className="service-price"><strong>$120</strong><span> · 45-minute video review</span></div></section>
      <section className="service-content"><div className="service-benefits"><h2>What we’ll work on</h2><ul className="benefit-list"><li><Check size={15} /> A clear story and stronger first impression</li><li><Check size={15} /> Case studies that explain your process</li><li><Check size={15} /> Practical next steps tailored to your goals</li></ul><div className="service-note"><ShieldCheck size={16} /><p><strong>Personal feedback, not a template.</strong><br />Requests are linked to your private account and reviewed by the service administrator.</p></div></div>
        <form className="service-form" onSubmit={submit}><h2>Request a session</h2><p>Submit a request for review. No appointment is booked or charged by this starter.</p>
          {!client ? <div className="portal-gate"><ShieldCheck size={18} /><div><strong>Sign in with a creator account to request a review.</strong><a href="/login">Creator sign in <ArrowRight size={12} /></a></div></div> : <>
            <label htmlFor="review-url">Portfolio URL (optional)</label><input id="review-url" name="portfolioUrl" type="url" autoComplete="url" value={values.portfolioUrl} onChange={(event) => setValues((current) => ({ ...current, portfolioUrl: event.target.value }))} placeholder="https://your-portfolio.example" />
            <label htmlFor="review-goal">What would you like feedback on?</label><textarea id="review-goal" name="goal" rows="4" minLength={10} maxLength={2000} value={values.goal} onChange={(event) => setValues((current) => ({ ...current, goal: event.target.value }))} placeholder="Share a little about your portfolio and goals." required />
            {message && <p className="portal-message portal-message--error" role="alert">{message}</p>}
            <button className="button button-purple" type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit review request"} <ArrowRight size={14} /></button>
            {submitted && <p className="inline-notice" role="status">Your request is submitted. Track its status in your <a href="/dashboard">client dashboard</a>.</p>}
          </>}
        </form>
      </section><footer className="site-footer"><a href="/">CreatorHub home</a><a href="/docs/buyer-guide.pdf">Buyer guide</a></footer>
    </main>
  </>;
}
