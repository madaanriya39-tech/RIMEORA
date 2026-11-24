import { useState } from "react";
import { getCouponEligibleSubtotal } from "@/lib/coupons";

type Page = string;
interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  stock: number;
  qty: number;
}

interface CartProps {
  navigate: (page: Page) => void;
  cartItems: CartItem[];
  updateQty: (id: number, delta: number) => void;
  removeItem: (id: number) => void;
  appliedCoupon: string;
  setAppliedCoupon: (coupon: string) => void;
}

export default function Cart({
  navigate,
  cartItems,
  updateQty,
  removeItem,
  appliedCoupon,
  setAppliedCoupon,
}: CartProps) {
  const items = cartItems;

  const [coupon, setCoupon] = useState("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= 599 ? 0 : 59;
  const couponEligibleSubtotal = getCouponEligibleSubtotal(items);
  const discount = appliedCoupon === "RIMEORA10"
    ? Math.round(couponEligibleSubtotal * 0.1)
    : 0;
  const total = subtotal + shipping - discount;

  const applyCoupon = () => {
    setAppliedCoupon(
      coupon.trim().toUpperCase() === "RIMEORA10" && couponEligibleSubtotal > 0
        ? "RIMEORA10"
        : "",
    );
  };

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <p className="text-4xl mb-4" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Your bag is empty.</p>
        <p className="text-sm opacity-50 mb-8" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Add some pieces to get started.
        </p>
        <button
          onClick={() => navigate("shop")}
          className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold"
          style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
        >
          SHOP JEWELLERY
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>YOUR SELECTIONS</p>
        <h1 className="text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Shopping Bag</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 pb-6 border-b" style={{ borderColor: "#E9DED0" }}>
              <button onClick={() => navigate(`product-${item.id}`)} className="flex-shrink-0">
                <div className="w-24 h-32 overflow-hidden" style={{ backgroundColor: "#E9DED0" }}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{item.name}</p>
                    <p className="text-[10px] tracking-wider" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>ANTI-TARNISH</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-2 opacity-30 hover:opacity-70 transition-opacity"
                    aria-label="Remove"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 2l10 10M12 2L2 12" stroke="#26221E" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border" style={{ borderColor: "#E9DED0" }}>
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-beige"
                      onClick={() => updateQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >−</button>
                    <span className="w-8 text-center text-sm" style={{ fontFamily: "var(--font-sans)", color: "#26221E" }}>{item.qty}</span>
                    <button
  className="w-8 h-8 flex items-center justify-center hover:bg-beige"
  onClick={() => {
    updateQty(item.id, 1);
  }}
  disabled={item.qty >= item.stock}
>
  +
</button>
</div>
                  <span className="text-sm font-semibold" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    ₹{(item.price * item.qty).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Coupon */}
          <div className="flex gap-3 pt-2">
            <input
              type="text"
              placeholder="ENTER COUPON CODE"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="flex-1 px-4 py-3 text-xs border bg-transparent focus:outline-none tracking-wider"
              style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
            />
            <button
              onClick={applyCoupon}
              className="px-5 py-3 text-xs tracking-[0.15em] font-semibold border transition-all hover:opacity-80"
              style={{ borderColor: "#26221E", color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              APPLY
            </button>
          </div>
          {discount > 0 && (
            <p className="text-xs text-green-700" style={{ fontFamily: "var(--font-sans)" }}>✓ Coupon applied — ₹{discount} off!</p>
          )}
          {(coupon.trim().toUpperCase() === "RIMEORA10" ||
            appliedCoupon === "RIMEORA10") &&
            couponEligibleSubtotal === 0 && (
            <p role="status" className="text-xs text-amber-800" style={{ fontFamily: "var(--font-sans)" }}>
              RIMEORA10 cannot be applied to Mystery Jars.
            </p>
          )}
          {appliedCoupon === "RIMEORA10" && (
            <button
              onClick={() => setAppliedCoupon("")}
              className="text-xs underline underline-offset-2"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              Remove coupon
            </button>
          )}
        </div>

        {/* Summary */}
        <div>
          <div className="border p-6 sticky top-24" style={{ borderColor: "#E9DED0" }}>
            <p className="text-xs tracking-[0.25em] font-semibold mb-6" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              ORDER SUMMARY
            </p>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between">
                <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Subtotal</span>
                <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Shipping</span>
                <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <span className="opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Discount</span>
                  <span style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>−₹{discount}</span>
                </div>
              )}
              <div className="border-t pt-3 flex justify-between font-semibold" style={{ borderColor: "#E9DED0" }}>
                <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Total</span>
                <span style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>
            {shipping > 0 && (
              <p className="text-[10px] mb-5 opacity-50 text-center" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                Add ₹{599 - subtotal} more for free shipping
              </p>
            )}
            <button
              onClick={() => navigate("checkout")}
              className="w-full py-4 text-xs tracking-[0.25em] font-semibold hover:opacity-80 transition-opacity"
              style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
            >
              PROCEED TO CHECKOUT
            </button>
            <button
              onClick={() => navigate("shop")}
              className="w-full mt-3 py-3 text-xs tracking-[0.15em] opacity-50 hover:opacity-70"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}