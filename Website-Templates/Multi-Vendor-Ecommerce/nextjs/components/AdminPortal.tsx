"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  LogOut,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import { PortalPagination } from "./PortalControls";
import {
  clearMarketplaceSession,
  getMarketplaceSession,
  marketplaceApi,
  type MarketDashboard,
  type MarketOrder,
} from "../lib/marketplaceApi";

type AdminView = "overview" | "analytics" | "vendors" | "products" | "orders" | "users";

const navigation: Array<{ href: string; label: string; view: AdminView; Icon: typeof LayoutDashboard }> = [
  { href: "/admin", label: "Overview", view: "overview", Icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Analytics", view: "analytics", Icon: BarChart3 },
  { href: "/admin/vendors", label: "Vendors", view: "vendors", Icon: Store },
  { href: "/admin/products", label: "Products", view: "products", Icon: Boxes },
  { href: "/admin/orders", label: "Orders", view: "orders", Icon: ShoppingCart },
  { href: "/admin/users", label: "Users", view: "users", Icon: Users },
];

const orderStatuses = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled", "Inventory review", "Payment failed", "Payment expired"];

function SalesChart({
  title,
  values,
  formatValue,
}: {
  title: string;
  values: Array<{ label: string; value: number }>;
  formatValue: (value: number) => string;
}) {
  const maximum = Math.max(1, ...values.map((entry) => entry.value));
  return <section className="market-admin-panel market-chart-panel">
    <h2><BarChart3 size={18} /> {title}</h2>
    <svg className="market-admin-chart" viewBox="0 0 620 230" role="img" aria-label={title}>
      {[0, 1, 2, 3].map((line) => {
        const y = 28 + line * 48;
        return <line key={line} x1="30" x2="610" y1={y} y2={y} className="market-chart-gridline" />;
      })}
      {values.map((entry, index) => {
        const x = 56 + index * 92;
        const height = Math.max(3, (entry.value / maximum) * 132);
        const y = 172 - height;
        return <g key={entry.label}>
          <title>{`${entry.label}: ${formatValue(entry.value)}`}</title>
          <rect x={x} y={y} width="42" height={height} rx="6" className="market-chart-bar" />
          <text x={x + 21} y="197" textAnchor="middle" className="market-chart-label">{entry.label}</text>
          <text x={x + 21} y={Math.max(18, y - 8)} textAnchor="middle" className="market-chart-value">{formatValue(entry.value)}</text>
        </g>;
      })}
    </svg>
    {!values.some((entry) => entry.value > 0) && <p className="market-chart-empty">Order activity will appear here as orders are created.</p>}
  </section>;
}

function AdminPieChart({ title, segments }: { title: string; segments: Array<{ label: string; value: number }> }) {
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

export default function AdminPortal({ view }: { view: AdminView }) {
  const router = useRouter();
  const pathname = usePathname();
  const [data, setData] = useState<MarketDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState("");
  const [vendorQuery, setVendorQuery] = useState("");
  const [productQuery, setProductQuery] = useState("");
  const [orderQuery, setOrderQuery] = useState("");
  const [userQuery, setUserQuery] = useState("");
  const [applicationVendor, setApplicationVendor] = useState<NonNullable<MarketDashboard["vendors"]>[number] | null>(null);
  const [vendorPage, setVendorPage] = useState(1);
  const [productPage, setProductPage] = useState(1);
  const [orderPage, setOrderPage] = useState(1);
  const [userPage, setUserPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    let active = true;
    const session = getMarketplaceSession();
    if (!session?.token || session.user.role !== "admin") {
      router.replace(`/login?redirect=${encodeURIComponent(pathname || "/admin")}`);
      return () => { active = false; };
    }

    marketplaceApi.adminDashboard()
      .then((result) => { if (active) setData(result); })
      .catch((requestError: Error & { status?: number }) => {
        if (!active) return;
        setError(requestError.message);
        if (requestError.status === 401) {
          clearMarketplaceSession();
          router.replace(`/login?redirect=${encodeURIComponent(pathname || "/admin")}`);
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [pathname, router]);

  const monthlyActivity = useMemo(() => Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const monthOrders = (data?.orders || []).filter((order) => order.createdAt?.startsWith(monthKey));
    return {
      label: date.toLocaleString("en", { month: "short" }),
      orders: monthOrders.length,
      revenue: monthOrders.filter((order) => order.paymentStatus === "Paid").reduce((total, order) => total + order.total, 0),
    };
  }), [data?.orders]);

  const updateVendor = async (vendorId: string, status: "approved" | "rejected") => {
    setSavingId(vendorId);
    setError("");
    try {
      const result = await marketplaceApi.updateVendorStatus(vendorId, status);
      setData((current) => current ? {
        ...current,
        vendors: (current.vendors || []).map((vendor) => vendor.id === vendorId ? result.vendor : vendor),
        metrics: current.metrics ? {
          ...current.metrics,
          pendingVendors: Math.max(0, current.metrics.pendingVendors - (current.vendors?.find((vendor) => vendor.id === vendorId)?.vendorStatus === "pending" ? 1 : 0)),
        } : undefined,
      } : current);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not update the vendor.");
    } finally {
      setSavingId("");
    }
  };

  const updateAccount = async (userId: string, status: "active" | "suspended") => {
    setSavingId(userId);
    setError("");
    try {
      const result = await marketplaceApi.updateAccountStatus(userId, status);
      setData((current) => current ? {
        ...current,
        users: (current.users || []).map((user) => user.id === userId ? result.user : user),
        vendors: (current.vendors || []).map((vendor) => vendor.id === userId ? result.user : vendor),
      } : current);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not update the account.");
    } finally {
      setSavingId("");
    }
  };

  const updateOrder = async (orderId: string, status: string) => {
    setSavingId(orderId);
    setError("");
    try {
      const result = await marketplaceApi.updateOrderStatus(orderId, status);
      setData((current) => current ? {
        ...current,
        orders: current.orders.map((order) => order.id === orderId ? result.order : order),
      } : current);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not update the order.");
    } finally {
      setSavingId("");
    }
  };

  const signOut = () => {
    clearMarketplaceSession();
    router.push("/");
  };

  const title = navigation.find((item) => item.view === view)?.label || "Overview";
  const money = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
  const vendors = (data?.vendors || []).filter((vendor) => `${vendor.name} ${vendor.email} ${vendor.application?.shopName || ""} ${vendor.vendorStatus || ""}`.toLowerCase().includes(vendorQuery.toLowerCase()));
  const products = (data?.products || []).filter((product) => `${product.name} ${product.seller} ${product.category}`.toLowerCase().includes(productQuery.toLowerCase()));
  const orders = (data?.orders || []).filter((order) => `${order.orderNumber} ${order.customerName} ${order.status} ${order.paymentStatus}`.toLowerCase().includes(orderQuery.toLowerCase()));
  const users = (data?.users || []).filter((user) => `${user.name} ${user.email} ${user.role} ${user.vendorStatus || ""} ${user.accountStatus || "active"}`.toLowerCase().includes(userQuery.toLowerCase()));

  return <main className="market-admin-page">
    <aside className="market-admin-sidebar">
      <Link className="market-admin-brand" href="/"><span>Market</span>Hub <small>ADMIN</small></Link>
      <div className="market-admin-sidebar-label">WORKSPACE</div>
      <nav aria-label="Admin pages">
        {navigation.map(({ href, label, view: itemView, Icon }) => <Link
          key={href}
          className={`market-admin-nav-link ${view === itemView ? "active" : ""}`}
          href={href}
          aria-current={view === itemView ? "page" : undefined}
        ><Icon size={18} />{label}</Link>)}
      </nav>
      <button className="market-admin-signout" type="button" onClick={signOut}><LogOut size={17} /> Sign out</button>
    </aside>
    <section className="market-admin-workspace">
      <header className="market-admin-topbar">
        <div><span className="market-eyebrow">MARKETPLACE OPERATIONS</span><h1>{title}</h1></div>
        <div className="market-admin-identity"><strong>{data?.user.name || "Administrator"}</strong><span>{data?.user.email || ""}</span></div>
      </header>
      {error && <p className="market-error" role="alert">{error}</p>}
      {loading && <p className="market-state" role="status">Loading marketplace data…</p>}
      {!loading && !data && !error && <p className="market-error" role="alert">The administrator dashboard could not be loaded.</p>}
      {!loading && data && <>
        {view === "overview" && <>
          <div className="market-admin-metrics">
            {[
              ["Customers", data.metrics?.customers ?? 0],
              ["Vendors", data.metrics?.vendors ?? 0],
              ["Products", data.metrics?.products ?? 0],
              ["Orders", data.metrics?.orders ?? 0],
              ["Pending vendors", data.metrics?.pendingVendors ?? 0],
              ["Order value", money(data.metrics?.orderValue ?? 0)],
            ].map(([label, value]) => <article className="market-admin-metric" key={label}><span>{label}</span><strong>{value}</strong></article>)}
          </div>
          <div className="market-admin-charts">
            <SalesChart title="Orders over the last six months" values={monthlyActivity.map(({ label, orders }) => ({ label, value: orders }))} formatValue={(value) => String(value)} />
            <SalesChart title="Verified revenue by month" values={monthlyActivity.map(({ label, revenue }) => ({ label, value: revenue }))} formatValue={money} />
          </div>
          <section className="market-admin-panel"><div className="market-admin-panel-heading"><h2>Pending vendor applications</h2><Link href="/admin/vendors">Manage vendors</Link></div>
            {(data.vendors || []).filter((vendor) => vendor.vendorStatus === "pending").length
              ? (data.vendors || []).filter((vendor) => vendor.vendorStatus === "pending").map((vendor) => <VendorRow key={vendor.id} vendor={vendor} saving={savingId === vendor.id} onReview={setApplicationVendor} onAccountUpdate={updateAccount} />)
              : <p className="market-state">No vendor applications need review.</p>}
          </section>
        </>}
        {view === "analytics" && <>
          <div className="market-admin-metrics">
            {[
              ["Orders", data.metrics?.orders ?? 0],
              ["Order value", money(data.metrics?.orderValue ?? 0)],
              ["Pending orders", data.metrics?.pendingOrders ?? 0],
              ["Pending vendors", data.metrics?.pendingVendors ?? 0],
            ].map(([label, value]) => <article className="market-admin-metric" key={label}><span>{label}</span><strong>{value}</strong></article>)}
          </div>
          <div className="market-admin-charts">
            <SalesChart title="Orders over the last six months" values={monthlyActivity.map(({ label, orders }) => ({ label, value: orders }))} formatValue={(value) => String(value)} />
            <SalesChart title="Verified revenue by month" values={monthlyActivity.map(({ label, revenue }) => ({ label, value: revenue }))} formatValue={money} />
          </div>
          <AdminPieChart title="Order status mix" segments={[...new Set(data.orders.map((order) => order.status))].map((status) => ({ label: status, value: data.orders.filter((order) => order.status === status).length }))} />
          <section className="market-admin-panel"><h2>Order status breakdown</h2>
            {data.orders.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Status</th><th>Orders</th><th>Share</th></tr></thead><tbody>
              {[...new Set(data.orders.map((order) => order.status))].map((status) => {
                const count = data.orders.filter((order) => order.status === status).length;
                return <tr key={status}><td><span className="market-status">{status}</span></td><td>{count}</td><td>{Math.round(count / data.orders.length * 100)}%</td></tr>;
              })}
            </tbody></table></div> : <p className="market-state">Order analytics will appear here after the first checkout.</p>}
          </section>
        </>}
        {view === "vendors" && <section className="market-admin-panel"><h2>Vendors ({vendors.length})</h2>
          <label className="market-admin-search">Search vendors<input value={vendorQuery} onChange={(event) => { setVendorQuery(event.target.value); setVendorPage(1); }} placeholder="Name, email, shop, or status" /></label>
          {vendors.length
            ? vendors.slice((vendorPage - 1) * pageSize, vendorPage * pageSize).map((vendor) => <VendorRow key={vendor.id} vendor={vendor} saving={savingId === vendor.id} onReview={setApplicationVendor} onAccountUpdate={updateAccount} />)
            : <p className="market-state">No vendors have registered yet.</p>}
          <PortalPagination page={vendorPage} pageSize={pageSize} total={vendors.length} onChange={setVendorPage} />
        </section>}
        {view === "products" && <section className="market-admin-panel"><h2>Products ({products.length})</h2>
          <label className="market-admin-search">Search products<input value={productQuery} onChange={(event) => { setProductQuery(event.target.value); setProductPage(1); }} placeholder="Product, seller, or category" /></label>
          <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Product</th><th>Seller</th><th>Category</th><th>Stock</th><th>Price</th><th>Status</th></tr></thead><tbody>
            {products.slice((productPage - 1) * pageSize, productPage * pageSize).map((product) => <tr key={product.id}><td><span className="market-admin-product">{product.image ? <img src={product.image} alt="" /> : <Boxes size={20} />}<strong>{product.name}</strong></span></td><td>{product.seller}</td><td>{product.category}</td><td>{product.stock}</td><td>{money(product.price)}</td><td><span className="market-status">{product.status}</span></td></tr>)}
          </tbody></table></div>
          {!products.length && <p className="market-state">{data.products?.length ? "No products match your search." : "No marketplace products are available."}</p>}
          <PortalPagination page={productPage} pageSize={pageSize} total={products.length} onChange={setProductPage} />
        </section>}
        {view === "orders" && <section className="market-admin-panel"><h2>Orders ({orders.length})</h2>
          <label className="market-admin-search">Search orders<input value={orderQuery} onChange={(event) => { setOrderQuery(event.target.value); setOrderPage(1); }} placeholder="Order number, customer, or status" /></label>
          {orders.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>
            {orders.slice((orderPage - 1) * pageSize, orderPage * pageSize).map((order: MarketOrder) => <tr key={order.id}><td>{order.orderNumber}</td><td>{order.customerName}</td><td>{order.items.length}</td><td>{money(order.total)}</td><td>{order.paymentStatus}</td><td><select className="market-select" aria-label={`Update ${order.orderNumber} status`} value={order.status} disabled={savingId === order.id} onChange={(event) => void updateOrder(order.id, event.target.value)}>{orderStatuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}
          </tbody></table></div> : <p className="market-state">Orders will appear here after checkout.</p>}
          <PortalPagination page={orderPage} pageSize={pageSize} total={orders.length} onChange={setOrderPage} />
        </section>}
        {view === "users" && <section className="market-admin-panel"><h2>Marketplace users ({users.length})</h2>
          <label className="market-admin-search">Search users<input value={userQuery} onChange={(event) => { setUserQuery(event.target.value); setUserPage(1); }} placeholder="Name, email, role, or status" /></label>
          {users.length ? <div className="market-admin-table-wrap"><table className="market-admin-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Seller status</th><th>Account</th><th>Action</th></tr></thead><tbody>
            {users.slice((userPage - 1) * pageSize, userPage * pageSize).map((user) => <tr key={user.id}><td>{user.name}</td><td>{user.email}</td><td><span className="market-status">{user.role}</span></td><td>{user.role === "vendor" ? user.vendorStatus : "—"}</td><td><span className={`market-status ${user.accountStatus === "suspended" ? "suspended" : ""}`}>{user.accountStatus || "active"}</span></td><td>{user.role === "admin" ? "—" : <button className={`market-account-action ${user.accountStatus === "suspended" ? "activate" : ""}`} type="button" disabled={savingId === user.id} onClick={() => void updateAccount(user.id, user.accountStatus === "suspended" ? "active" : "suspended")}>{savingId === user.id ? "Saving…" : user.accountStatus === "suspended" ? "Reactivate" : "Suspend"}</button>}</td></tr>)}
          </tbody></table></div> : <p className="market-state">No user accounts are available.</p>}
          <PortalPagination page={userPage} pageSize={pageSize} total={users.length} onChange={setUserPage} />
        </section>}
      </>}
      {applicationVendor && <div className="market-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setApplicationVendor(null); }}>
        <section className="market-application-dialog" role="dialog" aria-modal="true" aria-labelledby="market-application-title">
          <button className="market-dialog-close" type="button" aria-label="Close application" onClick={() => setApplicationVendor(null)}>×</button>
          <span className="market-eyebrow">SELLER APPLICATION</span>
          <h2 id="market-application-title">{applicationVendor.application?.shopName || applicationVendor.name}</h2>
          <dl>
            <div><dt>Applicant</dt><dd>{applicationVendor.name} · {applicationVendor.email}</dd></div>
            <div><dt>Category</dt><dd>{applicationVendor.application?.category || "Not provided"}</dd></div>
            <div><dt>Location</dt><dd>{applicationVendor.application?.location || "Not provided"}</dd></div>
            <div><dt>About the shop</dt><dd>{applicationVendor.application?.story || "No application details provided."}</dd></div>
            {applicationVendor.application?.website && <div><dt>Website</dt><dd><a href={applicationVendor.application.website} target="_blank" rel="noreferrer">{applicationVendor.application.website}</a></dd></div>}
          </dl>
          <div className="market-dialog-actions">
            {applicationVendor.vendorStatus !== "approved" && <button className="market-admin-approve" type="button" disabled={savingId === applicationVendor.id} onClick={() => { void updateVendor(applicationVendor.id, "approved"); setApplicationVendor(null); }}>Approve application</button>}
            {applicationVendor.vendorStatus === "pending" && <button className="market-admin-reject" type="button" disabled={savingId === applicationVendor.id} onClick={() => { void updateVendor(applicationVendor.id, "rejected"); setApplicationVendor(null); }}>Reject application</button>}
            {applicationVendor.vendorStatus === "approved" && <button className="market-admin-reject" type="button" disabled={savingId === applicationVendor.id} onClick={() => { void updateAccount(applicationVendor.id, applicationVendor.accountStatus === "suspended" ? "active" : "suspended"); setApplicationVendor(null); }}>{applicationVendor.accountStatus === "suspended" ? "Reactivate account" : "Suspend account"}</button>}
          </div>
        </section>
      </div>}
    </section>
  </main>;
}

function VendorRow({
  vendor,
  saving,
  onReview,
  onAccountUpdate,
}: {
  vendor: NonNullable<MarketDashboard["vendors"]>[number];
  saving: boolean;
  onReview: (vendor: NonNullable<MarketDashboard["vendors"]>[number]) => void;
  onAccountUpdate: (vendorId: string, status: "active" | "suspended") => void;
}) {
  return <article className="market-admin-vendor-row">
    <div><strong>{vendor.application?.shopName || vendor.name}</strong><span>{vendor.name} · {vendor.email}</span></div>
    <span className="market-status">{vendor.vendorStatus || "unknown"}</span>
    <div className="market-admin-vendor-actions">
      <button className="market-application-view-button" type="button" disabled={saving} onClick={() => onReview(vendor)}>View application</button>
      {vendor.vendorStatus === "approved" && <button className={`market-account-action ${vendor.accountStatus === "suspended" ? "activate" : ""}`} type="button" disabled={saving} onClick={() => onAccountUpdate(vendor.id, vendor.accountStatus === "suspended" ? "active" : "suspended")}>{saving ? "Saving…" : vendor.accountStatus === "suspended" ? "Reactivate" : "Suspend"}</button>}
    </div>
  </article>;
}
