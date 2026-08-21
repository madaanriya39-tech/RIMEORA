import { useState } from "react";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import MysteryJars from "@/pages/MysteryJars";
import Product from "@/pages/Product";
import Cart from "@/pages/Cart";
import Wishlist from "@/pages/Wishlist";
import Checkout, { PaymentSuccess, PaymentFailed } from "@/pages/Checkout";
import Auth from "@/pages/Auth";
import Account, { OrdersPage, OrderDetailPage } from "@/pages/Account";
import Info from "@/pages/Info";

type Page =
  | "home" | "shop" | "anti-tarnish" | "mystery-jars" | "new-arrivals"
  | "best-sellers" | "product" | "cart" | "wishlist" | "checkout"
  | "payment-success" | "payment-failed" | "login" | "register"
  | "forgot-password" | "account" | "orders" | "order-detail"
  | "about" | "jewellery-care" | "contact" | "faq" | "search";

const PAGES_WITHOUT_LAYOUT: Page[] = ["checkout", "payment-success", "payment-failed", "login", "register", "forgot-password"];

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount] = useState(3);

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = () => setCartCount((c) => c + 1);
  const updateCart = (delta: number) => setCartCount((c) => Math.max(0, c + delta));

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home navigate={navigate} addToCart={addToCart} />;
      case "shop":
        return <Shop navigate={navigate} addToCart={addToCart} variant="all" />;
      case "anti-tarnish":
        return <Shop navigate={navigate} addToCart={addToCart} variant="anti-tarnish" />;
      case "new-arrivals":
        return <Shop navigate={navigate} addToCart={addToCart} variant="new-arrivals" />;
      case "best-sellers":
        return <Shop navigate={navigate} addToCart={addToCart} variant="best-sellers" />;
      case "mystery-jars":
        return <MysteryJars navigate={navigate} addToCart={addToCart} />;
      case "product":
        return <Product navigate={navigate} addToCart={addToCart} />;
      case "cart":
        return <Cart navigate={navigate} cartCount={cartCount} updateCart={updateCart} />;
      case "wishlist":
        return <Wishlist navigate={navigate} addToCart={addToCart} />;
      case "checkout":
        return <Checkout navigate={navigate} />;
      case "payment-success":
        return <PaymentSuccess navigate={navigate} />;
      case "payment-failed":
        return <PaymentFailed navigate={navigate} />;
      case "login":
        return <Auth navigate={navigate} variant="login" />;
      case "register":
        return <Auth navigate={navigate} variant="register" />;
      case "forgot-password":
        return <Auth navigate={navigate} variant="forgot-password" />;
      case "account":
        return <Account navigate={navigate} />;
      case "orders":
        return <OrdersPage navigate={navigate} />;
      case "order-detail":
        return <OrderDetailPage navigate={navigate} />;
      case "about":
        return <Info navigate={navigate} variant="about" />;
      case "jewellery-care":
        return <Info navigate={navigate} variant="jewellery-care" />;
      case "contact":
        return <Info navigate={navigate} variant="contact" />;
      case "faq":
        return <Info navigate={navigate} variant="faq" />;
      default:
        return <Home navigate={navigate} addToCart={addToCart} />;
    }
  };

  // Checkout and auth pages have their own minimal shell
  if (PAGES_WITHOUT_LAYOUT.includes(page)) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#F7F1E8" }}>
        {renderPage()}
      </div>
    );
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
  );
}
