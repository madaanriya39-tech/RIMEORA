import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { apiUrl, mediaUrl } from "@/lib/api";

interface ProductProps {
  navigate: (page: string) => void;
  addToCart: (product?: any) => void;
  toggleWishlist: (product: any) => Promise<boolean>;
  productId: number | null;
}

interface ProductData {
  id: number;
  name: string;
  price: number;
  original_price?: number | null;
  image: string;
  category: string;
  badge?: string;
  is_new?: boolean;
  is_best?: boolean;
  stock: number;
  description?: string;
}

const tabs = [
  "Description",
  "Materials",
  "Anti-Tarnish Care",
  "Shipping & Returns",
];

export default function Product({
  navigate,
  addToCart,
  toggleWishlist,
  productId,
}: ProductProps) {
  const [product, setProduct] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) {
        setError("Product not found.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(apiUrl(`/api/products/${productId}/`));

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        setProduct({
          id: Number(data.id),
          name: data.name,
          price: Number(data.price),
          original_price:
            data.original_price != null
              ? Number(data.original_price)
              : null,
          image: data.image ? mediaUrl(data.image) : "",
          category: data.category ?? "",
          badge: data.badge ?? "",
          is_new: data.is_new ?? false,
          is_best: data.is_best ?? false,
          stock: Number(data.stock ?? 0),
          description: data.description ?? "",
        });
      } catch (err) {
        console.error("Product API Error:", err);
        setError("Unable to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

const handleAdd = () => {
  if (!product || product.stock <= 0) return;

  addToCart({
    ...product,
    originalPrice: product.original_price ?? undefined,
    image: product.image,
    quantity: qty,
  });

  setAdded(true);

  setTimeout(() => {
    setAdded(false);
  }, 1500);
};

useEffect(() => {
  const checkWishlist = async () => {
    if (!product) return;

    try {
      const response = await fetch(apiUrl("/api/accounts/wishlist/"), {
          credentials: "include",
        });

      if (!response.ok) {
        setWishlisted(false);
        return;
      }

      const data = await response.json();

      const exists = (data.items || []).some(
        (item: any) => Number(item.id) === Number(product.id)
      );

      setWishlisted(exists);
    } catch (error) {
      console.error("Wishlist check error:", error);
      setWishlisted(false);
    }
  };

  checkWishlist();
}, [product]);
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 text-center">
        <p
          className="text-lg opacity-50"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#26221E",
          }}
        >
          Loading product...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 text-center">
        <p
          className="text-lg"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#26221E",
          }}
        >
          {error || "Product not found."}
        </p>

        <button
          onClick={() => navigate("shop")}
          className="mt-6 px-6 py-3 text-xs tracking-widest"
          style={{
            backgroundColor: "#26221E",
            color: "#F7F1E8",
          }}
        >
          BACK TO SHOP
        </button>
      </div>
    );
  }

  const discount =
    product.original_price && product.original_price > product.price
      ? Math.round(
          ((product.original_price - product.price) /
            product.original_price) *
            100
        )
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

        {/* IMAGE */}
        <div>
          <div
            className="relative overflow-hidden"
            style={{
              backgroundColor: "#E9DED0",
              aspectRatio: "3/4",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />

            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {discount > 0 && (
                <span
                  className="px-2 py-0.5 text-[10px] tracking-wider font-semibold"
                  style={{
                    backgroundColor: "#26221E",
                    color: "#F7F1E8",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  -{discount}%
                </span>
              )}

              {product.badge && (
                <span
                  className="px-2 py-0.5 text-[10px] tracking-wider font-semibold border"
                  style={{
                    backgroundColor: "#F7F1E8",
                    color: "#B59663",
                    borderColor: "#B59663",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {product.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="lg:pt-4">

          <p
            className="text-[10px] tracking-[0.25em] mb-2 uppercase"
            style={{
              color: "#B59663",
              fontFamily: "var(--font-sans)",
            }}
          >
            {product.category} / RIMEORA
          </p>

          <h1
            className="text-3xl lg:text-4xl mb-3"
            style={{
              fontFamily: "var(--font-serif)",
              color: "#26221E",
            }}
          >
            {product.name}
          </h1>

          {/* PRICE */}
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-2xl font-semibold"
              style={{
                fontFamily: "var(--font-serif)",
                color: "#26221E",
              }}
            >
              ₹{product.price}
            </span>

            {product.original_price &&
              product.original_price > product.price && (
                <>
                  <span
                    className="text-base line-through opacity-40"
                    style={{
                      color: "#26221E",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    ₹{product.original_price}
                  </span>

                  <span
                    className="text-xs font-semibold px-2 py-0.5"
                    style={{
                      backgroundColor: "#B59663",
                      color: "#F7F1E8",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    SAVE {discount}%
                  </span>
                </>
              )}
          </div>

          {/* STOCK */}
          <p
            className="text-xs mb-5 flex items-center gap-1.5"
            style={{
              color: "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{
                backgroundColor:
                  product.stock && product.stock > 0
                    ? "#4CAF50"
                    : "#999",
              }}
            />

            {product.stock && product.stock > 0
              ? `In Stock — ${product.stock} available`
              : "Out of Stock"}
          </p>

          {/* DESCRIPTION */}
          <p
            className="text-sm leading-relaxed mb-6 opacity-70"
            style={{
              color: "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          >
            {product.description ||
              "A beautiful RIMEORA piece designed for everyday elegance."}
          </p>

          {/* QUANTITY */}
          <div className="flex items-center gap-4 mb-5">
            <p
              className="text-xs tracking-[0.1em]"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              QTY
            </p>

            <div
              className="flex items-center border"
              style={{ borderColor: "#E9DED0" }}
            >
              <button
                className="w-10 h-10 flex items-center justify-center text-lg"
                onClick={() => setQty(Math.max(1, qty - 1))}
                style={{ color: "#26221E" }}
              >
                −
              </button>

              <span
                className="w-10 text-center text-sm font-medium"
                style={{
                  color: "#26221E",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {qty}
              </span>

             <button
  className="w-10 h-10 flex items-center justify-center text-lg disabled:opacity-30"
  onClick={() =>
    setQty(Math.min(product.stock, qty + 1))
  }
  disabled={!product || product.stock <= 0 || qty >= product.stock}
  style={{ color: "#26221E" }}
>
  +
</button>

            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col gap-3 mb-6">

            <button
              onClick={handleAdd}
              className="w-full py-4 text-xs tracking-[0.25em] font-semibold"
              style={{
                backgroundColor: "#26221E",
                color: "#F7F1E8",
                fontFamily: "var(--font-sans)",
              }}
            >
              {added ? "✓ ADDED TO BAG" : "ADD TO BAG"}
            </button>

            <button
             onClick={() => {
  if (!product || product.stock <= 0) return;

  addToCart({
    ...product,
    originalPrice: product.original_price ?? undefined,
    image: product.image,
    quantity: qty,
  });

  navigate("checkout");
}}
              className="w-full py-4 text-xs tracking-[0.25em] font-semibold border"
              style={{
                borderColor: "#B59663",
                color: "#B59663",
                fontFamily: "var(--font-sans)",
                backgroundColor: "transparent",
              }}
            >
              BUY NOW
            </button>

            <button
              onClick={async () => {
  if (!product) return;
  setWishlisted(await toggleWishlist(product));
}}
              className="w-full py-3 text-xs tracking-[0.15em] flex items-center justify-center gap-2"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              ♡{" "}
              {wishlisted
                ? "SAVED TO WISHLIST"
                : "ADD TO WISHLIST"}
            </button>
          </div>

          {/* TRUST BADGES */}
          <div
            className="border-t pt-5 grid grid-cols-3 gap-4 text-center"
            style={{ borderColor: "#E9DED0" }}
          >
            {[
              { icon: "✦", label: "ANTI-TARNISH\nGUARANTEED" },
              { icon: "◈", label: "FREE SHIPPING\nABOVE ₹999" },
              { icon: "↩", label: "NO RETURNS" },
            ].map((b) => (
              <div key={b.label}>
                <p
                  className="text-base mb-1"
                  style={{ color: "#B59663" }}
                >
                  {b.icon}
                </p>

                <p
                  className="text-[9px] tracking-[0.15em] leading-tight whitespace-pre-line opacity-60"
                  style={{
                    color: "#26221E",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {b.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div
        className="mt-16 border-t"
        style={{ borderColor: "#E9DED0" }}
      >
        <div
          className="flex gap-6 overflow-x-auto pt-1 border-b"
          style={{ borderColor: "#E9DED0" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="pb-3 text-xs tracking-[0.15em] font-medium whitespace-nowrap border-b-2"
              style={{
                borderColor:
                  activeTab === tab
                    ? "#26221E"
                    : "transparent",
                color:
                  activeTab === tab
                    ? "#26221E"
                    : "#5A4A3D",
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
            <div
              className="text-sm leading-relaxed opacity-70"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              <p>
                {product.description ||
                  "This RIMEORA piece is designed with attention to detail and everyday elegance."}
              </p>
            </div>
          )}

          {activeTab === "Materials" && (
            <div
              className="text-sm leading-relaxed opacity-70"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              <p className="mb-3">
                <strong>Material:</strong> Premium jewellery material
              </p>

              <p className="mb-3">
                <strong>Finish:</strong> Anti-tarnish finish
              </p>

              <p>
                <strong>Care:</strong> Keep away from harsh chemicals,
                perfume and moisture.
              </p>
            </div>
          )}

          {activeTab === "Anti-Tarnish Care" && (
            <div
              className="text-sm leading-relaxed opacity-70"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              <ul className="space-y-2">
                <li>• Avoid direct contact with perfume and lotions</li>
                <li>• Remove before swimming or bathing</li>
                <li>• Store in the provided pouch</li>
                <li>• Wipe gently with a soft dry cloth</li>
                <li>• Do not use abrasive cleaners</li>
              </ul>
            </div>
          )}

          {activeTab === "Shipping " && (
            <div
              className="text-sm leading-relaxed opacity-70"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              <p className="mb-3">
                <strong>Shipping:</strong> Standard delivery
                3–5 business days.
              </p>


            </div>
          )}
        </div>
      </div>
    </div>
  );
}