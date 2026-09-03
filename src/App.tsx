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
import AdminDashboard from "@/admin/AdminDashboard";
import AdminLogin from "@/admin/AdminLogin";
import type { Page } from "@/types";

import Info from "@/pages/Info"



const PAGES_WITHOUT_LAYOUT: Page[] = [
  "checkout",
  "payment-success",
  "payment-failed",
  "login",
  "register",
  "forgot-password",
  "admin",
  "admin-login"
]

export default function App() {
const getInitialPage = (): Page => {
  const path = window.location.pathname.replace("/", "");

  if (path === "admin-login") return "admin-login";
  if (path === "admin") return "admin";

  return "home";
};

const [page, setPage] = useState<Page>(getInitialPage);

const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

const [cartCount, setCartCount] = useState(0);
const [wishlistCount, setWishlistCount] = useState(0);

useEffect(() => {
  const updateWishlistCount = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("rimeora_wishlist") || "[]"
      );

      setWishlistCount(Array.isArray(saved) ? saved.length : 0);
    } catch {
      setWishlistCount(0);
    }
  };

  updateWishlistCount();

  window.addEventListener("wishlistUpdated", updateWishlistCount);

  return () => {
    window.removeEventListener("wishlistUpdated", updateWishlistCount);
  };
}, []);
const navigate = (p: string) => {
  if (p.startsWith("product-")) {
    const id = Number(p.replace("product-", ""));

    setSelectedProductId(id);
    setPage("product");
  } else {
    const nextPage = p as Page;

    setPage(nextPage);

    if (nextPage === "admin-login") {
      window.history.pushState({}, "", "/admin-login");
    } else if (nextPage === "admin") {
      window.history.pushState({}, "", "/admin");
    } else if (nextPage === "home") {
      window.history.pushState({}, "", "/");
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};
  const addToCart = (product?: any) => {
  if (!product) return;

  const existingCart = JSON.parse(
    localStorage.getItem("rimeora_cart") || "[]"
  );

  const existingItem = existingCart.find(
    (item: any) => item.id === product.id
  );

  const updatedCart = existingItem
    ? existingCart.map((item: any) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    : [...existingCart, { ...product, quantity: 1 }];

  localStorage.setItem("rimeora_cart", JSON.stringify(updatedCart));

  setCartCount(
    updatedCart.reduce(
      (total: number, item: any) => total + item.quantity,
      0
    )
  );
};
  const updateCart = (delta: number) =>
    setCartCount((c) => Math.max(0, c + delta))

  const renderPage = () => {
    switch (page) {
     case "home":
  return <Home navigate={navigate} addToCart={addToCart} />
      case "shop":
        return <Shop navigate={navigate} addToCart={addToCart} variant="all" />
      case "anti-tarnish":
        return (
          <Shop
            navigate={navigate}
            addToCart={addToCart}
            variant="anti-tarnish"
          />
        )
      case "new-arrivals":
        return (
          <Shop
            navigate={navigate}
            addToCart={addToCart}
            variant="new-arrivals"
          />
        )
      case "best-sellers":
        return (
          <Shop
            navigate={navigate}
            addToCart={addToCart}
            variant="best-sellers"
          />
        )
      case "mystery-jars":
        return <MysteryJars navigate={navigate} addToCart={addToCart} />
        
    case "product":
  return (
    <Product
      navigate={navigate}
      addToCart={addToCart}
      productId={selectedProductId}
    />
  )
      case "cart":
        return (
          <Cart
            navigate={navigate}
            cartCount={cartCount}
            updateCart={updateCart}
          />
        )
      case "wishlist":
        return <Wishlist navigate={navigate} addToCart={addToCart} />
      case "checkout":
        return <Checkout navigate={navigate} />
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
  return localStorage.getItem("rimeora_user") ? (
    <Account navigate={navigate} />
  ) : (
    <Auth navigate={navigate} variant="login" />
  )
  case "admin-login":
  return <AdminLogin navigate={navigate} />
  case "admin":
  return localStorage.getItem("rimeora_admin") === "true" ? (
    <AdminDashboard navigate={navigate} />
  ) : (
    <AdminLogin navigate={navigate} />
  );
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
        return <Home navigate={navigate} addToCart={addToCart} />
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
    wishlistCount={wishlistCount}
  >
    {renderPage()}
  </Layout>
)
}