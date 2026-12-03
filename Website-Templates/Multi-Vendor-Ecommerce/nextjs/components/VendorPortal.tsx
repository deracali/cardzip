"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { BarChart3, ClipboardList, LayoutDashboard, LineChart, LogOut, Package, ShoppingBag, Users } from "lucide-react";
import {
  clearMarketplaceSession,
  getMarketplaceSession,
  marketplaceApi,
  type MarketDashboard,
  type MarketOrder,
  type MarketProduct,
} from "../lib/marketplaceApi";
import { PortalPagination } from "./PortalControls";

type VendorView = "overview" | "products" | "inventory" | "orders" | "analytics" | "customers";

const navigation: Array<{ href: string; label: string; view: VendorView; Icon: typeof LayoutDashboard }> = [
  { href: "/vendor/dashboard", label: "Overview", view: "overview", Icon: LayoutDashboard },
  { href: "/vendor/products", label: "Products", view: "products", Icon: Package },
  { href: "/vendor/inventory", label: "Inventory", view: "inventory", Icon: ClipboardList },
  { href: "/vendor/orders", label: "Orders", view: "orders", Icon: ClipboardList },
  { href: "/vendor/analytics", label: "Analytics", view: "analytics", Icon: LineChart },
  { href: "/vendor/customers", label: "Customers", view: "customers", Icon: Users },
];

const money = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

const previewProducts: MarketProduct[] = [
  { id: "preview-headphones", slug: "preview-wireless-headphones", name: "SoundMaster Pro Headphones", category: "Electronics", price: 89, image: "", seller: "Your shop", stock: 18, status: "active" },
  { id: "preview-bag", slug: "preview-crossbody-bag", name: "Everyday Crossbody Bag", category: "Fashion", price: 54, image: "", seller: "Your shop", stock: 4, status: "active" },
  { id: "preview-lamp", slug: "preview-table-lamp", name: "Warm Brass Table Lamp", category: "Home & Living", price: 72, image: "", seller: "Your shop", stock: 11, status: "active" },
  { id: "preview-skincare", slug: "preview-skincare-set", name: "Botanical Skincare Set", category: "Beauty", price: 38, image: "", seller: "Your shop", stock: 0, status: "active" },
];

const previewOrders: MarketOrder[] = Array.from({ length: 6 }, (_, index) => {
  const product = previewProducts[index % previewProducts.length];
  const quantity = index % 3 + 1;
  const subtotal = product.price * quantity;
  const date = new Date();
  date.setDate(12);
  date.setMonth(date.getMonth() - (5 - index));
  return {
    id: `preview-order-${index + 1}`,
    orderNumber: `MH-PREVIEW-${String(index + 1).padStart(3, "0")}`,
    userId: `preview-customer-${index % 2 + 1}`,
    customerName: index % 2 === 0 ? "Jordan Lee" : "Morgan Chen",
    items: [{
      productId: product.id,
      vendorId: "preview-vendor",
      productName: product.name,
      seller: product.seller,
      quantity,
      unitPrice: product.price,
      lineTotal: subtotal,
    }],
    subtotal,
    shipping: 0,
    shippingMethod: "standard",
    tax: Math.round(subtotal * 0.08 * 100) / 100,
    total: Math.round(subtotal * 1.08 * 100) / 100,
    status: ["Delivered", "Shipped", "Confirmed", "Pending", "Delivered", "Cancelled"][index],
    paymentStatus: "Sample only - not charged",
    createdAt: date.toISOString(),
  };
});

function VendorChart({ title, values, formatValue }: {
  title: string;
  values: Array<{ label: string; value: number }>;
  formatValue: (value: number) => string;
}) {
  const maximum = Math.max(1, ...values.map((entry) => entry.value));
  return <section className="market-admin-panel market-vendor-chart">
    <h2><BarChart3 size={18} /> {title}</h2>
    <div className="market-vendor-chart-bars" role="img" aria-label={title}>
      {values.map((entry) => <div className="market-vendor-chart-column" key={entry.label}>
        <strong>{formatValue(entry.value)}</strong>
        <span><i style={{ height: `${Math.max(3, entry.value / maximum * 100)}%` }} /></span>
        <small>{entry.label}</small>
      </div>)}
    </div>
    {!values.some((entry) => entry.value > 0) && <p className="market-state">Order activity will appear here as your shop receives orders.</p>}
  </section>;
}

function VendorPieChart({ title, segments }: { title: string; segments: Array<{ label: string; value: number }> }) {
  const colors = ["#367b59", "#76a984", "#f0a36d", "#5678a6", "#d97565", "#a28bc4"];
  const visible = segments.filter((segment) => segment.value > 0);
  const total = visible.reduce((sum, segment) => sum + segment.value, 0);
  let offset = 0;
  const gradient = visible.map((segment, index) => {
    const start = offset;
    offset += segment.value / total * 100;
    return `${colors[index % colors.length]} ${start}% ${offset}%`;
  }).join(", ");
  return <section className="market-admin-panel market-vendor-pie-panel">
    <div><h2><BarChart3 size={18} /> {title}</h2><div className="market-vendor-pie-legend">
      {segments.map((segment, index) => <span key={segment.label}><i style={{ background: colors[index % colors.length] }} />{segment.label}<strong>{segment.value}</strong></span>)}
    </div></div>
    <div className="market-vendor-pie" role="img" aria-label={`${title}: ${visible.map(({ label, value }) => `${label} ${value}`).join(", ") || "No activity yet"}`} style={{ background: total ? `conic-gradient(${gradient})` : "#e9edf0" }}>
      <span>{total}<small>Total</small></span>
    </div>
  </section>;
}

export default function VendorPortal({ view }: { view: VendorView }) {
  const router = useRouter();
  const pathname = usePathname();
  const [data, setData] = useState<MarketDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", description: "", price: "", stock: "1", image: "" });
  const [productQuery, setProductQuery] = useState("");
  const [orderStatus, setOrderStatus] = useState("All");
  const [productPage, setProductPage] = useState(1);
  const [inventoryPage, setInventoryPage] = useState(1);
  const [orderPage, setOrderPage] = useState(1);
  const [customerPage, setCustomerPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    let active = true;
    const session = getMarketplaceSession();
    if (!session?.token || session.user.role !== "vendor") {
      router.replace(`/login?redirect=${encodeURIComponent(pathname || "/vendor/dashboard")}`);
      return () => { active = false; };
    }

    marketplaceApi.vendorDashboard()
      .then((result) => { if (active) setData(result); })
      .catch((requestError: Error & { status?: number }) => {
        if (!active) return;
        setError(requestError.message);
        if (requestError.status === 401) {
          clearMarketplaceSession();
          router.replace(`/login?redirect=${encodeURIComponent(pathname || "/vendor/dashboard")}`);
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [pathname, router]);

  const showPreviewData = Boolean(data && !data.products?.length && !data.orders.length);
  const displayProducts = showPreviewData ? previewProducts : data?.products || [];
  const displayOrders = showPreviewData ? previewOrders : data?.orders || [];

  const months = useMemo(() => Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const orders = displayOrders.filter((order) => order.createdAt?.startsWith(monthKey));
    return {
      label: date.toLocaleString("en", { month: "short" }),
      orders: orders.length,
      value: orders.reduce((sum, order) => sum + order.items.reduce((orderSum, item) => orderSum + item.lineTotal, 0), 0),
    };
  }), [displayOrders]);

  const performance = useMemo(() => displayProducts.map((product) => {
    const soldItems = displayOrders.flatMap((order) => order.items).filter((item) => item.productId === product.id);
    return {
      ...product,
      unitsSold: soldItems.reduce((sum, item) => sum + item.quantity, 0),
      orderValue: soldItems.reduce((sum, item) => sum + item.lineTotal, 0),
    };
  }).sort((left, right) => right.orderValue - left.orderValue), [displayOrders, displayProducts]);
  const customers = useMemo(() => {
    const byName = new Map<string, { name: string; orders: number; value: number }>();
    displayOrders.forEach((order) => {
      const name = order.customerName || "Marketplace customer";
      const value = order.items.reduce((sum, item) => sum + item.lineTotal, 0);
      const current = byName.get(name) || { name, orders: 0, value: 0 };
      byName.set(name, { ...current, orders: current.orders + 1, value: current.value + value });
    });
    return [...byName.values()].sort((left, right) => right.value - left.value);
  }, [displayOrders]);

  const createProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const result = await marketplaceApi.createProduct({ ...form, price: Number(form.price), stock: Number(form.stock) });
      setData((current) => current ? { ...current, products: [result.product, ...(current.products || [])] } : current);
      setForm({ name: "", category: "", description: "", price: "", stock: "1", image: "" });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not list this product.");
    } finally {
      setSaving(false);
    }
  };

  const signOut = () => {
    clearMarketplaceSession();
    router.push("/");
  };

  const titles: Record<VendorView, string> = {
    overview: "Shop overview",
    products: "Products",
    inventory: "Inventory",
    orders: "Orders",
    analytics: "Shop analytics",
    customers: "Customers",
  };

  if (loading) return <main className="market-portal-page"><p className="market-state">Loading your seller studio…</p></main>;
  if (!data) return <main className="market-portal-page"><p className="market-error" role="alert">{error || "Your seller dashboard could not be loaded."}</p></main>;
  if (data.user.role !== "vendor") return <main className="market-portal-page"><p className="market-error" role="alert">Your account is not permitted to access this portal.</p></main>;

  const products = displayProducts;
  const orders = displayOrders;
  const orderValue = orders.reduce((sum, order) => sum + order.items.reduce((orderSum, item) => orderSum + item.lineTotal, 0), 0);
  const filteredProducts = products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(productQuery.toLowerCase()));
  const filteredOrders = orders.filter((order) => orderStatus === "All" || order.status === orderStatus);

  return <main className="market-admin-page market-vendor-page">
    <aside className="market-admin-sidebar">
      <a className="market-admin-brand" href="/"><span>Market</span>Hub <small>SELLER</small></a>
      <div className="market-admin-sidebar-label">YOUR SHOP</div>
      <nav aria-label="Seller pages">
        {navigation.map(({ href, label, view: itemView, Icon }) => <a
          key={href}
          className={`market-admin-nav-link ${view === itemView ? "active" : ""}`}
          href={href}
          aria-current={view === itemView ? "page" : undefined}
        ><Icon size={18} />{label}</a>)}
      </nav>
      <button className="market-admin-signout" type="button" onClick={signOut}><LogOut size={17} /> Sign out</button>
    </aside>
    <section className="market-admin-workspace">
      <header className="market-admin-topbar">
        <div><span className="market-eyebrow">SELLER STUDIO</span><h1>{titles[view]}</h1></div>
        <div className="market-admin-identity"><strong>{data.user.name}</strong><span>{data.user.email}</span></div>
      </header>
      {error && <p className="market-error" role="alert">{error}</p>}
      {data.user.vendorStatus !== "approved" && <section className="market-review-note"><strong>Seller application {data.user.vendorStatus}.</strong><p>An administrator must approve your shop before products can be published.</p></section>}
      {showPreviewData && <p className="market-vendor-preview-note">Sample dashboard data is shown because this account has no listings or orders yet. It is illustrative only; no sample order was charged.</p>}
      {view === "overview" && <>
        <section className="market-vendor-welcome">
          <div><span>YOUR SHOP AT A GLANCE</span><h2>Welcome to your shop, {data.user.name}</h2><p>Keep your listings fresh, stay on top of orders, and see what customers love.</p><div><a className="market-button market-button-primary" href="/vendor/products">Manage products</a><a className="market-button market-button-secondary" href="/">View marketplace</a></div></div>
          <span className="market-vendor-welcome-mark"><ShoppingBag size={36} /></span>
        </section>
        <div className="market-admin-metrics market-vendor-metrics">
          {[
            ["Product listings", products.length],
            ["Orders received", orders.length],
            ["Order value", money(orderValue)],
            ["Low-stock products", products.filter((product) => product.stock < 5).length],
          ].map(([label, value]) => <article className="market-admin-metric" key={label}><span>{label}</span><strong>{value}</strong></article>)}
        </div>
        <div className="market-admin-charts">
          <VendorChart title="Orders over the last six months" values={months.map(({ label, orders: count }) => ({ label, value: count }))} formatValue={(value) => String(value)} />
          <VendorChart title="Order value by month" values={months.map(({ label, value }) => ({ label, value }))} formatValue={money} />
        </div>
        <VendorPieChart title="Order status mix" segments={["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"].map((status) => ({ label: status, value: orders.filter((order) => order.status === status).length }))} />
        <section className="market-admin-panel market-vendor-featured"><div className="market-admin-panel-heading"><h2>Featured listings</h2><a href="/vendor/products">View all products</a></div>
          <div className="market-vendor-featured-grid">{performance.slice(0, 4).map((product) => <article className="market-vendor-featured-card" key={product.id}>
            <div className="market-vendor-featured-image">{product.image ? <img src={product.image} alt="" /> : <Package size={28} />}</div>
            <div><small>{product.category}</small><strong>{product.name}</strong><span><b>{money(product.price)}</b>{product.stock} in stock</span></div>
          </article>)}</div>
        </section>
        <section className="market-admin-panel"><div className="market-admin-panel-heading"><h2>Recent orders</h2><a href="/vendor/orders">View all</a></div>
          {orders.length ? orders.slice(0, 5).map((order) => <article className="market-vendor-order-row" key={order.id}><div><strong>{order.orderNumber}</strong><span>{order.items.map((item) => `${item.productName} × ${item.quantity}`).join(", ")}</span></div><span className="market-status">{order.status}</span><strong>{money(order.items.reduce((sum, item) => sum + item.lineTotal, 0))}</strong></article>) : <p className="market-state">Orders for your shop will appear here after checkout.</p>}
        </section>
      </>}
      {view === "products" && <>
        <section className="market-admin-panel"><h2>Your listings ({products.length})</h2>
          <label className="market-vendor-search">Search products<input value={productQuery} onChange={(event) => { setProductQuery(event.target.value); setProductPage(1); }} placeholder="Product name or category" /></label>
          {filteredProducts.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Price</th><th>Status</th></tr></thead><tbody>
            {filteredProducts.slice((productPage - 1) * pageSize, productPage * pageSize).map((product) => <tr key={product.id}><td><span className="market-admin-product">{product.image ? <img src={product.image} alt="" /> : <Package size={20} />}<strong>{product.name}</strong></span></td><td>{product.category}</td><td>{product.stock}</td><td>{money(product.price)}</td><td><span className="market-status">{product.status}</span></td></tr>)}
          </tbody></table></div> : <p className="market-state">{products.length ? "No products match your search." : "Your product listings will appear here."}</p>}
          <PortalPagination page={productPage} pageSize={pageSize} total={filteredProducts.length} onChange={setProductPage} />
        </section>
        {data.user.vendorStatus === "approved" && <section className="market-admin-panel"><h2>List a product</h2><form className="market-form market-vendor-product-form" onSubmit={createProduct}>
          <label>Product name<input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} required minLength={2} maxLength={120} /></label>
          <label>Category<input value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} required maxLength={80} /></label>
          <label>Description<textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} required minLength={10} maxLength={1200} rows={3} /></label>
          <div className="market-form-pair"><label>Price (USD)<input type="number" value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} required min="0.01" step="0.01" /></label><label>Stock<input type="number" value={form.stock} onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))} required min="0" max="100000" /></label></div>
          <label>Image URL (optional)<input type="url" value={form.image} onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))} placeholder="https://" /></label>
          <button className="market-button market-button-primary" disabled={saving}>{saving ? "Saving…" : "Publish product"}</button>
        </form></section>}
      </>}
      {view === "inventory" && <>
        <div className="market-admin-metrics market-vendor-metrics">
          {[
            ["Units on hand", products.reduce((sum, product) => sum + product.stock, 0)],
            ["Low stock", products.filter((product) => product.stock > 0 && product.stock < 5).length],
            ["Out of stock", products.filter((product) => product.stock === 0).length],
            ["Active listings", products.filter((product) => product.status === "active").length],
          ].map(([label, value]) => <article className="market-admin-metric" key={label}><span>{label}</span><strong>{value}</strong></article>)}
        </div>
        <div className="market-admin-charts">
          <section className="market-admin-panel"><h2>Stock levels</h2>
            {products.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Product</th><th>Available units</th><th>Status</th></tr></thead><tbody>
              {products.slice((inventoryPage - 1) * pageSize, inventoryPage * pageSize).map((product) => <tr key={product.id}><td>{product.name}</td><td>{product.stock}</td><td><span className="market-status">{product.stock === 0 ? "Out of stock" : product.stock < 5 ? "Low stock" : "In stock"}</span></td></tr>)}
            </tbody></table></div> : <p className="market-state">Inventory will appear here after products are listed.</p>}
            <PortalPagination page={inventoryPage} pageSize={pageSize} total={products.length} onChange={setInventoryPage} />
          </section>
          <VendorPieChart title="Inventory health" segments={[
            { label: "In stock", value: products.filter((product) => product.stock >= 5).length },
            { label: "Low stock", value: products.filter((product) => product.stock > 0 && product.stock < 5).length },
            { label: "Out of stock", value: products.filter((product) => product.stock === 0).length },
          ]} />
        </div>
      </>}
      {view === "orders" && <section className="market-admin-panel"><h2>Orders ({filteredOrders.length} of {orders.length})</h2>
        <label className="market-vendor-search">Filter by status<select className="market-select" value={orderStatus} onChange={(event) => { setOrderStatus(event.target.value); setOrderPage(1); }}><option>All</option>{[...new Set(orders.map((order) => order.status))].map((status) => <option key={status}>{status}</option>)}</select></label>
        {filteredOrders.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Order</th><th>Items</th><th>Order value</th><th>Payment</th><th>Status</th></tr></thead><tbody>
          {filteredOrders.slice((orderPage - 1) * pageSize, orderPage * pageSize).map((order) => <tr key={order.id}><td>{order.orderNumber}</td><td>{order.items.map((item) => `${item.productName} × ${item.quantity}`).join(", ")}</td><td>{money(order.items.reduce((sum, item) => sum + item.lineTotal, 0))}</td><td>{order.paymentStatus}</td><td><span className="market-status">{order.status}</span></td></tr>)}
        </tbody></table></div> : <p className="market-state">Orders for your shop will appear here after checkout.</p>}
        <PortalPagination page={orderPage} pageSize={pageSize} total={filteredOrders.length} onChange={setOrderPage} />
      </section>}
      {view === "analytics" && <>
        <div className="market-admin-charts">
          <VendorChart title="Orders over the last six months" values={months.map(({ label, orders: count }) => ({ label, value: count }))} formatValue={(value) => String(value)} />
          <VendorChart title="Order value by month" values={months.map(({ label, value }) => ({ label, value }))} formatValue={money} />
        </div>
        <div className="market-admin-charts">
          <VendorPieChart title="Product sales mix" segments={performance.map((product) => ({ label: product.name, value: product.unitsSold }))} />
          <VendorPieChart title="Order status mix" segments={["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"].map((status) => ({ label: status, value: orders.filter((order) => order.status === status).length }))} />
        </div>
        <section className="market-admin-panel"><h2>Product performance</h2>
          {performance.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Product</th><th>Units sold</th><th>Order value</th><th>Stock</th></tr></thead><tbody>
            {performance.map((product) => <tr key={product.id}><td>{product.name}</td><td>{product.unitsSold}</td><td>{money(product.orderValue)}</td><td>{product.stock}</td></tr>)}
          </tbody></table></div> : <p className="market-state">Add products to start tracking shop performance.</p>}
        </section>
      </>}
      {view === "customers" && <section className="market-admin-panel"><h2>Shop customers ({customers.length})</h2>
        {customers.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Customer</th><th>Orders</th><th>Order value</th></tr></thead><tbody>
          {customers.slice((customerPage - 1) * pageSize, customerPage * pageSize).map((customer) => <tr key={customer.name}><td>{customer.name}</td><td>{customer.orders}</td><td>{money(customer.value)}</td></tr>)}
        </tbody></table></div> : <p className="market-state">Customer activity will appear here after orders are placed.</p>}
        <PortalPagination page={customerPage} pageSize={pageSize} total={customers.length} onChange={setCustomerPage} />
      </section>}
      <footer className="market-vendor-footer"><span>MarketHub Seller Studio</span><span>Analytics reflect orders returned by your marketplace API.</span><a href="/">Visit marketplace</a></footer>
    </section>
  </main>;
}
