import { useEffect, useState } from "react";

type AdminDashboardProps = {
  navigate: (page: string) => void;
};

type Menu =
  | "Dashboard"
  | "Orders"
  | "Products"
  | "Customers"
  | "Inventory"
  | "Delivery"
  | "Returns & Refunds"
  | "Analytics";

export default function AdminDashboard({
  navigate,
}: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<Menu>("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
const [orders, setOrders] = useState<any[]>([]);

useEffect(() => {
  const loadOrders = () => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("rimeora_orders") || "[]"
      );

      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch {
      setOrders([]);
    }
  };

  loadOrders();

  window.addEventListener("ordersUpdated", loadOrders);

  return () => {
    window.removeEventListener("ordersUpdated", loadOrders);
  };
}, []);
  const menuItems: Menu[] = [
    "Dashboard",
    "Orders",
    "Products",
    "Customers",
    "Inventory",
    "Delivery",
    "Returns & Refunds",
    "Analytics",
  ];

  const selectMenu = (menu: Menu) => {
    setActiveMenu(menu);
    setSidebarOpen(false);
  };

  return (
    <div
      className="min-h-screen flex"
      style={{
        backgroundColor: "#F7F1E8",
        color: "#26221E",
      }}
    >
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-screen w-64 border-r transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{
          backgroundColor: "#F7F1E8",
          borderColor: "#E9DED0",
        }}
      >
        <div className="h-full flex flex-col">
          <div
            className="px-7 py-7 border-b"
            style={{ borderColor: "#E9DED0" }}
          >
            <p
              className="text-xs tracking-[0.35em]"
              style={{ color: "#B59663" }}
            >
              RIMEORA
            </p>

            <p className="text-[10px] tracking-[0.2em] mt-2 opacity-50">
              ADMIN PANEL
            </p>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1">
            {menuItems.map((menu) => (
              <button
                key={menu}
                onClick={() => selectMenu(menu)}
                className="w-full text-left px-4 py-3 text-xs tracking-[0.08em]"
                style={{
                  backgroundColor:
                    activeMenu === menu ? "#26221E" : "transparent",
                  color:
                    activeMenu === menu ? "#F7F1E8" : "#26221E",
                }}
              >
                {menu}
              </button>
            ))}
          </nav>

          <div
            className="p-4 border-t"
            style={{ borderColor: "#E9DED0" }}
          >
            <button
              onClick={() => navigate("home")}
              className="w-full px-4 py-3 text-xs tracking-[0.12em] border"
              style={{
                borderColor: "#B59663",
                color: "#26221E",
              }}
            >
              VIEW STORE
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 min-w-0">
        <header
          className="h-20 border-b flex items-center justify-between px-5 sm:px-8"
          style={{ borderColor: "#E9DED0" }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-xl"
            >
              ☰
            </button>

            <div>
              <p className="text-[10px] tracking-[0.25em] opacity-50">
                RIMEORA ADMINISTRATION
              </p>

              <h1
                className="text-xl sm:text-2xl mt-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {activeMenu}
              </h1>
            </div>
          </div>

          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xs"
            style={{
              backgroundColor: "#26221E",
              color: "#F7F1E8",
            }}
          >
            A
          </div>
        </header>

        <main className="p-5 sm:p-8 max-w-[1600px] mx-auto">

          {activeMenu === "Dashboard" && <DashboardContent />}

          {activeMenu === "Orders" && <OrdersContent orders={orders} />}

          {activeMenu === "Products" && <ProductsContent />}

          {activeMenu === "Customers" && <CustomersContent />}

          {activeMenu === "Inventory" && <InventoryContent />}

          {activeMenu === "Delivery" && <DeliveryContent />}

          {activeMenu === "Returns & Refunds" && (
            <ReturnsContent />
          )}

          {activeMenu === "Analytics" && <AnalyticsContent />}

        </main>
      </div>
    </div>
  );
}

/* DASHBOARD */

function DashboardContent() {
  return (
    <>
      <PageHeading
        eyebrow="RIMEORA ADMINISTRATION"
        title="Good to see you."
        description="Here's what's happening with your store today."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Stat title="TOTAL REVENUE" value="₹0" />
        <Stat title="TOTAL ORDERS" value="0" />
        <Stat title="NET PROFIT" value="₹0" />
        <Stat title="PROFIT MARGIN" value="0%" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <Stat title="CUSTOMERS" value="0" />
        <Stat title="PRODUCTS" value="0" />
        <Stat title="LOW STOCK" value="0" />
      </div>

      <section
        className="border mt-8 p-6"
        style={{ borderColor: "#E9DED0" }}
      >
        <p className="text-xs tracking-[0.2em] font-semibold">
          RECENT ORDERS
        </p>

        <p className="text-sm opacity-50 mt-8 text-center">
          No orders available yet.
        </p>
      </section>
    </>
  );
}

/* ORDERS */

function OrdersContent({ orders }: { orders: any[] }) {
  return (
    <>
      <PageHeading
        eyebrow="ORDER MANAGEMENT"
        title="Orders"
        description="Manage customer orders, payments and order status."
      />

      <div
  className="border overflow-x-auto"
  style={{ borderColor: "#E9DED0" }}
>
  <table className="w-full min-w-[1200px] text-left">
    <thead>
      <tr
        className="border-b text-[10px] tracking-[0.15em]"
        style={{ borderColor: "#E9DED0" }}
      >
        <th className="px-6 py-4">ORDER ID</th>
        <th className="px-6 py-4">CUSTOMER</th>
        <th className="px-6 py-4">ADDRESS</th>
        <th className="px-6 py-4">PRODUCT</th>
        <th className="px-6 py-4">SELLING PRICE</th>
        <th className="px-6 py-4">COST PRICE</th>
        <th className="px-6 py-4">PROFIT</th>
        <th className="px-6 py-4">MARGIN</th>
        <th className="px-6 py-4">PAYMENT</th>
        <th className="px-6 py-4">DELIVERY</th>
        <th className="px-6 py-4">ACTION</th>
      </tr>
    </thead>

    <tbody>
  {orders.length === 0 ? (
    <tr>
      <td
        colSpan={10}
        className="px-6 py-14 text-center text-sm opacity-50"
      >
        No orders available yet.
      </td>
    </tr>
  ) : (
    orders.map((order) => {
      const sellingPrice = Number(order.total || 0);
      const costPrice = Number(order.costPrice || 0);
      const profit = Number(
        order.profit ?? sellingPrice - costPrice
      );

      const margin =
        sellingPrice > 0
          ? ((profit / sellingPrice) * 100).toFixed(1)
          : "0";

      return (
        <tr
          key={order.id}
          className="border-b"
          style={{ borderColor: "#E9DED0" }}
        >
          <td className="px-6 py-5 text-xs">
            {order.id}
          </td>

          <td className="px-6 py-5 text-xs">
            {order.customer?.name || "—"}
          </td>

          <td className="px-6 py-5 text-xs">
            {order.customer
              ? `${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pin}`
              : "—"}
          </td>

          <td className="px-6 py-5 text-xs">
            {order.items?.map(
              (item: any, index: number) => (
                <div key={index}>
                  {item.name || "Product"} × {item.quantity || 1}
                </div>
              )
            )}
          </td>

          <td className="px-6 py-5 text-xs">
            ₹{sellingPrice}
          </td>

          <td className="px-6 py-5 text-xs">
            ₹{costPrice}
          </td>

          <td className="px-6 py-5 text-xs">
            ₹{profit}
          </td>

          <td className="px-6 py-5 text-xs">
            {margin}%
          </td>

         <td className="px-6 py-5 text-xs">
  <select
    value={order.paymentStatus || "Pending"}
    onChange={(e) => {
      const updatedOrders = orders.map((item) =>
        item.id === order.id
          ? {
              ...item,
              paymentStatus: e.target.value,
            }
          : item
      );

      localStorage.setItem(
        "rimeora_orders",
        JSON.stringify(updatedOrders)
      );

      window.dispatchEvent(new Event("ordersUpdated"));
    }}
    className="border px-3 py-2 text-xs outline-none"
    style={{
      borderColor: "#E9DED0",
      backgroundColor: "#F7F1E8",
      color: "#26221E",
    }}
  >
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
    <option value="Failed">Failed</option>
    <option value="Refunded">Refunded</option>
  </select>
</td>

          <td className="px-6 py-5 text-xs">
  <select
    value={order.deliveryStatus || "Processing"}
    onChange={(e) => {
      const updatedOrders = orders.map((item) =>
        item.id === order.id
          ? {
              ...item,
              deliveryStatus: e.target.value,
            }
          : item
      );

      localStorage.setItem(
        "rimeora_orders",
        JSON.stringify(updatedOrders)
      );

      window.dispatchEvent(new Event("ordersUpdated"));
    }}
    className="border px-3 py-2 text-xs outline-none"
    style={{
      borderColor: "#E9DED0",
      backgroundColor: "#F7F1E8",
      color: "#26221E",
    }}
  >
    <option value="Processing">Processing</option>
    <option value="Shipped">Shipped</option>
    <option value="Out for Delivery">
      Out for Delivery
    </option>
    <option value="Delivered">Delivered</option>
  </select>
</td>
<td className="px-6 py-5 text-xs">
  {order.deliveryStatus !== "Delivered" &&
  order.deliveryStatus !== "Cancelled" ? (
    <button
      onClick={() => {
        const updatedOrders = orders.map((item) =>
          item.id === order.id
            ? {
                ...item,
                deliveryStatus: "Cancelled",
                paymentStatus:
                  item.paymentStatus === "Paid"
                    ? "Refunded"
                    : item.paymentStatus,
              }
            : item
        );

        localStorage.setItem(
          "rimeora_orders",
          JSON.stringify(updatedOrders)
        );

        window.dispatchEvent(new Event("ordersUpdated"));
      }}
      className="border px-3 py-2 text-xs"
      style={{
        borderColor: "#B59663",
        color: "#26221E",
      }}
    >
      CANCEL ORDER
    </button>
  ) : (
    <span className="opacity-50">
      {order.deliveryStatus === "Delivered"
        ? "COMPLETED"
        : "CANCELLED"}
    </span>
  )}
</td>
        </tr>
      );
    })
  )}
</tbody>
  </table>
</div>
    </>
  );
}

/* PRODUCTS */

function ProductsContent() {
  return (
    <>
      <PageHeading
        eyebrow="CATALOGUE MANAGEMENT"
        title="Products"
        description="Manage your jewellery catalogue and product pricing."
      />

      <div className="flex justify-end mb-5">
        <button
          className="px-5 py-3 text-xs tracking-[0.15em]"
          style={{
            backgroundColor: "#26221E",
            color: "#F7F1E8",
          }}
        >
          + ADD PRODUCT
        </button>
      </div>

      <EmptyBox text="No products available." />
    </>
  );
}

/* CUSTOMERS */

function CustomersContent() {
  return (
    <>
      <PageHeading
        eyebrow="CUSTOMER MANAGEMENT"
        title="Customers"
        description="View registered customers and their purchase history."
      />

      <EmptyBox text="No customers available." />
    </>
  );
}

/* INVENTORY */

function InventoryContent() {
  return (
    <>
      <PageHeading
        eyebrow="INVENTORY"
        title="Inventory"
        description="Monitor stock levels and products requiring attention."
      />

      <EmptyBox text="No inventory data available." />
    </>
  );
}

/* DELIVERY */

function DeliveryContent() {
  return (
    <>
      <PageHeading
        eyebrow="DELIVERY MANAGEMENT"
        title="Delivery"
        description="Track shipments and delivery status."
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat title="PROCESSING" value="0" />
        <Stat title="SHIPPED" value="0" />
        <Stat title="OUT FOR DELIVERY" value="0" />
        <Stat title="DELIVERED" value="0" />
      </div>
    </>
  );
}

/* RETURNS */

function ReturnsContent() {
  return (
    <>
      <PageHeading
        eyebrow="CUSTOMER SERVICE"
        title="Returns & Refunds"
        description="Manage returns, refunds and customer requests."
      />

      <EmptyBox text="No return or refund requests." />
    </>
  );
}

/* ANALYTICS */

function AnalyticsContent() {
  return (
    <>
      <PageHeading
        eyebrow="BUSINESS ANALYTICS"
        title="Analytics"
        description="Track revenue, profit, margins and store performance."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Stat title="REVENUE" value="₹0" />
        <Stat title="PROFIT" value="₹0" />
        <Stat title="MARGIN" value="0%" />
      </div>

      <section
        className="border mt-6 p-8 h-64 flex items-center justify-center"
        style={{ borderColor: "#E9DED0" }}
      >
        <p className="text-sm opacity-50">
          Analytics will appear here once sales data is available.
        </p>
      </section>
    </>
  );
}

/* SHARED UI */

function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8">
      <p
        className="text-[10px] tracking-[0.25em]"
        style={{ color: "#B59663" }}
      >
        {eyebrow}
      </p>

      <h2
        className="text-3xl sm:text-4xl mt-2"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {title}
      </h2>

      <p className="text-sm opacity-60 mt-2">
        {description}
      </p>
    </div>
  );
}

function Stat({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div
      className="border p-6"
      style={{ borderColor: "#E9DED0" }}
    >
      <p className="text-[10px] tracking-[0.18em] opacity-50">
        {title}
      </p>

      <p
        className="text-3xl mt-4"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {value}
      </p>
    </div>
  );
}

function EmptyBox({ text }: { text: string }) {
  return (
    <div
      className="border p-16 text-center"
      style={{ borderColor: "#E9DED0" }}
    >
      <p className="text-sm opacity-50">{text}</p>
    </div>
  );
}