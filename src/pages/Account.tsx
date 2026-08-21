import { useState } from "react";

type Page = string;
interface AccountProps {
  navigate: (page: Page) => void;
}

const orders = [
  { id: "#RIM-240817-4892", date: "20 Aug 2026", items: "Layered Chain Necklace, Celestial Drop Earrings", total: 1547, payment: "Paid", status: "Shipped" },
  { id: "#RIM-240712-3341", date: "12 Jul 2026", items: "Stackable Ring Set", total: 549, payment: "Paid", status: "Delivered" },
  { id: "#RIM-240630-2218", date: "30 Jun 2026", items: "Classic Mystery Jar", total: 999, payment: "Paid", status: "Delivered" },
];

const statusColors: Record<string, string> = {
  Pending: "#F59E0B", Paid: "#B59663", Processing: "#6366F1", Shipped: "#3B82F6", Delivered: "#10B981", Cancelled: "#EF4444",
};

export function OrdersPage({ navigate }: AccountProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>MY ACCOUNT</p>
        <h1 className="text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>My Orders</h1>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <button
            key={order.id}
            onClick={() => navigate("order-detail")}
            className="w-full border p-5 text-left hover:border-gold transition-colors"
            style={{ borderColor: "#E9DED0" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#B59663")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#E9DED0")}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{order.id}</p>
                <p className="text-xs opacity-50 mb-2" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{order.date}</p>
                <p className="text-xs opacity-70 max-w-xs" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{order.items}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{order.total.toLocaleString("en-IN")}</p>
                <span className="text-[10px] font-medium px-2 py-0.5 mr-2"
                  style={{ backgroundColor: `${statusColors[order.payment]}20`, color: statusColors[order.payment], fontFamily: "var(--font-sans)" }}>
                  {order.payment}
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5"
                  style={{ backgroundColor: `${statusColors[order.status]}20`, color: statusColors[order.status], fontFamily: "var(--font-sans)" }}>
                  {order.status}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function OrderDetailPage({ navigate }: AccountProps) {
  const order = orders[0];
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
      <button onClick={() => navigate("orders")} className="flex items-center gap-2 text-xs opacity-50 hover:opacity-70 mb-6"
        style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
        ← Back to Orders
      </button>
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>ORDER DETAILS</p>
        <h1 className="text-3xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>{order.id}</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{order.date}</p>
      </div>

      {/* Status timeline */}
      <div className="border p-5 mb-6" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.2em] font-semibold mb-4" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>ORDER STATUS</p>
        <div className="flex items-center gap-0">
          {["Ordered", "Confirmed", "Processing", "Shipped", "Delivered"].map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: i <= 3 ? "#B59663" : "#E9DED0" }}>
                  {i <= 3 && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#F7F1E8" strokeWidth="1.5" strokeLinecap="round" /></svg>}
                </div>
                <p className="text-[9px] mt-1 text-center w-14" style={{ color: "#26221E", fontFamily: "var(--font-sans)", opacity: i <= 3 ? 0.8 : 0.3 }}>{s}</p>
              </div>
              {i < 4 && <div className="flex-1 h-px w-8 mx-1 -mt-5" style={{ backgroundColor: i < 3 ? "#B59663" : "#E9DED0" }} />}
            </div>
          ))}
        </div>
      </div>

      {/* Items */}
      <div className="border p-5 mb-4" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.2em] font-semibold mb-4" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>ITEMS</p>
        {[
          { name: "Layered Chain Necklace", price: 799, qty: 1, img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=200&h=250&fit=crop&auto=format" },
          { name: "Celestial Drop Earrings", price: 649, qty: 2, img: "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=200&h=250&fit=crop&auto=format" },
        ].map((item) => (
          <div key={item.name} className="flex items-center gap-4 mb-4">
            <div className="w-16 h-20 overflow-hidden flex-shrink-0" style={{ backgroundColor: "#E9DED0" }}>
              <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{item.name}</p>
              <p className="text-xs opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Qty: {item.qty}</p>
            </div>
            <p className="text-sm font-semibold" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              ₹{(item.price * item.qty).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
        <div className="border-t pt-4 flex justify-between font-semibold text-sm" style={{ borderColor: "#E9DED0" }}>
          <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Total</span>
          <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{order.total.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Delivery */}
      <div className="border p-5" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.2em] font-semibold mb-3" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>DELIVERY ADDRESS</p>
        <p className="text-sm opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Priya Sharma<br />
          42, Green Park Extension, New Delhi — 110016<br />
          Phone: +91 98765 43210
        </p>
      </div>
    </div>
  );
}

export default function Account({ navigate }: AccountProps) {
  const [activeTab, setActiveTab] = useState("profile");

  const navItems = [
    { id: "profile", label: "Profile" },
    { id: "orders", label: "My Orders" },
    { id: "wishlist", label: "Wishlist" },
    { id: "addresses", label: "Saved Addresses" },
    { id: "settings", label: "Account Settings" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>MY ACCOUNT</p>
        <h1 className="text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Account Dashboard</h1>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div>
          {/* Avatar */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b" style={{ borderColor: "#E9DED0" }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold"
              style={{ backgroundColor: "#E9DED0", color: "#B59663", fontFamily: "var(--font-serif)" }}>
              P
            </div>
            <div>
              <p className="text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Priya Sharma</p>
              <p className="text-xs opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>priya@email.com</p>
            </div>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => item.id === "orders" ? navigate("orders") : item.id === "wishlist" ? navigate("wishlist") : setActiveTab(item.id)}
                className="w-full text-left px-3 py-2.5 text-sm transition-all"
                style={{
                  backgroundColor: activeTab === item.id ? "#E9DED0" : "transparent",
                  color: activeTab === item.id ? "#26221E" : "#5A4A3D",
                  fontFamily: "var(--font-sans)",
                  borderLeft: activeTab === item.id ? "2px solid #B59663" : "2px solid transparent",
                }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => navigate("login")}
              className="w-full text-left px-3 py-2.5 text-sm opacity-50 hover:opacity-70"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              Logout
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "profile" && (
            <div className="border p-6" style={{ borderColor: "#E9DED0" }}>
              <p className="text-xs tracking-[0.2em] font-semibold mb-5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                PROFILE INFORMATION
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "FULL NAME", value: "Priya Sharma" },
                  { label: "EMAIL", value: "priya@email.com" },
                  { label: "PHONE", value: "+91 98765 43210" },
                  { label: "MEMBER SINCE", value: "January 2026" },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-[10px] tracking-[0.15em] opacity-50 mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label}</p>
                    <p className="text-sm" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{value}</p>
                  </div>
                ))}
              </div>
              <button className="mt-6 px-6 py-2.5 text-xs tracking-[0.15em] border"
                style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}>
                EDIT PROFILE
              </button>
            </div>
          )}

          {activeTab === "addresses" && (
            <div>
              <div className="border p-5 mb-4" style={{ borderColor: "#E9DED0" }}>
                <div className="flex justify-between items-start mb-2">
                  <p className="text-xs font-semibold tracking-wider" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>HOME</p>
                  <span className="text-[9px] px-2 py-0.5 bg-gold" style={{ backgroundColor: "#B59663", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>DEFAULT</span>
                </div>
                <p className="text-sm opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                  42, Green Park Extension<br />New Delhi — 110016
                </p>
              </div>
              <button className="text-xs tracking-[0.15em] border px-5 py-2.5"
                style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}>
                + ADD ADDRESS
              </button>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="border p-6" style={{ borderColor: "#E9DED0" }}>
              <p className="text-xs tracking-[0.2em] font-semibold mb-5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                ACCOUNT SETTINGS
              </p>
              <div className="space-y-4">
                {[
                  { label: "Email Notifications", desc: "Receive order updates and new arrivals" },
                  { label: "SMS Alerts", desc: "Get shipping updates via SMS" },
                  { label: "Newsletter", desc: "RIMEORA world — offers, lookbooks, stories" },
                ].map(({ label, desc }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b" style={{ borderColor: "#E9DED0" }}>
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label}</p>
                      <p className="text-xs opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{desc}</p>
                    </div>
                    <div className="w-10 h-5 rounded-full relative cursor-pointer" style={{ backgroundColor: "#B59663" }}>
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
