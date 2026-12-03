import assert from 'node:assert/strict'
import { test } from 'node:test'

const storage = new Map()
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key),
}

const { clearMarketplaceSession, marketplaceApi, saveMarketplaceSession } = await import('./marketplaceApi.js')
const reset = () => {
  storage.clear()
  clearMarketplaceSession()
}

test('local demo admin can sign in and read seeded marketplace data', async () => {
  reset()
  const session = await marketplaceApi.login({
    email: 'admin@markethub.local',
    password: 'demo1234',
    expectedRole: 'admin',
  })
  saveMarketplaceSession(session)
  const dashboard = await marketplaceApi.adminDashboard()

  assert.equal(dashboard.user.role, 'admin')
  assert.ok(dashboard.users.some((user) => user.role === 'client'))
  assert.equal('password' in dashboard.users[0], false)
  assert.ok(dashboard.products.length > 0)
  assert.ok(dashboard.vendors.length > 0)
})

test('seller dashboard includes labeled sample orders for charts and customer pages', async () => {
  reset()
  const session = await marketplaceApi.login({ email: 'seller@markethub.local', password: 'demo1234' })
  saveMarketplaceSession(session)
  const dashboard = await marketplaceApi.vendorDashboard()

  assert.equal(dashboard.orders.length, 6)
  assert.ok(dashboard.orders.every((order) => order.sample && order.paymentStatus === 'Demo sample - not charged'))
  assert.ok(new Set(dashboard.orders.map((order) => order.customerName)).size > 1)
})

test('new local seller accounts receive a static dashboard preview without API data', async () => {
  reset()
  const session = await marketplaceApi.signup({
    name: 'Preview Seller',
    email: 'preview-seller@example.test',
    password: 'seller-password',
    role: 'vendor',
    application: {
      shopName: 'Preview Seller Shop',
      category: 'Home & living',
      location: 'Seattle, Washington',
      story: 'We make thoughtful home goods in small batches.',
      website: '',
    },
  })
  saveMarketplaceSession(session)
  const dashboard = await marketplaceApi.vendorDashboard()

  assert.equal(dashboard.previewData, true)
  assert.equal(dashboard.products.length, 4)
  assert.equal(dashboard.orders.length, 6)
  assert.ok(dashboard.orders.every((order) => order.paymentStatus === 'Sample preview - not charged'))
})

test('local demo checkout persists a non-charge order for the customer', async () => {
  reset()
  const session = await marketplaceApi.login({ email: 'customer@markethub.local', password: 'demo1234' })
  saveMarketplaceSession(session)
  const checkout = await marketplaceApi.createCheckout({
    provider: 'demo',
    items: [{ productId: 'headphones', quantity: 1 }],
    shippingMethod: 'standard',
    shippingAddress: { name: 'Jordan Shopper', email: 'customer@markethub.local' },
  })

  assert.equal(checkout.order.paymentStatus, 'Demo only - not charged')
  assert.equal((await marketplaceApi.verifyDemoPayment(checkout.order.paymentReference)).order.id, checkout.order.id)
  assert.equal((await marketplaceApi.clientDashboard()).orders[0].id, checkout.order.id)
})

test('seller account approval and product listing are stored locally', async () => {
  reset()
  const adminSession = await marketplaceApi.login({ email: 'admin@markethub.local', password: 'demo1234' })
  saveMarketplaceSession(adminSession)
  const adminData = await marketplaceApi.adminDashboard()
  const pendingVendor = adminData.vendors.find((vendor) => vendor.vendorStatus === 'pending')
  await marketplaceApi.updateVendorStatus(pendingVendor.id, 'approved')

  const vendorSession = await marketplaceApi.login({ email: pendingVendor.email, password: 'demo1234' })
  saveMarketplaceSession(vendorSession)
  const { product } = await marketplaceApi.createProduct({
    name: 'Locally saved sample',
    category: 'Demo',
    description: 'A sample listing stored in browser localStorage.',
    price: 12,
    stock: 3,
  })

  assert.equal((await marketplaceApi.vendorDashboard()).products[0].id, product.id)
})

test('vendor application details are visible to admins and account suspension blocks login', async () => {
  reset()
  const vendorSession = await marketplaceApi.signup({
    name: 'Avery Maker',
    email: 'avery@example.test',
    password: 'seller-password',
    role: 'vendor',
    application: {
      shopName: 'Avery Makes',
      category: 'Arts & crafts',
      location: 'Denver, Colorado',
      story: 'Handmade pieces designed and produced in a small local studio.',
      website: 'https://avery.example',
    },
  })
  const adminSession = await marketplaceApi.login({ email: 'admin@markethub.local', password: 'demo1234' })
  saveMarketplaceSession(adminSession)
  const dashboard = await marketplaceApi.adminDashboard()
  const vendor = dashboard.vendors.find((item) => item.id === vendorSession.user.id)
  assert.equal(vendor.application.shopName, 'Avery Makes')
  assert.equal(vendor.application.story, 'Handmade pieces designed and produced in a small local studio.')

  await marketplaceApi.updateAccountStatus(vendor.id, 'suspended')
  await assert.rejects(marketplaceApi.login({ email: 'avery@example.test', password: 'seller-password' }), /suspended/)
  await marketplaceApi.updateAccountStatus(vendor.id, 'active')
  assert.equal((await marketplaceApi.login({ email: 'avery@example.test', password: 'seller-password' })).user.accountStatus, 'active')
})
