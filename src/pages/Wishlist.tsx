import { useState } from "react";

type Page = string;
interface WishlistProps {
  navigate: (page: Page) => void;
  addToCart: () => void;
}

const initialItems = [
  { id: 1, name: "Layered Chain Necklace", price: 799, originalPrice: 1299, img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=400&h=500&fit=crop&auto=format" },
  { id: 3, name: "Stackable Ring Set", price: 549, originalPrice: 799, img: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=400&h=500&fit=crop&auto=format" },
  { id: 5, name: "Luna Pendant Necklace", price: 949, originalPrice: undefined, img: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=400&h=500&fit=crop&auto=format" },
];

export default function Wishlist({ navigate, addToCart }: WishlistProps) {
  const [items, setItems] = useState(initialItems);

  const remove = (id: number) => setItems((prev) => prev.filter((i) => i.id !== id));

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <p className="text-4xl mb-4" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Your wishlist is empty.</p>
        <p className="text-sm opacity-50 mb-8" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Save pieces you love to come back to later.
        </p>
        <button
          onClick={() => navigate("shop")}
          className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold"
          style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
        >
          EXPLORE JEWELLERY
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>SAVED PIECES</p>
        <h1 className="text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>My Wishlist</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{items.length} saved items</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {items.map((item) => (
          <div key={item.id} className="group">
            <div className="relative overflow-hidden mb-3" style={{ backgroundColor: "#E9DED0", aspectRatio: "3/4" }}>
              <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              <button
                onClick={() => remove(item.id)}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove from wishlist"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 2l10 10M12 2L2 12" stroke="#26221E" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <span className="absolute top-3 left-3 px-2 py-0.5 text-[10px] tracking-wider font-semibold border"
                style={{ backgroundColor: "#F7F1E8", color: "#B59663", borderColor: "#B59663", fontFamily: "var(--font-sans)" }}>
                ANTI-TARNISH
              </span>
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{item.name}</p>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-semibold" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{item.price.toLocaleString("en-IN")}</span>
              {item.originalPrice && (
                <span className="text-xs line-through opacity-40" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>₹{item.originalPrice.toLocaleString("en-IN")}</span>
              )}
            </div>
            <button
              onClick={() => { addToCart(); remove(item.id); }}
              className="w-full py-2.5 text-[10px] tracking-[0.2em] font-semibold border transition-all hover:bg-charcoal hover:text-ivory"
              style={{ borderColor: "#26221E", color: "#26221E", fontFamily: "var(--font-sans)", backgroundColor: "transparent" }}
              onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.backgroundColor = "#26221E"; (e.target as HTMLButtonElement).style.color = "#F7F1E8"; }}
              onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.backgroundColor = "transparent"; (e.target as HTMLButtonElement).style.color = "#26221E"; }}
            >
              ADD TO BAG
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
