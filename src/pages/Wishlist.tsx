import { useEffect, useState } from "react";
import { apiUrl, mediaUrl } from "@/lib/api";

type Page = string;

interface WishlistProps {
  navigate: (page: Page) => void;
  addToCart: (product?: any) => void;
  toggleWishlist: (product: any) => Promise<boolean>;
}

export default function Wishlist({
  navigate,
  addToCart,
  toggleWishlist,
}: WishlistProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWishlist = async () => {
    try {
      setLoading(true);

      const response = await fetch(apiUrl("/api/accounts/wishlist/"), {
          credentials: "include",
        });

      if (response.status === 401) {
  setItems([]);
  return;
}

if (!response.ok) {
  throw new Error("Failed to load wishlist");
}

const data = await response.json();
setItems(data.items || []);
    } catch (error) {
      console.error("Wishlist loading error:", error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const remove = async (id: number) => {
    const item = items.find((wishlistItem) => Number(wishlistItem.id) === id);
    const remainsSaved = await toggleWishlist(item ?? { id });
    if (!remainsSaved) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleAddToCart = async (item: any) => {
    try {
      const response = await fetch(apiUrl(`/api/products/${item.id}/`));

      if (!response.ok) {
        throw new Error("Product not found");
      }

      const product = await response.json();

      if (Number(product.stock) <= 0) {
        alert("This product is currently out of stock.");
        return;
      }

      addToCart({
        id: Number(product.id),
        name: product.name,
        price: Number(product.price),
        originalPrice:
          product.original_price != null
            ? Number(product.original_price)
            : undefined,
        image: product.image ? mediaUrl(product.image) : "",
        stock: Number(product.stock),
      });

      await remove(item.id);
    } catch (error) {
      console.error("Wishlist add-to-cart error:", error);
    }
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <p
          className="text-sm tracking-[0.2em]"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          LOADING WISHLIST...
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <p
          className="text-4xl mb-4"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#26221E",
          }}
        >
          Your wishlist is empty.
        </p>

        <p
          className="text-sm opacity-50 mb-8"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          Save pieces you love to come back to later.
        </p>

        <button
          onClick={() => navigate("shop")}
          className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold"
          style={{
            backgroundColor: "#26221E",
            color: "#F7F1E8",
            fontFamily: "var(--font-sans)",
          }}
        >
          EXPLORE JEWELLERY
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      <div className="mb-8">
        <p
          className="text-xs tracking-[0.3em] mb-2"
          style={{
            color: "#B59663",
            fontFamily: "var(--font-sans)",
          }}
        >
          SAVED PIECES
        </p>

        <h1
          className="text-4xl"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#26221E",
          }}
        >
          My Wishlist
        </h1>

        <p
          className="text-sm opacity-50 mt-1"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          {items.length} saved items
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {items.map((item) => (
          <div key={item.id} className="group">
            <div
              className="relative overflow-hidden mb-3"
              style={{
                backgroundColor: "#E9DED0",
                aspectRatio: "3/4",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />

              <button
                onClick={() => remove(item.id)}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm"
                aria-label="Remove from wishlist"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M2 2l10 10M12 2L2 12"
                    stroke="#26221E"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {item.badge && (
                <span
                  className="absolute top-3 left-3 px-2 py-0.5 text-[10px] tracking-wider font-semibold border"
                  style={{
                    backgroundColor: "#F7F1E8",
                    color: "#B59663",
                    borderColor: "#B59663",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>

            <p
              className="text-sm font-medium mb-1"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              {item.name}
            </p>

            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-sm font-semibold"
                style={{
                  color: "#26221E",
                  fontFamily: "var(--font-sans)",
                }}
              >
                ₹{Number(item.price).toLocaleString("en-IN")}
              </span>

              {item.originalPrice && (
                <span
                  className="text-xs line-through opacity-40"
                  style={{
                    color: "#26221E",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  ₹{Number(item.originalPrice).toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <button
              onClick={() => handleAddToCart(item)}
              disabled={Number(item.stock) <= 0}
              className="w-full py-2.5 text-[10px] tracking-[0.2em] font-semibold border transition-all disabled:opacity-40"
              style={{
                borderColor: "#26221E",
                color: "#26221E",
                fontFamily: "var(--font-sans)",
                backgroundColor: "transparent",
              }}
            >
              {Number(item.stock) <= 0
                ? "OUT OF STOCK"
                : "ADD TO BAG"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}