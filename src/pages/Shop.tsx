import { useState } from "react";
import ProductCard from "@/components/ProductCard";

type Page = string;

interface ShopProps {
  navigate: (page: Page) => void;
  addToCart: () => void;
  variant?: "all" | "anti-tarnish" | "new-arrivals" | "best-sellers";
}

const allProducts = [
  { id: 1, name: "Layered Chain Necklace", price: 799, originalPrice: 1299, cat: "necklaces", isNew: false, isBest: true, img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=600&h=800&fit=crop&auto=format" },
  { id: 2, name: "Celestial Drop Earrings", price: 649, originalPrice: 999, cat: "earrings", isNew: true, isBest: true, img: "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=600&h=800&fit=crop&auto=format" },
  { id: 3, name: "Stackable Ring Set", price: 549, originalPrice: 799, cat: "rings", isNew: false, isBest: true, img: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=600&h=800&fit=crop&auto=format" },
  { id: 4, name: "Herringbone Bracelet", price: 899, originalPrice: 1499, cat: "bracelets", isNew: true, isBest: true, img: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&h=800&fit=crop&auto=format" },
  { id: 5, name: "Luna Pendant Necklace", price: 949, originalPrice: undefined, cat: "necklaces", isNew: true, isBest: false, img: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=600&h=800&fit=crop&auto=format" },
  { id: 6, name: "Arc Hoop Earrings", price: 599, originalPrice: undefined, cat: "earrings", isNew: true, isBest: false, img: "https://images.unsplash.com/photo-1722410180644-5955f83ec8b1?w=600&h=800&fit=crop&auto=format" },
  { id: 7, name: "Twisted Bangle", price: 749, originalPrice: undefined, cat: "bracelets", isNew: true, isBest: false, img: "https://images.unsplash.com/photo-1694062045776-f48d9b6de57e?w=600&h=800&fit=crop&auto=format" },
  { id: 8, name: "Pearl Cluster Ring", price: 699, originalPrice: undefined, cat: "rings", isNew: true, isBest: false, img: "https://images.unsplash.com/photo-1722410180670-b6d5a2e704fa?w=600&h=800&fit=crop&auto=format" },
  { id: 9, name: "Dainty Star Necklace", price: 549, originalPrice: 799, cat: "necklaces", isNew: false, isBest: false, img: "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=600&h=800&fit=crop&auto=format" },
  { id: 10, name: "Geometric Stud Earrings", price: 399, originalPrice: 599, cat: "earrings", isNew: false, isBest: false, img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=600&h=800&fit=crop&auto=format" },
  { id: 11, name: "Minimal Band Ring", price: 349, originalPrice: undefined, cat: "rings", isNew: false, isBest: false, img: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=600&h=800&fit=crop&auto=format" },
  { id: 12, name: "Charm Anklet", price: 449, originalPrice: 649, cat: "bracelets", isNew: false, isBest: false, img: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&h=800&fit=crop&auto=format" },
];

const headingMap = {
  all: { title: "Shop All", sub: "ALL JEWELLERY" },
  "anti-tarnish": { title: "Anti-Tarnish Collection", sub: "ANTI-TARNISH" },
  "new-arrivals": { title: "New Arrivals", sub: "FRESH DROPS" },
  "best-sellers": { title: "Best Sellers", sub: "MOST LOVED" },
};

export default function Shop({ navigate, addToCart, variant = "all" }: ShopProps) {
  const [sort, setSort] = useState("featured");
  const [activeCategory, setActiveCategory] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  let filtered = allProducts;
  if (variant === "new-arrivals") filtered = allProducts.filter((p) => p.isNew);
  if (variant === "best-sellers") filtered = allProducts.filter((p) => p.isBest);
  if (activeCategory !== "all") filtered = filtered.filter((p) => p.cat === activeCategory);
  if (sort === "low-high") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "high-low") filtered = [...filtered].sort((a, b) => b.price - a.price);

  const { title, sub } = headingMap[variant];

  return (
    <div>
      {/* Header */}
      <div className="text-center py-14 border-b" style={{ borderColor: "#E9DED0" }}>
        <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>{sub}</p>
        <h1 className="text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>{title}</h1>
        <p className="text-sm mt-3 opacity-50" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          {filtered.length} pieces
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        {/* Filters bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          {/* Category filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {["all", "necklaces", "earrings", "rings", "bracelets"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 text-[10px] tracking-[0.15em] font-medium border transition-all"
                style={{
                  borderColor: activeCategory === cat ? "#26221E" : "#E9DED0",
                  backgroundColor: activeCategory === cat ? "#26221E" : "transparent",
                  color: activeCategory === cat ? "#F7F1E8" : "#26221E",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 text-xs border bg-transparent focus:outline-none"
            style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Newest</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              originalPrice={p.originalPrice}
              image={p.img}
              badge="ANTI-TARNISH"
              isNew={p.isNew}
              onAddToCart={addToCart}
              onNavigate={() => navigate("product")}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg opacity-40" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>No pieces found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
