import { useState } from "react";
import ProductCard from "@/components/ProductCard";

type Page = string;
interface ProductProps {
  navigate: (page: Page) => void;
  addToCart: () => void;
}

const tabs = ["Description", "Materials", "Anti-Tarnish Care", "Shipping & Returns", "Reviews"];

const reviews = [
  { name: "Priya S.", rating: 5, date: "Aug 2026", text: "Absolutely love this piece! Wore it daily for 3 months and it still looks brand new. The anti-tarnish coating really works." },
  { name: "Ananya M.", rating: 5, date: "Jul 2026", text: "Beautiful quality. I've tried many fashion jewellery brands and RIMEORA is genuinely different — premium feel at an accessible price." },
  { name: "Ruchi K.", rating: 4, date: "Jul 2026", text: "Gorgeous layered necklace. Ships quickly and the packaging is beautiful. Will definitely order again." },
];

const relatedProducts = [
  { id: 10, name: "Arc Hoop Earrings", price: 599, img: "https://images.unsplash.com/photo-1722410180644-5955f83ec8b1?w=600&h=800&fit=crop&auto=format" },
  { id: 11, name: "Pearl Cluster Ring", price: 699, img: "https://images.unsplash.com/photo-1722410180670-b6d5a2e704fa?w=600&h=800&fit=crop&auto=format" },
  { id: 12, name: "Dainty Star Necklace", price: 549, originalPrice: 799, img: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=600&h=800&fit=crop&auto=format" },
  { id: 13, name: "Twisted Bangle", price: 749, img: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&h=800&fit=crop&auto=format" },
];

const images = [
  "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=900&h=1100&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=900&h=1100&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=900&h=1100&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=900&h=1100&fit=crop&auto=format",
];

export default function Product({ navigate, addToCart }: ProductProps) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    addToCart();
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image gallery */}
        <div className="flex gap-4">
          {/* Thumbnails */}
          <div className="hidden sm:flex flex-col gap-3 w-20 flex-shrink-0">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImg(i)}
                className="overflow-hidden border-2 transition-all"
                style={{
                  borderColor: selectedImg === i ? "#B59663" : "transparent",
                  backgroundColor: "#E9DED0",
                  aspectRatio: "3/4",
                }}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          {/* Main image */}
          <div className="flex-1 relative overflow-hidden" style={{ backgroundColor: "#E9DED0", aspectRatio: "3/4" }}>
            <img src={images[selectedImg]} alt="Layered Chain Necklace" className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-2 py-0.5 text-[10px] tracking-wider font-semibold"
                style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>-38%</span>
              <span className="px-2 py-0.5 text-[10px] tracking-wider font-semibold border"
                style={{ backgroundColor: "#F7F1E8", color: "#B59663", borderColor: "#B59663", fontFamily: "var(--font-sans)" }}>ANTI-TARNISH</span>
            </div>
          </div>
        </div>

        {/* Product info */}
        <div className="lg:pt-4">
          <p className="text-[10px] tracking-[0.25em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
            NECKLACES / RIMEORA
          </p>
          <h1 className="text-3xl lg:text-4xl mb-3"
            style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
            Layered Chain Necklace
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} width="12" height="12" viewBox="0 0 12 12" fill="#B59663">
                  <path d="M6 1l1.4 2.8 3.1.5-2.2 2.2.5 3L6 8.1 3.2 9.5l.5-3L1.5 4.3l3.1-.5z" />
                </svg>
              ))}
            </div>
            <span className="text-xs opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              4.9 (128 reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl font-semibold" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>₹799</span>
            <span className="text-base line-through opacity-40" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹1,299</span>
            <span className="text-xs font-semibold px-2 py-0.5"
              style={{ backgroundColor: "#B59663", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>SAVE 38%</span>
          </div>

          {/* Stock */}
          <p className="text-xs mb-5 flex items-center gap-1.5" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: "#4CAF50" }} />
            In Stock — Ships within 24 hours
          </p>

          <p className="text-sm leading-relaxed mb-6 opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
            A delicate layered chain necklace crafted in anti-tarnish brass with gold-tone plating.
            Lightweight and versatile — perfect for everyday wear, alone or layered.
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-5">
            <p className="text-xs tracking-[0.1em]" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>QTY</p>
            <div className="flex items-center border" style={{ borderColor: "#E9DED0" }}>
              <button
                className="w-10 h-10 flex items-center justify-center text-lg hover:bg-beige transition-colors"
                onClick={() => setQty(Math.max(1, qty - 1))}
                style={{ color: "#26221E" }}
              >−</button>
              <span className="w-10 text-center text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{qty}</span>
              <button
                className="w-10 h-10 flex items-center justify-center text-lg hover:bg-beige transition-colors"
                onClick={() => setQty(qty + 1)}
                style={{ color: "#26221E" }}
              >+</button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-6">
            <button
              onClick={handleAdd}
              className="w-full py-4 text-xs tracking-[0.25em] font-semibold transition-opacity hover:opacity-80"
              style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
            >
              {added ? "✓ ADDED TO BAG" : "ADD TO BAG"}
            </button>
            <button
              onClick={() => { addToCart(); navigate("checkout"); }}
              className="w-full py-4 text-xs tracking-[0.25em] font-semibold border transition-all"
              style={{ borderColor: "#B59663", color: "#B59663", fontFamily: "var(--font-sans)", backgroundColor: "transparent" }}
            >
              BUY NOW
            </button>
            <button
              onClick={() => setWishlisted(!wishlisted)}
              className="w-full py-3 text-xs tracking-[0.15em] flex items-center justify-center gap-2"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                <path d="M9 15.5C9 15.5 2 10.5 2 5.5C2 3.5 3.5 2 5.5 2C7 2 8.2 2.8 9 4C9.8 2.8 11 2 12.5 2C14.5 2 16 3.5 16 5.5C16 10.5 9 15.5 9 15.5Z"
                  fill={wishlisted ? "#B59663" : "none"} stroke={wishlisted ? "#B59663" : "#26221E"} strokeWidth="1.5" />
              </svg>
              {wishlisted ? "SAVED TO WISHLIST" : "ADD TO WISHLIST"}
            </button>
          </div>

          {/* Trust badges */}
          <div className="border-t pt-5 grid grid-cols-3 gap-4 text-center" style={{ borderColor: "#E9DED0" }}>
            {[
              { icon: "✦", label: "ANTI-TARNISH\nGUARANTEED" },
              { icon: "◈", label: "FREE SHIPPING\nABOVE ₹999" },
              { icon: "↩", label: "7-DAY\nRETURNS" },
            ].map((b) => (
              <div key={b.label}>
                <p className="text-base mb-1" style={{ color: "#B59663" }}>{b.icon}</p>
                <p className="text-[9px] tracking-[0.15em] leading-tight whitespace-pre-line opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 border-t" style={{ borderColor: "#E9DED0" }}>
        <div className="flex gap-6 overflow-x-auto pt-1 pb-0.5 border-b" style={{ borderColor: "#E9DED0" }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="pb-3 text-xs tracking-[0.15em] font-medium whitespace-nowrap border-b-2 transition-all"
              style={{
                borderColor: activeTab === tab ? "#26221E" : "transparent",
                color: activeTab === tab ? "#26221E" : "#5A4A3D",
                fontFamily: "var(--font-sans)",
                opacity: activeTab === tab ? 1 : 0.5,
              }}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="py-8 max-w-2xl">
          {activeTab === "Description" && (
            <div className="text-sm leading-relaxed opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              <p className="mb-4">The Layered Chain Necklace is a staple piece designed for every wardrobe. Featuring two delicate chains that rest at different lengths — one at the collar, one at the chest — it creates an effortless layered look without the tangle.</p>
              <p>Crafted in brass with a gold-tone anti-tarnish coating, it maintains its shine through everyday wear, water splashes, and perfume. Style it alone for minimalist elegance or layer it with other RIMEORA pieces for a curated stack.</p>
            </div>
          )}
          {activeTab === "Materials" && (
            <div className="text-sm leading-relaxed opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              <p className="mb-3"><strong className="opacity-100">Base Metal:</strong> Brass</p>
              <p className="mb-3"><strong className="opacity-100">Plating:</strong> 18K Gold-tone</p>
              <p className="mb-3"><strong className="opacity-100">Finish:</strong> Anti-tarnish coating</p>
              <p><strong className="opacity-100">Chain lengths:</strong> 16" + 18" (adjustable)</p>
            </div>
          )}
          {activeTab === "Anti-Tarnish Care" && (
            <div className="text-sm leading-relaxed opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              <ul className="space-y-2">
                <li>• Avoid direct contact with perfume, lotions, and harsh chemicals</li>
                <li>• Remove before swimming or bathing</li>
                <li>• Store in the provided pouch when not wearing</li>
                <li>• Wipe gently with a soft dry cloth after each wear</li>
                <li>• Do not use abrasive cleaners</li>
              </ul>
            </div>
          )}
          {activeTab === "Shipping & Returns" && (
            <div className="text-sm leading-relaxed opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              <p className="mb-3"><strong className="opacity-100">Shipping:</strong> Free shipping on orders above ₹999. Standard delivery 3–5 business days.</p>
              <p><strong className="opacity-100">Returns:</strong> Eligible for return within 7 days of delivery. Item must be unused and in original packaging.</p>
            </div>
          )}
          {activeTab === "Reviews" && (
            <div className="space-y-6">
              {reviews.map((r) => (
                <div key={r.name} className="border-b pb-6" style={{ borderColor: "#E9DED0" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <svg key={s} width="10" height="10" viewBox="0 0 12 12" fill={s <= r.rating ? "#B59663" : "#E9DED0"}>
                          <path d="M6 1l1.4 2.8 3.1.5-2.2 2.2.5 3L6 8.1 3.2 9.5l.5-3L1.5 4.3l3.1-.5z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{r.name}</span>
                    <span className="text-[10px] opacity-40" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{r.date}</span>
                  </div>
                  <p className="text-sm opacity-70 leading-relaxed" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      <div className="mt-12">
        <div className="mb-8">
          <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>YOU MAY ALSO LOVE</p>
          <h3 className="text-2xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Complete the Look</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {relatedProducts.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              originalPrice={(p as { originalPrice?: number }).originalPrice}
              image={p.img}
              badge="ANTI-TARNISH"
              onAddToCart={addToCart}
              onNavigate={() => navigate("product")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
