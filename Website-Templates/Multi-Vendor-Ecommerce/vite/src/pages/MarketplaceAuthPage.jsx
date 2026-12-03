import { useState } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Heart, ShieldCheck, ShoppingBag, Store, UserRound } from 'lucide-react'
import { marketplaceApi, saveMarketplaceSession } from '../services/marketplaceApi'

export default function MarketplaceAuthPage({ signup, navigate, onAuthenticated }) {
  const redirect = new URLSearchParams(window.location.search).get('redirect')
  const adminLogin = redirect?.startsWith('/admin')
  const [accountType, setAccountType] = useState(() => new URLSearchParams(window.location.search).get('accountType') === 'vendor' ? 'vendor' : 'client')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [application, setApplication] = useState({ shopName: '', category: '', location: '', story: '', website: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const session = signup
        ? await marketplaceApi.signup({ name, email, password, role: accountType, ...(accountType === 'vendor' ? { application } : {}) })
        : await marketplaceApi.login({ email, password, ...(adminLogin ? { expectedRole: 'admin' } : {}) })
      saveMarketplaceSession(session)
      onAuthenticated(session)
    } catch (requestError) {
      setError(requestError.message || 'Could not sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const fillDemoAccount = (role) => {
    setEmail(role === 'admin' ? 'admin@markethub.local' : 'seller@markethub.local')
    setPassword('demo1234')
    setError('')
  }

  return <main className="shell auth-page">
    <section className="auth-aside">
      <span className="section-kicker">GOOD SHOPS START HERE</span>
      <h1>{signup ? 'A marketplace for the things you make.' : 'Good to see you again.'}</h1>
      <p>{signup ? 'Join a community of thoughtful shoppers and independent sellers.' : 'Your favorite shops and finds are right where you left them.'}</p>
      <div className="auth-perks">
        <span><BadgeCheck size={18} /> Shop from people who care</span>
        <span><ShieldCheck size={18} /> Your account stays protected</span>
        <span><Heart size={18} /> Keep your favorites close</span>
      </div>
      <div className="auth-decoration"><ShoppingBag size={74} /></div>
    </section>
    <section className="auth-card">
      <button type="button" className="auth-back" onClick={() => navigate('/')}><ArrowLeft size={15} /> Back to marketplace</button>
      <div className="brand"><span className="brand-icon"><ShoppingBag size={19} strokeWidth={2.7} /></span><span>Market<span>Hub</span></span></div>
      <h2>{signup ? 'Create your account' : adminLogin ? 'Admin sign in' : 'Welcome back'}</h2>
      <p>{signup ? 'A few details and you’re all set.' : adminLogin ? 'Use the local preview administrator account to open the admin dashboard.' : 'Sign in to pick up where you left off.'}</p>
      {signup && <div className="account-type-pick">
        <button className={accountType === 'client' ? 'selected' : ''} onClick={() => setAccountType('client')} type="button"><UserRound size={16} /> I’m here to shop</button>
        <button className={accountType === 'vendor' ? 'selected' : ''} onClick={() => setAccountType('vendor')} type="button"><Store size={16} /> I’m a seller</button>
      </div>}
      <form onSubmit={handleSubmit}>
        {signup && <label className="form-label">Your name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required minLength={2} maxLength={120} placeholder="Full name" /></label>}
        {signup && accountType === 'vendor' && <fieldset className="market-vendor-application-form">
          <legend>Tell us about your shop</legend>
          <label className="form-label">Shop name<input value={application.shopName} onChange={(event) => setApplication((current) => ({ ...current, shopName: event.target.value }))} required minLength={2} maxLength={120} placeholder="Your shop name" /></label>
          <label className="form-label">Shop category<select value={application.category} onChange={(event) => setApplication((current) => ({ ...current, category: event.target.value }))} required>
            <option value="">Choose a category</option><option>Accessories</option><option>Arts &amp; crafts</option><option>Beauty &amp; skincare</option><option>Electronics</option><option>Fashion</option><option>Food &amp; pantry</option><option>Home &amp; living</option><option>Other</option>
          </select></label>
          <label className="form-label">Shop location<input value={application.location} onChange={(event) => setApplication((current) => ({ ...current, location: event.target.value }))} required minLength={2} maxLength={120} placeholder="City, country" /></label>
          <label className="form-label">Tell us about your shop<textarea value={application.story} onChange={(event) => setApplication((current) => ({ ...current, story: event.target.value }))} required minLength={20} maxLength={1200} rows={4} placeholder="What do you make or sell, and what makes it special?" /></label>
          <label className="form-label">Website (optional)<input type="url" value={application.website} onChange={(event) => setApplication((current) => ({ ...current, website: event.target.value }))} maxLength={300} placeholder="https://yourshop.example" /></label>
        </fieldset>}
        <label className="form-label">Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label className="form-label">Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} minLength={8} maxLength={128} required placeholder="At least 8 characters" /></label>
        {error && <p className="market-form-error" role="alert">{error}</p>}
        <button type="submit" className="button button-orange auth-submit" disabled={submitting}>{submitting ? 'Please wait…' : signup ? accountType === 'vendor' ? 'Apply as a seller' : 'Create account' : adminLogin ? 'Sign in to admin' : 'Sign in'} <ArrowRight size={16} /></button>
      </form>
      {!signup && <div className="market-auth-demo-accounts">
        <span>Use a local preview account</span>
        <div>
          <button type="button" onClick={() => fillDemoAccount('admin')}>Demo admin</button>
          {!adminLogin && <button type="button" onClick={() => fillDemoAccount('vendor')}>Demo seller</button>}
        </div>
      </div>}
      {signup && accountType === 'vendor' && <p className="market-auth-note" role="status">Seller accounts are reviewed by an administrator before products can be listed.</p>}
      <div className="auth-switch">{signup ? 'Already have an account?' : 'New to MarketHub?'} <button type="button" onClick={() => navigate(signup ? '/login' : '/signup')}>{signup ? 'Sign in' : 'Create an account'}</button></div>
      <p className="auth-demo-note"><ShieldCheck size={14} /> Preview accounts are stored in this browser only. Don’t use real credentials.</p>
    </section>
  </main>
}
