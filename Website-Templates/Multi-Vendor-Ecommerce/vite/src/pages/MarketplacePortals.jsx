import { useEffect, useId, useRef, useState } from 'react'
import { ArrowLeft, BarChart3, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, ClipboardList, Eye, LayoutDashboard, LineChart, LogOut, Package, Search, ShoppingBag, ShoppingCart, Store, Users, X } from 'lucide-react'
import { clearMarketplaceSession, marketplaceApi } from '../services/marketplaceApi'

const PORTAL_PAGE_SIZE = 5

function pageItems(items, page) {
  const start = (page - 1) * PORTAL_PAGE_SIZE
  return items.slice(start, start + PORTAL_PAGE_SIZE)
}

function Pagination({ total, page, onChange }) {
  const pageCount = Math.ceil(total / PORTAL_PAGE_SIZE)
  if (pageCount < 2) return null
  return <nav className="market-pagination" aria-label="List pages">
    <span>Showing {(page - 1) * PORTAL_PAGE_SIZE + 1}–{Math.min(page * PORTAL_PAGE_SIZE, total)} of {total}</span>
    <div>
      <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}><ChevronLeft size={16} /> Previous</button>
      <span aria-live="polite">Page {page} of {pageCount}</span>
      <button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => onChange(page + 1)}>Next <ChevronRight size={16} /></button>
    </div>
  </nav>
}

export function PortalSelect({ label, value, options, onChange, disabled = false, className = '' }) {
  const [open, setOpen] = useState(false)
  const listboxId = useId()
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  useEffect(() => {
    if (open) optionRefs.current[0]?.focus()
  }, [open])
  useEffect(() => {
    if (!open) return undefined
    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [open])
  return <div ref={containerRef} className={`market-portal-select ${open ? 'is-open' : ''} ${className}`} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <button ref={triggerRef} type="button" className="market-portal-select-trigger" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={listboxId} disabled={disabled} onClick={() => setOpen((current) => !current)} onKeyDown={(event) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowDown' && !open) {
        event.preventDefault()
        setOpen(true)
      }
    }}>
      <span>{options.find((option) => option.value === value)?.label || value}</span><ChevronDown size={15} />
    </button>
    {open && <div id={listboxId} className="market-portal-select-menu" role="listbox" aria-label={label} onKeyDown={(event) => {
      const currentIndex = optionRefs.current.indexOf(document.activeElement)
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        const offset = event.key === 'ArrowDown' ? 1 : -1
        optionRefs.current[(currentIndex + offset + options.length) % options.length]?.focus()
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        optionRefs.current[event.key === 'Home' ? 0 : options.length - 1]?.focus()
      }
    }}>
      {options.map((option, index) => <button ref={(element) => { optionRefs.current[index] = element }} key={option.value} type="button" role="option" aria-selected={value === option.value} className={value === option.value ? 'selected' : ''} onClick={() => { onChange(option.value); setOpen(false); triggerRef.current?.focus() }}>{option.label}</button>)}
    </div>}
  </div>
}

function PortalFrame({ title, description, user, navigate, onLogout, children }) {
  return <main className="shell market-portal">
    <header className="market-portal-header">
      <div><span className="section-kicker">MARKETHUB PORTAL</span><h1>{title}</h1><p>{description}</p></div>
      <div className="market-portal-account"><span>{user?.name}<small>{user?.email}</small></span><button type="button" onClick={onLogout}><LogOut size={15} /> Sign out</button></div>
    </header>
    <button className="market-portal-back" type="button" onClick={() => navigate('/')}><ArrowLeft size={15} /> Back to marketplace</button>
    {children}
  </main>
}

function PortalMessage({ loading, error }) {
  if (loading) return <p className="market-portal-message" role="status">Loading your secure dashboard…</p>
  if (error) return <p className="market-portal-error" role="alert"><CircleAlert size={17} /> {error}</p>
  return null
}

function usePortalData(session, navigate, route, load) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const loadRef = useRef(load)
  const navigateRef = useRef(navigate)
  useEffect(() => {
    loadRef.current = load
    navigateRef.current = navigate
  }, [load, navigate])
  useEffect(() => {
    let active = true
    const expectedRole = route.startsWith('/admin') ? 'admin' : route.startsWith('/vendor/') ? 'vendor' : 'client'
    if (!session?.token || session.user?.role !== expectedRole) {
      navigateRef.current(`/login?redirect=${encodeURIComponent(route)}`)
      return () => { active = false }
    }
    loadRef.current().then((result) => {
      if (active) setData(result)
    }).catch((requestError) => {
      if (active) {
        setError(requestError.message || 'Could not load this dashboard.')
        if (requestError.status === 401) {
          clearMarketplaceSession()
          navigateRef.current(`/login?redirect=${encodeURIComponent(route)}`)
        }
      }
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [route, session?.token, session?.user?.role])
  return { data, setData, loading, error, setError }
}

export function ClientDashboard({ session, navigate, onLogout }) {
  const load = () => marketplaceApi.clientDashboard()
  const { data, loading, error } = usePortalData(session, navigate, '/dashboard', load)
  const [page, setPage] = useState(1)
  const orders = data?.orders || []
  return <PortalFrame title="Your orders" description="Review payment and delivery updates." user={data?.user || session?.user} navigate={navigate} onLogout={onLogout}>
    <PortalMessage loading={loading} error={error} />
    {!loading && !error && <section className="market-portal-card">
      <div className="market-portal-card-heading"><h2>Order history</h2><span>{data?.orders?.length || 0} orders</span></div>
      {orders.length ? <><div className="market-order-list">{pageItems(orders, page).map((order) => <article className="market-order-row" key={order.id}>
        <div><strong>{order.orderNumber}</strong><small>{new Date(order.createdAt).toLocaleDateString()} · {order.items.length} items</small></div>
        <span className="market-status">{order.status}</span><b>${Number(order.total).toFixed(2)}</b>
        <small>{order.paymentStatus}</small>
      </article>)}</div><Pagination total={orders.length} page={page} onChange={setPage} /></> : <p className="market-empty-state">Your order history will appear here after you place an order.</p>}
      <button className="button button-orange" type="button" onClick={() => navigate('/search')}>Keep shopping</button>
    </section>}
  </PortalFrame>
}

export function VendorDashboard({ session, navigate, onLogout, route = '/vendor/dashboard' }) {
  const load = () => marketplaceApi.vendorDashboard()
  const { data, setData, loading, error, setError } = usePortalData(session, navigate, route, load)
  const [form, setForm] = useState({ name: '', category: '', description: '', price: '', stock: '1', image: '' })
  const [saving, setSaving] = useState(false)
  const [productQuery, setProductQuery] = useState('')
  const [orderStatus, setOrderStatus] = useState('All')
  const [pages, setPages] = useState({})
  const page = pages[route] || 1
  const setPage = (nextPage) => setPages((current) => ({ ...current, [route]: nextPage }))

  const submitProduct = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const result = await marketplaceApi.createProduct({ ...form, price: Number(form.price), stock: Number(form.stock) })
      setData((current) => current ? { ...current, products: [result.product, ...current.products] } : current)
      setForm({ name: '', category: '', description: '', price: '', stock: '1', image: '' })
    } catch (requestError) {
      setError(requestError.message || 'Could not list this product.')
    } finally {
      setSaving(false)
    }
  }

  const products = data?.products || []
  const orders = data?.orders || []
  const vendorId = data?.user?.id
  const itemsForOrder = (order) => order.items.filter((item) => item.vendorId === vendorId)
  const vendorValue = orders.reduce((sum, order) => sum + itemsForOrder(order).reduce((subtotal, item) => subtotal + Number(item.lineTotal || 0), 0), 0)
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const monthOrders = orders.filter((order) => order.createdAt?.startsWith(key))
    return {
      label: date.toLocaleString('en', { month: 'short' }),
      orders: monthOrders.length,
      value: monthOrders.reduce((sum, order) => sum + itemsForOrder(order).reduce((subtotal, item) => subtotal + Number(item.lineTotal || 0), 0), 0),
    }
  })
  const productPerformance = products.map((product) => {
    const sold = orders.flatMap(itemsForOrder).filter((item) => item.productId === product.id)
    return {
      ...product,
      unitsSold: sold.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
      orderValue: sold.reduce((sum, item) => sum + Number(item.lineTotal || 0), 0),
    }
  }).sort((left, right) => right.orderValue - left.orderValue)
  const customerPerformance = orders.reduce((customers, order) => {
    const name = order.customerName || 'Marketplace customer'
    const value = itemsForOrder(order).reduce((sum, item) => sum + Number(item.lineTotal || 0), 0)
    const current = customers.get(name) || { name, orders: 0, value: 0 }
    customers.set(name, { ...current, orders: current.orders + 1, value: current.value + value })
    return customers
  }, new Map()).values()
  const customers = [...customerPerformance].sort((left, right) => right.value - left.value)
  const filteredProducts = products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(productQuery.toLowerCase()))
  const filteredOrders = orders.filter((order) => orderStatus === 'All' || order.status === orderStatus)
  const pagedProducts = pageItems(filteredProducts, page)
  const pagedOrders = pageItems(filteredOrders, page)
  const pagedInventory = pageItems(products, page)
  const pagedProductPerformance = pageItems(productPerformance, page)
  const pagedCustomers = pageItems(customers, page)
  const navItems = [
    { path: '/vendor/dashboard', label: 'Overview', Icon: LayoutDashboard },
    { path: '/vendor/products', label: 'Products', Icon: Package },
    { path: '/vendor/inventory', label: 'Inventory', Icon: ClipboardList },
    { path: '/vendor/orders', label: 'Orders', Icon: ClipboardList },
    { path: '/vendor/analytics', label: 'Analytics', Icon: LineChart },
    { path: '/vendor/customers', label: 'Customers', Icon: Users },
  ]
  const titles = {
    '/vendor/dashboard': ['Seller overview', 'Track your shop performance and recent activity.'],
    '/vendor/products': ['Products', 'Manage your marketplace listings and inventory.'],
    '/vendor/inventory': ['Inventory', 'Keep an eye on available stock and low-stock products.'],
    '/vendor/orders': ['Orders', 'Review orders that include your products.'],
    '/vendor/analytics': ['Shop analytics', 'Understand order volume and product performance.'],
    '/vendor/customers': ['Customers', 'See who is shopping with your store.'],
  }
  const [title, description] = titles[route] || titles['/vendor/dashboard']
  const renderOrders = (items) => items.length
    ? <div className="market-order-list">{items.map((order) => <article className="market-order-row" key={order.id}>
      <div><strong>{order.orderNumber}</strong><small>{new Date(order.createdAt).toLocaleDateString()} · {itemsForOrder(order).map((item) => `${item.productName} × ${item.quantity}`).join(', ')}</small></div>
      <span className="market-status">{order.status}</span>
      <b>${itemsForOrder(order).reduce((sum, item) => sum + Number(item.lineTotal || 0), 0).toFixed(2)}</b>
    </article>)}</div>
    : <p className="market-empty-state">Buyer orders for your products will appear here.</p>

  return <main className="shell market-portal market-vendor-shell">
    <header className="market-vendor-site-header">
      <button className="market-vendor-brand" type="button" onClick={() => navigate('/')}><span className="market-vendor-brand-icon"><ShoppingBag size={18} /></span> Market<span>Hub</span></button>
      <span className="market-vendor-site-caption">Independent shop workspace</span>
      <div className="market-vendor-site-actions"><span className={`market-status market-vendor-status status-${data?.user?.vendorStatus || 'pending'}`}>{data?.user?.vendorStatus || 'Loading'}</span><button type="button" onClick={() => navigate('/')}>View marketplace</button></div>
    </header>
    <header className="market-portal-header">
      <div><span className="section-kicker">MARKETHUB SELLER STUDIO</span><h1>{title}</h1><p>{description}</p></div>
      <div className="market-portal-account"><span>{data?.user?.name || session?.user?.name}<small>{data?.user?.email || session?.user?.email}</small></span><button type="button" onClick={onLogout}><LogOut size={15} /> Sign out</button></div>
    </header>
    <div className="market-vendor-layout">
      <nav className="market-vendor-sidebar" aria-label="Seller pages">
        <button className="market-portal-back" type="button" onClick={() => navigate('/')}><ArrowLeft size={15} /> Back to marketplace</button>
        <span className="market-vendor-sidebar-label">YOUR SHOP</span>
        {navItems.map(({ path, label, Icon }) => <button key={path} type="button" className={`market-admin-nav-link ${route === path ? 'active' : ''}`} aria-current={route === path ? 'page' : undefined} onClick={() => navigate(path)}><Icon size={17} /> {label}</button>)}
      </nav>
      <section className="market-vendor-main">
        <PortalMessage loading={loading} error={error} />
        {!loading && !error && data && <>
          {data.user.vendorStatus !== 'approved' && <section className="market-review-banner"><Store size={20} /><div><strong>Seller application {data.user.vendorStatus}</strong><p>An administrator must approve your shop before you can publish products.</p></div></section>}
          {route === '/vendor/dashboard' && <div className="market-vendor-content">
            <p className="market-demo-data-notice">Sample dashboard data is loaded locally to preview your shop analytics. Sample orders are not real purchases and were not charged.</p>
            <section className="market-vendor-welcome-card">
              <div><span className="market-vendor-welcome-kicker">YOUR SHOP AT A GLANCE</span><h2>Welcome to your shop, {data.user.name}</h2><p>Keep your listings fresh, stay on top of orders, and see what customers love.</p>
                <div className="market-vendor-welcome-actions"><button className="button button-orange" type="button" onClick={() => navigate('/vendor/products')}>Manage products</button><button className="button button-outline" type="button" onClick={() => navigate('/vendor/orders')}>Review orders</button></div>
              </div>
              <div className="market-vendor-shop-mark"><ShoppingBag size={34} /><span>{data.user.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span></div>
            </section>
            <section className="market-metric-grid">
              {[
                ['Product listings', products.filter((product) => product.status === 'active').length, Package],
                ['Orders received', orders.length, ShoppingCart],
                ['Order value', `$${vendorValue.toFixed(2)}`, LineChart],
                ['Low-stock products', products.filter((product) => Number(product.stock) < 5).length, CircleAlert],
              ].map(([label, value, Icon]) => <article className="market-metric-card" key={label}><Icon size={18} /><span>{label}</span><strong>{value}</strong></article>)}
            </section>
            <div className="market-admin-chart-grid">
              <PortalChart title="Orders by month" values={months.map(({ label, orders: count }) => ({ label, value: count }))} formatValue={(value) => String(value)} />
              <PortalChart title="Order value by month" values={months.map(({ label, value }) => ({ label, value }))} formatValue={(value) => `$${value.toFixed(0)}`} />
            </div>
            <PortalPieChart title="Order status mix" segments={['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map((status) => ({ label: status, value: orders.filter((order) => order.status === status).length }))} />
            <section className="market-portal-card market-vendor-products-preview">
              <div className="market-portal-card-heading"><h2>Featured listings</h2><button className="market-portal-link" type="button" onClick={() => navigate('/vendor/products')}>View all products</button></div>
              <div className="market-vendor-product-grid">{productPerformance.slice(0, 4).map((product) => <article className="market-vendor-product-card" key={product.id}>
                <div className="market-vendor-product-image">{product.image ? <img src={product.image} alt="" /> : <Package size={28} />}</div>
                <div className="market-vendor-product-info"><span>{product.category}</span><strong>{product.name}</strong><div><b>${Number(product.price).toFixed(2)}</b><small>{product.stock} in stock</small></div></div>
              </article>)}</div>
            </section>
            <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Recent orders</h2><button className="market-portal-link" type="button" onClick={() => navigate('/vendor/orders')}>View all</button></div>{renderOrders(orders.slice(0, 5))}</section>
          </div>}
          {route === '/vendor/products' && <div className="market-vendor-content">
            <section className="market-portal-card">
              <div className="market-portal-card-heading"><h2>Your listings</h2><span>{filteredProducts.length} of {products.length} products</span></div>
              <label className="market-dashboard-search">Search listings<input value={productQuery} onChange={(event) => { setProductQuery(event.target.value); setPage(1) }} placeholder="Product name or category" /></label>
              {filteredProducts.length ? <><div className="market-portal-table-wrap"><table className="market-portal-table"><thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Price</th><th>Status</th></tr></thead><tbody>
                {pagedProducts.map((product) => <tr key={product.id}><td><span className="market-table-product">{product.image && <img src={product.image} alt="" />}<strong>{product.name}</strong></span></td><td>{product.category}</td><td>{product.stock}</td><td>${Number(product.price).toFixed(2)}</td><td><span className="market-status">{product.status}</span></td></tr>)}
              </tbody></table></div><Pagination total={filteredProducts.length} page={page} onChange={setPage} /></> : <p className="market-empty-state">No product listings yet.</p>}
            </section>
            {data.user.vendorStatus === 'approved' && <section className="market-portal-card"><h2>List a product</h2><form className="market-product-form" onSubmit={submitProduct}>
              <label>Product name<input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} required minLength={2} maxLength={120} /></label>
              <label>Category<input value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} required maxLength={80} /></label>
              <label>Description<textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} required minLength={10} maxLength={1200} rows={3} /></label>
              <div className="market-form-pair"><label>Price (USD)<input type="number" value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} required min="0.01" step="0.01" /></label><label>Stock<input type="number" value={form.stock} onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))} required min="0" max="100000" /></label></div>
              <label>Image URL (optional)<input type="url" value={form.image} onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))} placeholder="https://" /></label>
              <button className="button button-orange" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Publish listing'}</button>
            </form></section>}
          </div>}
          {route === '/vendor/inventory' && <div className="market-vendor-content">
            <section className="market-metric-grid">
              {[
                ['Units on hand', products.reduce((sum, product) => sum + Number(product.stock || 0), 0)],
                ['Low stock', products.filter((product) => Number(product.stock) > 0 && Number(product.stock) < 5).length],
                ['Out of stock', products.filter((product) => Number(product.stock) === 0).length],
                ['Active listings', products.filter((product) => product.status === 'active').length],
              ].map(([label, value]) => <article className="market-metric-card" key={label}><Package size={18} /><span>{label}</span><strong>{value}</strong></article>)}
            </section>
            <section className="market-portal-card market-vendor-content-wide"><div className="market-portal-card-heading"><h2>Stock levels</h2><button className="market-portal-link" type="button" onClick={() => navigate('/vendor/products')}>Manage products</button></div>
              {products.length ? <><div className="market-portal-table-wrap"><table className="market-portal-table"><thead><tr><th>Product</th><th>Available units</th><th>Stock status</th></tr></thead><tbody>{pagedInventory.map((product) => <tr key={product.id}><td>{product.name}</td><td>{product.stock}</td><td><span className={`market-status ${Number(product.stock) === 0 ? 'status-rejected' : Number(product.stock) < 5 ? 'status-pending' : 'status-approved'}`}>{Number(product.stock) === 0 ? 'Out of stock' : Number(product.stock) < 5 ? 'Low stock' : 'In stock'}</span></td></tr>)}</tbody></table></div><Pagination total={products.length} page={page} onChange={setPage} /></> : <p className="market-empty-state">Your inventory will appear here when you add products.</p>}
            </section>
            <PortalPieChart title="Inventory health" segments={[
              { label: 'In stock', value: products.filter((product) => Number(product.stock) >= 5).length },
              { label: 'Low stock', value: products.filter((product) => Number(product.stock) > 0 && Number(product.stock) < 5).length },
              { label: 'Out of stock', value: products.filter((product) => Number(product.stock) === 0).length },
            ]} />
          </div>}
          {route === '/vendor/orders' && <section className="market-portal-card">
            <div className="market-portal-card-heading"><h2>Orders containing your products</h2><span>{filteredOrders.length} of {orders.length} orders</span></div>
            <label className="market-dashboard-filter market-vendor-order-filter">Filter by status<PortalSelect label="Filter orders by status" value={orderStatus} options={['All', ...new Set(orders.map((order) => order.status))].map((status) => ({ value: status, label: status }))} onChange={(status) => { setOrderStatus(status); setPage(1) }} /></label>
            {renderOrders(pagedOrders)}
            <Pagination total={filteredOrders.length} page={page} onChange={setPage} />
          </section>}
          {route === '/vendor/analytics' && <div className="market-vendor-content">
            <p className="market-demo-data-notice">Charts include local sample orders as a visual preview; no sample order represents a real or paid transaction.</p>
            <div className="market-admin-chart-grid">
              <PortalChart title="Orders by month" values={months.map(({ label, orders: count }) => ({ label, value: count }))} formatValue={(value) => String(value)} />
              <PortalChart title="Order value by month" values={months.map(({ label, value }) => ({ label, value }))} formatValue={(value) => `$${value.toFixed(0)}`} />
            </div>
            <PortalPieChart title="Product sales mix" segments={productPerformance.map((product) => ({ label: product.name, value: product.unitsSold }))} />
            <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Product performance</h2><span>Based on recorded orders</span></div>
              {productPerformance.length ? <><div className="market-portal-table-wrap"><table className="market-portal-table"><thead><tr><th>Product</th><th>Units sold</th><th>Order value</th><th>Stock</th></tr></thead><tbody>{pagedProductPerformance.map((product) => <tr key={product.id}><td>{product.name}</td><td>{product.unitsSold}</td><td>${product.orderValue.toFixed(2)}</td><td>{product.stock}</td></tr>)}</tbody></table></div><Pagination total={productPerformance.length} page={page} onChange={setPage} /></> : <p className="market-empty-state">Add products to start tracking shop performance.</p>}
            </section>
          </div>}
          {route === '/vendor/customers' && <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Shop customers</h2><span>{customers.length} customers</span></div>
            {customers.length ? <><div className="market-portal-table-wrap"><table className="market-portal-table"><thead><tr><th>Customer</th><th>Orders</th><th>Order value</th></tr></thead><tbody>{pagedCustomers.map((customer) => <tr key={customer.name}><td>{customer.name}</td><td>{customer.orders}</td><td>${customer.value.toFixed(2)}</td></tr>)}</tbody></table></div><Pagination total={customers.length} page={page} onChange={setPage} /></> : <p className="market-empty-state">Customer activity will appear here after your first order.</p>}
          </section>}
        </>}
      </section>
    </div>
    <footer className="market-vendor-footer"><span>© 2026 MarketHub Seller Studio</span><span>Browser demo data is illustrative and no sample order was charged.</span><button type="button" onClick={() => navigate('/help')}>Seller help</button></footer>
  </main>
}

function PortalChart({ title, values, formatValue }) {
  const maximum = Math.max(1, ...values.map((entry) => entry.value))
  return <section className="market-portal-card market-admin-chart">
    <h2><BarChart3 size={18} /> {title}</h2>
    <div className="market-chart-bars" role="img" aria-label={title}>
      {values.map((entry) => <div className="market-chart-column" key={entry.label}>
        <strong>{formatValue(entry.value)}</strong>
        <span style={{ height: `${Math.max(4, (entry.value / maximum) * 100)}%` }} />
        <small>{entry.label}</small>
      </div>)}
    </div>
    {!values.some((entry) => entry.value > 0) && <p className="market-chart-empty">Order activity will appear here as your shop receives orders.</p>}
  </section>
}

function PortalPieChart({ title, segments }) {
  const colors = ['#367b59', '#76a984', '#f0a36d', '#5678a6', '#d97565', '#a28bc4', '#91a4aa']
  const activeSegments = segments.filter((segment) => segment.value > 0)
  const total = activeSegments.reduce((sum, segment) => sum + segment.value, 0)
  let current = 0
  const gradient = activeSegments.map((segment, index) => {
    const start = current
    current += (segment.value / total) * 100
    return `${colors[index % colors.length]} ${start}% ${current}%`
  }).join(', ')
  return <section className="market-portal-card market-pie-card">
    <div><h2><BarChart3 size={18} /> {title}</h2><div className="market-pie-legend">
      {segments.map((segment, index) => <span key={segment.label}><i style={{ background: colors[index % colors.length] }} />{segment.label}<b>{segment.value}</b></span>)}
    </div></div>
    <div className="market-pie-chart" role="img" aria-label={`${title}: ${activeSegments.map(({ label, value }) => `${label} ${value}`).join(', ') || 'No activity yet'}`} style={{ background: total ? `conic-gradient(${gradient})` : '#e9edf0' }}><span>{total}<small>Total</small></span></div>
  </section>
}

export function AdminDashboard({ session, navigate, onLogout, route = '/admin' }) {
  const load = () => marketplaceApi.adminDashboard()
  const { data, setData, loading, error, setError } = usePortalData(session, navigate, '/admin', load)
  const [updating, setUpdating] = useState('')
  const [pages, setPages] = useState({})
  const page = pages[route] || 1
  const setPage = (nextPage) => setPages((current) => ({ ...current, [route]: nextPage }))
  const [vendorQuery, setVendorQuery] = useState('')
  const [productQuery, setProductQuery] = useState('')
  const [userQuery, setUserQuery] = useState('')
  const [applicationVendor, setApplicationVendor] = useState(null)

  const updateVendor = async (vendorId, status) => {
    setUpdating(vendorId)
    setError('')
    try {
      const result = await marketplaceApi.updateVendorStatus(vendorId, status)
      setData((current) => current ? {
        ...current,
        vendors: current.vendors.map((vendor) => vendor.id === vendorId ? { ...vendor, vendorStatus: result.vendor.vendorStatus } : vendor),
        users: current.users.map((user) => user.id === vendorId ? { ...user, vendorStatus: result.vendor.vendorStatus } : user),
        metrics: { ...current.metrics, pendingVendors: Math.max(0, current.metrics.pendingVendors - (current.vendors.find((vendor) => vendor.id === vendorId)?.vendorStatus === 'pending' ? 1 : 0)) },
      } : current)
    } catch (requestError) {
      setError(requestError.message || 'Could not update this vendor.')
    } finally {
      setUpdating('')
    }
  }

  const updateAccountStatus = async (userId, status) => {
    setUpdating(userId)
    setError('')
    try {
      const result = await marketplaceApi.updateAccountStatus(userId, status)
      setData((current) => {
        if (!current) return current
        const products = current.products.map((product) => product.vendorId === userId && result.user.role === 'vendor'
          ? { ...product, status: result.user.accountStatus === 'suspended' ? 'suspended' : 'active' }
          : product)
        return {
          ...current,
          products,
          vendors: current.vendors.map((vendor) => vendor.id === userId ? { ...vendor, accountStatus: result.user.accountStatus } : vendor),
          users: current.users.map((user) => user.id === userId ? { ...user, accountStatus: result.user.accountStatus } : user),
          metrics: { ...current.metrics, products: products.filter((product) => product.status === 'active').length },
        }
      })
    } catch (requestError) {
      setError(requestError.message || 'Could not update this account.')
    } finally {
      setUpdating('')
    }
  }

  const updateOrder = async (orderId, status) => {
    setUpdating(orderId)
    setError('')
    try {
      const result = await marketplaceApi.updateOrderStatus(orderId, status)
      setData((current) => current ? { ...current, orders: current.orders.map((order) => order.id === orderId ? result.order : order) } : current)
    } catch (requestError) {
      setError(requestError.message || 'Could not update this order.')
    } finally {
      setUpdating('')
    }
  }

  const metrics = data?.metrics
  const navItems = [
    { path: '/admin', label: 'Overview', Icon: LayoutDashboard },
    { path: '/admin/analytics', label: 'Analytics', Icon: LineChart },
    { path: '/admin/vendors', label: 'Vendors', Icon: Store },
    { path: '/admin/products', label: 'Products', Icon: Package },
    { path: '/admin/orders', label: 'Orders', Icon: ShoppingCart },
    { path: '/admin/users', label: 'Users', Icon: Users },
  ]
  const monthlyOrders = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const monthOrders = (data?.orders || []).filter((order) => order.createdAt?.startsWith(key))
    return {
      label: date.toLocaleString('en', { month: 'short' }),
      orders: monthOrders.length,
      value: monthOrders.reduce((sum, order) => sum + Number(order.total || 0), 0),
    }
  })
  const maxOrders = Math.max(1, ...monthlyOrders.map((month) => month.orders))
  const maxValue = Math.max(1, ...monthlyOrders.map((month) => month.value))
  const matchingVendors = (data?.vendors || []).filter((vendor) => `${vendor.name} ${vendor.application?.shopName || ''} ${vendor.email} ${vendor.application?.category || ''} ${vendor.application?.location || ''}`.toLowerCase().includes(vendorQuery.trim().toLowerCase()))
  const matchingProducts = (data?.products || []).filter((product) => `${product.name} ${product.category} ${product.seller}`.toLowerCase().includes(productQuery.trim().toLowerCase()))
  const matchingUsers = (data?.users || []).filter((user) => `${user.name} ${user.email} ${user.role} ${user.accountStatus || 'active'}`.toLowerCase().includes(userQuery.trim().toLowerCase()))
  const pagedVendors = pageItems(matchingVendors, page)
  const pagedProducts = pageItems(matchingProducts, page)
  const pagedOrders = pageItems(data?.orders || [], page)
  const pagedUsers = pageItems(matchingUsers, page)

  const renderVendorRows = (vendors) => vendors.length
    ? vendors.map((vendor) => <article className="market-order-row market-admin-vendor-row" key={vendor.id}>
      <div className="market-admin-vendor-details"><strong>{vendor.application?.shopName || vendor.name}</strong><small>{vendor.email} · {vendor.application?.category || 'Uncategorized'} · {vendor.application?.location || 'Location not provided'}</small></div>
      <div className="market-admin-status-stack"><span className={`market-status status-${vendor.vendorStatus || 'pending'}`}>Application: {vendor.vendorStatus || 'pending'}</span><span className={`market-status status-${vendor.accountStatus || 'active'}`}>Account: {vendor.accountStatus || 'active'}</span></div>
      <div className="market-admin-row-actions">
        <button className="market-review-button" type="button" onClick={() => setApplicationVendor(vendor)}><Eye size={15} /> View application</button>
        {vendor.vendorStatus !== 'approved' && <button className="market-approve-button" type="button" disabled={updating === vendor.id} onClick={() => updateVendor(vendor.id, 'approved')}>{updating === vendor.id ? 'Saving…' : <><Check size={15} /> Approve</>}</button>}
        {vendor.vendorStatus !== 'rejected' && <button className="market-reject-button" type="button" disabled={updating === vendor.id} onClick={() => updateVendor(vendor.id, 'rejected')}>Reject</button>}
        <button className={vendor.accountStatus === 'suspended' ? 'market-activate-button' : 'market-suspend-button'} type="button" disabled={updating === vendor.id} onClick={() => updateAccountStatus(vendor.id, vendor.accountStatus === 'suspended' ? 'active' : 'suspended')}>{vendor.accountStatus === 'suspended' ? 'Activate' : 'Suspend'}</button>
      </div>
    </article>)
    : <p className="market-empty-state">{vendorQuery ? 'No vendors match your search.' : 'No seller accounts yet.'}</p>

  const renderProductRows = (items) => items.length
    ? items.map((product) => <article className="market-order-row market-admin-product-row" key={product.id}>
      <div className="market-admin-product-summary"><span className="market-admin-product-image">{product.image ? <img src={product.image} alt="" loading="lazy" /> : <Package size={20} />}</span><span><strong>{product.name}</strong><small>{product.category} · {product.stock} in stock · {product.seller}</small></span></div>
      <span className="market-status">{product.status}</span><b>${Number(product.price).toFixed(2)}</b>
    </article>)
    : <p className="market-empty-state">{productQuery ? 'No products match your search.' : 'Static demo products will appear here.'}</p>

  const renderOrderRows = (orders) => orders.length
    ? <div className="market-order-list">{orders.map((order) => <article className="market-order-row" key={order.id}>
      <div><strong>{order.orderNumber}</strong><small>{order.customerName} · {order.items.length} items · {order.paymentStatus}</small></div>
      <span className="market-status">{order.status}</span><b>${Number(order.total).toFixed(2)}</b>
      <PortalSelect className="market-order-status-select" label={`Update status for ${order.orderNumber}`} value={order.status} disabled={updating === order.id} options={['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled', 'Inventory review', 'Payment failed', 'Payment expired'].map((status) => ({ value: status, label: status }))} onChange={(status) => updateOrder(order.id, status)} />
    </article>)}</div>
    : <p className="market-empty-state">Orders saved in this browser will appear here.</p>

  return <main className="shell market-portal market-admin-shell">
    <header className="market-admin-site-header">
      <button className="market-vendor-brand" type="button" onClick={() => navigate('/')}><span className="market-vendor-brand-icon"><ShoppingBag size={18} /></span> Market<span>Hub</span></button>
      <span className="market-admin-site-label"><LayoutDashboard size={15} /> Administration</span>
      <button className="market-admin-market-link" type="button" onClick={() => navigate('/')}>View marketplace</button>
    </header>
    <header className="market-portal-header">
      <div><span className="section-kicker">MARKETHUB OPERATIONS</span><h1>Marketplace administration</h1><p>Manage your local demo marketplace.</p></div>
      <div className="market-portal-account"><span>{data?.user?.name || session?.user?.name}<small>{data?.user?.email || session?.user?.email}</small></span><button type="button" onClick={onLogout}><LogOut size={15} /> Sign out</button></div>
    </header>
    <div className="market-admin-layout">
      <nav className="market-admin-sidebar" aria-label="Admin pages">
        <button className="market-portal-back" type="button" onClick={() => navigate('/')}><ArrowLeft size={15} /> Back to marketplace</button>
        {navItems.map(({ path, label, Icon }) => <button key={path} type="button" className={`market-admin-nav-link ${route === path ? 'active' : ''}`} aria-current={route === path ? 'page' : undefined} onClick={() => navigate(path)}><Icon size={17} /> {label}</button>)}
      </nav>
      <section className="market-admin-main">
        <PortalMessage loading={loading} error={error} />
        {!loading && !error && data && <>
          {route === '/admin' && <div className="market-admin-content">
            <div className="market-metric-grid">
              {[
                [Users, 'Customers', metrics?.customers],
                [Store, 'Vendors', metrics?.vendors],
                [Package, 'Products', metrics?.products],
                [ShoppingCart, 'Orders', metrics?.orders],
              ].map(([Icon, label, value]) => <article className="market-metric-card" key={label}><Icon size={19} /><span>{label}</span><strong>{value ?? 0}</strong></article>)}
            </div>
            <div className="market-admin-chart-grid">
              <section className="market-portal-card market-admin-chart"><h2><BarChart3 size={18} /> Orders by month</h2><div className="market-chart-bars" role="img" aria-label="Number of local demo orders by month">{monthlyOrders.map((month) => <div className="market-chart-column" key={month.label}><strong>{month.orders}</strong><span style={{ height: `${Math.max(4, (month.orders / maxOrders) * 100)}%` }} /><small>{month.label}</small></div>)}</div></section>
              <section className="market-portal-card market-admin-chart"><h2><BarChart3 size={18} /> Order value by month</h2><div className="market-chart-bars" role="img" aria-label="Local demo order value by month in US dollars">{monthlyOrders.map((month) => <div className="market-chart-column" key={month.label}><strong>${month.value.toFixed(0)}</strong><span style={{ height: `${Math.max(4, (month.value / maxValue) * 100)}%` }} /><small>{month.label}</small></div>)}</div></section>
            </div>
            <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Seller applications</h2><span>{metrics?.pendingVendors || 0} pending</span></div>{renderVendorRows((data.vendors || []).filter((vendor) => vendor.vendorStatus === 'pending'))}</section>
            <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Recent orders</h2><button className="market-portal-link" type="button" onClick={() => navigate('/admin/orders')}>All orders</button></div>{renderOrderRows((data.orders || []).slice(0, 5))}</section>
          </div>}
          {route === '/admin/vendors' && <section className="market-portal-card">
            <div className="market-portal-card-heading"><h2>Vendors</h2><span>{matchingVendors.length} sellers</span></div>
            <label className="market-admin-search"><Search size={16} /><input value={vendorQuery} onChange={(event) => { setVendorQuery(event.target.value); setPage(1) }} placeholder="Search shop, category, location, or email" aria-label="Search vendors" /></label>
            {renderVendorRows(pagedVendors)}
            <Pagination total={matchingVendors.length} page={page} onChange={setPage} />
          </section>}
          {route === '/admin/products' && <section className="market-portal-card">
            <div className="market-portal-card-heading"><h2>Products</h2><span>{matchingProducts.length} listings</span></div>
            <label className="market-admin-search"><Search size={16} /><input value={productQuery} onChange={(event) => { setProductQuery(event.target.value); setPage(1) }} placeholder="Search product, category, or seller" aria-label="Search products" /></label>
            {renderProductRows(pagedProducts)}
            <Pagination total={matchingProducts.length} page={page} onChange={setPage} />
          </section>}
          {route === '/admin/orders' && <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Orders</h2><span>{data.orders?.length || 0} orders</span></div>{renderOrderRows(pagedOrders)}<Pagination total={data.orders?.length || 0} page={page} onChange={setPage} /></section>}
          {route === '/admin/users' && <section className="market-portal-card">
            <div className="market-portal-card-heading"><h2>Marketplace users</h2><span>{matchingUsers.length} accounts</span></div>
            <label className="market-admin-search"><Search size={16} /><input value={userQuery} onChange={(event) => { setUserQuery(event.target.value); setPage(1) }} placeholder="Search name, email, role, or status" aria-label="Search users" /></label>
            {matchingUsers.length ? <><div className="market-portal-table-wrap"><table className="market-portal-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Seller status</th><th>Account</th><th>Action</th></tr></thead><tbody>
              {pagedUsers.map((user) => <tr key={user.id}><td>{user.name}</td><td>{user.email}</td><td><span className="market-status">{user.role}</span></td><td>{user.role === 'vendor' ? user.vendorStatus : '—'}</td><td><span className={`market-status status-${user.accountStatus || 'active'}`}>{user.accountStatus || 'active'}</span></td><td>{user.role === 'admin' ? <span className="market-admin-self-label">Admin account</span> : <button className={user.accountStatus === 'suspended' ? 'market-activate-button' : 'market-suspend-button'} type="button" disabled={updating === user.id} onClick={() => updateAccountStatus(user.id, user.accountStatus === 'suspended' ? 'active' : 'suspended')}>{user.accountStatus === 'suspended' ? 'Activate' : 'Suspend'}</button>}</td></tr>)}
            </tbody></table></div><Pagination total={matchingUsers.length} page={page} onChange={setPage} /></> : <p className="market-empty-state">No users match your search.</p>}
          </section>}
          {route === '/admin/analytics' && <div className="market-admin-content">
            <div className="market-admin-chart-grid">
              <PortalChart title="Orders by month" values={monthlyOrders.map(({ label, orders: count }) => ({ label, value: count }))} formatValue={(value) => String(value)} />
              <PortalChart title="Order value by month" values={monthlyOrders.map(({ label, value }) => ({ label, value }))} formatValue={(value) => `$${value.toFixed(0)}`} />
            </div>
            <PortalPieChart title="Order status mix" segments={[...new Set(data.orders.map((order) => order.status))].map((status) => ({ label: status, value: data.orders.filter((order) => order.status === status).length }))} />
            <section className="market-portal-card"><div className="market-portal-card-heading"><h2>Order status</h2><span>{data.orders.length} total</span></div>
              {data.orders.length ? <div className="market-portal-table-wrap"><table className="market-portal-table"><thead><tr><th>Status</th><th>Orders</th><th>Share</th></tr></thead><tbody>
                {[...new Set(data.orders.map((order) => order.status))].map((status) => {
                  const count = data.orders.filter((order) => order.status === status).length
                  return <tr key={status}><td><span className="market-status">{status}</span></td><td>{count}</td><td>{Math.round((count / data.orders.length) * 100)}%</td></tr>
                })}
              </tbody></table></div> : <p className="market-empty-state">Order analytics will appear after the first checkout.</p>}
            </section>
          </div>}
        </>}
      </section>
    </div>
    {applicationVendor && <div className="market-application-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setApplicationVendor(null) }}>
      <section className="market-application-dialog" role="dialog" aria-modal="true" aria-labelledby="market-application-title">
        <div className="market-application-heading"><div><span className="section-kicker">SELLER APPLICATION</span><h2 id="market-application-title">{applicationVendor.application?.shopName || applicationVendor.name}</h2></div><button type="button" aria-label="Close application" onClick={() => setApplicationVendor(null)}><X size={19} /></button></div>
        <dl className="market-application-details">
          <div><dt>Applicant</dt><dd>{applicationVendor.name}</dd></div>
          <div><dt>Email</dt><dd>{applicationVendor.email}</dd></div>
          <div><dt>Category</dt><dd>{applicationVendor.application?.category || 'Not provided'}</dd></div>
          <div><dt>Location</dt><dd>{applicationVendor.application?.location || 'Not provided'}</dd></div>
          <div><dt>Website</dt><dd>{applicationVendor.application?.website ? <a href={applicationVendor.application.website} target="_blank" rel="noreferrer">{applicationVendor.application.website}</a> : 'Not provided'}</dd></div>
          <div className="market-application-story"><dt>About the shop</dt><dd>{applicationVendor.application?.story || 'No shop story provided.'}</dd></div>
        </dl>
        <div className="market-application-actions"><span className={`market-status status-${applicationVendor.vendorStatus}`}>Application: {applicationVendor.vendorStatus}</span><button type="button" className="market-portal-back" onClick={() => setApplicationVendor(null)}>Close</button>{applicationVendor.vendorStatus !== 'approved' && <button type="button" className="market-approve-button" disabled={updating === applicationVendor.id} onClick={async () => { await updateVendor(applicationVendor.id, 'approved'); setApplicationVendor(null) }}><Check size={15} /> Approve seller</button>}</div>
      </section>
    </div>}
    <footer className="market-admin-footer">
      <span>© 2026 MarketHub Admin</span>
      <span>Local browser preview · Sample transactions are not real or charged.</span>
      <button type="button" onClick={() => navigate('/help')}>Help center</button>
    </footer>
  </main>
}
