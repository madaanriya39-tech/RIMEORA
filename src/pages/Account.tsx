import { useEffect, useState } from "react";
import { apiUrl } from "@/lib/api";

interface Customer {
  name: string;
  email: string;
  phone: string;
  memberSince?: string;
  address?: string;
  city?: string;
  state?: string;
  pin?: string;
}

type Page = string;
interface AccountProps {
  navigate: (page: Page) => void;
}

const statusColors: Record<string, string> = {
  Pending: "#F59E0B", Paid: "#B59663", Processing: "#6366F1", Shipped: "#3B82F6", Delivered: "#10B981", Cancelled: "#EF4444",
};

export function OrdersPage({ navigate }: AccountProps) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(apiUrl("/api/orders/mine/"), { credentials: "include" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to load orders.");
        setOrders(result.orders);
      })
      .catch((loadError) => {
        console.error("Unable to load customer orders:", loadError);
        setError(loadError instanceof Error ? loadError.message : "Unable to load orders.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>MY ACCOUNT</p>
        <h1 className="text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>My Orders</h1>
      </div>

      {loading ? (
        <p className="text-sm opacity-60">Loading your orders…</p>
      ) : error ? (
        <p role="alert" className="text-sm text-red-700">{error}</p>
      ) : orders.length === 0 ? (
        <p className="text-sm opacity-60">You have no orders yet.</p>
      ) : <div className="space-y-4">
        {orders.map((order) => (
          <button
            key={order.id}
            onClick={() => {
              sessionStorage.setItem("rimeora_order_id", String(order.id));
              navigate("order-detail");
            }}
            className="w-full border p-5 text-left hover:border-gold transition-colors"
            style={{ borderColor: "#E9DED0" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#B59663")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#E9DED0")}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{order.order_number}</p>
                <p className="text-xs opacity-50 mb-2" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{new Date(order.created_at).toLocaleDateString("en-IN")}</p>
                <p className="text-xs opacity-70 max-w-xs" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{order.items.map((item: any) => item.name).join(", ")}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{Number(order.total_amount).toLocaleString("en-IN")}</p>
                <span className="text-[10px] font-medium px-2 py-0.5 mr-2"
                  style={{ backgroundColor: `${statusColors[order.payment_status === "PAID" ? "Paid" : "Pending"]}20`, color: statusColors[order.payment_status === "PAID" ? "Paid" : "Pending"], fontFamily: "var(--font-sans)" }}>
                  {order.payment_status === "PAID" ? "Paid" : "Payment due"}
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5"
                  style={{ backgroundColor: `${statusColors[order.status.toLowerCase().replace(/(^|_)([a-z])/g, (_: string, __: string, letter: string) => letter.toUpperCase())] || "#6366F1"}20`, color: statusColors[order.status.toLowerCase().replace(/(^|_)([a-z])/g, (_: string, __: string, letter: string) => letter.toUpperCase())] || "#6366F1", fontFamily: "var(--font-sans)" }}>
                  {order.status.split("_").join(" ")}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>}
    </div>
  );
}

export function OrderDetailPage({ navigate }: AccountProps) {
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState("");
  const orderId = sessionStorage.getItem("rimeora_order_id");

  useEffect(() => {
    if (!orderId) {
      setError("Order not found.");
      return;
    }

    fetch(apiUrl(`/api/orders/mine/${orderId}/`), { credentials: "include" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to load order.");
        setOrder(result.order);
      })
      .catch((loadError) => {
        console.error("Unable to load order details:", loadError);
        setError(loadError instanceof Error ? loadError.message : "Unable to load order.");
      });
  }, [orderId]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
      <button onClick={() => navigate("orders")} className="flex items-center gap-2 text-xs opacity-50 hover:opacity-70 mb-6"
        style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
        ← Back to Orders
      </button>
      {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : !order ? <p className="text-sm opacity-60">Loading order…</p> : <>
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>ORDER DETAILS</p>
        <h1 className="text-3xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>{order.order_number}</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{new Date(order.created_at).toLocaleDateString("en-IN")}</p>
      </div>

      {/* Status timeline */}
      <div className="border p-5 mb-6" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.2em] font-semibold mb-4" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>ORDER STATUS</p>
        <div className="flex items-center gap-0">
          {["Confirmed", "Processing", "Shipped", "Delivered"].map((s, i) => {
            const statusOrder = ["CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];
            const activeIndex = statusOrder.indexOf(order.status);
            const complete = i <= activeIndex;
            return (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: complete ? "#B59663" : "#E9DED0" }}>
                  {complete && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#F7F1E8" strokeWidth="1.5" strokeLinecap="round" /></svg>}
                </div>
                <p className="text-[9px] mt-1 text-center w-14" style={{ color: "#26221E", fontFamily: "var(--font-sans)", opacity: complete ? 0.8 : 0.3 }}>{s}</p>
              </div>
              {i < 3 && <div className="flex-1 h-px w-8 mx-1 -mt-5" style={{ backgroundColor: i < activeIndex ? "#B59663" : "#E9DED0" }} />}
            </div>
          )})}
        </div>
      </div>

      {/* Items */}
      <div className="border p-5 mb-4" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.2em] font-semibold mb-4" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>ITEMS</p>
        {order.items.map((item: any) => (
          <div key={item.name} className="flex items-center gap-4 mb-4">
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{item.name}</p>
              <p className="text-xs opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Qty: {item.quantity}</p>
            </div>
            <p className="text-sm font-semibold" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
        <div className="border-t pt-4 flex justify-between font-semibold text-sm" style={{ borderColor: "#E9DED0" }}>
          <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Total</span>
          <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{Number(order.total_amount).toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Delivery */}
      <div className="border p-5" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.2em] font-semibold mb-3" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>DELIVERY ADDRESS</p>
        <p
  className="text-sm opacity-60"
  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
>
  {order.address}, {order.city}, {order.state} {order.pin}
</p>
      </div>
      </>}
    </div>
  );
}

export default function Account({ navigate }: AccountProps) {
  const [activeTab, setActiveTab] = useState("profile");
  const [emailNotifications, setEmailNotifications] = useState(true);
const [smsAlerts, setSmsAlerts] = useState(true);
const [newsletter, setNewsletter] = useState(true);
const [customer, setCustomer] = useState<Customer | null>(null);
const [profileLoading, setProfileLoading] = useState(true);
const [logoutError, setLogoutError] = useState("");
const [profileError, setProfileError] = useState("");
const [profileSaving, setProfileSaving] = useState(false);

useEffect(() => {
  let cancelled = false;

  const loadProfile = async () => {
    try {
      const response = await fetch(
        apiUrl("/api/accounts/me/"),
        {
          method: "GET",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        navigate("login");
        return;
      }
      if (!response.ok) {
        throw new Error(`Profile request failed: ${response.status}`);
      }

      const data = await response.json();

      if (data.success && data.user && !cancelled) {
        setCustomer((previous) => ({
          ...previous,
          ...data.user,
          memberSince: previous?.memberSince,
          address: previous?.address,
          city: previous?.city,
          state: previous?.state,
          pin: previous?.pin,
        }));
      }
    } catch (error) {
      console.error("Account profile load error:", error);
    } finally {
      if (!cancelled) {
        setProfileLoading(false);
      }
    }
  };

  loadProfile();

  return () => {
    cancelled = true;
  };
}, [navigate]);
  const navItems = [
    { id: "profile", label: "Profile" },
    { id: "orders", label: "My Orders" },
    { id: "wishlist", label: "Wishlist" },
    { id: "addresses", label: "Saved Addresses" },
    { id: "settings", label: "Account Settings" },
  ];

  const handleLogout = async () => {
    setLogoutError("");
    try {
      const csrfResponse = await fetch(apiUrl("/api/accounts/csrf/"), {
        credentials: "include",
      });
      if (!csrfResponse.ok) {
        throw new Error("Unable to start secure sign out.");
      }
      const { csrfToken } = await csrfResponse.json();
      const response = await fetch(apiUrl("/api/accounts/logout/"), {
        method: "POST",
        credentials: "include",
        headers: { "X-CSRFToken": csrfToken },
      });
      if (!response.ok) {
        throw new Error("Unable to sign out. Please try again.");
      }
      sessionStorage.removeItem("rimeora_checkout_details");
      navigate("login");
    } catch (error) {
      console.error("Sign out failed:", error);
      setLogoutError(
        error instanceof Error ? error.message : "Unable to sign out.",
      );
    }
  };

  const saveProfile = async (
    updates: Pick<Customer, "name" | "phone"> &
      Partial<Pick<Customer, "address" | "city" | "state" | "pin">>,
  ) => {
    setProfileSaving(true);
    setProfileError("");
    try {
      const csrfResponse = await fetch(apiUrl("/api/accounts/csrf/"), {
        credentials: "include",
      });
      if (!csrfResponse.ok) {
        throw new Error("Unable to start a secure profile update.");
      }
      const { csrfToken } = await csrfResponse.json();
      const response = await fetch(apiUrl("/api/accounts/me/"), {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify(updates),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to save your profile.");
      }
      setCustomer((previous) => ({
        ...previous,
        ...result.user,
      }));
      setActiveTab("profile");
    } catch (error) {
      console.error("Profile update failed:", error);
      setProfileError(
        error instanceof Error ? error.message : "Unable to save your profile.",
      );
    } finally {
      setProfileSaving(false);
    }
  };

  const saveAddress = () => {
    const name = (document.getElementById("address-name") as HTMLInputElement).value.trim();
    const phone = (document.getElementById("address-phone") as HTMLInputElement).value.trim();
    const address = (document.getElementById("address-line") as HTMLInputElement).value.trim();
    const city = (document.getElementById("address-city") as HTMLInputElement).value.trim();
    const state = (document.getElementById("address-state") as HTMLInputElement).value.trim();
    const pin = (document.getElementById("address-pin") as HTMLInputElement).value.trim();

    if (!name || !phone || !address || !city || !state || !pin) {
      setProfileError("Please fill all address details.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone) || !/^\d{6}$/.test(pin)) {
      setProfileError("Enter a valid 10-digit phone number and 6-digit PIN code.");
      return;
    }
    void saveProfile({ name, phone, address, city, state, pin });
  };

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
              {customer?.name?.charAt(0).toUpperCase() || "G"}
            </div>
            <div>
              <p className="text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{customer?.name || "Guest"}</p>
              <p className="text-xs opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{customer?.email || ""}</p>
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
              onClick={() => void handleLogout()}
              className="w-full text-left px-3 py-2.5 text-sm opacity-50 hover:opacity-70"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              Logout
            </button>
            {logoutError && (
              <p role="alert" className="px-3 text-xs text-red-700">
                {logoutError}
              </p>
            )}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "profile" && (
            <div className="border p-6" style={{ borderColor: "#E9DED0" }}>
              <p className="text-xs tracking-[0.2em] font-semibold mb-5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                PROFILE INFORMATION

{profileLoading && (
  <span
    className="block text-sm mb-4"
    style={{ color: "#5A4A3D" }}
  >
    Loading your profile...
  </span>
)}

              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
  { label: "FULL NAME", value: customer?.name || "Not available" },
  { label: "EMAIL", value: customer?.email || "Not available" },
  { label: "PHONE", value: customer?.phone || "Not available" },
  { label: "MEMBER SINCE", value: customer?.memberSince || "Not available" },
].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-[10px] tracking-[0.15em] opacity-50 mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label}</p>
                    <p className="text-sm" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{value}</p>
                  </div>
                ))}
              </div>
              <button
  onClick={() => setActiveTab("edit-profile")}
  className="mt-6 px-6 py-2.5 text-xs tracking-[0.15em] border"
  style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
>
  EDIT PROFILE
</button>
            </div>
          )}
{activeTab === "edit-profile" && (
  <div className="border p-6" style={{ borderColor: "#E9DED0" }}>
    <p
      className="text-xs tracking-[0.2em] font-semibold mb-5"
      style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
    >
      EDIT PROFILE
    </p>

    <div className="space-y-4">
      <div>
        <label
          className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
          style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
        >
          FULL NAME
        </label>
        <input
          type="text"
          defaultValue={customer?.name || ""}
          id="edit-name"
          className="w-full px-4 py-3 border bg-white text-sm focus:outline-none"
          style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
        />
      </div>

      <div>
        <label
          className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
          style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
        >
          PHONE
        </label>
        <input
          type="tel"
          defaultValue={customer?.phone || ""}
          id="edit-phone"
          className="w-full px-4 py-3 border bg-white text-sm focus:outline-none"
          style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
        />
      </div>

      <button
        onClick={() => {
          const name = (document.getElementById("edit-name") as HTMLInputElement).value.trim();
          const phone = (document.getElementById("edit-phone") as HTMLInputElement).value.trim();
          if (!name || !/^[6-9]\d{9}$/.test(phone)) {
            setProfileError("Enter your name and a valid 10-digit phone number.");
            return;
          }
          void saveProfile({ name, phone });
        }}
        disabled={profileSaving}
        className="px-6 py-3 text-xs tracking-[0.15em] font-semibold"
        style={{
          backgroundColor: "#26221E",
          color: "#F7F1E8",
          fontFamily: "var(--font-sans)",
        }}
      >
        {profileSaving ? "SAVING..." : "SAVE CHANGES"}
      </button>
      {profileError && <p role="alert" className="mt-4 text-sm text-red-700">{profileError}</p>}

      <button
        onClick={() => setActiveTab("profile")}
        className="ml-3 px-6 py-3 text-xs tracking-[0.15em] border"
        style={{
          borderColor: "#E9DED0",
          color: "#26221E",
          fontFamily: "var(--font-sans)",
        }}
      >
        CANCEL
      </button>
    </div>
  </div>
)}
{activeTab === "add-address" && (
  <div className="border p-6" style={{ borderColor: "#E9DED0" }}>
    <p
      className="text-xs tracking-[0.2em] font-semibold mb-5"
      style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
    >
      ADD NEW ADDRESS
    </p>

    <div className="space-y-4">

      <input
        id="address-name"
        type="text"
        placeholder="FULL NAME"
        className="w-full px-4 py-3 border bg-white text-sm"
        style={{ borderColor: "#E9DED0" }}
      />

      <input
        id="address-phone"
        type="tel"
        placeholder="PHONE NUMBER"
        className="w-full px-4 py-3 border bg-white text-sm"
        style={{ borderColor: "#E9DED0" }}
      />

      <input
        id="address-line"
        type="text"
        placeholder="ADDRESS"
        className="w-full px-4 py-3 border bg-white text-sm"
        style={{ borderColor: "#E9DED0" }}
      />

      <input
        id="address-city"
        type="text"
        placeholder="CITY"
        className="w-full px-4 py-3 border bg-white text-sm"
        style={{ borderColor: "#E9DED0" }}
      />

      <input
        id="address-state"
        type="text"
        placeholder="STATE"
        className="w-full px-4 py-3 border bg-white text-sm"
        style={{ borderColor: "#E9DED0" }}
      />

      <input
        id="address-pin"
        type="text"
        placeholder="6-DIGIT PIN CODE"
        className="w-full px-4 py-3 border bg-white text-sm"
        style={{ borderColor: "#E9DED0" }}
      />

      <button
        onClick={saveAddress}
        disabled={profileSaving}
        className="px-6 py-3 text-xs tracking-[0.15em] font-semibold"
        style={{
          backgroundColor: "#26221E",
          color: "#F7F1E8",
          fontFamily: "var(--font-sans)",
        }}
      >
        {profileSaving ? "SAVING..." : "SAVE ADDRESS"}
      </button>
      {profileError && <p role="alert" className="mt-4 text-sm text-red-700">{profileError}</p>}

      <button
        onClick={() => setActiveTab("addresses")}
        className="ml-3 px-6 py-3 text-xs tracking-[0.15em] border"
        style={{
          borderColor: "#E9DED0",
          color: "#26221E",
          fontFamily: "var(--font-sans)",
        }}
      >
        CANCEL
      </button>

    </div>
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
  {customer?.address ? (
    <>
      {customer.address}<br />
      {customer.city}, {customer.state} — {customer.pin}
    </>
  ) : (
    "No saved address"
  )}
</p>
              </div>
              <button
  onClick={() => setActiveTab("add-address")}
  className="text-xs tracking-[0.15em] border px-5 py-2.5"
  style={{
    borderColor: "#E9DED0",
    color: "#26221E",
    fontFamily: "var(--font-sans)",
  }}
>
  + ADD NEW ADDRESS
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
                    <div
  className="w-10 h-5 rounded-full relative cursor-pointer transition-all"
  style={{ backgroundColor: "#B59663" }}
  onClick={(e) => {
    e.currentTarget.classList.toggle("opacity-40");
  }}
>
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
