import { useEffect, useState } from "react";
import rimeoraLogo from "@/imports/Black_White_Minimalist_Initials_Monogram_Jewelry_Logo.png";
import { apiUrl } from "@/lib/api";
import { getCouponEligibleSubtotal } from "@/lib/coupons";

type Page = string;
interface CheckoutProps {
  navigate: (page: Page) => void;
  cartItems: { id: number; name: string; price: number; qty: number }[];
  appliedCoupon: string;
  onOrderComplete: () => void;
}

interface PaymentSuccessProps {
  navigate: (page: Page) => void;
}

interface PaymentFailedProps {
  navigate: (page: Page) => void;
}

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
}

const EMPTY_CHECKOUT_FORM: CheckoutForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pin: "",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getSessionCheckoutForm(): {
  form: CheckoutForm;
  rememberDetails: boolean;
} {
  try {
    const savedDetails = sessionStorage.getItem("rimeora_checkout_details");
    const parsedDetails: unknown = savedDetails ? JSON.parse(savedDetails) : {};
    const details = isRecord(parsedDetails) ? parsedDetails : {};

    return {
      form: {
        ...EMPTY_CHECKOUT_FORM,
        name: typeof details.name === "string" ? details.name : "",
        email: typeof details.email === "string" ? details.email : "",
        phone: typeof details.phone === "string" ? details.phone : "",
        address: typeof details.address === "string" ? details.address : "",
        city: typeof details.city === "string" ? details.city : "",
        state: typeof details.state === "string" ? details.state : "",
        pin: typeof details.pin === "string" ? details.pin : "",
      },
      rememberDetails: Boolean(savedDetails),
    };
  } catch (error) {
    console.error("Could not load remembered checkout details:", error);
    return { form: EMPTY_CHECKOUT_FORM, rememberDetails: false };
  }
}

export function PaymentSuccess({ navigate }: PaymentSuccessProps) {
  const savedOrder = sessionStorage.getItem("rimeora_last_order");
  const order = savedOrder ? JSON.parse(savedOrder) : {};

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "#E9DED0" }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="12" stroke="#B59663" strokeWidth="1.5" />
            <path d="M8 14l4 4 8-8" stroke="#B59663" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>ORDER PLACED</p>
        <h1 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
          Thank You For Your Order.
        </h1>
        <p className="text-sm opacity-60 mb-8 leading-relaxed" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Thank you for shopping with RIMEORA. We're preparing your jewellery with care.
        </p>
        <div className="border p-5 mb-8 text-left space-y-3" style={{ borderColor: "#E9DED0" }}>
          {[
            { label: "Order Number", value: order.order_number || "Order received" },
            { label: "Order Date", value: order.created_at ? new Date(order.created_at).toLocaleDateString("en-IN") : new Date().toLocaleDateString("en-IN") },
            { label: "Amount Due on Delivery", value: `₹${Number(order.total_amount || 0).toLocaleString("en-IN")}` },
            { label: "Delivery", value: "3–5 business days" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label}</span>
              <span className="font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{value}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("orders")}
            className="w-full py-4 text-xs tracking-[0.2em] font-semibold"
            style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
          >
            VIEW ORDER
          </button>
          <button
            onClick={() => navigate("shop")}
            className="w-full py-3 text-xs tracking-[0.15em] opacity-50 hover:opacity-70"
            style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </div>
    </div>
  );
}

export function PaymentFailed({ navigate }: PaymentFailedProps) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "#E9DED0" }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="12" stroke="#5A4A3D" strokeWidth="1.5" />
            <path d="M9 9l10 10M19 9L9 19" stroke="#5A4A3D" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#5A4A3D", fontFamily: "var(--font-sans)" }}>PAYMENT UNSUCCESSFUL</p>
        <h1 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
          Payment Couldn't Be Completed.
        </h1>
        <p className="text-sm opacity-60 mb-8 leading-relaxed" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Your order has not been placed. No amount was charged. Please try again or use a different payment method.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("checkout")}
            className="w-full py-4 text-xs tracking-[0.2em] font-semibold"
            style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
          >
            TRY AGAIN
          </button>
          <button
            onClick={() => navigate("cart")}
            className="w-full py-3 text-xs tracking-[0.15em] border"
            style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
          >
            RETURN TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Checkout({ navigate, cartItems, appliedCoupon, onOrderComplete }: CheckoutProps) {
  const [initialCheckout] = useState(getSessionCheckoutForm);
  const [step, setStep] = useState<"contact" | "address" | "payment">("contact");
  const [form, setForm] = useState<CheckoutForm>(initialCheckout.form);
  const [rememberDetails, setRememberDetails] = useState(initialCheckout.rememberDetails);
  const [loading, setLoading] = useState(false);
  const [orderError, setOrderError] = useState("");
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  useEffect(() => {
    let active = true;
    const loadSavedProfile = async () => {
      try {
        const response = await fetch(apiUrl("/api/accounts/me/"), {
          credentials: "include",
        });
        if (response.status === 401) return;
        if (!response.ok) {
          throw new Error(`Saved profile request failed: ${response.status}`);
        }
        const result = await response.json();
        if (!active || !result.user) return;
        setForm((previous) => ({
          name: previous.name || result.user.name || "",
          email: previous.email || result.user.email || "",
          phone: previous.phone || result.user.phone?.replace(/^\+91/, "") || "",
          address: previous.address || result.user.address || "",
          city: previous.city || result.user.city || "",
          state: previous.state || result.user.state || "",
          pin: previous.pin || result.user.pin || "",
        }));
      } catch (error) {
        console.error("Could not load saved checkout profile:", error);
        if (active) {
          setOrderError("Saved details could not be loaded. You can enter them manually.");
        }
      }
    };
    void loadSavedProfile();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      if (rememberDetails) {
        sessionStorage.setItem("rimeora_checkout_details", JSON.stringify(form));
      } else {
        sessionStorage.removeItem("rimeora_checkout_details");
      }
    } catch (error) {
      console.error("Could not save checkout details for this tab:", error);
      setOrderError("Your details could not be saved for this tab.");
    }
  }, [form, rememberDetails]);

const continueToAddress = () => {
  if (!form.name || !form.email || !form.phone) {
    alert("Please fill all contact details.");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(form.phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  setStep("address");
};
const continueToPayment = () => {
  if (!form.address || !form.city || !form.state || !form.pin) {
    alert("Please fill all delivery address details.");
    return;
  }

  if (!/^\d{6}$/.test(form.pin)) {
    alert("Please enter a valid 6-digit PIN code.");
    return;
  }

  setStep("payment");
};
const handlePayment = async () => {
  setLoading(true);
  setOrderError("");

  try {
    const csrfResponse = await fetch(apiUrl("/api/accounts/csrf/"), {
      credentials: "include",
    });
    if (!csrfResponse.ok) {
      throw new Error("Could not start a secure checkout. Please try again.");
    }
    const { csrfToken } = await csrfResponse.json();

    const response = await fetch(apiUrl("/api/orders/create/"), {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      body: JSON.stringify({
        customer_name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pin: form.pin.trim(),
        coupon: appliedCoupon,
        payment_method: "cod",
        items: orderItems.map((item) => ({
          product_id: item.id,
          quantity: item.qty,
        })),
      }),
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.error || "Unable to place your order.");
    }

    sessionStorage.setItem("rimeora_last_order", JSON.stringify(result));
    onOrderComplete();
    window.dispatchEvent(new Event("ordersUpdated"));
    navigate("payment-success");
  } catch (error) {
    console.error("Order submission failed:", error);
    setOrderError(
      error instanceof Error ? error.message : "Unable to place your order."
    );
  } finally {
    setLoading(false);
  }
};
  const orderItems = cartItems;
  const subtotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 599 ? 0 : 59;
  const couponEligibleSubtotal = getCouponEligibleSubtotal(orderItems);
  const discount = appliedCoupon === "RIMEORA10"
    ? Math.round(couponEligibleSubtotal * 0.1)
    : 0;
  const total = subtotal + shipping - discount;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F1E8" }}>
      {/* Checkout header */}
      <div className="border-b px-4 py-4 text-center" style={{ borderColor: "#E9DED0" }}>
        <img src={rimeoraLogo} alt="RIMEORA" className="h-10 w-auto object-contain mx-auto" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <button
          type="button"
          onClick={() => navigate("cart")}
          className="mb-6 text-xs tracking-[0.15em] font-semibold hover:opacity-70"
          style={{ color: "#5A4A3D", fontFamily: "var(--font-sans)" }}
        >
          ← BACK TO CART
        </button>
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            {/* Progress steps */}
            <div className="flex items-center gap-2 mb-8">
              {(["contact", "address", "payment"] as const).map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold"
                    style={{
                      backgroundColor: step === s ? "#26221E" : "#E9DED0",
                      color: step === s ? "#F7F1E8" : "#5A4A3D",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {i + 1}
                  </div>
                  <span className="text-[10px] tracking-wider hidden sm:block"
                    style={{ color: step === s ? "#26221E" : "#5A4A3D", fontFamily: "var(--font-sans)" }}>
                    {s.toUpperCase()}
                  </span>
                  {i < 2 && <span className="opacity-20 text-lg" style={{ color: "#26221E" }}>›</span>}
                </div>
              ))}
            </div>

            {step === "contact" && (
              <div>
                <h2 className="text-2xl mb-6" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Contact Information</h2>
                <div className="space-y-4">
                  {[
                    { field: "name", label: "Full Name", type: "text" },
                    { field: "email", label: "Email Address", type: "email" },
                    { field: "phone", label: "Phone Number", type: "tel" },
                  ].map(({ field, label, type }) => (
                    <div key={field}>
                      <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                        style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label.toUpperCase()}</label>
                      <input
                        type={type}
                        value={form[field as keyof typeof form]}
                        onChange={set(field)}
                        className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
                        style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
                      />
                    </div>
                  ))}
                </div>
                <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed">
                  <input
                    type="checkbox"
                    checked={rememberDetails}
                    onChange={(event) => setRememberDetails(event.target.checked)}
                    className="mt-0.5 accent-[#B59663]"
                  />
                  <span>
                    Remember my contact and delivery details for this tab only.
                  </span>
                </label>
                <button
                  onClick={continueToAddress}
                  className="mt-6 w-full py-4 text-xs tracking-[0.2em] font-semibold"
                  style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
                >
                  CONTINUE TO ADDRESS
                </button>
              </div>
            )}

            {step === "address" && (
              <div>
                <h2 className="text-2xl mb-6" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Delivery Address</h2>
                <div className="space-y-4">
                  {[
                    { field: "address", label: "Address" },
                    { field: "city", label: "City" },
                    { field: "state", label: "State" },
                    { field: "pin", label: "PIN Code" },
                  ].map(({ field, label }) => (
                    <div key={field}>
                      <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                        style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label.toUpperCase()}</label>
                      <input
                        type="text"
                        value={form[field as keyof typeof form]}
                        onChange={set(field)}
                        className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
                        style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep("contact")} className="px-6 py-4 text-xs tracking-wider border"
                    style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    BACK
                  </button>
                  <button onClick={continueToPayment} className="flex-1 py-4 text-xs tracking-[0.2em] font-semibold"
                    style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                    CONTINUE TO PAYMENT
                  </button>
                </div>
              </div>
            )}

            {step === "payment" && (
              <div>
                <h2 className="text-2xl mb-6" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Payment</h2>
                <div className="border p-5 mb-5" style={{ borderColor: "#E9DED0" }}>
                  <p className="text-sm font-semibold" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    Cash on Delivery
                  </p>
                  <p className="text-xs opacity-60 mt-2" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    Pay when your order arrives. Online payment will be available after a secure payment provider is connected.
                  </p>
                </div>
                {orderError && <p role="alert" className="text-sm text-red-700 mb-4">{orderError}</p>}
                <div className="flex gap-3">
                  <button onClick={() => setStep("address")} className="px-6 py-4 text-xs tracking-wider border"
                    style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    BACK
                  </button>
                  <button onClick={handlePayment} disabled={loading} className="flex-1 py-4 text-xs tracking-[0.2em] font-semibold disabled:opacity-60"
                    style={{ backgroundColor: "#B59663", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                    {loading ? "PLACING ORDER..." : `PLACE COD ORDER ₹${total.toLocaleString("en-IN")}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="border p-5 sticky top-24" style={{ borderColor: "#E9DED0" }}>
              <p className="text-xs tracking-[0.25em] font-semibold mb-5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                ORDER SUMMARY
              </p>
              {orderItems.map((item) => (
                <div key={item.name} className="flex justify-between text-sm mb-3">
                  <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    {item.name} ×{item.qty}
                  </span>
                  <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                </div>
              ))}
              <div className="border-t pt-3 space-y-2 mt-3" style={{ borderColor: "#E9DED0" }}>
                <div className="flex justify-between text-sm">
                  <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Subtotal</span>
                  <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Shipping</span>
                  <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>RIMEORA10 discount</span>
                    <span style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>−₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold pt-2 border-t" style={{ borderColor: "#E9DED0" }}>
                  <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Total</span>
                  <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
