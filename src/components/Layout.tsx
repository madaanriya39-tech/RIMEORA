import { useEffect, useState } from "react"
import { getProducts } from "@/api"
import { mediaUrl } from "@/lib/api"
import rimeoraLogo from "@/imports/Black_White_Minimalist_Initials_Monogram_Jewelry_Logo.png"
import type { Page } from "@/types";

interface SearchProduct {
  id: number;
  name: string;
  price: number;
  image?: string;
  cat?: string;
  category?: string;
  badge?: string;
  description?: string;
}

interface LayoutProps {
  children: React.ReactNode
  currentPage: Page
 navigate: (page: string) => void
  cartCount?: number
  wishlistCount?: number
}

export default function Layout({
  children,
  currentPage,
  navigate,
  cartCount = 0,
  wishlistCount = 0,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchProducts, setSearchProducts] = useState<SearchProduct[]>([])
  const [searchProductsLoaded, setSearchProductsLoaded] = useState(false)

  useEffect(() => {
    getProducts()
      .then((products: SearchProduct[]) => setSearchProducts(products))
      .catch((error) => console.error("Failed to load search products:", error))
      .finally(() => setSearchProductsLoaded(true))
  }, [])

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const searchResults = normalizedQuery
    ? searchProducts.filter((product) =>
        [product.name, product.cat, product.category, product.badge, product.description]
          .filter(Boolean)
          .some((value) => value!.toLocaleLowerCase().includes(normalizedQuery))
      )
    : []
  const navLinks: { label: string; page: Page }[] = [
    { label: "SHOP", page: "shop" },
    { label: "ANTI-TARNISH", page: "anti-tarnish" },
    { label: "MYSTERY JARS", page: "mystery-jars" },
    { label: "NEW ARRIVALS", page: "new-arrivals" },
    { label: "ABOUT", page: "about" },
  ]

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#F7F1E8" }}
    >
    {/* Animated Announcement Bar */}
<div
  className="overflow-hidden py-2.5 text-xs tracking-[0.18em] font-medium"
  style={{
    backgroundColor: "#26221E",
    color: "#F7F1E8",
    fontFamily: "var(--font-sans)",
  }}
>
  <div className="flex w-max animate-marquee whitespace-nowrap">
    <span className="mx-8">
      ✦ ANTI-TARNISH JEWELLERY
    </span>

    <span className="mx-8">
      ✦ FREE SHIPPING ABOVE ₹599
    </span>

    <span className="mx-8">
      ✦ FIRST ORDER — USE RIMEORA10 FOR 10% OFF
    </span>

    <span className="mx-8">
      ✦ MYSTERY JARS NOW LIVE
    </span>

    {/* Duplicate for seamless loop */}
    <span className="mx-8">
      ✦ ANTI-TARNISH JEWELLERY
    </span>

    <span className="mx-8">
      ✦ FREE SHIPPING ABOVE ₹599
    </span>

    <span className="mx-8">
      ✦ FIRST ORDER — USE RIMEORA10 FOR 10% OFF
    </span>

    <span className="mx-8">
      ✦ MYSTERY JARS NOW LIVE
    </span>
  </div>
</div>
{/* Navbar */}
<nav
  className="sticky top-0 z-50 border-b"
  style={{ backgroundColor: "#F7F1E8", borderColor: "#E9DED0" }}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="flex items-center h-16 lg:h-20">

      {/* Mobile: Hamburger */}
      <button
        className="lg:hidden p-2 mr-3"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
          <rect width="22" height="2" fill="#26221E" />
          <rect y="7" width="16" height="2" fill="#26221E" />
          <rect y="14" width="22" height="2" fill="#26221E" />
        </svg>
      </button>

      {/* Logo - LEFT */}
      <button
        onClick={() => navigate("home")}
        className="flex items-center flex-shrink-0 mr-8"
      >
        <img
          src={rimeoraLogo}
          alt="RIMEORA"
          className="h-14 lg:h-20 w-auto object-contain"
        />
      </button>

      {/* Desktop Navigation - RIGHT OF LOGO */}
      <div className="hidden lg:flex items-center gap-7 flex-1">
        {navLinks.map((link) => (
          <button
            key={link.page}
            onClick={() => navigate(link.page)}
            className="text-xs tracking-[0.15em] font-medium transition-opacity duration-200 hover:opacity-60 whitespace-nowrap"
            style={{
              color:
                currentPage === link.page
                  ? "#B59663"
                  : "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Icons - RIGHT */}
      <div className="flex items-center gap-3 lg:gap-4 ml-auto">

        {/* Search */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="p-1.5 transition-opacity hover:opacity-60"
          aria-label="Search"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle
              cx="7.5"
              cy="7.5"
              r="6"
              stroke="#26221E"
              strokeWidth="1.5"
            />
            <path
              d="M12 12L16 16"
              stroke="#26221E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Wishlist */}
        <button
          onClick={() => navigate("wishlist")}
          className="p-1.5 transition-opacity hover:opacity-60 relative"
          aria-label="Wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M9 15.5C9 15.5 2 10.5 2 5.5C2 3.5 3.5 2 5.5 2C7 2 8.2 2.8 9 4C9.8 2.8 11 2 12.5 2C14.5 2 16 3.5 16 5.5C16 10.5 9 15.5 9 15.5Z"
              stroke="#26221E"
              strokeWidth="1.5"
            />
          </svg>

          {wishlistCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-semibold flex items-center justify-center"
              style={{
                backgroundColor: "#B59663",
                color: "#F7F1E8",
              }}
            >
              {wishlistCount}
            </span>
          )}
        </button>

        {/* Account */}
        <button
          onClick={() => navigate("account")}
          className="p-1.5 transition-opacity hover:opacity-60 hidden sm:block"
          aria-label="Account"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle
              cx="9"
              cy="6"
              r="3.5"
              stroke="#26221E"
              strokeWidth="1.5"
            />
            <path
              d="M2 16C2 13 5.1 11 9 11C12.9 11 16 13 16 16"
              stroke="#26221E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Cart */}
        <button
          onClick={() => navigate("cart")}
          className="p-1.5 transition-opacity hover:opacity-60 relative"
          aria-label="Cart"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M1 1H3.5L5.5 12H14L16 5H5"
              stroke="#26221E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="7" cy="15" r="1.2" fill="#26221E" />
            <circle cx="13" cy="15" r="1.2" fill="#26221E" />
          </svg>

          {cartCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-semibold flex items-center justify-center"
              style={{
                backgroundColor: "#B59663",
                color: "#F7F1E8",
              }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>

    {/* Search bar */}
    {searchOpen && (
      <div
        className="pb-4 border-t pt-3"
        style={{ borderColor: "#E9DED0" }}
      >
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search jewellery, mystery jars..."
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 text-sm border bg-white focus:outline-none"
            style={{
              borderColor: "#E9DED0",
              color: "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          />
          {normalizedQuery && (
            <div
              className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[60vh] overflow-y-auto border bg-white shadow-lg"
              style={{ borderColor: "#E9DED0" }}
            >
              {!searchProductsLoaded ? (
                <p className="px-4 py-3 text-sm opacity-60">Loading products...</p>
              ) : searchResults.length ? (
                searchResults.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      navigate(`product-${product.id}`)
                      setSearchOpen(false)
                      setSearchQuery("")
                    }}
                    className="flex w-full items-center gap-3 border-b px-3 py-2 text-left transition-colors hover:bg-[#F7F1E8] last:border-b-0"
                    style={{ borderColor: "#E9DED0" }}
                  >
                    {product.image && (
                      <img
                        src={mediaUrl(product.image)}
                        alt=""
                        className="h-12 w-12 flex-shrink-0 object-cover"
                      />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm" style={{ color: "#26221E" }}>
                        {product.name}
                      </span>
                      <span className="text-xs opacity-60" style={{ color: "#26221E" }}>
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </span>
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm opacity-60">No matching products found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    )}
  </div>
  <style>{`
  @keyframes rimeoraMarquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  .animate-marquee {
    animation: rimeoraMarquee 22s linear infinite;
  }

  .animate-marquee:hover {
    animation-play-state: paused;
  }
`}</style>

  {/* Mobile menu */}
  {mobileMenuOpen && (
    <div
      className="lg:hidden border-t px-4 py-6 flex flex-col gap-5"
      style={{
        backgroundColor: "#F7F1E8",
        borderColor: "#E9DED0",
      }}
    >
      {navLinks.map((link) => (
        <button
          key={link.page}
          onClick={() => {
            navigate(link.page)
            setMobileMenuOpen(false)
          }}
          className="text-left text-sm tracking-[0.15em] font-medium"
          style={{
            color:
              currentPage === link.page
                ? "#B59663"
                : "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          {link.label}
        </button>
      ))}

      <div
        className="border-t pt-4"
        style={{ borderColor: "#E9DED0" }}
      >
        <button
          onClick={() => {
            navigate("account")
            setMobileMenuOpen(false)
          }}
          className="text-sm tracking-[0.15em] font-medium"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          MY ACCOUNT
        </button>
      </div>
    </div>
  )}
</nav>
      {/* Page content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer style={{ backgroundColor: "#26221E", color: "#F7F1E8" }}>
        {/* Newsletter */}
        <div
          className="border-b px-4 py-12 text-center"
          style={{ borderColor: "#3a3330" }}
        >
          <p
            className="text-xs tracking-[0.3em] mb-3"
            style={{ color: "#B59663" }}
          >
            STAY CONNECTED
          </p>
          <h3
            className="text-2xl lg:text-3xl mb-2"
            style={{ fontFamily: "var(--font-serif)", color: "#F7F1E8" }}
          >
            JOIN THE RIMEORA WORLD.
          </h3>
          <p
            className="text-sm mb-6 opacity-60"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            New arrivals, exclusive offers, and jewellery stories.
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
            <input
  type="email"
  placeholder="Your email address"
  className="flex-1 px-4 py-3 text-sm bg-transparent border focus:outline-none"
  style={{
    borderColor: "#3a3330",
    color: "#F7F1E8",
    fontFamily: "var(--font-sans)",
  }}
/>
            <button
              className="px-6 py-3 text-xs tracking-[0.2em] font-semibold transition-opacity hover:opacity-80"
              style={{
                backgroundColor: "#B59663",
                color: "#26221E",
                fontFamily: "var(--font-sans)",
              }}
            >
              SUBSCRIBE
            </button>
          </div>
        </div>

        {/* Links */}
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Logo + tagline */}
          <div className="col-span-2 md:col-span-1">
            <img
              src={rimeoraLogo}
              alt="RIMEORA"
              className="h-16 w-auto object-contain mb-4 opacity-90"
            />
            <p
              className="text-xs tracking-[0.15em] opacity-50"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              EVERYDAY ELEGANCE, MADE TO LAST.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p
              className="text-xs tracking-[0.2em] mb-4 font-semibold"
              style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}
            >
              SHOP
            </p>
            {[
              { label: "All Jewellery", page: "shop" as Page },
              { label: "Anti-Tarnish", page: "anti-tarnish" as Page },
              { label: "New Arrivals", page: "new-arrivals" as Page },
              { label: "Best Sellers", page: "best-sellers" as Page },
              { label: "Mystery Jars", page: "mystery-jars" as Page },
            ].map(({ label, page }) => (
              <button
                key={page}
                onClick={() => navigate(page)}
                className="block text-sm mb-2.5 opacity-60 hover:opacity-100 transition-opacity text-left"
                style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Help */}
          <div>
            <p
              className="text-xs tracking-[0.2em] mb-4 font-semibold"
              style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}
            >
              HELP
            </p>
            {[
              { label: "Contact", page: "contact" as Page },
              { label: "Jewellery Care", page: "jewellery-care" as Page },
              { label: "FAQ", page: "faq" as Page },
              { label: "About RIMEORA", page: "about" as Page },
            ].map(({ label, page }) => (
              <button
                key={page}
                onClick={() => navigate(page)}
                className="block text-sm mb-2.5 opacity-60 hover:opacity-100 transition-opacity text-left"
                style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Follow */}
          <div>
            <p
              className="text-xs tracking-[0.2em] mb-4 font-semibold"
              style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}
            >
              FOLLOW
            </p>
           <a
  href="https://www.instagram.com/rimeoraa/?hl=en"
  target="_blank"
  rel="noopener noreferrer"
  className="block text-sm mb-2.5 opacity-60 hover:opacity-100 transition-opacity"
  style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
>
  Instagram
</a>
           
          </div>
        </div>

        <div
          className="border-t text-center py-5 px-4"
          style={{ borderColor: "#3a3330" }}
        >
          <p
            className="text-xs opacity-40 tracking-[0.1em]"
            style={{ fontFamily: "var(--font-sans)", color: "#F7F1E8" }}
          >
            email: rimeorajewels@gmail.com
            © 2026 RIMEORA. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
