import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL, apiUrl } from "@/lib/api";

type AdminDashboardProps = { navigate: (page: string) => void };
type Menu = "Dashboard" | "Orders" | "Products" | "Customers" | "Inventory" | "Delivery" | "Returns & Refunds" | "Analytics";
type AdminOrder = {
  id: number;
  order_number: string;
  created_at: string;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
  total_amount: number;
  status: string;
  payment_method: string;
  payment_status: string;
  items: { product_id: number; name: string; quantity: number; price: number }[];
};
type Overview = {
  total_orders: number;
  paid_revenue: number;
  cod_outstanding: number;
  customers: number;
  products: number;
  low_stock: number;
  stock_units: number;
  delivery: Record<string, number>;
};
type AdminProduct = { id: number; name: string; category: string; price: number; stock: number };
type AdminCustomer = { id: number; name: string; email: string; phone: string; orders: number };
type OrderChanges = { status?: string; payment_status?: string };

const menus: Menu[] = ["Dashboard", "Orders", "Products", "Customers", "Inventory", "Delivery", "Returns & Refunds", "Analytics"];
const orderStatuses = [
  ["PENDING", "Pending"],
  ["CONFIRMED", "Confirmed"],
  ["PROCESSING", "Processing"],
  ["SHIPPED", "Shipped"],
  ["OUT_FOR_DELIVERY", "Out for delivery"],
  ["DELIVERED", "Delivered"],
  ["CANCELLED", "Cancelled"],
];
const paymentStatuses = [["PENDING", "Pending"], ["PAID", "Paid"], ["FAILED", "Failed"], ["REFUNDED", "Refunded"]];
const money = (amount: number) => `₹${Number(amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const displayStatus = (status: string) => status.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (letter: string) => letter.toUpperCase());

async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(apiUrl(path), {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw Object.assign(new Error(data.error || "Unable to load admin data."), { status: response.status });
  }
  return data as T;
}

export default function AdminDashboard({ navigate }: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<Menu>("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [overview, setOverview] = useState<Overview | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);

  const loadDashboard = useCallback(async () => {
    const [summary, orderData, productData, customerData] = await Promise.all([
      adminRequest<Overview>("/api/orders/admin/overview/"),
      adminRequest<{ orders: AdminOrder[] }>("/api/orders/admin/orders/"),
      adminRequest<{ products: AdminProduct[] }>("/api/orders/admin/products/"),
      adminRequest<{ customers: AdminCustomer[] }>("/api/orders/admin/customers/"),
    ]);
    setOverview(summary);
    setOrders(orderData.orders);
    setProducts(productData.products);
    setCustomers(customerData.customers);
  }, []);

  useEffect(() => {
    let active = true;
    const initialize = async () => {
      try {
        await adminRequest("/api/accounts/admin-session/");
        await loadDashboard();
      } catch (loadError) {
        const status = (loadError as Error & { status?: number }).status;
        if (status === 401 || status === 403) {
          navigate("admin-login");
        } else if (active) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load admin dashboard.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void initialize();
    return () => { active = false; };
  }, [loadDashboard, navigate]);

  const updateOrder = async (orderId: number, changes: OrderChanges) => {
    try {
      const csrf = await adminRequest<{ csrfToken: string }>("/api/accounts/csrf/");
      await adminRequest(`/api/orders/admin/orders/${orderId}/`, {
        method: "POST",
        headers: { "X-CSRFToken": csrf.csrfToken },
        body: JSON.stringify(changes),
      });
      setError("");
      await loadDashboard();
    } catch (updateError) {
      const status = (updateError as Error & { status?: number }).status;
      if (status === 401 || status === 403) navigate("admin-login");
      setError(updateError instanceof Error ? updateError.message : "Unable to update this order.");
    }
  };

  const logout = async () => {
    try {
      const csrf = await adminRequest<{ csrfToken: string }>("/api/accounts/csrf/");
      await adminRequest("/api/accounts/admin-session/", {
        method: "POST",
        headers: { "X-CSRFToken": csrf.csrfToken },
        body: "{}",
      });
      navigate("admin-login");
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : "Unable to sign out.");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Checking admin access…</div>;
  if (!overview) return <div role="alert" className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-red-800">{error || "Admin dashboard unavailable."}<button onClick={() => navigate("home")} className="underline">Back to store</button></div>;

  const content = () => {
    switch (activeMenu) {
      case "Dashboard": return <DashboardContent overview={overview} orders={orders.slice(0, 6)} />;
      case "Orders": return <OrdersContent orders={orders} onUpdate={updateOrder} />;
      case "Products": return <ProductsContent products={products} />;
      case "Customers": return <CustomersContent customers={customers} />;
      case "Inventory": return <InventoryContent products={products} />;
      case "Delivery": return <DeliveryContent overview={overview} orders={orders} onUpdate={updateOrder} />;
      case "Returns & Refunds": return <ReturnsContent />;
      case "Analytics": return <AnalyticsContent overview={overview} />;
    }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#F7F1E8", color: "#26221E" }}>
      {sidebarOpen && <button aria-label="Close menu" className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed lg:static z-40 top-0 left-0 h-screen w-64 border-r transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`} style={{ backgroundColor: "#F7F1E8", borderColor: "#E9DED0" }}>
        <div className="h-full flex flex-col">
          <div className="px-7 py-7 border-b" style={{ borderColor: "#E9DED0" }}>
            <p className="text-xs tracking-[0.35em]" style={{ color: "#B59663" }}>RIMEORA</p>
            <p className="text-[10px] tracking-[0.2em] mt-2 opacity-50">ADMIN PANEL</p>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-1">
            {menus.map((menu) => <button key={menu} onClick={() => { setActiveMenu(menu); setSidebarOpen(false); }} className="w-full text-left px-4 py-3 text-xs tracking-[0.08em]" style={{ backgroundColor: activeMenu === menu ? "#26221E" : "transparent", color: activeMenu === menu ? "#F7F1E8" : "#26221E" }}>{menu}</button>)}
          </nav>
          <div className="p-4 border-t space-y-2" style={{ borderColor: "#E9DED0" }}>
            <button onClick={() => navigate("home")} className="w-full px-4 py-3 text-xs tracking-[0.12em] border" style={{ borderColor: "#B59663" }}>VIEW STORE</button>
            <button onClick={logout} className="w-full px-4 py-3 text-xs tracking-[0.12em] border" style={{ borderColor: "#B59663" }}>SIGN OUT</button>
          </div>
        </div>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="h-20 border-b flex items-center justify-between px-5 sm:px-8" style={{ borderColor: "#E9DED0" }}>
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-xl" aria-label="Open menu">☰</button>
            <div><p className="text-[10px] tracking-[0.25em] opacity-50">RIMEORA ADMINISTRATION</p><h1 className="text-xl sm:text-2xl mt-1" style={{ fontFamily: "var(--font-serif)" }}>{activeMenu}</h1></div>
          </div>
          <span className="w-10 h-10 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: "#26221E", color: "#F7F1E8" }}>A</span>
        </header>
        <main className="p-5 sm:p-8 max-w-[1600px] mx-auto">
          {error && <p role="alert" className="mb-4 text-sm text-red-800">{error}</p>}
          {content()}
        </main>
      </div>
    </div>
  );
}

function DashboardContent({ overview, orders }: { overview: Overview; orders: AdminOrder[] }) {
  return <>
    <PageHeading eyebrow="RIMEORA ADMINISTRATION" title="Store overview" description="Current orders, sales, customers and stock from your store database." />
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Stat title="PAID REVENUE" value={money(overview.paid_revenue)} />
      <Stat title="TOTAL ORDERS" value={String(overview.total_orders)} />
      <Stat title="COD TO COLLECT" value={money(overview.cod_outstanding)} />
      <Stat title="CUSTOMERS" value={String(overview.customers)} />
      <Stat title="PRODUCTS" value={String(overview.products)} />
      <Stat title="LOW STOCK (5 OR LESS)" value={String(overview.low_stock)} />
      <Stat title="UNITS IN STOCK" value={String(overview.stock_units)} />
    </div>
    <section className="border mt-8 p-6" style={{ borderColor: "#E9DED0" }}>
      <h3 className="text-xs tracking-[0.2em] font-semibold">RECENT ORDERS</h3>
      <OrderTable orders={orders} onUpdate={() => undefined} compact />
    </section>
  </>;
}

function OrdersContent({ orders, onUpdate }: { orders: AdminOrder[]; onUpdate: (id: number, change: OrderChanges) => Promise<void> }) {
  return <><PageHeading eyebrow="ORDER MANAGEMENT" title="Orders" description="Review customer details, payment and delivery status. Changes are saved to the store database." /><OrderTable orders={orders} onUpdate={onUpdate} /></>;
}

function OrderTable({ orders, onUpdate, compact = false }: { orders: AdminOrder[]; onUpdate: (id: number, change: OrderChanges) => void; compact?: boolean }) {
  return <div className="border overflow-x-auto mt-5" style={{ borderColor: "#E9DED0" }}>
    <table className="w-full min-w-[900px] text-left">
      <thead><tr className="border-b text-[10px] tracking-[0.12em]" style={{ borderColor: "#E9DED0" }}>
        <th className="px-4 py-3">ORDER</th><th className="px-4 py-3">CUSTOMER</th><th className="px-4 py-3">ITEMS</th><th className="px-4 py-3">TOTAL</th>{!compact && <><th className="px-4 py-3">PAYMENT</th><th className="px-4 py-3">DELIVERY STATUS</th></>}
      </tr></thead>
      <tbody>{orders.length === 0 ? <tr><td colSpan={compact ? 4 : 6} className="px-4 py-10 text-center text-sm opacity-60">No orders have been placed yet.</td></tr> : orders.map((order) => <tr key={order.id} className="border-b align-top" style={{ borderColor: "#E9DED0" }}>
        <td className="px-4 py-4 text-xs"><strong>{order.order_number}</strong><div className="opacity-60 mt-1">{new Date(order.created_at).toLocaleDateString("en-IN")}</div></td>
        <td className="px-4 py-4 text-xs">{order.customer_name}<div className="opacity-60">{order.phone}</div><div className="opacity-60">{[order.address, order.city, order.state, order.pin].filter(Boolean).join(", ")}</div></td>
        <td className="px-4 py-4 text-xs">{order.items.map((item) => <div key={item.product_id}>{item.name} × {item.quantity}</div>)}</td>
        <td className="px-4 py-4 text-xs">{money(order.total_amount)}<div className="opacity-60">{displayStatus(order.status)}</div></td>
        {!compact && <>
          <td className="px-4 py-4 text-xs"><select aria-label={`Payment status for ${order.order_number}`} value={order.payment_status} onChange={(event) => onUpdate(order.id, { payment_status: event.target.value })} className="border px-2 py-2 bg-transparent">{paymentStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><div className="mt-1 opacity-60">{order.payment_method.toUpperCase()}</div></td>
          <td className="px-4 py-4 text-xs"><select aria-label={`Delivery status for ${order.order_number}`} value={order.status} onChange={(event) => onUpdate(order.id, { status: event.target.value })} className="border px-2 py-2 bg-transparent">{orderStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></td>
        </>}
      </tr>)}</tbody>
    </table>
  </div>;
}

function ProductsContent({ products }: { products: AdminProduct[] }) {
  return <><PageHeading eyebrow="CATALOGUE MANAGEMENT" title="Products" description="Catalogue totals are live. Use the staff-protected product manager to add products or edit their images, prices, categories and stock." />
    <div className="flex flex-wrap gap-3 mb-5"><a href={`${API_BASE_URL}/admin/products/product/`} target="_blank" rel="noreferrer" className="px-5 py-3 text-xs tracking-[0.12em] border" style={{ borderColor: "#26221E" }}>MANAGE PRODUCTS</a><a href={`${API_BASE_URL}/admin/products/product/add/`} target="_blank" rel="noreferrer" className="px-5 py-3 text-xs tracking-[0.12em]" style={{ backgroundColor: "#26221E", color: "#F7F1E8" }}>+ ADD PRODUCT</a></div>
    <ProductTable products={products} /></>;
}

function ProductTable({ products }: { products: AdminProduct[] }) {
  return <DataTable headers={["PRODUCT", "CATEGORY", "PRICE", "STOCK"]} rows={products.map((product) => [product.name, product.category, money(product.price), String(product.stock)])} empty="No catalogue products found." />;
}

function CustomersContent({ customers }: { customers: AdminCustomer[] }) {
  return <><PageHeading eyebrow="CUSTOMER MANAGEMENT" title="Customers" description="Registered customers and order counts from customer accounts." /><DataTable headers={["NAME", "EMAIL", "PHONE", "ORDERS"]} rows={customers.map((customer) => [customer.name || "—", customer.email || "—", customer.phone, String(customer.orders)])} empty="No registered customers found." /></>;
}

function InventoryContent({ products }: { products: AdminProduct[] }) {
  const low = products.filter((product) => product.stock <= 5);
  return <><PageHeading eyebrow="INVENTORY" title="Inventory" description={`${products.length} products; ${low.length} products have five or fewer units available.`} /><ProductTable products={products} /></>;
}

function DeliveryContent({ overview, orders, onUpdate }: { overview: Overview; orders: AdminOrder[]; onUpdate: (id: number, change: OrderChanges) => void }) {
  return <><PageHeading eyebrow="DELIVERY MANAGEMENT" title="Delivery" description="Track and update fulfilment progress for store orders." />
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">{[["PROCESSING", "Processing"], ["SHIPPED", "Shipped"], ["OUT_FOR_DELIVERY", "Out for delivery"], ["DELIVERED", "Delivered"]].map(([key, label]) => <Stat key={key} title={label.toUpperCase()} value={String(overview.delivery[key] || 0)} />)}</div>
    <OrderTable orders={orders.filter((order) => order.status !== "CANCELLED")} onUpdate={onUpdate} /></>;
}

function ReturnsContent() {
  return <><PageHeading eyebrow="CUSTOMER SERVICE" title="Returns & Refunds" description="Returns are not yet recorded as a separate workflow in the store." /><EmptyBox text="No return requests are recorded. Refund payment status can be updated from Orders when processed." /></>;
}

function AnalyticsContent({ overview }: { overview: Overview }) {
  return <><PageHeading eyebrow="BUSINESS ANALYTICS" title="Analytics" description="Verified order and payment totals. Profit is not calculated because supplier cost prices are not stored." />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4"><Stat title="PAID REVENUE" value={money(overview.paid_revenue)} /><Stat title="COD OUTSTANDING" value={money(overview.cod_outstanding)} /><Stat title="TOTAL ORDERS" value={String(overview.total_orders)} /></div>
  </>;
}

function DataTable({ headers, rows, empty }: { headers: string[]; rows: string[][]; empty: string }) {
  return <div className="border overflow-x-auto mt-5" style={{ borderColor: "#E9DED0" }}><table className="w-full min-w-[600px] text-left"><thead><tr className="border-b text-[10px] tracking-[0.12em]" style={{ borderColor: "#E9DED0" }}>{headers.map((header) => <th key={header} className="px-5 py-4">{header}</th>)}</tr></thead><tbody>{rows.length === 0 ? <tr><td colSpan={headers.length} className="px-5 py-10 text-center text-sm opacity-60">{empty}</td></tr> : rows.map((row, rowIndex) => <tr key={rowIndex} className="border-b text-xs" style={{ borderColor: "#E9DED0" }}>{row.map((cell, cellIndex) => <td key={cellIndex} className="px-5 py-4">{cell}</td>)}</tr>)}</tbody></table></div>;
}

function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="mb-8"><p className="text-[10px] tracking-[0.25em]" style={{ color: "#B59663" }}>{eyebrow}</p><h2 className="text-3xl sm:text-4xl mt-2" style={{ fontFamily: "var(--font-serif)" }}>{title}</h2><p className="text-sm opacity-60 mt-2">{description}</p></div>;
}

function Stat({ title, value }: { title: string; value: string }) {
  return <div className="border p-6" style={{ borderColor: "#E9DED0" }}><p className="text-[10px] tracking-[0.18em] opacity-50">{title}</p><p className="text-3xl mt-4" style={{ fontFamily: "var(--font-serif)" }}>{value}</p></div>;
}

function EmptyBox({ text }: { text: string }) {
  return <div className="border p-12 text-center" style={{ borderColor: "#E9DED0" }}><p className="text-sm opacity-60">{text}</p></div>;
}
