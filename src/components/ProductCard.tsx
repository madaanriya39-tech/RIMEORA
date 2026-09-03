import { exists } from "fs";
import { useState } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  cat: string;
  badge?: string;
  isNew?: boolean;
  isBest?: boolean;
  stock?: number;
  description?: string;
}

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  isNew?: boolean;
 onAddToCart?: (product: Product) => void;
  onNavigate?: () => void;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  badge,
  isNew,
  onAddToCart,
  onNavigate,
}: ProductCardProps) {
  const toggleWishlist = () => {
  const saved = JSON.parse(
    localStorage.getItem("rimeora_wishlist") || "[]"
  );

const exists = saved.some((item: Product) => item.id === id);

  let updated;

  if (exists) {
    updated = saved.filter((item: Product) => item.id !== id);
    setWishlisted(false);
  } else {
    updated = [
      ...saved,
      {
        id,
        name,
        price,
        originalPrice,
        img: image,
      },
    ];
    setWishlisted(true);
  }

  localStorage.setItem(
    "rimeora_wishlist",
    JSON.stringify(updated)
  );

  window.dispatchEvent(new Event("wishlistUpdated"));
};
const [wishlisted, setWishlisted] = useState(() => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("rimeora_wishlist") || "[]"
    );
    return saved.some((item: any) => item.id === id);
  } catch {
    return false;
  }
});
  const [added, setAdded] = useState(false);
  const discount = originalPrice
    ? Math.round((1 - price / originalPrice) * 100)
    : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
const savedCart = JSON.parse(
  localStorage.getItem("rimeora_cart") || "[]"
);

const existing = savedCart.find((item: any) => item.id === id);

let updatedCart;

if (existing) {
  updatedCart = savedCart.map((item: any) =>
    item.id === id
      ? { ...item, qty: item.qty + 1 }
      : item
  );
} else {
  updatedCart = [
    ...savedCart,
    {
      id,
      name,
      price,
      originalPrice,
      img: image,
      qty: 1,
    },
  ];
}

localStorage.setItem(
  "rimeora_cart",
  JSON.stringify(updatedCart)
);
    onAddToCart?.({
        id,
       name,
       price,
       originalPrice,
       image,
       cat: "",});

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="group cursor-pointer" onClick={onNavigate}>
      {/* Image */}
      <div
        className="relative overflow-hidden mb-3"
        style={{
          backgroundColor: "#E9DED0",
          aspectRatio: "3/4",
        }}
      >
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span
              className="px-2 py-0.5 text-[10px] font-semibold tracking-wider"
              style={{
                backgroundColor: "#26221E",
                color: "#F7F1E8",
                fontFamily: "var(--font-sans)",
              }}
            >
              -{discount}%
            </span>
          )}

          {isNew && (
            <span
              className="px-2 py-0.5 text-[10px] font-semibold tracking-wider"
              style={{
                backgroundColor: "#B59663",
                color: "#F7F1E8",
                fontFamily: "var(--font-sans)",
              }}
            >
              NEW
            </span>
          )}

          {badge && (
            <span
              className="px-2 py-0.5 text-[10px] font-semibold tracking-wider border"
              style={{
                backgroundColor: "#F7F1E8",
                color: "#B59663",
                borderColor: "#B59663",
                fontFamily: "var(--font-sans)",
              }}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
          onClick={(e) => {
  e.stopPropagation();
  toggleWishlist();
}}
          aria-label="Add to wishlist"
        >
          <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
            <path
              d="M9 15.5C9 15.5 2 10.5 2 5.5C2 3.5 3.5 2 5.5 2C7 2 8.2 2.8 9 4C9.8 2.8 11 2 12.5 2C14.5 2 16 3.5 16 5.5C16 10.5 9 15.5 9 15.5Z"
              fill={wishlisted ? "#B59663" : "none"}
              stroke={wishlisted ? "#B59663" : "#26221E"}
              strokeWidth="1.5"
            />
          </svg>
        </button>

        {/* Add to bag */}
        <button
          className="absolute bottom-0 left-0 right-0 py-3 text-xs tracking-[0.2em] font-semibold translate-y-full group-hover:translate-y-0 transition-transform duration-300"
          style={{
            backgroundColor: "#26221E",
            color: "#F7F1E8",
            fontFamily: "var(--font-sans)",
          }}
          onClick={handleAdd}
        >
          {added ? "✓ ADDED" : "ADD TO BAG"}
        </button>
      </div>

      {/* Info */}
      <div>
        <p
          className="text-sm font-medium mb-1 line-clamp-1"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          {name}
        </p>

        <div className="flex items-center gap-2">
          <span
            className="text-sm font-semibold"
            style={{
              color: "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          >
            ₹{price.toLocaleString("en-IN")}
          </span>

          {originalPrice && (
            <span
              className="text-xs line-through opacity-50"
              style={{
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <p
          className="text-[10px] tracking-wider mt-1"
          style={{
            color: "#B59663",
            fontFamily: "var(--font-sans)",
          }}
        >
          ANTI-TARNISH
        </p>
      </div>
    </div>
  );
}