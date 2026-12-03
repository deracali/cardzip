const SESSION_KEY = 'markethub-session'
const STORE_KEY = 'markethub-local-store'
const DEMO_PASSWORD = 'demo1234'

const demoProducts = [
  { id: 'headphones', slug: 'soundmaster-pro-headphones', name: 'SoundMaster Pro Wireless Noise-Cancelling Headphones', category: 'Electronics', description: 'Comfortable wireless headphones with rich sound and all-day battery life.', price: 49.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85', seller: 'TechTrend Co.', sellerSlug: 'techtrend', vendorId: 'demo-techtrend', stock: 20 },
  { id: 'speaker', slug: 'portable-bluetooth-speaker', name: 'Everyday Portable Bluetooth Speaker', category: 'Electronics', description: 'A water-resistant portable speaker for everyday listening.', price: 34.5, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85', seller: 'TechTrend Co.', sellerSlug: 'techtrend', vendorId: 'demo-techtrend', stock: 20 },
  { id: 'watch', slug: 'minimalist-everyday-watch', name: 'Minimalist Everyday Watch - Midnight', category: 'Accessories', description: 'A minimal dial and comfortable interchangeable strap.', price: 62, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85', seller: 'North & Pine', sellerSlug: 'north-pine', vendorId: 'demo-north-pine', stock: 20 },
  { id: 'bag', slug: 'weekend-crossbody-bag', name: 'The Weekend Crossbody Bag', category: 'Fashion', description: 'A practical, hands-free everyday bag made for your essentials.', price: 38, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85', seller: 'North & Pine', sellerSlug: 'north-pine', vendorId: 'demo-north-pine', stock: 20 },
  { id: 'sofa', slug: 'softline-accent-chair', name: 'Softline Accent Chair in Natural Linen', category: 'Home & Living', description: 'A comfortable accent chair with warm wood details.', price: 219, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', seller: 'Haven House', sellerSlug: 'haven-house', vendorId: 'demo-haven-house', stock: 20 },
  { id: 'skin', slug: 'botanical-skin-care-set', name: 'Botanical Glow Skin Care Set', category: 'Beauty', description: 'A gentle, plant-derived three-step skincare ritual.', price: 42, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85', seller: 'Sage & Bloom', sellerSlug: 'sage-bloom', vendorId: 'demo-sage-bloom', stock: 20 },
  { id: 'hoodie', slug: 'everyday-cotton-hoodie', name: 'Everyday Cotton Hoodie - Warm Sand', category: 'Fashion', description: 'A soft midweight layer with a relaxed fit.', price: 54, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', seller: 'North & Pine', sellerSlug: 'north-pine', vendorId: 'demo-north-pine', stock: 20 },
  { id: 'lamp', slug: 'studio-table-lamp', name: 'Studio Table Lamp - Warm Brass', category: 'Home & Living', description: 'A timeless bedside lamp with warm brass finish.', price: 76, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', seller: 'Haven House', sellerSlug: 'haven-house', vendorId: 'demo-haven-house', stock: 20 },
]

const createDemoOrders = () => Array.from({ length: 12 }, (_, index) => {
  const product = demoProducts[index % 2 === 0 ? 0 : 3]
  const quantity = index % 3 + 1
  const subtotal = Math.round(product.price * quantity * 100) / 100
  const date = new Date()
  date.setDate(10 + (index % 2) * 8)
  date.setMonth(date.getMonth() - (5 - Math.floor(index / 2)))
  const status = ['Delivered', 'Shipped', 'Confirmed', 'Pending', 'Delivered', 'Cancelled'][Math.floor(index / 2)]
  const customerIndex = Math.floor(index / 2) % 2
  return {
    id: `sample-order-${index + 1}`,
    orderNumber: `MH-SAMPLE-${String(index + 1).padStart(3, '0')}`,
    userId: customerIndex === 0 ? 'demo-customer' : 'demo-customer-2',
    customerName: customerIndex === 0 ? 'Jordan Shopper' : 'Morgan Sample',
    shippingAddress: {},
    items: [{
      productId: product.id,
      vendorId: product.vendorId,
      productName: product.name,
      seller: product.seller,
      quantity,
      unitPrice: product.price,
      lineTotal: subtotal,
    }],
    subtotal,
    shipping: 0,
    shippingMethod: 'standard',
    tax: Math.round(subtotal * 0.08 * 100) / 100,
    total: Math.round(subtotal * 1.08 * 100) / 100,
    currency: 'USD',
    status,
    paymentStatus: 'Demo sample - not charged',
    paymentProvider: 'demo',
    paymentReference: `sample-reference-${index + 1}`,
    createdAt: date.toISOString(),
    sample: true,
  }
}).reverse()

const createVendorPreviewProducts = (user) => demoProducts.slice(0, 4).map((product, index) => ({
  ...product,
  id: `preview-${user.id}-${index + 1}`,
  slug: `preview-${user.id}-${product.slug}`,
  seller: user.name,
  sellerSlug: user.id,
  vendorId: user.id,
  stock: [18, 4, 11, 0][index],
  status: 'active',
  sample: true,
}))

const createVendorPreviewOrders = (user, products) => Array.from({ length: 6 }, (_, index) => {
  const product = products[index % products.length]
  const quantity = index % 3 + 1
  const lineTotal = Math.round(product.price * quantity * 100) / 100
  const date = new Date()
  date.setDate(12)
  date.setMonth(date.getMonth() - (5 - index))
  return {
    id: `preview-order-${user.id}-${index + 1}`,
    orderNumber: `MH-PREVIEW-${String(index + 1).padStart(3, '0')}`,
    userId: 'preview-customer',
    customerName: index % 2 === 0 ? 'Jordan Lee' : 'Morgan Chen',
    shippingAddress: {},
    items: [{
      productId: product.id,
      vendorId: user.id,
      productName: product.name,
      seller: user.name,
      quantity,
      unitPrice: product.price,
      lineTotal,
    }],
    subtotal: lineTotal,
    shipping: 0,
    shippingMethod: 'standard',
    tax: Math.round(lineTotal * 0.08 * 100) / 100,
    total: Math.round(lineTotal * 1.08 * 100) / 100,
    currency: 'USD',
    status: ['Delivered', 'Shipped', 'Confirmed', 'Pending', 'Delivered', 'Cancelled'][index],
    paymentStatus: 'Sample preview - not charged',
    paymentProvider: 'demo',
    createdAt: date.toISOString(),
    sample: true,
  }
})

const createDemoState = () => ({
  users: [
    { id: 'demo-admin', name: 'MarketHub Admin', email: 'admin@markethub.local', password: DEMO_PASSWORD, role: 'admin', vendorStatus: null, accountStatus: 'active' },
    { id: 'demo-techtrend', name: 'TechTrend Co.', email: 'seller@markethub.local', password: DEMO_PASSWORD, role: 'vendor', vendorStatus: 'approved', accountStatus: 'active', application: { shopName: 'TechTrend Co.', category: 'Electronics', location: 'Portland, Oregon', story: 'Useful everyday technology, carefully selected for quality and value.', website: 'https://techtrend.example' } },
    { id: 'demo-pending-vendor', name: 'Sage & Bloom', email: 'pending@markethub.local', password: DEMO_PASSWORD, role: 'vendor', vendorStatus: 'pending', accountStatus: 'active', application: { shopName: 'Sage & Bloom', category: 'Beauty & skincare', location: 'Austin, Texas', story: 'Small-batch botanical skincare made with thoughtful, plant-based ingredients.', website: '' } },
    { id: 'demo-customer', name: 'Jordan Shopper', email: 'customer@markethub.local', password: DEMO_PASSWORD, role: 'client', vendorStatus: null, accountStatus: 'active' },
    { id: 'demo-customer-2', name: 'Morgan Sample', email: 'morgan@markethub.local', password: DEMO_PASSWORD, role: 'client', vendorStatus: null, accountStatus: 'active' },
  ],
  products: demoProducts.map((product) => ({ ...product, status: 'active', createdAt: new Date().toISOString() })),
  orders: createDemoOrders(),
  sampleDataVersion: 1,
})

const readState = () => {
  const saved = localStorage.getItem(STORE_KEY)
  if (!saved) {
    const initial = createDemoState()
    localStorage.setItem(STORE_KEY, JSON.stringify(initial))
    return initial
  }
  try {
    const state = JSON.parse(saved)
    if (!Array.isArray(state.users) || !Array.isArray(state.products) || !Array.isArray(state.orders)) {
      throw new Error('Stored marketplace data has an invalid shape.')
    }
    if (!state.sampleDataVersion && state.users.some((user) => user.id === 'demo-customer')) {
      if (!state.users.some((user) => user.id === 'demo-customer-2')) {
        state.users.push({ id: 'demo-customer-2', name: 'Morgan Sample', email: 'morgan@markethub.local', password: DEMO_PASSWORD, role: 'client', vendorStatus: null })
      }
      state.orders = [...createDemoOrders(), ...state.orders]
      state.sampleDataVersion = 1
      localStorage.setItem(STORE_KEY, JSON.stringify(state))
    }
    let updatedUsers = false
    state.users.forEach((user) => {
      if (!user.accountStatus) {
        user.accountStatus = 'active'
        updatedUsers = true
      }
      if (user.role === 'vendor' && !user.application) {
        user.application = {
          shopName: user.name,
          category: 'General',
          location: 'Not provided',
          story: 'This seller application was created before application details were collected.',
          website: '',
        }
        updatedUsers = true
      }
    })
    if (updatedUsers) localStorage.setItem(STORE_KEY, JSON.stringify(state))
    return state
  } catch (error) {
    console.error('Could not read local MarketHub data; restoring demo data:', error)
    const initial = createDemoState()
    localStorage.setItem(STORE_KEY, JSON.stringify(initial))
    return initial
  }
}

const writeState = (state) => {
  localStorage.setItem(STORE_KEY, JSON.stringify(state))
  return state
}

const safeUser = (user) => {
  const result = { ...user }
  delete result.password
  return result
}
const id = (prefix) => `${prefix}-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`

export function getMarketplaceSession() {
  try {
    const saved = localStorage.getItem(SESSION_KEY)
    if (!saved) return null
    const session = JSON.parse(saved)
    if (session?.token?.startsWith('local-') && session?.user?.id) return session
    localStorage.removeItem(SESSION_KEY)
    return null
  } catch (error) {
    console.error('Could not read the MarketHub session:', error)
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export function saveMarketplaceSession(session) {
  if (!session?.token || !session?.user) throw new Error('The local demo returned an invalid session.')
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearMarketplaceSession() {
  localStorage.removeItem(SESSION_KEY)
}

const currentUser = (roles = []) => {
  const session = getMarketplaceSession()
  const user = readState().users.find((item) => item.id === session?.user?.id)
  if (!user || (roles.length && !roles.includes(user.role))) throw new Error('Sign in with an account that can access this page.')
  if (user.accountStatus === 'suspended') throw new Error('This account is suspended. Contact the marketplace administrator.')
  return user
}

const dashboardData = (user) => {
  const state = readState()
  const vendors = state.users.filter((item) => item.role === 'vendor').map(safeUser)
  const orders = user.role === 'client'
    ? state.orders.filter((order) => order.userId === user.id)
    : user.role === 'vendor'
      ? state.orders.filter((order) => order.items.some((item) => item.vendorId === user.id))
      : state.orders
  const products = user.role === 'vendor'
    ? state.products.filter((product) => product.vendorId === user.id)
    : state.products
  const metrics = {
    customers: state.users.filter((item) => item.role === 'client').length,
    vendors: vendors.length,
    pendingVendors: vendors.filter((item) => item.vendorStatus === 'pending').length,
    products: state.products.filter((item) => item.status === 'active').length,
    orders: state.orders.length,
    pendingOrders: state.orders.filter((order) => order.status === 'Pending').length,
    orderValue: state.orders.reduce((sum, order) => sum + order.total, 0),
  }
  return { user: safeUser(user), users: state.users.map(safeUser), orders, products, vendors, metrics }
}

const orderStatuses = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled', 'Inventory review', 'Payment failed', 'Payment expired']

export const marketplaceApi = {
  async login(body) {
    const email = String(body.email || '').trim().toLowerCase()
    const user = readState().users.find((item) => item.email === email && item.password === body.password)
    if (!user || (body.expectedRole && user.role !== body.expectedRole)) throw new Error('Email or password is incorrect.')
    if (user.accountStatus === 'suspended') throw new Error('This account is suspended. Contact the marketplace administrator.')
    return { token: `local-${user.id}`, user: safeUser(user) }
  },

  async signup(body) {
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim().toLowerCase()
    const password = String(body.password || '')
    if (name.length < 2 || !email.includes('@') || password.length < 8) throw new Error('Enter a name, valid email, and password with at least 8 characters.')
    const state = readState()
    if (state.users.some((user) => user.email === email)) throw new Error('An account already uses this email address.')
    if (!['client', 'vendor'].includes(body.role)) throw new Error('Choose a customer or seller account.')
    const application = body.role === 'vendor' ? {
      shopName: String(body.application?.shopName || '').trim(),
      category: String(body.application?.category || '').trim(),
      location: String(body.application?.location || '').trim(),
      story: String(body.application?.story || '').trim(),
      website: String(body.application?.website || '').trim(),
    } : undefined
    if (body.role === 'vendor' && (
      application.shopName.length < 2
      || application.category.length < 2
      || application.location.length < 2
      || application.story.length < 20
      || (application.website && !/^https?:\/\/\S+$/i.test(application.website))
    )) {
      throw new Error('Complete the shop name, category, location, and a shop story of at least 20 characters. Enter a valid website URL if provided.')
    }
    const user = {
      id: id(body.role),
      name,
      email,
      password,
      role: body.role,
      vendorStatus: body.role === 'vendor' ? 'pending' : null,
      accountStatus: 'active',
      ...(application ? { application } : {}),
    }
    state.users.push(user)
    writeState(state)
    return { token: `local-${user.id}`, user: safeUser(user) }
  },

  async paymentProviders() {
    return { currency: 'USD', providers: [{ id: 'demo', name: 'Local demo checkout', enabled: true }] }
  },

  async createCheckout(body) {
    const user = currentUser(['client'])
    if (body.provider !== 'demo') throw new Error('The Vite demo only supports local, non-payment checkout.')
    if (!Array.isArray(body.items) || body.items.length === 0) throw new Error('Your bag is empty.')
    const state = readState()
    const requestedQuantities = new Map()
    body.items.forEach(({ productId, quantity }) => {
      requestedQuantities.set(productId, (requestedQuantities.get(productId) || 0) + Number(quantity))
    })
    const items = [...requestedQuantities].map(([productId, quantity]) => {
      const product = state.products.find((item) => item.id === productId && item.status === 'active')
      const count = Number(quantity)
      if (!product || !Number.isInteger(count) || count < 1 || count > 20 || product.stock < count) {
        throw new Error('A product is unavailable or the requested quantity exceeds stock.')
      }
      return {
        productId: product.id,
        vendorId: product.vendorId,
        productName: product.name,
        seller: product.seller,
        quantity: count,
        unitPrice: product.price,
        lineTotal: Math.round(product.price * count * 100) / 100,
      }
    })
    for (const item of items) {
      const product = state.products.find((entry) => entry.id === item.productId)
      product.stock -= item.quantity
    }
    const subtotal = Math.round(items.reduce((sum, item) => sum + item.lineTotal, 0) * 100) / 100
    const shippingMethod = body.shippingMethod || 'standard'
    const shippingRates = { standard: subtotal >= 75 ? 0 : 4.99, express: 12.99, 'same-day': 19.99 }
    if (!Object.hasOwn(shippingRates, shippingMethod)) throw new Error('Choose a valid shipping method.')
    const shipping = shippingRates[shippingMethod]
    const tax = Math.round(subtotal * 0.08 * 100) / 100
    const order = {
      id: id('order'),
      orderNumber: `MH-${Date.now().toString(36).toUpperCase()}`,
      userId: user.id,
      customerName: body.shippingAddress?.name || user.name,
      shippingAddress: body.shippingAddress || {},
      items,
      subtotal,
      shipping,
      shippingMethod,
      tax,
      total: Math.round((subtotal + shipping + tax) * 100) / 100,
      currency: 'USD',
      status: 'Pending',
      paymentStatus: 'Demo only - not charged',
      paymentProvider: 'demo',
      paymentReference: id('reference'),
      createdAt: new Date().toISOString(),
    }
    state.orders.unshift(order)
    writeState(state)
    return {
      order,
      checkoutUrl: `/payment/return?provider=demo&reference=${encodeURIComponent(order.paymentReference)}&order=${encodeURIComponent(order.orderNumber)}`,
    }
  },

  async verifyDemoPayment(reference) {
    const user = currentUser(['client'])
    const order = readState().orders.find((item) => item.userId === user.id && item.paymentReference === reference && item.paymentProvider === 'demo')
    if (!order) throw new Error('Local demo order not found.')
    return { order }
  },

  async clientDashboard() {
    return dashboardData(currentUser(['client']))
  },

  async vendorDashboard() {
    const user = currentUser(['vendor'])
    const dashboard = dashboardData(user)
    const products = dashboard.products.length ? dashboard.products : createVendorPreviewProducts(user)
    const previewOrders = dashboard.orders.length ? [] : createVendorPreviewOrders(user, products)
    return {
      ...dashboard,
      products,
      orders: [...dashboard.orders, ...previewOrders],
      previewData: !dashboard.products.length || previewOrders.length > 0,
    }
  },

  async createProduct(body) {
    const user = currentUser(['vendor'])
    if (user.vendorStatus !== 'approved') throw new Error('Your seller account must be approved before listing products.')
    const name = String(body.name || '').trim()
    const category = String(body.category || '').trim()
    const price = Number(body.price)
    const stock = Number(body.stock)
    if (name.length < 2 || !category || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      throw new Error('Enter a product name, category, positive price, and whole-number stock.')
    }
    const product = {
      id: id('product'),
      slug: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`,
      name,
      category,
      description: String(body.description || '').trim(),
      price,
      image: String(body.image || ''),
      seller: user.name,
      sellerSlug: user.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      vendorId: user.id,
      stock,
      status: 'active',
      createdAt: new Date().toISOString(),
    }
    const state = readState()
    state.products.unshift(product)
    writeState(state)
    return { product }
  },

  async adminDashboard() {
    return dashboardData(currentUser(['admin']))
  },

  async updateVendorStatus(vendorId, status) {
    currentUser(['admin'])
    if (!['approved', 'rejected'].includes(status)) throw new Error('Choose approved or rejected.')
    const state = readState()
    const vendor = state.users.find((item) => item.id === vendorId && item.role === 'vendor')
    if (!vendor) throw new Error('Seller account not found.')
    vendor.vendorStatus = status
    writeState(state)
    return { vendor: safeUser(vendor) }
  },

  async updateAccountStatus(userId, status) {
    currentUser(['admin'])
    if (!['active', 'suspended'].includes(status)) throw new Error('Choose active or suspended.')
    const state = readState()
    const user = state.users.find((item) => item.id === userId && ['vendor', 'client'].includes(item.role))
    if (!user) throw new Error('Marketplace user not found or cannot be changed.')
    user.accountStatus = status
    if (user.role === 'vendor') {
      state.products.forEach((product) => {
        if (product.vendorId === user.id) product.status = status === 'suspended' ? 'suspended' : 'active'
      })
    }
    writeState(state)
    return { user: safeUser(user) }
  },

  async updateOrderStatus(orderId, status) {
    currentUser(['admin'])
    if (!orderStatuses.includes(status)) throw new Error('Choose a valid order status.')
    const state = readState()
    const order = state.orders.find((item) => item.id === orderId)
    if (!order) throw new Error('Order not found.')
    order.status = status
    writeState(state)
    return { order }
  },
}

export const LOCAL_DEMO_CREDENTIALS = {
  admin: { email: 'admin@markethub.local', password: DEMO_PASSWORD },
  seller: { email: 'seller@markethub.local', password: DEMO_PASSWORD },
  customer: { email: 'customer@markethub.local', password: DEMO_PASSWORD },
}
