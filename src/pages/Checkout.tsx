import { useState } from "react";
import rimeoraLogo from "@/imports/Black_White_Minimalist_Initials_Monogram_Jewelry_Logo.png";

type Page = string;
interface CheckoutProps {
  navigate: (page: Page) => void;
}

interface PaymentSuccessProps {
  navigate: (page: Page) => void;
}

interface PaymentFailedProps {
  navigate: (page: Page) => void;
}

export function PaymentSuccess({ navigate }: PaymentSuccessProps) {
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
        <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>PAYMENT CONFIRMED</p>
        <h1 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
          Your Order Is Confirmed.
        </h1>
        <p className="text-sm opacity-60 mb-8 leading-relaxed" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Thank you for shopping with RIMEORA. We're preparing your jewellery with care.
        </p>
        <div className="border p-5 mb-8 text-left space-y-3" style={{ borderColor: "#E9DED0" }}>
          {[
            { label: "Order Number", value: "#RIM-240817-4892" },
            { label: "Order Date", value: "20 August 2026" },
            { label: "Amount Paid", value: "₹1,547" },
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

export default function Checkout({ navigate }: CheckoutProps) {
  const [step, setStep] = useState<"contact" | "address" | "payment">("contact");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", state: "", pin: "" });
  const [payMethod, setPayMethod] = useState("upi");
const [paymentDetails, setPaymentDetails] = useState({
  upi: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
});
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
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
const handlePayment = () => {
  if (payMethod === "upi" && !paymentDetails.upi) {
    alert("Please enter your UPI ID.");
    return;
  }

  if (
    payMethod === "card" &&
    (!paymentDetails.cardNumber ||
      !paymentDetails.expiry ||
      !paymentDetails.cvv)
  ) {
    alert("Please fill all card details.");
    return;
  }
const existingOrders = JSON.parse(
  localStorage.getItem("rimeora_orders") || "[]"
);

const newOrder = {
  id: `#RIM-${Date.now()}`,
  date: new Date().toLocaleDateString("en-IN"),
  customer: {
    name: form.name,
    email: form.email,
    phone: form.phone,
    address: form.address,
    city: form.city,
    state: form.state,
    pin: form.pin,
  },
  items: orderItems,
  subtotal,
  shipping,
  total,
  paymentMethod: payMethod,
  paymentStatus: payMethod === "cod" ? "Pending" : "Paid",
  deliveryStatus: "Processing",
  costPrice: 0,
  profit: 0,
  margin: 0,
};

localStorage.setItem(
  "rimeora_orders",
  JSON.stringify([...existingOrders, newOrder])
);
  navigate("payment-success");
};
window.dispatchEvent(new Event("ordersUpdated"));
  const orderItems: { name: string; price: number; qty: number }[] = JSON.parse(
  localStorage.getItem("rimeora_cart") || "[]"
);
  const subtotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 599 ? 0 : 59;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F1E8" }}>
      {/* Checkout header */}
      <div className="border-b px-4 py-4 text-center" style={{ borderColor: "#E9DED0" }}>
        <img src={rimeoraLogo} alt="RIMEORA" className="h-10 w-auto object-contain mx-auto" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10">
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
                <div className="space-y-3 mb-6">
                  {[
                    { id: "upi", label: "UPI / GPay / PhonePe" },
                    { id: "card", label: "Credit / Debit Card" },
                  ].map((m) => (
                    <label key={m.id} className="flex items-center gap-3 p-4 border cursor-pointer transition-all"
                      style={{ borderColor: payMethod === m.id ? "#B59663" : "#E9DED0", backgroundColor: "transparent" }}>
                      <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                        style={{ borderColor: payMethod === m.id ? "#B59663" : "#E9DED0" }}>
                        {payMethod === m.id && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#B59663" }} />}
                      </div>
                      <input type="radio" name="payment" value={m.id} checked={payMethod === m.id}
                        onChange={() => setPayMethod(m.id)} className="sr-only" />
                      <span className="text-sm" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{m.label}</span>
                    </label>
                  ))}
                </div>
                {payMethod === "upi" && (
  <div className="mb-5">
    <label
      className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
      style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
    >
      UPI ID
    </label>

    <input
      type="text"
      placeholder="example@upi"
      value={paymentDetails.upi}
      onChange={(e) =>
        setPaymentDetails((prev) => ({
          ...prev,
          upi: e.target.value,
        }))
      }
      className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
      style={{
        borderColor: "#E9DED0",
        color: "#26221E",
        fontFamily: "var(--font-sans)",
      }}
    />
  </div>
)}
{payMethod === "card" && (
  <div className="space-y-4 mb-5">
    <div>
      <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60">
        CARD NUMBER
      </label>
      <input
        type="text"
        placeholder="1234 5678 9012 3456"
        value={paymentDetails.cardNumber}
        onChange={(e) =>
          setPaymentDetails((prev) => ({
            ...prev,
            cardNumber: e.target.value,
          }))
        }
        className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
        style={{ borderColor: "#E9DED0", color: "#26221E" }}
      />
    </div>
    <div className="grid grid-cols-2 gap-4">
      <input
        type="text"
        placeholder="MM/YY"
        value={paymentDetails.expiry}
        onChange={(e) =>
          setPaymentDetails((prev) => ({
            ...prev,
            expiry: e.target.value,
          }))
        }
        className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
        style={{ borderColor: "#E9DED0", color: "#26221E" }}
      />

      <input
        type="password"
        placeholder="CVV"
        value={paymentDetails.cvv}
        onChange={(e) =>
          setPaymentDetails((prev) => ({
            ...prev,
            cvv: e.target.value,
          }))
        }
        className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
        style={{ borderColor: "#E9DED0", color: "#26221E" }}
      />
    </div>
  </div>
)}
                <p className="text-[10px] opacity-40 mb-5 flex items-center gap-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                  🔒 Your payment is secured with SSL encryption.
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setStep("address")} className="px-6 py-4 text-xs tracking-wider border"
                    style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    BACK
                  </button>
                  <button onClick={handlePayment} className="flex-1 py-4 text-xs tracking-[0.2em] font-semibold"
                    style={{ backgroundColor: "#B59663", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                    PAY SECURELY ₹{total.toLocaleString("en-IN")}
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
                  <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Shipping</span>
                  <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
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
