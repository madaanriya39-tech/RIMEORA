import { useEffect, useState } from "react"
import Layout from "@/components/Layout"
import Home from "@/pages/Home"
import Shop from "@/pages/Shop"
import MysteryJars from "@/pages/MysteryJars"
import Product from "@/pages/Product"
import Cart from "@/pages/Cart"
import Wishlist from "@/pages/Wishlist"
import Checkout, { PaymentSuccess, PaymentFailed } from "@/pages/Checkout"
import Auth from "@/pages/Auth"
import Account, { OrdersPage, OrderDetailPage } from "@/pages/Account"
import type { Page } from "@/types";

import Info from "@/pages/Info"
import { apiUrl, mediaUrl } from "@/lib/api";



const PAGES_WITHOUT_LAYOUT: Page[] = [
  "checkout",
  "payment-success",
  "payment-failed",
  "login",
  "register",
  "forgot-password",
]

const getSavedPage = (): Page => {
  const savedPage = sessionStorage.getItem("rimeora_page") as Page | null;
  const validPages: Page[] = [
    "home", "shop", "anti-tarnish", "mystery-jars", "new-arrivals",
    "best-sellers", "product", "cart", "wishlist",
    "checkout", "payment-success", "payment-failed", "login", "register",
    "forgot-password", "account", "orders", "order-detail", "about",
    "jewellery-care", "contact", "faq", "search",
  ];

  return savedPage && validPages.includes(savedPage) ? savedPage : "home";
};

const PAGE_PATHS: Record<Exclude<Page, "product">, string> = {
  home: "/",
  shop: "/shop",
  "anti-tarnish": "/anti-tarnish",
  "mystery-jars": "/mystery-jars",
  "new-arrivals": "/new-arrivals",
  "best-sellers": "/best-sellers",
  cart: "/cart",
  wishlist: "/wishlist",
  admin: "/admin",
  "admin-login": "/admin-login",
  checkout: "/checkout",
  "payment-success": "/payment-success",
  "payment-failed": "/payment-failed",
  login: "/login",
  register: "/register",
  "forgot-password": "/forgot-password",
  account: "/account",
  orders: "/orders",
  "order-detail": "/order-detail",
  about: "/about",
  "jewellery-care": "/jewellery-care",
  contact: "/contact",
  faq: "/faq",
  search: "/search",
};

const getRoutePathname = (): string => {
  const pathname = window.location.pathname;
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (!basePath) return pathname;
  if (pathname === basePath) return "/";
  return pathname.startsWith(`${basePath}/`)
    ? pathname.slice(basePath.length)
    : pathname;
};

const withBasePath = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const getPageFromLocation = (): Page | null => {
  const pathname = getRoutePathname();

  if (pathname.startsWith("/product/")) {
    return "product";
  }

  const entry = (Object.entries(PAGE_PATHS) as [Page, string][]).find(
    ([, path]) => path === pathname
  );
  return entry?.[0] ?? null;
};

export default function App() {
const getInitialPage = (): Page => {
  return getPageFromLocation() ?? getSavedPage();
};

const [page, setPage] = useState<Page>(getInitialPage);

const [selectedProductId, setSelectedProductId] = useState<number | null>(() => {
  const productMatch = getRoutePathname().match(/^\/product\/(\d+)$/);
  const savedId = Number(
    productMatch?.[1] ?? sessionStorage.getItem("rimeora_product_id")
  );
  return Number.isFinite(savedId) && savedId > 0 ? savedId : null;
});

interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  stock: number;
  qty: number;
}

const [cartItems, setCartItems] = useState<CartItem[]>(() => {
  try {
    const savedCart = sessionStorage.getItem("rimeora_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
});
const [wishlistItems, setWishlistItems] = useState<any[]>([]);
const [appliedCoupon, setAppliedCoupon] = useState("");

useEffect(() => {
  sessionStorage.setItem("rimeora_cart", JSON.stringify(cartItems));
}, [cartItems]);

const loadWishlist = async () => {
  try {
    const response = await fetch(apiUrl("/api/accounts/wishlist/"), {
        credentials: "include",
      });

    if (!response.ok) {
      setWishlistItems([]);
      return;
    }

    const data = await response.json();
    setWishlistItems(data.items || []);
  } catch (error) {
    console.error("Wishlist load error:", error);
    setWishlistItems([]);
  }
};
useEffect(() => {
  loadWishlist();
}, [page]);

const toggleWishlist = async (product: any): Promise<boolean> => {
  if (!product) return false;

  const productId = Number(product.id);
  try {
    const csrfResponse = await fetch(apiUrl("/api/accounts/csrf/"), {
      credentials: "include",
    });

    if (!csrfResponse.ok) {
      throw new Error("Unable to initialize wishlist security token");
    }

    const { csrfToken } = await csrfResponse.json();
    const exists = wishlistItems.some(
      (item) => Number(item.id) === productId
    );

    const response = await fetch(apiUrl("/api/accounts/wishlist/"), {
        method: exists ? "DELETE" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify({
          product_id: productId,
        }),
      });

    if (response.status === 401) {
      navigate("login");
      return exists;
    }

    if (!response.ok) {
      throw new Error("Wishlist request failed");
    }

    if (exists) {
      setWishlistItems((prev) =>
        prev.filter((item) => Number(item.id) !== productId)
      );
    } else {
      setWishlistItems((prev) => [
        ...prev,
        {
          id: productId,
          name: product.name,
          price: Number(product.price),
          originalPrice:
            product.original_price != null
              ? Number(product.original_price)
              : product.originalPrice != null
                ? Number(product.originalPrice)
                : undefined,
          image: product.image ? mediaUrl(product.image) : "",
          stock: Number(product.stock ?? 0),
          badge: product.badge ?? "",
        },
      ]);
    }
    return !exists;
  } catch (error) {
    console.error("Wishlist error:", error);
    window.alert("Unable to update your wishlist. Please try again.");
    return wishlistItems.some((item) => Number(item.id) === productId);
  }
};
const navigate = (p: string) => {
  if (p.startsWith("product-")) {
    const id = Number(p.replace("product-", ""));

    setSelectedProductId(id);
    setPage("product");
    sessionStorage.setItem("rimeora_product_id", String(id));
    sessionStorage.setItem("rimeora_page", "product");
    window.history.pushState({}, "", withBasePath(`/product/${id}`));
  } else {
    const nextPage = p as Page;

    setPage(nextPage);
    sessionStorage.setItem("rimeora_page", nextPage);
    window.history.pushState(
      {},
      "",
      withBasePath(PAGE_PATHS[nextPage as keyof typeof PAGE_PATHS] ?? "/"),
    );
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

useEffect(() => {
  const handlePopState = () => {
    const locationPage = getPageFromLocation();
    if (locationPage) {
      setPage(locationPage);
      sessionStorage.setItem("rimeora_page", locationPage);
      if (locationPage === "product") {
        const productMatch = getRoutePathname().match(/^\/product\/(\d+)$/);
        const productId = Number(productMatch?.[1]);
        if (Number.isFinite(productId) && productId > 0) {
          setSelectedProductId(productId);
          sessionStorage.setItem("rimeora_product_id", String(productId));
        }
      }
    }
  };

  window.addEventListener("popstate", handlePopState);
  return () => window.removeEventListener("popstate", handlePopState);
}, []);
  const addToCart = (product?: any) => {
  if (!product) return;

  const productId = Number(product.id);
  const stock = Number(product.stock);
  const price = Number(product.price);
  const requestedQty = Math.max(1, Math.floor(Number(product.quantity) || 1));

  if (
    !Number.isFinite(productId) ||
    !Number.isFinite(stock) ||
    stock <= 0 ||
    !Number.isFinite(price)
  ) {
    return;
  }

  setCartItems((prev) => {
    const existing = prev.find((item) => item.id === productId);

    if (existing) {
      const nextQty = Math.min(stock, existing.qty + requestedQty);
      if (nextQty === existing.qty) {
        return prev;
      }

      return prev.map((item) =>
        item.id === productId
          ? {
              ...item,
              qty: nextQty,
              stock,
            }
          : item
      );
    }

    return [
      ...prev,
      {
        id: productId,
        name: String(product.name),
        price,
        originalPrice:
          product.originalPrice != null
            ? Number(product.originalPrice)
            : undefined,
        image: String(product.image),
        stock,
        qty: Math.min(stock, requestedQty),
      },
    ];
  });
};
 const updateCartQty = (id: number, delta: number) => {
  setCartItems((prev) => {
    const item = prev.find((i) => i.id === id);

    if (!item) return prev;

    return prev.map((i) =>
      i.id === id
        ? { ...i, qty: Math.min(i.stock, Math.max(1, i.qty + delta)) }
        : i
    );
  });
};

const removeFromCart = (id: number) => {
  setCartItems((prev) => prev.filter((item) => item.id !== id));
};

const cartCount = cartItems.reduce(
  (total, item) => total + item.qty,
  0
);
const wishlistIds = wishlistItems.map((item) => Number(item.id));

  const renderPage = () => {
    switch (page) {
     case "home":
  return <Home navigate={navigate} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlistIds={wishlistIds} />
      case "shop":
  return (
    <Shop
      navigate={navigate}
      addToCart={addToCart}
      toggleWishlist={toggleWishlist}
      wishlistIds={wishlistIds}
      variant="all"
    />
  )
      case "anti-tarnish":
        return (
         <Shop
  navigate={navigate}
  addToCart={addToCart}
  toggleWishlist={toggleWishlist}
  wishlistIds={wishlistIds}
  variant="anti-tarnish"
/>
        )
      case "new-arrivals":
        return (
         <Shop
  navigate={navigate}
  addToCart={addToCart}
  toggleWishlist={toggleWishlist}
  wishlistIds={wishlistIds}
  variant="new-arrivals"
/>
        )
      case "best-sellers":
        return (
          <Shop
  navigate={navigate}
  addToCart={addToCart}
  toggleWishlist={toggleWishlist}
  wishlistIds={wishlistIds}
  variant="best-sellers"
/>
        )
      case "mystery-jars":
        return (
          <MysteryJars
            navigate={navigate}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            wishlistIds={wishlistIds}
          />
        )
        
    case "product":
  return (
    <Product
      navigate={navigate}
      addToCart={addToCart}
      toggleWishlist={toggleWishlist}
      productId={selectedProductId}
    />
  )
      case "cart":
        return (
         <Cart
  navigate={navigate}
  cartItems={cartItems}
  updateQty={updateCartQty}
  removeItem={removeFromCart}
          appliedCoupon={appliedCoupon}
          setAppliedCoupon={setAppliedCoupon}
/>
        )
      case "wishlist":
        return <Wishlist navigate={navigate} addToCart={addToCart} toggleWishlist={toggleWishlist} />
      case "checkout":
        return (
          <Checkout
            navigate={navigate}
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            onOrderComplete={() => setCartItems([])}
          />
        )
      case "payment-success":
        return <PaymentSuccess navigate={navigate} />
      case "payment-failed":
        return <PaymentFailed navigate={navigate} />
      case "login":
        return <Auth navigate={navigate} variant="login" />
      case "register":
        return <Auth navigate={navigate} variant="register" />
      case "forgot-password":
        return <Auth navigate={navigate} variant="forgot-password" />
     case "account":
        return <Account navigate={navigate} />
      case "orders":
        return <OrdersPage navigate={navigate} />
      case "order-detail":
        return <OrderDetailPage navigate={navigate} />
      case "about":
        return <Info navigate={navigate} variant="about" />
      case "jewellery-care":
        return <Info navigate={navigate} variant="jewellery-care" />
      case "contact":
        return <Info navigate={navigate} variant="contact" />
      case "faq":
        return <Info navigate={navigate} variant="faq" />
      default:
        return <Home navigate={navigate} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlistIds={wishlistIds} />
    }
  }

  // Checkout and auth pages have their own minimal shell
  if (PAGES_WITHOUT_LAYOUT.includes(page)) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#F7F1E8" }}>
        {renderPage()}
      </div>
    )
  }

return (
  <Layout
    currentPage={page}
    navigate={navigate}
    cartCount={cartCount}
    wishlistCount={wishlistItems.length}
  >
    {renderPage()}
  </Layout>
)
}