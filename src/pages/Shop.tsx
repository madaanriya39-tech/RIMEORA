import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { apiUrl, mediaUrl } from "@/lib/api";
import { getPublicProducts } from "./public/products";

type Page = string;

interface ShopProps {
  navigate: (page: Page) => void;
  addToCart: (product?: any) => void;
  toggleWishlist?: (product: Product) => Promise<boolean>;
  wishlistIds?: number[];
  variant?: "all" | "anti-tarnish" | "new-arrivals" | "best-sellers";
}

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  original_price?: number;
  image: string;
  category?: string;
  cat?: string;
  badge?: string;
  isNew?: boolean;
  is_new?: boolean;
  isBest?: boolean;
  is_best?: boolean;
  stock: number;
  description?: string;
}
const headingMap = {
  all: {
    title: "Shop All",
    sub: "ALL JEWELLERY",
  },
  "anti-tarnish": {
    title: "Anti-Tarnish Collection",
    sub: "ANTI-TARNISH",
  },
  "new-arrivals": {
    title: "New Arrivals",
    sub: "FRESH DROPS",
  },
  "best-sellers": {
    title: "Best Sellers",
    sub: "MOST LOVED",
  },
};

export default function Shop({
  navigate,
  addToCart,
  toggleWishlist,
  wishlistIds = [],
  variant = "all",
}: ShopProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [catalogPreview, setCatalogPreview] = useState(false);

  const [sort, setSort] = useState("featured");
  const [activeCategory, setActiveCategory] = useState("all");

let filteredProducts = [...products];
if (variant === "new-arrivals") {
  filteredProducts = filteredProducts.filter(
    (p) => p.isNew === true
  );
}

if (variant === "best-sellers") {
  filteredProducts = filteredProducts.filter(
    (p) => p.isBest === true
  );
}
if (activeCategory !== "all") {
  filteredProducts = filteredProducts.filter(
    (p) =>
      (p.category ?? p.cat ?? "").toLowerCase() === activeCategory
  );
}

if (sort === "low-high") {
  filteredProducts = [...filteredProducts].sort(
    (a, b) => Number(a.price) - Number(b.price)
  );
}

if (sort === "high-low") {
  filteredProducts = [...filteredProducts].sort(
    (a, b) => Number(b.price) - Number(a.price)
  );
}
 useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(apiUrl("/api/products/"));

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      
const data = await response.json();

const formattedProducts: Product[] = data.map((p: any) => ({
  id: Number(p.id),
  name: p.name,
  price: Number(p.price),

  originalPrice:
    p.original_price != null
      ? Number(p.original_price)
      : p.originalPrice != null
        ? Number(p.originalPrice)
        : undefined,

  original_price:
    p.original_price != null
      ? Number(p.original_price)
      : p.originalPrice != null
        ? Number(p.originalPrice)
        : undefined,

  image: p.image ? mediaUrl(p.image) : "",

  cat: (p.category ?? "").toLowerCase(),

  badge: p.badge ?? "",

  isNew: p.is_new ?? p.isNew ?? false,

  isBest: p.is_best ?? p.isBest ?? false,

  stock: Number(p.stock ?? 0),

  description: p.description ?? "",
}));

setProducts(formattedProducts);

      console.log("PRODUCTS FROM DJANGO:", formattedProducts);

      setProducts(formattedProducts);

    } catch (err) {
      console.error("Product API Error:", err);
      setProducts(getPublicProducts());
      setCatalogPreview(true);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);

  

// New Arrivals
if (variant === "new-arrivals") {
  filteredProducts = filteredProducts.filter(
    (p) => p.isNew === true
  );
}

// Best Sellers
if (variant === "best-sellers") {
  filteredProducts = filteredProducts.filter(
    (p) => p.isBest === true
  );
}

// Anti-Tarnish
if (variant === "anti-tarnish") {
  filteredProducts = filteredProducts.filter(
    (p) => p.badge?.toLowerCase() === "anti-tarnish"
  );
}

// Category filter
if (activeCategory !== "all") {
  filteredProducts = filteredProducts.filter(
    (p) => p.cat === activeCategory
  );
}

// Sorting
if (sort === "low-high") {
  filteredProducts.sort(
    (a, b) => Number(a.price) - Number(b.price)
  );
}

if (sort === "high-low") {
  filteredProducts.sort(
    (a, b) => Number(b.price) - Number(a.price)
  );
}

const { title, sub } = headingMap[variant];

  return (
    <div>
      {/* HEADER */}
      <div
        className="text-center py-14 border-b"
        style={{ borderColor: "#E9DED0" }}
      >
        <p
          className="text-xs tracking-[0.3em] mb-2"
          style={{
            color: "#B59663",
            fontFamily: "var(--font-sans)",
          }}
        >
          {sub}
        </p>

        <h1
          className="text-4xl lg:text-5xl"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#26221E",
          }}
        >
          {title}
        </h1>

        <p
          className="text-sm mt-3 opacity-50"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          {loading
            ? "Loading..."
            : `${filteredProducts.length} pieces`}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        {catalogPreview && (
          <p
            role="status"
            className="mb-8 py-3 text-center text-xs"
            style={{ backgroundColor: "#F7F1E8", color: "#26221E" }}
          >
            Product preview only. Shopping will be available when the store API is online.
          </p>
        )}
        {/* LOADING */}
        {loading && (
          <div className="text-center py-20">
            <p
              className="text-lg opacity-50"
              style={{
                fontFamily: "var(--font-serif)",
                color: "#26221E",
              }}
            >
              Loading jewellery...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="text-center py-20">
            <p
              className="text-lg"
              style={{
                fontFamily: "var(--font-serif)",
                color: "#26221E",
              }}
            >
              {error}
            </p>

            <p
              className="text-xs mt-3 opacity-50"
              style={{
                fontFamily: "var(--font-sans)",
                color: "#26221E",
              }}
            >
            .
            </p>
          </div>
        )}

        {/* PRODUCTS */}
        {!loading && !error && (
          <>
            {/* FILTERS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  "all",
                  "watches",
                  "necklaces",
                  "earrings",
                  "rings",
                  "bracelets",
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="px-4 py-1.5 text-[10px] tracking-[0.15em] font-medium border transition-all"
                    style={{
                      borderColor:
                        activeCategory === cat
                          ? "#26221E"
                          : "#E9DED0",

                      backgroundColor:
                        activeCategory === cat
                          ? "#26221E"
                          : "transparent",

                      color:
                        activeCategory === cat
                          ? "#F7F1E8"
                          : "#26221E",

                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* SORT */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-3 py-2 text-xs border bg-transparent focus:outline-none"
                style={{
                  borderColor: "#E9DED0",
                  color: "#26221E",
                  fontFamily: "var(--font-sans)",
                }}
              >
                <option value="featured">
                  Sort: Featured
                </option>

                <option value="newest">
                  Newest
                </option>

                <option value="low-high">
                  Price: Low to High
                </option>

                <option value="high-low">
                  Price: High to Low
                </option>
              </select>
            </div>

            {/* PRODUCT GRID */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
  key={product.id}
  id={product.id}
  name={product.name}
  price={Number(product.price)}
  originalPrice={Number(
    product.originalPrice ?? product.original_price ?? 0
  )}
  image={product.image}
  badge={product.badge}
  isNew={product.isNew}
  stock={product.stock}
  onAddToCart={addToCart}
  toggleWishlist={toggleWishlist}
  isWishlisted={wishlistIds.includes(product.id)}
  onNavigate={() => navigate(`product-${product.id}`)}
  previewOnly={catalogPreview}
/>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p
                  className="text-lg opacity-40"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "#26221E",
                  }}
                >
                  No pieces found.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}